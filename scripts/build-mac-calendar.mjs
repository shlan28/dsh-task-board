import { execFileSync } from 'node:child_process'
import { cp, mkdir, mkdtemp, readdir, rename, rm, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const destination = join(dist, 'Task Board Calendar.app')
const source = join(root, 'native', 'mac-calendar')
const identity = process.env.TASK_BOARD_MAC_SIGN_IDENTITY
const notaryProfile = process.env.TASK_BOARD_MAC_NOTARY_PROFILE
const flags = process.argv.slice(2)
const dev = flags.includes('--dev')
const verifyRelease = flags.includes('--verify-release')
const run = (file, args) => execFileSync(file, args, { stdio: 'inherit', timeout: 1_200_000 })
if (process.platform !== 'darwin') throw new Error('Build the calendar assistant on macOS')
if (verifyRelease) {
  run('/usr/bin/codesign', ['--verify', '--strict', destination])
  run('/usr/bin/xcrun', ['stapler', 'validate', destination])
  run('/usr/sbin/spctl', ['--assess', '--type', 'execute', destination])
  process.exit(0)
}
if (!dev && (!identity?.startsWith('Developer ID Application:') || !notaryProfile)) {
  throw new Error('Release build requires TASK_BOARD_MAC_SIGN_IDENTITY and TASK_BOARD_MAC_NOTARY_PROFILE; use --dev for a local build')
}

await mkdir(dist, { recursive: true })
const temp = await mkdtemp(join(dist, '.mac-calendar-'))
const bundle = join(temp, 'Task Board Calendar.app')
try {
  const contents = join(bundle, 'Contents')
  await mkdir(join(contents, 'MacOS'), { recursive: true })
  await cp(join(source, 'Info.plist'), join(contents, 'Info.plist'))
  const arches = dev ? [process.arch === 'arm64' ? 'arm64' : 'x86_64'] : ['arm64', 'x86_64']
  const binaries = arches.map(arch => join(temp, arch))
  for (const [index, arch] of arches.entries()) {
    run('/usr/bin/xcrun', ['swiftc', '-Osize', '-parse-as-library', '-target', `${arch}-apple-macos12.0`,
      '-module-cache-path', join(temp, 'swift-cache'), join(root, 'src', 'mac-calendar.swift'), '-o', binaries[index]])
  }
  const executable = join(contents, 'MacOS', 'task-board-calendar')
  run('/usr/bin/lipo', ['-create', ...binaries, '-output', executable])
  run('/usr/bin/strip', ['-x', executable])
  run('/usr/bin/codesign', ['--force', '--sign', dev ? '-' : identity, '--options', 'runtime',
    ...(dev ? [] : ['--timestamp']), '--entitlements', join(source, 'entitlements.plist'), bundle])
  if (!dev) {
    const archive = join(temp, 'calendar.zip')
    run('/usr/bin/ditto', ['-c', '-k', '--keepParent', bundle, archive])
    run('/usr/bin/xcrun', ['notarytool', 'submit', archive, '--keychain-profile', notaryProfile, '--wait'])
    run('/usr/bin/xcrun', ['stapler', 'staple', bundle])
    run('/usr/sbin/spctl', ['--assess', '--type', 'execute', bundle])
  }
  run('/usr/bin/codesign', ['--verify', '--strict', bundle])
  await rm(destination, { recursive: true, force: true })
  await rename(bundle, destination)
  const files = await readdir(destination, { recursive: true, withFileTypes: true })
  let bytes = 0
  for (const entry of files) {
    if (entry.isFile()) bytes += (await stat(join(entry.parentPath ?? entry.path, entry.name))).size
  }
  console.log(`${destination}: ${bytes} bytes (${dev ? 'local development' : 'notarized release'})`)
} finally {
  await rm(temp, { recursive: true, force: true })
}

window.__ModuleLoader__.load({id:"dsh-color-task-board",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Wt=Object.create;var oe=Object.defineProperty;var Ft=Object.getOwnPropertyDescriptor;var Ot=Object.getOwnPropertyNames;var $t=Object.getPrototypeOf,qt=Object.prototype.hasOwnProperty;var Ht=(e,a)=>{for(var r in a)oe(e,r,{get:a[r],enumerable:!0})},We=(e,a,r,n)=>{if(a&&typeof a=="object"||typeof a=="function")for(let o of Ot(a))!qt.call(e,o)&&o!==r&&oe(e,o,{get:()=>a[o],enumerable:!(n=Ft(a,o))||n.enumerable});return e};var U=(e,a,r)=>(r=e!=null?Wt($t(e)):{},We(a||!e||!e.__esModule?oe(r,"default",{value:e,enumerable:!0}):r,e)),Qt=e=>We(oe({},"__esModule",{value:!0}),e);var ga={};Ht(ga,{apply:()=>ba,inject:()=>ma});module.exports=Qt(ga);var kt=U(require("react"),1);var t=U(require("react"),1);var Fe=U(require("react"),1),se="task-board",ye={"Task board":"\u4EFB\u52A1\u770B\u677F",Todo:"\u5F85\u529E","In progress":"\u8FDB\u884C\u4E2D","In review":"\u5F85\u9A8C\u6536",Done:"\u5DF2\u5B8C\u6210","New task":"\u65B0\u5EFA\u4EFB\u52A1","Search cards":"\u641C\u7D22\u4EFB\u52A1",All:"\u5168\u90E8",Active:"\u8FDB\u884C\u4E2D","To review":"\u5F85\u9A8C\u6536","Clear done":"\u6E05\u7A7A\u5DF2\u5B8C\u6210","No cards yet":"\u8FD8\u6CA1\u6709\u4EFB\u52A1","Drop here":"\u653E\u5230\u8FD9\u91CC","Add a task":"\u6DFB\u52A0\u4EFB\u52A1",Run:"\u5F00\u59CB\u6267\u884C",Stop:"\u505C\u6B62","Open session":"\u6253\u5F00\u4F1A\u8BDD",Accept:"\u9A8C\u6536\u5B8C\u6210","Accept this run":"\u9A8C\u6536\u672C\u8F6E\uFF0C\u56DE\u5F85\u529E","Mark done":"\u6807\u8BB0\u5B8C\u6210","Back to todo":"\u9000\u56DE\u5F85\u529E",Rerun:"\u91CD\u65B0\u6267\u884C",Delete:"\u5220\u9664",Cancel:"\u53D6\u6D88",Create:"\u521B\u5EFA\u4EFB\u52A1",Save:"\u4FDD\u5B58",Title:"\u6807\u9898",Rename:"\u6539\u6807\u9898","Title updated":"\u6807\u9898\u5DF2\u66F4\u65B0","What needs to happen?":"\u8981\u505A\u4EC0\u4E48\uFF1F",Notes:"\u8BF4\u660E","Any details, links, or acceptance criteria.":"\u8865\u5145\u7EC6\u8282\u3001\u94FE\u63A5\u6216\u9A8C\u6536\u6807\u51C6\u3002",Tag:"\u6807\u7B7E",Column:"\u6240\u5728\u5217",Status:"\u72B6\u6001","Status updated":"\u72B6\u6001\u5DF2\u66F4\u65B0","Done pauses the automation; moving the card out resumes it.":"\u653E\u8FDB\u300C\u5DF2\u5B8C\u6210\u300D\u4F1A\u6682\u505C\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u79FB\u51FA\u540E\u81EA\u52A8\u6062\u590D\u3002",Progress:"\u8FDB\u5EA6",Queued:"\u6392\u961F\u4E2D",Thinking:"\u601D\u8003\u4E2D","Running {name}":"\u6B63\u5728\u6267\u884C {name}","Writing result":"\u6574\u7406\u7ED3\u679C","Waiting for review":"\u7B49\u5F85\u9A8C\u6536","Run failed":"\u6267\u884C\u51FA\u9519",Stopped:"\u5DF2\u505C\u6B62","No session yet":"\u5C1A\u672A\u5206\u914D\u4F1A\u8BDD","Latest result":"\u6700\u65B0\u7ED3\u679C","No result yet.":"\u8FD8\u6CA1\u6709\u7ED3\u679C\u3002","A session is created the first time you run this card.":"\u7B2C\u4E00\u6B21\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u81EA\u52A8\u4E3A\u8FD9\u5F20\u5361\u521B\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u3002","From a session":"\u6765\u81EA\u4F1A\u8BDD",Session:"\u4F1A\u8BDD",Workspace:"\u5DE5\u4F5C\u533A","Default directory":"\u9ED8\u8BA4\u76EE\u5F55","Removed workspace":"\u5DF2\u79FB\u9664","Workspace updated":"\u5DE5\u4F5C\u533A\u5DF2\u66F4\u65B0","A new session starts in this workspace when you start the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u65B0\u5EFA\u4F1A\u8BDD\u3002","Scheduled runs start here too.":"\u5B9A\u65F6\u6267\u884C\u4E5F\u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u542F\u52A8\u3002","Delete this card?":"\u786E\u5B9A\u5220\u9664\u8FD9\u5F20\u5361\u5417\uFF1F","Card deleted":"\u5DF2\u5220\u9664","Card added":"\u5DF2\u6DFB\u52A0","Dispatched to its session":"\u5DF2\u6D3E\u53D1\u5230\u4F1A\u8BDD","Stopped the run":"\u5DF2\u505C\u6B62\u6267\u884C","Card accepted":"\u5DF2\u9A8C\u6536","Accepted, back to todo":"\u5DF2\u9A8C\u6536\uFF0C\u56DE\u5230\u5F85\u529E\u7B49\u4E0B\u4E00\u8F6E","Done cards cleared":"\u5DF2\u6E05\u7A7A\u5B8C\u6210\u7684\u4EFB\u52A1","Just now":"\u521A\u521A","{n}m ago":"{n} \u5206\u949F\u524D","{n}h ago":"{n} \u5C0F\u65F6\u524D","{n}d ago":"{n} \u5929\u524D","Today is {date}":"\u4ECA\u5929\u662F {date}","{n} running":"{n} \u4E2A\u8FDB\u884C\u4E2D","{n} to review":"{n} \u4E2A\u5F85\u9A8C\u6536","Task board overview":"\u4EFB\u52A1\u770B\u677F\u6982\u89C8","Nothing matches this filter.":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1\u3002","Run this card now":"\u7ACB\u5373\u6267\u884C\u8FD9\u5F20\u5361",Details:"\u8BE6\u60C5",Close:"\u5173\u95ED",Created:"\u521B\u5EFA\u4E8E",Updated:"\u66F4\u65B0\u4E8E",Steps:"\u6B65\u9AA4","Session {id}":"\u4F1A\u8BDD {id}","{n} cards":"{n} \u5F20\u5361",Description:"\u8BF4\u660E","Edit description":"\u4FEE\u6539\u8BF4\u660E","Add description":"\u8865\u5145\u8BF4\u660E","No description yet.":"\u8FD8\u6CA1\u6709\u8BF4\u660E\u3002","Description updated":"\u8BF4\u660E\u5DF2\u66F4\u65B0","Delete twice to confirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u5220\u9664","Could not reach the board":"\u770B\u677F\u6682\u65F6\u4E0D\u53EF\u7528",Retry:"\u91CD\u8BD5","Loading board\u2026":"\u6B63\u5728\u52A0\u8F7D\u770B\u677F\u2026","No tasks":"\u6CA1\u6709\u4EFB\u52A1",Automation:"\u81EA\u52A8\u5316",Off:"\u4E0D\u81EA\u52A8","On a schedule":"\u5B9A\u65F6\u6267\u884C",Hourly:"\u6BCF\u5C0F\u65F6",Daily:"\u6BCF\u5929",Weekly:"\u6BCF\u5468",Mon:"\u5468\u4E00",Tue:"\u5468\u4E8C",Wed:"\u5468\u4E09",Thu:"\u5468\u56DB",Fri:"\u5468\u4E94",Sat:"\u5468\u516D",Sun:"\u5468\u65E5",Days:"\u661F\u671F",Minute:"\u5206\u949F",Time:"\u65F6\u95F4","Every hour at :{minute}":"\u6BCF\u5C0F\u65F6 :{minute} \u5206","Daily at {time}":"\u6BCF\u5929 {time}","Weekly on {days} at {time}":"\u6BCF\u5468 {days} {time}","Custom schedule":"\u81EA\u5B9A\u4E49\u89C4\u5219",Scheduled:"\u5B9A\u65F6\u4E2D","The card runs on its own and lands in review with the latest result.":"\u5230\u70B9\u81EA\u52A8\u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u7ED3\u679C\u8FDB\u5165\u5F85\u9A8C\u6536\uFF1B\u9A8C\u6536\u540E\u56DE\u5230\u5F85\u529E\uFF0C\u7B49\u5F85\u4E0B\u4E00\u8F6E\u3002",Paused:"\u5DF2\u6682\u505C",Pause:"\u6682\u505C",Resume:"\u542F\u7528","Edit rule":"\u4FEE\u6539\u89C4\u5219","Remove automation":"\u53D6\u6D88\u81EA\u52A8\u5316","Next run":"\u4E0B\u6B21\u6267\u884C","Last run":"\u4E0A\u6B21\u6267\u884C","No upcoming run":"\u6CA1\u6709\u540E\u7EED\u6267\u884C","Not run yet":"\u8FD8\u6CA1\u6709\u6267\u884C\u8FC7","This card only runs when you start it.":"\u672A\u8BBE\u7F6E\u81EA\u52A8\u5316\uFF0C\u53EA\u6709\u4F60\u624B\u52A8\u5F00\u59CB\u65F6\u624D\u4F1A\u6267\u884C\u3002","Make it automatic":"\u8BBE\u4E3A\u81EA\u52A8\u5316","Automation updated":"\u81EA\u52A8\u5316\u5DF2\u66F4\u65B0","Automation resumed":"\u81EA\u52A8\u5316\u5DF2\u542F\u7528","Automation paused":"\u81EA\u52A8\u5316\u5DF2\u6682\u505C","Automation removed":"\u81EA\u52A8\u5316\u5DF2\u53D6\u6D88","Default space":"\u9ED8\u8BA4\u7A7A\u95F4","Switch space":"\u5207\u6362\u7A7A\u95F4",Spaces:"\u7A7A\u95F4","Space name":"\u7A7A\u95F4\u540D\u79F0","New space":"\u65B0\u5EFA\u7A7A\u95F4","Create space":"\u521B\u5EFA\u7A7A\u95F4","Delete space":"\u5220\u9664\u7A7A\u95F4","e.g. Work":"\u4F8B\u5982\uFF1A\u5DE5\u4F5C","Cards in different spaces stay separate.":"\u4E0D\u540C\u7A7A\u95F4\u7684\u5361\u7247\u4E92\u4E0D\u5E72\u6270\uFF0C\u5207\u6362\u7A7A\u95F4\u540E\u53EA\u770B\u5F97\u5230\u5F53\u524D\u7A7A\u95F4\u7684\u4EFB\u52A1\u3002","Space created":"\u7A7A\u95F4\u5DF2\u521B\u5EFA","Space deleted":"\u7A7A\u95F4\u5DF2\u5220\u9664","Delete the space {name}?":"\u786E\u5B9A\u5220\u9664\u7A7A\u95F4\u300C{name}\u300D\uFF1F","Its {n} cards move to the default space.":"\u8FD9\u4E2A\u7A7A\u95F4\u91CC\u7684 {n} \u5F20\u5361\u7247\u4F1A\u79FB\u5230\u9ED8\u8BA4\u7A7A\u95F4\uFF0C\u4E0D\u4F1A\u4E22\u5931\u3002","Codex agent":"Codex \u6267\u884C\u8005","Codex runtime":"Codex \u8FD0\u884C\u65F6","Codex available":"Codex \u53EF\u7528","Codex missing":"\u672A\u68C0\u6D4B\u5230 Codex","Codex not logged in":"Codex \u672A\u767B\u5F55","ACP adapter missing":"\u7F3A\u5C11 ACP \u9002\u914D\u5668","Codex runtime error":"Codex \u8FD0\u884C\u65F6\u51FA\u9519","Not checked yet":"\u5C1A\u672A\u68C0\u6D4B","Checking\u2026":"\u68C0\u6D4B\u4E2D\u2026","Testing\u2026":"\u6D4B\u8BD5\u4E2D\u2026","Saving\u2026":"\u4FDD\u5B58\u4E2D\u2026",Recheck:"\u91CD\u65B0\u68C0\u6D4B","Test connection":"\u6D4B\u8BD5\u8FDE\u63A5","Connection OK":"\u8FDE\u63A5\u6210\u529F","Connection failed":"\u8FDE\u63A5\u5931\u8D25",Models:"\u6A21\u578B","Codex CLI path":"Codex CLI \u8DEF\u5F84","Auto-detect":"\u81EA\u52A8\u68C0\u6D4B","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"\u7559\u7A7A\u81EA\u52A8\u68C0\u6D4B\uFF1B\u6709\u503C\u65F6\u4F5C\u4E3A CODEX_PATH \u4F20\u7ED9\u9002\u914D\u5668\u3002","Default model":"\u9ED8\u8BA4\u6A21\u578B","Codex default":"Codex \u9ED8\u8BA4","Leave empty to use the Codex default model.":"\u7559\u7A7A\u4F7F\u7528 Codex \u9ED8\u8BA4\u6A21\u578B\u3002","Run permission":"\u8FD0\u884C\u6743\u9650","Read only":"\u53EA\u8BFB","Workspace write (recommended)":"\u5DE5\u4F5C\u533A\u53EF\u5199\uFF08\u63A8\u8350\uFF09","Full access":"\u5B8C\u5168\u8BBF\u95EE","Codex sandbox keeps runs inside the card workspace.":"Codex \u6C99\u7BB1\u628A\u8FD0\u884C\u9650\u5236\u5728\u5361\u7247\u5DE5\u4F5C\u533A\u5185\u3002","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"\u5B8C\u5168\u8BBF\u95EE\u4F1A\u8BA9 Codex \u8131\u79BB\u5DE5\u4F5C\u533A\u6C99\u7BB1\uFF0C\u4EC5\u5BF9\u53EF\u4FE1\u7684\u5361\u4F7F\u7528\u3002","Auto-approve tool calls":"\u81EA\u52A8\u786E\u8BA4\u5DE5\u5177\u8C03\u7528","Unattended cards need this. The Codex sandbox still applies.":"\u65E0\u4EBA\u503C\u5B88\u7684\u5361\u9700\u8981\u5B83\uFF1BCodex \u6C99\u7BB1\u4ECD\u7136\u751F\u6548\u3002",Advanced:"\u9AD8\u7EA7","ACP adapter command":"ACP \u9002\u914D\u5668\u547D\u4EE4","Leave empty to use npx or a codex-acp already on PATH.":"\u7559\u7A7A\u5219\u7528 npx \u6216 PATH \u91CC\u5DF2\u6709\u7684 codex-acp\u3002","Installed at":"\u5B89\u88C5\u4F4D\u7F6E",Version:"\u7248\u672C",Login:"\u767B\u5F55","ACP adapter":"ACP \u9002\u914D\u5668","Codex config saved":"Codex \u914D\u7F6E\u5DF2\u4FDD\u5B58","No response from the host":"\u5BBF\u4E3B\u6CA1\u6709\u54CD\u5E94","Could not save":"\u4FDD\u5B58\u5931\u8D25",Executor:"\u6267\u884C\u8005","DSH session":"DSH \u4F1A\u8BDD","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"\u901A\u8FC7 ACP \u8C03\u7528\u672C\u673A Codex CLI\u3002","Open the agent settings to check Codex.":"\u6253\u5F00 agent \u8BBE\u7F6E\u68C0\u67E5 Codex\u3002","Codex runs this card over ACP in its workspace. Automation still works.":"Codex \u4F1A\u5728\u5DE5\u4F5C\u533A\u91CC\u901A\u8FC7 ACP \u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u81EA\u52A8\u5316\u7167\u5E38\u751F\u6548\u3002","DSH runs this card in a session it owns.":"DSH \u4F1A\u4E3A\u8FD9\u5F20\u5361\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u6267\u884C\u3002","Stop the run before switching executor.":"\u5148\u505C\u6B62\u6267\u884C\uFF0C\u624D\u80FD\u5207\u6362\u6267\u884C\u8005\u3002","Executor updated":"\u6267\u884C\u8005\u5DF2\u66F4\u65B0","Dispatched to Codex":"\u5DF2\u6D3E\u53D1\u7ED9 Codex","Stopped the Codex run":"\u5DF2\u505C\u6B62 Codex \u8FD0\u884C","Codex run":"Codex \u8FD0\u884C","No Codex run yet.":"\u8FD8\u6CA1\u6709 Codex \u8FD0\u884C\u3002","Codex starts in this workspace when you run the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u8C03\u7528 Codex\u3002",Today:"\u4ECA\u5929","Last 7 days":"\u6700\u8FD1 7 \u5929","Last 30 days":"\u6700\u8FD1 30 \u5929","Filter done by date":"\u6309\u5B8C\u6210\u65E5\u671F\u7B5B\u9009","No done cards match this filter":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u5DF2\u5B8C\u6210\u5361\u7247","Run todo in order":"\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E","Stop the queue":"\u505C\u6B62\u961F\u5217","Queue {done}/{total}":"\u6267\u884C\u4E2D {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"\u6309\u4ECE\u4E0A\u5230\u4E0B\u7684\u987A\u5E8F\u6267\u884C {n} \u5F20\u5F85\u529E\u5361\uFF0C\u6210\u529F\u7684\u5361\u81EA\u52A8\u8FDB\u5165\u5DF2\u5B8C\u6210\u3002","Add todo cards to run them in order.":"\u5F85\u529E\u91CC\u6709\u5361\u7247\u540E\u5C31\u80FD\u6309\u987A\u5E8F\u6267\u884C\u3002","Scheduled cards are not part of the queue.":"\u5B9A\u65F6\u4EFB\u52A1\u5361\u4E0D\u8FDB\u5165\u961F\u5217\uFF0C\u7531\u5404\u81EA\u7684\u5B9A\u65F6\u89C4\u5219\u6267\u884C\u3002","Queue started: {n} cards":"\u5DF2\u5F00\u59CB\u6267\u884C {n} \u5F20\u5F85\u529E\u5361","Queue stopped; the running card finishes first":"\u961F\u5217\u5DF2\u505C\u6B62\uFF0C\u6B63\u5728\u6267\u884C\u7684\u5361\u4F1A\u8DD1\u5B8C","Queue finished":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5","Queue finished, but some cards need review":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5\uFF0C\u4F46\u6709\u5361\u7247\u6CA1\u8DD1\u6210\u529F\uFF0C\u7559\u5728\u5F85\u9A8C\u6536"},Bt={"Task board":"Task board",Todo:"Todo","In progress":"In progress","In review":"In review",Done:"Done","New task":"New task","Search cards":"Search cards",All:"All",Active:"Active","To review":"To review","Clear done":"Clear done","No cards yet":"No cards yet","Drop here":"Drop here","Add a task":"Add a task",Run:"Run",Stop:"Stop","Open session":"Open session",Accept:"Accept","Mark done":"Mark done","Back to todo":"Back to todo",Rerun:"Rerun",Delete:"Delete",Cancel:"Cancel",Create:"Create task",Save:"Save",Title:"Title",Rename:"Rename","Title updated":"Title updated","What needs to happen?":"What needs to happen?",Notes:"Notes","Any details, links, or acceptance criteria.":"Any details, links, or acceptance criteria.",Tag:"Tag",Column:"Column",Status:"Status","Status updated":"Status updated","Done pauses the automation; moving the card out resumes it.":"Done pauses the automation; moving the card out resumes it.",Progress:"Progress",Queued:"Queued",Thinking:"Thinking","Running {name}":"Running {name}","Writing result":"Writing result","Waiting for review":"Waiting for review","Run failed":"Run failed",Stopped:"Stopped","No session yet":"No session yet","Latest result":"Latest result","No result yet.":"No result yet.","A session is created the first time you run this card.":"A session is created the first time you run this card.","From a session":"From a session",Session:"Session",Workspace:"Workspace","Default directory":"Default directory","Removed workspace":"removed","Workspace updated":"Workspace updated","A new session starts in this workspace when you start the card.":"A new session starts in this workspace when you start the card.","Scheduled runs start here too.":"Scheduled runs start here too.","Delete this card?":"Delete this card?","Card deleted":"Card deleted","Card added":"Card added","Dispatched to its session":"Dispatched to its session","Stopped the run":"Stopped the run","Card accepted":"Card accepted","Accept this run":"Accept this run","Accepted, back to todo":"Accepted, back to todo","Done cards cleared":"Done cards cleared","Just now":"Just now","{n}m ago":"{n}m ago","{n}h ago":"{n}h ago","{n}d ago":"{n}d ago","Today is {date}":"Today is {date}","{n} running":"{n} running","{n} to review":"{n} to review","Task board overview":"Task board overview","Nothing matches this filter.":"Nothing matches this filter.","Run this card now":"Run this card now",Details:"Details",Close:"Close",Created:"Created",Updated:"Updated",Steps:"Steps","Session {id}":"Session {id}","{n} cards":"{n} cards",Description:"Description","Edit description":"Edit description","Add description":"Add description","No description yet.":"No description yet.","Description updated":"Description updated","Delete twice to confirm":"Click again to delete","Could not reach the board":"Could not reach the board",Retry:"Retry","Loading board\u2026":"Loading board\u2026","No tasks":"No tasks",Automation:"Automation",Off:"Off","On a schedule":"On a schedule",Hourly:"Hourly",Daily:"Daily",Weekly:"Weekly",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Sun:"Sun",Days:"Days",Minute:"Minute",Time:"Time","Every hour at :{minute}":"Every hour at :{minute}","Daily at {time}":"Daily at {time}","Weekly on {days} at {time}":"Weekly on {days} at {time}","Custom schedule":"Custom schedule",Scheduled:"Scheduled","The card runs on its own and lands in review with the latest result.":"The card runs on its own and lands in review with the latest result.",Paused:"Paused",Pause:"Pause",Resume:"Resume","Edit rule":"Edit rule","Remove automation":"Remove automation","Next run":"Next run","Last run":"Last run","No upcoming run":"No upcoming run","Not run yet":"Not run yet","This card only runs when you start it.":"This card only runs when you start it.","Make it automatic":"Make it automatic","Automation updated":"Automation updated","Automation resumed":"Automation resumed","Automation paused":"Automation paused","Automation removed":"Automation removed","Default space":"Default space","Switch space":"Switch space",Spaces:"Spaces","Space name":"Space name","New space":"New space","Create space":"Create space","Delete space":"Delete space","e.g. Work":"e.g. Work","Cards in different spaces stay separate.":"Cards in different spaces stay separate; switching shows only that space.","Space created":"Space created","Space deleted":"Space deleted","Delete the space {name}?":"Delete the space {name}?","Its {n} cards move to the default space.":"Its {n} cards move to the default space.","Codex agent":"Codex agent","Codex runtime":"Codex runtime","Codex available":"Codex available","Codex missing":"Codex missing","Codex not logged in":"Codex not logged in","ACP adapter missing":"ACP adapter missing","Codex runtime error":"Codex runtime error","Not checked yet":"Not checked yet","Checking\u2026":"Checking\u2026","Testing\u2026":"Testing\u2026","Saving\u2026":"Saving\u2026",Recheck:"Recheck","Test connection":"Test connection","Connection OK":"Connection OK","Connection failed":"Connection failed",Models:"Models","Codex CLI path":"Codex CLI path","Auto-detect":"Auto-detect","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.","Default model":"Default model","Codex default":"Codex default","Leave empty to use the Codex default model.":"Leave empty to use the Codex default model.","Run permission":"Run permission","Read only":"Read only","Workspace write (recommended)":"Workspace write (recommended)","Full access":"Full access","Codex sandbox keeps runs inside the card workspace.":"Codex sandbox keeps runs inside the card workspace.","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.","Auto-approve tool calls":"Auto-approve tool calls","Unattended cards need this. The Codex sandbox still applies.":"Unattended cards need this. The Codex sandbox still applies.",Advanced:"Advanced","ACP adapter command":"ACP adapter command","Leave empty to use npx or a codex-acp already on PATH.":"Leave empty to use npx or a codex-acp already on PATH.","Installed at":"Installed at",Version:"Version",Login:"Login","ACP adapter":"ACP adapter","Codex config saved":"Codex config saved","No response from the host":"No response from the host","Could not save":"Could not save",Executor:"Executor","DSH session":"DSH session","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"Runs over ACP with the local Codex CLI.","Open the agent settings to check Codex.":"Open the agent settings to check Codex.","Codex runs this card over ACP in its workspace. Automation still works.":"Codex runs this card over ACP in its workspace. Automation still works.","DSH runs this card in a session it owns.":"DSH runs this card in a session it owns.","Stop the run before switching executor.":"Stop the run before switching executor.","Executor updated":"Executor updated","Dispatched to Codex":"Dispatched to Codex","Stopped the Codex run":"Stopped the Codex run","Codex run":"Codex run","No Codex run yet.":"No Codex run yet.","Codex starts in this workspace when you run the card.":"Codex starts in this workspace when you run the card.",Today:"Today","Last 7 days":"Last 7 days","Last 30 days":"Last 30 days","Filter done by date":"Filter done by date","No done cards match this filter":"No done cards match this filter","Run todo in order":"Run todo in order","Stop the queue":"Stop the queue","Queue {done}/{total}":"Queue {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"Run {n} todo cards from top to bottom; finished cards go to Done.","Add todo cards to run them in order.":"Add todo cards to run them in order.","Scheduled cards are not part of the queue.":"Scheduled cards are not part of the queue.","Queue started: {n} cards":"Queue started: {n} cards","Queue stopped; the running card finishes first":"Queue stopped; the running card finishes first","Queue finished":"Queue finished","Queue finished, but some cards need review":"Queue finished, but some cards need review"},K=null;function Oe(e){K=e}function $e(e){return e.locale.register(se,{en:Bt,zh:ye,"zh-CN":ye,"zh-TW":ye})}function qe(){return K}function ie(){return Fe.default.useSyncExternalStore(e=>K.locale.subscribe(e),()=>K.locale.getLocale().id,()=>"en"),K.locale.bind(se)}function X(){try{return K?.locale?.getLocale?.().id||"en"}catch{return"en"}}function G(e,a){if(!e)return"";let r=Math.max(0,Date.now()-e),n=Math.floor(r/6e4);if(n<1)return a("Just now");if(n<60)return a("{n}m ago",{n});let o=Math.floor(n/60);return o<24?a("{n}h ago",{n:o}):a("{n}d ago",{n:Math.floor(o/24)})}function le(e,a){if(!e)return"";try{return new Intl.DateTimeFormat(a||X(),{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return new Date(e).toLocaleString()}}function Ut(e,a=Date.now()){if(e==="all")return null;let r=new Date(a);if(r.setHours(0,0,0,0),e==="today")return r.getTime();let n=e==="30d"?29:6;return r.setDate(r.getDate()-n),r.getTime()}function He(e,a,r=Date.now()){let n=Ut(a,r);return n===null?!0:Number(e?.finishedAt||e?.updatedAt||0)>=n}var c=U(require("react"),1);function R({size:e=16,strokeWidth:a=1.9,children:r,...n}){return c.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...n},r)}var ce=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M12 5v14M5 12h14"})),we=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M8 5.5v13l11-6.5-11-6.5z",fill:"currentColor",stroke:"none"})),Ee=e=>c.default.createElement(R,e,c.default.createElement("rect",{x:7,y:7,width:10,height:10,rx:2,fill:"currentColor",stroke:"none"})),Y=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M5 12.5l4.2 4.2L19 7"})),ke=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M4 7h16"}),c.default.createElement("path",{d:"M10 4h4l1 3H9l1-3z"}),c.default.createElement("path",{d:"M6.5 7l.8 12.2A1.8 1.8 0 009.1 21h5.8a1.8 1.8 0 001.8-1.8L17.5 7"}),c.default.createElement("path",{d:"M10 11v6M14 11v6"})),Ce=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M14 4h6v6"}),c.default.createElement("path",{d:"M20 4l-9 9"}),c.default.createElement("path",{d:"M18 14v4.5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6H10"})),Qe=e=>c.default.createElement(R,e,c.default.createElement("circle",{cx:11,cy:11,r:6.5}),c.default.createElement("path",{d:"M16 16l4 4"})),ee=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));var de=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M20 12a8 8 0 10-3.2 6.4L20 20l-1.1-3.4A7.9 7.9 0 0020 12z"})),Be=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M3.5 7.5a2 2 0 012-2h3.2l1.8 2h6.5a2 2 0 012 2v8a2 2 0 01-2 2h-11.5a2 2 0 01-2-2v-10z"})),pe=e=>c.default.createElement(R,e,c.default.createElement("circle",{cx:12,cy:12,r:8.5}),c.default.createElement("path",{d:"M12 7.5V12l3 2"})),Ue=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z"}),c.default.createElement("path",{d:"M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"})),je=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M9 6l6 6-6 6"})),_e=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M12 3.6l8.4 4.2-8.4 4.2-8.4-4.2 8.4-4.2z"}),c.default.createElement("path",{d:"M4.2 12l7.8 3.9 7.8-3.9"}),c.default.createElement("path",{d:"M4.2 16.2l7.8 3.9 7.8-3.9"})),Ke=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M4.5 19.5h4L19 9a2.1 2.1 0 000-3l-1-1a2.1 2.1 0 00-3 0L4.5 15.5v4z"}),c.default.createElement("path",{d:"M13.8 6.2l4 4"})),ue=e=>c.default.createElement(R,e,c.default.createElement("path",{d:"M20 11a8 8 0 10-2.6 6.3"}),c.default.createElement("path",{d:"M20 5v6h-6"})),te=e=>c.default.createElement(R,e,c.default.createElement("rect",{x:4,y:8,width:16,height:11,rx:3.4}),c.default.createElement("path",{d:"M12 4.2v3.8"}),c.default.createElement("circle",{cx:9.2,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),c.default.createElement("circle",{cx:14.8,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),c.default.createElement("path",{d:"M9.6 16.1h4.8"}));function Xe({size:e=22,active:a=!1}){return c.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a?2.1:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},c.default.createElement("rect",{x:3,y:4,width:18,height:16,rx:3.4}),c.default.createElement("path",{d:"M8.2 8.2v7.6M12 8.2v4.6M15.8 8.2v5.6"}))}function Ye({size:e=26}){return c.default.createElement("span",{className:"tb-avatar",style:{width:e,height:e},"aria-hidden":"true"},c.default.createElement("svg",{width:e*.58,height:e*.58,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},c.default.createElement("path",{d:"M12 4l1.7 4.6L18 10.3l-4.3 1.7L12 16.6l-1.7-4.6L6 10.3l4.3-1.7L12 4z"})))}var Ve=`/* \u4EFB\u52A1\u770B\u677F\u6837\u5F0F\uFF1A\u989C\u8272\u8D70 DSH \u8BED\u4E49 token\uFF0C\u5217\u4E0E\u5361\u7247\u7528\u4F4E\u9971\u548C\u5F69\u8272\u70B9\u7F00\u3002 */
.tb-root {
  --tb-ink: var(--dsw-alias-label-primary);
  --tb-ink2: var(--dsw-alias-label-secondary);
  --tb-line: var(--dsw-alias-border-l1);
  --tb-line2: var(--dsw-alias-border-l2);
  --tb-surface: var(--dsw-alias-bg-layer-1);
  --tb-overlay: var(--dsw-alias-bg-overlay);
  --tb-brand: var(--dsw-alias-brand-primary);
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
  color: var(--tb-ink);
  font-size: 14px;
  line-height: 22px;
  -webkit-font-smoothing: antialiased;
}
.tb-root *,
.tb-root *::before,
.tb-root *::after { box-sizing: border-box; }
.tb-root :is(button, input, textarea, select) { font: inherit; color: inherit; }
.tb-root :is(h1, h2, h3, h4, p, pre) { margin: 0; }
.tb-root :is(button) { border: 0; background: none; cursor: pointer; }
.tb-root :is(button):disabled { cursor: default; opacity: .55; }
.tb-root :focus-visible { outline: 2px solid var(--tb-brand); outline-offset: 2px; }
.tb-spacer { flex: 1; min-width: 0; }

/* \u80CC\u666F\u6C1B\u56F4 */
.tb-ambient { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.tb-ambient i { position: absolute; border-radius: 50%; filter: blur(70px); opacity: .55; }
.tb-ambient i:nth-child(1) { width: 46vw; height: 46vw; left: -14vw; top: -20vw; background: radial-gradient(circle, #b7c6ff 0%, transparent 66%); }
.tb-ambient i:nth-child(2) { width: 40vw; height: 40vw; right: -10vw; top: -16vw; background: radial-gradient(circle, #ffc3d8 0%, transparent 66%); }
.tb-ambient i:nth-child(3) { width: 44vw; height: 44vw; left: 28vw; bottom: -30vw; background: radial-gradient(circle, #bdeed9 0%, transparent 68%); }
.tb-root { background-color: var(--dsw-alias-bg-base); }

/* \u9875\u5934 */
.tb-head {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 22px;
  padding: 24px 26px 16px;
  flex-wrap: wrap;
}
.tb-head-title { display: flex; gap: 15px; align-items: flex-start; min-width: 0; }
.tb-kicker {
  padding-top: 9px;
  min-width: 46px;
  font-size: 11px;
  line-height: 14px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--tb-ink2);
}
.tb-head h1 { font-size: 25px; line-height: 32px; font-weight: 650; letter-spacing: -.015em; }
.tb-head p { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 3px; font-size: 12.5px; line-height: 18px; color: var(--tb-ink2); }
.tb-sep { opacity: .48; }
.tb-head-tools { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }

.tb-search {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 11px;
  min-width: 180px;
  border-radius: 12px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 76%, transparent);
  color: var(--tb-ink2);
  transition: border-color .16s ease, box-shadow .16s ease;
}
.tb-search:focus-within { border-color: color-mix(in srgb, var(--tb-brand) 45%, var(--tb-line)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--tb-brand) 13%, transparent); }
.tb-search input { flex: 1; min-width: 0; border: 0; background: none; outline: none; font-size: 12.5px; color: var(--tb-ink); }
.tb-search input::placeholder { color: color-mix(in srgb, var(--tb-ink2) 82%, transparent); }
.tb-search-clear { display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; color: var(--tb-ink2); }
.tb-search-clear:hover { background: color-mix(in srgb, var(--tb-ink) 9%, transparent); color: var(--tb-ink); }

.tb-filters {
  display: flex;
  gap: 2px;
  padding: 3px;
  border-radius: 12px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 70%, transparent);
}
.tb-filters button {
  height: 28px;
  padding: 0 11px;
  border-radius: 9px;
  font-size: 12px;
  color: var(--tb-ink2);
  transition: background .16s ease, color .16s ease;
}
.tb-filters button:hover { color: var(--tb-ink); }
.tb-filters button.is-on {
  background: var(--tb-overlay);
  color: var(--tb-ink);
  box-shadow: 0 1px 2px color-mix(in srgb, #191539 12%, transparent), 0 0 0 1px color-mix(in srgb, var(--tb-line) 90%, transparent);
}

.tb-primary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 16px;
  border-radius: 12px;
  background: var(--tb-ink);
  color: var(--dsw-alias-bg-base);
  font-size: 12.5px;
  font-weight: 600;
  box-shadow: 0 10px 22px -14px color-mix(in srgb, #171233 70%, transparent);
  transition: transform .16s ease, box-shadow .16s ease, opacity .16s ease;
}
.tb-primary:hover { transform: translateY(-1px); box-shadow: 0 14px 26px -14px color-mix(in srgb, #171233 75%, transparent); }
.tb-primary:active { transform: translateY(0); }

/* \u770B\u677F */
.tb-board-wrap { position: relative; z-index: 1; flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 0 26px 24px; }
.tb-board {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(212px, 1fr));
  gap: 13px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 2px;
}
.tb-col {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  padding: 5px;
  border-radius: 20px;
  border: 1px solid color-mix(in srgb, var(--tb-accent) 17%, var(--tb-line));
  background: color-mix(in srgb, var(--tb-surface) 93%, var(--tb-accent));
  transition: background .18s ease, border-color .18s ease, box-shadow .18s ease;
}
.tb-col.is-over {
  border-color: color-mix(in srgb, var(--tb-accent) 48%, transparent);
  background: color-mix(in srgb, var(--tb-surface) 85%, var(--tb-accent));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tb-accent) 26%, transparent);
}
.tb-col-head { display: flex; align-items: center; gap: 7px; padding: 9px 9px 8px; }
.tb-col-head h2 { font-size: 12.5px; font-weight: 600; letter-spacing: .01em; white-space: nowrap; }
.tb-col-dot {
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: 50%;
  background: var(--tb-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tb-accent) 22%, transparent);
}
.tb-col-count {
  min-width: 19px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tb-accent) 15%, transparent);
  color: color-mix(in srgb, var(--tb-accent) 55%, var(--tb-ink));
  font-size: 10.5px;
  font-weight: 600;
  line-height: 18px;
  text-align: center;
}
.tb-col-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 1px 5px 7px;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
}
.tb-col-body::-webkit-scrollbar { width: 7px; }
.tb-col-body::-webkit-scrollbar-thumb { background: color-mix(in srgb, var(--tb-ink) 14%, transparent); border-radius: 99px; }
.tb-col-body::-webkit-scrollbar-track { background: transparent; }
.tb-empty {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 64px;
  border-radius: 14px;
  border: 1px dashed color-mix(in srgb, var(--tb-accent) 28%, transparent);
  color: color-mix(in srgb, var(--tb-ink2) 78%, transparent);
  font-size: 11px;
}

/* \u5361\u7247 */
.tb-card {
  flex: none;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 12px 9px;
  border-radius: 15px;
  border: 1px solid color-mix(in srgb, var(--tb-line) 82%, transparent);
  background: var(--dsw-alias-bg-base);
  box-shadow: 0 1px 2px color-mix(in srgb, #191539 5%, transparent), 0 14px 26px -24px color-mix(in srgb, #191539 60%, transparent);
  cursor: pointer;
  transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;
}
.tb-card:hover {
  transform: translateY(-1px);
  border-color: color-mix(in srgb, var(--tb-accent) 34%, var(--tb-line));
  box-shadow: 0 2px 4px color-mix(in srgb, #191539 6%, transparent), 0 18px 30px -22px color-mix(in srgb, #191539 62%, transparent);
}
.tb-card:active { transform: translateY(0); }
.tb-card.is-dragging { opacity: .45; cursor: grabbing; }
.tb-card-chips { display: flex; flex-wrap: wrap; gap: 5px; }
.tb-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--tb-accent) 15%, var(--tb-surface));
  color: color-mix(in srgb, var(--tb-accent) 58%, var(--tb-ink));
  font-size: 10.5px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: .01em;
}
.tb-chip.is-quiet {
  background: color-mix(in srgb, var(--tb-ink2) 10%, transparent);
  color: var(--tb-ink2);
  font-weight: 500;
}
.tb-card-title {
  /* \u6807\u9898\u6309\u5361\u7247\u5BBD\u5EA6\u6362\u884C\uFF0C\u4E0D\u505A\u884C\u6570\u6298\u53E0\uFF08\u89C1 docs/plans/2026-12-card-title-wrap.md\uFF09 */
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 600;
  line-height: 19px;
  letter-spacing: -.005em;
  color: var(--tb-ink);
}
.tb-card-note {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 11.5px;
  line-height: 17px;
  color: var(--tb-ink2);
}
.tb-card-live { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--tb-ink2); }
.tb-steps { opacity: .7; }
.tb-pulse {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--tb-accent);
  animation: tb-pulse 1.9s cubic-bezier(.4, 0, .6, 1) infinite;
}
@keyframes tb-pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--tb-accent) 55%, transparent); }
  70% { box-shadow: 0 0 0 6px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}
.tb-card-progress { display: flex; flex-direction: column; gap: 5px; }
.tb-progress-top { display: flex; align-items: baseline; justify-content: space-between; font-size: 10.5px; color: var(--tb-ink2); }
.tb-progress-top b { font-size: 11px; font-weight: 600; color: color-mix(in srgb, var(--tb-ink) 88%, var(--tb-ink2)); }
.tb-dots { display: flex; gap: 4px; }
.tb-dots span {
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tb-ink) 10%, transparent);
  transition: background .3s ease;
}
.tb-dots span.is-on { background: var(--tb-accent); }
.tb-card-foot { display: flex; align-items: center; gap: 5px; margin-top: 1px; }
.tb-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 50%;
  background: color-mix(in srgb, var(--tb-accent) 20%, var(--tb-surface));
  color: color-mix(in srgb, var(--tb-accent) 62%, var(--tb-ink));
}
.tb-time { font-size: 10.5px; color: color-mix(in srgb, var(--tb-ink2) 88%, transparent); }

.tb-iconbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 8px;
  color: var(--tb-ink2);
  transition: background .15s ease, color .15s ease;
}
.tb-iconbtn:hover { background: color-mix(in srgb, var(--tb-ink) 8%, transparent); color: var(--tb-ink); }
.tb-iconbtn.is-danger:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent); color: var(--dsw-alias-state-error-primary); }

/* \u72B6\u6001\u3001\u6309\u94AE\u3001\u8868\u5355 */
.tb-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: 10px;
  border: 1px solid var(--tb-line2);
  background: transparent;
  color: var(--tb-ink);
  font-size: 12.5px;
  font-weight: 550;
  white-space: nowrap;
  transition: background .15s ease, border-color .15s ease, opacity .15s ease;
}
.tb-btn:hover { background: color-mix(in srgb, var(--tb-ink) 6%, transparent); }
.tb-btn.is-primary { background: var(--tb-ink); border-color: transparent; color: var(--dsw-alias-bg-base); }
.tb-btn.is-primary:hover { opacity: .9; background: var(--tb-ink); }
.tb-btn.is-danger { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 34%, transparent); color: var(--dsw-alias-state-error-primary); }
.tb-btn.is-danger:hover, .tb-btn.is-danger.is-armed { background: var(--dsw-alias-state-error-primary); color: #fff; border-color: transparent; }
.tb-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tb-accent) 15%, transparent);
  color: color-mix(in srgb, var(--tb-accent) 55%, var(--tb-ink));
  font-size: 11px;
  font-weight: 600;
}
.tb-status i { width: 6px; height: 6px; border-radius: 50%; background: var(--tb-accent); }

/* \u5F39\u5C42 */
.tb-scrim {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 22px;
  background: color-mix(in srgb, #12102a 32%, transparent);
  backdrop-filter: blur(6px);
  animation: tb-fade .18s ease both;
}
.tb-scrim.is-side { align-items: stretch; justify-content: flex-end; padding: 12px; }
.tb-dialog, .tb-sheet {
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-radius: 20px;
  border: 1px solid var(--tb-line);
  background: var(--tb-overlay);
  box-shadow: 0 44px 90px -42px color-mix(in srgb, #100c28 70%, transparent);
}
.tb-dialog { width: min(520px, 100%); max-height: min(86vh, 780px); animation: tb-pop .2s cubic-bezier(.2, .8, .2, 1) both; }
.tb-sheet { width: min(468px, 100%); animation: tb-slide .24s cubic-bezier(.2, .8, .2, 1) both; }
.tb-dialog-head { display: flex; align-items: flex-start; gap: 10px; padding: 17px 18px 11px 20px; }
/* \u957F\u6807\u9898\u6309\u5934\u533A\u5BBD\u5EA6\u6362\u884C\uFF0C\u4E0D\u518D\u5355\u884C\u7701\u7565\uFF1B\u7F16\u8F91/\u5173\u95ED\u6309\u94AE\u8DDF\u7740\u8D34\u9876 */
.tb-dialog-head h2 { flex: 1; min-width: 0; padding-top: 2px; font-size: 15.5px; font-weight: 600; overflow-wrap: anywhere; }
.tb-dialog-head-actions { display: flex; align-items: center; gap: 2px; flex: none; }
/* \u62BD\u5C49\u6807\u9898\u539F\u4F4D\u7F16\u8F91\uFF1A\u8F93\u5165\u6846\u9876\u6389 h2 \u7684\u4F4D\u7F6E\uFF0C\u5BBD\u5EA6\u8DDF\u7740\u6807\u9898\u533A\u8D70 */
.tb-title-edit { flex: 1; min-width: 0; display: flex; }
.tb-title-edit input {
  width: 100%;
  padding: 6px 10px;
  border-radius: 9px;
  border: 1px solid color-mix(in srgb, var(--tb-brand) 48%, var(--tb-line));
  background: color-mix(in srgb, var(--tb-surface) 70%, transparent);
  font-size: 15px;
  font-weight: 600;
  color: var(--tb-ink);
  outline: none;
}
.tb-title-edit input:focus { box-shadow: 0 0 0 3px color-mix(in srgb, var(--tb-brand) 13%, transparent); }
.tb-dialog-body { flex: 1; min-height: 0; overflow-y: auto; padding: 3px 20px 20px; }
.tb-dialog-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 13px 18px;
  border-top: 1px solid var(--tb-line);
}
.tb-form { display: flex; flex-direction: column; gap: 13px; }
.tb-form .tb-dialog-foot { margin: 6px -20px -20px; padding: 13px 20px; }
.tb-field { display: flex; flex-direction: column; gap: 6px; font-size: 11.5px; color: var(--tb-ink2); }
.tb-field input, .tb-field textarea, .tb-field select {
  width: 100%;
  padding: 9px 11px;
  border-radius: 10px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 62%, transparent);
  font-size: 13px;
  line-height: 19px;
  color: var(--tb-ink);
  outline: none;
  transition: border-color .15s ease, box-shadow .15s ease;
}
.tb-field textarea { resize: vertical; min-height: 76px; }
.tb-field input:focus, .tb-field textarea:focus, .tb-field select:focus {
  border-color: color-mix(in srgb, var(--tb-brand) 55%, var(--tb-line));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tb-brand) 13%, transparent);
}
.tb-field-row { display: grid; grid-template-columns: 1fr 1.35fr; gap: 12px; align-items: start; }
.tb-seg { display: flex; flex-wrap: wrap; gap: 4px; padding-top: 1px; }
.tb-seg button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 31px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--tb-line);
  color: var(--tb-ink2);
  font-size: 11px;
  transition: background .15s ease, border-color .15s ease, color .15s ease;
}
.tb-seg button i { width: 6px; height: 6px; border-radius: 50%; background: var(--tb-accent); }
.tb-seg button.is-on {
  border-color: color-mix(in srgb, var(--tb-accent) 42%, transparent);
  background: color-mix(in srgb, var(--tb-accent) 12%, transparent);
  color: var(--tb-ink);
}
.tb-tagrow { display: flex; flex-wrap: wrap; gap: 5px; }
.tb-tagchip { padding: 3px 8px; border-radius: 6px; background: color-mix(in srgb, var(--tb-ink) 7%, transparent); font-size: 10.5px; color: var(--tb-ink2); }
.tb-tagchip:hover { background: color-mix(in srgb, var(--tb-ink) 12%, transparent); color: var(--tb-ink); }

/* \u8BE6\u60C5 */
.tb-detail { display: flex; flex-direction: column; gap: 17px; }
.tb-detail-chips { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.tb-block h4 { margin-bottom: 8px; font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--tb-ink2); }
.tb-bar { height: 6px; margin-top: 8px; border-radius: 999px; background: color-mix(in srgb, var(--tb-ink) 9%, transparent); overflow: hidden; }
.tb-bar i { display: block; height: 100%; border-radius: inherit; background: var(--tb-accent, var(--tb-brand)); transition: width .45s ease; }
.tb-prose { white-space: pre-wrap; font-size: 12.5px; line-height: 20px; }
/* \u5907\u6CE8\u53EF\u4EE5\u5F88\u957F\uFF08\u4E0A\u9650 20000 \u5B57\uFF09\uFF0C\u8BE6\u60C5\u91CC\u9650\u9AD8\u6EDA\u52A8\uFF0C\u522B\u628A\u9762\u677F\u6491\u7206 */
.tb-prose-note { max-height: 320px; overflow: auto; padding-right: 4px; }
/* \u8BE6\u60C5\u91CC\u6539\u8BF4\u660E\uFF1A\u591A\u884C\u6587\u672C\u57DF\u7ED9\u8DB3\u9AD8\u5EA6\uFF0C\u957F\u8BF4\u660E\u4E0D\u81F3\u4E8E\u53EA\u9732\u4E09\u884C */
.tb-note-field textarea { min-height: 132px; font-size: 12.5px; line-height: 20px; }
.tb-result {
  padding: 11px 12px;
  max-height: 300px;
  overflow: auto;
  border-radius: 11px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 66%, transparent);
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace;
  font-size: 11.5px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--tb-ink);
}
.tb-error {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
  font-size: 11.5px;
  line-height: 17px;
  white-space: pre-wrap;
}
.tb-session { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tb-session code { padding: 3px 8px; border-radius: 7px; background: color-mix(in srgb, var(--tb-ink) 7%, transparent); font-size: 11px; }
.tb-workspace { gap: 7px; }
.tb-workspace-path {
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace;
  font-size: 10.5px;
  line-height: 16px;
  color: var(--tb-ink2);
  word-break: break-all;
}
.tb-muted { font-size: 12px; line-height: 19px; color: var(--tb-ink2); }
.tb-meta { font-size: 10.5px; color: var(--tb-ink2); opacity: .8; }

/* \u53CD\u9988 */
.tb-toast {
  position: fixed;
  left: 50%;
  bottom: 26px;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 999px;
  border: 1px solid var(--tb-line);
  background: var(--tb-overlay);
  box-shadow: 0 22px 44px -22px color-mix(in srgb, #100c28 55%, transparent);
  font-size: 12px;
  transform: translateX(-50%);
  animation: tb-toast-in .22s cubic-bezier(.2, .8, .2, 1) both;
}
.tb-toast.is-error { color: var(--dsw-alias-state-error-primary); }
.tb-fail { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: var(--tb-ink2); font-size: 12.5px; }
.tb-fail span { font-size: 11.5px; opacity: .8; }
.tb-loading { flex: 1; display: grid; place-items: center; color: var(--tb-ink2); font-size: 12.5px; }
.tb-none { padding: 12px 4px 0; font-size: 11.5px; color: var(--tb-ink2); }

.tb-root.is-narrow .tb-head { flex-direction: column; align-items: flex-start; }
.tb-root.is-narrow .tb-head-tools { width: 100%; }
.tb-root.is-narrow .tb-search { flex: 1; min-width: 140px; }

@keyframes tb-fade { from { opacity: 0; } }
@keyframes tb-pop { from { opacity: 0; transform: translateY(8px) scale(.985); } }
@keyframes tb-slide { from { opacity: 0; transform: translateX(18px); } }
@keyframes tb-toast-in { from { opacity: 0; transform: translate(-50%, 8px); } }

@media (prefers-reduced-motion: reduce) {
  .tb-root *, .tb-root *::before, .tb-root *::after { animation-duration: .001ms !important; transition-duration: .001ms !important; }
}

/* \u81EA\u52A8\u5316\uFF1A\u5361\u4E0A\u7684\u5B9A\u65F6\u5FBD\u6807\u3001\u65B0\u5EFA\u4E0E\u8BE6\u60C5\u91CC\u7684\u89C4\u5219\u7F16\u8F91\u5668 */
.tb-chip.is-time {
  background: color-mix(in srgb, var(--tb-brand) 14%, var(--tb-surface));
  color: color-mix(in srgb, var(--tb-brand) 72%, var(--tb-ink));
  font-weight: 600;
}
.tb-chip.is-muted { opacity: .55; }
.tb-auto-field { gap: 7px; }
.tb-auto-editor {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 11px 12px;
  border-radius: 11px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 55%, transparent);
}
.tb-auto-time { max-width: 148px; }
.tb-weekdays { display: flex; flex-wrap: wrap; gap: 4px; }
.tb-weekdays button {
  min-width: 34px;
  height: 28px;
  padding: 0 7px;
  border-radius: 8px;
  border: 1px solid var(--tb-line);
  color: var(--tb-ink2);
  font-size: 11px;
  transition: background .15s ease, border-color .15s ease, color .15s ease;
}
.tb-weekdays button.is-on {
  border-color: color-mix(in srgb, var(--tb-brand) 42%, transparent);
  background: color-mix(in srgb, var(--tb-brand) 13%, transparent);
  color: var(--tb-ink);
}
.tb-hint { font-size: 10.5px; line-height: 16px; color: var(--tb-ink2); opacity: .85; }
.tb-auto-block { display: flex; flex-direction: column; gap: 9px; }
.tb-auto-head { display: flex; align-items: center; gap: 8px; }
.tb-auto-head h4 { margin-bottom: 0; }
.tb-auto-state {
  padding: 2px 7px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--tb-ink2) 12%, transparent);
  color: var(--tb-ink2);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .02em;
}
.tb-auto-state.is-live {
  background: color-mix(in srgb, #74cbaa 20%, transparent);
  color: color-mix(in srgb, #3f9c7c 82%, var(--tb-ink));
}
.tb-auto-rule {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--tb-ink);
}
.tb-auto-meta {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 12px;
  margin: 0;
  font-size: 11.5px;
  line-height: 17px;
}
.tb-auto-meta dt { color: var(--tb-ink2); }
.tb-auto-meta dd { margin: 0; color: var(--tb-ink); }
.tb-auto-actions { display: flex; flex-wrap: wrap; gap: 7px; }
.tb-auto-actions .tb-btn { height: 30px; padding: 0 11px; font-size: 11.5px; }

/* \u7A7A\u95F4\u4E0B\u62C9\uFF1A\u9875\u5934\u5207\u6362\u3001\u83DC\u5355\u4E0E\u5220\u9664\u786E\u8BA4 */
.tb-space { position: relative; }
.tb-space-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  max-width: 210px;
  padding: 0 9px 0 11px;
  border-radius: 12px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 76%, transparent);
  color: var(--tb-ink);
  font-size: 12.5px;
  font-weight: 600;
  transition: border-color .16s ease, background .16s ease;
}
.tb-space-btn:hover, .tb-space-btn.is-open { border-color: color-mix(in srgb, var(--tb-brand) 38%, var(--tb-line)); }
.tb-space-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tb-space-count {
  min-width: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tb-ink) 8%, transparent);
  color: var(--tb-ink2);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 18px;
  text-align: center;
}
.tb-space-caret { color: var(--tb-ink2); transform: rotate(90deg); transition: transform .16s ease; }
.tb-space-btn.is-open .tb-space-caret { transform: rotate(-90deg); }
.tb-space-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 7px);
  z-index: 45;
  width: 258px;
  padding: 5px;
  border-radius: 14px;
  border: 1px solid var(--tb-line);
  background: var(--tb-overlay);
  box-shadow: 0 30px 60px -30px color-mix(in srgb, #100c28 62%, transparent);
  animation: tb-pop .16s cubic-bezier(.2, .8, .2, 1) both;
}
.tb-space-item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 8px;
  border-radius: 9px;
  color: var(--tb-ink2);
  font-size: 12.5px;
  cursor: pointer;
}
.tb-space-item:hover { background: color-mix(in srgb, var(--tb-ink) 7%, transparent); color: var(--tb-ink); }
.tb-space-item.is-on { background: color-mix(in srgb, var(--tb-brand) 12%, transparent); color: var(--tb-ink); font-weight: 600; }
.tb-space-item-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tb-space-item-count { font-size: 10.5px; color: color-mix(in srgb, var(--tb-ink2) 80%, transparent); }
.tb-space-del {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  flex: none;
  border-radius: 6px;
  color: var(--tb-ink2);
  opacity: .65;
}
.tb-space-del:hover { opacity: 1; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent); color: var(--dsw-alias-state-error-primary); }
.tb-space-sep { height: 1px; margin: 5px 6px; background: var(--tb-line); }
.tb-space-new { display: flex; align-items: center; gap: 7px; width: 100%; padding: 8px; border-radius: 9px; color: var(--tb-ink2); font-size: 12px; }
.tb-space-new:hover { background: color-mix(in srgb, var(--tb-ink) 7%, transparent); color: var(--tb-ink); }
.tb-root.is-narrow .tb-space-menu { right: auto; left: 0; }
.tb-confirm { display: flex; flex-direction: column; gap: 8px; padding-bottom: 4px; }

/* Codex \u6267\u884C\u8005 */
.tb-agentbtn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 12px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 76%, transparent);
  color: var(--tb-ink2);
  transition: border-color .16s ease, color .16s ease, background .16s ease;
}
.tb-agentbtn:hover { color: var(--tb-ink); border-color: var(--tb-line2); }
.tb-agentbtn.is-ready { color: #4a9b78; border-color: color-mix(in srgb, #4fb98a 34%, var(--tb-line)); }
.tb-agentdot { width: 8px; height: 8px; border-radius: 50%; background: #b9c0cf; flex: none; }
.tb-agentbtn .tb-agentdot { position: absolute; right: 6px; bottom: 6px; width: 7px; height: 7px; box-shadow: 0 0 0 2px var(--tb-surface); }
.tb-agentbtn.is-ready .tb-agentdot, .tb-agent-status.is-ready .tb-agentdot { background: #4fb98a; }
.tb-agentbtn.is-no-login .tb-agentdot, .tb-agent-status.is-no-login .tb-agentdot { background: #e2a33c; }
.tb-agentbtn.is-error .tb-agentdot, .tb-agentbtn.is-no-codex .tb-agentdot, .tb-agentbtn.is-no-adapter .tb-agentdot,
.tb-agent-status.is-error .tb-agentdot, .tb-agent-status.is-no-codex .tb-agentdot, .tb-agent-status.is-no-adapter .tb-agentdot { background: #dd625c; }
.tb-chip.is-codex { background: color-mix(in srgb, #7c6cf0 14%, var(--tb-surface)); color: color-mix(in srgb, #5b4bd0 78%, var(--tb-ink)); }
.tb-exec-seg { margin-top: 2px; }
.tb-status-seg { margin-top: 2px; }
.tb-agent-form { gap: 12px; }
.tb-agent-status {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 70%, transparent);
}
.tb-agent-status-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.tb-agent-status-text b { font-size: 12.5px; font-weight: 600; }
.tb-agent-status-text span { font-size: 11.5px; color: var(--tb-ink2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tb-agent-busy { margin-left: auto; font-size: 11px; color: var(--tb-ink2); }
.tb-agent-facts {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 6px 12px;
  margin: 0;
  padding: 10px 12px;
  border: 1px dashed var(--tb-line);
  border-radius: 12px;
  font-size: 11.5px;
}
.tb-agent-facts dt { color: var(--tb-ink2); }
.tb-agent-facts dd { margin: 0; color: var(--tb-ink); min-width: 0; overflow-wrap: anywhere; }
.tb-agent-facts code { font-family: var(--dsw-alias-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11px; }
.tb-agent-check { display: flex; align-items: flex-start; gap: 8px; font-size: 12px; color: var(--tb-ink2); }
.tb-agent-check input { margin-top: 2px; }
.tb-agent-check b { display: block; color: var(--tb-ink); font-size: 12px; font-weight: 600; }
.tb-agent-check small { display: block; font-size: 11px; color: var(--tb-ink2); }
.tb-agent-advanced { align-self: flex-start; padding: 0; font-size: 11.5px; color: var(--tb-ink2); }
.tb-agent-advanced:hover { color: var(--tb-ink); }
.tb-agent-message { display: flex; align-items: flex-start; gap: 6px; padding: 8px 10px; border-radius: 10px; font-size: 12px; line-height: 18px; }
.tb-agent-message.is-ok { background: color-mix(in srgb, #4fb98a 12%, transparent); color: #2f7a5b; }
.tb-agent-message.is-error { background: color-mix(in srgb, #dd625c 12%, transparent); color: #b23c39; white-space: pre-wrap; }

/* \u7A7A\u95F4\u961F\u5217\uFF1A\u9875\u5934\u4E00\u952E\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E */
.tb-queue {
  --tb-accent: #74cbaa;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  flex: none;
  border-radius: 12px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 76%, transparent);
  color: var(--tb-ink);
  font-size: 12px;
  font-weight: 550;
  white-space: nowrap;
  transition: border-color .16s ease, background .16s ease, color .16s ease;
}
.tb-queue:hover { border-color: color-mix(in srgb, var(--tb-accent) 38%, var(--tb-line)); }
.tb-queue.is-active {
  border-color: color-mix(in srgb, var(--tb-accent) 46%, var(--tb-line));
  background: color-mix(in srgb, var(--tb-accent) 14%, var(--tb-surface));
  color: color-mix(in srgb, #3f9c7c 72%, var(--tb-ink));
}
.tb-queue-count {
  min-width: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tb-ink) 8%, transparent);
  color: var(--tb-ink2);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 18px;
  text-align: center;
}

/* \u5DF2\u5B8C\u6210\uFF1A\u4E24\u884C\u5C0F\u5361 + \u65E5\u671F\u7B5B\u9009 */
.tb-card.is-compact { gap: 2px; padding: 8px 11px; border-radius: 12px; }
.tb-done-line { display: flex; align-items: flex-start; gap: 6px; min-width: 0; }
.tb-done-dot {
  width: 6px;
  height: 6px;
  flex: none;
  /* \u6807\u9898\u53EF\u80FD\u6362\u884C\uFF0C\u5706\u70B9\u8DDF\u7B2C\u4E00\u884C\u6587\u5B57\u5BF9\u9F50 */
  margin-top: 6px;
  border-radius: 50%;
  background: var(--tb-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tb-accent) 18%, transparent);
}
.tb-card.is-compact .tb-card-title {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  font-weight: 550;
  line-height: 17px;
}
.tb-done-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-left: 12px;
  font-size: 10.5px;
  line-height: 15px;
  color: color-mix(in srgb, var(--tb-ink2) 88%, transparent);
}
.tb-done-tag { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: .8; }
.tb-done-filter { display: flex; align-items: center; gap: 6px; padding: 0 9px 7px; }
.tb-done-filter select {
  height: 24px;
  padding: 0 6px;
  border-radius: 7px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 62%, transparent);
  color: var(--tb-ink2);
  font-size: 10.5px;
  outline: none;
}
.tb-done-filter select:focus { border-color: color-mix(in srgb, var(--tb-brand) 55%, var(--tb-line)); }
.tb-done-total { margin-left: auto; color: color-mix(in srgb, var(--tb-ink2) 82%, transparent); font-size: 10.5px; white-space: nowrap; }

/* \u5361\u7247\u4E0A\u4E0B\u6392\u5E8F\uFF1A\u62D6\u5230\u5361\u7247\u4E0A\u534A/\u4E0B\u534A\u65F6\u663E\u793A\u63D2\u5165\u7EBF */
.tb-card.is-drop-before::before,
.tb-card.is-drop-after::after {
  content: '';
  position: absolute;
  left: 6px;
  right: 6px;
  height: 2px;
  border-radius: 999px;
  background: var(--tb-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tb-accent) 18%, transparent);
  pointer-events: none;
}
.tb-card.is-drop-before::before { top: -5px; }
.tb-card.is-drop-after::after { bottom: -5px; }
`;var d=U(require("react"),1);var Ze=U(require("react"),1),_t="/task-board",Ge=["todo","doing","review","done"],H="default",D={tasks:[],columns:Ge,revision:-1,stamp:"",loaded:!1,error:null,filter:"all",query:"",doneRange:"7d",dialog:null,detailId:null,toast:null,dragging:null,spaces:[],activeSpaceId:"",spacesRevision:"",workspaces:[],defaultWorkspacePath:"",workspacesRevision:"",agent:null,agentRevision:""},Ne=new Set;function Je(){return D}function A(e){D={...D,...typeof e=="function"?e(D):e},Ne.forEach(a=>a())}function Kt(e){return Ne.add(e),()=>Ne.delete(e)}function Q(){return Ze.default.useSyncExternalStore(Kt,Je,Je)}async function et(e,a){let r=await fetch(_t+e,{cache:"no-store",...a,headers:{...a?.body?{"content-type":"application/json"}:{},...a?.headers||{}}}),n=await r.json().catch(()=>({}));if(!r.ok)throw new Error(n?.error||`HTTP ${r.status}`);return n}function y(e,{error:a=!1}={}){A({toast:{text:e,error:a,key:Date.now()}})}async function me(){try{let e=await et("/state"),a=e?.revision??0,r=`${a}:${e?.schedulesRevision??""}:${e?.workspacesRevision??""}:${e?.spacesRevision??""}:${e?.agentRevision??""}`;return D.loaded&&r===D.stamp&&!D.error||A({tasks:Array.isArray(e?.tasks)?e.tasks:[],columns:Array.isArray(e?.columns)&&e.columns.length?e.columns:Ge,spaces:Array.isArray(e?.spaces)?e.spaces:[],activeSpaceId:typeof e?.activeSpaceId=="string"?e.activeSpaceId:"",spacesRevision:typeof e?.spacesRevision=="string"?e.spacesRevision:"",workspaces:Array.isArray(e?.workspaces)?e.workspaces:[],defaultWorkspacePath:typeof e?.defaultWorkspacePath=="string"?e.defaultWorkspacePath:"",workspacesRevision:typeof e?.workspacesRevision=="string"?e.workspacesRevision:"",agent:e?.agent??null,agentRevision:typeof e?.agentRevision=="string"?e.agentRevision:"",revision:a,stamp:r,loaded:!0,error:null}),!0}catch(e){return A({loaded:!0,error:e?.message||String(e)}),!1}}async function T(e,a={},{soft:r=!1}={}){try{let n=await et("/op",{method:"POST",body:JSON.stringify({op:e,...a})});if(n?.state){let o=n.state.revision??D.revision;A({tasks:Array.isArray(n.state.tasks)?n.state.tasks:D.tasks,spaces:Array.isArray(n.state.spaces)?n.state.spaces:D.spaces,activeSpaceId:typeof n.state.activeSpaceId=="string"?n.state.activeSpaceId:D.activeSpaceId,spacesRevision:typeof n.state.spacesRevision=="string"?n.state.spacesRevision:D.spacesRevision,workspaces:Array.isArray(n.state.workspaces)?n.state.workspaces:D.workspaces,defaultWorkspacePath:typeof n.state.defaultWorkspacePath=="string"?n.state.defaultWorkspacePath:D.defaultWorkspacePath,workspacesRevision:typeof n.state.workspacesRevision=="string"?n.state.workspacesRevision:D.workspacesRevision,agent:n.state.agent??D.agent,agentRevision:typeof n.state.agentRevision=="string"?n.state.agentRevision:D.agentRevision,revision:o,stamp:`${o}:${n.state.schedulesRevision??""}:${n.state.workspacesRevision??""}:${n.state.spacesRevision??""}:${n.state.agentRevision??""}`,loaded:!0,error:null})}if(!n?.ok){if(r)return n;throw new Error(n?.error||"\u64CD\u4F5C\u5931\u8D25")}return n}catch(n){return y(n?.message||String(n),{error:!0}),null}}var w={add:e=>T("add",e),update:(e,a)=>T("update",{id:e,...a}),move:(e,a)=>T("move",{id:e,column:a}),reorder:(e,a,r="before")=>T("reorder",{id:e,targetId:a||null,position:r}),dispatch:e=>T("dispatch",{id:e}),stop:e=>T("stop",{id:e}),accept:e=>T("accept",{id:e}),remove:e=>T("remove",{id:e}),clearDone:e=>T("clearDone",e?{spaceId:e}:{}),startQueue:e=>T("startQueue",e?{spaceId:e}:{}),stopQueue:e=>T("stopQueue",e?{spaceId:e}:{}),addSpace:e=>T("addSpace",{name:e}),removeSpace:e=>T("removeSpace",{id:e}),selectSpace:e=>T("selectSpace",{id:e}),detectAgent:()=>T("agentDetect",{},{soft:!0}),testAgent:()=>T("agentTest",{},{soft:!0}),saveAgent:e=>T("agentSave",{config:e},{soft:!0})};async function tt(e){return!e||D.activeSpaceId===e?null:(A({detailId:null}),w.selectSpace(e))}function at(e){A({filter:e})}function Se(e){A({query:e})}function nt(e){A({doneRange:e})}function Ae(e="todo"){A({dialog:{kind:"task",column:e}})}function rt(){A({dialog:{kind:"space"}})}function ot(e){A({dialog:{kind:"remove-space",id:e}})}function st(){A({dialog:{kind:"agent"}})}function F(){A({dialog:null})}function De(e){A({detailId:e})}function V(){A({detailId:null})}var Xt=[{id:"read-only",key:"Read only"},{id:"workspace-write",key:"Workspace write (recommended)"},{id:"agent-full-access",key:"Full access"}];function it(e,a){switch(e?.state){case"ready":return a("Codex available");case"no-codex":return a("Codex missing");case"no-login":return a("Codex not logged in");case"no-adapter":return a("ACP adapter missing");case"error":return a("Codex runtime error");default:return a("Not checked yet")}}function lt({t:e}){let r=Q().agent,n=r?.status,o=r?.config||{},[p,h]=d.default.useState(()=>({codexPath:o.codexPath||"",adapterCommand:o.adapterCommand||"",model:o.model||"",permissionMode:o.permissionMode||"workspace-write",autoApprove:o.autoApprove!==!1})),[i,x]=d.default.useState(!!o.adapterCommand),[f,u]=d.default.useState(""),[s,m]=d.default.useState(null),E=g=>h(P=>({...P,...g})),k=(g,P)=>{if(!g){m({text:P||e("No response from the host"),error:!0});return}let q=g.state==="ready";m({text:P||g.message||it(g,e),error:!q})},I=async()=>{if(f)return;u("detect");let g=await w.detectAgent();u(""),k(g?.agent?.status,g?.agent?.status?.message)},M=async()=>{if(f)return;u("test");let g=await w.testAgent();u(""),g&&(g.ok?m({text:g.models?.length?`${e("Connection OK")} \xB7 ${e("Models")}: ${g.models.join(", ")}`:e("Connection OK"),error:!1}):m({text:g.error||e("Connection failed"),error:!0}))},W=async g=>{if(g.preventDefault(),f)return;u("save");let P=await w.saveAgent(p);if(u(""),!!P){if(!P.ok){m({text:P.error||e("Could not save"),error:!0});return}k(P.agent?.status,e("Codex config saved")),y(e("Codex config saved"))}};d.default.useEffect(()=>{let g=n?.checkedAt||0;(!g||Date.now()-g>5*6e4)&&I()},[]);let b=n?.state||"unknown",S=n?.adapter?.command?.length?n.adapter.command.join(" "):"",L=Array.isArray(n?.models)?n.models:[],z=n?.codex;return d.default.createElement("form",{className:"tb-form tb-agent-form",onSubmit:W},d.default.createElement("div",{className:`tb-agent-status is-${b}`},d.default.createElement("span",{className:"tb-agentdot"}),d.default.createElement("div",{className:"tb-agent-status-text"},d.default.createElement("b",null,it(n,e)),d.default.createElement("span",null,n?.message||e("Not checked yet"))),f==="detect"?d.default.createElement("span",{className:"tb-agent-busy"},e("Checking\u2026")):null),d.default.createElement("dl",{className:"tb-agent-facts"},d.default.createElement("dt",null,e("Installed at")),d.default.createElement("dd",null,z?.path?d.default.createElement("code",null,z.path):"\u2014"),d.default.createElement("dt",null,e("Version")),d.default.createElement("dd",null,z?.version||"\u2014"),d.default.createElement("dt",null,e("Login")),d.default.createElement("dd",null,z?.login||"\u2014"),d.default.createElement("dt",null,e("ACP adapter")),d.default.createElement("dd",null,S?d.default.createElement("code",null,S):"\u2014")),d.default.createElement("label",{className:"tb-field"},d.default.createElement("span",null,e("Codex CLI path")),d.default.createElement("input",{value:p.codexPath,placeholder:e("Auto-detect"),onChange:g=>E({codexPath:g.target.value})}),d.default.createElement("p",{className:"tb-hint"},e("Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH."))),d.default.createElement("label",{className:"tb-field"},d.default.createElement("span",null,e("Default model")),d.default.createElement("input",{value:p.model,list:"tb-codex-models",placeholder:e("Codex default"),onChange:g=>E({model:g.target.value})}),d.default.createElement("datalist",{id:"tb-codex-models"},L.map(g=>d.default.createElement("option",{key:g,value:g}))),d.default.createElement("p",{className:"tb-hint"},e("Leave empty to use the Codex default model."))),d.default.createElement("label",{className:"tb-field"},d.default.createElement("span",null,e("Run permission")),d.default.createElement("select",{value:p.permissionMode,onChange:g=>E({permissionMode:g.target.value})},Xt.map(g=>d.default.createElement("option",{key:g.id,value:g.id},e(g.key)))),d.default.createElement("p",{className:"tb-hint"},p.permissionMode==="agent-full-access"?e("Full access lets Codex run without the workspace sandbox. Use it only for cards you trust."):e("Codex sandbox keeps runs inside the card workspace."))),d.default.createElement("label",{className:"tb-agent-check"},d.default.createElement("input",{type:"checkbox",checked:p.autoApprove!==!1,onChange:g=>E({autoApprove:g.target.checked})}),d.default.createElement("span",null,d.default.createElement("b",null,e("Auto-approve tool calls")),d.default.createElement("small",null,e("Unattended cards need this. The Codex sandbox still applies.")))),d.default.createElement("button",{type:"button",className:"tb-agent-advanced",onClick:()=>x(g=>!g)},i?"\u2212":"+"," ",e("Advanced")),i?d.default.createElement("label",{className:"tb-field"},d.default.createElement("span",null,e("ACP adapter command")),d.default.createElement("input",{value:p.adapterCommand,placeholder:"npx -y @agentclientprotocol/codex-acp",onChange:g=>E({adapterCommand:g.target.value})}),d.default.createElement("p",{className:"tb-hint"},e("Leave empty to use npx or a codex-acp already on PATH."))):null,s?d.default.createElement("p",{className:s.error?"tb-agent-message is-error":"tb-agent-message is-ok"},s.error?null:d.default.createElement(Y,{size:14}),s.text):null,d.default.createElement("div",{className:"tb-dialog-foot"},d.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!f,onClick:I},d.default.createElement(ue,{size:14}),e("Recheck")),d.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!f,onClick:M},e(f==="test"?"Testing\u2026":"Test connection")),d.default.createElement("span",{className:"tb-spacer"}),d.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:!!f},e(f==="save"?"Saving\u2026":"Save"))))}var C=U(require("react"),1);function O({icon:e,label:a,onClick:r,disabled:n=!1,tone:o="",className:p=""}){return C.default.createElement("button",{type:"button",className:`tb-iconbtn ${o?`is-${o}`:""} ${p}`.trim(),onClick:h=>{h.stopPropagation(),r?.(h)},disabled:n,title:a,"aria-label":a},C.default.createElement(e,{size:16}))}function ct({value:e=0,segments:a=10}){let r=Math.round(Math.max(0,Math.min(100,e))/100*a);return C.default.createElement("div",{className:"tb-dots",role:"img","aria-label":`${e}%`},Array.from({length:a},(n,o)=>C.default.createElement("span",{key:o,className:o<r?"is-on":""})))}function dt({column:e,label:a,accent:r}){return C.default.createElement("span",{className:"tb-status",style:r?{"--tb-accent":r}:void 0},C.default.createElement("i",null),a)}function J({title:e,titleNode:a,actions:r,onEscape:n,onClose:o,children:p,footer:h,width:i=480,side:x=!1}){let f=ie(),u=C.default.useId();return C.default.useEffect(()=>{let s=m=>{m.key==="Escape"&&(m.stopPropagation(),(n||o)())};return window.addEventListener("keydown",s,!0),()=>window.removeEventListener("keydown",s,!0)},[o,n]),C.default.createElement("div",{className:x?"tb-scrim is-side":"tb-scrim",onPointerDown:s=>{s.target===s.currentTarget&&o()}},C.default.createElement("div",{className:x?"tb-sheet":"tb-dialog",role:"dialog","aria-modal":"true",...a?{"aria-label":String(e||"")}:{"aria-labelledby":u},style:{width:x?void 0:i}},C.default.createElement("header",{className:"tb-dialog-head"},a||C.default.createElement("h2",{id:u},e),r?C.default.createElement("div",{className:"tb-dialog-head-actions"},r):null,C.default.createElement(O,{icon:ee,label:f("Close"),onClick:o})),C.default.createElement("div",{className:"tb-dialog-body"},p),h?C.default.createElement("footer",{className:"tb-dialog-foot"},h):null))}function pt({toast:e,onClose:a}){let r=C.default.useRef(a);return r.current=a,C.default.useEffect(()=>{if(!e)return;let n=setTimeout(()=>r.current(),e.error?4200:2600);return()=>clearTimeout(n)},[e]),e?C.default.createElement("div",{className:`tb-toast ${e.error?"is-error":""}`,role:"status",key:e.key},e.error?null:C.default.createElement(Y,{size:15}),C.default.createElement("span",null,e.text)):null}var $={todo:{key:"Todo",accent:"#8ea6f4"},doing:{key:"In progress",accent:"#f0b07c"},review:{key:"In review",accent:"#ef93b7"},done:{key:"Done",accent:"#74cbaa"}},Yt=[{id:"all",key:"All"},{id:"active",key:"Active"},{id:"review",key:"To review"}],Vt=[{id:"today",key:"Today"},{id:"7d",key:"Last 7 days"},{id:"30d",key:"Last 30 days"},{id:"all",key:"All"}],ut=["MO","TU","WE","TH","FR","SA","SU"],bt={MO:"Mon",TU:"Tue",WE:"Wed",TH:"Thu",FR:"Fri",SA:"Sat",SU:"Sun"},Jt=[{id:"hourly",key:"Hourly"},{id:"daily",key:"Daily"},{id:"weekly",key:"Weekly"}],Zt=["00","05","10","15","20","25","30","35","40","45","50","55"];function Gt(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{return""}}function gt(){let e=new Date().getDay();return["SU","MO","TU","WE","TH","FR","SA"][e]||"MO"}function ea(e){let a=Number(String(e||"09:00").slice(3,5))||0;return String(Math.round(a/5)*5%60).padStart(2,"0")}function Re(e,a){if(!e)return"";let r=e.time||"09:00";if(e.frequency==="hourly")return a("Every hour at :{minute}",{minute:r.slice(3,5)});if(e.frequency==="weekly"){let n=e.weekdays?.length?e.weekdays:["MO"];return a("Weekly on {days} at {time}",{days:n.map(o=>a(bt[o])).join(" "),time:r})}return e.frequency==="daily"?a("Daily at {time}",{time:r}):e.rrule?a("Custom schedule"):a("Scheduled")}function xt(e){return{frequency:e.frequency,time:e.time,weekdays:e.frequency==="weekly"?e.weekdays:[],timeZone:Gt()}}function Te(){return{frequency:"daily",time:"09:00",weekdays:[gt()]}}function ze(e){let a=String(e||"").replace(/[\\/]+$/,""),r=a.split(/[\\/]/);return r[r.length-1]||a}function ft(e){return e?e.title||ze(e.path):""}function ta(e){return e?e.workspaceTitle||ze(e.workspacePath):""}function Ie(e,a){return!e||e.id===H?a("Default space"):e.name||a("Default space")}function aa({t:e,spaces:a,activeSpaceId:r,counts:n}){let[o,p]=t.default.useState(!1),h=t.default.useRef(null);t.default.useEffect(()=>{if(!o)return;let s=E=>{h.current?.contains(E.target)||p(!1)},m=E=>{E.key==="Escape"&&p(!1)};return document.addEventListener("pointerdown",s),document.addEventListener("keydown",m),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("keydown",m)}},[o]);let i=a.length?a:[{id:H,name:"",order:0}],x=i.find(s=>s.id===r)||i[0],f=s=>Number(n?.[s.id])||0,u=s=>{p(!1),s.id!==x.id&&tt(s.id)};return t.default.createElement("div",{className:"tb-space",ref:h},t.default.createElement("button",{type:"button",className:`tb-space-btn ${o?"is-open":""}`,title:e("Switch space"),"aria-haspopup":"menu","aria-expanded":o,onClick:()=>p(s=>!s)},t.default.createElement(_e,{size:15}),t.default.createElement("span",{className:"tb-space-name"},Ie(x,e)),t.default.createElement("span",{className:"tb-space-count"},f(x)),t.default.createElement(je,{size:13,className:"tb-space-caret"})),o?t.default.createElement("div",{className:"tb-space-menu",role:"menu","aria-label":e("Spaces")},i.map(s=>t.default.createElement("div",{key:s.id,role:"menuitemradio","aria-checked":s.id===x.id,tabIndex:0,className:`tb-space-item ${s.id===x.id?"is-on":""}`,onClick:()=>u(s),onKeyDown:m=>{m.target===m.currentTarget&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),u(s))}},t.default.createElement("span",{className:"tb-space-item-name"},Ie(s,e)),t.default.createElement("span",{className:"tb-space-item-count"},f(s)),s.id===H?null:t.default.createElement("button",{type:"button",className:"tb-space-del",title:e("Delete space"),"aria-label":e("Delete space"),onClick:m=>{m.stopPropagation(),p(!1),ot(s.id)}},t.default.createElement(ke,{size:13})))),t.default.createElement("div",{className:"tb-space-sep"}),t.default.createElement("button",{type:"button",className:"tb-space-new",onClick:()=>{p(!1),rt()}},t.default.createElement(ce,{size:14}),e("New space"))):null)}function na({t:e}){let[a,r]=t.default.useState(""),[n,o]=t.default.useState(!1),p=t.default.useRef(null);t.default.useEffect(()=>{p.current?.focus()},[]);let h=async i=>{i.preventDefault();let x=a.trim();if(!x||n)return;o(!0);let f=await w.addSpace(x);o(!1),f&&(F(),y(e("Space created")))};return t.default.createElement("form",{className:"tb-form",onSubmit:h},t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Space name")),t.default.createElement("input",{ref:p,value:a,required:!0,maxLength:60,placeholder:e("e.g. Work"),onChange:i=>r(i.target.value)})),t.default.createElement("p",{className:"tb-hint"},e("Cards in different spaces stay separate.")),t.default.createElement("div",{className:"tb-dialog-foot"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:F},e("Cancel")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:n||!a.trim()},e("Create space"))))}function ra({t:e,space:a,count:r}){let[n,o]=t.default.useState(!1),p=async()=>{if(n)return;o(!0);let h=await w.removeSpace(a.id);o(!1),h&&(F(),y(e("Space deleted")))};return t.default.createElement(J,{title:e("Delete space"),onClose:F,width:440,footer:t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{type:"button",className:"tb-btn",onClick:F},e("Cancel")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"button",className:"tb-btn is-danger",disabled:n,onClick:p},e("Delete space")))},t.default.createElement("div",{className:"tb-confirm"},t.default.createElement("p",{className:"tb-muted"},e("Delete the space {name}?",{name:Ie(a,e)})),t.default.createElement("p",{className:"tb-muted"},e("Its {n} cards move to the default space.",{n:r}))))}function ht({t:e,value:a,onChange:r}){let n=a.frequency||"daily",o=Array.isArray(a.weekdays)?a.weekdays:[],p=i=>{let x=o.includes(i)?o.filter(f=>f!==i):[...o,i];r({weekdays:x.length?ut.filter(f=>x.includes(f)):[]})},h=i=>{r(i==="hourly"?{frequency:i,time:`00:${ea(a.time)}`}:{frequency:i,time:n==="hourly"?"09:00":a.time||"09:00"})};return t.default.createElement("div",{className:"tb-auto-editor"},t.default.createElement("div",{className:"tb-seg"},Jt.map(i=>t.default.createElement("button",{key:i.id,type:"button",className:n===i.id?"is-on":"",onClick:()=>h(i.id)},e(i.key)))),n==="weekly"?t.default.createElement("div",{className:"tb-weekdays",role:"group","aria-label":e("Days")},ut.map(i=>t.default.createElement("button",{key:i,type:"button",className:o.includes(i)?"is-on":"","aria-pressed":o.includes(i),onClick:()=>p(i)},e(bt[i])))):null,n==="hourly"?t.default.createElement("label",{className:"tb-field tb-auto-time"},t.default.createElement("span",null,e("Minute")),t.default.createElement("select",{value:String(a.time||"00:00").slice(3,5),onChange:i=>r({time:`00:${i.target.value}`})},Zt.map(i=>t.default.createElement("option",{key:i,value:i},`:${i}`)))):t.default.createElement("label",{className:"tb-field tb-auto-time"},t.default.createElement("span",null,e("Time")),t.default.createElement("input",{type:"time",value:a.time||"09:00",onChange:i=>r({time:i.target.value||"09:00"})})),t.default.createElement("p",{className:"tb-hint"},e("The card runs on its own and lands in review with the latest result.")))}function be(e){return typeof e.running=="boolean"?e.running:e.column==="doing"}function vt(e,a){switch(e.phase){case"queued":return a("Queued");case"thinking":return a("Thinking");case"tool":return a("Running {name}",{name:e.toolName||"tool"});case"writing":return a("Writing result");case"review":return a("Waiting for review");case"error":return a("Run failed");case"stopped":return a("Stopped");default:return""}}function yt(e){if(e)try{let a=qe()?.get("uiWorkspace");a?.openSession?a.openSession(e):y("This deployment cannot open sessions",{error:!0})}catch(a){y(a?.message||String(a),{error:!0})}}function mt(e,a){let r=a.getBoundingClientRect();return e.clientY<r.top+r.height/2?"before":"after"}function oa({task:e,t:a}){let r=be(e),n=$[e.column]?.accent,o=vt(e,a),p=Q(),[h,i]=t.default.useState(null);t.default.useEffect(()=>{p.dragging||i(null)},[p.dragging]);let x={draggable:!0,style:{"--tb-accent":n},tabIndex:0,"aria-label":e.title,onClick:()=>De(e.id),onKeyDown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),De(e.id))},onDragStart:u=>{u.dataTransfer.effectAllowed="move",u.dataTransfer.setData("text/task-id",e.id),u.currentTarget.classList.add("is-dragging"),A({dragging:e.id})},onDragEnd:u=>{u.currentTarget.classList.remove("is-dragging"),A({dragging:null})},onDragOver:u=>{let s=p.dragging;if(!s||s===e.id)return;let m=p.tasks.find(k=>k.id===s);if(!m||m.column!==e.column)return;u.preventDefault(),u.stopPropagation(),u.dataTransfer.dropEffect="move";let E=mt(u,u.currentTarget);E!==h&&i(E)},onDragLeave:u=>{u.currentTarget.contains(u.relatedTarget)||i(null)},onDrop:u=>{let s=p.dragging;if(!s||s===e.id)return;let m=p.tasks.find(E=>E.id===s);!m||m.column!==e.column||(u.preventDefault(),u.stopPropagation(),i(null),w.reorder(s,e.id,mt(u,u.currentTarget)))}},f=h?` is-drop-${h}`:"";return e.column==="done"?t.default.createElement("article",{...x,className:`tb-card is-compact${f}`},t.default.createElement("div",{className:"tb-done-line"},t.default.createElement("span",{className:"tb-done-dot","aria-hidden":"true"}),t.default.createElement("h3",{className:"tb-card-title",title:e.note||e.title},e.title)),t.default.createElement("div",{className:"tb-done-meta"},t.default.createElement("span",{title:le(e.finishedAt||e.updatedAt,X())},G(e.finishedAt||e.updatedAt,a)),e.tag?t.default.createElement("span",{className:"tb-done-tag"},`#${e.tag}`):null)):t.default.createElement("article",{...x,className:`tb-card ${r?"is-running":""}${f}`},t.default.createElement("div",{className:"tb-card-chips"},e.tag?t.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.workspacePath?t.default.createElement("span",{className:"tb-chip is-quiet",title:e.workspacePath},t.default.createElement(Be,{size:11}),ta(e)):null,e.automation?t.default.createElement("span",{className:`tb-chip is-time ${e.automation.active?"":"is-muted"}`,title:Re(e.automation,a)},t.default.createElement(pe,{size:11}),Re(e.automation,a)):null,e.executor==="codex"?t.default.createElement("span",{className:"tb-chip is-codex",title:a("Runs over ACP with the local Codex CLI.")},t.default.createElement(te,{size:11}),a("Codex")):null,e.source==="session"?t.default.createElement("span",{className:"tb-chip is-quiet"},t.default.createElement(de,{size:11}),a("From a session")):e.sessionId?t.default.createElement("span",{className:"tb-chip is-quiet"},t.default.createElement(de,{size:11}),a("Session")):null),t.default.createElement("h3",{className:"tb-card-title"},e.title),e.note?t.default.createElement("p",{className:"tb-card-note"},e.note):null,r?t.default.createElement("div",{className:"tb-card-live"},t.default.createElement("span",{className:"tb-pulse"}),t.default.createElement("span",null,o),e.steps?t.default.createElement("span",{className:"tb-steps"},`\xB7 ${e.steps}`):null):null,t.default.createElement("div",{className:"tb-card-progress"},t.default.createElement("div",{className:"tb-progress-top"},t.default.createElement("span",null,a("Progress")),t.default.createElement("b",null,`${e.progress}%`)),t.default.createElement(ct,{value:e.progress})),t.default.createElement("footer",{className:"tb-card-foot"},t.default.createElement(Ye,{size:24}),t.default.createElement("span",{className:"tb-time"},G(e.updatedAt,a)),t.default.createElement("span",{className:"tb-spacer"}),e.sessionId?t.default.createElement(O,{icon:Ce,label:a("Open session"),onClick:()=>yt(e.sessionId)}):null,r?t.default.createElement(O,{icon:Ee,label:a("Stop"),onClick:async()=>{await w.stop(e.id)&&y(a(e.executor==="codex"?"Stopped the Codex run":"Stopped the run"))}}):t.default.createElement(O,{icon:we,label:e.sessionId?a("Rerun"):a("Run"),onClick:async()=>{await w.dispatch(e.id)&&y(a(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}})))}function sa({column:e,tasks:a,total:r,t:n,spaceId:o,doneRange:p,onDoneRangeChange:h}){let i=$[e],[x,f]=t.default.useState(!1),u=e==="done"?a.length:r;return t.default.createElement("section",{className:`tb-col ${x?"is-over":""}`,"data-column":e,style:{"--tb-accent":i.accent},onDragOver:s=>{s.preventDefault(),s.dataTransfer.dropEffect="move",x||f(!0)},onDragLeave:s=>{s.currentTarget.contains(s.relatedTarget)||f(!1)},onDrop:s=>{s.preventDefault(),f(!1);let m=s.dataTransfer.getData("text/task-id");m&&(a.some(E=>E.id===m)?w.reorder(m,null):w.move(m,e))}},t.default.createElement("header",{className:"tb-col-head"},t.default.createElement("span",{className:"tb-col-dot"}),t.default.createElement("h2",null,n(i.key)),t.default.createElement("span",{className:"tb-col-count"},u),t.default.createElement("span",{className:"tb-spacer"}),e==="done"&&r?t.default.createElement(O,{icon:ke,label:n("Clear done"),onClick:async()=>{await w.clearDone(o)&&y(n("Done cards cleared"))}}):null,t.default.createElement(O,{icon:ce,label:n("Add a task"),onClick:()=>Ae(e)})),e==="done"?t.default.createElement("div",{className:"tb-done-filter"},t.default.createElement("select",{value:p,"aria-label":n("Filter done by date"),onChange:s=>h(s.target.value)},Vt.map(s=>t.default.createElement("option",{key:s.id,value:s.id},n(s.key)))),t.default.createElement("span",{className:"tb-done-total"},n("{n} cards",{n:r}))):null,t.default.createElement("div",{className:"tb-col-body"},a.map(s=>t.default.createElement(oa,{key:s.id,task:s,t:n})),r===0?t.default.createElement("div",{className:"tb-empty"},n("No cards yet")):e==="done"&&a.length===0?t.default.createElement("div",{className:"tb-empty"},n("No done cards match this filter")):null))}function ia({t:e,space:a,tasks:r}){let n=a?.queue,o=n?.active===!0,p=o&&n.cardIds?.length||0,h=o?Math.min(n.index||0,p):0,i=(r||[]).filter(m=>m.column==="todo"&&!m.automation&&!be(m)),x=(r||[]).filter(m=>m.column==="todo"&&!be(m)),f=t.default.useRef(o);t.default.useEffect(()=>{f.current&&!o&&(n?.stopped?y(e("Queue stopped; the running card finishes first")):n?.error?y(e("Queue finished, but some cards need review"),{error:!0}):y(e("Queue finished"))),f.current=o},[o,n?.stopped,n?.error]);let u=async()=>{let m=await w.startQueue(a?.id);m?.ok&&y(e("Queue started: {n} cards",{n:m.count}))},s=async()=>{await w.stopQueue(a?.id)};return t.default.createElement("button",{type:"button",className:`tb-queue ${o?"is-active":""}`,disabled:!o&&!i.length,title:o?e("Stop the queue"):i.length?e("Run {n} todo cards from top to bottom; finished cards go to Done.",{n:i.length}):x.length?e("Scheduled cards are not part of the queue."):e("Add todo cards to run them in order."),"aria-label":e(o?"Stop the queue":"Run todo in order"),onClick:o?s:u},o?t.default.createElement("span",{className:"tb-pulse"}):t.default.createElement(we,{size:13}),t.default.createElement("span",null,o?e("Queue {done}/{total}",{done:h,total:p}):e("Run todo in order")),o?t.default.createElement(Ee,{size:13}):i.length?t.default.createElement("span",{className:"tb-queue-count"},i.length):null)}function la({t:e,tasks:a,query:r,filter:n,spaces:o,activeSpaceId:p,spaceCounts:h,activeSpace:i}){let x=new Date,f=X(),u="",s="";try{u=new Intl.DateTimeFormat(f,{month:"long"}).format(x),s=new Intl.DateTimeFormat(f,{month:"long",day:"numeric",weekday:"long"}).format(x)}catch{u="",s=x.toDateString()}let m=a.filter(k=>k.column==="doing").length,E=a.filter(k=>k.column==="review").length;return t.default.createElement("header",{className:"tb-head"},t.default.createElement("div",{className:"tb-head-title"},t.default.createElement("span",{className:"tb-kicker"},u),t.default.createElement("div",null,t.default.createElement("h1",null,e("Task board")),t.default.createElement("p",null,e("Today is {date}",{date:s}),t.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} running",{n:m}),t.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} to review",{n:E})))),t.default.createElement("div",{className:"tb-head-tools"},t.default.createElement("label",{className:"tb-search"},t.default.createElement(Qe,{size:15}),t.default.createElement("input",{type:"search",value:r,placeholder:e("Search cards"),"aria-label":e("Search cards"),onChange:k=>Se(k.target.value)}),r?t.default.createElement("button",{type:"button",className:"tb-search-clear","aria-label":e("Close"),onClick:()=>Se("")},t.default.createElement(ee,{size:13})):null),t.default.createElement("div",{className:"tb-filters",role:"group","aria-label":e("Task board overview")},Yt.map(k=>t.default.createElement("button",{key:k.id,type:"button",className:n===k.id?"is-on":"","aria-pressed":n===k.id,onClick:()=>at(k.id)},e(k.key)))),t.default.createElement(aa,{t:e,spaces:o,activeSpaceId:p,counts:h}),t.default.createElement(ia,{key:i?.id,t:e,space:i,tasks:a}),t.default.createElement("button",{type:"button",className:"tb-primary",onClick:()=>Ae("todo")},t.default.createElement(ce,{size:15}),e("New task")),t.default.createElement(ca,{t:e})))}function ca({t:e}){let r=Q().agent?.status,n=r?.state||"unknown",o=r?.state==="ready"?e("Codex available"):e("Codex runtime");return t.default.createElement("button",{type:"button",className:`tb-agentbtn is-${n}`,onClick:()=>st(),title:`${o} \xB7 ${r?.message||e("Not checked yet")}`,"aria-label":e("Codex agent")},t.default.createElement(te,{size:16}),t.default.createElement("span",{className:"tb-agentdot","aria-hidden":"true"}))}function da({t:e,defaultColumn:a,tags:r,workspaces:n,spaceId:o}){let[p,h]=t.default.useState(""),[i,x]=t.default.useState(""),[f,u]=t.default.useState(""),[s,m]=t.default.useState(a||"todo"),[E,k]=t.default.useState(""),[I,M]=t.default.useState("dsh"),[W,b]=t.default.useState(!1),[S,L]=t.default.useState(Te),[z,g]=t.default.useState(!1),P=t.default.useRef(null);t.default.useEffect(()=>{P.current?.focus()},[]);let q=Array.isArray(n)?n:[],j=Q().agent?.status?.state==="ready",ae=async v=>{if(v.preventDefault(),!p.trim()||z)return;g(!0);let B=E?q.find(_=>_.id===E):null,xe={title:p,note:i,tag:f,column:s,spaceId:o,executor:I,workspaceId:B?.id??null,workspacePath:B?.path??null,workspaceTitle:B?.title??null};W&&(xe.automation=xt(S));let Z=await w.add(xe);g(!1),Z&&(F(),Z.warning?y(Z.warning,{error:!0}):y(e("Card added")))};return t.default.createElement("form",{className:"tb-form",onSubmit:ae,id:"tb-add-form"},t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Title")),t.default.createElement("input",{ref:P,value:p,required:!0,maxLength:200,placeholder:e("What needs to happen?"),onChange:v=>h(v.target.value)})),t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Notes")),t.default.createElement("textarea",{rows:3,value:i,maxLength:2e4,placeholder:e("Any details, links, or acceptance criteria."),onChange:v=>x(v.target.value)})),t.default.createElement("div",{className:"tb-field-row"},t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Tag")),t.default.createElement("input",{value:f,maxLength:24,placeholder:e("Tag"),onChange:v=>u(v.target.value)})),t.default.createElement("div",{className:"tb-field"},t.default.createElement("span",null,e("Column")),t.default.createElement("div",{className:"tb-seg"},Object.keys($).map(v=>t.default.createElement("button",{key:v,type:"button",className:s===v?"is-on":"",style:{"--tb-accent":$[v].accent},onClick:()=>m(v)},t.default.createElement("i"),e($[v].key)))))),r.length?t.default.createElement("div",{className:"tb-tagrow"},r.slice(0,6).map(v=>t.default.createElement("button",{key:v,type:"button",className:"tb-tagchip",onClick:()=>u(v)},`#${v}`))):null,t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Workspace")),t.default.createElement("select",{value:E,onChange:v=>k(v.target.value)},t.default.createElement("option",{value:""},e("Default directory")),q.map(v=>t.default.createElement("option",{key:v.id,value:v.id},ft(v))))),t.default.createElement("div",{className:"tb-field"},t.default.createElement("span",null,e("Executor")),t.default.createElement("div",{className:"tb-seg tb-exec-seg"},t.default.createElement("button",{type:"button",className:I==="dsh"?"is-on":"",onClick:()=>M("dsh")},e("DSH session")),t.default.createElement("button",{type:"button",className:I==="codex"?"is-on":"",disabled:!j,title:e(j?"Runs over ACP with the local Codex CLI.":"Open the agent settings to check Codex."),onClick:()=>M("codex")},t.default.createElement(te,{size:12}),e("Codex (ACP)"))),t.default.createElement("p",{className:"tb-hint"},e(I==="codex"?"Codex runs this card over ACP in its workspace. Automation still works.":"DSH runs this card in a session it owns."))),t.default.createElement("div",{className:"tb-field tb-auto-field"},t.default.createElement("span",null,e("Automation")),t.default.createElement("div",{className:"tb-seg"},t.default.createElement("button",{type:"button",className:W?"":"is-on",onClick:()=>b(!1)},e("Off")),t.default.createElement("button",{type:"button",className:W?"is-on":"",onClick:()=>b(!0)},t.default.createElement(pe,{size:12}),e("On a schedule")))),W?t.default.createElement(ht,{t:e,value:S,onChange:v=>L(B=>({...B,...v}))}):null,t.default.createElement("div",{className:"tb-dialog-foot"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:F},e("Cancel")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:z||!p.trim()},e("Create"))))}function pa({task:e,t:a,workspaces:r}){let[n,o]=t.default.useState(!1),[p,h]=t.default.useState(!1),[i,x]=t.default.useState(!1),[f,u]=t.default.useState(!1),[s,m]=t.default.useState(Te),[E,k]=t.default.useState(!1),[I,M]=t.default.useState(""),[W,b]=t.default.useState(!1),[S,L]=t.default.useState(!1),[z,g]=t.default.useState(""),[P,q]=t.default.useState(!1),[ge,j]=t.default.useState(!1);t.default.useEffect(()=>{o(!1),h(!1),x(!1),k(!1),b(!1),L(!1),q(!1),j(!1)},[e.id]);let ae=$[e.column],v=be(e),B=vt(e,a),Z=Q().agent?.status?.state==="ready",_=Array.isArray(r)?r:[],Pe=async l=>{if(l===e.executor||v)return;let N=await w.update(e.id,{executor:l});N&&y(N.warning||a("Executor updated"),{error:!!N.warning})},Ct=async l=>{if(l===e.column||ge)return;j(!0);let N=await w.move(e.id,l);j(!1),N&&y(N.warning||a("Status updated"),{error:!!N.warning})},fe=e.workspacePath?_.find(l=>l.id===e.workspaceId)||_.find(l=>l.path===e.workspacePath):null,he=e.workspacePath&&!fe?`path:${e.workspacePath}`:"",Nt=fe?fe.id:he,St=async l=>{let N=l.target.value,ne;if(!N)ne={workspaceId:null,workspacePath:null,workspaceTitle:null};else if(N.startsWith("path:"))ne={workspaceId:null,workspacePath:N.slice(5),workspaceTitle:e.workspaceTitle||null};else{let re=_.find(Mt=>Mt.id===N);if(!re)return;ne={workspaceId:re.id,workspacePath:re.path,workspaceTitle:re.title||null}}let ve=await w.update(e.id,ne);ve&&y(ve.warning||a("Workspace updated"),{error:!!ve.warning})},Le=()=>{let l=e.automation;m(l?{frequency:l.frequency==="custom"?"daily":l.frequency,time:l.time||"09:00",weekdays:Array.isArray(l.weekdays)&&l.weekdays.length?[...l.weekdays]:[gt()]}:Te()),x(!0)},At=async()=>{if(f)return;u(!0);let l=await w.update(e.id,{automation:xt(s)});u(!1),l&&(x(!1),y(l.warning?l.warning:a("Automation updated"),{error:!!l.warning}))},Dt=()=>{g(e.title),L(!0)},Me=async()=>{let l=z.trim().slice(0,200);if(!l||P)return;q(!0);let N=await w.update(e.id,{title:l});q(!1),N&&(L(!1),y(a("Title updated")))},Rt=()=>{M(e.note||""),k(!0)},Tt=async()=>{if(W)return;b(!0);let l=await w.update(e.id,{note:I});b(!1),l&&(k(!1),y(a("Description updated")))},It=async()=>{if(!e.automation)return;let l=!e.automation.active,N=await w.update(e.id,{automation:{active:l}});N&&(N.warning?y(N.warning,{error:!0}):y(a(l?"Automation resumed":"Automation paused")))},zt=async()=>{if(!p){h(!0);return}let l=await w.update(e.id,{automation:{frequency:"none"}});l&&(h(!1),l.warning?y(l.warning,{error:!0}):y(a("Automation removed")))},Pt=async()=>{if(!n){o(!0);return}V(),await w.remove(e.id)&&y(a("Card deleted"))},Lt=()=>S?(L(!1),!0):E?(k(!1),!0):!1;return t.default.createElement(J,{side:!0,title:e.title,titleNode:S?t.default.createElement("div",{className:"tb-title-edit"},t.default.createElement("input",{value:z,maxLength:200,autoFocus:!0,"aria-label":a("Title"),onChange:l=>g(l.target.value),onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),Me())}})):void 0,actions:S?t.default.createElement(t.default.Fragment,null,t.default.createElement(O,{icon:Y,label:a("Save"),disabled:P||!z.trim(),onClick:Me}),t.default.createElement(O,{icon:ee,label:a("Cancel"),onClick:()=>L(!1)})):t.default.createElement(O,{icon:Ke,label:a("Rename"),onClick:Dt}),onEscape:()=>{Lt()||V()},onClose:V,footer:t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{type:"button",className:`tb-btn is-danger ${n?"is-armed":""}`,onClick:Pt},a(n?"Delete twice to confirm":"Delete")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"button",className:"tb-btn",onClick:async()=>{await w.move(e.id,"todo")&&V()}},a("Back to todo")),e.column==="done"?null:t.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{if(v){await w.stop(e.id)&&y(a("Stopped the run"));return}await w.dispatch(e.id)&&y(a(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}},v?a("Stop"):e.sessionId?a("Rerun"):a("Run")),e.column==="review"?t.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{await w.accept(e.id)&&(y(a(e.automation?"Accepted, back to todo":"Card accepted")),V())}},a(e.automation?"Accept this run":"Accept")):null)},t.default.createElement("div",{className:"tb-detail"},t.default.createElement("div",{className:"tb-detail-chips"},t.default.createElement(dt,{column:e.column,label:a(ae.key),accent:ae.accent}),e.tag?t.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.source==="session"?t.default.createElement("span",{className:"tb-chip is-quiet"},t.default.createElement(de,{size:11}),a("From a session")):null),v?t.default.createElement("div",{className:"tb-card-live"},t.default.createElement("span",{className:"tb-pulse"}),t.default.createElement("span",null,B),e.steps?t.default.createElement("span",{className:"tb-steps"},`${a("Steps")} \xB7 ${e.steps}`):null):null,t.default.createElement("section",{className:"tb-block"},t.default.createElement("div",{className:"tb-progress-top"},t.default.createElement("span",null,a("Progress")),t.default.createElement("b",null,`${e.progress}%`)),t.default.createElement("div",{className:"tb-bar"},t.default.createElement("i",{style:{width:`${e.progress}%`}}))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Status")),t.default.createElement("div",{className:"tb-seg tb-status-seg",role:"group","aria-label":a("Status")},Object.keys($).map(l=>t.default.createElement("button",{key:l,type:"button",className:e.column===l?"is-on":"",style:{"--tb-accent":$[l].accent},"aria-pressed":e.column===l,disabled:ge,onClick:()=>Ct(l)},t.default.createElement("i"),a($[l].key)))),e.automation?t.default.createElement("p",{className:"tb-hint"},a("Done pauses the automation; moving the card out resumes it.")):null),t.default.createElement("section",{className:"tb-block tb-auto-block"},t.default.createElement("div",{className:"tb-auto-head"},t.default.createElement("h4",null,a("Description"))),E?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"tb-field tb-note-field"},t.default.createElement("textarea",{rows:6,value:I,maxLength:2e4,autoFocus:!0,"aria-label":a("Description"),placeholder:a("Any details, links, or acceptance criteria."),onChange:l=>M(l.target.value)})),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>k(!1)},a("Cancel")),t.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:W,onClick:Tt},a("Save")))):t.default.createElement(t.default.Fragment,null,e.note?t.default.createElement("div",{className:"tb-prose tb-prose-note"},e.note):t.default.createElement("p",{className:"tb-muted"},a("No description yet.")),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:Rt},e.note?a("Edit description"):a("Add description"))))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Workspace")),t.default.createElement("label",{className:"tb-field tb-workspace"},t.default.createElement("select",{value:Nt,onChange:St,"aria-label":a("Workspace")},t.default.createElement("option",{value:""},a("Default directory")),_.map(l=>t.default.createElement("option",{key:l.id,value:l.id},ft(l))),he?t.default.createElement("option",{value:he},`${e.workspaceTitle||ze(e.workspacePath)} \xB7 ${a("Removed workspace")}`):null),e.workspacePath?t.default.createElement("code",{className:"tb-workspace-path"},e.workspacePath):null),t.default.createElement("p",{className:"tb-hint"},e.automation?a("Scheduled runs start here too."):a("A new session starts in this workspace when you start the card."))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Executor")),t.default.createElement("div",{className:"tb-seg tb-exec-seg"},t.default.createElement("button",{type:"button",className:e.executor==="dsh"?"is-on":"",disabled:v,onClick:()=>Pe("dsh")},a("DSH session")),t.default.createElement("button",{type:"button",className:e.executor==="codex"?"is-on":"",disabled:v||!Z&&e.executor!=="codex",onClick:()=>Pe("codex")},t.default.createElement(te,{size:12}),a("Codex (ACP)"))),t.default.createElement("p",{className:"tb-hint"},v?a("Stop the run before switching executor."):e.executor==="codex"?a("Codex runs this card over ACP in its workspace. Automation still works."):a("DSH runs this card in a session it owns."))),t.default.createElement("section",{className:"tb-block tb-auto-block"},t.default.createElement("div",{className:"tb-auto-head"},t.default.createElement("h4",null,a("Automation")),e.automation?t.default.createElement("span",{className:`tb-auto-state ${e.automation.active?"is-live":""}`},e.automation.active?a("Scheduled"):a("Paused")):null),i?t.default.createElement(t.default.Fragment,null,t.default.createElement(ht,{t:a,value:s,onChange:l=>m(N=>({...N,...l}))}),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>x(!1)},a("Cancel")),t.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:f,onClick:At},a("Save")))):e.automation?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"tb-auto-rule"},t.default.createElement(pe,{size:14}),t.default.createElement("span",null,Re(e.automation,a))),t.default.createElement("dl",{className:"tb-auto-meta"},t.default.createElement("dt",null,a("Next run")),t.default.createElement("dd",null,e.automation.runtime?.nextAt?le(e.automation.runtime.nextAt,X()):a("No upcoming run")),t.default.createElement("dt",null,a("Last run")),t.default.createElement("dd",null,e.automation.lastFiredAt?G(e.automation.lastFiredAt,a):a("Not run yet"))),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:It},e.automation.active?a("Pause"):a("Resume")),t.default.createElement("button",{type:"button",className:"tb-btn",onClick:Le},a("Edit rule")),t.default.createElement("button",{type:"button",className:`tb-btn is-danger ${p?"is-armed":""}`,onClick:zt},a(p?"Delete twice to confirm":"Remove automation")))):t.default.createElement(t.default.Fragment,null,t.default.createElement("p",{className:"tb-muted"},a("This card only runs when you start it.")),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:Le},t.default.createElement(Ue,{size:13}),a("Make it automatic"))))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,e.executor==="codex"?a("Codex run"):a("Session")),e.executor==="codex"?e.codex?.sessionId?t.default.createElement("div",{className:"tb-session"},t.default.createElement("code",null,e.codex.sessionId.slice(0,12)),e.codex.model?t.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.model):null,e.codex.stopReason?t.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.stopReason):null):t.default.createElement("p",{className:"tb-muted"},a("No Codex run yet.")," ",a("Codex starts in this workspace when you run the card.")):e.sessionId?t.default.createElement("div",{className:"tb-session"},t.default.createElement("code",null,e.sessionId.slice(0,8)),t.default.createElement(O,{icon:Ce,label:a("Open session"),onClick:()=>yt(e.sessionId)})):t.default.createElement("p",{className:"tb-muted"},a("No session yet")," ",a("A session is created the first time you run this card."))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Latest result")),e.result?t.default.createElement("pre",{className:"tb-result"},e.result):t.default.createElement("p",{className:"tb-muted"},a("No result yet.")),e.error?t.default.createElement("p",{className:"tb-error"},e.error):null),t.default.createElement("div",{className:"tb-meta"},a("Created")," ",le(e.createdAt,X())," \xB7 ",a("Updated")," ",G(e.updatedAt,a))))}function wt(){let e=ie(),a=Q(),r=t.default.useRef(null),[n,o]=t.default.useState(1200);t.default.useEffect(()=>{me();let b=setInterval(()=>{document.visibilityState==="visible"&&me()},2500);return()=>clearInterval(b)},[]),t.default.useEffect(()=>{let b=r.current;if(!b)return;let S=new ResizeObserver(([L])=>o(L.contentRect.width));return S.observe(b),()=>S.disconnect()},[]);let p=a.spaces.length?a.spaces:[{id:H,name:"",order:0}],h=p.some(b=>b.id===a.activeSpaceId)?a.activeSpaceId:p[0].id,i=p.find(b=>b.id===h)||p[0],x=a.tasks.filter(b=>(b.spaceId||H)===h),f={};for(let b of a.tasks){let S=b.spaceId||H;f[S]=(f[S]||0)+1}let u=a.detailId?a.tasks.find(b=>b.id===a.detailId):null,s=[...new Set(x.map(b=>b.tag).filter(Boolean))],m=a.query.trim().toLowerCase(),E=x.filter(b=>a.filter==="active"&&b.column!=="doing"||a.filter==="review"&&b.column!=="review"||b.column==="done"&&!He(b,a.doneRange)?!1:m?[b.title,b.note,b.tag,b.workspaceTitle].some(S=>String(S||"").toLowerCase().includes(m)):!0),k=x.some(b=>b.column!=="done"),I=a.dialog?.kind||"task",M=I==="remove-space"?p.find(b=>b.id===a.dialog.id):null,W=M?a.tasks.filter(b=>(b.spaceId||H)===M.id).length:0;return t.default.createElement("div",{className:`tb-root ${n<980?"is-narrow":""}`,ref:r},t.default.createElement("style",null,Ve),t.default.createElement("div",{className:"tb-ambient","aria-hidden":"true"},t.default.createElement("i"),t.default.createElement("i"),t.default.createElement("i")),t.default.createElement(la,{t:e,tasks:x,query:a.query,filter:a.filter,spaces:p,activeSpaceId:h,spaceCounts:f,activeSpace:i}),a.error&&!a.loaded?t.default.createElement("div",{className:"tb-fail"},t.default.createElement("p",null,e("Could not reach the board")),t.default.createElement("span",null,a.error),t.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>me()},t.default.createElement(ue,{size:14}),e("Retry"))):a.loaded?t.default.createElement("div",{className:"tb-board-wrap"},t.default.createElement("div",{className:"tb-board"},a.columns.map(b=>{let S=E.filter(z=>z.column===b),L=x.filter(z=>z.column===b).length;return t.default.createElement(sa,{key:b,column:b,tasks:S,total:L,t:e,spaceId:h,doneRange:a.doneRange,onDoneRangeChange:nt})})),x.length>0&&E.length===0&&k?t.default.createElement("p",{className:"tb-none"},e("Nothing matches this filter.")):null):t.default.createElement("div",{className:"tb-loading"},e("Loading board\u2026")),I==="task"&&a.dialog?t.default.createElement(J,{title:e("New task"),onClose:F,width:520},t.default.createElement(da,{t:e,defaultColumn:a.dialog.column,tags:s,workspaces:a.workspaces,spaceId:h})):null,a.dialog&&I==="space"?t.default.createElement(J,{title:e("New space"),onClose:F,width:440},t.default.createElement(na,{t:e})):null,I==="agent"&&a.dialog?t.default.createElement(J,{title:e("Codex agent"),onClose:F,width:560},t.default.createElement(lt,{t:e})):null,M?t.default.createElement(ra,{t:e,space:M,count:W}):null,u?t.default.createElement(pa,{task:u,t:e,workspaces:a.workspaces}):null,t.default.createElement(pt,{toast:a.toast,onClose:()=>A({toast:null})}))}var Et="task-board";function ua({size:e=22,active:a=!1}){return kt.default.createElement(Xe,{size:e,active:a})}var ma=["slots","locale"];function ba(e){Oe(e),e.effect(()=>$e(e),"task-board: locale");let a=e.locale.bind(se);e.slots.inject("main",()=>e.slots.register({name:"main",key:Et},wt)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Et,order:12,label:()=>a("Task board")},ua))}
return module.exports}})

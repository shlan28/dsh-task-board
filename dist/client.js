window.__ModuleLoader__.load({id:"dsh-color-task-board",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Ca=Object.create;var Ce=Object.defineProperty;var Sa=Object.getOwnPropertyDescriptor;var Da=Object.getOwnPropertyNames;var Aa=Object.getPrototypeOf,Ta=Object.prototype.hasOwnProperty;var Ia=(e,t)=>{for(var n in t)Ce(e,n,{get:t[n],enumerable:!0})},it=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Da(t))!Ta.call(e,o)&&o!==n&&Ce(e,o,{get:()=>t[o],enumerable:!(r=Sa(t,o))||r.enumerable});return e};var X=(e,t,n)=>(n=e!=null?Ca(Aa(e)):{},it(t||!e||!e.__esModule?Ce(n,"default",{value:e,enumerable:!0}):n,e)),Ra=e=>it(Ce({},"__esModule",{value:!0}),e);var gn={};Ia(gn,{apply:()=>bn,inject:()=>mn});module.exports=Ra(gn);var xa=X(require("react"),1);var a=X(require("react"),1);var lt=X(require("react"),1),Se="task-board",Qe={"Task board":"\u4EFB\u52A1\u770B\u677F",Todo:"\u5F85\u529E","In progress":"\u8FDB\u884C\u4E2D","In review":"\u5F85\u9A8C\u6536",Done:"\u5DF2\u5B8C\u6210","New task":"\u65B0\u5EFA\u4EFB\u52A1","Search cards":"\u641C\u7D22\u4EFB\u52A1",All:"\u5168\u90E8",Active:"\u8FDB\u884C\u4E2D","To review":"\u5F85\u9A8C\u6536","Clear done":"\u6E05\u7A7A\u5DF2\u5B8C\u6210","No cards yet":"\u8FD8\u6CA1\u6709\u4EFB\u52A1","Drop here":"\u653E\u5230\u8FD9\u91CC","Add a task":"\u6DFB\u52A0\u4EFB\u52A1",Run:"\u5F00\u59CB\u6267\u884C",Stop:"\u505C\u6B62","Open session":"\u6253\u5F00\u4F1A\u8BDD",Accept:"\u9A8C\u6536\u5B8C\u6210","Accept this run":"\u9A8C\u6536\u672C\u8F6E\uFF0C\u56DE\u5F85\u529E","Mark done":"\u6807\u8BB0\u5B8C\u6210","Back to todo":"\u9000\u56DE\u5F85\u529E",Rerun:"\u91CD\u65B0\u6267\u884C",Delete:"\u5220\u9664",Cancel:"\u53D6\u6D88",Create:"\u521B\u5EFA\u4EFB\u52A1",Save:"\u4FDD\u5B58",Title:"\u6807\u9898",Rename:"\u6539\u6807\u9898","Title updated":"\u6807\u9898\u5DF2\u66F4\u65B0","What needs to happen?":"\u8981\u505A\u4EC0\u4E48\uFF1F",Notes:"\u8BF4\u660E","Any details, links, or acceptance criteria.":"\u8865\u5145\u7EC6\u8282\u3001\u94FE\u63A5\u6216\u9A8C\u6536\u6807\u51C6\u3002",Tag:"\u6807\u7B7E",Column:"\u6240\u5728\u5217",Status:"\u72B6\u6001","Status updated":"\u72B6\u6001\u5DF2\u66F4\u65B0","Done pauses the automation; moving the card out resumes it.":"\u653E\u8FDB\u300C\u5DF2\u5B8C\u6210\u300D\u4F1A\u6682\u505C\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u79FB\u51FA\u540E\u81EA\u52A8\u6062\u590D\u3002",Progress:"\u8FDB\u5EA6",Queued:"\u6392\u961F\u4E2D",Thinking:"\u601D\u8003\u4E2D","Running {name}":"\u6B63\u5728\u6267\u884C {name}","Writing result":"\u6574\u7406\u7ED3\u679C","Waiting for review":"\u7B49\u5F85\u9A8C\u6536","Run failed":"\u6267\u884C\u51FA\u9519",Stopped:"\u5DF2\u505C\u6B62","No session yet":"\u5C1A\u672A\u5206\u914D\u4F1A\u8BDD","Latest result":"\u6700\u65B0\u7ED3\u679C","No result yet.":"\u8FD8\u6CA1\u6709\u7ED3\u679C\u3002","A session is created the first time you run this card.":"\u7B2C\u4E00\u6B21\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u81EA\u52A8\u4E3A\u8FD9\u5F20\u5361\u521B\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u3002","From a session":"\u6765\u81EA\u4F1A\u8BDD",Session:"\u4F1A\u8BDD",Workspace:"\u5DE5\u4F5C\u533A","Default directory":"\u9ED8\u8BA4\u76EE\u5F55","Removed workspace":"\u5DF2\u79FB\u9664","Workspace updated":"\u5DE5\u4F5C\u533A\u5DF2\u66F4\u65B0","A new session starts in this workspace when you start the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u65B0\u5EFA\u4F1A\u8BDD\u3002","Scheduled runs start here too.":"\u5B9A\u65F6\u6267\u884C\u4E5F\u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u542F\u52A8\u3002","Delete this card?":"\u786E\u5B9A\u5220\u9664\u8FD9\u5F20\u5361\u5417\uFF1F","Card deleted":"\u5DF2\u5220\u9664","Card added":"\u5DF2\u6DFB\u52A0","Dispatched to its session":"\u5DF2\u6D3E\u53D1\u5230\u4F1A\u8BDD","Stopped the run":"\u5DF2\u505C\u6B62\u6267\u884C","Card accepted":"\u5DF2\u9A8C\u6536","Accepted, back to todo":"\u5DF2\u9A8C\u6536\uFF0C\u56DE\u5230\u5F85\u529E\u7B49\u4E0B\u4E00\u8F6E","Done cards cleared":"\u5DF2\u6E05\u7A7A\u5B8C\u6210\u7684\u4EFB\u52A1","Just now":"\u521A\u521A","{n}m ago":"{n} \u5206\u949F\u524D","{n}h ago":"{n} \u5C0F\u65F6\u524D","{n}d ago":"{n} \u5929\u524D","Today is {date}":"\u4ECA\u5929\u662F {date}","{n} running":"{n} \u4E2A\u8FDB\u884C\u4E2D","{n} to review":"{n} \u4E2A\u5F85\u9A8C\u6536","Task board overview":"\u4EFB\u52A1\u770B\u677F\u6982\u89C8","Nothing matches this filter.":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1\u3002","Run this card now":"\u7ACB\u5373\u6267\u884C\u8FD9\u5F20\u5361",Details:"\u8BE6\u60C5",Close:"\u5173\u95ED",Created:"\u521B\u5EFA\u4E8E",Updated:"\u66F4\u65B0\u4E8E",Steps:"\u6B65\u9AA4","Session {id}":"\u4F1A\u8BDD {id}","{n} cards":"{n} \u5F20\u5361",Description:"\u8BF4\u660E","Edit description":"\u4FEE\u6539\u8BF4\u660E","Add description":"\u8865\u5145\u8BF4\u660E","No description yet.":"\u8FD8\u6CA1\u6709\u8BF4\u660E\u3002","Description updated":"\u8BF4\u660E\u5DF2\u66F4\u65B0","Insert image":"\u63D2\u5165\u56FE\u7247","Uploading image\u2026":"\u56FE\u7247\u4E0A\u4F20\u4E2D\u2026","Paste or drop an image here.":"\u53EF\u4EE5\u7C98\u8D34\u622A\u56FE\uFF0C\u6216\u628A\u56FE\u7247\u62D6\u8FDB\u6765\u3002","Image inserted":"\u56FE\u7247\u5DF2\u63D2\u5165","Image upload failed":"\u56FE\u7247\u4E0A\u4F20\u5931\u8D25","Images must be PNG, JPEG, GIF or WebP.":"\u53EA\u652F\u6301 PNG / JPEG / GIF / WebP \u56FE\u7247\u3002","Images must be 8 MB or smaller.":"\u56FE\u7247\u6700\u5927 8 MB\u3002","The description is too long to add an image.":"\u8BF4\u660E\u5DF2\u63A5\u8FD1\u4E0A\u9650\uFF0C\u63D2\u4E0D\u4E0B\u8FD9\u5F20\u56FE\u7247\u3002",Image:"\u56FE\u7247","Delete twice to confirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u5220\u9664","Could not reach the board":"\u770B\u677F\u6682\u65F6\u4E0D\u53EF\u7528",Retry:"\u91CD\u8BD5","Loading board\u2026":"\u6B63\u5728\u52A0\u8F7D\u770B\u677F\u2026","No tasks":"\u6CA1\u6709\u4EFB\u52A1",Automation:"\u81EA\u52A8\u5316",Off:"\u4E0D\u81EA\u52A8","On a schedule":"\u5B9A\u65F6\u6267\u884C",Hourly:"\u6BCF\u5C0F\u65F6",Daily:"\u6BCF\u5929",Weekly:"\u6BCF\u5468",Mon:"\u5468\u4E00",Tue:"\u5468\u4E8C",Wed:"\u5468\u4E09",Thu:"\u5468\u56DB",Fri:"\u5468\u4E94",Sat:"\u5468\u516D",Sun:"\u5468\u65E5",Days:"\u661F\u671F",Minute:"\u5206\u949F",Time:"\u65F6\u95F4","Every hour at :{minute}":"\u6BCF\u5C0F\u65F6 :{minute} \u5206","Daily at {time}":"\u6BCF\u5929 {time}","Weekly on {days} at {time}":"\u6BCF\u5468 {days} {time}","Custom schedule":"\u81EA\u5B9A\u4E49\u89C4\u5219",Scheduled:"\u5B9A\u65F6\u4E2D","The card runs on its own and lands in review with the latest result.":"\u5230\u70B9\u81EA\u52A8\u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u7ED3\u679C\u8FDB\u5165\u5F85\u9A8C\u6536\uFF1B\u9A8C\u6536\u540E\u56DE\u5230\u5F85\u529E\uFF0C\u7B49\u5F85\u4E0B\u4E00\u8F6E\u3002",Paused:"\u5DF2\u6682\u505C",Pause:"\u6682\u505C",Resume:"\u542F\u7528","Edit rule":"\u4FEE\u6539\u89C4\u5219","Remove automation":"\u53D6\u6D88\u81EA\u52A8\u5316","Next run":"\u4E0B\u6B21\u6267\u884C","Last run":"\u4E0A\u6B21\u6267\u884C","No upcoming run":"\u6CA1\u6709\u540E\u7EED\u6267\u884C","Not run yet":"\u8FD8\u6CA1\u6709\u6267\u884C\u8FC7","This card only runs when you start it.":"\u672A\u8BBE\u7F6E\u81EA\u52A8\u5316\uFF0C\u53EA\u6709\u4F60\u624B\u52A8\u5F00\u59CB\u65F6\u624D\u4F1A\u6267\u884C\u3002","Make it automatic":"\u8BBE\u4E3A\u81EA\u52A8\u5316","Automation updated":"\u81EA\u52A8\u5316\u5DF2\u66F4\u65B0","Automation resumed":"\u81EA\u52A8\u5316\u5DF2\u542F\u7528","Automation paused":"\u81EA\u52A8\u5316\u5DF2\u6682\u505C","Automation removed":"\u81EA\u52A8\u5316\u5DF2\u53D6\u6D88","Default space":"\u9ED8\u8BA4\u7A7A\u95F4","Switch space":"\u5207\u6362\u7A7A\u95F4",Spaces:"\u7A7A\u95F4","Space name":"\u7A7A\u95F4\u540D\u79F0","New space":"\u65B0\u5EFA\u7A7A\u95F4","Create space":"\u521B\u5EFA\u7A7A\u95F4","Delete space":"\u5220\u9664\u7A7A\u95F4","e.g. Work":"\u4F8B\u5982\uFF1A\u5DE5\u4F5C","Cards in different spaces stay separate.":"\u4E0D\u540C\u7A7A\u95F4\u7684\u5361\u7247\u4E92\u4E0D\u5E72\u6270\uFF0C\u5207\u6362\u7A7A\u95F4\u540E\u53EA\u770B\u5F97\u5230\u5F53\u524D\u7A7A\u95F4\u7684\u4EFB\u52A1\u3002","Space created":"\u7A7A\u95F4\u5DF2\u521B\u5EFA","Space deleted":"\u7A7A\u95F4\u5DF2\u5220\u9664","Delete the space {name}?":"\u786E\u5B9A\u5220\u9664\u7A7A\u95F4\u300C{name}\u300D\uFF1F","Its {n} cards move to the default space.":"\u8FD9\u4E2A\u7A7A\u95F4\u91CC\u7684 {n} \u5F20\u5361\u7247\u4F1A\u79FB\u5230\u9ED8\u8BA4\u7A7A\u95F4\uFF0C\u4E0D\u4F1A\u4E22\u5931\u3002","Codex agent":"Codex \u6267\u884C\u8005","Codex runtime":"Codex \u8FD0\u884C\u65F6","Codex available":"Codex \u53EF\u7528","Codex missing":"\u672A\u68C0\u6D4B\u5230 Codex","Codex not logged in":"Codex \u672A\u767B\u5F55","ACP adapter missing":"\u7F3A\u5C11 ACP \u9002\u914D\u5668","Codex runtime error":"Codex \u8FD0\u884C\u65F6\u51FA\u9519","Not checked yet":"\u5C1A\u672A\u68C0\u6D4B","Checking\u2026":"\u68C0\u6D4B\u4E2D\u2026","Testing\u2026":"\u6D4B\u8BD5\u4E2D\u2026","Saving\u2026":"\u4FDD\u5B58\u4E2D\u2026",Recheck:"\u91CD\u65B0\u68C0\u6D4B","Test connection":"\u6D4B\u8BD5\u8FDE\u63A5","Connection OK":"\u8FDE\u63A5\u6210\u529F","Connection failed":"\u8FDE\u63A5\u5931\u8D25",Models:"\u6A21\u578B","Codex CLI path":"Codex CLI \u8DEF\u5F84","Auto-detect":"\u81EA\u52A8\u68C0\u6D4B","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"\u7559\u7A7A\u81EA\u52A8\u68C0\u6D4B\uFF1B\u6709\u503C\u65F6\u4F5C\u4E3A CODEX_PATH \u4F20\u7ED9\u9002\u914D\u5668\u3002","Default model":"\u9ED8\u8BA4\u6A21\u578B","Codex default":"Codex \u9ED8\u8BA4","Leave empty to use the Codex default model.":"\u7559\u7A7A\u4F7F\u7528 Codex \u9ED8\u8BA4\u6A21\u578B\u3002","Run permission":"\u8FD0\u884C\u6743\u9650","Read only":"\u53EA\u8BFB","Workspace write (recommended)":"\u5DE5\u4F5C\u533A\u53EF\u5199\uFF08\u63A8\u8350\uFF09","Full access":"\u5B8C\u5168\u8BBF\u95EE","Codex sandbox keeps runs inside the card workspace.":"Codex \u6C99\u7BB1\u628A\u8FD0\u884C\u9650\u5236\u5728\u5361\u7247\u5DE5\u4F5C\u533A\u5185\u3002","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"\u5B8C\u5168\u8BBF\u95EE\u4F1A\u8BA9 Codex \u8131\u79BB\u5DE5\u4F5C\u533A\u6C99\u7BB1\uFF0C\u4EC5\u5BF9\u53EF\u4FE1\u7684\u5361\u4F7F\u7528\u3002","Auto-approve tool calls":"\u81EA\u52A8\u786E\u8BA4\u5DE5\u5177\u8C03\u7528","Unattended cards need this. The Codex sandbox still applies.":"\u65E0\u4EBA\u503C\u5B88\u7684\u5361\u9700\u8981\u5B83\uFF1BCodex \u6C99\u7BB1\u4ECD\u7136\u751F\u6548\u3002",Advanced:"\u9AD8\u7EA7","ACP adapter command":"ACP \u9002\u914D\u5668\u547D\u4EE4","Leave empty to use npx or a codex-acp already on PATH.":"\u7559\u7A7A\u5219\u7528 npx \u6216 PATH \u91CC\u5DF2\u6709\u7684 codex-acp\u3002","Installed at":"\u5B89\u88C5\u4F4D\u7F6E",Version:"\u7248\u672C",Login:"\u767B\u5F55","ACP adapter":"ACP \u9002\u914D\u5668","Codex config saved":"Codex \u914D\u7F6E\u5DF2\u4FDD\u5B58","No response from the host":"\u5BBF\u4E3B\u6CA1\u6709\u54CD\u5E94","Could not save":"\u4FDD\u5B58\u5931\u8D25",Executor:"\u6267\u884C\u8005","DSH session":"DSH \u4F1A\u8BDD","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"\u901A\u8FC7 ACP \u8C03\u7528\u672C\u673A Codex CLI\u3002","Open the agent settings to check Codex.":"\u6253\u5F00 agent \u8BBE\u7F6E\u68C0\u67E5 Codex\u3002","Codex runs this card over ACP in its workspace. Automation still works.":"Codex \u4F1A\u5728\u5DE5\u4F5C\u533A\u91CC\u901A\u8FC7 ACP \u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u81EA\u52A8\u5316\u7167\u5E38\u751F\u6548\u3002","DSH runs this card in a session it owns.":"DSH \u4F1A\u4E3A\u8FD9\u5F20\u5361\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u6267\u884C\u3002","Stop the run before switching executor.":"\u5148\u505C\u6B62\u6267\u884C\uFF0C\u624D\u80FD\u5207\u6362\u6267\u884C\u8005\u3002","Executor updated":"\u6267\u884C\u8005\u5DF2\u66F4\u65B0","Dispatched to Codex":"\u5DF2\u6D3E\u53D1\u7ED9 Codex","Stopped the Codex run":"\u5DF2\u505C\u6B62 Codex \u8FD0\u884C","Codex run":"Codex \u8FD0\u884C","No Codex run yet.":"\u8FD8\u6CA1\u6709 Codex \u8FD0\u884C\u3002","Codex starts in this workspace when you run the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u8C03\u7528 Codex\u3002",Today:"\u4ECA\u5929","Last 7 days":"\u6700\u8FD1 7 \u5929","Last 30 days":"\u6700\u8FD1 30 \u5929","Filter done by date":"\u6309\u5B8C\u6210\u65E5\u671F\u7B5B\u9009","No done cards match this filter":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u5DF2\u5B8C\u6210\u5361\u7247","Run todo in order":"\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E","Run todo in order?":"\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E\uFF1F","This runs the {n} todo cards in this space from top to bottom.":"\u4F1A\u6309\u4ECE\u4E0A\u5230\u4E0B\u7684\u987A\u5E8F\u6267\u884C\u5F53\u524D\u7A7A\u95F4\u7684 {n} \u5F20\u5F85\u529E\u5361\u3002","Finished cards move to Done; failed cards stay in review.":"\u8DD1\u5B8C\u7684\u5361\u81EA\u52A8\u8FDB\u300C\u5DF2\u5B8C\u6210\u300D\uFF0C\u51FA\u9519\u7684\u5361\u7559\u5728\u300C\u5F85\u9A8C\u6536\u300D\u3002",Start:"\u5F00\u59CB","Stop the queue":"\u505C\u6B62\u961F\u5217","Queue {done}/{total}":"\u6267\u884C\u4E2D {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"\u6309\u4ECE\u4E0A\u5230\u4E0B\u7684\u987A\u5E8F\u6267\u884C {n} \u5F20\u5F85\u529E\u5361\uFF0C\u6210\u529F\u7684\u5361\u81EA\u52A8\u8FDB\u5165\u5DF2\u5B8C\u6210\u3002","Add todo cards to run them in order.":"\u5F85\u529E\u91CC\u6709\u5361\u7247\u540E\u5C31\u80FD\u6309\u987A\u5E8F\u6267\u884C\u3002","Scheduled cards are not part of the queue.":"\u5B9A\u65F6\u4EFB\u52A1\u5361\u4E0D\u8FDB\u5165\u961F\u5217\uFF0C\u7531\u5404\u81EA\u7684\u5B9A\u65F6\u89C4\u5219\u6267\u884C\u3002","Queue started: {n} cards":"\u5DF2\u5F00\u59CB\u6267\u884C {n} \u5F20\u5F85\u529E\u5361","Queue stopped; the running card finishes first":"\u961F\u5217\u5DF2\u505C\u6B62\uFF0C\u6B63\u5728\u6267\u884C\u7684\u5361\u4F1A\u8DD1\u5B8C","Queue finished":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5","Queue finished, but some cards need review":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5\uFF0C\u4F46\u6709\u5361\u7247\u6CA1\u8DD1\u6210\u529F\uFF0C\u7559\u5728\u5F85\u9A8C\u6536",Calendar:"\u65E5\u5386",View:"\u89C6\u56FE","New event":"\u65B0\u5EFA\u65E5\u7A0B","Edit event":"\u7F16\u8F91\u65E5\u7A0B",Event:"\u65E5\u7A0B","Event title":"\u65E5\u7A0B\u6807\u9898",Date:"\u65E5\u671F","Start time":"\u5F00\u59CB","End time":"\u7ED3\u675F","This week":"\u672C\u5468","Previous week":"\u4E0A\u4E00\u5468","Next week":"\u4E0B\u4E00\u5468","{n} events this week":"\u672C\u5468 {n} \u4E2A\u65E5\u7A0B","Create task":"\u521B\u5EFA\u4E3A\u4EFB\u52A1",Task:"\u4EFB\u52A1","Open task":"\u6253\u5F00\u4EFB\u52A1","Linked task":"\u5173\u8054\u4EFB\u52A1","Create a task as well":"\u540C\u65F6\u521B\u5EFA\u4E3A\u4EFB\u52A1","The task is added to the todo column of {space}.":"\u4EFB\u52A1\u4F1A\u52A0\u5230\u300C{space}\u300D\u7684\u5F85\u529E\u3002","Event created":"\u65E5\u7A0B\u5DF2\u521B\u5EFA","Event updated":"\u65E5\u7A0B\u5DF2\u66F4\u65B0","Event deleted":"\u65E5\u7A0B\u5DF2\u5220\u9664","Task created from event":"\u5DF2\u521B\u5EFA\u4EFB\u52A1","Delete this event?":"\u5220\u9664\u8FD9\u6761\u65E5\u7A0B\uFF1F","Event title is required.":"\u8BF7\u586B\u5199\u65E5\u7A0B\u6807\u9898\u3002","Event not found.":"\u65E5\u7A0B\u4E0D\u5B58\u5728\u3002","Any details for this event.":"\u8865\u5145\u8FD9\u4EF6\u4E8B\u7684\u7EC6\u8282\u3002","Create event":"\u521B\u5EFA\u65E5\u7A0B","Delete event":"\u5220\u9664\u65E5\u7A0B",Space:"\u7A7A\u95F4","End date":"\u7ED3\u675F\u65E5\u671F","Multi-day":"\u8DE8\u5929","End must be after start.":"\u7ED3\u675F\u8981\u5728\u5F00\u59CB\u4E4B\u540E\u3002","Choose a space for the task.":"\u8BF7\u9009\u62E9\u4EFB\u52A1\u8981\u52A0\u5165\u7684\u7A7A\u95F4\u3002","What is this about?":"\u8FD9\u4EF6\u4E8B\u662F\u4EC0\u4E48\uFF1F"},za={"Task board":"Task board",Todo:"Todo","In progress":"In progress","In review":"In review",Done:"Done","New task":"New task","Search cards":"Search cards",All:"All",Active:"Active","To review":"To review","Clear done":"Clear done","No cards yet":"No cards yet","Drop here":"Drop here","Add a task":"Add a task",Run:"Run",Stop:"Stop","Open session":"Open session",Accept:"Accept","Mark done":"Mark done","Back to todo":"Back to todo",Rerun:"Rerun",Delete:"Delete",Cancel:"Cancel",Create:"Create task",Save:"Save",Title:"Title",Rename:"Rename","Title updated":"Title updated","What needs to happen?":"What needs to happen?",Notes:"Notes","Any details, links, or acceptance criteria.":"Any details, links, or acceptance criteria.",Tag:"Tag",Column:"Column",Status:"Status","Status updated":"Status updated","Done pauses the automation; moving the card out resumes it.":"Done pauses the automation; moving the card out resumes it.",Progress:"Progress",Queued:"Queued",Thinking:"Thinking","Running {name}":"Running {name}","Writing result":"Writing result","Waiting for review":"Waiting for review","Run failed":"Run failed",Stopped:"Stopped","No session yet":"No session yet","Latest result":"Latest result","No result yet.":"No result yet.","A session is created the first time you run this card.":"A session is created the first time you run this card.","From a session":"From a session",Session:"Session",Workspace:"Workspace","Default directory":"Default directory","Removed workspace":"removed","Workspace updated":"Workspace updated","A new session starts in this workspace when you start the card.":"A new session starts in this workspace when you start the card.","Scheduled runs start here too.":"Scheduled runs start here too.","Delete this card?":"Delete this card?","Card deleted":"Card deleted","Card added":"Card added","Dispatched to its session":"Dispatched to its session","Stopped the run":"Stopped the run","Card accepted":"Card accepted","Accept this run":"Accept this run","Accepted, back to todo":"Accepted, back to todo","Done cards cleared":"Done cards cleared","Just now":"Just now","{n}m ago":"{n}m ago","{n}h ago":"{n}h ago","{n}d ago":"{n}d ago","Today is {date}":"Today is {date}","{n} running":"{n} running","{n} to review":"{n} to review","Task board overview":"Task board overview","Nothing matches this filter.":"Nothing matches this filter.","Run this card now":"Run this card now",Details:"Details",Close:"Close",Created:"Created",Updated:"Updated",Steps:"Steps","Session {id}":"Session {id}","{n} cards":"{n} cards",Description:"Description","Edit description":"Edit description","Add description":"Add description","No description yet.":"No description yet.","Description updated":"Description updated","Insert image":"Insert image","Uploading image\u2026":"Uploading image\u2026","Paste or drop an image here.":"Paste or drop an image here.","Image inserted":"Image inserted","Image upload failed":"Image upload failed","Images must be PNG, JPEG, GIF or WebP.":"Images must be PNG, JPEG, GIF or WebP.","Images must be 8 MB or smaller.":"Images must be 8 MB or smaller.","The description is too long to add an image.":"The description is too long to add an image.",Image:"Image","Delete twice to confirm":"Click again to delete","Could not reach the board":"Could not reach the board",Retry:"Retry","Loading board\u2026":"Loading board\u2026","No tasks":"No tasks",Automation:"Automation",Off:"Off","On a schedule":"On a schedule",Hourly:"Hourly",Daily:"Daily",Weekly:"Weekly",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Sun:"Sun",Days:"Days",Minute:"Minute",Time:"Time","Every hour at :{minute}":"Every hour at :{minute}","Daily at {time}":"Daily at {time}","Weekly on {days} at {time}":"Weekly on {days} at {time}","Custom schedule":"Custom schedule",Scheduled:"Scheduled","The card runs on its own and lands in review with the latest result.":"The card runs on its own and lands in review with the latest result.",Paused:"Paused",Pause:"Pause",Resume:"Resume","Edit rule":"Edit rule","Remove automation":"Remove automation","Next run":"Next run","Last run":"Last run","No upcoming run":"No upcoming run","Not run yet":"Not run yet","This card only runs when you start it.":"This card only runs when you start it.","Make it automatic":"Make it automatic","Automation updated":"Automation updated","Automation resumed":"Automation resumed","Automation paused":"Automation paused","Automation removed":"Automation removed","Default space":"Default space","Switch space":"Switch space",Spaces:"Spaces","Space name":"Space name","New space":"New space","Create space":"Create space","Delete space":"Delete space","e.g. Work":"e.g. Work","Cards in different spaces stay separate.":"Cards in different spaces stay separate; switching shows only that space.","Space created":"Space created","Space deleted":"Space deleted","Delete the space {name}?":"Delete the space {name}?","Its {n} cards move to the default space.":"Its {n} cards move to the default space.","Codex agent":"Codex agent","Codex runtime":"Codex runtime","Codex available":"Codex available","Codex missing":"Codex missing","Codex not logged in":"Codex not logged in","ACP adapter missing":"ACP adapter missing","Codex runtime error":"Codex runtime error","Not checked yet":"Not checked yet","Checking\u2026":"Checking\u2026","Testing\u2026":"Testing\u2026","Saving\u2026":"Saving\u2026",Recheck:"Recheck","Test connection":"Test connection","Connection OK":"Connection OK","Connection failed":"Connection failed",Models:"Models","Codex CLI path":"Codex CLI path","Auto-detect":"Auto-detect","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.","Default model":"Default model","Codex default":"Codex default","Leave empty to use the Codex default model.":"Leave empty to use the Codex default model.","Run permission":"Run permission","Read only":"Read only","Workspace write (recommended)":"Workspace write (recommended)","Full access":"Full access","Codex sandbox keeps runs inside the card workspace.":"Codex sandbox keeps runs inside the card workspace.","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.","Auto-approve tool calls":"Auto-approve tool calls","Unattended cards need this. The Codex sandbox still applies.":"Unattended cards need this. The Codex sandbox still applies.",Advanced:"Advanced","ACP adapter command":"ACP adapter command","Leave empty to use npx or a codex-acp already on PATH.":"Leave empty to use npx or a codex-acp already on PATH.","Installed at":"Installed at",Version:"Version",Login:"Login","ACP adapter":"ACP adapter","Codex config saved":"Codex config saved","No response from the host":"No response from the host","Could not save":"Could not save",Executor:"Executor","DSH session":"DSH session","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"Runs over ACP with the local Codex CLI.","Open the agent settings to check Codex.":"Open the agent settings to check Codex.","Codex runs this card over ACP in its workspace. Automation still works.":"Codex runs this card over ACP in its workspace. Automation still works.","DSH runs this card in a session it owns.":"DSH runs this card in a session it owns.","Stop the run before switching executor.":"Stop the run before switching executor.","Executor updated":"Executor updated","Dispatched to Codex":"Dispatched to Codex","Stopped the Codex run":"Stopped the Codex run","Codex run":"Codex run","No Codex run yet.":"No Codex run yet.","Codex starts in this workspace when you run the card.":"Codex starts in this workspace when you run the card.",Today:"Today","Last 7 days":"Last 7 days","Last 30 days":"Last 30 days","Filter done by date":"Filter done by date","No done cards match this filter":"No done cards match this filter","Run todo in order":"Run todo in order","Run todo in order?":"Run todo in order?","This runs the {n} todo cards in this space from top to bottom.":"This runs the {n} todo cards in this space from top to bottom.","Finished cards move to Done; failed cards stay in review.":"Finished cards move to Done; failed cards stay in review.",Start:"Start","Stop the queue":"Stop the queue","Queue {done}/{total}":"Queue {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"Run {n} todo cards from top to bottom; finished cards go to Done.","Add todo cards to run them in order.":"Add todo cards to run them in order.","Scheduled cards are not part of the queue.":"Scheduled cards are not part of the queue.","Queue started: {n} cards":"Queue started: {n} cards","Queue stopped; the running card finishes first":"Queue stopped; the running card finishes first","Queue finished":"Queue finished","Queue finished, but some cards need review":"Queue finished, but some cards need review",Calendar:"Calendar",View:"View","New event":"New event","Edit event":"Edit event",Event:"Event","Event title":"Event title",Date:"Date","Start time":"Start","End time":"End","This week":"This week","Previous week":"Previous week","Next week":"Next week","{n} events this week":"{n} events this week","Create task":"Create task",Task:"Task","Open task":"Open task","Linked task":"Linked task","Create a task as well":"Create a task as well","The task is added to the todo column of {space}.":"The task is added to the todo column of {space}.","Event created":"Event created","Event updated":"Event updated","Event deleted":"Event deleted","Task created from event":"Task created from event","Delete this event?":"Delete this event?","Event title is required.":"Event title is required.","Event not found.":"Event not found.","Any details for this event.":"Any details for this event.","Create event":"Create event","Delete event":"Delete event",Space:"Space","End date":"End date","Multi-day":"Multi-day","End must be after start.":"End must be after start.","Choose a space for the task.":"Choose a space for the task.","What is this about?":"What is this about?"},se=null;function ct(e){se=e}function dt(e){return e.locale.register(Se,{en:za,zh:Qe,"zh-CN":Qe,"zh-TW":Qe})}function pt(){return se}function De(){return lt.default.useSyncExternalStore(e=>se.locale.subscribe(e),()=>se.locale.getLocale().id,()=>"en"),se.locale.bind(Se)}function J(){try{return se?.locale?.getLocale?.().id||"en"}catch{return"en"}}function fe(e,t){if(!e)return"";let n=Math.max(0,Date.now()-e),r=Math.floor(n/6e4);if(r<1)return t("Just now");if(r<60)return t("{n}m ago",{n:r});let o=Math.floor(r/60);return o<24?t("{n}h ago",{n:o}):t("{n}d ago",{n:Math.floor(o/24)})}function Ae(e,t){if(!e)return"";try{return new Intl.DateTimeFormat(t||J(),{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return new Date(e).toLocaleString()}}function Ma(e,t=Date.now()){if(e==="all")return null;let n=new Date(t);if(n.setHours(0,0,0,0),e==="today")return n.getTime();let r=e==="30d"?29:6;return n.setDate(n.getDate()-r),n.getTime()}function ut(e,t,n=Date.now()){let r=Ma(t,n);return r===null?!0:Number(e?.finishedAt||e?.updatedAt||0)>=r}var s=X(require("react"),1);var bt=X(require("react"),1),gt="/task-board",ft=["todo","doing","review","done"],ae="default",ht="task-board:view";function Pa(){try{return localStorage.getItem(ht)==="calendar"?"calendar":"board"}catch{return"board"}}var q={tasks:[],events:[],columns:ft,revision:-1,stamp:"",loaded:!1,error:null,view:Pa(),filter:"all",query:"",doneRange:"7d",dialog:null,detailId:null,toast:null,dragging:null,spaces:[],activeSpaceId:"",spacesRevision:"",workspaces:[],defaultWorkspacePath:"",workspacesRevision:"",agent:null,agentRevision:""},_e=new Set;function mt(){return q}function P(e){q={...q,...typeof e=="function"?e(q):e},_e.forEach(t=>t())}function La(e){return _e.add(e),()=>_e.delete(e)}function Q(){return bt.default.useSyncExternalStore(La,mt,mt)}async function xt(e,t){let n=await fetch(gt+e,{cache:"no-store",...t,headers:{...t?.body?{"content-type":"application/json"}:{},...t?.headers||{}}}),r=await n.json().catch(()=>({}));if(!n.ok)throw new Error(r?.error||`HTTP ${n.status}`);return r}var vt=8*1024*1024;async function yt(e){let t=await fetch(gt+"/image",{method:"POST",cache:"no-store",body:e}),n=await t.json().catch(()=>({}));if(!t.ok||!n?.url)throw new Error(n?.error||`HTTP ${t.status}`);return n}function C(e,{error:t=!1}={}){P({toast:{text:e,error:t,key:Date.now()}})}async function Te(){try{let e=await xt("/state"),t=e?.revision??0,n=`${t}:${e?.schedulesRevision??""}:${e?.workspacesRevision??""}:${e?.spacesRevision??""}:${e?.agentRevision??""}`;return q.loaded&&n===q.stamp&&!q.error||P({tasks:Array.isArray(e?.tasks)?e.tasks:[],events:Array.isArray(e?.events)?e.events:[],columns:Array.isArray(e?.columns)&&e.columns.length?e.columns:ft,spaces:Array.isArray(e?.spaces)?e.spaces:[],activeSpaceId:typeof e?.activeSpaceId=="string"?e.activeSpaceId:"",spacesRevision:typeof e?.spacesRevision=="string"?e.spacesRevision:"",workspaces:Array.isArray(e?.workspaces)?e.workspaces:[],defaultWorkspacePath:typeof e?.defaultWorkspacePath=="string"?e.defaultWorkspacePath:"",workspacesRevision:typeof e?.workspacesRevision=="string"?e.workspacesRevision:"",agent:e?.agent??null,agentRevision:typeof e?.agentRevision=="string"?e.agentRevision:"",revision:t,stamp:n,loaded:!0,error:null}),!0}catch(e){return P({loaded:!0,error:e?.message||String(e)}),!1}}async function W(e,t={},{soft:n=!1}={}){try{let r=await xt("/op",{method:"POST",body:JSON.stringify({op:e,...t})});if(r?.state){let o=r.state.revision??q.revision;P({tasks:Array.isArray(r.state.tasks)?r.state.tasks:q.tasks,events:Array.isArray(r.state.events)?r.state.events:q.events,spaces:Array.isArray(r.state.spaces)?r.state.spaces:q.spaces,activeSpaceId:typeof r.state.activeSpaceId=="string"?r.state.activeSpaceId:q.activeSpaceId,spacesRevision:typeof r.state.spacesRevision=="string"?r.state.spacesRevision:q.spacesRevision,workspaces:Array.isArray(r.state.workspaces)?r.state.workspaces:q.workspaces,defaultWorkspacePath:typeof r.state.defaultWorkspacePath=="string"?r.state.defaultWorkspacePath:q.defaultWorkspacePath,workspacesRevision:typeof r.state.workspacesRevision=="string"?r.state.workspacesRevision:q.workspacesRevision,agent:r.state.agent??q.agent,agentRevision:typeof r.state.agentRevision=="string"?r.state.agentRevision:q.agentRevision,revision:o,stamp:`${o}:${r.state.schedulesRevision??""}:${r.state.workspacesRevision??""}:${r.state.spacesRevision??""}:${r.state.agentRevision??""}`,loaded:!0,error:null})}if(!r?.ok){if(n)return r;throw new Error(r?.error||"\u64CD\u4F5C\u5931\u8D25")}return r}catch(r){return C(r?.message||String(r),{error:!0}),null}}var T={add:e=>W("add",e),update:(e,t)=>W("update",{id:e,...t}),move:(e,t)=>W("move",{id:e,column:t}),reorder:(e,t,n="before")=>W("reorder",{id:e,targetId:t||null,position:n}),dispatch:e=>W("dispatch",{id:e}),stop:e=>W("stop",{id:e}),accept:e=>W("accept",{id:e}),remove:e=>W("remove",{id:e}),addEvent:e=>W("addEvent",e),updateEvent:(e,t)=>W("updateEvent",{id:e,...t}),removeEvent:e=>W("removeEvent",{id:e}),eventToTask:(e,t)=>W("eventToTask",{id:e,...t?{spaceId:t}:{}}),clearDone:e=>W("clearDone",e?{spaceId:e}:{}),startQueue:e=>W("startQueue",e?{spaceId:e}:{}),stopQueue:e=>W("stopQueue",e?{spaceId:e}:{}),addSpace:e=>W("addSpace",{name:e}),removeSpace:e=>W("removeSpace",{id:e}),selectSpace:e=>W("selectSpace",{id:e}),detectAgent:()=>W("agentDetect",{},{soft:!0}),testAgent:()=>W("agentTest",{},{soft:!0}),saveAgent:e=>W("agentSave",{config:e},{soft:!0})};function wt(e){let t=e==="calendar"?"calendar":"board";if(q.view!==t){P({view:t});try{localStorage.setItem(ht,t)}catch{}}}async function Et(e){return!e||q.activeSpaceId===e?null:(P({detailId:null}),T.selectSpace(e))}function kt(e){P({filter:e})}function Ue(e){P({query:e})}function Nt(e){P({doneRange:e})}function Ke(e="todo"){P({dialog:{kind:"task",column:e}})}function Ie(e={}){P({dialog:{kind:"event",eventId:null,prefill:e}})}function Ge(e){P({dialog:{kind:"event",eventId:e}})}function Ct(e){P({dialog:{kind:"event-task",eventId:e}})}function St(){P({dialog:{kind:"space"}})}function Dt(e){P({dialog:{kind:"remove-space",id:e}})}function At(){P({dialog:{kind:"agent"}})}function L(){P({dialog:null})}function ie(e){P({detailId:e})}function le(){P({detailId:null})}var Re=e=>String(e).padStart(2,"0");function Ye(e=new Date){let t=e instanceof Date?e:new Date(e);return Number.isNaN(t.getTime())?"":`${t.getFullYear()}-${Re(t.getMonth()+1)}-${Re(t.getDate())}`}function ce(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof e=="string"?e.trim():"");if(!t)return null;let n=Number(t[1]),r=Number(t[2]),o=Number(t[3]),i=new Date(n,r-1,o);return i.getFullYear()!==n||i.getMonth()!==r-1||i.getDate()!==o?null:i}function Ve(e,t){let n=ce(e);return n?(n.setDate(n.getDate()+(Number(t)||0)),Ye(n)):""}function $a(e){let t=ce(e);return t?(t.setDate(t.getDate()-(t.getDay()+6)%7),Ye(t)):""}function he(e){let t=$a(e);return t?Array.from({length:7},(n,r)=>Ve(t,r)):[]}function Z(e=new Date){return Ye(e)}function Tt(e,t=30){let n=Number(e),r=Number(t)>0?Number(t):30;return Number.isFinite(n)?Math.max(0,Math.min(1440-r,Math.floor(n/r)*r)):0}function It(e){return typeof e?.endDate=="string"&&e.endDate?e.endDate:e?.date||""}function Xe(e,t){if(!e||typeof e.date!="string"||typeof t!="string")return!1;let n=Number(e.start),r=Number(e.end);if(!Number.isFinite(n)||!Number.isFinite(r))return!1;let o=It(e);if(!o||e.date>t||o<t)return!1;let i=e.date===t?n:0;return(o===t?r:1440)>i}function Rt(e,t){if(!Array.isArray(e))return[];let n=[];for(let r of e){if(!Xe(r,t))continue;let o=It(r);n.push({event:r,start:r.date===t?Number(r.start):0,end:o===t?Number(r.end):1440,continuedBefore:r.date<t,continuedAfter:o>t})}return n.sort((r,o)=>r.start-o.start||r.end-o.end||(Number(r.event.createdAt)||0)-(Number(o.event.createdAt)||0))}function zt(e){let t=(Array.isArray(e)?e:[]).filter(u=>u&&Number.isFinite(Number(u.start))&&Number.isFinite(Number(u.end))).slice().sort((u,l)=>Number(u.start)-Number(l.start)||Number(u.end)-Number(l.end)||(Number(u.createdAt)||0)-(Number(l.createdAt)||0)),n=[],r=[],o=-1,i=()=>{if(!r.length)return;let u=n.length,l=[];for(let m of r){let b=l.findIndex(d=>d<=m.start);b===-1?(b=l.length,l.push(m.end)):l[b]=Math.max(l[b],m.end),n.push({event:m,column:b,columns:l.length})}for(let m=u;m<n.length;m+=1)n[m].columns=l.length;r=[],o=-1};for(let u of t)r.length&&u.start>=o&&i(),r.push(u),o=Math.max(o,u.end);return i(),n}function Mt(e){let t=Number(e);return!Number.isFinite(t)||t<=0?48:Math.max(38,Math.min(56,t/16))}function Y(e){let t=Number(e);if(!Number.isFinite(t))return"";let n=Math.max(0,Math.min(1440,Math.round(t)));return`${Re(Math.floor(n/60))}:${Re(n%60)}`}function Je(e){let t=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(typeof e=="string"?e.trim():"");return t?Number(t[1])*60+Number(t[2]):null}function Pt(e,t="zh-CN"){if(!Array.isArray(e)||!e.length)return"";let n=ce(e[0]),r=ce(e[e.length-1]);if(!n||!r)return"";try{let o=new Intl.DateTimeFormat(t,{...n.getFullYear()===r.getFullYear()?{}:{year:"numeric"},month:"short",day:"numeric"});return`${o.format(n)} \u2013 ${o.format(r)}`}catch{return`${e[0]} \u2013 ${e[e.length-1]}`}}function Ze(e,t="zh-CN"){let n=ce(e);if(!n)return"";try{return new Intl.DateTimeFormat(t,{weekday:"short"}).format(n)}catch{return""}}function Lt(e){let t=ce(e);return t?`${t.getMonth()+1}/${t.getDate()}`:""}var $=X(require("react"),1);var g=X(require("react"),1);function H({size:e=16,strokeWidth:t=1.9,children:n,...r}){return g.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:t,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...r},n)}var ne=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M12 5v14M5 12h14"})),ze=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M8 5.5v13l11-6.5-11-6.5z",fill:"currentColor",stroke:"none"})),et=e=>g.default.createElement(H,e,g.default.createElement("rect",{x:7,y:7,width:10,height:10,rx:2,fill:"currentColor",stroke:"none"})),de=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M5 12.5l4.2 4.2L19 7"})),xe=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M4 7h16"}),g.default.createElement("path",{d:"M10 4h4l1 3H9l1-3z"}),g.default.createElement("path",{d:"M6.5 7l.8 12.2A1.8 1.8 0 009.1 21h5.8a1.8 1.8 0 001.8-1.8L17.5 7"}),g.default.createElement("path",{d:"M10 11v6M14 11v6"})),ve=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M14 4h6v6"}),g.default.createElement("path",{d:"M20 4l-9 9"}),g.default.createElement("path",{d:"M18 14v4.5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6H10"})),$t=e=>g.default.createElement(H,e,g.default.createElement("circle",{cx:11,cy:11,r:6.5}),g.default.createElement("path",{d:"M16 16l4 4"})),ye=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));var Me=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M20 12a8 8 0 10-3.2 6.4L20 20l-1.1-3.4A7.9 7.9 0 0020 12z"})),Ft=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M3.5 7.5a2 2 0 012-2h3.2l1.8 2h6.5a2 2 0 012 2v8a2 2 0 01-2 2h-11.5a2 2 0 01-2-2v-10z"})),Pe=e=>g.default.createElement(H,e,g.default.createElement("circle",{cx:12,cy:12,r:8.5}),g.default.createElement("path",{d:"M12 7.5V12l3 2"})),Wt=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z"}),g.default.createElement("path",{d:"M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"})),tt=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M9 6l6 6-6 6"})),Ot=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M15 6l-6 6 6 6"}));var qt=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M12 3.6l8.4 4.2-8.4 4.2-8.4-4.2 8.4-4.2z"}),g.default.createElement("path",{d:"M4.2 12l7.8 3.9 7.8-3.9"}),g.default.createElement("path",{d:"M4.2 16.2l7.8 3.9 7.8-3.9"})),Bt=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M4.5 19.5h4L19 9a2.1 2.1 0 000-3l-1-1a2.1 2.1 0 00-3 0L4.5 15.5v4z"}),g.default.createElement("path",{d:"M13.8 6.2l4 4"})),Le=e=>g.default.createElement(H,e,g.default.createElement("path",{d:"M20 11a8 8 0 10-2.6 6.3"}),g.default.createElement("path",{d:"M20 5v6h-6"})),we=e=>g.default.createElement(H,e,g.default.createElement("rect",{x:4,y:8,width:16,height:11,rx:3.4}),g.default.createElement("path",{d:"M12 4.2v3.8"}),g.default.createElement("circle",{cx:9.2,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),g.default.createElement("circle",{cx:14.8,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),g.default.createElement("path",{d:"M9.6 16.1h4.8"})),Ht=e=>g.default.createElement(H,e,g.default.createElement("rect",{x:3.5,y:4.5,width:17,height:15,rx:3.2}),g.default.createElement("circle",{cx:8.8,cy:9.8,r:1.5}),g.default.createElement("path",{d:"M5 17.2l4.6-4.4 3.1 2.9 2.5-2.2 3.8 3.5"}));function jt({size:e=22,active:t=!1}){return g.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:t?2.1:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},g.default.createElement("rect",{x:3,y:4,width:18,height:16,rx:3.4}),g.default.createElement("path",{d:"M8.2 8.2v7.6M12 8.2v4.6M15.8 8.2v5.6"}))}function Qt({size:e=26}){return g.default.createElement("span",{className:"tb-avatar",style:{width:e,height:e},"aria-hidden":"true"},g.default.createElement("svg",{width:e*.58,height:e*.58,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},g.default.createElement("path",{d:"M12 4l1.7 4.6L18 10.3l-4.3 1.7L12 16.6l-1.7-4.6L6 10.3l4.3-1.7L12 4z"})))}function K({icon:e,label:t,onClick:n,disabled:r=!1,tone:o="",className:i=""}){return $.default.createElement("button",{type:"button",className:`tb-iconbtn ${o?`is-${o}`:""} ${i}`.trim(),onClick:u=>{u.stopPropagation(),n?.(u)},disabled:r,title:t,"aria-label":t},$.default.createElement(e,{size:16}))}function _t({value:e=0,segments:t=10}){let n=Math.round(Math.max(0,Math.min(100,e))/100*t);return $.default.createElement("div",{className:"tb-dots",role:"img","aria-label":`${e}%`},Array.from({length:t},(r,o)=>$.default.createElement("span",{key:o,className:o<n?"is-on":""})))}function Ut({column:e,label:t,accent:n}){return $.default.createElement("span",{className:"tb-status",style:n?{"--tb-accent":n}:void 0},$.default.createElement("i",null),t)}function _({title:e,titleNode:t,actions:n,onEscape:r,onClose:o,children:i,footer:u,width:l=480,side:m=!1}){let b=De(),d=$.default.useId();return $.default.useEffect(()=>{let c=x=>{x.key==="Escape"&&(x.stopPropagation(),(r||o)())};return window.addEventListener("keydown",c,!0),()=>window.removeEventListener("keydown",c,!0)},[o,r]),$.default.createElement("div",{className:m?"tb-scrim is-side":"tb-scrim",onPointerDown:c=>{c.target===c.currentTarget&&o()}},$.default.createElement("div",{className:m?"tb-sheet":"tb-dialog",role:"dialog","aria-modal":"true",...t?{"aria-label":String(e||"")}:{"aria-labelledby":d},style:{width:m?void 0:l}},$.default.createElement("header",{className:"tb-dialog-head"},t||$.default.createElement("h2",{id:d},e),n?$.default.createElement("div",{className:"tb-dialog-head-actions"},n):null,$.default.createElement(K,{icon:ye,label:b("Close"),onClick:o})),$.default.createElement("div",{className:"tb-dialog-body"},i),u?$.default.createElement("footer",{className:"tb-dialog-foot"},u):null))}function Kt({toast:e,onClose:t}){let n=$.default.useRef(t);return n.current=t,$.default.useEffect(()=>{if(!e)return;let r=setTimeout(()=>n.current(),e.error?4200:2600);return()=>clearTimeout(r)},[e]),e?$.default.createElement("div",{className:`tb-toast ${e.error?"is-error":""}`,role:"status",key:e.key},e.error?null:$.default.createElement(de,{size:15}),$.default.createElement("span",null,e.text)):null}var Gt=8,Fa=68;function Wa({t:e,event:t,segment:n,hourHeight:r,column:o,columns:i,linked:u}){let l=(n.end-n.start)/60*r,m=n.start/60*r,b=t.endDate||t.date,d=b!==t.date,c=n.start===0&&n.end===1440,x=l<44||i>1&&!d,N=`${t.title} \xB7 ${t.date} ${Y(t.start)} \u2013 ${b} ${Y(t.end)}`,S=k=>{k.stopPropagation(),u?ie(t.taskId):Ct(t.id)};return s.default.createElement("div",{className:`tb-cal-event ${u?"is-task":""} ${x?"is-compact":""} ${d?"is-multiday":""} ${c?"is-fullday":""} ${n.continuedBefore?"is-continued-before":""} ${n.continuedAfter?"is-continued-after":""}`,style:{top:`${m}px`,height:`${l}px`,left:`calc(${o/i*100}% + 3px)`,width:`calc(${100/i}% - 6px)`},role:"button",tabIndex:0,title:N,onClick:k=>{k.stopPropagation(),Ge(t.id)},onKeyDown:k=>{k.target===k.currentTarget&&(k.key!=="Enter"&&k.key!==" "||(k.preventDefault(),k.stopPropagation(),Ge(t.id)))}},s.default.createElement("div",{className:"tb-cal-event-main"},s.default.createElement("div",{className:"tb-cal-event-title"},t.title),s.default.createElement("div",{className:"tb-cal-event-time"},d?e("Multi-day"):`${Y(n.start)} \u2013 ${Y(n.end)}`),u&&!x?s.default.createElement("span",{className:"tb-cal-event-chip"},`\u2713 ${e("Linked task")}`):null),s.default.createElement("button",{type:"button",className:`tb-cal-event-act ${u?"is-task":"is-text"}`,title:e(u?"Open task":"Create task"),"aria-label":e(u?"Open task":"Create task"),onClick:S},s.default.createElement(u?ve:ne,{size:10}),u?null:s.default.createElement("span",{className:"tb-cal-event-act-label"},e("Task"))))}function Oa(e){return e.getHours()*60+e.getMinutes()}function Yt({t:e,week:t,events:n}){let r=Q(),o=s.default.useRef(null),[i,u]=s.default.useState(48),[l,m]=s.default.useState(()=>new Date),b=s.default.useRef(Gt*60),d=s.default.useRef(!1),c=s.default.useRef(!1),x=s.default.useMemo(()=>Array.isArray(t)&&t.length===7?t:he(t),[t]),N=Z(l);s.default.useLayoutEffect(()=>{let w=o.current;if(!w)return;let E=()=>{let f=w.querySelector(".tb-cal-head")?.offsetHeight||Fa,p=Mt(w.clientHeight-f);c.current=!0,u(D=>Math.abs(D-p)<.5?D:p)};E();let h=new ResizeObserver(E);return h.observe(w),()=>h.disconnect()},[]),s.default.useEffect(()=>{let w=setInterval(()=>m(new Date),6e4);return()=>clearInterval(w)},[]),s.default.useLayoutEffect(()=>{let w=o.current;if(!w||!c.current)return;let E=d.current?b.current:Gt*60;w.scrollTop=E/60*i,b.current=E,d.current=!0},[i]);let S=s.default.useCallback(()=>{let w=o.current;w&&(b.current=Math.max(0,Math.min(1440,w.scrollTop/i*60)))},[i]),k=w=>zt(Rt(n,w)),M=s.default.useMemo(()=>new Map(r.tasks.map(w=>[w.id,w])),[r.tasks]),z=Oa(l);return s.default.createElement("div",{className:"tb-cal-wrap"},s.default.createElement("div",{className:"tb-cal"},s.default.createElement("div",{className:"tb-cal-body",ref:o,onScroll:S},s.default.createElement("div",{className:"tb-cal-head"},s.default.createElement("div",{"aria-hidden":"true"}),x.map(w=>s.default.createElement("div",{key:w,className:`tb-cal-dayhead ${w===N?"is-today":""}`},s.default.createElement("span",{className:"tb-cal-wd"},w===N?`${Ze(w,J())} \xB7 ${e("Today")}`:Ze(w,J())),s.default.createElement("span",{className:"tb-cal-dn"},Lt(w))))),s.default.createElement("div",{className:"tb-cal-grid",style:{height:`${24*i}px`,"--tb-cal-hour":`${i}px`,"--tb-cal-half":`${i/2}px`}},s.default.createElement("div",{className:"tb-cal-gutter","aria-hidden":"true"},Array.from({length:25},(w,E)=>s.default.createElement("span",{key:E,className:`tb-cal-hour ${E===0?"is-first":""} ${E===24?"is-last":""}`,style:{top:`${E*i}px`}},Y(E*60)))),x.map(w=>s.default.createElement("div",{key:w,className:`tb-cal-lane ${w===N?"is-today":""}`,onClick:E=>{if(E.target!==E.currentTarget)return;let h=E.currentTarget.getBoundingClientRect(),A=Tt((E.clientY-h.top)/i*60);Ie({date:w,start:A,end:Math.min(A+60,1440)})}},w===N?s.default.createElement("div",{className:"tb-cal-now",style:{top:`${z/60*i}px`},"aria-hidden":"true"}):null,k(w).map(E=>{let h=E.event;return s.default.createElement(Wa,{key:`${h.event.id}-${w}`,t:e,event:h.event,segment:h,hourHeight:i,column:E.column,columns:E.columns,linked:!!(h.event.taskId&&M.has(h.event.taskId))})})))))))}function qa(e,t={}){let n=e?.date||t.date||Z(),r=e?e.start:Number.isFinite(t.start)?t.start:540,o=e?e.end:Number.isFinite(t.end)?t.end:r+60;return{title:e?.title||"",note:e?.note||"",date:n,endDate:e?.endDate||t.endDate||n,start:Y(r),end:Y(Math.min(o,1439))}}function Vt({t:e,spaceOptions:t=[],activeSpaceId:n}){let r=Q(),o=r.dialog,i=o?.eventId?r.events.find(I=>I.id===o.eventId):null,u=!!(o?.eventId&&!i),l=qa(i,o?.prefill),[m,b]=s.default.useState(l.title),[d,c]=s.default.useState(l.note),[x,N]=s.default.useState(l.date),[S,k]=s.default.useState(l.endDate),[M,z]=s.default.useState(l.start),[w,E]=s.default.useState(l.end),[h,A]=s.default.useState(!1),[f,p]=s.default.useState(n||t[0]?.id||""),[D,B]=s.default.useState(""),[j,U]=s.default.useState(!1),[R,G]=s.default.useState(!1);if(u)return s.default.createElement(_,{title:e("Event"),onClose:L,width:420},s.default.createElement("p",{className:"tb-hint"},e("Event not found.")));let te=i?.taskId?r.tasks.find(I=>I.id===i.taskId):null,V=(t.find(I=>I.id===f)||t[0]||null)?.label||e("Default space"),pe=s.default.createElement("label",{className:"tb-field tb-event-space"},s.default.createElement("span",null,e("Space")),s.default.createElement("select",{value:f,disabled:j,onChange:I=>p(I.target.value)},t.map(I=>s.default.createElement("option",{key:I.id,value:I.id},I.label)))),qe=async I=>{if(I.preventDefault(),j)return;if(!m.trim()){B(e("Event title is required."));return}let be=Je(M),ge=Je(w);if(!x||!S||be===null||ge===null){B(e("End must be after start."));return}if(S<x||S===x&&ge<=be){B(e("End must be after start."));return}if(h&&!i&&!f){B(e("Choose a space for the task."));return}B(""),U(!0);let oe={title:m,note:d,date:x,endDate:S,start:be,end:ge},Ee=i?await T.updateEvent(i.id,oe):await T.addEvent(h?{...oe,createTask:!0,spaceId:f}:oe);U(!1),Ee&&(L(),Ee.task?C(e("Task created from event")):C(e(i?"Event updated":"Event created")))},ue=async()=>{if(j)return;U(!0);let I=await T.removeEvent(i.id);U(!1),I&&(L(),C(e("Event deleted")))},me=async()=>{if(j)return;if(!f){B(e("Choose a space for the task."));return}B(""),U(!0);let I=await T.eventToTask(i.id,f);U(!1),I&&C(e("Task created from event"))},Be=()=>{te&&(L(),ie(te.id))},He=R?s.default.createElement(s.default.Fragment,null,s.default.createElement("span",{className:"tb-hint"},e("Delete this event?")),s.default.createElement("span",{className:"tb-spacer"}),s.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>G(!1)},e("Cancel")),s.default.createElement("button",{type:"button",className:"tb-btn is-danger is-armed",disabled:j,onClick:ue},e("Delete"))):s.default.createElement(s.default.Fragment,null,s.default.createElement("button",{type:"button",className:"tb-btn",onClick:L},e("Cancel")),s.default.createElement("span",{className:"tb-spacer"}),i?s.default.createElement("button",{type:"button",className:"tb-btn is-danger",onClick:()=>G(!0)},s.default.createElement(xe,{size:13}),e("Delete event")):null,s.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:j||!m.trim()},e(i?"Save":"Create event")));return s.default.createElement(_,{title:e(i?"Edit event":"New event"),onClose:L,width:540},s.default.createElement("form",{className:"tb-form",onSubmit:qe},s.default.createElement("label",{className:"tb-field"},s.default.createElement("span",null,e("Event title")),s.default.createElement("input",{value:m,required:!0,maxLength:200,autoFocus:!0,placeholder:e("What is this about?"),onChange:I=>b(I.target.value)})),s.default.createElement("div",{className:"tb-field-row"},s.default.createElement("label",{className:"tb-field"},s.default.createElement("span",null,e("Date")),s.default.createElement("input",{type:"date",value:x,required:!0,onChange:I=>N(I.target.value)})),s.default.createElement("label",{className:"tb-field"},s.default.createElement("span",null,e("End date")),s.default.createElement("input",{type:"date",value:S,required:!0,onChange:I=>k(I.target.value)}))),s.default.createElement("div",{className:"tb-field-row"},s.default.createElement("label",{className:"tb-field"},s.default.createElement("span",null,e("Start time")),s.default.createElement("input",{type:"time",value:M,required:!0,step:1800,onChange:I=>z(I.target.value)})),s.default.createElement("label",{className:"tb-field"},s.default.createElement("span",null,e("End time")),s.default.createElement("input",{type:"time",value:w,required:!0,step:1800,onChange:I=>E(I.target.value)}))),s.default.createElement("label",{className:"tb-field tb-note-field"},s.default.createElement("span",null,e("Notes")),s.default.createElement("textarea",{rows:4,maxLength:2e4,value:d,placeholder:e("Any details for this event."),onChange:I=>c(I.target.value)})),i?te?s.default.createElement("div",{className:"tb-event-link"},s.default.createElement("span",{className:"tb-event-link-label"},e("Linked task")),s.default.createElement("b",{className:"tb-event-link-title"},te.title),s.default.createElement("button",{type:"button",className:"tb-btn",onClick:Be},e("Open task"))):s.default.createElement(s.default.Fragment,null,s.default.createElement("div",{className:"tb-event-task"},pe,s.default.createElement("button",{type:"button",className:"tb-btn",disabled:j,onClick:me},s.default.createElement(ne,{size:13}),e("Create task"))),s.default.createElement("p",{className:"tb-hint"},e("The task is added to the todo column of {space}.",{space:V}))):s.default.createElement(s.default.Fragment,null,s.default.createElement("label",{className:"tb-check"},s.default.createElement("input",{type:"checkbox",checked:h,onChange:I=>A(I.target.checked)}),s.default.createElement("span",null,e("Create a task as well"))),h?s.default.createElement("div",{className:"tb-event-task"},pe,s.default.createElement("p",{className:"tb-hint"},e("The task is added to the todo column of {space}.",{space:V}))):null),D?s.default.createElement("p",{className:"tb-error"},D):null,s.default.createElement("div",{className:"tb-dialog-foot"},He)))}function Xt({t:e,eventId:t,spaceOptions:n=[],activeSpaceId:r}){let o=Q(),i=t?o.events.find(z=>z.id===t):null,[u,l]=s.default.useState(r||n[0]?.id||""),[m,b]=s.default.useState(!1),[d,c]=s.default.useState("");if(!i)return s.default.createElement(_,{title:e("Create task"),onClose:L,width:420},s.default.createElement("p",{className:"tb-hint"},e("Event not found.")));let N=(n.find(z=>z.id===u)||n[0]||null)?.label||e("Default space"),S=i.endDate||i.date,k=`${i.date} ${Y(i.start)} \u2013 ${S===i.date?"":`${S} `}${Y(i.end)}`,M=async z=>{if(z.preventDefault(),m)return;if(!u){c(e("Choose a space for the task."));return}c(""),b(!0);let w=await T.eventToTask(i.id,u);b(!1),w&&(L(),C(e("Task created from event")))};return s.default.createElement(_,{title:e("Create task"),onClose:L,width:440},s.default.createElement("form",{className:"tb-form",onSubmit:M},s.default.createElement("div",{className:"tb-event-task-summary"},s.default.createElement("b",{className:"tb-event-task-name"},i.title),s.default.createElement("span",{className:"tb-hint"},k)),s.default.createElement("label",{className:"tb-field tb-event-space"},s.default.createElement("span",null,e("Space")),s.default.createElement("select",{value:u,disabled:m,onChange:z=>l(z.target.value)},n.map(z=>s.default.createElement("option",{key:z.id,value:z.id},z.label)))),s.default.createElement("p",{className:"tb-hint"},e("The task is added to the todo column of {space}.",{space:N})),d?s.default.createElement("p",{className:"tb-error"},d):null,s.default.createElement("div",{className:"tb-dialog-foot"},s.default.createElement("button",{type:"button",className:"tb-btn",onClick:L},e("Cancel")),s.default.createElement("span",{className:"tb-spacer"}),s.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:m||!u},e("Create task")))))}var Jt=`/* \u4EFB\u52A1\u770B\u677F\u6837\u5F0F\uFF1A\u989C\u8272\u8D70 DSH \u8BED\u4E49 token\uFF0C\u5217\u4E0E\u5361\u7247\u7528\u4F4E\u9971\u548C\u5F69\u8272\u70B9\u7F00\u3002 */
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

/* \u9875\u5934\uFF1A\u7B2C\u4E00\u884C\u6807\u9898+\u6708\u4EFD\u4E0E\u7A7A\u95F4/\u6392\u961F\uFF0C\u7B2C\u4E8C\u884C\u65E5\u671F\uFF0C\u7B2C\u4E09\u884C\u7B5B\u9009/\u641C\u7D22\u4E0E\u65B0\u5EFA/Codex */
.tb-head {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding: 22px 26px 15px;
}
.tb-head-main { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; flex-wrap: wrap; }
.tb-head-id { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.tb-head-title { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; min-width: 0; }
.tb-kicker {
  min-width: 0;
  font-size: 11px;
  line-height: 16px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--tb-ink2);
  white-space: nowrap;
}
.tb-head h1 { font-size: 25px; line-height: 32px; font-weight: 650; letter-spacing: -.015em; }
.tb-head-date { display: flex; flex-wrap: wrap; gap: 7px; font-size: 12.5px; line-height: 18px; color: var(--tb-ink2); }
.tb-sep { opacity: .48; }
.tb-head-top-actions { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }
.tb-head-bottom { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.tb-head-overview { display: flex; align-items: center; gap: 9px; flex: 1 1 auto; flex-wrap: wrap; min-width: 0; }
.tb-head-bottom-actions { display: flex; align-items: center; gap: 9px; flex: none; }

.tb-search {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 11px;
  min-width: 180px;
  max-width: 400px;
  flex: 1 1 240px;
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
/* \u65B0\u5EFA\u8868\u5355\u91CC\u7684\u8BF4\u660E\u4FDD\u6301\u7D27\u51D1\uFF0C\u4E0D\u7528\u8BE6\u60C5\u90A3\u6837\u7684\u9AD8\u7F16\u8F91\u533A */
.tb-form .tb-note-field textarea { min-height: 76px; }
/* \u8BF4\u660E\u63D2\u56FE\uFF1A\u5DE5\u5177\u6761\u5728\u6587\u672C\u57DF\u4E0A\u65B9\uFF0C\u62D6\u653E\u65F6\u9AD8\u4EAE\u6574\u5757\u7F16\u8F91\u533A */
.tb-note-editor { display: flex; flex-direction: column; gap: 7px; border-radius: 10px; }
.tb-note-editor.is-dragging { outline: 2px dashed color-mix(in srgb, var(--tb-brand) 55%, transparent); outline-offset: 4px; }
.tb-note-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tb-note-tools .tb-btn { height: 28px; padding: 0 9px; font-size: 11.5px; }
.tb-note-tools .tb-hint { flex: 1; min-width: 0; }
.tb-note-thumbs { display: flex; gap: 6px; flex-wrap: wrap; }
.tb-note-thumbs a {
  display: block;
  width: 68px;
  height: 50px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 66%, transparent);
}
.tb-note-thumbs img { display: block; width: 100%; height: 100%; object-fit: cover; }
.tb-note-figure { display: block; width: fit-content; max-width: 100%; margin: 8px 0; }
.tb-note-figure img {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  border: 1px solid var(--tb-line);
}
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

.tb-root.is-narrow .tb-head { padding: 18px 18px 12px; }
.tb-root.is-narrow .tb-head-main { flex-direction: column; align-items: flex-start; }
.tb-root.is-narrow .tb-head-top-actions { width: 100%; }
.tb-root.is-narrow .tb-head-bottom { flex-direction: column; align-items: stretch; }
.tb-root.is-narrow .tb-head-overview { width: 100%; }
.tb-root.is-narrow .tb-search { flex: 1; min-width: 140px; max-width: none; }
.tb-root.is-narrow .tb-head-bottom-actions { justify-content: flex-start; }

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

/* \u89C6\u56FE\u5207\u6362\uFF1A\u4EFB\u52A1\u770B\u677F / \u65E5\u5386 */
.tb-head-title { align-items: center; }
.tb-viewtabs {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 14px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-ink) 4%, transparent);
}
.tb-viewtabs button {
  height: 32px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--tb-ink2);
  transition: background .16s ease, color .16s ease, box-shadow .16s ease;
}
.tb-viewtabs button:hover { color: var(--tb-ink); }
.tb-viewtabs button.is-on {
  background: var(--tb-surface);
  color: var(--tb-ink);
  box-shadow: 0 1px 2px color-mix(in srgb, #191539 12%, transparent), 0 0 0 1px color-mix(in srgb, var(--tb-line) 90%, transparent);
}
.tb-weeknav {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 12px;
  border: 1px solid var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 66%, transparent);
}
.tb-weeknav button {
  height: 30px;
  min-width: 32px;
  padding: 0 10px;
  border-radius: 8px;
  font-size: 12px;
  color: var(--tb-ink2);
}
.tb-weeknav button:hover { background: color-mix(in srgb, var(--tb-ink) 7%, transparent); color: var(--tb-ink); }
.tb-weeknav-step { display: grid; place-items: center; padding: 0 8px; }
.tb-weekmeta b { font-weight: 600; color: var(--tb-ink); }

/* \u65E5\u5386\uFF1A\u6309\u8BBE\u8BA1\u7A3F\u4F7F\u7528\u56FA\u5B9A\u7684\u6D45\u8272\u5361\u9762\uFF1B\u6697\u8272\u4E3B\u9898\u53E6\u7ED9\u4E00\u5957 token */
.tb-cal-wrap {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: flex;
  padding: 0 26px 24px;
  overflow-x: auto;
  overflow-y: hidden;
}
.tb-cal {
  --tb-cal-ink: #2c3350;
  --tb-cal-ink2: #737a92;
  --tb-cal-faint: #9a9eb1;
  --tb-cal-line: #e9eaf0;
  --tb-cal-line-soft: #f4f5fa;
  --tb-cal-card: rgba(247, 249, 255, .96);
  --tb-cal-card2: rgba(242, 245, 253, .94);
  --tb-cal-head-bg: rgba(238, 242, 252, .98);
  --tb-cal-today-head: #e4eafc;
  --tb-cal-today-lane: #f2f4fd;
  --tb-cal-pill-bg: #2c3350;
  --tb-cal-pill-ink: #ffffff;
  --tb-cal-event-blue: #dfe6fc;
  --tb-cal-event-blue-bar: #8ca4eb;
  --tb-cal-event-green: #d9ebed;
  --tb-cal-event-green-bar: #8ebeaf;
  --tb-cal-action-bg: rgba(255, 255, 255, .68);
  --tb-cal-action-ink: #4a5a90;
  --tb-cal-action-ink-task: #3f8a70;
  --tb-cal-chip-bg: rgba(255, 255, 255, .55);
  --tb-cal-chip-ink: #3f8f72;
  --tb-cal-scroll: rgba(44, 51, 80, .16);
  --tb-cal-shadow: rgba(30, 26, 80, .28);
  flex: 1;
  min-width: 760px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 0;
  border-radius: 22px;
  background: linear-gradient(180deg, var(--tb-cal-card), var(--tb-cal-card2));
  box-shadow: 0 30px 80px -58px var(--tb-cal-shadow);
  color: var(--tb-cal-ink);
}
body[data-ds-dark-theme] .tb-cal {
  --tb-cal-ink: #e8eaf2;
  --tb-cal-ink2: #a6abb8;
  --tb-cal-faint: #8b90a0;
  --tb-cal-line: #303543;
  --tb-cal-line-soft: rgb(232 234 242 / 3%);
  --tb-cal-card: rgba(28, 31, 41, .96);
  --tb-cal-card2: rgba(23, 26, 34, .94);
  --tb-cal-head-bg: rgba(35, 40, 54, .98);
  --tb-cal-today-head: #2a3249;
  --tb-cal-today-lane: #1f2432;
  --tb-cal-pill-bg: #e8eaf2;
  --tb-cal-pill-ink: #1c1f29;
  --tb-cal-event-blue: #2a3350;
  --tb-cal-event-blue-bar: #7f97e8;
  --tb-cal-event-green: #1f3a33;
  --tb-cal-event-green-bar: #6fc9a3;
  --tb-cal-action-bg: rgba(255, 255, 255, .10);
  --tb-cal-action-ink: #cbd2ff;
  --tb-cal-action-ink-task: #7fd7b6;
  --tb-cal-chip-bg: rgba(255, 255, 255, .10);
  --tb-cal-chip-ink: #8fe0bf;
  --tb-cal-scroll: rgba(255, 255, 255, .18);
  --tb-cal-shadow: rgba(0, 0, 0, .6);
}
.tb-cal-head {
  position: sticky;
  top: 0;
  z-index: 4;
  flex: none;
  display: grid;
  grid-template-columns: 56px repeat(7, minmax(0, 1fr));
  height: 68px;
  background: var(--tb-cal-head-bg);
  box-shadow: 0 12px 26px -24px rgba(30, 38, 70, .38);
}
.tb-cal-dayhead {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  padding: 0 6px;
  text-align: center;
}
.tb-cal-wd {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 10.5px;
  letter-spacing: .08em;
  color: var(--tb-cal-ink2);
}
.tb-cal-dn { font-size: 16px; line-height: 23px; font-weight: 650; color: var(--tb-cal-ink); letter-spacing: -.01em; }
.tb-cal-dayhead.is-today { background: var(--tb-cal-today-head); }
.tb-cal-dayhead.is-today .tb-cal-wd { color: #5069d8; }
.tb-cal-dayhead.is-today .tb-cal-dn {
  padding: 0 9px;
  border-radius: 9px;
  background: var(--tb-cal-pill-bg);
  color: var(--tb-cal-pill-ink);
}
.tb-cal-body { position: relative; flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; }
.tb-cal-body::-webkit-scrollbar { width: 8px; }
.tb-cal-body::-webkit-scrollbar-track { background: transparent; }
.tb-cal-body::-webkit-scrollbar-thumb { background: var(--tb-cal-scroll); border-radius: 99px; }
.tb-cal-grid {
  position: relative;
  display: grid;
  grid-template-columns: 56px repeat(7, minmax(0, 1fr));
}
.tb-cal-gutter { position: relative; }
.tb-cal-hour {
  position: absolute;
  right: 10px;
  transform: translateY(0);
  font-size: 10px;
  line-height: 12px;
  color: var(--tb-cal-faint);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.tb-cal-hour.is-last { transform: translateY(-100%); }
.tb-cal-lane {
  position: relative;
  min-width: 0;
  background-image:
    repeating-linear-gradient(to bottom, transparent 0 calc(var(--tb-cal-hour) - 1px), var(--tb-cal-line) calc(var(--tb-cal-hour) - 1px) var(--tb-cal-hour)),
    repeating-linear-gradient(to bottom, transparent 0 calc(var(--tb-cal-half) - 1px), var(--tb-cal-line-soft) calc(var(--tb-cal-half) - 1px) var(--tb-cal-half));
}
.tb-cal-lane.is-today { background-color: var(--tb-cal-today-lane); }
.tb-cal-now {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 3;
  border-top: 1.5px solid #ef5a68;
  pointer-events: none;
}
.tb-cal-now::before {
  content: '';
  position: absolute;
  left: -3px;
  top: -4px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ef5a68;
  box-shadow: 0 0 0 3px rgba(239, 90, 104, .14);
}
.tb-cal-event {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
  padding: 5px 8px 5px 10px;
  border-radius: 10px;
  background: var(--tb-cal-event-blue);
  color: var(--tb-cal-ink);
  cursor: pointer;
  text-align: left;
}
.tb-cal-event::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--tb-cal-event-blue-bar);
}
.tb-cal-event.is-task { background: var(--tb-cal-event-green); }
.tb-cal-event.is-task::before { background: var(--tb-cal-event-green-bar); }
.tb-cal-event.is-multiday .tb-cal-event-act { top: 4px; bottom: auto; }
.tb-cal-event.is-fullday { justify-content: center; }
.tb-cal-event.is-fullday .tb-cal-event-act { top: 50%; transform: translateY(-50%); }
.tb-cal-event.is-continued-before:not(.is-continued-after):not(.is-fullday) { justify-content: flex-end; }
.tb-cal-event.is-continued-before:not(.is-continued-after):not(.is-fullday) .tb-cal-event-act { top: auto; bottom: 4px; }
.tb-cal-event.is-continued-before { border-top-left-radius: 0; border-bottom-left-radius: 0; }
.tb-cal-event.is-continued-after { border-top-right-radius: 0; border-bottom-right-radius: 0; }
.tb-cal-event:focus-visible { outline: 2px solid var(--tb-cal-event-blue-bar); outline-offset: 2px; }
.tb-cal-event-main { min-width: 0; }
.tb-cal-event-title {
  padding-right: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  line-height: 14px;
  font-weight: 600;
}
.tb-cal-event-time {
  padding-right: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 9.5px;
  line-height: 12px;
  color: var(--tb-cal-ink2);
  font-variant-numeric: tabular-nums;
}
.tb-cal-event-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-top: 3px;
  padding: 0 5px;
  border-radius: 6px;
  background: var(--tb-cal-chip-bg);
  color: var(--tb-cal-chip-ink);
  font-size: 9px;
  line-height: 14px;
}
.tb-cal-event-act {
  position: absolute;
  right: 4px;
  bottom: 4px;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 6px;
  background: var(--tb-cal-action-bg);
  color: var(--tb-cal-action-ink);
  line-height: 0;
  box-shadow: 0 1px 2px rgba(30, 40, 90, .08);
}
.tb-cal-event-act.is-text {
  display: inline-flex;
  width: auto;
  min-width: 34px;
  padding: 0 5px;
  gap: 2px;
  font-size: 9px;
  line-height: 18px;
}
.tb-cal-event-act:hover { filter: brightness(1.04); }
.tb-cal-event-act.is-task { color: var(--tb-cal-action-ink-task); }
.tb-cal-event.is-compact { padding: 3px 6px 3px 8px; }
.tb-cal-event.is-compact .tb-cal-event-title { padding-right: 20px; font-size: 10px; line-height: 12px; }
.tb-cal-event.is-compact .tb-cal-event-time { display: none; }
.tb-cal-event.is-compact .tb-cal-event-act { right: 3px; bottom: 3px; width: 16px; height: 16px; }
.tb-cal-event.is-compact .tb-cal-event-act.is-text { width: 16px; min-width: 0; padding: 0; }
.tb-cal-event.is-compact .tb-cal-event-act-label { display: none; }

/* \u65E5\u7A0B\u5F39\u7A97 */
.tb-check { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--tb-ink); }
.tb-check input { width: 16px; height: 16px; accent-color: var(--tb-brand); }
.tb-event-link {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 9px 11px;
  border-radius: 10px;
  border: 1px dashed var(--tb-line);
  background: color-mix(in srgb, var(--tb-surface) 42%, transparent);
  font-size: 12px;
}
.tb-event-link-label { flex: none; color: var(--tb-ink2); }
.tb-event-link-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.tb-event-link .tb-btn { flex: none; height: 28px; padding: 0 9px; font-size: 11.5px; }
.tb-event-task { display: flex; flex-direction: column; gap: 8px; }
.tb-event-task .tb-field { max-width: 300px; }
.tb-event-task-summary {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 9px 11px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--tb-surface) 42%, transparent);
  border: 1px dashed var(--tb-line);
}
.tb-event-task-name { font-size: 13px; line-height: 18px; font-weight: 600; overflow-wrap: anywhere; }

/* \u7A84\u5C4F\uFF1A\u65E5\u5386\u5185\u90E8\u6A2A\u5411\u6EDA\u52A8\uFF0C\u65F6\u95F4\u69FD\u4ECD\u5728\u6700\u5DE6 */
.tb-root.is-narrow .tb-cal-wrap { padding: 0 14px 16px; }
.tb-root.is-narrow .tb-weeknav { justify-content: flex-start; }

/* Calendar toolbar and dialogs */
.tb-cal-header {
  container: tb-cal-header / inline-size;
  gap: 8px;
}
.tb-root.is-narrow .tb-cal-header .tb-head-main { flex-direction: row; align-items: center; gap: 8px; }
.tb-root.is-narrow .tb-cal-header .tb-head-top-actions { width: auto; }
.tb-cal-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: thin;
  margin: -4px;
  padding: 4px;
}
.tb-cal-toolbar .tb-weekmeta {
  position: relative;
  flex: none;
  align-items: center;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.tb-cal-week-count { display: inline-flex; gap: 7px; }
.tb-cal-head-actions { flex: none; gap: 6px; }
.tb-cal-head-actions .tb-cal-create { height: 34px; white-space: nowrap; }
@container tb-cal-header (max-width: 680px) {
  .tb-cal-toolbar .tb-cal-week-count { position: absolute; clip-path: inset(50%); }
}
@container tb-cal-header (max-width: 540px) {
  .tb-cal-toolbar { gap: 8px; }
  .tb-cal-toolbar .tb-cal-tool-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .tb-cal-head-actions > button { position: relative; justify-content: center; }
  .tb-cal-head-actions .tb-cal-create { min-width: 34px; padding-inline: 8px; }
}
`;var y=X(require("react"),1);var Ha=[{id:"read-only",key:"Read only"},{id:"workspace-write",key:"Workspace write (recommended)"},{id:"agent-full-access",key:"Full access"}];function Zt(e,t){switch(e?.state){case"ready":return t("Codex available");case"no-codex":return t("Codex missing");case"no-login":return t("Codex not logged in");case"no-adapter":return t("ACP adapter missing");case"error":return t("Codex runtime error");default:return t("Not checked yet")}}function ea({t:e}){let n=Q().agent,r=n?.status,o=n?.config||{},[i,u]=y.default.useState(()=>({codexPath:o.codexPath||"",adapterCommand:o.adapterCommand||"",model:o.model||"",permissionMode:o.permissionMode||"workspace-write",autoApprove:o.autoApprove!==!1})),[l,m]=y.default.useState(!!o.adapterCommand),[b,d]=y.default.useState(""),[c,x]=y.default.useState(null),N=f=>u(p=>({...p,...f})),S=(f,p)=>{if(!f){x({text:p||e("No response from the host"),error:!0});return}let D=f.state==="ready";x({text:p||f.message||Zt(f,e),error:!D})},k=async()=>{if(b)return;d("detect");let f=await T.detectAgent();d(""),S(f?.agent?.status,f?.agent?.status?.message)},M=async()=>{if(b)return;d("test");let f=await T.testAgent();d(""),f&&(f.ok?x({text:f.models?.length?`${e("Connection OK")} \xB7 ${e("Models")}: ${f.models.join(", ")}`:e("Connection OK"),error:!1}):x({text:f.error||e("Connection failed"),error:!0}))},z=async f=>{if(f.preventDefault(),b)return;d("save");let p=await T.saveAgent(i);if(d(""),!!p){if(!p.ok){x({text:p.error||e("Could not save"),error:!0});return}S(p.agent?.status,e("Codex config saved")),C(e("Codex config saved"))}};y.default.useEffect(()=>{let f=r?.checkedAt||0;(!f||Date.now()-f>5*6e4)&&k()},[]);let w=r?.state||"unknown",E=r?.adapter?.command?.length?r.adapter.command.join(" "):"",h=Array.isArray(r?.models)?r.models:[],A=r?.codex;return y.default.createElement("form",{className:"tb-form tb-agent-form",onSubmit:z},y.default.createElement("div",{className:`tb-agent-status is-${w}`},y.default.createElement("span",{className:"tb-agentdot"}),y.default.createElement("div",{className:"tb-agent-status-text"},y.default.createElement("b",null,Zt(r,e)),y.default.createElement("span",null,r?.message||e("Not checked yet"))),b==="detect"?y.default.createElement("span",{className:"tb-agent-busy"},e("Checking\u2026")):null),y.default.createElement("dl",{className:"tb-agent-facts"},y.default.createElement("dt",null,e("Installed at")),y.default.createElement("dd",null,A?.path?y.default.createElement("code",null,A.path):"\u2014"),y.default.createElement("dt",null,e("Version")),y.default.createElement("dd",null,A?.version||"\u2014"),y.default.createElement("dt",null,e("Login")),y.default.createElement("dd",null,A?.login||"\u2014"),y.default.createElement("dt",null,e("ACP adapter")),y.default.createElement("dd",null,E?y.default.createElement("code",null,E):"\u2014")),y.default.createElement("label",{className:"tb-field"},y.default.createElement("span",null,e("Codex CLI path")),y.default.createElement("input",{value:i.codexPath,placeholder:e("Auto-detect"),onChange:f=>N({codexPath:f.target.value})}),y.default.createElement("p",{className:"tb-hint"},e("Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH."))),y.default.createElement("label",{className:"tb-field"},y.default.createElement("span",null,e("Default model")),y.default.createElement("input",{value:i.model,list:"tb-codex-models",placeholder:e("Codex default"),onChange:f=>N({model:f.target.value})}),y.default.createElement("datalist",{id:"tb-codex-models"},h.map(f=>y.default.createElement("option",{key:f,value:f}))),y.default.createElement("p",{className:"tb-hint"},e("Leave empty to use the Codex default model."))),y.default.createElement("label",{className:"tb-field"},y.default.createElement("span",null,e("Run permission")),y.default.createElement("select",{value:i.permissionMode,onChange:f=>N({permissionMode:f.target.value})},Ha.map(f=>y.default.createElement("option",{key:f.id,value:f.id},e(f.key)))),y.default.createElement("p",{className:"tb-hint"},i.permissionMode==="agent-full-access"?e("Full access lets Codex run without the workspace sandbox. Use it only for cards you trust."):e("Codex sandbox keeps runs inside the card workspace."))),y.default.createElement("label",{className:"tb-agent-check"},y.default.createElement("input",{type:"checkbox",checked:i.autoApprove!==!1,onChange:f=>N({autoApprove:f.target.checked})}),y.default.createElement("span",null,y.default.createElement("b",null,e("Auto-approve tool calls")),y.default.createElement("small",null,e("Unattended cards need this. The Codex sandbox still applies.")))),y.default.createElement("button",{type:"button",className:"tb-agent-advanced",onClick:()=>m(f=>!f)},l?"\u2212":"+"," ",e("Advanced")),l?y.default.createElement("label",{className:"tb-field"},y.default.createElement("span",null,e("ACP adapter command")),y.default.createElement("input",{value:i.adapterCommand,placeholder:"npx -y @agentclientprotocol/codex-acp",onChange:f=>N({adapterCommand:f.target.value})}),y.default.createElement("p",{className:"tb-hint"},e("Leave empty to use npx or a codex-acp already on PATH."))):null,c?y.default.createElement("p",{className:c.error?"tb-agent-message is-error":"tb-agent-message is-ok"},c.error?null:y.default.createElement(de,{size:14}),c.text):null,y.default.createElement("div",{className:"tb-dialog-foot"},y.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!b,onClick:k},y.default.createElement(Le,{size:14}),e("Recheck")),y.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!b,onClick:M},e(b==="test"?"Testing\u2026":"Test connection")),y.default.createElement("span",{className:"tb-spacer"}),y.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:!!b},e(b==="save"?"Saving\u2026":"Save"))))}var ja=/!\[([^\]]*)\]\((\/task-board\/image\/img_[A-Za-z0-9]+\.(?:png|jpe?g|gif|webp))\)/g;function $e(e){let t=typeof e=="string"?e:"";if(!t)return[];let n=[],r=0;for(let o of t.matchAll(ja))o.index>r&&n.push({type:"text",text:t.slice(r,o.index)}),n.push({type:"image",src:o[2],alt:o[1].trim()}),r=o.index+o[0].length;return r<t.length&&n.push({type:"text",text:t.slice(r)}),n}function ta(e){return $e(e).filter(t=>t.type==="image")}function Fe(e,t="\u56FE\u7247"){return $e(e).map(n=>n.type==="image"?n.alt||t:n.text).join("")}function aa(e,t,n,r){let o=typeof e=="string"?e:"",i=Math.max(0,Math.min(Number(n)||0,o.length)),u=Math.max(i,Math.min(Number(r)||i,o.length)),l=o.slice(0,i),m=o.slice(u),b=l&&!l.endsWith(`
`)?`
`:"",d=m&&!m.startsWith(`
`)?`
`:"";return{value:`${l}${b}${t}${d}${m}`,caret:`${l}${b}${t}`.length}}function na(e){return String(e||"").replace(/\.[^.]+$/,"").replace(/[\[\]()<>!]/g," ").replace(/\s+/g," ").trim().slice(0,60)}var O=X(require("react"),1);var Qa="image/png,image/jpeg,image/gif,image/webp",ra=e=>!!e&&(e.type===""||/^image\//i.test(e.type));function at(e){if(!e)return[];let t=Array.from(e.files||[]);return t.length?t:Array.from(e.items||[]).filter(n=>n.kind==="file").map(n=>n.getAsFile()).filter(Boolean)}function oa(e){return e?Array.from(e.types||[]).includes("Files")?!0:at(e).length>0:!1}function sa({text:e,t,className:n=""}){let r=O.default.useMemo(()=>$e(e),[e]);return r.length?O.default.createElement("div",{className:`tb-prose ${n}`.trim()},r.map((o,i)=>o.type==="image"?O.default.createElement("a",{key:i,className:"tb-note-figure",href:o.src,target:"_blank",rel:"noreferrer",title:o.alt||t("Image")},O.default.createElement("img",{src:o.src,alt:o.alt||"",loading:"lazy",decoding:"async"})):O.default.createElement("span",{key:i},o.text))):null}function nt({value:e,onChange:t,t:n,rows:r=6,maxLength:o=2e4,autoFocus:i=!1,placeholder:u,ariaLabel:l}){let m=O.default.useRef(null),b=O.default.useRef(null),d=O.default.useRef(e);d.current=e;let[c,x]=O.default.useState(0),[N,S]=O.default.useState(!1),k=h=>{if(!h.length)return!1;let A=m.current,f=A?.selectionStart??d.current.length,p=A?.selectionEnd??f,D=aa(d.current,h.join(`
`),f,p);return D.value.length>o?(C(n("The description is too long to add an image."),{error:!0}),!1):(t(D.value),d.current=D.value,requestAnimationFrame(()=>{A?.focus(),A?.setSelectionRange(D.caret,D.caret)}),!0)},M=async h=>{let A=Array.from(h||[]);if(!A.length)return;let f=A.filter(ra);if(!f.length){C(n("Images must be PNG, JPEG, GIF or WebP."),{error:!0});return}x(p=>p+1);try{let p=[];for(let D of f){if(D.size>vt){C(n("Images must be 8 MB or smaller."),{error:!0});continue}let B=await yt(D);p.push(`![${na(D.name)||n("Image")}](${B.url})`)}k(p)&&C(n("Image inserted"))}catch(p){C(p?.message||n("Image upload failed"),{error:!0})}finally{x(p=>Math.max(0,p-1))}},z=h=>{let A=at(h.clipboardData).filter(ra);A.length&&(h.preventDefault(),M(A))},w=h=>{oa(h.dataTransfer)&&(h.preventDefault(),S(!1),M(at(h.dataTransfer)))},E=ta(e);return O.default.createElement("div",{className:`tb-note-editor${N?" is-dragging":""}`,onDragOver:h=>{oa(h.dataTransfer)&&(h.preventDefault(),h.dataTransfer.dropEffect="copy",S(!0))},onDragLeave:h=>{h.currentTarget.contains(h.relatedTarget)||S(!1)},onDrop:w},O.default.createElement("div",{className:"tb-note-tools"},O.default.createElement("button",{type:"button",className:"tb-btn",disabled:c>0,onClick:()=>b.current?.click()},O.default.createElement(Ht,{size:13}),c>0?n("Uploading image\u2026"):n("Insert image")),O.default.createElement("span",{className:"tb-hint"},n("Paste or drop an image here.")),O.default.createElement("input",{ref:b,type:"file",accept:Qa,multiple:!0,style:{display:"none"},onChange:h=>{let A=Array.from(h.target.files||[]);h.target.value="",M(A)}})),O.default.createElement("textarea",{ref:m,rows:r,value:e,maxLength:o,autoFocus:i,"aria-label":l||n("Description"),placeholder:u,onChange:h=>t(h.target.value),onPaste:z}),E.length?O.default.createElement("div",{className:"tb-note-thumbs"},E.map((h,A)=>O.default.createElement("a",{key:A,href:h.src,target:"_blank",rel:"noreferrer",title:h.alt||n("Image")},O.default.createElement("img",{src:h.src,alt:h.alt||"",loading:"lazy"})))):null)}var ee={todo:{key:"Todo",accent:"#8ea6f4"},doing:{key:"In progress",accent:"#f0b07c"},review:{key:"In review",accent:"#ef93b7"},done:{key:"Done",accent:"#74cbaa"}},_a=[{id:"all",key:"All"},{id:"active",key:"Active"},{id:"review",key:"To review"}],Ua=[{id:"today",key:"Today"},{id:"7d",key:"Last 7 days"},{id:"30d",key:"Last 30 days"},{id:"all",key:"All"}],ia=["MO","TU","WE","TH","FR","SA","SU"],ca={MO:"Mon",TU:"Tue",WE:"Wed",TH:"Thu",FR:"Fri",SA:"Sat",SU:"Sun"},Ka=[{id:"hourly",key:"Hourly"},{id:"daily",key:"Daily"},{id:"weekly",key:"Weekly"}],Ga=["00","05","10","15","20","25","30","35","40","45","50","55"];function Ya(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{return""}}function da(){let e=new Date().getDay();return["SU","MO","TU","WE","TH","FR","SA"][e]||"MO"}function Va(e){let t=Number(String(e||"09:00").slice(3,5))||0;return String(Math.round(t/5)*5%60).padStart(2,"0")}function rt(e,t){if(!e)return"";let n=e.time||"09:00";if(e.frequency==="hourly")return t("Every hour at :{minute}",{minute:n.slice(3,5)});if(e.frequency==="weekly"){let r=e.weekdays?.length?e.weekdays:["MO"];return t("Weekly on {days} at {time}",{days:r.map(o=>t(ca[o])).join(" "),time:n})}return e.frequency==="daily"?t("Daily at {time}",{time:n}):e.rrule?t("Custom schedule"):t("Scheduled")}function pa(e){return{frequency:e.frequency,time:e.time,weekdays:e.frequency==="weekly"?e.weekdays:[],timeZone:Ya()}}function ot(){return{frequency:"daily",time:"09:00",weekdays:[da()]}}function st(e){let t=String(e||"").replace(/[\\/]+$/,""),n=t.split(/[\\/]/);return n[n.length-1]||t}function ua(e){return e?e.title||st(e.path):""}function Xa(e){return e?e.workspaceTitle||st(e.workspacePath):""}function We(e,t){return!e||e.id===ae?t("Default space"):e.name||t("Default space")}function Ja({t:e,spaces:t,activeSpaceId:n,counts:r}){let[o,i]=a.default.useState(!1),u=a.default.useRef(null);a.default.useEffect(()=>{if(!o)return;let c=N=>{u.current?.contains(N.target)||i(!1)},x=N=>{N.key==="Escape"&&i(!1)};return document.addEventListener("pointerdown",c),document.addEventListener("keydown",x),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("keydown",x)}},[o]);let l=t.length?t:[{id:ae,name:"",order:0}],m=l.find(c=>c.id===n)||l[0],b=c=>Number(r?.[c.id])||0,d=c=>{i(!1),c.id!==m.id&&Et(c.id)};return a.default.createElement("div",{className:"tb-space",ref:u},a.default.createElement("button",{type:"button",className:`tb-space-btn ${o?"is-open":""}`,title:e("Switch space"),"aria-haspopup":"menu","aria-expanded":o,onClick:()=>i(c=>!c)},a.default.createElement(qt,{size:15}),a.default.createElement("span",{className:"tb-space-name"},We(m,e)),a.default.createElement("span",{className:"tb-space-count"},b(m)),a.default.createElement(tt,{size:13,className:"tb-space-caret"})),o?a.default.createElement("div",{className:"tb-space-menu",role:"menu","aria-label":e("Spaces")},l.map(c=>a.default.createElement("div",{key:c.id,role:"menuitemradio","aria-checked":c.id===m.id,tabIndex:0,className:`tb-space-item ${c.id===m.id?"is-on":""}`,onClick:()=>d(c),onKeyDown:x=>{x.target===x.currentTarget&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),d(c))}},a.default.createElement("span",{className:"tb-space-item-name"},We(c,e)),a.default.createElement("span",{className:"tb-space-item-count"},b(c)),c.id===ae?null:a.default.createElement("button",{type:"button",className:"tb-space-del",title:e("Delete space"),"aria-label":e("Delete space"),onClick:x=>{x.stopPropagation(),i(!1),Dt(c.id)}},a.default.createElement(xe,{size:13})))),a.default.createElement("div",{className:"tb-space-sep"}),a.default.createElement("button",{type:"button",className:"tb-space-new",onClick:()=>{i(!1),St()}},a.default.createElement(ne,{size:14}),e("New space"))):null)}function Za({t:e}){let[t,n]=a.default.useState(""),[r,o]=a.default.useState(!1),i=a.default.useRef(null);a.default.useEffect(()=>{i.current?.focus()},[]);let u=async l=>{l.preventDefault();let m=t.trim();if(!m||r)return;o(!0);let b=await T.addSpace(m);o(!1),b&&(L(),C(e("Space created")))};return a.default.createElement("form",{className:"tb-form",onSubmit:u},a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Space name")),a.default.createElement("input",{ref:i,value:t,required:!0,maxLength:60,placeholder:e("e.g. Work"),onChange:l=>n(l.target.value)})),a.default.createElement("p",{className:"tb-hint"},e("Cards in different spaces stay separate.")),a.default.createElement("div",{className:"tb-dialog-foot"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:L},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:r||!t.trim()},e("Create space"))))}function en({t:e,space:t,count:n}){let[r,o]=a.default.useState(!1),i=async()=>{if(r)return;o(!0);let u=await T.removeSpace(t.id);o(!1),u&&(L(),C(e("Space deleted")))};return a.default.createElement(_,{title:e("Delete space"),onClose:L,width:440,footer:a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:"tb-btn",onClick:L},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"button",className:"tb-btn is-danger",disabled:r,onClick:i},e("Delete space")))},a.default.createElement("div",{className:"tb-confirm"},a.default.createElement("p",{className:"tb-muted"},e("Delete the space {name}?",{name:We(t,e)})),a.default.createElement("p",{className:"tb-muted"},e("Its {n} cards move to the default space.",{n}))))}function ma({t:e,value:t,onChange:n}){let r=t.frequency||"daily",o=Array.isArray(t.weekdays)?t.weekdays:[],i=l=>{let m=o.includes(l)?o.filter(b=>b!==l):[...o,l];n({weekdays:m.length?ia.filter(b=>m.includes(b)):[]})},u=l=>{n(l==="hourly"?{frequency:l,time:`00:${Va(t.time)}`}:{frequency:l,time:r==="hourly"?"09:00":t.time||"09:00"})};return a.default.createElement("div",{className:"tb-auto-editor"},a.default.createElement("div",{className:"tb-seg"},Ka.map(l=>a.default.createElement("button",{key:l.id,type:"button",className:r===l.id?"is-on":"",onClick:()=>u(l.id)},e(l.key)))),r==="weekly"?a.default.createElement("div",{className:"tb-weekdays",role:"group","aria-label":e("Days")},ia.map(l=>a.default.createElement("button",{key:l,type:"button",className:o.includes(l)?"is-on":"","aria-pressed":o.includes(l),onClick:()=>i(l)},e(ca[l])))):null,r==="hourly"?a.default.createElement("label",{className:"tb-field tb-auto-time"},a.default.createElement("span",null,e("Minute")),a.default.createElement("select",{value:String(t.time||"00:00").slice(3,5),onChange:l=>n({time:`00:${l.target.value}`})},Ga.map(l=>a.default.createElement("option",{key:l,value:l},`:${l}`)))):a.default.createElement("label",{className:"tb-field tb-auto-time"},a.default.createElement("span",null,e("Time")),a.default.createElement("input",{type:"time",value:t.time||"09:00",onChange:l=>n({time:l.target.value||"09:00"})})),a.default.createElement("p",{className:"tb-hint"},e("The card runs on its own and lands in review with the latest result.")))}function Oe(e){return typeof e.running=="boolean"?e.running:e.column==="doing"}function ba(e,t){switch(e.phase){case"queued":return t("Queued");case"thinking":return t("Thinking");case"tool":return t("Running {name}",{name:e.toolName||"tool"});case"writing":return t("Writing result");case"review":return t("Waiting for review");case"error":return t("Run failed");case"stopped":return t("Stopped");default:return""}}function ga(e){if(e)try{let t=pt()?.get("uiWorkspace");t?.openSession?t.openSession(e):C("This deployment cannot open sessions",{error:!0})}catch(t){C(t?.message||String(t),{error:!0})}}function la(e,t){let n=t.getBoundingClientRect();return e.clientY<n.top+n.height/2?"before":"after"}function tn({task:e,t}){let n=Oe(e),r=ee[e.column]?.accent,o=ba(e,t),i=Q(),[u,l]=a.default.useState(null);a.default.useEffect(()=>{i.dragging||l(null)},[i.dragging]);let m={draggable:!0,style:{"--tb-accent":r},tabIndex:0,"aria-label":e.title,onClick:()=>ie(e.id),onKeyDown:d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),ie(e.id))},onDragStart:d=>{d.dataTransfer.effectAllowed="move",d.dataTransfer.setData("text/task-id",e.id),d.currentTarget.classList.add("is-dragging"),P({dragging:e.id})},onDragEnd:d=>{d.currentTarget.classList.remove("is-dragging"),P({dragging:null})},onDragOver:d=>{let c=i.dragging;if(!c||c===e.id)return;let x=i.tasks.find(S=>S.id===c);if(!x||x.column!==e.column)return;d.preventDefault(),d.stopPropagation(),d.dataTransfer.dropEffect="move";let N=la(d,d.currentTarget);N!==u&&l(N)},onDragLeave:d=>{d.currentTarget.contains(d.relatedTarget)||l(null)},onDrop:d=>{let c=i.dragging;if(!c||c===e.id)return;let x=i.tasks.find(N=>N.id===c);!x||x.column!==e.column||(d.preventDefault(),d.stopPropagation(),l(null),T.reorder(c,e.id,la(d,d.currentTarget)))}},b=u?` is-drop-${u}`:"";return e.column==="done"?a.default.createElement("article",{...m,className:`tb-card is-compact${b}`},a.default.createElement("div",{className:"tb-done-line"},a.default.createElement("span",{className:"tb-done-dot","aria-hidden":"true"}),a.default.createElement("h3",{className:"tb-card-title",title:e.note?Fe(e.note,t("Image")):e.title},e.title)),a.default.createElement("div",{className:"tb-done-meta"},a.default.createElement("span",{title:Ae(e.finishedAt||e.updatedAt,J())},fe(e.finishedAt||e.updatedAt,t)),e.tag?a.default.createElement("span",{className:"tb-done-tag"},`#${e.tag}`):null)):a.default.createElement("article",{...m,className:`tb-card ${n?"is-running":""}${b}`},a.default.createElement("div",{className:"tb-card-chips"},e.tag?a.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.workspacePath?a.default.createElement("span",{className:"tb-chip is-quiet",title:e.workspacePath},a.default.createElement(Ft,{size:11}),Xa(e)):null,e.automation?a.default.createElement("span",{className:`tb-chip is-time ${e.automation.active?"":"is-muted"}`,title:rt(e.automation,t)},a.default.createElement(Pe,{size:11}),rt(e.automation,t)):null,e.executor==="codex"?a.default.createElement("span",{className:"tb-chip is-codex",title:t("Runs over ACP with the local Codex CLI.")},a.default.createElement(we,{size:11}),t("Codex")):null,e.source==="session"?a.default.createElement("span",{className:"tb-chip is-quiet"},a.default.createElement(Me,{size:11}),t("From a session")):e.sessionId?a.default.createElement("span",{className:"tb-chip is-quiet"},a.default.createElement(Me,{size:11}),t("Session")):null),a.default.createElement("h3",{className:"tb-card-title"},e.title),e.note?a.default.createElement("p",{className:"tb-card-note"},Fe(e.note,t("Image"))):null,n?a.default.createElement("div",{className:"tb-card-live"},a.default.createElement("span",{className:"tb-pulse"}),a.default.createElement("span",null,o),e.steps?a.default.createElement("span",{className:"tb-steps"},`\xB7 ${e.steps}`):null):null,a.default.createElement("div",{className:"tb-card-progress"},a.default.createElement("div",{className:"tb-progress-top"},a.default.createElement("span",null,t("Progress")),a.default.createElement("b",null,`${e.progress}%`)),a.default.createElement(_t,{value:e.progress})),a.default.createElement("footer",{className:"tb-card-foot"},a.default.createElement(Qt,{size:24}),a.default.createElement("span",{className:"tb-time"},fe(e.updatedAt,t)),a.default.createElement("span",{className:"tb-spacer"}),e.sessionId?a.default.createElement(K,{icon:ve,label:t("Open session"),onClick:()=>ga(e.sessionId)}):null,n?a.default.createElement(K,{icon:et,label:t("Stop"),onClick:async()=>{await T.stop(e.id)&&C(t(e.executor==="codex"?"Stopped the Codex run":"Stopped the run"))}}):a.default.createElement(K,{icon:ze,label:e.sessionId?t("Rerun"):t("Run"),onClick:async()=>{await T.dispatch(e.id)&&C(t(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}})))}function an({column:e,tasks:t,total:n,t:r,spaceId:o,doneRange:i,onDoneRangeChange:u}){let l=ee[e],[m,b]=a.default.useState(!1),d=e==="done"?t.length:n;return a.default.createElement("section",{className:`tb-col ${m?"is-over":""}`,"data-column":e,style:{"--tb-accent":l.accent},onDragOver:c=>{c.preventDefault(),c.dataTransfer.dropEffect="move",m||b(!0)},onDragLeave:c=>{c.currentTarget.contains(c.relatedTarget)||b(!1)},onDrop:c=>{c.preventDefault(),b(!1);let x=c.dataTransfer.getData("text/task-id");x&&(t.some(N=>N.id===x)?T.reorder(x,null):T.move(x,e))}},a.default.createElement("header",{className:"tb-col-head"},a.default.createElement("span",{className:"tb-col-dot"}),a.default.createElement("h2",null,r(l.key)),a.default.createElement("span",{className:"tb-col-count"},d),a.default.createElement("span",{className:"tb-spacer"}),e==="done"&&n?a.default.createElement(K,{icon:xe,label:r("Clear done"),onClick:async()=>{await T.clearDone(o)&&C(r("Done cards cleared"))}}):null,a.default.createElement(K,{icon:ne,label:r("Add a task"),onClick:()=>Ke(e)})),e==="done"?a.default.createElement("div",{className:"tb-done-filter"},a.default.createElement("select",{value:i,"aria-label":r("Filter done by date"),onChange:c=>u(c.target.value)},Ua.map(c=>a.default.createElement("option",{key:c.id,value:c.id},r(c.key)))),a.default.createElement("span",{className:"tb-done-total"},r("{n} cards",{n}))):null,a.default.createElement("div",{className:"tb-col-body"},t.map(c=>a.default.createElement(tn,{key:c.id,task:c,t:r})),n===0?a.default.createElement("div",{className:"tb-empty"},r("No cards yet")):e==="done"&&t.length===0?a.default.createElement("div",{className:"tb-empty"},r("No done cards match this filter")):null))}function nn({t:e,space:t,tasks:n}){let r=t?.queue,o=r?.active===!0,i=o&&r.cardIds?.length||0,u=o?Math.min(r.index||0,i):0,l=(n||[]).filter(k=>k.column==="todo"&&!k.automation&&!Oe(k)),m=(n||[]).filter(k=>k.column==="todo"&&!Oe(k)),[b,d]=a.default.useState(!1),c=a.default.useRef(o);a.default.useEffect(()=>{c.current&&!o&&(r?.stopped?C(e("Queue stopped; the running card finishes first")):r?.error?C(e("Queue finished, but some cards need review"),{error:!0}):C(e("Queue finished"))),c.current=o},[o,r?.stopped,r?.error]),a.default.useEffect(()=>{o&&d(!1)},[o]);let x=async()=>{d(!1);let k=await T.startQueue(t?.id);k?.ok&&C(e("Queue started: {n} cards",{n:k.count}))},N=async()=>{await T.stopQueue(t?.id)},S=()=>{l.length&&d(!0)};return a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:`tb-queue ${o?"is-active":""}`,disabled:!o&&!l.length,title:o?e("Stop the queue"):l.length?e("Run {n} todo cards from top to bottom; finished cards go to Done.",{n:l.length}):m.length?e("Scheduled cards are not part of the queue."):e("Add todo cards to run them in order."),"aria-label":e(o?"Stop the queue":"Run todo in order"),onClick:o?N:S},o?a.default.createElement("span",{className:"tb-pulse"}):a.default.createElement(ze,{size:13}),a.default.createElement("span",null,o?e("Queue {done}/{total}",{done:u,total:i}):e("Run todo in order")),o?a.default.createElement(et,{size:13}):l.length?a.default.createElement("span",{className:"tb-queue-count"},l.length):null),b?a.default.createElement(_,{title:e("Run todo in order?"),onClose:()=>d(!1),width:440,footer:a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>d(!1)},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:x},a.default.createElement(ze,{size:13}),e("Start")))},a.default.createElement("div",{className:"tb-confirm"},a.default.createElement("p",null,e("This runs the {n} todo cards in this space from top to bottom.",{n:l.length})),a.default.createElement("p",{className:"tb-muted"},e("Finished cards move to Done; failed cards stay in review.")))):null)}var rn=[{id:"board",key:"Task board"},{id:"calendar",key:"Calendar"}];function on(e,t){try{return new Intl.DateTimeFormat(t,{month:"long"}).format(e)}catch{return""}}function sn({t:e,view:t}){return a.default.createElement("div",{className:"tb-viewtabs",role:"tablist","aria-label":e("View")},rn.map(n=>a.default.createElement("button",{key:n.id,type:"button",role:"tab","aria-selected":t===n.id,className:t===n.id?"is-on":"",onClick:()=>wt(n.id)},e(n.key))))}function ln({t:e,view:t,week:n,onShiftWeek:r,tasks:o,query:i,filter:u,spaces:l,activeSpaceId:m,spaceCounts:b,activeSpace:d,weekEventCount:c}){let x=new Date,N=J(),S=t==="calendar",k="",M="";try{k=on(S&&n?.[3]?new Date(`${n[3]}T00:00:00`):x,N),M=new Intl.DateTimeFormat(N,{month:"long",day:"numeric",weekday:"long"}).format(x)}catch{k="",M=x.toDateString()}let z=o.filter(E=>E.column==="doing").length,w=o.filter(E=>E.column==="review").length;return a.default.createElement("header",{className:S?"tb-head tb-cal-header":"tb-head"},a.default.createElement("div",{className:"tb-head-main"},a.default.createElement("div",{className:"tb-head-id"},a.default.createElement("div",{className:"tb-head-title"},a.default.createElement(sn,{t:e,view:t}),k?a.default.createElement("span",{className:"tb-kicker"},k):null),!S&&a.default.createElement("p",{className:"tb-head-date"},e("Today is {date}",{date:M}),a.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} running",{n:z}),a.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} to review",{n:w}))),a.default.createElement("div",{className:"tb-head-top-actions"},S?a.default.createElement("div",{className:"tb-weeknav",role:"group","aria-label":e("Calendar")},a.default.createElement("button",{type:"button",className:"tb-weeknav-step",title:e("Previous week"),"aria-label":e("Previous week"),onClick:()=>r(-7)},a.default.createElement(Ot,{size:15})),a.default.createElement("button",{type:"button",onClick:()=>r(0)},e("This week")),a.default.createElement("button",{type:"button",className:"tb-weeknav-step",title:e("Next week"),"aria-label":e("Next week"),onClick:()=>r(7)},a.default.createElement(tt,{size:15}))):a.default.createElement(a.default.Fragment,null,a.default.createElement(Ja,{t:e,spaces:l,activeSpaceId:m,counts:b}),a.default.createElement(nn,{key:d?.id,t:e,space:d,tasks:o})))),a.default.createElement("div",{className:S?"tb-cal-toolbar":"tb-head-bottom"},S?a.default.createElement(a.default.Fragment,null,a.default.createElement("p",{className:"tb-head-date tb-weekmeta"},a.default.createElement("b",null,Pt(n,N)),a.default.createElement("span",{className:"tb-cal-week-count"},a.default.createElement("span",{className:"tb-sep","aria-hidden":"true"},"\xB7"),e("{n} events this week",{n:c}))),a.default.createElement("div",{className:"tb-head-bottom-actions tb-cal-head-actions"},a.default.createElement("button",{type:"button",className:"tb-primary tb-cal-create",title:e("New event"),onClick:()=>Ie({date:n?.includes(Z())?Z():n?.[0]||Z(),start:540,end:600})},a.default.createElement(ne,{size:15}),a.default.createElement("span",{className:"tb-cal-tool-label"},e("New event"))))):a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"tb-head-overview"},a.default.createElement("div",{className:"tb-filters",role:"group","aria-label":e("Task board overview")},_a.map(E=>a.default.createElement("button",{key:E.id,type:"button",className:u===E.id?"is-on":"","aria-pressed":u===E.id,onClick:()=>kt(E.id)},e(E.key)))),a.default.createElement("label",{className:"tb-search"},a.default.createElement($t,{size:15}),a.default.createElement("input",{type:"search",value:i,placeholder:e("Search cards"),"aria-label":e("Search cards"),onChange:E=>Ue(E.target.value)}),i?a.default.createElement("button",{type:"button",className:"tb-search-clear","aria-label":e("Close"),onClick:()=>Ue("")},a.default.createElement(ye,{size:13})):null)),a.default.createElement("div",{className:"tb-head-bottom-actions"},a.default.createElement("button",{type:"button",className:"tb-primary",onClick:()=>Ke("todo")},a.default.createElement(ne,{size:15}),e("New task")),a.default.createElement(cn,{t:e})))))}function cn({t:e}){let n=Q().agent?.status,r=n?.state||"unknown",o=n?.state==="ready"?e("Codex available"):e("Codex runtime");return a.default.createElement("button",{type:"button",className:`tb-agentbtn is-${r}`,onClick:()=>At(),title:`${o} \xB7 ${n?.message||e("Not checked yet")}`,"aria-label":e("Codex agent")},a.default.createElement(we,{size:16}),a.default.createElement("span",{className:"tb-agentdot","aria-hidden":"true"}))}function dn({t:e,defaultColumn:t,tags:n,workspaces:r,spaceId:o}){let[i,u]=a.default.useState(""),[l,m]=a.default.useState(""),[b,d]=a.default.useState(""),[c,x]=a.default.useState(t||"todo"),[N,S]=a.default.useState(""),[k,M]=a.default.useState("dsh"),[z,w]=a.default.useState(!1),[E,h]=a.default.useState(ot),[A,f]=a.default.useState(!1),p=a.default.useRef(null);a.default.useEffect(()=>{p.current?.focus()},[]);let D=Array.isArray(r)?r:[],j=Q().agent?.status?.state==="ready",U=async R=>{if(R.preventDefault(),!i.trim()||A)return;f(!0);let G=N?D.find(V=>V.id===N):null,te={title:i,note:l,tag:b,column:c,spaceId:o,executor:k,workspaceId:G?.id??null,workspacePath:G?.path??null,workspaceTitle:G?.title??null};z&&(te.automation=pa(E));let re=await T.add(te);f(!1),re&&(L(),re.warning?C(re.warning,{error:!0}):C(e("Card added")))};return a.default.createElement("form",{className:"tb-form",onSubmit:U,id:"tb-add-form"},a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Title")),a.default.createElement("input",{ref:p,value:i,required:!0,maxLength:200,placeholder:e("What needs to happen?"),onChange:R=>u(R.target.value)})),a.default.createElement("div",{className:"tb-field tb-note-field"},a.default.createElement("span",null,e("Notes")),a.default.createElement(nt,{value:l,onChange:m,t:e,rows:3,placeholder:e("Any details, links, or acceptance criteria."),ariaLabel:e("Notes")})),a.default.createElement("div",{className:"tb-field-row"},a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Tag")),a.default.createElement("input",{value:b,maxLength:24,placeholder:e("Tag"),onChange:R=>d(R.target.value)})),a.default.createElement("div",{className:"tb-field"},a.default.createElement("span",null,e("Column")),a.default.createElement("div",{className:"tb-seg"},Object.keys(ee).map(R=>a.default.createElement("button",{key:R,type:"button",className:c===R?"is-on":"",style:{"--tb-accent":ee[R].accent},onClick:()=>x(R)},a.default.createElement("i"),e(ee[R].key)))))),n.length?a.default.createElement("div",{className:"tb-tagrow"},n.slice(0,6).map(R=>a.default.createElement("button",{key:R,type:"button",className:"tb-tagchip",onClick:()=>d(R)},`#${R}`))):null,a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Workspace")),a.default.createElement("select",{value:N,onChange:R=>S(R.target.value)},a.default.createElement("option",{value:""},e("Default directory")),D.map(R=>a.default.createElement("option",{key:R.id,value:R.id},ua(R))))),a.default.createElement("div",{className:"tb-field"},a.default.createElement("span",null,e("Executor")),a.default.createElement("div",{className:"tb-seg tb-exec-seg"},a.default.createElement("button",{type:"button",className:k==="dsh"?"is-on":"",onClick:()=>M("dsh")},e("DSH session")),a.default.createElement("button",{type:"button",className:k==="codex"?"is-on":"",disabled:!j,title:e(j?"Runs over ACP with the local Codex CLI.":"Open the agent settings to check Codex."),onClick:()=>M("codex")},a.default.createElement(we,{size:12}),e("Codex (ACP)"))),a.default.createElement("p",{className:"tb-hint"},e(k==="codex"?"Codex runs this card over ACP in its workspace. Automation still works.":"DSH runs this card in a session it owns."))),a.default.createElement("div",{className:"tb-field tb-auto-field"},a.default.createElement("span",null,e("Automation")),a.default.createElement("div",{className:"tb-seg"},a.default.createElement("button",{type:"button",className:z?"":"is-on",onClick:()=>w(!1)},e("Off")),a.default.createElement("button",{type:"button",className:z?"is-on":"",onClick:()=>w(!0)},a.default.createElement(Pe,{size:12}),e("On a schedule")))),z?a.default.createElement(ma,{t:e,value:E,onChange:R=>h(G=>({...G,...R}))}):null,a.default.createElement("div",{className:"tb-dialog-foot"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:L},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:A||!i.trim()},e("Create"))))}function pn({task:e,t,workspaces:n}){let[r,o]=a.default.useState(!1),[i,u]=a.default.useState(!1),[l,m]=a.default.useState(!1),[b,d]=a.default.useState(!1),[c,x]=a.default.useState(ot),[N,S]=a.default.useState(!1),[k,M]=a.default.useState(""),[z,w]=a.default.useState(!1),[E,h]=a.default.useState(!1),[A,f]=a.default.useState(""),[p,D]=a.default.useState(!1),[B,j]=a.default.useState(!1);a.default.useEffect(()=>{o(!1),u(!1),m(!1),S(!1),w(!1),h(!1),D(!1),j(!1)},[e.id]);let U=ee[e.column],R=Oe(e),G=ba(e,t),re=Q().agent?.status?.state==="ready",V=Array.isArray(n)?n:[],pe=async v=>{if(v===e.executor||R)return;let F=await T.update(e.id,{executor:v});F&&C(F.warning||t("Executor updated"),{error:!!F.warning})},qe=async v=>{if(v===e.column||B)return;j(!0);let F=await T.move(e.id,v);j(!1),F&&C(F.warning||t("Status updated"),{error:!!F.warning})},ue=e.workspacePath?V.find(v=>v.id===e.workspaceId)||V.find(v=>v.path===e.workspacePath):null,me=e.workspacePath&&!ue?`path:${e.workspacePath}`:"",Be=ue?ue.id:me,He=async v=>{let F=v.target.value,ke;if(!F)ke={workspaceId:null,workspacePath:null,workspaceTitle:null};else if(F.startsWith("path:"))ke={workspaceId:null,workspacePath:F.slice(5),workspaceTitle:e.workspaceTitle||null};else{let Ne=V.find(Na=>Na.id===F);if(!Ne)return;ke={workspaceId:Ne.id,workspacePath:Ne.path,workspaceTitle:Ne.title||null}}let je=await T.update(e.id,ke);je&&C(je.warning||t("Workspace updated"),{error:!!je.warning})},I=()=>{let v=e.automation;x(v?{frequency:v.frequency==="custom"?"daily":v.frequency,time:v.time||"09:00",weekdays:Array.isArray(v.weekdays)&&v.weekdays.length?[...v.weekdays]:[da()]}:ot()),m(!0)},be=async()=>{if(b)return;d(!0);let v=await T.update(e.id,{automation:pa(c)});d(!1),v&&(m(!1),C(v.warning?v.warning:t("Automation updated"),{error:!!v.warning}))},ge=()=>{f(e.title),h(!0)},oe=async()=>{let v=A.trim().slice(0,200);if(!v||p)return;D(!0);let F=await T.update(e.id,{title:v});D(!1),F&&(h(!1),C(t("Title updated")))},Ee=()=>{M(e.note||""),S(!0)},va=async()=>{if(z)return;w(!0);let v=await T.update(e.id,{note:k});w(!1),v&&(S(!1),C(t("Description updated")))},ya=async()=>{if(!e.automation)return;let v=!e.automation.active,F=await T.update(e.id,{automation:{active:v}});F&&(F.warning?C(F.warning,{error:!0}):C(t(v?"Automation resumed":"Automation paused")))},wa=async()=>{if(!i){u(!0);return}let v=await T.update(e.id,{automation:{frequency:"none"}});v&&(u(!1),v.warning?C(v.warning,{error:!0}):C(t("Automation removed")))},Ea=async()=>{if(!r){o(!0);return}le(),await T.remove(e.id)&&C(t("Card deleted"))},ka=()=>E?(h(!1),!0):N?(S(!1),!0):!1;return a.default.createElement(_,{side:!0,title:e.title,titleNode:E?a.default.createElement("div",{className:"tb-title-edit"},a.default.createElement("input",{value:A,maxLength:200,autoFocus:!0,"aria-label":t("Title"),onChange:v=>f(v.target.value),onKeyDown:v=>{v.key==="Enter"&&(v.preventDefault(),oe())}})):void 0,actions:E?a.default.createElement(a.default.Fragment,null,a.default.createElement(K,{icon:de,label:t("Save"),disabled:p||!A.trim(),onClick:oe}),a.default.createElement(K,{icon:ye,label:t("Cancel"),onClick:()=>h(!1)})):a.default.createElement(K,{icon:Bt,label:t("Rename"),onClick:ge}),onEscape:()=>{ka()||le()},onClose:le,footer:a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:`tb-btn is-danger ${r?"is-armed":""}`,onClick:Ea},t(r?"Delete twice to confirm":"Delete")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"button",className:"tb-btn",onClick:async()=>{await T.move(e.id,"todo")&&le()}},t("Back to todo")),e.column==="done"?null:a.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{if(R){await T.stop(e.id)&&C(t("Stopped the run"));return}await T.dispatch(e.id)&&C(t(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}},R?t("Stop"):e.sessionId?t("Rerun"):t("Run")),e.column==="review"?a.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{await T.accept(e.id)&&(C(t(e.automation?"Accepted, back to todo":"Card accepted")),le())}},t(e.automation?"Accept this run":"Accept")):null)},a.default.createElement("div",{className:"tb-detail"},a.default.createElement("div",{className:"tb-detail-chips"},a.default.createElement(Ut,{column:e.column,label:t(U.key),accent:U.accent}),e.tag?a.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.source==="session"?a.default.createElement("span",{className:"tb-chip is-quiet"},a.default.createElement(Me,{size:11}),t("From a session")):null),R?a.default.createElement("div",{className:"tb-card-live"},a.default.createElement("span",{className:"tb-pulse"}),a.default.createElement("span",null,G),e.steps?a.default.createElement("span",{className:"tb-steps"},`${t("Steps")} \xB7 ${e.steps}`):null):null,a.default.createElement("section",{className:"tb-block"},a.default.createElement("div",{className:"tb-progress-top"},a.default.createElement("span",null,t("Progress")),a.default.createElement("b",null,`${e.progress}%`)),a.default.createElement("div",{className:"tb-bar"},a.default.createElement("i",{style:{width:`${e.progress}%`}}))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Status")),a.default.createElement("div",{className:"tb-seg tb-status-seg",role:"group","aria-label":t("Status")},Object.keys(ee).map(v=>a.default.createElement("button",{key:v,type:"button",className:e.column===v?"is-on":"",style:{"--tb-accent":ee[v].accent},"aria-pressed":e.column===v,disabled:B,onClick:()=>qe(v)},a.default.createElement("i"),t(ee[v].key)))),e.automation?a.default.createElement("p",{className:"tb-hint"},t("Done pauses the automation; moving the card out resumes it.")):null),a.default.createElement("section",{className:"tb-block tb-auto-block"},a.default.createElement("div",{className:"tb-auto-head"},a.default.createElement("h4",null,t("Description"))),N?a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"tb-field tb-note-field"},a.default.createElement(nt,{value:k,onChange:M,t,rows:6,autoFocus:!0,placeholder:t("Any details, links, or acceptance criteria."),ariaLabel:t("Description")})),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>S(!1)},t("Cancel")),a.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:z,onClick:va},t("Save")))):a.default.createElement(a.default.Fragment,null,e.note?a.default.createElement(sa,{text:e.note,t,className:"tb-prose-note"}):a.default.createElement("p",{className:"tb-muted"},t("No description yet.")),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:Ee},e.note?t("Edit description"):t("Add description"))))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Workspace")),a.default.createElement("label",{className:"tb-field tb-workspace"},a.default.createElement("select",{value:Be,onChange:He,"aria-label":t("Workspace")},a.default.createElement("option",{value:""},t("Default directory")),V.map(v=>a.default.createElement("option",{key:v.id,value:v.id},ua(v))),me?a.default.createElement("option",{value:me},`${e.workspaceTitle||st(e.workspacePath)} \xB7 ${t("Removed workspace")}`):null),e.workspacePath?a.default.createElement("code",{className:"tb-workspace-path"},e.workspacePath):null),a.default.createElement("p",{className:"tb-hint"},e.automation?t("Scheduled runs start here too."):t("A new session starts in this workspace when you start the card."))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Executor")),a.default.createElement("div",{className:"tb-seg tb-exec-seg"},a.default.createElement("button",{type:"button",className:e.executor==="dsh"?"is-on":"",disabled:R,onClick:()=>pe("dsh")},t("DSH session")),a.default.createElement("button",{type:"button",className:e.executor==="codex"?"is-on":"",disabled:R||!re&&e.executor!=="codex",onClick:()=>pe("codex")},a.default.createElement(we,{size:12}),t("Codex (ACP)"))),a.default.createElement("p",{className:"tb-hint"},R?t("Stop the run before switching executor."):e.executor==="codex"?t("Codex runs this card over ACP in its workspace. Automation still works."):t("DSH runs this card in a session it owns."))),a.default.createElement("section",{className:"tb-block tb-auto-block"},a.default.createElement("div",{className:"tb-auto-head"},a.default.createElement("h4",null,t("Automation")),e.automation?a.default.createElement("span",{className:`tb-auto-state ${e.automation.active?"is-live":""}`},e.automation.active?t("Scheduled"):t("Paused")):null),l?a.default.createElement(a.default.Fragment,null,a.default.createElement(ma,{t,value:c,onChange:v=>x(F=>({...F,...v}))}),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>m(!1)},t("Cancel")),a.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:b,onClick:be},t("Save")))):e.automation?a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"tb-auto-rule"},a.default.createElement(Pe,{size:14}),a.default.createElement("span",null,rt(e.automation,t))),a.default.createElement("dl",{className:"tb-auto-meta"},a.default.createElement("dt",null,t("Next run")),a.default.createElement("dd",null,e.automation.runtime?.nextAt?Ae(e.automation.runtime.nextAt,J()):t("No upcoming run")),a.default.createElement("dt",null,t("Last run")),a.default.createElement("dd",null,e.automation.lastFiredAt?fe(e.automation.lastFiredAt,t):t("Not run yet"))),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:ya},e.automation.active?t("Pause"):t("Resume")),a.default.createElement("button",{type:"button",className:"tb-btn",onClick:I},t("Edit rule")),a.default.createElement("button",{type:"button",className:`tb-btn is-danger ${i?"is-armed":""}`,onClick:wa},t(i?"Delete twice to confirm":"Remove automation")))):a.default.createElement(a.default.Fragment,null,a.default.createElement("p",{className:"tb-muted"},t("This card only runs when you start it.")),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:I},a.default.createElement(Wt,{size:13}),t("Make it automatic"))))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,e.executor==="codex"?t("Codex run"):t("Session")),e.executor==="codex"?e.codex?.sessionId?a.default.createElement("div",{className:"tb-session"},a.default.createElement("code",null,e.codex.sessionId.slice(0,12)),e.codex.model?a.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.model):null,e.codex.stopReason?a.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.stopReason):null):a.default.createElement("p",{className:"tb-muted"},t("No Codex run yet.")," ",t("Codex starts in this workspace when you run the card.")):e.sessionId?a.default.createElement("div",{className:"tb-session"},a.default.createElement("code",null,e.sessionId.slice(0,8)),a.default.createElement(K,{icon:ve,label:t("Open session"),onClick:()=>ga(e.sessionId)})):a.default.createElement("p",{className:"tb-muted"},t("No session yet")," ",t("A session is created the first time you run this card."))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Latest result")),e.result?a.default.createElement("pre",{className:"tb-result"},e.result):a.default.createElement("p",{className:"tb-muted"},t("No result yet.")),e.error?a.default.createElement("p",{className:"tb-error"},e.error):null),a.default.createElement("div",{className:"tb-meta"},t("Created")," ",Ae(e.createdAt,J())," \xB7 ",t("Updated")," ",fe(e.updatedAt,t))))}function fa(){let e=De(),t=Q(),n=a.default.useRef(null),[r,o]=a.default.useState(1200),[i,u]=a.default.useState(()=>he(Z())),l=p=>u(D=>{let B=p===0?Z():Ve(D[0],p);return he(B)});a.default.useEffect(()=>{Te();let p=setInterval(()=>{document.visibilityState==="visible"&&Te()},2500);return()=>clearInterval(p)},[]),a.default.useEffect(()=>{let p=n.current;if(!p)return;let D=new ResizeObserver(([B])=>o(B.contentRect.width));return D.observe(p),()=>D.disconnect()},[]);let m=t.spaces.length?t.spaces:[{id:ae,name:"",order:0}],b=m.some(p=>p.id===t.activeSpaceId)?t.activeSpaceId:m[0].id,d=m.find(p=>p.id===b)||m[0],c=t.tasks.filter(p=>(p.spaceId||ae)===b),x=t.events.filter(p=>i.some(D=>Xe(p,D))),N=m.map(p=>({id:p.id,label:We(p,e)})),S={};for(let p of t.tasks){let D=p.spaceId||ae;S[D]=(S[D]||0)+1}let k=t.detailId?t.tasks.find(p=>p.id===t.detailId):null,M=[...new Set(c.map(p=>p.tag).filter(Boolean))],z=t.query.trim().toLowerCase(),w=c.filter(p=>t.filter==="active"&&p.column!=="doing"||t.filter==="review"&&p.column!=="review"||p.column==="done"&&!ut(p,t.doneRange)?!1:z?[p.title,p.note?Fe(p.note):"",p.tag,p.workspaceTitle].some(D=>String(D||"").toLowerCase().includes(z)):!0),E=c.some(p=>p.column!=="done"),h=t.dialog?.kind||"task",A=h==="remove-space"?m.find(p=>p.id===t.dialog.id):null,f=A?t.tasks.filter(p=>(p.spaceId||ae)===A.id).length:0;return a.default.createElement("div",{className:`tb-root ${r<980?"is-narrow":""}`,ref:n},a.default.createElement("style",null,Jt),a.default.createElement("div",{className:"tb-ambient","aria-hidden":"true"},a.default.createElement("i"),a.default.createElement("i"),a.default.createElement("i")),a.default.createElement(ln,{t:e,view:t.view,week:i,onShiftWeek:l,tasks:c,query:t.query,filter:t.filter,spaces:m,activeSpaceId:b,spaceCounts:S,activeSpace:d,weekEventCount:x.length}),t.error&&!t.loaded?a.default.createElement("div",{className:"tb-fail"},a.default.createElement("p",null,e("Could not reach the board")),a.default.createElement("span",null,t.error),a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>Te()},a.default.createElement(Le,{size:14}),e("Retry"))):t.loaded?t.view==="calendar"?a.default.createElement(Yt,{t:e,week:i,events:x}):a.default.createElement("div",{className:"tb-board-wrap"},a.default.createElement("div",{className:"tb-board"},t.columns.map(p=>{let D=w.filter(j=>j.column===p),B=c.filter(j=>j.column===p).length;return a.default.createElement(an,{key:p,column:p,tasks:D,total:B,t:e,spaceId:b,doneRange:t.doneRange,onDoneRangeChange:Nt})})),c.length>0&&w.length===0&&E?a.default.createElement("p",{className:"tb-none"},e("Nothing matches this filter.")):null):a.default.createElement("div",{className:"tb-loading"},e("Loading board\u2026")),h==="task"&&t.dialog?a.default.createElement(_,{title:e("New task"),onClose:L,width:520},a.default.createElement(dn,{t:e,defaultColumn:t.dialog.column,tags:M,workspaces:t.workspaces,spaceId:b})):null,t.dialog&&h==="space"?a.default.createElement(_,{title:e("New space"),onClose:L,width:440},a.default.createElement(Za,{t:e})):null,h==="agent"&&t.dialog?a.default.createElement(_,{title:e("Codex agent"),onClose:L,width:560},a.default.createElement(ea,{t:e})):null,h==="event"&&t.dialog?a.default.createElement(Vt,{key:t.dialog.eventId||`new-${t.dialog.prefill?.date||""}-${t.dialog.prefill?.start??""}`,t:e,activeSpaceId:b,spaceOptions:N}):null,h==="event-task"&&t.dialog?a.default.createElement(Xt,{key:t.dialog.eventId,t:e,eventId:t.dialog.eventId,activeSpaceId:b,spaceOptions:N}):null,A?a.default.createElement(en,{t:e,space:A,count:f}):null,k?a.default.createElement(pn,{task:k,t:e,workspaces:t.workspaces}):null,a.default.createElement(Kt,{toast:t.toast,onClose:()=>P({toast:null})}))}var ha="task-board";function un({size:e=22,active:t=!1}){return xa.default.createElement(jt,{size:e,active:t})}var mn=["slots","locale"];function bn(e){ct(e),e.effect(()=>dt(e),"task-board: locale");let t=e.locale.bind(Se);e.slots.inject("main",()=>e.slots.register({name:"main",key:ha},fa)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:ha,order:12,label:()=>t("Task board")},un))}
return module.exports}})

window.__ModuleLoader__.load({id:"dsh-color-task-board",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var wa=Object.create;var Ee=Object.defineProperty;var Ea=Object.getOwnPropertyDescriptor;var ka=Object.getOwnPropertyNames;var Na=Object.getPrototypeOf,Ca=Object.prototype.hasOwnProperty;var Sa=(e,a)=>{for(var n in a)Ee(e,n,{get:a[n],enumerable:!0})},at=(e,a,n,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let o of ka(a))!Ca.call(e,o)&&o!==n&&Ee(e,o,{get:()=>a[o],enumerable:!(r=Ea(a,o))||r.enumerable});return e};var G=(e,a,n)=>(n=e!=null?wa(Na(e)):{},at(a||!e||!e.__esModule?Ee(n,"default",{value:e,enumerable:!0}):n,e)),Da=e=>at(Ee({},"__esModule",{value:!0}),e);var dn={};Sa(dn,{apply:()=>cn,inject:()=>ln});module.exports=Da(dn);var da=G(require("react"),1);var t=G(require("react"),1);var nt=G(require("react"),1),ke="task-board",We={"Task board":"\u4EFB\u52A1\u770B\u677F",Todo:"\u5F85\u529E","In progress":"\u8FDB\u884C\u4E2D","In review":"\u5F85\u9A8C\u6536",Done:"\u5DF2\u5B8C\u6210","New task":"\u65B0\u5EFA\u4EFB\u52A1","Search cards":"\u641C\u7D22\u4EFB\u52A1",All:"\u5168\u90E8",Active:"\u8FDB\u884C\u4E2D","To review":"\u5F85\u9A8C\u6536","Clear done":"\u6E05\u7A7A\u5DF2\u5B8C\u6210","No cards yet":"\u8FD8\u6CA1\u6709\u4EFB\u52A1","Drop here":"\u653E\u5230\u8FD9\u91CC","Add a task":"\u6DFB\u52A0\u4EFB\u52A1",Run:"\u5F00\u59CB\u6267\u884C",Stop:"\u505C\u6B62","Open session":"\u6253\u5F00\u4F1A\u8BDD",Accept:"\u9A8C\u6536\u5B8C\u6210","Accept this run":"\u9A8C\u6536\u672C\u8F6E\uFF0C\u56DE\u5F85\u529E","Mark done":"\u6807\u8BB0\u5B8C\u6210","Back to todo":"\u9000\u56DE\u5F85\u529E",Rerun:"\u91CD\u65B0\u6267\u884C",Delete:"\u5220\u9664",Cancel:"\u53D6\u6D88",Create:"\u521B\u5EFA\u4EFB\u52A1",Save:"\u4FDD\u5B58",Title:"\u6807\u9898",Rename:"\u6539\u6807\u9898","Title updated":"\u6807\u9898\u5DF2\u66F4\u65B0","What needs to happen?":"\u8981\u505A\u4EC0\u4E48\uFF1F",Notes:"\u8BF4\u660E","Any details, links, or acceptance criteria.":"\u8865\u5145\u7EC6\u8282\u3001\u94FE\u63A5\u6216\u9A8C\u6536\u6807\u51C6\u3002",Tag:"\u6807\u7B7E",Column:"\u6240\u5728\u5217",Status:"\u72B6\u6001","Status updated":"\u72B6\u6001\u5DF2\u66F4\u65B0","Done pauses the automation; moving the card out resumes it.":"\u653E\u8FDB\u300C\u5DF2\u5B8C\u6210\u300D\u4F1A\u6682\u505C\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u79FB\u51FA\u540E\u81EA\u52A8\u6062\u590D\u3002",Progress:"\u8FDB\u5EA6",Queued:"\u6392\u961F\u4E2D",Thinking:"\u601D\u8003\u4E2D","Running {name}":"\u6B63\u5728\u6267\u884C {name}","Writing result":"\u6574\u7406\u7ED3\u679C","Waiting for review":"\u7B49\u5F85\u9A8C\u6536","Run failed":"\u6267\u884C\u51FA\u9519",Stopped:"\u5DF2\u505C\u6B62","No session yet":"\u5C1A\u672A\u5206\u914D\u4F1A\u8BDD","Latest result":"\u6700\u65B0\u7ED3\u679C","No result yet.":"\u8FD8\u6CA1\u6709\u7ED3\u679C\u3002","A session is created the first time you run this card.":"\u7B2C\u4E00\u6B21\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u81EA\u52A8\u4E3A\u8FD9\u5F20\u5361\u521B\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u3002","From a session":"\u6765\u81EA\u4F1A\u8BDD",Session:"\u4F1A\u8BDD",Workspace:"\u5DE5\u4F5C\u533A","Default directory":"\u9ED8\u8BA4\u76EE\u5F55","Removed workspace":"\u5DF2\u79FB\u9664","Workspace updated":"\u5DE5\u4F5C\u533A\u5DF2\u66F4\u65B0","A new session starts in this workspace when you start the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u65B0\u5EFA\u4F1A\u8BDD\u3002","Scheduled runs start here too.":"\u5B9A\u65F6\u6267\u884C\u4E5F\u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u542F\u52A8\u3002","Delete this card?":"\u786E\u5B9A\u5220\u9664\u8FD9\u5F20\u5361\u5417\uFF1F","Card deleted":"\u5DF2\u5220\u9664","Card added":"\u5DF2\u6DFB\u52A0","Dispatched to its session":"\u5DF2\u6D3E\u53D1\u5230\u4F1A\u8BDD","Stopped the run":"\u5DF2\u505C\u6B62\u6267\u884C","Card accepted":"\u5DF2\u9A8C\u6536","Accepted, back to todo":"\u5DF2\u9A8C\u6536\uFF0C\u56DE\u5230\u5F85\u529E\u7B49\u4E0B\u4E00\u8F6E","Done cards cleared":"\u5DF2\u6E05\u7A7A\u5B8C\u6210\u7684\u4EFB\u52A1","Just now":"\u521A\u521A","{n}m ago":"{n} \u5206\u949F\u524D","{n}h ago":"{n} \u5C0F\u65F6\u524D","{n}d ago":"{n} \u5929\u524D","Today is {date}":"\u4ECA\u5929\u662F {date}","{n} running":"{n} \u4E2A\u8FDB\u884C\u4E2D","{n} to review":"{n} \u4E2A\u5F85\u9A8C\u6536","Task board overview":"\u4EFB\u52A1\u770B\u677F\u6982\u89C8","Nothing matches this filter.":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1\u3002","Run this card now":"\u7ACB\u5373\u6267\u884C\u8FD9\u5F20\u5361",Details:"\u8BE6\u60C5",Close:"\u5173\u95ED",Created:"\u521B\u5EFA\u4E8E",Updated:"\u66F4\u65B0\u4E8E",Steps:"\u6B65\u9AA4","Session {id}":"\u4F1A\u8BDD {id}","{n} cards":"{n} \u5F20\u5361",Description:"\u8BF4\u660E","Edit description":"\u4FEE\u6539\u8BF4\u660E","Add description":"\u8865\u5145\u8BF4\u660E","No description yet.":"\u8FD8\u6CA1\u6709\u8BF4\u660E\u3002","Description updated":"\u8BF4\u660E\u5DF2\u66F4\u65B0","Insert image":"\u63D2\u5165\u56FE\u7247","Uploading image\u2026":"\u56FE\u7247\u4E0A\u4F20\u4E2D\u2026","Paste or drop an image here.":"\u53EF\u4EE5\u7C98\u8D34\u622A\u56FE\uFF0C\u6216\u628A\u56FE\u7247\u62D6\u8FDB\u6765\u3002","Image inserted":"\u56FE\u7247\u5DF2\u63D2\u5165","Image upload failed":"\u56FE\u7247\u4E0A\u4F20\u5931\u8D25","Images must be PNG, JPEG, GIF or WebP.":"\u53EA\u652F\u6301 PNG / JPEG / GIF / WebP \u56FE\u7247\u3002","Images must be 8 MB or smaller.":"\u56FE\u7247\u6700\u5927 8 MB\u3002","The description is too long to add an image.":"\u8BF4\u660E\u5DF2\u63A5\u8FD1\u4E0A\u9650\uFF0C\u63D2\u4E0D\u4E0B\u8FD9\u5F20\u56FE\u7247\u3002",Image:"\u56FE\u7247","Delete twice to confirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u5220\u9664","Could not reach the board":"\u770B\u677F\u6682\u65F6\u4E0D\u53EF\u7528",Retry:"\u91CD\u8BD5","Loading board\u2026":"\u6B63\u5728\u52A0\u8F7D\u770B\u677F\u2026","No tasks":"\u6CA1\u6709\u4EFB\u52A1",Automation:"\u81EA\u52A8\u5316",Off:"\u4E0D\u81EA\u52A8","On a schedule":"\u5B9A\u65F6\u6267\u884C",Hourly:"\u6BCF\u5C0F\u65F6",Daily:"\u6BCF\u5929",Weekly:"\u6BCF\u5468",Mon:"\u5468\u4E00",Tue:"\u5468\u4E8C",Wed:"\u5468\u4E09",Thu:"\u5468\u56DB",Fri:"\u5468\u4E94",Sat:"\u5468\u516D",Sun:"\u5468\u65E5",Days:"\u661F\u671F",Minute:"\u5206\u949F",Time:"\u65F6\u95F4","Every hour at :{minute}":"\u6BCF\u5C0F\u65F6 :{minute} \u5206","Daily at {time}":"\u6BCF\u5929 {time}","Weekly on {days} at {time}":"\u6BCF\u5468 {days} {time}","Custom schedule":"\u81EA\u5B9A\u4E49\u89C4\u5219",Scheduled:"\u5B9A\u65F6\u4E2D","The card runs on its own and lands in review with the latest result.":"\u5230\u70B9\u81EA\u52A8\u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u7ED3\u679C\u8FDB\u5165\u5F85\u9A8C\u6536\uFF1B\u9A8C\u6536\u540E\u56DE\u5230\u5F85\u529E\uFF0C\u7B49\u5F85\u4E0B\u4E00\u8F6E\u3002",Paused:"\u5DF2\u6682\u505C",Pause:"\u6682\u505C",Resume:"\u542F\u7528","Edit rule":"\u4FEE\u6539\u89C4\u5219","Remove automation":"\u53D6\u6D88\u81EA\u52A8\u5316","Next run":"\u4E0B\u6B21\u6267\u884C","Last run":"\u4E0A\u6B21\u6267\u884C","No upcoming run":"\u6CA1\u6709\u540E\u7EED\u6267\u884C","Not run yet":"\u8FD8\u6CA1\u6709\u6267\u884C\u8FC7","This card only runs when you start it.":"\u672A\u8BBE\u7F6E\u81EA\u52A8\u5316\uFF0C\u53EA\u6709\u4F60\u624B\u52A8\u5F00\u59CB\u65F6\u624D\u4F1A\u6267\u884C\u3002","Make it automatic":"\u8BBE\u4E3A\u81EA\u52A8\u5316","Automation updated":"\u81EA\u52A8\u5316\u5DF2\u66F4\u65B0","Automation resumed":"\u81EA\u52A8\u5316\u5DF2\u542F\u7528","Automation paused":"\u81EA\u52A8\u5316\u5DF2\u6682\u505C","Automation removed":"\u81EA\u52A8\u5316\u5DF2\u53D6\u6D88","Default space":"\u9ED8\u8BA4\u7A7A\u95F4","Switch space":"\u5207\u6362\u7A7A\u95F4",Spaces:"\u7A7A\u95F4","Space name":"\u7A7A\u95F4\u540D\u79F0","New space":"\u65B0\u5EFA\u7A7A\u95F4","Create space":"\u521B\u5EFA\u7A7A\u95F4","Delete space":"\u5220\u9664\u7A7A\u95F4","e.g. Work":"\u4F8B\u5982\uFF1A\u5DE5\u4F5C","Cards in different spaces stay separate.":"\u4E0D\u540C\u7A7A\u95F4\u7684\u5361\u7247\u4E92\u4E0D\u5E72\u6270\uFF0C\u5207\u6362\u7A7A\u95F4\u540E\u53EA\u770B\u5F97\u5230\u5F53\u524D\u7A7A\u95F4\u7684\u4EFB\u52A1\u3002","Space created":"\u7A7A\u95F4\u5DF2\u521B\u5EFA","Space deleted":"\u7A7A\u95F4\u5DF2\u5220\u9664","Delete the space {name}?":"\u786E\u5B9A\u5220\u9664\u7A7A\u95F4\u300C{name}\u300D\uFF1F","Its {n} cards move to the default space.":"\u8FD9\u4E2A\u7A7A\u95F4\u91CC\u7684 {n} \u5F20\u5361\u7247\u4F1A\u79FB\u5230\u9ED8\u8BA4\u7A7A\u95F4\uFF0C\u4E0D\u4F1A\u4E22\u5931\u3002","Codex agent":"Codex \u6267\u884C\u8005","Codex runtime":"Codex \u8FD0\u884C\u65F6","Codex available":"Codex \u53EF\u7528","Codex missing":"\u672A\u68C0\u6D4B\u5230 Codex","Codex not logged in":"Codex \u672A\u767B\u5F55","ACP adapter missing":"\u7F3A\u5C11 ACP \u9002\u914D\u5668","Codex runtime error":"Codex \u8FD0\u884C\u65F6\u51FA\u9519","Not checked yet":"\u5C1A\u672A\u68C0\u6D4B","Checking\u2026":"\u68C0\u6D4B\u4E2D\u2026","Testing\u2026":"\u6D4B\u8BD5\u4E2D\u2026","Saving\u2026":"\u4FDD\u5B58\u4E2D\u2026",Recheck:"\u91CD\u65B0\u68C0\u6D4B","Test connection":"\u6D4B\u8BD5\u8FDE\u63A5","Connection OK":"\u8FDE\u63A5\u6210\u529F","Connection failed":"\u8FDE\u63A5\u5931\u8D25",Models:"\u6A21\u578B","Codex CLI path":"Codex CLI \u8DEF\u5F84","Auto-detect":"\u81EA\u52A8\u68C0\u6D4B","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"\u7559\u7A7A\u81EA\u52A8\u68C0\u6D4B\uFF1B\u6709\u503C\u65F6\u4F5C\u4E3A CODEX_PATH \u4F20\u7ED9\u9002\u914D\u5668\u3002","Default model":"\u9ED8\u8BA4\u6A21\u578B","Codex default":"Codex \u9ED8\u8BA4","Leave empty to use the Codex default model.":"\u7559\u7A7A\u4F7F\u7528 Codex \u9ED8\u8BA4\u6A21\u578B\u3002","Run permission":"\u8FD0\u884C\u6743\u9650","Read only":"\u53EA\u8BFB","Workspace write (recommended)":"\u5DE5\u4F5C\u533A\u53EF\u5199\uFF08\u63A8\u8350\uFF09","Full access":"\u5B8C\u5168\u8BBF\u95EE","Codex sandbox keeps runs inside the card workspace.":"Codex \u6C99\u7BB1\u628A\u8FD0\u884C\u9650\u5236\u5728\u5361\u7247\u5DE5\u4F5C\u533A\u5185\u3002","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"\u5B8C\u5168\u8BBF\u95EE\u4F1A\u8BA9 Codex \u8131\u79BB\u5DE5\u4F5C\u533A\u6C99\u7BB1\uFF0C\u4EC5\u5BF9\u53EF\u4FE1\u7684\u5361\u4F7F\u7528\u3002","Auto-approve tool calls":"\u81EA\u52A8\u786E\u8BA4\u5DE5\u5177\u8C03\u7528","Unattended cards need this. The Codex sandbox still applies.":"\u65E0\u4EBA\u503C\u5B88\u7684\u5361\u9700\u8981\u5B83\uFF1BCodex \u6C99\u7BB1\u4ECD\u7136\u751F\u6548\u3002",Advanced:"\u9AD8\u7EA7","ACP adapter command":"ACP \u9002\u914D\u5668\u547D\u4EE4","Leave empty to use npx or a codex-acp already on PATH.":"\u7559\u7A7A\u5219\u7528 npx \u6216 PATH \u91CC\u5DF2\u6709\u7684 codex-acp\u3002","Installed at":"\u5B89\u88C5\u4F4D\u7F6E",Version:"\u7248\u672C",Login:"\u767B\u5F55","ACP adapter":"ACP \u9002\u914D\u5668","Codex config saved":"Codex \u914D\u7F6E\u5DF2\u4FDD\u5B58","No response from the host":"\u5BBF\u4E3B\u6CA1\u6709\u54CD\u5E94","Could not save":"\u4FDD\u5B58\u5931\u8D25",Executor:"\u6267\u884C\u8005","DSH session":"DSH \u4F1A\u8BDD","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"\u901A\u8FC7 ACP \u8C03\u7528\u672C\u673A Codex CLI\u3002","Open the agent settings to check Codex.":"\u6253\u5F00 agent \u8BBE\u7F6E\u68C0\u67E5 Codex\u3002","Codex runs this card over ACP in its workspace. Automation still works.":"Codex \u4F1A\u5728\u5DE5\u4F5C\u533A\u91CC\u901A\u8FC7 ACP \u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u81EA\u52A8\u5316\u7167\u5E38\u751F\u6548\u3002","DSH runs this card in a session it owns.":"DSH \u4F1A\u4E3A\u8FD9\u5F20\u5361\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u6267\u884C\u3002","Stop the run before switching executor.":"\u5148\u505C\u6B62\u6267\u884C\uFF0C\u624D\u80FD\u5207\u6362\u6267\u884C\u8005\u3002","Executor updated":"\u6267\u884C\u8005\u5DF2\u66F4\u65B0","Dispatched to Codex":"\u5DF2\u6D3E\u53D1\u7ED9 Codex","Stopped the Codex run":"\u5DF2\u505C\u6B62 Codex \u8FD0\u884C","Codex run":"Codex \u8FD0\u884C","No Codex run yet.":"\u8FD8\u6CA1\u6709 Codex \u8FD0\u884C\u3002","Codex starts in this workspace when you run the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u8C03\u7528 Codex\u3002",Today:"\u4ECA\u5929","Last 7 days":"\u6700\u8FD1 7 \u5929","Last 30 days":"\u6700\u8FD1 30 \u5929","Filter done by date":"\u6309\u5B8C\u6210\u65E5\u671F\u7B5B\u9009","No done cards match this filter":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u5DF2\u5B8C\u6210\u5361\u7247","Run todo in order":"\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E","Run todo in order?":"\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E\uFF1F","This runs the {n} todo cards in this space from top to bottom.":"\u4F1A\u6309\u4ECE\u4E0A\u5230\u4E0B\u7684\u987A\u5E8F\u6267\u884C\u5F53\u524D\u7A7A\u95F4\u7684 {n} \u5F20\u5F85\u529E\u5361\u3002","Finished cards move to Done; failed cards stay in review.":"\u8DD1\u5B8C\u7684\u5361\u81EA\u52A8\u8FDB\u300C\u5DF2\u5B8C\u6210\u300D\uFF0C\u51FA\u9519\u7684\u5361\u7559\u5728\u300C\u5F85\u9A8C\u6536\u300D\u3002",Start:"\u5F00\u59CB","Stop the queue":"\u505C\u6B62\u961F\u5217","Queue {done}/{total}":"\u6267\u884C\u4E2D {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"\u6309\u4ECE\u4E0A\u5230\u4E0B\u7684\u987A\u5E8F\u6267\u884C {n} \u5F20\u5F85\u529E\u5361\uFF0C\u6210\u529F\u7684\u5361\u81EA\u52A8\u8FDB\u5165\u5DF2\u5B8C\u6210\u3002","Add todo cards to run them in order.":"\u5F85\u529E\u91CC\u6709\u5361\u7247\u540E\u5C31\u80FD\u6309\u987A\u5E8F\u6267\u884C\u3002","Scheduled cards are not part of the queue.":"\u5B9A\u65F6\u4EFB\u52A1\u5361\u4E0D\u8FDB\u5165\u961F\u5217\uFF0C\u7531\u5404\u81EA\u7684\u5B9A\u65F6\u89C4\u5219\u6267\u884C\u3002","Queue started: {n} cards":"\u5DF2\u5F00\u59CB\u6267\u884C {n} \u5F20\u5F85\u529E\u5361","Queue stopped; the running card finishes first":"\u961F\u5217\u5DF2\u505C\u6B62\uFF0C\u6B63\u5728\u6267\u884C\u7684\u5361\u4F1A\u8DD1\u5B8C","Queue finished":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5","Queue finished, but some cards need review":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5\uFF0C\u4F46\u6709\u5361\u7247\u6CA1\u8DD1\u6210\u529F\uFF0C\u7559\u5728\u5F85\u9A8C\u6536",Calendar:"\u65E5\u5386",View:"\u89C6\u56FE","New event":"\u65B0\u5EFA\u65E5\u7A0B","Edit event":"\u7F16\u8F91\u65E5\u7A0B",Event:"\u65E5\u7A0B","Event title":"\u65E5\u7A0B\u6807\u9898",Date:"\u65E5\u671F","Start time":"\u5F00\u59CB","End time":"\u7ED3\u675F","This week":"\u672C\u5468","Previous week":"\u4E0A\u4E00\u5468","Next week":"\u4E0B\u4E00\u5468","{n} events this week":"\u672C\u5468 {n} \u4E2A\u65E5\u7A0B","Create task":"\u521B\u5EFA\u4E3A\u4EFB\u52A1",Task:"\u4EFB\u52A1","Open task":"\u6253\u5F00\u4EFB\u52A1","Linked task":"\u5173\u8054\u4EFB\u52A1","Create a task as well":"\u540C\u65F6\u521B\u5EFA\u4E3A\u4EFB\u52A1","The task is added to the todo column of {space}.":"\u4EFB\u52A1\u4F1A\u52A0\u5230\u300C{space}\u300D\u7684\u5F85\u529E\u3002","Event created":"\u65E5\u7A0B\u5DF2\u521B\u5EFA","Event updated":"\u65E5\u7A0B\u5DF2\u66F4\u65B0","Event deleted":"\u65E5\u7A0B\u5DF2\u5220\u9664","Task created from event":"\u5DF2\u521B\u5EFA\u4EFB\u52A1","Delete this event?":"\u5220\u9664\u8FD9\u6761\u65E5\u7A0B\uFF1F","End time must be after start time.":"\u7ED3\u675F\u65F6\u95F4\u8981\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4\u3002","Event title is required.":"\u8BF7\u586B\u5199\u65E5\u7A0B\u6807\u9898\u3002","Event not found.":"\u65E5\u7A0B\u4E0D\u5B58\u5728\u3002","Any details for this event.":"\u8865\u5145\u8FD9\u4EF6\u4E8B\u7684\u7EC6\u8282\u3002","Create event":"\u521B\u5EFA\u65E5\u7A0B","Delete event":"\u5220\u9664\u65E5\u7A0B","Click an empty slot to add an event.":"\u70B9\u7A7A\u767D\u65F6\u6BB5\u5373\u53EF\u65B0\u5EFA\u65E5\u7A0B\u3002","What is this about?":"\u8FD9\u4EF6\u4E8B\u662F\u4EC0\u4E48\uFF1F"},Aa={"Task board":"Task board",Todo:"Todo","In progress":"In progress","In review":"In review",Done:"Done","New task":"New task","Search cards":"Search cards",All:"All",Active:"Active","To review":"To review","Clear done":"Clear done","No cards yet":"No cards yet","Drop here":"Drop here","Add a task":"Add a task",Run:"Run",Stop:"Stop","Open session":"Open session",Accept:"Accept","Mark done":"Mark done","Back to todo":"Back to todo",Rerun:"Rerun",Delete:"Delete",Cancel:"Cancel",Create:"Create task",Save:"Save",Title:"Title",Rename:"Rename","Title updated":"Title updated","What needs to happen?":"What needs to happen?",Notes:"Notes","Any details, links, or acceptance criteria.":"Any details, links, or acceptance criteria.",Tag:"Tag",Column:"Column",Status:"Status","Status updated":"Status updated","Done pauses the automation; moving the card out resumes it.":"Done pauses the automation; moving the card out resumes it.",Progress:"Progress",Queued:"Queued",Thinking:"Thinking","Running {name}":"Running {name}","Writing result":"Writing result","Waiting for review":"Waiting for review","Run failed":"Run failed",Stopped:"Stopped","No session yet":"No session yet","Latest result":"Latest result","No result yet.":"No result yet.","A session is created the first time you run this card.":"A session is created the first time you run this card.","From a session":"From a session",Session:"Session",Workspace:"Workspace","Default directory":"Default directory","Removed workspace":"removed","Workspace updated":"Workspace updated","A new session starts in this workspace when you start the card.":"A new session starts in this workspace when you start the card.","Scheduled runs start here too.":"Scheduled runs start here too.","Delete this card?":"Delete this card?","Card deleted":"Card deleted","Card added":"Card added","Dispatched to its session":"Dispatched to its session","Stopped the run":"Stopped the run","Card accepted":"Card accepted","Accept this run":"Accept this run","Accepted, back to todo":"Accepted, back to todo","Done cards cleared":"Done cards cleared","Just now":"Just now","{n}m ago":"{n}m ago","{n}h ago":"{n}h ago","{n}d ago":"{n}d ago","Today is {date}":"Today is {date}","{n} running":"{n} running","{n} to review":"{n} to review","Task board overview":"Task board overview","Nothing matches this filter.":"Nothing matches this filter.","Run this card now":"Run this card now",Details:"Details",Close:"Close",Created:"Created",Updated:"Updated",Steps:"Steps","Session {id}":"Session {id}","{n} cards":"{n} cards",Description:"Description","Edit description":"Edit description","Add description":"Add description","No description yet.":"No description yet.","Description updated":"Description updated","Insert image":"Insert image","Uploading image\u2026":"Uploading image\u2026","Paste or drop an image here.":"Paste or drop an image here.","Image inserted":"Image inserted","Image upload failed":"Image upload failed","Images must be PNG, JPEG, GIF or WebP.":"Images must be PNG, JPEG, GIF or WebP.","Images must be 8 MB or smaller.":"Images must be 8 MB or smaller.","The description is too long to add an image.":"The description is too long to add an image.",Image:"Image","Delete twice to confirm":"Click again to delete","Could not reach the board":"Could not reach the board",Retry:"Retry","Loading board\u2026":"Loading board\u2026","No tasks":"No tasks",Automation:"Automation",Off:"Off","On a schedule":"On a schedule",Hourly:"Hourly",Daily:"Daily",Weekly:"Weekly",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Sun:"Sun",Days:"Days",Minute:"Minute",Time:"Time","Every hour at :{minute}":"Every hour at :{minute}","Daily at {time}":"Daily at {time}","Weekly on {days} at {time}":"Weekly on {days} at {time}","Custom schedule":"Custom schedule",Scheduled:"Scheduled","The card runs on its own and lands in review with the latest result.":"The card runs on its own and lands in review with the latest result.",Paused:"Paused",Pause:"Pause",Resume:"Resume","Edit rule":"Edit rule","Remove automation":"Remove automation","Next run":"Next run","Last run":"Last run","No upcoming run":"No upcoming run","Not run yet":"Not run yet","This card only runs when you start it.":"This card only runs when you start it.","Make it automatic":"Make it automatic","Automation updated":"Automation updated","Automation resumed":"Automation resumed","Automation paused":"Automation paused","Automation removed":"Automation removed","Default space":"Default space","Switch space":"Switch space",Spaces:"Spaces","Space name":"Space name","New space":"New space","Create space":"Create space","Delete space":"Delete space","e.g. Work":"e.g. Work","Cards in different spaces stay separate.":"Cards in different spaces stay separate; switching shows only that space.","Space created":"Space created","Space deleted":"Space deleted","Delete the space {name}?":"Delete the space {name}?","Its {n} cards move to the default space.":"Its {n} cards move to the default space.","Codex agent":"Codex agent","Codex runtime":"Codex runtime","Codex available":"Codex available","Codex missing":"Codex missing","Codex not logged in":"Codex not logged in","ACP adapter missing":"ACP adapter missing","Codex runtime error":"Codex runtime error","Not checked yet":"Not checked yet","Checking\u2026":"Checking\u2026","Testing\u2026":"Testing\u2026","Saving\u2026":"Saving\u2026",Recheck:"Recheck","Test connection":"Test connection","Connection OK":"Connection OK","Connection failed":"Connection failed",Models:"Models","Codex CLI path":"Codex CLI path","Auto-detect":"Auto-detect","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.","Default model":"Default model","Codex default":"Codex default","Leave empty to use the Codex default model.":"Leave empty to use the Codex default model.","Run permission":"Run permission","Read only":"Read only","Workspace write (recommended)":"Workspace write (recommended)","Full access":"Full access","Codex sandbox keeps runs inside the card workspace.":"Codex sandbox keeps runs inside the card workspace.","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.","Auto-approve tool calls":"Auto-approve tool calls","Unattended cards need this. The Codex sandbox still applies.":"Unattended cards need this. The Codex sandbox still applies.",Advanced:"Advanced","ACP adapter command":"ACP adapter command","Leave empty to use npx or a codex-acp already on PATH.":"Leave empty to use npx or a codex-acp already on PATH.","Installed at":"Installed at",Version:"Version",Login:"Login","ACP adapter":"ACP adapter","Codex config saved":"Codex config saved","No response from the host":"No response from the host","Could not save":"Could not save",Executor:"Executor","DSH session":"DSH session","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"Runs over ACP with the local Codex CLI.","Open the agent settings to check Codex.":"Open the agent settings to check Codex.","Codex runs this card over ACP in its workspace. Automation still works.":"Codex runs this card over ACP in its workspace. Automation still works.","DSH runs this card in a session it owns.":"DSH runs this card in a session it owns.","Stop the run before switching executor.":"Stop the run before switching executor.","Executor updated":"Executor updated","Dispatched to Codex":"Dispatched to Codex","Stopped the Codex run":"Stopped the Codex run","Codex run":"Codex run","No Codex run yet.":"No Codex run yet.","Codex starts in this workspace when you run the card.":"Codex starts in this workspace when you run the card.",Today:"Today","Last 7 days":"Last 7 days","Last 30 days":"Last 30 days","Filter done by date":"Filter done by date","No done cards match this filter":"No done cards match this filter","Run todo in order":"Run todo in order","Run todo in order?":"Run todo in order?","This runs the {n} todo cards in this space from top to bottom.":"This runs the {n} todo cards in this space from top to bottom.","Finished cards move to Done; failed cards stay in review.":"Finished cards move to Done; failed cards stay in review.",Start:"Start","Stop the queue":"Stop the queue","Queue {done}/{total}":"Queue {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"Run {n} todo cards from top to bottom; finished cards go to Done.","Add todo cards to run them in order.":"Add todo cards to run them in order.","Scheduled cards are not part of the queue.":"Scheduled cards are not part of the queue.","Queue started: {n} cards":"Queue started: {n} cards","Queue stopped; the running card finishes first":"Queue stopped; the running card finishes first","Queue finished":"Queue finished","Queue finished, but some cards need review":"Queue finished, but some cards need review",Calendar:"Calendar",View:"View","New event":"New event","Edit event":"Edit event",Event:"Event","Event title":"Event title",Date:"Date","Start time":"Start","End time":"End","This week":"This week","Previous week":"Previous week","Next week":"Next week","{n} events this week":"{n} events this week","Create task":"Create task",Task:"Task","Open task":"Open task","Linked task":"Linked task","Create a task as well":"Create a task as well","The task is added to the todo column of {space}.":"The task is added to the todo column of {space}.","Event created":"Event created","Event updated":"Event updated","Event deleted":"Event deleted","Task created from event":"Task created from event","Delete this event?":"Delete this event?","End time must be after start time.":"End time must be after start time.","Event title is required.":"Event title is required.","Event not found.":"Event not found.","Any details for this event.":"Any details for this event.","Create event":"Create event","Delete event":"Delete event","Click an empty slot to add an event.":"Click an empty slot to add an event.","What is this about?":"What is this about?"},se=null;function rt(e){se=e}function ot(e){return e.locale.register(ke,{en:Aa,zh:We,"zh-CN":We,"zh-TW":We})}function st(){return se}function Ne(){return nt.default.useSyncExternalStore(e=>se.locale.subscribe(e),()=>se.locale.getLocale().id,()=>"en"),se.locale.bind(ke)}function Y(){try{return se?.locale?.getLocale?.().id||"en"}catch{return"en"}}function me(e,a){if(!e)return"";let n=Math.max(0,Date.now()-e),r=Math.floor(n/6e4);if(r<1)return a("Just now");if(r<60)return a("{n}m ago",{n:r});let o=Math.floor(r/60);return o<24?a("{n}h ago",{n:o}):a("{n}d ago",{n:Math.floor(o/24)})}function Ce(e,a){if(!e)return"";try{return new Intl.DateTimeFormat(a||Y(),{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return new Date(e).toLocaleString()}}function Ta(e,a=Date.now()){if(e==="all")return null;let n=new Date(a);if(n.setHours(0,0,0,0),e==="today")return n.getTime();let r=e==="30d"?29:6;return n.setDate(n.getDate()-r),n.getTime()}function it(e,a,n=Date.now()){let r=Ta(a,n);return r===null?!0:Number(e?.finishedAt||e?.updatedAt||0)>=r}var i=G(require("react"),1);var ct=G(require("react"),1),dt="/task-board",pt=["todo","doing","review","done"],Z="default",ut="task-board:view";function Ia(){try{return localStorage.getItem(ut)==="calendar"?"calendar":"board"}catch{return"board"}}var O={tasks:[],events:[],columns:pt,revision:-1,stamp:"",loaded:!1,error:null,view:Ia(),filter:"all",query:"",doneRange:"7d",dialog:null,detailId:null,toast:null,dragging:null,spaces:[],activeSpaceId:"",spacesRevision:"",workspaces:[],defaultWorkspacePath:"",workspacesRevision:"",agent:null,agentRevision:""},Oe=new Set;function lt(){return O}function M(e){O={...O,...typeof e=="function"?e(O):e},Oe.forEach(a=>a())}function Ra(e){return Oe.add(e),()=>Oe.delete(e)}function Q(){return ct.default.useSyncExternalStore(Ra,lt,lt)}async function mt(e,a){let n=await fetch(dt+e,{cache:"no-store",...a,headers:{...a?.body?{"content-type":"application/json"}:{},...a?.headers||{}}}),r=await n.json().catch(()=>({}));if(!n.ok)throw new Error(r?.error||`HTTP ${n.status}`);return r}var bt=8*1024*1024;async function gt(e){let a=await fetch(dt+"/image",{method:"POST",cache:"no-store",body:e}),n=await a.json().catch(()=>({}));if(!a.ok||!n?.url)throw new Error(n?.error||`HTTP ${a.status}`);return n}function N(e,{error:a=!1}={}){M({toast:{text:e,error:a,key:Date.now()}})}async function Se(){try{let e=await mt("/state"),a=e?.revision??0,n=`${a}:${e?.schedulesRevision??""}:${e?.workspacesRevision??""}:${e?.spacesRevision??""}:${e?.agentRevision??""}`;return O.loaded&&n===O.stamp&&!O.error||M({tasks:Array.isArray(e?.tasks)?e.tasks:[],events:Array.isArray(e?.events)?e.events:[],columns:Array.isArray(e?.columns)&&e.columns.length?e.columns:pt,spaces:Array.isArray(e?.spaces)?e.spaces:[],activeSpaceId:typeof e?.activeSpaceId=="string"?e.activeSpaceId:"",spacesRevision:typeof e?.spacesRevision=="string"?e.spacesRevision:"",workspaces:Array.isArray(e?.workspaces)?e.workspaces:[],defaultWorkspacePath:typeof e?.defaultWorkspacePath=="string"?e.defaultWorkspacePath:"",workspacesRevision:typeof e?.workspacesRevision=="string"?e.workspacesRevision:"",agent:e?.agent??null,agentRevision:typeof e?.agentRevision=="string"?e.agentRevision:"",revision:a,stamp:n,loaded:!0,error:null}),!0}catch(e){return M({loaded:!0,error:e?.message||String(e)}),!1}}async function $(e,a={},{soft:n=!1}={}){try{let r=await mt("/op",{method:"POST",body:JSON.stringify({op:e,...a})});if(r?.state){let o=r.state.revision??O.revision;M({tasks:Array.isArray(r.state.tasks)?r.state.tasks:O.tasks,events:Array.isArray(r.state.events)?r.state.events:O.events,spaces:Array.isArray(r.state.spaces)?r.state.spaces:O.spaces,activeSpaceId:typeof r.state.activeSpaceId=="string"?r.state.activeSpaceId:O.activeSpaceId,spacesRevision:typeof r.state.spacesRevision=="string"?r.state.spacesRevision:O.spacesRevision,workspaces:Array.isArray(r.state.workspaces)?r.state.workspaces:O.workspaces,defaultWorkspacePath:typeof r.state.defaultWorkspacePath=="string"?r.state.defaultWorkspacePath:O.defaultWorkspacePath,workspacesRevision:typeof r.state.workspacesRevision=="string"?r.state.workspacesRevision:O.workspacesRevision,agent:r.state.agent??O.agent,agentRevision:typeof r.state.agentRevision=="string"?r.state.agentRevision:O.agentRevision,revision:o,stamp:`${o}:${r.state.schedulesRevision??""}:${r.state.workspacesRevision??""}:${r.state.spacesRevision??""}:${r.state.agentRevision??""}`,loaded:!0,error:null})}if(!r?.ok){if(n)return r;throw new Error(r?.error||"\u64CD\u4F5C\u5931\u8D25")}return r}catch(r){return N(r?.message||String(r),{error:!0}),null}}var D={add:e=>$("add",e),update:(e,a)=>$("update",{id:e,...a}),move:(e,a)=>$("move",{id:e,column:a}),reorder:(e,a,n="before")=>$("reorder",{id:e,targetId:a||null,position:n}),dispatch:e=>$("dispatch",{id:e}),stop:e=>$("stop",{id:e}),accept:e=>$("accept",{id:e}),remove:e=>$("remove",{id:e}),addEvent:e=>$("addEvent",e),updateEvent:(e,a)=>$("updateEvent",{id:e,...a}),removeEvent:e=>$("removeEvent",{id:e}),eventToTask:(e,a)=>$("eventToTask",{id:e,...a?{spaceId:a}:{}}),clearDone:e=>$("clearDone",e?{spaceId:e}:{}),startQueue:e=>$("startQueue",e?{spaceId:e}:{}),stopQueue:e=>$("stopQueue",e?{spaceId:e}:{}),addSpace:e=>$("addSpace",{name:e}),removeSpace:e=>$("removeSpace",{id:e}),selectSpace:e=>$("selectSpace",{id:e}),detectAgent:()=>$("agentDetect",{},{soft:!0}),testAgent:()=>$("agentTest",{},{soft:!0}),saveAgent:e=>$("agentSave",{config:e},{soft:!0})};function ft(e){let a=e==="calendar"?"calendar":"board";if(O.view!==a){M({view:a});try{localStorage.setItem(ut,a)}catch{}}}async function ht(e){return!e||O.activeSpaceId===e?null:(M({detailId:null}),D.selectSpace(e))}function xt(e){M({filter:e})}function qe(e){M({query:e})}function vt(e){M({doneRange:e})}function Be(e="todo"){M({dialog:{kind:"task",column:e}})}function De(e={}){M({dialog:{kind:"event",eventId:null,prefill:e}})}function He(e){M({dialog:{kind:"event",eventId:e}})}function yt(){M({dialog:{kind:"space"}})}function wt(e){M({dialog:{kind:"remove-space",id:e}})}function Et(){M({dialog:{kind:"agent"}})}function B(){M({dialog:null})}function ie(e){M({detailId:e})}function le(){M({detailId:null})}var Ae=e=>String(e).padStart(2,"0");function Qe(e=new Date){let a=e instanceof Date?e:new Date(e);return Number.isNaN(a.getTime())?"":`${a.getFullYear()}-${Ae(a.getMonth()+1)}-${Ae(a.getDate())}`}function ce(e){let a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof e=="string"?e.trim():"");if(!a)return null;let n=Number(a[1]),r=Number(a[2]),o=Number(a[3]),l=new Date(n,r-1,o);return l.getFullYear()!==n||l.getMonth()!==r-1||l.getDate()!==o?null:l}function _e(e,a){let n=ce(e);return n?(n.setDate(n.getDate()+(Number(a)||0)),Qe(n)):""}function za(e){let a=ce(e);return a?(a.setDate(a.getDate()-(a.getDay()+6)%7),Qe(a)):""}function be(e){let a=za(e);return a?Array.from({length:7},(n,r)=>_e(a,r)):[]}function V(e=new Date){return Qe(e)}function kt(e,a=30){let n=Number(e),r=Number(a)>0?Number(a):30;return Number.isFinite(n)?Math.max(0,Math.min(1440-r,Math.floor(n/r)*r)):0}function Nt(e,a){return Array.isArray(e)?e.filter(n=>n&&n.date===a&&Number.isFinite(Number(n.start))&&Number.isFinite(Number(n.end))).slice().sort((n,r)=>Number(n.start)-Number(r.start)||Number(n.end)-Number(r.end)||(Number(n.createdAt)||0)-(Number(r.createdAt)||0)):[]}function Ct(e){let a=(Array.isArray(e)?e:[]).filter(g=>g&&Number.isFinite(Number(g.start))&&Number.isFinite(Number(g.end))).slice().sort((g,c)=>Number(g.start)-Number(c.start)||Number(g.end)-Number(c.end)||(Number(g.createdAt)||0)-(Number(c.createdAt)||0)),n=[],r=[],o=-1,l=()=>{if(!r.length)return;let g=n.length,c=[];for(let u of r){let m=c.findIndex(p=>p<=u.start);m===-1?(m=c.length,c.push(u.end)):c[m]=Math.max(c[m],u.end),n.push({event:u,column:m,columns:c.length})}for(let u=g;u<n.length;u+=1)n[u].columns=c.length;r=[],o=-1};for(let g of a)r.length&&g.start>=o&&l(),r.push(g),o=Math.max(o,g.end);return l(),n}function St(e){let a=Number(e);return!Number.isFinite(a)||a<=0?48:Math.max(38,Math.min(56,a/16))}function ee(e){let a=Number(e);if(!Number.isFinite(a))return"";let n=Math.max(0,Math.min(1440,Math.round(a)));return`${Ae(Math.floor(n/60))}:${Ae(n%60)}`}function je(e){let a=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(typeof e=="string"?e.trim():"");return a?Number(a[1])*60+Number(a[2]):null}function Dt(e,a="zh-CN"){if(!Array.isArray(e)||!e.length)return"";let n=ce(e[0]),r=ce(e[e.length-1]);if(!n||!r)return"";try{let o=new Intl.DateTimeFormat(a,{...n.getFullYear()===r.getFullYear()?{}:{year:"numeric"},month:"short",day:"numeric"});return`${o.format(n)} \u2013 ${o.format(r)}`}catch{return`${e[0]} \u2013 ${e[e.length-1]}`}}function Ue(e,a="zh-CN"){let n=ce(e);if(!n)return"";try{return new Intl.DateTimeFormat(a,{weekday:"short"}).format(n)}catch{return""}}function At(e){let a=ce(e);return a?`${a.getMonth()+1}/${a.getDate()}`:""}var P=G(require("react"),1);var b=G(require("react"),1);function q({size:e=16,strokeWidth:a=1.9,children:n,...r}){return b.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...r},n)}var te=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M12 5v14M5 12h14"})),Te=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M8 5.5v13l11-6.5-11-6.5z",fill:"currentColor",stroke:"none"})),Ke=e=>b.default.createElement(q,e,b.default.createElement("rect",{x:7,y:7,width:10,height:10,rx:2,fill:"currentColor",stroke:"none"})),de=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M5 12.5l4.2 4.2L19 7"})),ge=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M4 7h16"}),b.default.createElement("path",{d:"M10 4h4l1 3H9l1-3z"}),b.default.createElement("path",{d:"M6.5 7l.8 12.2A1.8 1.8 0 009.1 21h5.8a1.8 1.8 0 001.8-1.8L17.5 7"}),b.default.createElement("path",{d:"M10 11v6M14 11v6"})),fe=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M14 4h6v6"}),b.default.createElement("path",{d:"M20 4l-9 9"}),b.default.createElement("path",{d:"M18 14v4.5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6H10"})),Tt=e=>b.default.createElement(q,e,b.default.createElement("circle",{cx:11,cy:11,r:6.5}),b.default.createElement("path",{d:"M16 16l4 4"})),he=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));var Ie=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M20 12a8 8 0 10-3.2 6.4L20 20l-1.1-3.4A7.9 7.9 0 0020 12z"})),It=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M3.5 7.5a2 2 0 012-2h3.2l1.8 2h6.5a2 2 0 012 2v8a2 2 0 01-2 2h-11.5a2 2 0 01-2-2v-10z"})),Re=e=>b.default.createElement(q,e,b.default.createElement("circle",{cx:12,cy:12,r:8.5}),b.default.createElement("path",{d:"M12 7.5V12l3 2"})),Rt=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z"}),b.default.createElement("path",{d:"M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"})),Ge=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M9 6l6 6-6 6"})),zt=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M15 6l-6 6 6 6"}));var Mt=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M12 3.6l8.4 4.2-8.4 4.2-8.4-4.2 8.4-4.2z"}),b.default.createElement("path",{d:"M4.2 12l7.8 3.9 7.8-3.9"}),b.default.createElement("path",{d:"M4.2 16.2l7.8 3.9 7.8-3.9"})),Pt=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M4.5 19.5h4L19 9a2.1 2.1 0 000-3l-1-1a2.1 2.1 0 00-3 0L4.5 15.5v4z"}),b.default.createElement("path",{d:"M13.8 6.2l4 4"})),ze=e=>b.default.createElement(q,e,b.default.createElement("path",{d:"M20 11a8 8 0 10-2.6 6.3"}),b.default.createElement("path",{d:"M20 5v6h-6"})),xe=e=>b.default.createElement(q,e,b.default.createElement("rect",{x:4,y:8,width:16,height:11,rx:3.4}),b.default.createElement("path",{d:"M12 4.2v3.8"}),b.default.createElement("circle",{cx:9.2,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),b.default.createElement("circle",{cx:14.8,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),b.default.createElement("path",{d:"M9.6 16.1h4.8"})),Lt=e=>b.default.createElement(q,e,b.default.createElement("rect",{x:3.5,y:4.5,width:17,height:15,rx:3.2}),b.default.createElement("circle",{cx:8.8,cy:9.8,r:1.5}),b.default.createElement("path",{d:"M5 17.2l4.6-4.4 3.1 2.9 2.5-2.2 3.8 3.5"}));function $t({size:e=22,active:a=!1}){return b.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a?2.1:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},b.default.createElement("rect",{x:3,y:4,width:18,height:16,rx:3.4}),b.default.createElement("path",{d:"M8.2 8.2v7.6M12 8.2v4.6M15.8 8.2v5.6"}))}function Ft({size:e=26}){return b.default.createElement("span",{className:"tb-avatar",style:{width:e,height:e},"aria-hidden":"true"},b.default.createElement("svg",{width:e*.58,height:e*.58,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},b.default.createElement("path",{d:"M12 4l1.7 4.6L18 10.3l-4.3 1.7L12 16.6l-1.7-4.6L6 10.3l4.3-1.7L12 4z"})))}function j({icon:e,label:a,onClick:n,disabled:r=!1,tone:o="",className:l=""}){return P.default.createElement("button",{type:"button",className:`tb-iconbtn ${o?`is-${o}`:""} ${l}`.trim(),onClick:g=>{g.stopPropagation(),n?.(g)},disabled:r,title:a,"aria-label":a},P.default.createElement(e,{size:16}))}function Wt({value:e=0,segments:a=10}){let n=Math.round(Math.max(0,Math.min(100,e))/100*a);return P.default.createElement("div",{className:"tb-dots",role:"img","aria-label":`${e}%`},Array.from({length:a},(r,o)=>P.default.createElement("span",{key:o,className:o<n?"is-on":""})))}function Ot({column:e,label:a,accent:n}){return P.default.createElement("span",{className:"tb-status",style:n?{"--tb-accent":n}:void 0},P.default.createElement("i",null),a)}function U({title:e,titleNode:a,actions:n,onEscape:r,onClose:o,children:l,footer:g,width:c=480,side:u=!1}){let m=Ne(),p=P.default.useId();return P.default.useEffect(()=>{let d=x=>{x.key==="Escape"&&(x.stopPropagation(),(r||o)())};return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[o,r]),P.default.createElement("div",{className:u?"tb-scrim is-side":"tb-scrim",onPointerDown:d=>{d.target===d.currentTarget&&o()}},P.default.createElement("div",{className:u?"tb-sheet":"tb-dialog",role:"dialog","aria-modal":"true",...a?{"aria-label":String(e||"")}:{"aria-labelledby":p},style:{width:u?void 0:c}},P.default.createElement("header",{className:"tb-dialog-head"},a||P.default.createElement("h2",{id:p},e),n?P.default.createElement("div",{className:"tb-dialog-head-actions"},n):null,P.default.createElement(j,{icon:he,label:m("Close"),onClick:o})),P.default.createElement("div",{className:"tb-dialog-body"},l),g?P.default.createElement("footer",{className:"tb-dialog-foot"},g):null))}function qt({toast:e,onClose:a}){let n=P.default.useRef(a);return n.current=a,P.default.useEffect(()=>{if(!e)return;let r=setTimeout(()=>n.current(),e.error?4200:2600);return()=>clearTimeout(r)},[e]),e?P.default.createElement("div",{className:`tb-toast ${e.error?"is-error":""}`,role:"status",key:e.key},e.error?null:P.default.createElement(de,{size:15}),P.default.createElement("span",null,e.text)):null}var Bt=8;function Ma({t:e,event:a,hourHeight:n,column:r,columns:o,linked:l}){let g=Q(),[c,u]=i.default.useState(!1),m=(a.end-a.start)/60*n,p=a.start/60*n,d=m<44||o>1,x=async k=>{if(k.stopPropagation(),c)return;if(l){ie(a.taskId);return}u(!0);let A=await D.eventToTask(a.id);u(!1),A&&N(e("Task created from event"))},C=l&&g.tasks.find(k=>k.id===a.taskId)?.title||"";return i.default.createElement("div",{className:`tb-cal-event ${l?"is-task":""} ${d?"is-compact":""}`,style:{top:`${p}px`,height:`${m}px`,left:`calc(${r/o*100}% + 3px)`,width:`calc(${100/o}% - 6px)`},role:"button",tabIndex:0,title:C?`${a.title} \xB7 ${e("Linked task")}\uFF1A${C}`:`${a.title} \xB7 ${ee(a.start)}\u2013${ee(a.end)}`,onClick:k=>{k.stopPropagation(),He(a.id)},onKeyDown:k=>{k.target===k.currentTarget&&(k.key!=="Enter"&&k.key!==" "||(k.preventDefault(),k.stopPropagation(),He(a.id)))}},i.default.createElement("div",{className:"tb-cal-event-main"},i.default.createElement("div",{className:"tb-cal-event-title"},a.title),i.default.createElement("div",{className:"tb-cal-event-time"},`${ee(a.start)} \u2013 ${ee(a.end)}`),l&&!d?i.default.createElement("span",{className:"tb-cal-event-chip"},`\u2713 ${e("Linked task")}`):null),i.default.createElement("button",{type:"button",className:`tb-cal-event-act ${l?"is-task":""}`,title:e(l?"Open task":"Create task"),"aria-label":e(l?"Open task":"Create task"),disabled:c,onClick:x},i.default.createElement(l?fe:te,{size:11}),i.default.createElement("span",{className:"tb-cal-event-act-label"},e(l?"Open task":"Task"))))}function Pa(e){return e.getHours()*60+e.getMinutes()}function Ht({t:e,week:a}){let n=Q(),r=i.default.useRef(null),[o,l]=i.default.useState(48),[g,c]=i.default.useState(()=>new Date),u=i.default.useRef(Bt*60),m=i.default.useRef(!1),p=i.default.useRef(!1),d=i.default.useMemo(()=>Array.isArray(a)&&a.length===7?a:be(a),[a]),x=V(g),C=Array.isArray(n.events)?n.events:[];i.default.useLayoutEffect(()=>{let w=r.current;if(!w)return;let v=()=>{let S=St(w.clientHeight);p.current=!0,l(s=>Math.abs(s-S)<.5?s:S)};v();let y=new ResizeObserver(v);return y.observe(w),()=>y.disconnect()},[]),i.default.useEffect(()=>{let w=setInterval(()=>c(new Date),6e4);return()=>clearInterval(w)},[]),i.default.useLayoutEffect(()=>{let w=r.current;if(!w||!p.current)return;let v=m.current?u.current:Bt*60;w.scrollTop=v/60*o,u.current=v,m.current=!0},[o]);let k=i.default.useCallback(()=>{let w=r.current;w&&(u.current=Math.max(0,Math.min(1440,w.scrollTop/o*60)))},[o]),A=w=>Ct(Nt(C,w)),z=i.default.useMemo(()=>new Map(n.tasks.map(w=>[w.id,w])),[n.tasks]),W=Pa(g);return i.default.createElement("div",{className:"tb-cal-wrap"},i.default.createElement("div",{className:"tb-cal"},i.default.createElement("div",{className:"tb-cal-head"},i.default.createElement("div",{"aria-hidden":"true"}),d.map(w=>i.default.createElement("div",{key:w,className:`tb-cal-dayhead ${w===x?"is-today":""}`},i.default.createElement("span",{className:"tb-cal-wd"},w===x?`${Ue(w,Y())} \xB7 ${e("Today")}`:Ue(w,Y())),i.default.createElement("span",{className:"tb-cal-dn"},At(w))))),i.default.createElement("div",{className:"tb-cal-body",ref:r,onScroll:k},i.default.createElement("div",{className:"tb-cal-grid",style:{height:`${24*o}px`,"--tb-cal-hour":`${o}px`,"--tb-cal-half":`${o/2}px`}},i.default.createElement("div",{className:"tb-cal-gutter","aria-hidden":"true"},Array.from({length:25},(w,v)=>i.default.createElement("span",{key:v,className:`tb-cal-hour ${v===0?"is-first":""} ${v===24?"is-last":""}`,style:{top:`${v*o}px`}},ee(v*60)))),d.map(w=>i.default.createElement("div",{key:w,className:`tb-cal-lane ${w===x?"is-today":""}`,onClick:v=>{if(v.target!==v.currentTarget)return;let y=v.currentTarget.getBoundingClientRect(),S=kt((v.clientY-y.top)/o*60);De({date:w,start:S,end:Math.min(S+60,1440)})}},w===x?i.default.createElement("div",{className:"tb-cal-now",style:{top:`${W/60*o}px`},"aria-hidden":"true"}):null,A(w).map(v=>i.default.createElement(Ma,{key:v.event.id,t:e,event:v.event,hourHeight:o,column:v.column,columns:v.columns,linked:!!(v.event.taskId&&z.has(v.event.taskId))}))))))))}function La(e,a={}){let n=e?e.start:Number.isFinite(a.start)?a.start:540,r=e?e.end:Number.isFinite(a.end)?a.end:n+60;return{title:e?.title||"",note:e?.note||"",date:e?.date||a.date||V(),start:ee(n),end:ee(Math.min(r,1439))}}function Qt({t:e,activeSpaceId:a,activeSpaceName:n}){let r=Q(),o=r.dialog,l=o?.eventId?r.events.find(R=>R.id===o.eventId):null,g=!!(o?.eventId&&!l),c=La(l,o?.prefill),[u,m]=i.default.useState(c.title),[p,d]=i.default.useState(c.note),[x,C]=i.default.useState(c.date),[k,A]=i.default.useState(c.start),[z,W]=i.default.useState(c.end),[w,v]=i.default.useState(!1),[y,S]=i.default.useState(""),[s,E]=i.default.useState(!1),[I,H]=i.default.useState(!1);if(g)return i.default.createElement(U,{title:e("Event"),onClose:B,width:420},i.default.createElement("p",{className:"tb-hint"},e("Event not found.")));let _=l?.taskId?r.tasks.find(R=>R.id===l.taskId):null,oe=n||e("Default directory"),T=async R=>{if(R.preventDefault(),s)return;if(!u.trim()){S(e("Event title is required."));return}let ue=je(k),ne=je(z);if(ue===null||ne===null){S(e("End time must be after start time."));return}if(ne<=ue){S(e("End time must be after start time."));return}S(""),E(!0);let re={title:u,note:p,date:x,start:ue,end:ne},ve=l?await D.updateEvent(l.id,re):await D.addEvent(w?{...re,createTask:!0,spaceId:a||void 0}:re);E(!1),ve&&(B(),ve.task?N(e("Task created from event")):N(e(l?"Event updated":"Event created")))},K=async()=>{if(s)return;E(!0);let R=await D.removeEvent(l.id);E(!1),R&&(B(),N(e("Event deleted")))},pe=async()=>{if(s)return;E(!0);let R=await D.eventToTask(l.id);E(!1),R&&N(e("Task created from event"))},ae=()=>{_&&(B(),ie(_.id))},J=I?i.default.createElement(i.default.Fragment,null,i.default.createElement("span",{className:"tb-hint"},e("Delete this event?")),i.default.createElement("span",{className:"tb-spacer"}),i.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>H(!1)},e("Cancel")),i.default.createElement("button",{type:"button",className:"tb-btn is-danger is-armed",disabled:s,onClick:K},e("Delete"))):i.default.createElement(i.default.Fragment,null,i.default.createElement("button",{type:"button",className:"tb-btn",onClick:B},e("Cancel")),i.default.createElement("span",{className:"tb-spacer"}),l?i.default.createElement("button",{type:"button",className:"tb-btn is-danger",onClick:()=>H(!0)},i.default.createElement(ge,{size:13}),e("Delete event")):null,i.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:s||!u.trim()},e(l?"Save":"Create event")));return i.default.createElement(U,{title:e(l?"Edit event":"New event"),onClose:B,width:540},i.default.createElement("form",{className:"tb-form",onSubmit:T},i.default.createElement("label",{className:"tb-field"},i.default.createElement("span",null,e("Event title")),i.default.createElement("input",{value:u,required:!0,maxLength:200,autoFocus:!0,placeholder:e("What is this about?"),onChange:R=>m(R.target.value)})),i.default.createElement("label",{className:"tb-field"},i.default.createElement("span",null,e("Date")),i.default.createElement("input",{type:"date",value:x,required:!0,onChange:R=>C(R.target.value)})),i.default.createElement("div",{className:"tb-field-row"},i.default.createElement("label",{className:"tb-field"},i.default.createElement("span",null,e("Start time")),i.default.createElement("input",{type:"time",value:k,required:!0,step:1800,onChange:R=>A(R.target.value)})),i.default.createElement("label",{className:"tb-field"},i.default.createElement("span",null,e("End time")),i.default.createElement("input",{type:"time",value:z,required:!0,step:1800,onChange:R=>W(R.target.value)}))),i.default.createElement("label",{className:"tb-field tb-note-field"},i.default.createElement("span",null,e("Notes")),i.default.createElement("textarea",{rows:4,maxLength:2e4,value:p,placeholder:e("Any details for this event."),onChange:R=>d(R.target.value)})),l?i.default.createElement("div",{className:"tb-event-link"},i.default.createElement("span",{className:"tb-event-link-label"},e("Linked task")),_?i.default.createElement(i.default.Fragment,null,i.default.createElement("b",{className:"tb-event-link-title"},_.title),i.default.createElement("button",{type:"button",className:"tb-btn",onClick:ae},e("Open task"))):i.default.createElement(i.default.Fragment,null,i.default.createElement("span",{className:"tb-hint"},e("Create task")),i.default.createElement("button",{type:"button",className:"tb-btn",disabled:s,onClick:pe},i.default.createElement(te,{size:13}),e("Create task")))):i.default.createElement(i.default.Fragment,null,i.default.createElement("label",{className:"tb-check"},i.default.createElement("input",{type:"checkbox",checked:w,onChange:R=>v(R.target.checked)}),i.default.createElement("span",null,e("Create a task as well"))),w?i.default.createElement("p",{className:"tb-hint"},e("The task is added to the todo column of {space}.",{space:oe})):null),y?i.default.createElement("p",{className:"tb-error"},y):null,i.default.createElement("div",{className:"tb-dialog-foot"},J)))}var _t=`/* \u4EFB\u52A1\u770B\u677F\u6837\u5F0F\uFF1A\u989C\u8272\u8D70 DSH \u8BED\u4E49 token\uFF0C\u5217\u4E0E\u5361\u7247\u7528\u4F4E\u9971\u548C\u5F69\u8272\u70B9\u7F00\u3002 */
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
.tb-cal-hint { margin: 0; }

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
  --tb-cal-line-soft: #282c37;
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
.tb-cal-event:focus-visible { outline: 2px solid var(--tb-cal-event-blue-bar); outline-offset: 2px; }
.tb-cal-event-main { min-width: 0; }
.tb-cal-event-title {
  padding-right: 24px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  line-height: 14px;
  font-weight: 600;
}
.tb-cal-event-time {
  padding-right: 20px;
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
  display: inline-flex;
  align-items: center;
  gap: 2px;
  max-width: calc(100% - 8px);
  height: 16px;
  padding: 0 5px;
  border-radius: 6px;
  background: var(--tb-cal-action-bg);
  color: var(--tb-cal-action-ink);
  font-size: 9px;
  line-height: 16px;
  white-space: nowrap;
  box-shadow: 0 1px 2px rgba(30, 40, 90, .06);
}
.tb-cal-event-act:hover { filter: brightness(1.03); }
.tb-cal-event-act.is-task { color: var(--tb-cal-action-ink-task); }
.tb-cal-event.is-compact { padding: 3px 6px 3px 8px; }
.tb-cal-event.is-compact .tb-cal-event-title { padding-right: 16px; font-size: 10px; line-height: 12px; }
.tb-cal-event.is-compact .tb-cal-event-time { display: none; }
.tb-cal-event.is-compact .tb-cal-event-act { padding: 0 4px; }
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

/* \u7A84\u5C4F\uFF1A\u65E5\u5386\u5185\u90E8\u6A2A\u5411\u6EDA\u52A8\uFF0C\u65F6\u95F4\u69FD\u4ECD\u5728\u6700\u5DE6 */
.tb-root.is-narrow .tb-cal-wrap { padding: 0 14px 16px; }
.tb-root.is-narrow .tb-weeknav { justify-content: flex-start; }
`;var h=G(require("react"),1);var Fa=[{id:"read-only",key:"Read only"},{id:"workspace-write",key:"Workspace write (recommended)"},{id:"agent-full-access",key:"Full access"}];function jt(e,a){switch(e?.state){case"ready":return a("Codex available");case"no-codex":return a("Codex missing");case"no-login":return a("Codex not logged in");case"no-adapter":return a("ACP adapter missing");case"error":return a("Codex runtime error");default:return a("Not checked yet")}}function Ut({t:e}){let n=Q().agent,r=n?.status,o=n?.config||{},[l,g]=h.default.useState(()=>({codexPath:o.codexPath||"",adapterCommand:o.adapterCommand||"",model:o.model||"",permissionMode:o.permissionMode||"workspace-write",autoApprove:o.autoApprove!==!1})),[c,u]=h.default.useState(!!o.adapterCommand),[m,p]=h.default.useState(""),[d,x]=h.default.useState(null),C=s=>g(E=>({...E,...s})),k=(s,E)=>{if(!s){x({text:E||e("No response from the host"),error:!0});return}let I=s.state==="ready";x({text:E||s.message||jt(s,e),error:!I})},A=async()=>{if(m)return;p("detect");let s=await D.detectAgent();p(""),k(s?.agent?.status,s?.agent?.status?.message)},z=async()=>{if(m)return;p("test");let s=await D.testAgent();p(""),s&&(s.ok?x({text:s.models?.length?`${e("Connection OK")} \xB7 ${e("Models")}: ${s.models.join(", ")}`:e("Connection OK"),error:!1}):x({text:s.error||e("Connection failed"),error:!0}))},W=async s=>{if(s.preventDefault(),m)return;p("save");let E=await D.saveAgent(l);if(p(""),!!E){if(!E.ok){x({text:E.error||e("Could not save"),error:!0});return}k(E.agent?.status,e("Codex config saved")),N(e("Codex config saved"))}};h.default.useEffect(()=>{let s=r?.checkedAt||0;(!s||Date.now()-s>5*6e4)&&A()},[]);let w=r?.state||"unknown",v=r?.adapter?.command?.length?r.adapter.command.join(" "):"",y=Array.isArray(r?.models)?r.models:[],S=r?.codex;return h.default.createElement("form",{className:"tb-form tb-agent-form",onSubmit:W},h.default.createElement("div",{className:`tb-agent-status is-${w}`},h.default.createElement("span",{className:"tb-agentdot"}),h.default.createElement("div",{className:"tb-agent-status-text"},h.default.createElement("b",null,jt(r,e)),h.default.createElement("span",null,r?.message||e("Not checked yet"))),m==="detect"?h.default.createElement("span",{className:"tb-agent-busy"},e("Checking\u2026")):null),h.default.createElement("dl",{className:"tb-agent-facts"},h.default.createElement("dt",null,e("Installed at")),h.default.createElement("dd",null,S?.path?h.default.createElement("code",null,S.path):"\u2014"),h.default.createElement("dt",null,e("Version")),h.default.createElement("dd",null,S?.version||"\u2014"),h.default.createElement("dt",null,e("Login")),h.default.createElement("dd",null,S?.login||"\u2014"),h.default.createElement("dt",null,e("ACP adapter")),h.default.createElement("dd",null,v?h.default.createElement("code",null,v):"\u2014")),h.default.createElement("label",{className:"tb-field"},h.default.createElement("span",null,e("Codex CLI path")),h.default.createElement("input",{value:l.codexPath,placeholder:e("Auto-detect"),onChange:s=>C({codexPath:s.target.value})}),h.default.createElement("p",{className:"tb-hint"},e("Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH."))),h.default.createElement("label",{className:"tb-field"},h.default.createElement("span",null,e("Default model")),h.default.createElement("input",{value:l.model,list:"tb-codex-models",placeholder:e("Codex default"),onChange:s=>C({model:s.target.value})}),h.default.createElement("datalist",{id:"tb-codex-models"},y.map(s=>h.default.createElement("option",{key:s,value:s}))),h.default.createElement("p",{className:"tb-hint"},e("Leave empty to use the Codex default model."))),h.default.createElement("label",{className:"tb-field"},h.default.createElement("span",null,e("Run permission")),h.default.createElement("select",{value:l.permissionMode,onChange:s=>C({permissionMode:s.target.value})},Fa.map(s=>h.default.createElement("option",{key:s.id,value:s.id},e(s.key)))),h.default.createElement("p",{className:"tb-hint"},l.permissionMode==="agent-full-access"?e("Full access lets Codex run without the workspace sandbox. Use it only for cards you trust."):e("Codex sandbox keeps runs inside the card workspace."))),h.default.createElement("label",{className:"tb-agent-check"},h.default.createElement("input",{type:"checkbox",checked:l.autoApprove!==!1,onChange:s=>C({autoApprove:s.target.checked})}),h.default.createElement("span",null,h.default.createElement("b",null,e("Auto-approve tool calls")),h.default.createElement("small",null,e("Unattended cards need this. The Codex sandbox still applies.")))),h.default.createElement("button",{type:"button",className:"tb-agent-advanced",onClick:()=>u(s=>!s)},c?"\u2212":"+"," ",e("Advanced")),c?h.default.createElement("label",{className:"tb-field"},h.default.createElement("span",null,e("ACP adapter command")),h.default.createElement("input",{value:l.adapterCommand,placeholder:"npx -y @agentclientprotocol/codex-acp",onChange:s=>C({adapterCommand:s.target.value})}),h.default.createElement("p",{className:"tb-hint"},e("Leave empty to use npx or a codex-acp already on PATH."))):null,d?h.default.createElement("p",{className:d.error?"tb-agent-message is-error":"tb-agent-message is-ok"},d.error?null:h.default.createElement(de,{size:14}),d.text):null,h.default.createElement("div",{className:"tb-dialog-foot"},h.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!m,onClick:A},h.default.createElement(ze,{size:14}),e("Recheck")),h.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!m,onClick:z},e(m==="test"?"Testing\u2026":"Test connection")),h.default.createElement("span",{className:"tb-spacer"}),h.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:!!m},e(m==="save"?"Saving\u2026":"Save"))))}var Wa=/!\[([^\]]*)\]\((\/task-board\/image\/img_[A-Za-z0-9]+\.(?:png|jpe?g|gif|webp))\)/g;function Me(e){let a=typeof e=="string"?e:"";if(!a)return[];let n=[],r=0;for(let o of a.matchAll(Wa))o.index>r&&n.push({type:"text",text:a.slice(r,o.index)}),n.push({type:"image",src:o[2],alt:o[1].trim()}),r=o.index+o[0].length;return r<a.length&&n.push({type:"text",text:a.slice(r)}),n}function Kt(e){return Me(e).filter(a=>a.type==="image")}function Pe(e,a="\u56FE\u7247"){return Me(e).map(n=>n.type==="image"?n.alt||a:n.text).join("")}function Gt(e,a,n,r){let o=typeof e=="string"?e:"",l=Math.max(0,Math.min(Number(n)||0,o.length)),g=Math.max(l,Math.min(Number(r)||l,o.length)),c=o.slice(0,l),u=o.slice(g),m=c&&!c.endsWith(`
`)?`
`:"",p=u&&!u.startsWith(`
`)?`
`:"";return{value:`${c}${m}${a}${p}${u}`,caret:`${c}${m}${a}`.length}}function Yt(e){return String(e||"").replace(/\.[^.]+$/,"").replace(/[\[\]()<>!]/g," ").replace(/\s+/g," ").trim().slice(0,60)}var F=G(require("react"),1);var Oa="image/png,image/jpeg,image/gif,image/webp",Vt=e=>!!e&&(e.type===""||/^image\//i.test(e.type));function Ye(e){if(!e)return[];let a=Array.from(e.files||[]);return a.length?a:Array.from(e.items||[]).filter(n=>n.kind==="file").map(n=>n.getAsFile()).filter(Boolean)}function Xt(e){return e?Array.from(e.types||[]).includes("Files")?!0:Ye(e).length>0:!1}function Jt({text:e,t:a,className:n=""}){let r=F.default.useMemo(()=>Me(e),[e]);return r.length?F.default.createElement("div",{className:`tb-prose ${n}`.trim()},r.map((o,l)=>o.type==="image"?F.default.createElement("a",{key:l,className:"tb-note-figure",href:o.src,target:"_blank",rel:"noreferrer",title:o.alt||a("Image")},F.default.createElement("img",{src:o.src,alt:o.alt||"",loading:"lazy",decoding:"async"})):F.default.createElement("span",{key:l},o.text))):null}function Ve({value:e,onChange:a,t:n,rows:r=6,maxLength:o=2e4,autoFocus:l=!1,placeholder:g,ariaLabel:c}){let u=F.default.useRef(null),m=F.default.useRef(null),p=F.default.useRef(e);p.current=e;let[d,x]=F.default.useState(0),[C,k]=F.default.useState(!1),A=y=>{if(!y.length)return!1;let S=u.current,s=S?.selectionStart??p.current.length,E=S?.selectionEnd??s,I=Gt(p.current,y.join(`
`),s,E);return I.value.length>o?(N(n("The description is too long to add an image."),{error:!0}),!1):(a(I.value),p.current=I.value,requestAnimationFrame(()=>{S?.focus(),S?.setSelectionRange(I.caret,I.caret)}),!0)},z=async y=>{let S=Array.from(y||[]);if(!S.length)return;let s=S.filter(Vt);if(!s.length){N(n("Images must be PNG, JPEG, GIF or WebP."),{error:!0});return}x(E=>E+1);try{let E=[];for(let I of s){if(I.size>bt){N(n("Images must be 8 MB or smaller."),{error:!0});continue}let H=await gt(I);E.push(`![${Yt(I.name)||n("Image")}](${H.url})`)}A(E)&&N(n("Image inserted"))}catch(E){N(E?.message||n("Image upload failed"),{error:!0})}finally{x(E=>Math.max(0,E-1))}},W=y=>{let S=Ye(y.clipboardData).filter(Vt);S.length&&(y.preventDefault(),z(S))},w=y=>{Xt(y.dataTransfer)&&(y.preventDefault(),k(!1),z(Ye(y.dataTransfer)))},v=Kt(e);return F.default.createElement("div",{className:`tb-note-editor${C?" is-dragging":""}`,onDragOver:y=>{Xt(y.dataTransfer)&&(y.preventDefault(),y.dataTransfer.dropEffect="copy",k(!0))},onDragLeave:y=>{y.currentTarget.contains(y.relatedTarget)||k(!1)},onDrop:w},F.default.createElement("div",{className:"tb-note-tools"},F.default.createElement("button",{type:"button",className:"tb-btn",disabled:d>0,onClick:()=>m.current?.click()},F.default.createElement(Lt,{size:13}),d>0?n("Uploading image\u2026"):n("Insert image")),F.default.createElement("span",{className:"tb-hint"},n("Paste or drop an image here.")),F.default.createElement("input",{ref:m,type:"file",accept:Oa,multiple:!0,style:{display:"none"},onChange:y=>{let S=Array.from(y.target.files||[]);y.target.value="",z(S)}})),F.default.createElement("textarea",{ref:u,rows:r,value:e,maxLength:o,autoFocus:l,"aria-label":c||n("Description"),placeholder:g,onChange:y=>a(y.target.value),onPaste:W}),v.length?F.default.createElement("div",{className:"tb-note-thumbs"},v.map((y,S)=>F.default.createElement("a",{key:S,href:y.src,target:"_blank",rel:"noreferrer",title:y.alt||n("Image")},F.default.createElement("img",{src:y.src,alt:y.alt||"",loading:"lazy"})))):null)}var X={todo:{key:"Todo",accent:"#8ea6f4"},doing:{key:"In progress",accent:"#f0b07c"},review:{key:"In review",accent:"#ef93b7"},done:{key:"Done",accent:"#74cbaa"}},qa=[{id:"all",key:"All"},{id:"active",key:"Active"},{id:"review",key:"To review"}],Ba=[{id:"today",key:"Today"},{id:"7d",key:"Last 7 days"},{id:"30d",key:"Last 30 days"},{id:"all",key:"All"}],Zt=["MO","TU","WE","TH","FR","SA","SU"],ta={MO:"Mon",TU:"Tue",WE:"Wed",TH:"Thu",FR:"Fri",SA:"Sat",SU:"Sun"},Ha=[{id:"hourly",key:"Hourly"},{id:"daily",key:"Daily"},{id:"weekly",key:"Weekly"}],Qa=["00","05","10","15","20","25","30","35","40","45","50","55"];function _a(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{return""}}function aa(){let e=new Date().getDay();return["SU","MO","TU","WE","TH","FR","SA"][e]||"MO"}function ja(e){let a=Number(String(e||"09:00").slice(3,5))||0;return String(Math.round(a/5)*5%60).padStart(2,"0")}function Xe(e,a){if(!e)return"";let n=e.time||"09:00";if(e.frequency==="hourly")return a("Every hour at :{minute}",{minute:n.slice(3,5)});if(e.frequency==="weekly"){let r=e.weekdays?.length?e.weekdays:["MO"];return a("Weekly on {days} at {time}",{days:r.map(o=>a(ta[o])).join(" "),time:n})}return e.frequency==="daily"?a("Daily at {time}",{time:n}):e.rrule?a("Custom schedule"):a("Scheduled")}function na(e){return{frequency:e.frequency,time:e.time,weekdays:e.frequency==="weekly"?e.weekdays:[],timeZone:_a()}}function Je(){return{frequency:"daily",time:"09:00",weekdays:[aa()]}}function Ze(e){let a=String(e||"").replace(/[\\/]+$/,""),n=a.split(/[\\/]/);return n[n.length-1]||a}function ra(e){return e?e.title||Ze(e.path):""}function Ua(e){return e?e.workspaceTitle||Ze(e.workspacePath):""}function Le(e,a){return!e||e.id===Z?a("Default space"):e.name||a("Default space")}function Ka({t:e,spaces:a,activeSpaceId:n,counts:r}){let[o,l]=t.default.useState(!1),g=t.default.useRef(null);t.default.useEffect(()=>{if(!o)return;let d=C=>{g.current?.contains(C.target)||l(!1)},x=C=>{C.key==="Escape"&&l(!1)};return document.addEventListener("pointerdown",d),document.addEventListener("keydown",x),()=>{document.removeEventListener("pointerdown",d),document.removeEventListener("keydown",x)}},[o]);let c=a.length?a:[{id:Z,name:"",order:0}],u=c.find(d=>d.id===n)||c[0],m=d=>Number(r?.[d.id])||0,p=d=>{l(!1),d.id!==u.id&&ht(d.id)};return t.default.createElement("div",{className:"tb-space",ref:g},t.default.createElement("button",{type:"button",className:`tb-space-btn ${o?"is-open":""}`,title:e("Switch space"),"aria-haspopup":"menu","aria-expanded":o,onClick:()=>l(d=>!d)},t.default.createElement(Mt,{size:15}),t.default.createElement("span",{className:"tb-space-name"},Le(u,e)),t.default.createElement("span",{className:"tb-space-count"},m(u)),t.default.createElement(Ge,{size:13,className:"tb-space-caret"})),o?t.default.createElement("div",{className:"tb-space-menu",role:"menu","aria-label":e("Spaces")},c.map(d=>t.default.createElement("div",{key:d.id,role:"menuitemradio","aria-checked":d.id===u.id,tabIndex:0,className:`tb-space-item ${d.id===u.id?"is-on":""}`,onClick:()=>p(d),onKeyDown:x=>{x.target===x.currentTarget&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),p(d))}},t.default.createElement("span",{className:"tb-space-item-name"},Le(d,e)),t.default.createElement("span",{className:"tb-space-item-count"},m(d)),d.id===Z?null:t.default.createElement("button",{type:"button",className:"tb-space-del",title:e("Delete space"),"aria-label":e("Delete space"),onClick:x=>{x.stopPropagation(),l(!1),wt(d.id)}},t.default.createElement(ge,{size:13})))),t.default.createElement("div",{className:"tb-space-sep"}),t.default.createElement("button",{type:"button",className:"tb-space-new",onClick:()=>{l(!1),yt()}},t.default.createElement(te,{size:14}),e("New space"))):null)}function Ga({t:e}){let[a,n]=t.default.useState(""),[r,o]=t.default.useState(!1),l=t.default.useRef(null);t.default.useEffect(()=>{l.current?.focus()},[]);let g=async c=>{c.preventDefault();let u=a.trim();if(!u||r)return;o(!0);let m=await D.addSpace(u);o(!1),m&&(B(),N(e("Space created")))};return t.default.createElement("form",{className:"tb-form",onSubmit:g},t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Space name")),t.default.createElement("input",{ref:l,value:a,required:!0,maxLength:60,placeholder:e("e.g. Work"),onChange:c=>n(c.target.value)})),t.default.createElement("p",{className:"tb-hint"},e("Cards in different spaces stay separate.")),t.default.createElement("div",{className:"tb-dialog-foot"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:B},e("Cancel")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:r||!a.trim()},e("Create space"))))}function Ya({t:e,space:a,count:n}){let[r,o]=t.default.useState(!1),l=async()=>{if(r)return;o(!0);let g=await D.removeSpace(a.id);o(!1),g&&(B(),N(e("Space deleted")))};return t.default.createElement(U,{title:e("Delete space"),onClose:B,width:440,footer:t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{type:"button",className:"tb-btn",onClick:B},e("Cancel")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"button",className:"tb-btn is-danger",disabled:r,onClick:l},e("Delete space")))},t.default.createElement("div",{className:"tb-confirm"},t.default.createElement("p",{className:"tb-muted"},e("Delete the space {name}?",{name:Le(a,e)})),t.default.createElement("p",{className:"tb-muted"},e("Its {n} cards move to the default space.",{n}))))}function oa({t:e,value:a,onChange:n}){let r=a.frequency||"daily",o=Array.isArray(a.weekdays)?a.weekdays:[],l=c=>{let u=o.includes(c)?o.filter(m=>m!==c):[...o,c];n({weekdays:u.length?Zt.filter(m=>u.includes(m)):[]})},g=c=>{n(c==="hourly"?{frequency:c,time:`00:${ja(a.time)}`}:{frequency:c,time:r==="hourly"?"09:00":a.time||"09:00"})};return t.default.createElement("div",{className:"tb-auto-editor"},t.default.createElement("div",{className:"tb-seg"},Ha.map(c=>t.default.createElement("button",{key:c.id,type:"button",className:r===c.id?"is-on":"",onClick:()=>g(c.id)},e(c.key)))),r==="weekly"?t.default.createElement("div",{className:"tb-weekdays",role:"group","aria-label":e("Days")},Zt.map(c=>t.default.createElement("button",{key:c,type:"button",className:o.includes(c)?"is-on":"","aria-pressed":o.includes(c),onClick:()=>l(c)},e(ta[c])))):null,r==="hourly"?t.default.createElement("label",{className:"tb-field tb-auto-time"},t.default.createElement("span",null,e("Minute")),t.default.createElement("select",{value:String(a.time||"00:00").slice(3,5),onChange:c=>n({time:`00:${c.target.value}`})},Qa.map(c=>t.default.createElement("option",{key:c,value:c},`:${c}`)))):t.default.createElement("label",{className:"tb-field tb-auto-time"},t.default.createElement("span",null,e("Time")),t.default.createElement("input",{type:"time",value:a.time||"09:00",onChange:c=>n({time:c.target.value||"09:00"})})),t.default.createElement("p",{className:"tb-hint"},e("The card runs on its own and lands in review with the latest result.")))}function $e(e){return typeof e.running=="boolean"?e.running:e.column==="doing"}function sa(e,a){switch(e.phase){case"queued":return a("Queued");case"thinking":return a("Thinking");case"tool":return a("Running {name}",{name:e.toolName||"tool"});case"writing":return a("Writing result");case"review":return a("Waiting for review");case"error":return a("Run failed");case"stopped":return a("Stopped");default:return""}}function ia(e){if(e)try{let a=st()?.get("uiWorkspace");a?.openSession?a.openSession(e):N("This deployment cannot open sessions",{error:!0})}catch(a){N(a?.message||String(a),{error:!0})}}function ea(e,a){let n=a.getBoundingClientRect();return e.clientY<n.top+n.height/2?"before":"after"}function Va({task:e,t:a}){let n=$e(e),r=X[e.column]?.accent,o=sa(e,a),l=Q(),[g,c]=t.default.useState(null);t.default.useEffect(()=>{l.dragging||c(null)},[l.dragging]);let u={draggable:!0,style:{"--tb-accent":r},tabIndex:0,"aria-label":e.title,onClick:()=>ie(e.id),onKeyDown:p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),ie(e.id))},onDragStart:p=>{p.dataTransfer.effectAllowed="move",p.dataTransfer.setData("text/task-id",e.id),p.currentTarget.classList.add("is-dragging"),M({dragging:e.id})},onDragEnd:p=>{p.currentTarget.classList.remove("is-dragging"),M({dragging:null})},onDragOver:p=>{let d=l.dragging;if(!d||d===e.id)return;let x=l.tasks.find(k=>k.id===d);if(!x||x.column!==e.column)return;p.preventDefault(),p.stopPropagation(),p.dataTransfer.dropEffect="move";let C=ea(p,p.currentTarget);C!==g&&c(C)},onDragLeave:p=>{p.currentTarget.contains(p.relatedTarget)||c(null)},onDrop:p=>{let d=l.dragging;if(!d||d===e.id)return;let x=l.tasks.find(C=>C.id===d);!x||x.column!==e.column||(p.preventDefault(),p.stopPropagation(),c(null),D.reorder(d,e.id,ea(p,p.currentTarget)))}},m=g?` is-drop-${g}`:"";return e.column==="done"?t.default.createElement("article",{...u,className:`tb-card is-compact${m}`},t.default.createElement("div",{className:"tb-done-line"},t.default.createElement("span",{className:"tb-done-dot","aria-hidden":"true"}),t.default.createElement("h3",{className:"tb-card-title",title:e.note?Pe(e.note,a("Image")):e.title},e.title)),t.default.createElement("div",{className:"tb-done-meta"},t.default.createElement("span",{title:Ce(e.finishedAt||e.updatedAt,Y())},me(e.finishedAt||e.updatedAt,a)),e.tag?t.default.createElement("span",{className:"tb-done-tag"},`#${e.tag}`):null)):t.default.createElement("article",{...u,className:`tb-card ${n?"is-running":""}${m}`},t.default.createElement("div",{className:"tb-card-chips"},e.tag?t.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.workspacePath?t.default.createElement("span",{className:"tb-chip is-quiet",title:e.workspacePath},t.default.createElement(It,{size:11}),Ua(e)):null,e.automation?t.default.createElement("span",{className:`tb-chip is-time ${e.automation.active?"":"is-muted"}`,title:Xe(e.automation,a)},t.default.createElement(Re,{size:11}),Xe(e.automation,a)):null,e.executor==="codex"?t.default.createElement("span",{className:"tb-chip is-codex",title:a("Runs over ACP with the local Codex CLI.")},t.default.createElement(xe,{size:11}),a("Codex")):null,e.source==="session"?t.default.createElement("span",{className:"tb-chip is-quiet"},t.default.createElement(Ie,{size:11}),a("From a session")):e.sessionId?t.default.createElement("span",{className:"tb-chip is-quiet"},t.default.createElement(Ie,{size:11}),a("Session")):null),t.default.createElement("h3",{className:"tb-card-title"},e.title),e.note?t.default.createElement("p",{className:"tb-card-note"},Pe(e.note,a("Image"))):null,n?t.default.createElement("div",{className:"tb-card-live"},t.default.createElement("span",{className:"tb-pulse"}),t.default.createElement("span",null,o),e.steps?t.default.createElement("span",{className:"tb-steps"},`\xB7 ${e.steps}`):null):null,t.default.createElement("div",{className:"tb-card-progress"},t.default.createElement("div",{className:"tb-progress-top"},t.default.createElement("span",null,a("Progress")),t.default.createElement("b",null,`${e.progress}%`)),t.default.createElement(Wt,{value:e.progress})),t.default.createElement("footer",{className:"tb-card-foot"},t.default.createElement(Ft,{size:24}),t.default.createElement("span",{className:"tb-time"},me(e.updatedAt,a)),t.default.createElement("span",{className:"tb-spacer"}),e.sessionId?t.default.createElement(j,{icon:fe,label:a("Open session"),onClick:()=>ia(e.sessionId)}):null,n?t.default.createElement(j,{icon:Ke,label:a("Stop"),onClick:async()=>{await D.stop(e.id)&&N(a(e.executor==="codex"?"Stopped the Codex run":"Stopped the run"))}}):t.default.createElement(j,{icon:Te,label:e.sessionId?a("Rerun"):a("Run"),onClick:async()=>{await D.dispatch(e.id)&&N(a(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}})))}function Xa({column:e,tasks:a,total:n,t:r,spaceId:o,doneRange:l,onDoneRangeChange:g}){let c=X[e],[u,m]=t.default.useState(!1),p=e==="done"?a.length:n;return t.default.createElement("section",{className:`tb-col ${u?"is-over":""}`,"data-column":e,style:{"--tb-accent":c.accent},onDragOver:d=>{d.preventDefault(),d.dataTransfer.dropEffect="move",u||m(!0)},onDragLeave:d=>{d.currentTarget.contains(d.relatedTarget)||m(!1)},onDrop:d=>{d.preventDefault(),m(!1);let x=d.dataTransfer.getData("text/task-id");x&&(a.some(C=>C.id===x)?D.reorder(x,null):D.move(x,e))}},t.default.createElement("header",{className:"tb-col-head"},t.default.createElement("span",{className:"tb-col-dot"}),t.default.createElement("h2",null,r(c.key)),t.default.createElement("span",{className:"tb-col-count"},p),t.default.createElement("span",{className:"tb-spacer"}),e==="done"&&n?t.default.createElement(j,{icon:ge,label:r("Clear done"),onClick:async()=>{await D.clearDone(o)&&N(r("Done cards cleared"))}}):null,t.default.createElement(j,{icon:te,label:r("Add a task"),onClick:()=>Be(e)})),e==="done"?t.default.createElement("div",{className:"tb-done-filter"},t.default.createElement("select",{value:l,"aria-label":r("Filter done by date"),onChange:d=>g(d.target.value)},Ba.map(d=>t.default.createElement("option",{key:d.id,value:d.id},r(d.key)))),t.default.createElement("span",{className:"tb-done-total"},r("{n} cards",{n}))):null,t.default.createElement("div",{className:"tb-col-body"},a.map(d=>t.default.createElement(Va,{key:d.id,task:d,t:r})),n===0?t.default.createElement("div",{className:"tb-empty"},r("No cards yet")):e==="done"&&a.length===0?t.default.createElement("div",{className:"tb-empty"},r("No done cards match this filter")):null))}function Ja({t:e,space:a,tasks:n}){let r=a?.queue,o=r?.active===!0,l=o&&r.cardIds?.length||0,g=o?Math.min(r.index||0,l):0,c=(n||[]).filter(A=>A.column==="todo"&&!A.automation&&!$e(A)),u=(n||[]).filter(A=>A.column==="todo"&&!$e(A)),[m,p]=t.default.useState(!1),d=t.default.useRef(o);t.default.useEffect(()=>{d.current&&!o&&(r?.stopped?N(e("Queue stopped; the running card finishes first")):r?.error?N(e("Queue finished, but some cards need review"),{error:!0}):N(e("Queue finished"))),d.current=o},[o,r?.stopped,r?.error]),t.default.useEffect(()=>{o&&p(!1)},[o]);let x=async()=>{p(!1);let A=await D.startQueue(a?.id);A?.ok&&N(e("Queue started: {n} cards",{n:A.count}))},C=async()=>{await D.stopQueue(a?.id)},k=()=>{c.length&&p(!0)};return t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{type:"button",className:`tb-queue ${o?"is-active":""}`,disabled:!o&&!c.length,title:o?e("Stop the queue"):c.length?e("Run {n} todo cards from top to bottom; finished cards go to Done.",{n:c.length}):u.length?e("Scheduled cards are not part of the queue."):e("Add todo cards to run them in order."),"aria-label":e(o?"Stop the queue":"Run todo in order"),onClick:o?C:k},o?t.default.createElement("span",{className:"tb-pulse"}):t.default.createElement(Te,{size:13}),t.default.createElement("span",null,o?e("Queue {done}/{total}",{done:g,total:l}):e("Run todo in order")),o?t.default.createElement(Ke,{size:13}):c.length?t.default.createElement("span",{className:"tb-queue-count"},c.length):null),m?t.default.createElement(U,{title:e("Run todo in order?"),onClose:()=>p(!1),width:440,footer:t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>p(!1)},e("Cancel")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:x},t.default.createElement(Te,{size:13}),e("Start")))},t.default.createElement("div",{className:"tb-confirm"},t.default.createElement("p",null,e("This runs the {n} todo cards in this space from top to bottom.",{n:c.length})),t.default.createElement("p",{className:"tb-muted"},e("Finished cards move to Done; failed cards stay in review.")))):null)}var Za=[{id:"board",key:"Task board"},{id:"calendar",key:"Calendar"}];function en(e,a){try{return new Intl.DateTimeFormat(a,{month:"long"}).format(e)}catch{return""}}function tn({t:e,view:a}){return t.default.createElement("div",{className:"tb-viewtabs",role:"tablist","aria-label":e("View")},Za.map(n=>t.default.createElement("button",{key:n.id,type:"button",role:"tab","aria-selected":a===n.id,className:a===n.id?"is-on":"",onClick:()=>ft(n.id)},e(n.key))))}function an({t:e,view:a,week:n,onShiftWeek:r,tasks:o,query:l,filter:g,spaces:c,activeSpaceId:u,spaceCounts:m,activeSpace:p,weekEventCount:d}){let x=new Date,C=Y(),k=a==="calendar",A="",z="";try{A=en(k&&n?.[3]?new Date(`${n[3]}T00:00:00`):x,C),z=new Intl.DateTimeFormat(C,{month:"long",day:"numeric",weekday:"long"}).format(x)}catch{A="",z=x.toDateString()}let W=o.filter(v=>v.column==="doing").length,w=o.filter(v=>v.column==="review").length;return t.default.createElement("header",{className:"tb-head"},t.default.createElement("div",{className:"tb-head-main"},t.default.createElement("div",{className:"tb-head-id"},t.default.createElement("div",{className:"tb-head-title"},t.default.createElement(tn,{t:e,view:a}),A?t.default.createElement("span",{className:"tb-kicker"},A):null),k?t.default.createElement("p",{className:"tb-head-date tb-weekmeta"},t.default.createElement("b",null,Dt(n,C)),t.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} events this week",{n:d})):t.default.createElement("p",{className:"tb-head-date"},e("Today is {date}",{date:z}),t.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} running",{n:W}),t.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} to review",{n:w}))),t.default.createElement("div",{className:"tb-head-top-actions"},k?t.default.createElement("div",{className:"tb-weeknav",role:"group","aria-label":e("Calendar")},t.default.createElement("button",{type:"button",className:"tb-weeknav-step",title:e("Previous week"),"aria-label":e("Previous week"),onClick:()=>r(-7)},t.default.createElement(zt,{size:15})),t.default.createElement("button",{type:"button",onClick:()=>r(0)},e("This week")),t.default.createElement("button",{type:"button",className:"tb-weeknav-step",title:e("Next week"),"aria-label":e("Next week"),onClick:()=>r(7)},t.default.createElement(Ge,{size:15}))):t.default.createElement(t.default.Fragment,null,t.default.createElement(Ka,{t:e,spaces:c,activeSpaceId:u,counts:m}),t.default.createElement(Ja,{key:p?.id,t:e,space:p,tasks:o})))),t.default.createElement("div",{className:"tb-head-bottom"},k?t.default.createElement(t.default.Fragment,null,t.default.createElement("p",{className:"tb-hint tb-cal-hint"},e("Click an empty slot to add an event.")),t.default.createElement("div",{className:"tb-head-bottom-actions"},t.default.createElement("button",{type:"button",className:"tb-primary",onClick:()=>De({date:n?.includes(V())?V():n?.[0]||V(),start:540,end:600})},t.default.createElement(te,{size:15}),e("New event")))):t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"tb-head-overview"},t.default.createElement("div",{className:"tb-filters",role:"group","aria-label":e("Task board overview")},qa.map(v=>t.default.createElement("button",{key:v.id,type:"button",className:g===v.id?"is-on":"","aria-pressed":g===v.id,onClick:()=>xt(v.id)},e(v.key)))),t.default.createElement("label",{className:"tb-search"},t.default.createElement(Tt,{size:15}),t.default.createElement("input",{type:"search",value:l,placeholder:e("Search cards"),"aria-label":e("Search cards"),onChange:v=>qe(v.target.value)}),l?t.default.createElement("button",{type:"button",className:"tb-search-clear","aria-label":e("Close"),onClick:()=>qe("")},t.default.createElement(he,{size:13})):null)),t.default.createElement("div",{className:"tb-head-bottom-actions"},t.default.createElement("button",{type:"button",className:"tb-primary",onClick:()=>Be("todo")},t.default.createElement(te,{size:15}),e("New task")),t.default.createElement(nn,{t:e})))))}function nn({t:e}){let n=Q().agent?.status,r=n?.state||"unknown",o=n?.state==="ready"?e("Codex available"):e("Codex runtime");return t.default.createElement("button",{type:"button",className:`tb-agentbtn is-${r}`,onClick:()=>Et(),title:`${o} \xB7 ${n?.message||e("Not checked yet")}`,"aria-label":e("Codex agent")},t.default.createElement(xe,{size:16}),t.default.createElement("span",{className:"tb-agentdot","aria-hidden":"true"}))}function rn({t:e,defaultColumn:a,tags:n,workspaces:r,spaceId:o}){let[l,g]=t.default.useState(""),[c,u]=t.default.useState(""),[m,p]=t.default.useState(""),[d,x]=t.default.useState(a||"todo"),[C,k]=t.default.useState(""),[A,z]=t.default.useState("dsh"),[W,w]=t.default.useState(!1),[v,y]=t.default.useState(Je),[S,s]=t.default.useState(!1),E=t.default.useRef(null);t.default.useEffect(()=>{E.current?.focus()},[]);let I=Array.isArray(r)?r:[],_=Q().agent?.status?.state==="ready",oe=async T=>{if(T.preventDefault(),!l.trim()||S)return;s(!0);let K=C?I.find(J=>J.id===C):null,pe={title:l,note:c,tag:m,column:d,spaceId:o,executor:A,workspaceId:K?.id??null,workspacePath:K?.path??null,workspaceTitle:K?.title??null};W&&(pe.automation=na(v));let ae=await D.add(pe);s(!1),ae&&(B(),ae.warning?N(ae.warning,{error:!0}):N(e("Card added")))};return t.default.createElement("form",{className:"tb-form",onSubmit:oe,id:"tb-add-form"},t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Title")),t.default.createElement("input",{ref:E,value:l,required:!0,maxLength:200,placeholder:e("What needs to happen?"),onChange:T=>g(T.target.value)})),t.default.createElement("div",{className:"tb-field tb-note-field"},t.default.createElement("span",null,e("Notes")),t.default.createElement(Ve,{value:c,onChange:u,t:e,rows:3,placeholder:e("Any details, links, or acceptance criteria."),ariaLabel:e("Notes")})),t.default.createElement("div",{className:"tb-field-row"},t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Tag")),t.default.createElement("input",{value:m,maxLength:24,placeholder:e("Tag"),onChange:T=>p(T.target.value)})),t.default.createElement("div",{className:"tb-field"},t.default.createElement("span",null,e("Column")),t.default.createElement("div",{className:"tb-seg"},Object.keys(X).map(T=>t.default.createElement("button",{key:T,type:"button",className:d===T?"is-on":"",style:{"--tb-accent":X[T].accent},onClick:()=>x(T)},t.default.createElement("i"),e(X[T].key)))))),n.length?t.default.createElement("div",{className:"tb-tagrow"},n.slice(0,6).map(T=>t.default.createElement("button",{key:T,type:"button",className:"tb-tagchip",onClick:()=>p(T)},`#${T}`))):null,t.default.createElement("label",{className:"tb-field"},t.default.createElement("span",null,e("Workspace")),t.default.createElement("select",{value:C,onChange:T=>k(T.target.value)},t.default.createElement("option",{value:""},e("Default directory")),I.map(T=>t.default.createElement("option",{key:T.id,value:T.id},ra(T))))),t.default.createElement("div",{className:"tb-field"},t.default.createElement("span",null,e("Executor")),t.default.createElement("div",{className:"tb-seg tb-exec-seg"},t.default.createElement("button",{type:"button",className:A==="dsh"?"is-on":"",onClick:()=>z("dsh")},e("DSH session")),t.default.createElement("button",{type:"button",className:A==="codex"?"is-on":"",disabled:!_,title:e(_?"Runs over ACP with the local Codex CLI.":"Open the agent settings to check Codex."),onClick:()=>z("codex")},t.default.createElement(xe,{size:12}),e("Codex (ACP)"))),t.default.createElement("p",{className:"tb-hint"},e(A==="codex"?"Codex runs this card over ACP in its workspace. Automation still works.":"DSH runs this card in a session it owns."))),t.default.createElement("div",{className:"tb-field tb-auto-field"},t.default.createElement("span",null,e("Automation")),t.default.createElement("div",{className:"tb-seg"},t.default.createElement("button",{type:"button",className:W?"":"is-on",onClick:()=>w(!1)},e("Off")),t.default.createElement("button",{type:"button",className:W?"is-on":"",onClick:()=>w(!0)},t.default.createElement(Re,{size:12}),e("On a schedule")))),W?t.default.createElement(oa,{t:e,value:v,onChange:T=>y(K=>({...K,...T}))}):null,t.default.createElement("div",{className:"tb-dialog-foot"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:B},e("Cancel")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:S||!l.trim()},e("Create"))))}function on({task:e,t:a,workspaces:n}){let[r,o]=t.default.useState(!1),[l,g]=t.default.useState(!1),[c,u]=t.default.useState(!1),[m,p]=t.default.useState(!1),[d,x]=t.default.useState(Je),[C,k]=t.default.useState(!1),[A,z]=t.default.useState(""),[W,w]=t.default.useState(!1),[v,y]=t.default.useState(!1),[S,s]=t.default.useState(""),[E,I]=t.default.useState(!1),[H,_]=t.default.useState(!1);t.default.useEffect(()=>{o(!1),g(!1),u(!1),k(!1),w(!1),y(!1),I(!1),_(!1)},[e.id]);let oe=X[e.column],T=$e(e),K=sa(e,a),ae=Q().agent?.status?.state==="ready",J=Array.isArray(n)?n:[],R=async f=>{if(f===e.executor||T)return;let L=await D.update(e.id,{executor:f});L&&N(L.warning||a("Executor updated"),{error:!!L.warning})},ue=async f=>{if(f===e.column||H)return;_(!0);let L=await D.move(e.id,f);_(!1),L&&N(L.warning||a("Status updated"),{error:!!L.warning})},ne=e.workspacePath?J.find(f=>f.id===e.workspaceId)||J.find(f=>f.path===e.workspacePath):null,re=e.workspacePath&&!ne?`path:${e.workspacePath}`:"",ve=ne?ne.id:re,pa=async f=>{let L=f.target.value,ye;if(!L)ye={workspaceId:null,workspacePath:null,workspaceTitle:null};else if(L.startsWith("path:"))ye={workspaceId:null,workspacePath:L.slice(5),workspaceTitle:e.workspaceTitle||null};else{let we=J.find(ya=>ya.id===L);if(!we)return;ye={workspaceId:we.id,workspacePath:we.path,workspaceTitle:we.title||null}}let Fe=await D.update(e.id,ye);Fe&&N(Fe.warning||a("Workspace updated"),{error:!!Fe.warning})},et=()=>{let f=e.automation;x(f?{frequency:f.frequency==="custom"?"daily":f.frequency,time:f.time||"09:00",weekdays:Array.isArray(f.weekdays)&&f.weekdays.length?[...f.weekdays]:[aa()]}:Je()),u(!0)},ua=async()=>{if(m)return;p(!0);let f=await D.update(e.id,{automation:na(d)});p(!1),f&&(u(!1),N(f.warning?f.warning:a("Automation updated"),{error:!!f.warning}))},ma=()=>{s(e.title),y(!0)},tt=async()=>{let f=S.trim().slice(0,200);if(!f||E)return;I(!0);let L=await D.update(e.id,{title:f});I(!1),L&&(y(!1),N(a("Title updated")))},ba=()=>{z(e.note||""),k(!0)},ga=async()=>{if(W)return;w(!0);let f=await D.update(e.id,{note:A});w(!1),f&&(k(!1),N(a("Description updated")))},fa=async()=>{if(!e.automation)return;let f=!e.automation.active,L=await D.update(e.id,{automation:{active:f}});L&&(L.warning?N(L.warning,{error:!0}):N(a(f?"Automation resumed":"Automation paused")))},ha=async()=>{if(!l){g(!0);return}let f=await D.update(e.id,{automation:{frequency:"none"}});f&&(g(!1),f.warning?N(f.warning,{error:!0}):N(a("Automation removed")))},xa=async()=>{if(!r){o(!0);return}le(),await D.remove(e.id)&&N(a("Card deleted"))},va=()=>v?(y(!1),!0):C?(k(!1),!0):!1;return t.default.createElement(U,{side:!0,title:e.title,titleNode:v?t.default.createElement("div",{className:"tb-title-edit"},t.default.createElement("input",{value:S,maxLength:200,autoFocus:!0,"aria-label":a("Title"),onChange:f=>s(f.target.value),onKeyDown:f=>{f.key==="Enter"&&(f.preventDefault(),tt())}})):void 0,actions:v?t.default.createElement(t.default.Fragment,null,t.default.createElement(j,{icon:de,label:a("Save"),disabled:E||!S.trim(),onClick:tt}),t.default.createElement(j,{icon:he,label:a("Cancel"),onClick:()=>y(!1)})):t.default.createElement(j,{icon:Pt,label:a("Rename"),onClick:ma}),onEscape:()=>{va()||le()},onClose:le,footer:t.default.createElement(t.default.Fragment,null,t.default.createElement("button",{type:"button",className:`tb-btn is-danger ${r?"is-armed":""}`,onClick:xa},a(r?"Delete twice to confirm":"Delete")),t.default.createElement("span",{className:"tb-spacer"}),t.default.createElement("button",{type:"button",className:"tb-btn",onClick:async()=>{await D.move(e.id,"todo")&&le()}},a("Back to todo")),e.column==="done"?null:t.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{if(T){await D.stop(e.id)&&N(a("Stopped the run"));return}await D.dispatch(e.id)&&N(a(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}},T?a("Stop"):e.sessionId?a("Rerun"):a("Run")),e.column==="review"?t.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{await D.accept(e.id)&&(N(a(e.automation?"Accepted, back to todo":"Card accepted")),le())}},a(e.automation?"Accept this run":"Accept")):null)},t.default.createElement("div",{className:"tb-detail"},t.default.createElement("div",{className:"tb-detail-chips"},t.default.createElement(Ot,{column:e.column,label:a(oe.key),accent:oe.accent}),e.tag?t.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.source==="session"?t.default.createElement("span",{className:"tb-chip is-quiet"},t.default.createElement(Ie,{size:11}),a("From a session")):null),T?t.default.createElement("div",{className:"tb-card-live"},t.default.createElement("span",{className:"tb-pulse"}),t.default.createElement("span",null,K),e.steps?t.default.createElement("span",{className:"tb-steps"},`${a("Steps")} \xB7 ${e.steps}`):null):null,t.default.createElement("section",{className:"tb-block"},t.default.createElement("div",{className:"tb-progress-top"},t.default.createElement("span",null,a("Progress")),t.default.createElement("b",null,`${e.progress}%`)),t.default.createElement("div",{className:"tb-bar"},t.default.createElement("i",{style:{width:`${e.progress}%`}}))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Status")),t.default.createElement("div",{className:"tb-seg tb-status-seg",role:"group","aria-label":a("Status")},Object.keys(X).map(f=>t.default.createElement("button",{key:f,type:"button",className:e.column===f?"is-on":"",style:{"--tb-accent":X[f].accent},"aria-pressed":e.column===f,disabled:H,onClick:()=>ue(f)},t.default.createElement("i"),a(X[f].key)))),e.automation?t.default.createElement("p",{className:"tb-hint"},a("Done pauses the automation; moving the card out resumes it.")):null),t.default.createElement("section",{className:"tb-block tb-auto-block"},t.default.createElement("div",{className:"tb-auto-head"},t.default.createElement("h4",null,a("Description"))),C?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"tb-field tb-note-field"},t.default.createElement(Ve,{value:A,onChange:z,t:a,rows:6,autoFocus:!0,placeholder:a("Any details, links, or acceptance criteria."),ariaLabel:a("Description")})),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>k(!1)},a("Cancel")),t.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:W,onClick:ga},a("Save")))):t.default.createElement(t.default.Fragment,null,e.note?t.default.createElement(Jt,{text:e.note,t:a,className:"tb-prose-note"}):t.default.createElement("p",{className:"tb-muted"},a("No description yet.")),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:ba},e.note?a("Edit description"):a("Add description"))))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Workspace")),t.default.createElement("label",{className:"tb-field tb-workspace"},t.default.createElement("select",{value:ve,onChange:pa,"aria-label":a("Workspace")},t.default.createElement("option",{value:""},a("Default directory")),J.map(f=>t.default.createElement("option",{key:f.id,value:f.id},ra(f))),re?t.default.createElement("option",{value:re},`${e.workspaceTitle||Ze(e.workspacePath)} \xB7 ${a("Removed workspace")}`):null),e.workspacePath?t.default.createElement("code",{className:"tb-workspace-path"},e.workspacePath):null),t.default.createElement("p",{className:"tb-hint"},e.automation?a("Scheduled runs start here too."):a("A new session starts in this workspace when you start the card."))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Executor")),t.default.createElement("div",{className:"tb-seg tb-exec-seg"},t.default.createElement("button",{type:"button",className:e.executor==="dsh"?"is-on":"",disabled:T,onClick:()=>R("dsh")},a("DSH session")),t.default.createElement("button",{type:"button",className:e.executor==="codex"?"is-on":"",disabled:T||!ae&&e.executor!=="codex",onClick:()=>R("codex")},t.default.createElement(xe,{size:12}),a("Codex (ACP)"))),t.default.createElement("p",{className:"tb-hint"},T?a("Stop the run before switching executor."):e.executor==="codex"?a("Codex runs this card over ACP in its workspace. Automation still works."):a("DSH runs this card in a session it owns."))),t.default.createElement("section",{className:"tb-block tb-auto-block"},t.default.createElement("div",{className:"tb-auto-head"},t.default.createElement("h4",null,a("Automation")),e.automation?t.default.createElement("span",{className:`tb-auto-state ${e.automation.active?"is-live":""}`},e.automation.active?a("Scheduled"):a("Paused")):null),c?t.default.createElement(t.default.Fragment,null,t.default.createElement(oa,{t:a,value:d,onChange:f=>x(L=>({...L,...f}))}),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>u(!1)},a("Cancel")),t.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:m,onClick:ua},a("Save")))):e.automation?t.default.createElement(t.default.Fragment,null,t.default.createElement("div",{className:"tb-auto-rule"},t.default.createElement(Re,{size:14}),t.default.createElement("span",null,Xe(e.automation,a))),t.default.createElement("dl",{className:"tb-auto-meta"},t.default.createElement("dt",null,a("Next run")),t.default.createElement("dd",null,e.automation.runtime?.nextAt?Ce(e.automation.runtime.nextAt,Y()):a("No upcoming run")),t.default.createElement("dt",null,a("Last run")),t.default.createElement("dd",null,e.automation.lastFiredAt?me(e.automation.lastFiredAt,a):a("Not run yet"))),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:fa},e.automation.active?a("Pause"):a("Resume")),t.default.createElement("button",{type:"button",className:"tb-btn",onClick:et},a("Edit rule")),t.default.createElement("button",{type:"button",className:`tb-btn is-danger ${l?"is-armed":""}`,onClick:ha},a(l?"Delete twice to confirm":"Remove automation")))):t.default.createElement(t.default.Fragment,null,t.default.createElement("p",{className:"tb-muted"},a("This card only runs when you start it.")),t.default.createElement("div",{className:"tb-auto-actions"},t.default.createElement("button",{type:"button",className:"tb-btn",onClick:et},t.default.createElement(Rt,{size:13}),a("Make it automatic"))))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,e.executor==="codex"?a("Codex run"):a("Session")),e.executor==="codex"?e.codex?.sessionId?t.default.createElement("div",{className:"tb-session"},t.default.createElement("code",null,e.codex.sessionId.slice(0,12)),e.codex.model?t.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.model):null,e.codex.stopReason?t.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.stopReason):null):t.default.createElement("p",{className:"tb-muted"},a("No Codex run yet.")," ",a("Codex starts in this workspace when you run the card.")):e.sessionId?t.default.createElement("div",{className:"tb-session"},t.default.createElement("code",null,e.sessionId.slice(0,8)),t.default.createElement(j,{icon:fe,label:a("Open session"),onClick:()=>ia(e.sessionId)})):t.default.createElement("p",{className:"tb-muted"},a("No session yet")," ",a("A session is created the first time you run this card."))),t.default.createElement("section",{className:"tb-block"},t.default.createElement("h4",null,a("Latest result")),e.result?t.default.createElement("pre",{className:"tb-result"},e.result):t.default.createElement("p",{className:"tb-muted"},a("No result yet.")),e.error?t.default.createElement("p",{className:"tb-error"},e.error):null),t.default.createElement("div",{className:"tb-meta"},a("Created")," ",Ce(e.createdAt,Y())," \xB7 ",a("Updated")," ",me(e.updatedAt,a))))}function la(){let e=Ne(),a=Q(),n=t.default.useRef(null),[r,o]=t.default.useState(1200),[l,g]=t.default.useState(()=>be(V())),c=s=>g(E=>{let I=s===0?V():_e(E[0],s);return be(I)});t.default.useEffect(()=>{Se();let s=setInterval(()=>{document.visibilityState==="visible"&&Se()},2500);return()=>clearInterval(s)},[]),t.default.useEffect(()=>{let s=n.current;if(!s)return;let E=new ResizeObserver(([I])=>o(I.contentRect.width));return E.observe(s),()=>E.disconnect()},[]);let u=a.spaces.length?a.spaces:[{id:Z,name:"",order:0}],m=u.some(s=>s.id===a.activeSpaceId)?a.activeSpaceId:u[0].id,p=u.find(s=>s.id===m)||u[0],d=a.tasks.filter(s=>(s.spaceId||Z)===m),x=(a.events||[]).filter(s=>l.includes(s.date)),C={};for(let s of a.tasks){let E=s.spaceId||Z;C[E]=(C[E]||0)+1}let k=a.detailId?a.tasks.find(s=>s.id===a.detailId):null,A=[...new Set(d.map(s=>s.tag).filter(Boolean))],z=a.query.trim().toLowerCase(),W=d.filter(s=>a.filter==="active"&&s.column!=="doing"||a.filter==="review"&&s.column!=="review"||s.column==="done"&&!it(s,a.doneRange)?!1:z?[s.title,s.note?Pe(s.note):"",s.tag,s.workspaceTitle].some(E=>String(E||"").toLowerCase().includes(z)):!0),w=d.some(s=>s.column!=="done"),v=a.dialog?.kind||"task",y=v==="remove-space"?u.find(s=>s.id===a.dialog.id):null,S=y?a.tasks.filter(s=>(s.spaceId||Z)===y.id).length:0;return t.default.createElement("div",{className:`tb-root ${r<980?"is-narrow":""}`,ref:n},t.default.createElement("style",null,_t),t.default.createElement("div",{className:"tb-ambient","aria-hidden":"true"},t.default.createElement("i"),t.default.createElement("i"),t.default.createElement("i")),t.default.createElement(an,{t:e,view:a.view,week:l,onShiftWeek:c,tasks:d,query:a.query,filter:a.filter,spaces:u,activeSpaceId:m,spaceCounts:C,activeSpace:p,weekEventCount:x.length}),a.error&&!a.loaded?t.default.createElement("div",{className:"tb-fail"},t.default.createElement("p",null,e("Could not reach the board")),t.default.createElement("span",null,a.error),t.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>Se()},t.default.createElement(ze,{size:14}),e("Retry"))):a.loaded?a.view==="calendar"?t.default.createElement(Ht,{t:e,week:l}):t.default.createElement("div",{className:"tb-board-wrap"},t.default.createElement("div",{className:"tb-board"},a.columns.map(s=>{let E=W.filter(H=>H.column===s),I=d.filter(H=>H.column===s).length;return t.default.createElement(Xa,{key:s,column:s,tasks:E,total:I,t:e,spaceId:m,doneRange:a.doneRange,onDoneRangeChange:vt})})),d.length>0&&W.length===0&&w?t.default.createElement("p",{className:"tb-none"},e("Nothing matches this filter.")):null):t.default.createElement("div",{className:"tb-loading"},e("Loading board\u2026")),v==="task"&&a.dialog?t.default.createElement(U,{title:e("New task"),onClose:B,width:520},t.default.createElement(rn,{t:e,defaultColumn:a.dialog.column,tags:A,workspaces:a.workspaces,spaceId:m})):null,a.dialog&&v==="space"?t.default.createElement(U,{title:e("New space"),onClose:B,width:440},t.default.createElement(Ga,{t:e})):null,v==="agent"&&a.dialog?t.default.createElement(U,{title:e("Codex agent"),onClose:B,width:560},t.default.createElement(Ut,{t:e})):null,v==="event"&&a.dialog?t.default.createElement(Qt,{key:a.dialog.eventId||`new-${a.dialog.prefill?.date||""}-${a.dialog.prefill?.start??""}`,t:e,activeSpaceId:m,activeSpaceName:Le(p,e)}):null,y?t.default.createElement(Ya,{t:e,space:y,count:S}):null,k?t.default.createElement(on,{task:k,t:e,workspaces:a.workspaces}):null,t.default.createElement(qt,{toast:a.toast,onClose:()=>M({toast:null})}))}var ca="task-board";function sn({size:e=22,active:a=!1}){return da.default.createElement($t,{size:e,active:a})}var ln=["slots","locale"];function cn(e){rt(e),e.effect(()=>ot(e),"task-board: locale");let a=e.locale.bind(ke);e.slots.inject("main",()=>e.slots.register({name:"main",key:ca},la)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:ca,order:12,label:()=>a("Task board")},sn))}
return module.exports}})

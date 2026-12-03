window.__ModuleLoader__.load({id:"dsh-color-task-board",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var Ra=Object.create;var Se=Object.defineProperty;var La=Object.getOwnPropertyDescriptor;var $a=Object.getOwnPropertyNames;var Fa=Object.getPrototypeOf,Wa=Object.prototype.hasOwnProperty;var qa=(e,t)=>{for(var n in t)Se(e,n,{get:t[n],enumerable:!0})},dt=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of $a(t))!Wa.call(e,s)&&s!==n&&Se(e,s,{get:()=>t[s],enumerable:!(r=La(t,s))||r.enumerable});return e};var X=(e,t,n)=>(n=e!=null?Ra(Fa(e)):{},dt(t||!e||!e.__esModule?Se(n,"default",{value:e,enumerable:!0}):n,e)),Oa=e=>dt(Se({},"__esModule",{value:!0}),e);var Nn={};qa(Nn,{apply:()=>Cn,inject:()=>kn});module.exports=Oa(Nn);var Da=X(require("react"),1);var a=X(require("react"),1);var pt=X(require("react"),1),De="task-board",Ke={"{n} calendars selected":"\u5DF2\u9009 {n} \u4E2A\u65E5\u5386","Done selecting":"\u5B8C\u6210","Connect Mac calendar":"\u8FDE\u63A5 Mac \u65E5\u5386","Check calendar again":"\u91CD\u65B0\u68C0\u67E5","Calendar permission needed":"\u8FDE\u63A5\u540E\u5373\u53EF\u9009\u62E9\u65E5\u5386\u3002\u7CFB\u7EDF\u4F1A\u8BF7\u6C42\u5B8C\u5168\u8BBF\u95EE\uFF0C\u4EE5\u8BFB\u53D6\u9009\u4E2D\u7684\u65E5\u5386\u3001\u68C0\u67E5\u91CD\u590D\u5E76\u5199\u5165\u76EE\u6807\u65E5\u5386\u3002","Calendar write-only access":"Task Board Calendar \u5F53\u524D\u4EC5\u53EF\u5199\u5165\u3002\u8BF7\u5728 Mac\u300C\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u65E5\u5386\u300D\u5C06\u5B83\u8BBE\u4E3A\u300C\u5B8C\u5168\u8BBF\u95EE\u300D\u3002","Calendar access restricted":"\u8FD9\u53F0 Mac \u7684\u7CFB\u7EDF\u7B56\u7565\u9650\u5236\u4E86\u65E5\u5386\u8BBF\u95EE\u3002","Calendar authorization request failed":"\u65E0\u6CD5\u53D1\u8D77\u7CFB\u7EDF\u65E5\u5386\u6388\u6743\uFF0C\u8BF7\u91CD\u65B0\u68C0\u67E5\u3002","Calendar assistant is missing":"\u6B64\u5B89\u88C5\u5305\u7F3A\u5C11\u65E5\u5386\u52A9\u624B\u3002\u8BF7\u5B89\u88C5\u5305\u542B Task Board Calendar \u52A9\u624B\u7684\u7248\u672C\u3002","Calendar assistant returned no response":"\u65E5\u5386\u52A9\u624B\u672A\u8FD4\u56DE\u7ED3\u679C\u3002\u8BF7\u786E\u8BA4\u52A9\u624B\u53EF\u4EE5\u5728\u8FD9\u53F0 Mac \u4E0A\u8FD0\u884C\uFF0C\u518D\u91CD\u65B0\u68C0\u67E5\u3002","Show calendars":"\u663E\u793A\u65E5\u5386","Search calendars":"\u641C\u7D22\u65E5\u5386",Calendars:"\u65E5\u5386\u5217\u8868","No calendars found":"\u6CA1\u6709\u627E\u5230\u65E5\u5386","Board events":"\u770B\u677F\u65E5\u7A0B","Local calendar":"\u672C\u5730\u65E5\u5386","Show all calendars":"\u663E\u793A\u5168\u90E8","No calendars selected":"\u5F53\u524D\u672A\u9009\u62E9\u4EFB\u4F55\u65E5\u5386","Import / export":"\u5BFC\u5165/\u5BFC\u51FA","Start date":"\u5F00\u59CB\u65E5\u671F","Transfer direction":"\u64CD\u4F5C","Import from Mac":"\u4ECE Mac \u65E5\u5386\u5BFC\u5165","Export to Mac":"\u5BFC\u51FA\u5230 Mac \u65E5\u5386","Manual calendar transfer details":"\u624B\u52A8\u5BFC\u5165\u6216\u5BFC\u51FA\u6307\u5B9A\u65E5\u671F\u5185\u7684\u65E5\u7A0B\u3002\u5168\u5929\u65E5\u7A0B\u4F1A\u8DF3\u8FC7\uFF0C\u91CD\u590D\u65E5\u7A0B\u6309\u5B9E\u9645\u51FA\u73B0\u7684\u5B9E\u4F8B\u5904\u7406\u3002\u63D0\u9192\u3001\u4F4D\u7F6E\u7B49\u6269\u5C55\u5B57\u6BB5\u4E0D\u4F20\u8F93\uFF0C\u65E5\u7A0B\u6309\u8FD0\u884C\u770B\u677F\u7684 Mac \u7684\u5F53\u524D\u65F6\u533A\u8F6C\u6362\u3002","Confirm import":"\u786E\u8BA4\u5BFC\u5165","Confirm export":"\u786E\u8BA4\u5BFC\u51FA","Preview transfer":"\u9884\u89C8","Reading calendar\u2026":"\u6B63\u5728\u5904\u7406\u65E5\u5386\u8BF7\u6C42\u2026","{n} ready, {skipped} skipped":"\u53EF\u5904\u7406 {n} \u6761\uFF0C\u8DF3\u8FC7 {skipped} \u6761","{n} added, {skipped} skipped, {failed} failed":"\u65B0\u589E {n} \u6761\uFF0C\u8DF3\u8FC7 {skipped} \u6761\uFF0C\u5931\u8D25 {failed} \u6761","Calendar access denied":"\u8BF7\u5728 Mac\u300C\u7CFB\u7EDF\u8BBE\u7F6E \u2192 \u9690\u79C1\u4E0E\u5B89\u5168\u6027 \u2192 \u65E5\u5386\u300D\u5141\u8BB8 Task Board Calendar \u5B8C\u5168\u8BBF\u95EE\uFF0C\u518D\u91CD\u65B0\u68C0\u67E5\u3002","Too many calendars":"\u65E5\u5386\u6570\u91CF\u8D85\u8FC7\u4E0A\u9650","Calendar is unavailable":"\u65E0\u6CD5\u8BBF\u95EE\u9009\u4E2D\u7684 Mac \u65E5\u5386","Mac calendar is unavailable":"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8BBF\u95EE Mac \u65E5\u5386","Calendar request timed out":"\u65E5\u5386\u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5","Calendar transfer limit exceeded":"\u672C\u6B21\u5904\u7406\u8D85\u8FC7 1000 \u6761\u6216\u6570\u636E\u5927\u5C0F\u4E0A\u9650\uFF0C\u8BF7\u7F29\u5C0F\u65E5\u671F\u8303\u56F4","No writable calendar":"\u6CA1\u6709\u53EF\u5199\u7684\u65E5\u5386","Invalid calendar request":"\u65E5\u5386\u8BF7\u6C42\u65E0\u6548","Choose a range of up to 366 days":"\u8BF7\u9009\u62E9\u4E0D\u8D85\u8FC7 366 \u5929\u7684\u6709\u6548\u65E5\u671F\u8303\u56F4","Calendar range time is ambiguous":"\u65E5\u671F\u8FB9\u754C\u5B58\u5728\u65F6\u533A\u6B67\u4E49\uFF0C\u8BF7\u4FEE\u6539\u65E5\u671F\u8303\u56F4","Select a calendar":"\u8BF7\u9009\u62E9\u65E5\u5386","All-day event skipped":"\u5DF2\u8DF3\u8FC7\u5168\u5929\u65E5\u7A0B","Calendar event cannot be represented":"\u65E5\u7A0B\u7684\u65F6\u95F4\u3001\u6807\u9898\u6216\u8BF4\u660E\u8D85\u51FA\u770B\u677F\u652F\u6301\u8303\u56F4","Already imported":"\u5DF2\u7ECF\u5BFC\u5165","Already exported":"\u5DF2\u7ECF\u5BFC\u51FA","Previous calendar event is missing":"\u4E4B\u524D\u5BFC\u51FA\u7684\u65E5\u7A0B\u5DF2\u627E\u4E0D\u5230\uFF0C\u786E\u8BA4\u540E\u5C06\u91CD\u65B0\u521B\u5EFA","Possible duplicate in target calendar":"\u76EE\u6807\u65E5\u5386\u5DF2\u5B58\u5728\u76F8\u540C\u5185\u5BB9\uFF0C\u8BF7\u786E\u8BA4\u662F\u5426\u4ECD\u8981\u5BFC\u51FA","Calendar transfer in progress":"\u53E6\u4E00\u6279\u65E5\u7A0B\u6B63\u5728\u5904\u7406\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","Calendar preview changed":"\u65E5\u7A0B\u6216\u65E5\u5386\u6743\u9650\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8","Could not save calendar event":"\u5199\u5165\u65E5\u5386\u5931\u8D25","Task board":"\u4EFB\u52A1\u770B\u677F",Todo:"\u5F85\u529E","In progress":"\u8FDB\u884C\u4E2D","In review":"\u5F85\u9A8C\u6536",Done:"\u5DF2\u5B8C\u6210","New task":"\u65B0\u5EFA\u4EFB\u52A1","Search cards":"\u641C\u7D22\u4EFB\u52A1",All:"\u5168\u90E8",Active:"\u8FDB\u884C\u4E2D","To review":"\u5F85\u9A8C\u6536","Clear done":"\u6E05\u7A7A\u5DF2\u5B8C\u6210","No cards yet":"\u8FD8\u6CA1\u6709\u4EFB\u52A1","Drop here":"\u653E\u5230\u8FD9\u91CC","Add a task":"\u6DFB\u52A0\u4EFB\u52A1",Run:"\u5F00\u59CB\u6267\u884C",Stop:"\u505C\u6B62","Open session":"\u6253\u5F00\u4F1A\u8BDD",Accept:"\u9A8C\u6536\u5B8C\u6210","Accept this run":"\u9A8C\u6536\u672C\u8F6E\uFF0C\u56DE\u5F85\u529E","Mark done":"\u6807\u8BB0\u5B8C\u6210","Back to todo":"\u9000\u56DE\u5F85\u529E",Rerun:"\u91CD\u65B0\u6267\u884C",Delete:"\u5220\u9664",Cancel:"\u53D6\u6D88",Create:"\u521B\u5EFA\u4EFB\u52A1",Save:"\u4FDD\u5B58",Title:"\u6807\u9898",Rename:"\u6539\u6807\u9898","Title updated":"\u6807\u9898\u5DF2\u66F4\u65B0","What needs to happen?":"\u8981\u505A\u4EC0\u4E48\uFF1F",Notes:"\u8BF4\u660E","Any details, links, or acceptance criteria.":"\u8865\u5145\u7EC6\u8282\u3001\u94FE\u63A5\u6216\u9A8C\u6536\u6807\u51C6\u3002",Tag:"\u6807\u7B7E",Column:"\u6240\u5728\u5217",Status:"\u72B6\u6001","Status updated":"\u72B6\u6001\u5DF2\u66F4\u65B0","Done pauses the automation; moving the card out resumes it.":"\u653E\u8FDB\u300C\u5DF2\u5B8C\u6210\u300D\u4F1A\u6682\u505C\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u79FB\u51FA\u540E\u81EA\u52A8\u6062\u590D\u3002",Progress:"\u8FDB\u5EA6",Queued:"\u6392\u961F\u4E2D",Thinking:"\u601D\u8003\u4E2D","Running {name}":"\u6B63\u5728\u6267\u884C {name}","Writing result":"\u6574\u7406\u7ED3\u679C","Waiting for review":"\u7B49\u5F85\u9A8C\u6536","Run failed":"\u6267\u884C\u51FA\u9519",Stopped:"\u5DF2\u505C\u6B62","No session yet":"\u5C1A\u672A\u5206\u914D\u4F1A\u8BDD","Latest result":"\u6700\u65B0\u7ED3\u679C","No result yet.":"\u8FD8\u6CA1\u6709\u7ED3\u679C\u3002","A session is created the first time you run this card.":"\u7B2C\u4E00\u6B21\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u81EA\u52A8\u4E3A\u8FD9\u5F20\u5361\u521B\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u3002","From a session":"\u6765\u81EA\u4F1A\u8BDD",Session:"\u4F1A\u8BDD",Workspace:"\u5DE5\u4F5C\u533A","Default directory":"\u9ED8\u8BA4\u76EE\u5F55","Removed workspace":"\u5DF2\u79FB\u9664","Workspace updated":"\u5DE5\u4F5C\u533A\u5DF2\u66F4\u65B0","A new session starts in this workspace when you start the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u65B0\u5EFA\u4F1A\u8BDD\u3002","Scheduled runs start here too.":"\u5B9A\u65F6\u6267\u884C\u4E5F\u4F1A\u5728\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u91CC\u542F\u52A8\u3002","Delete this card?":"\u786E\u5B9A\u5220\u9664\u8FD9\u5F20\u5361\u5417\uFF1F","Card deleted":"\u5DF2\u5220\u9664","Card added":"\u5DF2\u6DFB\u52A0","Dispatched to its session":"\u5DF2\u6D3E\u53D1\u5230\u4F1A\u8BDD","Stopped the run":"\u5DF2\u505C\u6B62\u6267\u884C","Card accepted":"\u5DF2\u9A8C\u6536","Accepted, back to todo":"\u5DF2\u9A8C\u6536\uFF0C\u56DE\u5230\u5F85\u529E\u7B49\u4E0B\u4E00\u8F6E","Done cards cleared":"\u5DF2\u6E05\u7A7A\u5B8C\u6210\u7684\u4EFB\u52A1","Just now":"\u521A\u521A","{n}m ago":"{n} \u5206\u949F\u524D","{n}h ago":"{n} \u5C0F\u65F6\u524D","{n}d ago":"{n} \u5929\u524D","Today is {date}":"\u4ECA\u5929\u662F {date}","{n} running":"{n} \u4E2A\u8FDB\u884C\u4E2D","{n} to review":"{n} \u4E2A\u5F85\u9A8C\u6536","Task board overview":"\u4EFB\u52A1\u770B\u677F\u6982\u89C8","Nothing matches this filter.":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1\u3002","Run this card now":"\u7ACB\u5373\u6267\u884C\u8FD9\u5F20\u5361",Details:"\u8BE6\u60C5",Close:"\u5173\u95ED",Created:"\u521B\u5EFA\u4E8E",Updated:"\u66F4\u65B0\u4E8E",Steps:"\u6B65\u9AA4","Session {id}":"\u4F1A\u8BDD {id}","{n} cards":"{n} \u5F20\u5361",Description:"\u8BF4\u660E","Edit description":"\u4FEE\u6539\u8BF4\u660E","Add description":"\u8865\u5145\u8BF4\u660E","No description yet.":"\u8FD8\u6CA1\u6709\u8BF4\u660E\u3002","Description updated":"\u8BF4\u660E\u5DF2\u66F4\u65B0","Insert image":"\u63D2\u5165\u56FE\u7247","Uploading image\u2026":"\u56FE\u7247\u4E0A\u4F20\u4E2D\u2026","Paste or drop an image here.":"\u53EF\u4EE5\u7C98\u8D34\u622A\u56FE\uFF0C\u6216\u628A\u56FE\u7247\u62D6\u8FDB\u6765\u3002","Image inserted":"\u56FE\u7247\u5DF2\u63D2\u5165","Image upload failed":"\u56FE\u7247\u4E0A\u4F20\u5931\u8D25","Images must be PNG, JPEG, GIF or WebP.":"\u53EA\u652F\u6301 PNG / JPEG / GIF / WebP \u56FE\u7247\u3002","Images must be 8 MB or smaller.":"\u56FE\u7247\u6700\u5927 8 MB\u3002","The description is too long to add an image.":"\u8BF4\u660E\u5DF2\u63A5\u8FD1\u4E0A\u9650\uFF0C\u63D2\u4E0D\u4E0B\u8FD9\u5F20\u56FE\u7247\u3002",Image:"\u56FE\u7247","Delete twice to confirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u5220\u9664","Could not reach the board":"\u770B\u677F\u6682\u65F6\u4E0D\u53EF\u7528",Retry:"\u91CD\u8BD5","Loading board\u2026":"\u6B63\u5728\u52A0\u8F7D\u770B\u677F\u2026","No tasks":"\u6CA1\u6709\u4EFB\u52A1",Automation:"\u81EA\u52A8\u5316",Off:"\u4E0D\u81EA\u52A8","On a schedule":"\u5B9A\u65F6\u6267\u884C",Hourly:"\u6BCF\u5C0F\u65F6",Daily:"\u6BCF\u5929",Weekly:"\u6BCF\u5468",Mon:"\u5468\u4E00",Tue:"\u5468\u4E8C",Wed:"\u5468\u4E09",Thu:"\u5468\u56DB",Fri:"\u5468\u4E94",Sat:"\u5468\u516D",Sun:"\u5468\u65E5",Days:"\u661F\u671F",Minute:"\u5206\u949F",Time:"\u65F6\u95F4","Every hour at :{minute}":"\u6BCF\u5C0F\u65F6 :{minute} \u5206","Daily at {time}":"\u6BCF\u5929 {time}","Weekly on {days} at {time}":"\u6BCF\u5468 {days} {time}","Custom schedule":"\u81EA\u5B9A\u4E49\u89C4\u5219",Scheduled:"\u5B9A\u65F6\u4E2D","The card runs on its own and lands in review with the latest result.":"\u5230\u70B9\u81EA\u52A8\u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u7ED3\u679C\u8FDB\u5165\u5F85\u9A8C\u6536\uFF1B\u9A8C\u6536\u540E\u56DE\u5230\u5F85\u529E\uFF0C\u7B49\u5F85\u4E0B\u4E00\u8F6E\u3002",Paused:"\u5DF2\u6682\u505C",Pause:"\u6682\u505C",Resume:"\u542F\u7528","Edit rule":"\u4FEE\u6539\u89C4\u5219","Remove automation":"\u53D6\u6D88\u81EA\u52A8\u5316","Next run":"\u4E0B\u6B21\u6267\u884C","Last run":"\u4E0A\u6B21\u6267\u884C","No upcoming run":"\u6CA1\u6709\u540E\u7EED\u6267\u884C","Not run yet":"\u8FD8\u6CA1\u6709\u6267\u884C\u8FC7","This card only runs when you start it.":"\u672A\u8BBE\u7F6E\u81EA\u52A8\u5316\uFF0C\u53EA\u6709\u4F60\u624B\u52A8\u5F00\u59CB\u65F6\u624D\u4F1A\u6267\u884C\u3002","Make it automatic":"\u8BBE\u4E3A\u81EA\u52A8\u5316","Automation updated":"\u81EA\u52A8\u5316\u5DF2\u66F4\u65B0","Automation resumed":"\u81EA\u52A8\u5316\u5DF2\u542F\u7528","Automation paused":"\u81EA\u52A8\u5316\u5DF2\u6682\u505C","Automation removed":"\u81EA\u52A8\u5316\u5DF2\u53D6\u6D88","Default space":"\u9ED8\u8BA4\u7A7A\u95F4","Switch space":"\u5207\u6362\u7A7A\u95F4",Spaces:"\u7A7A\u95F4","Space name":"\u7A7A\u95F4\u540D\u79F0","New space":"\u65B0\u5EFA\u7A7A\u95F4","Create space":"\u521B\u5EFA\u7A7A\u95F4","Delete space":"\u5220\u9664\u7A7A\u95F4","e.g. Work":"\u4F8B\u5982\uFF1A\u5DE5\u4F5C","Cards in different spaces stay separate.":"\u4E0D\u540C\u7A7A\u95F4\u7684\u5361\u7247\u4E92\u4E0D\u5E72\u6270\uFF0C\u5207\u6362\u7A7A\u95F4\u540E\u53EA\u770B\u5F97\u5230\u5F53\u524D\u7A7A\u95F4\u7684\u4EFB\u52A1\u3002","Space created":"\u7A7A\u95F4\u5DF2\u521B\u5EFA","Space deleted":"\u7A7A\u95F4\u5DF2\u5220\u9664","Delete the space {name}?":"\u786E\u5B9A\u5220\u9664\u7A7A\u95F4\u300C{name}\u300D\uFF1F","Its {n} cards move to the default space.":"\u8FD9\u4E2A\u7A7A\u95F4\u91CC\u7684 {n} \u5F20\u5361\u7247\u4F1A\u79FB\u5230\u9ED8\u8BA4\u7A7A\u95F4\uFF0C\u4E0D\u4F1A\u4E22\u5931\u3002","Codex agent":"Codex \u6267\u884C\u8005","Codex runtime":"Codex \u8FD0\u884C\u65F6","Codex available":"Codex \u53EF\u7528","Codex missing":"\u672A\u68C0\u6D4B\u5230 Codex","Codex not logged in":"Codex \u672A\u767B\u5F55","ACP adapter missing":"\u7F3A\u5C11 ACP \u9002\u914D\u5668","Codex runtime error":"Codex \u8FD0\u884C\u65F6\u51FA\u9519","Not checked yet":"\u5C1A\u672A\u68C0\u6D4B","Checking\u2026":"\u68C0\u6D4B\u4E2D\u2026","Testing\u2026":"\u6D4B\u8BD5\u4E2D\u2026","Saving\u2026":"\u4FDD\u5B58\u4E2D\u2026",Recheck:"\u91CD\u65B0\u68C0\u6D4B","Test connection":"\u6D4B\u8BD5\u8FDE\u63A5","Connection OK":"\u8FDE\u63A5\u6210\u529F","Connection failed":"\u8FDE\u63A5\u5931\u8D25",Models:"\u6A21\u578B","Codex CLI path":"Codex CLI \u8DEF\u5F84","Auto-detect":"\u81EA\u52A8\u68C0\u6D4B","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"\u7559\u7A7A\u81EA\u52A8\u68C0\u6D4B\uFF1B\u6709\u503C\u65F6\u4F5C\u4E3A CODEX_PATH \u4F20\u7ED9\u9002\u914D\u5668\u3002","Default model":"\u9ED8\u8BA4\u6A21\u578B","Codex default":"Codex \u9ED8\u8BA4","Leave empty to use the Codex default model.":"\u7559\u7A7A\u4F7F\u7528 Codex \u9ED8\u8BA4\u6A21\u578B\u3002","Run permission":"\u8FD0\u884C\u6743\u9650","Read only":"\u53EA\u8BFB","Workspace write (recommended)":"\u5DE5\u4F5C\u533A\u53EF\u5199\uFF08\u63A8\u8350\uFF09","Full access":"\u5B8C\u5168\u8BBF\u95EE","Codex sandbox keeps runs inside the card workspace.":"Codex \u6C99\u7BB1\u628A\u8FD0\u884C\u9650\u5236\u5728\u5361\u7247\u5DE5\u4F5C\u533A\u5185\u3002","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"\u5B8C\u5168\u8BBF\u95EE\u4F1A\u8BA9 Codex \u8131\u79BB\u5DE5\u4F5C\u533A\u6C99\u7BB1\uFF0C\u4EC5\u5BF9\u53EF\u4FE1\u7684\u5361\u4F7F\u7528\u3002","Auto-approve tool calls":"\u81EA\u52A8\u786E\u8BA4\u5DE5\u5177\u8C03\u7528","Unattended cards need this. The Codex sandbox still applies.":"\u65E0\u4EBA\u503C\u5B88\u7684\u5361\u9700\u8981\u5B83\uFF1BCodex \u6C99\u7BB1\u4ECD\u7136\u751F\u6548\u3002",Advanced:"\u9AD8\u7EA7","ACP adapter command":"ACP \u9002\u914D\u5668\u547D\u4EE4","Leave empty to use npx or a codex-acp already on PATH.":"\u7559\u7A7A\u5219\u7528 npx \u6216 PATH \u91CC\u5DF2\u6709\u7684 codex-acp\u3002","Installed at":"\u5B89\u88C5\u4F4D\u7F6E",Version:"\u7248\u672C",Login:"\u767B\u5F55","ACP adapter":"ACP \u9002\u914D\u5668","Codex config saved":"Codex \u914D\u7F6E\u5DF2\u4FDD\u5B58","No response from the host":"\u5BBF\u4E3B\u6CA1\u6709\u54CD\u5E94","Could not save":"\u4FDD\u5B58\u5931\u8D25",Executor:"\u6267\u884C\u8005","DSH session":"DSH \u4F1A\u8BDD","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"\u901A\u8FC7 ACP \u8C03\u7528\u672C\u673A Codex CLI\u3002","Open the agent settings to check Codex.":"\u6253\u5F00 agent \u8BBE\u7F6E\u68C0\u67E5 Codex\u3002","Codex runs this card over ACP in its workspace. Automation still works.":"Codex \u4F1A\u5728\u5DE5\u4F5C\u533A\u91CC\u901A\u8FC7 ACP \u6267\u884C\u8FD9\u5F20\u5361\uFF0C\u81EA\u52A8\u5316\u7167\u5E38\u751F\u6548\u3002","DSH runs this card in a session it owns.":"DSH \u4F1A\u4E3A\u8FD9\u5F20\u5361\u5EFA\u4E00\u4E2A\u4F1A\u8BDD\u6267\u884C\u3002","Stop the run before switching executor.":"\u5148\u505C\u6B62\u6267\u884C\uFF0C\u624D\u80FD\u5207\u6362\u6267\u884C\u8005\u3002","Executor updated":"\u6267\u884C\u8005\u5DF2\u66F4\u65B0","Dispatched to Codex":"\u5DF2\u6D3E\u53D1\u7ED9 Codex","Stopped the Codex run":"\u5DF2\u505C\u6B62 Codex \u8FD0\u884C","Codex run":"Codex \u8FD0\u884C","No Codex run yet.":"\u8FD8\u6CA1\u6709 Codex \u8FD0\u884C\u3002","Codex starts in this workspace when you run the card.":"\u5F00\u59CB\u6267\u884C\u65F6\u4F1A\u5728\u9009\u4E2D\u7684\u5DE5\u4F5C\u533A\u91CC\u8C03\u7528 Codex\u3002",Today:"\u4ECA\u5929","Last 7 days":"\u6700\u8FD1 7 \u5929","Last 30 days":"\u6700\u8FD1 30 \u5929","Filter done by date":"\u6309\u5B8C\u6210\u65E5\u671F\u7B5B\u9009","No done cards match this filter":"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u5DF2\u5B8C\u6210\u5361\u7247","Run todo in order":"\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E","Run todo in order?":"\u6309\u987A\u5E8F\u6267\u884C\u5F85\u529E\uFF1F","This runs the {n} todo cards in this space from top to bottom.":"\u4F1A\u6309\u4ECE\u4E0A\u5230\u4E0B\u7684\u987A\u5E8F\u6267\u884C\u5F53\u524D\u7A7A\u95F4\u7684 {n} \u5F20\u5F85\u529E\u5361\u3002","Finished cards move to Done; failed cards stay in review.":"\u8DD1\u5B8C\u7684\u5361\u81EA\u52A8\u8FDB\u300C\u5DF2\u5B8C\u6210\u300D\uFF0C\u51FA\u9519\u7684\u5361\u7559\u5728\u300C\u5F85\u9A8C\u6536\u300D\u3002",Start:"\u5F00\u59CB","Stop the queue":"\u505C\u6B62\u961F\u5217","Queue {done}/{total}":"\u6267\u884C\u4E2D {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"\u6309\u4ECE\u4E0A\u5230\u4E0B\u7684\u987A\u5E8F\u6267\u884C {n} \u5F20\u5F85\u529E\u5361\uFF0C\u6210\u529F\u7684\u5361\u81EA\u52A8\u8FDB\u5165\u5DF2\u5B8C\u6210\u3002","Add todo cards to run them in order.":"\u5F85\u529E\u91CC\u6709\u5361\u7247\u540E\u5C31\u80FD\u6309\u987A\u5E8F\u6267\u884C\u3002","Scheduled cards are not part of the queue.":"\u5B9A\u65F6\u4EFB\u52A1\u5361\u4E0D\u8FDB\u5165\u961F\u5217\uFF0C\u7531\u5404\u81EA\u7684\u5B9A\u65F6\u89C4\u5219\u6267\u884C\u3002","Queue started: {n} cards":"\u5DF2\u5F00\u59CB\u6267\u884C {n} \u5F20\u5F85\u529E\u5361","Queue stopped; the running card finishes first":"\u961F\u5217\u5DF2\u505C\u6B62\uFF0C\u6B63\u5728\u6267\u884C\u7684\u5361\u4F1A\u8DD1\u5B8C","Queue finished":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5","Queue finished, but some cards need review":"\u961F\u5217\u6267\u884C\u5B8C\u6BD5\uFF0C\u4F46\u6709\u5361\u7247\u6CA1\u8DD1\u6210\u529F\uFF0C\u7559\u5728\u5F85\u9A8C\u6536",Calendar:"\u65E5\u5386",View:"\u89C6\u56FE","New event":"\u65B0\u5EFA\u65E5\u7A0B","Edit event":"\u7F16\u8F91\u65E5\u7A0B",Event:"\u65E5\u7A0B","Event title":"\u65E5\u7A0B\u6807\u9898",Date:"\u65E5\u671F","Start time":"\u5F00\u59CB","End time":"\u7ED3\u675F","This week":"\u672C\u5468","Previous week":"\u4E0A\u4E00\u5468","Next week":"\u4E0B\u4E00\u5468","{n} events this week":"\u672C\u5468 {n} \u4E2A\u65E5\u7A0B","Create task":"\u521B\u5EFA\u4E3A\u4EFB\u52A1",Task:"\u4EFB\u52A1","Open task":"\u6253\u5F00\u4EFB\u52A1","Linked task":"\u5173\u8054\u4EFB\u52A1","Create a task as well":"\u540C\u65F6\u521B\u5EFA\u4E3A\u4EFB\u52A1","The task is added to the todo column of {space}.":"\u4EFB\u52A1\u4F1A\u52A0\u5230\u300C{space}\u300D\u7684\u5F85\u529E\u3002","Event created":"\u65E5\u7A0B\u5DF2\u521B\u5EFA","Event updated":"\u65E5\u7A0B\u5DF2\u66F4\u65B0","Event deleted":"\u65E5\u7A0B\u5DF2\u5220\u9664","Task created from event":"\u5DF2\u521B\u5EFA\u4EFB\u52A1","Delete this event?":"\u5220\u9664\u8FD9\u6761\u65E5\u7A0B\uFF1F","Event title is required.":"\u8BF7\u586B\u5199\u65E5\u7A0B\u6807\u9898\u3002","Event not found.":"\u65E5\u7A0B\u4E0D\u5B58\u5728\u3002","Any details for this event.":"\u8865\u5145\u8FD9\u4EF6\u4E8B\u7684\u7EC6\u8282\u3002","Create event":"\u521B\u5EFA\u65E5\u7A0B","Delete event":"\u5220\u9664\u65E5\u7A0B",Space:"\u7A7A\u95F4","End date":"\u7ED3\u675F\u65E5\u671F","Multi-day":"\u8DE8\u5929","End must be after start.":"\u7ED3\u675F\u8981\u5728\u5F00\u59CB\u4E4B\u540E\u3002","Choose a space for the task.":"\u8BF7\u9009\u62E9\u4EFB\u52A1\u8981\u52A0\u5165\u7684\u7A7A\u95F4\u3002","What is this about?":"\u8FD9\u4EF6\u4E8B\u662F\u4EC0\u4E48\uFF1F"},Ba={"{n} calendars selected":"{n} calendars selected","Done selecting":"Done","Connect Mac calendar":"Connect Mac calendar","Check calendar again":"Check calendar again","Calendar permission needed":"Connect to select calendars. macOS asks for full access to read selected events, check for duplicates, and write to the destination calendar.","Calendar write-only access":"Task Board Calendar only has write access. Set it to Full Access in Mac System Settings > Privacy & Security > Calendars.","Calendar access restricted":"Calendar access restricted","Calendar authorization request failed":"Calendar authorization request failed","Calendar assistant is missing":"Install a release that includes the Task Board Calendar assistant.","Calendar assistant returned no response":"Calendar assistant returned no response","Show calendars":"Show calendars","Search calendars":"Search calendars",Calendars:"Calendars","No calendars found":"No calendars found","Board events":"Board events","Local calendar":"Local calendar","Show all calendars":"Show all calendars","No calendars selected":"No calendars selected","Import / export":"Import / export","Start date":"Start date","Transfer direction":"Transfer direction","Import from Mac":"Import from Mac","Export to Mac":"Export to Mac","Manual calendar transfer details":"Transfer events manually for the selected dates. All-day events are skipped, recurring events are handled as individual occurrences, and extended fields such as alerts and locations are omitted. Times use the Mac host\u2019s current time zone.","Confirm import":"Confirm import","Confirm export":"Confirm export","Preview transfer":"Preview transfer","Reading calendar\u2026":"Reading calendar\u2026","{n} ready, {skipped} skipped":"{n} ready, {skipped} skipped","{n} added, {skipped} skipped, {failed} failed":"{n} added, {skipped} skipped, {failed} failed","Calendar access denied":"In Mac System Settings > Privacy & Security > Calendars, grant Task Board Calendar full access and check again.","Too many calendars":"Too many calendars","Calendar is unavailable":"Calendar is unavailable","Mac calendar is unavailable":"Mac calendar is unavailable","Calendar request timed out":"Calendar request timed out","Calendar transfer limit exceeded":"Calendar transfer limit exceeded","No writable calendar":"No writable calendar","Invalid calendar request":"Invalid calendar request","Choose a range of up to 366 days":"Choose a range of up to 366 days","Calendar range time is ambiguous":"Calendar range time is ambiguous","Select a calendar":"Select a calendar","All-day event skipped":"All-day event skipped","Calendar event cannot be represented":"Calendar event cannot be represented","Already imported":"Already imported","Already exported":"Already exported","Previous calendar event is missing":"Previous calendar event is missing","Possible duplicate in target calendar":"Possible duplicate in target calendar","Calendar transfer in progress":"Calendar transfer in progress","Calendar preview changed":"Calendar preview changed","Could not save calendar event":"Could not save calendar event","Task board":"Task board",Todo:"Todo","In progress":"In progress","In review":"In review",Done:"Done","New task":"New task","Search cards":"Search cards",All:"All",Active:"Active","To review":"To review","Clear done":"Clear done","No cards yet":"No cards yet","Drop here":"Drop here","Add a task":"Add a task",Run:"Run",Stop:"Stop","Open session":"Open session",Accept:"Accept","Mark done":"Mark done","Back to todo":"Back to todo",Rerun:"Rerun",Delete:"Delete",Cancel:"Cancel",Create:"Create task",Save:"Save",Title:"Title",Rename:"Rename","Title updated":"Title updated","What needs to happen?":"What needs to happen?",Notes:"Notes","Any details, links, or acceptance criteria.":"Any details, links, or acceptance criteria.",Tag:"Tag",Column:"Column",Status:"Status","Status updated":"Status updated","Done pauses the automation; moving the card out resumes it.":"Done pauses the automation; moving the card out resumes it.",Progress:"Progress",Queued:"Queued",Thinking:"Thinking","Running {name}":"Running {name}","Writing result":"Writing result","Waiting for review":"Waiting for review","Run failed":"Run failed",Stopped:"Stopped","No session yet":"No session yet","Latest result":"Latest result","No result yet.":"No result yet.","A session is created the first time you run this card.":"A session is created the first time you run this card.","From a session":"From a session",Session:"Session",Workspace:"Workspace","Default directory":"Default directory","Removed workspace":"removed","Workspace updated":"Workspace updated","A new session starts in this workspace when you start the card.":"A new session starts in this workspace when you start the card.","Scheduled runs start here too.":"Scheduled runs start here too.","Delete this card?":"Delete this card?","Card deleted":"Card deleted","Card added":"Card added","Dispatched to its session":"Dispatched to its session","Stopped the run":"Stopped the run","Card accepted":"Card accepted","Accept this run":"Accept this run","Accepted, back to todo":"Accepted, back to todo","Done cards cleared":"Done cards cleared","Just now":"Just now","{n}m ago":"{n}m ago","{n}h ago":"{n}h ago","{n}d ago":"{n}d ago","Today is {date}":"Today is {date}","{n} running":"{n} running","{n} to review":"{n} to review","Task board overview":"Task board overview","Nothing matches this filter.":"Nothing matches this filter.","Run this card now":"Run this card now",Details:"Details",Close:"Close",Created:"Created",Updated:"Updated",Steps:"Steps","Session {id}":"Session {id}","{n} cards":"{n} cards",Description:"Description","Edit description":"Edit description","Add description":"Add description","No description yet.":"No description yet.","Description updated":"Description updated","Insert image":"Insert image","Uploading image\u2026":"Uploading image\u2026","Paste or drop an image here.":"Paste or drop an image here.","Image inserted":"Image inserted","Image upload failed":"Image upload failed","Images must be PNG, JPEG, GIF or WebP.":"Images must be PNG, JPEG, GIF or WebP.","Images must be 8 MB or smaller.":"Images must be 8 MB or smaller.","The description is too long to add an image.":"The description is too long to add an image.",Image:"Image","Delete twice to confirm":"Click again to delete","Could not reach the board":"Could not reach the board",Retry:"Retry","Loading board\u2026":"Loading board\u2026","No tasks":"No tasks",Automation:"Automation",Off:"Off","On a schedule":"On a schedule",Hourly:"Hourly",Daily:"Daily",Weekly:"Weekly",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Sun:"Sun",Days:"Days",Minute:"Minute",Time:"Time","Every hour at :{minute}":"Every hour at :{minute}","Daily at {time}":"Daily at {time}","Weekly on {days} at {time}":"Weekly on {days} at {time}","Custom schedule":"Custom schedule",Scheduled:"Scheduled","The card runs on its own and lands in review with the latest result.":"The card runs on its own and lands in review with the latest result.",Paused:"Paused",Pause:"Pause",Resume:"Resume","Edit rule":"Edit rule","Remove automation":"Remove automation","Next run":"Next run","Last run":"Last run","No upcoming run":"No upcoming run","Not run yet":"Not run yet","This card only runs when you start it.":"This card only runs when you start it.","Make it automatic":"Make it automatic","Automation updated":"Automation updated","Automation resumed":"Automation resumed","Automation paused":"Automation paused","Automation removed":"Automation removed","Default space":"Default space","Switch space":"Switch space",Spaces:"Spaces","Space name":"Space name","New space":"New space","Create space":"Create space","Delete space":"Delete space","e.g. Work":"e.g. Work","Cards in different spaces stay separate.":"Cards in different spaces stay separate; switching shows only that space.","Space created":"Space created","Space deleted":"Space deleted","Delete the space {name}?":"Delete the space {name}?","Its {n} cards move to the default space.":"Its {n} cards move to the default space.","Codex agent":"Codex agent","Codex runtime":"Codex runtime","Codex available":"Codex available","Codex missing":"Codex missing","Codex not logged in":"Codex not logged in","ACP adapter missing":"ACP adapter missing","Codex runtime error":"Codex runtime error","Not checked yet":"Not checked yet","Checking\u2026":"Checking\u2026","Testing\u2026":"Testing\u2026","Saving\u2026":"Saving\u2026",Recheck:"Recheck","Test connection":"Test connection","Connection OK":"Connection OK","Connection failed":"Connection failed",Models:"Models","Codex CLI path":"Codex CLI path","Auto-detect":"Auto-detect","Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.":"Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH.","Default model":"Default model","Codex default":"Codex default","Leave empty to use the Codex default model.":"Leave empty to use the Codex default model.","Run permission":"Run permission","Read only":"Read only","Workspace write (recommended)":"Workspace write (recommended)","Full access":"Full access","Codex sandbox keeps runs inside the card workspace.":"Codex sandbox keeps runs inside the card workspace.","Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.":"Full access lets Codex run without the workspace sandbox. Use it only for cards you trust.","Auto-approve tool calls":"Auto-approve tool calls","Unattended cards need this. The Codex sandbox still applies.":"Unattended cards need this. The Codex sandbox still applies.",Advanced:"Advanced","ACP adapter command":"ACP adapter command","Leave empty to use npx or a codex-acp already on PATH.":"Leave empty to use npx or a codex-acp already on PATH.","Installed at":"Installed at",Version:"Version",Login:"Login","ACP adapter":"ACP adapter","Codex config saved":"Codex config saved","No response from the host":"No response from the host","Could not save":"Could not save",Executor:"Executor","DSH session":"DSH session","Codex (ACP)":"Codex (ACP)",Codex:"Codex","Runs over ACP with the local Codex CLI.":"Runs over ACP with the local Codex CLI.","Open the agent settings to check Codex.":"Open the agent settings to check Codex.","Codex runs this card over ACP in its workspace. Automation still works.":"Codex runs this card over ACP in its workspace. Automation still works.","DSH runs this card in a session it owns.":"DSH runs this card in a session it owns.","Stop the run before switching executor.":"Stop the run before switching executor.","Executor updated":"Executor updated","Dispatched to Codex":"Dispatched to Codex","Stopped the Codex run":"Stopped the Codex run","Codex run":"Codex run","No Codex run yet.":"No Codex run yet.","Codex starts in this workspace when you run the card.":"Codex starts in this workspace when you run the card.",Today:"Today","Last 7 days":"Last 7 days","Last 30 days":"Last 30 days","Filter done by date":"Filter done by date","No done cards match this filter":"No done cards match this filter","Run todo in order":"Run todo in order","Run todo in order?":"Run todo in order?","This runs the {n} todo cards in this space from top to bottom.":"This runs the {n} todo cards in this space from top to bottom.","Finished cards move to Done; failed cards stay in review.":"Finished cards move to Done; failed cards stay in review.",Start:"Start","Stop the queue":"Stop the queue","Queue {done}/{total}":"Queue {done}/{total}","Run {n} todo cards from top to bottom; finished cards go to Done.":"Run {n} todo cards from top to bottom; finished cards go to Done.","Add todo cards to run them in order.":"Add todo cards to run them in order.","Scheduled cards are not part of the queue.":"Scheduled cards are not part of the queue.","Queue started: {n} cards":"Queue started: {n} cards","Queue stopped; the running card finishes first":"Queue stopped; the running card finishes first","Queue finished":"Queue finished","Queue finished, but some cards need review":"Queue finished, but some cards need review",Calendar:"Calendar",View:"View","New event":"New event","Edit event":"Edit event",Event:"Event","Event title":"Event title",Date:"Date","Start time":"Start","End time":"End","This week":"This week","Previous week":"Previous week","Next week":"Next week","{n} events this week":"{n} events this week","Create task":"Create task",Task:"Task","Open task":"Open task","Linked task":"Linked task","Create a task as well":"Create a task as well","The task is added to the todo column of {space}.":"The task is added to the todo column of {space}.","Event created":"Event created","Event updated":"Event updated","Event deleted":"Event deleted","Task created from event":"Task created from event","Delete this event?":"Delete this event?","Event title is required.":"Event title is required.","Event not found.":"Event not found.","Any details for this event.":"Any details for this event.","Create event":"Create event","Delete event":"Delete event",Space:"Space","End date":"End date","Multi-day":"Multi-day","End must be after start.":"End must be after start.","Choose a space for the task.":"Choose a space for the task.","What is this about?":"What is this about?"},se=null;function ut(e){se=e}function mt(e){return e.locale.register(De,{en:Ba,zh:Ke,"zh-CN":Ke,"zh-TW":Ke})}function bt(){return se}function Ae(){return pt.default.useSyncExternalStore(e=>se.locale.subscribe(e),()=>se.locale.getLocale().id,()=>"en"),se.locale.bind(De)}function J(){try{return se?.locale?.getLocale?.().id||"en"}catch{return"en"}}function ge(e,t){if(!e)return"";let n=Math.max(0,Date.now()-e),r=Math.floor(n/6e4);if(r<1)return t("Just now");if(r<60)return t("{n}m ago",{n:r});let s=Math.floor(r/60);return s<24?t("{n}h ago",{n:s}):t("{n}d ago",{n:Math.floor(s/24)})}function Ie(e,t){if(!e)return"";try{return new Intl.DateTimeFormat(t||J(),{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(e))}catch{return new Date(e).toLocaleString()}}function Ha(e,t=Date.now()){if(e==="all")return null;let n=new Date(t);if(n.setHours(0,0,0,0),e==="today")return n.getTime();let r=e==="30d"?29:6;return n.setDate(n.getDate()-r),n.getTime()}function ft(e,t,n=Date.now()){let r=Ha(t,n);return r===null?!0:Number(e?.finishedAt||e?.updatedAt||0)>=r}var o=X(require("react"),1);var ht=X(require("react"),1),xt="/task-board",vt=["todo","doing","review","done"],ae="default",yt="task-board:view",wt="task-board:calendar-filter";function ja(){try{let e=JSON.parse(localStorage.getItem(wt));return Array.isArray(e)&&e.every(t=>typeof t=="string")?e:null}catch{return null}}function he(e){try{localStorage.setItem(wt,JSON.stringify(e))}catch{}$({calendarFilter:e})}function _a(){try{return localStorage.getItem(yt)==="calendar"?"calendar":"board"}catch{return"board"}}var j={tasks:[],events:[],macCalendarAvailable:!1,calendarFilter:ja(),columns:vt,revision:-1,stamp:"",loaded:!1,error:null,view:_a(),filter:"all",query:"",doneRange:"7d",dialog:null,detailId:null,toast:null,dragging:null,spaces:[],activeSpaceId:"",spacesRevision:"",workspaces:[],defaultWorkspacePath:"",workspacesRevision:"",agent:null,agentRevision:""},Ge=new Set;function gt(){return j}function $(e){j={...j,...typeof e=="function"?e(j):e},Ge.forEach(t=>t())}function Qa(e){return Ge.add(e),()=>Ge.delete(e)}function U(){return ht.default.useSyncExternalStore(Qa,gt,gt)}async function Et(e,t){let n=await fetch(xt+e,{cache:"no-store",...t,headers:{...t?.body?{"content-type":"application/json"}:{},...t?.headers||{}}}),r=await n.json().catch(()=>({}));if(!n.ok)throw new Error(r?.error||`HTTP ${n.status}`);return r}var kt=8*1024*1024;async function Ct(e){let t=await fetch(xt+"/image",{method:"POST",cache:"no-store",body:e}),n=await t.json().catch(()=>({}));if(!t.ok||!n?.url)throw new Error(n?.error||`HTTP ${t.status}`);return n}function D(e,{error:t=!1}={}){$({toast:{text:e,error:t,key:Date.now()}})}async function Te(){try{let e=await Et("/state"),t=e?.revision??0,n=`${t}:${e?.schedulesRevision??""}:${e?.workspacesRevision??""}:${e?.spacesRevision??""}:${e?.agentRevision??""}`;return j.loaded&&n===j.stamp&&!j.error||$({tasks:Array.isArray(e?.tasks)?e.tasks:[],events:Array.isArray(e?.events)?e.events:[],macCalendarAvailable:e?.macCalendarAvailable===!0,columns:Array.isArray(e?.columns)&&e.columns.length?e.columns:vt,spaces:Array.isArray(e?.spaces)?e.spaces:[],activeSpaceId:typeof e?.activeSpaceId=="string"?e.activeSpaceId:"",spacesRevision:typeof e?.spacesRevision=="string"?e.spacesRevision:"",workspaces:Array.isArray(e?.workspaces)?e.workspaces:[],defaultWorkspacePath:typeof e?.defaultWorkspacePath=="string"?e.defaultWorkspacePath:"",workspacesRevision:typeof e?.workspacesRevision=="string"?e.workspacesRevision:"",agent:e?.agent??null,agentRevision:typeof e?.agentRevision=="string"?e.agentRevision:"",revision:t,stamp:n,loaded:!0,error:null}),!0}catch(e){return $({loaded:!0,error:e?.message||String(e)}),!1}}async function F(e,t={},{soft:n=!1}={}){try{let r=await Et("/op",{method:"POST",body:JSON.stringify({op:e,...t})});if(r?.state){let s=r.state.revision??j.revision;$({tasks:Array.isArray(r.state.tasks)?r.state.tasks:j.tasks,events:Array.isArray(r.state.events)?r.state.events:j.events,macCalendarAvailable:r.state.macCalendarAvailable===!0,spaces:Array.isArray(r.state.spaces)?r.state.spaces:j.spaces,activeSpaceId:typeof r.state.activeSpaceId=="string"?r.state.activeSpaceId:j.activeSpaceId,spacesRevision:typeof r.state.spacesRevision=="string"?r.state.spacesRevision:j.spacesRevision,workspaces:Array.isArray(r.state.workspaces)?r.state.workspaces:j.workspaces,defaultWorkspacePath:typeof r.state.defaultWorkspacePath=="string"?r.state.defaultWorkspacePath:j.defaultWorkspacePath,workspacesRevision:typeof r.state.workspacesRevision=="string"?r.state.workspacesRevision:j.workspacesRevision,agent:r.state.agent??j.agent,agentRevision:typeof r.state.agentRevision=="string"?r.state.agentRevision:j.agentRevision,revision:s,stamp:`${s}:${r.state.schedulesRevision??""}:${r.state.workspacesRevision??""}:${r.state.spacesRevision??""}:${r.state.agentRevision??""}`,loaded:!0,error:null})}if(!r?.ok){if(n)return r;throw new Error(r?.error||"\u64CD\u4F5C\u5931\u8D25")}return r}catch(r){return D(r?.message||String(r),{error:!0}),null}}var A={macCalendarAuthorize:()=>F("macCalendarAuthorize",{},{soft:!0}),macCalendarList:()=>F("macCalendarList",{},{soft:!0}),macCalendarPreview:e=>F("macCalendarPreview",e,{soft:!0}),macCalendarConfirm:e=>F("macCalendarConfirm",e,{soft:!0}),add:e=>F("add",e),update:(e,t)=>F("update",{id:e,...t}),move:(e,t)=>F("move",{id:e,column:t}),reorder:(e,t,n="before")=>F("reorder",{id:e,targetId:t||null,position:n}),dispatch:e=>F("dispatch",{id:e}),stop:e=>F("stop",{id:e}),accept:e=>F("accept",{id:e}),remove:e=>F("remove",{id:e}),addEvent:e=>F("addEvent",e),updateEvent:(e,t)=>F("updateEvent",{id:e,...t}),removeEvent:e=>F("removeEvent",{id:e}),eventToTask:(e,t)=>F("eventToTask",{id:e,...t?{spaceId:t}:{}}),clearDone:e=>F("clearDone",e?{spaceId:e}:{}),startQueue:e=>F("startQueue",e?{spaceId:e}:{}),stopQueue:e=>F("stopQueue",e?{spaceId:e}:{}),addSpace:e=>F("addSpace",{name:e}),removeSpace:e=>F("removeSpace",{id:e}),selectSpace:e=>F("selectSpace",{id:e}),detectAgent:()=>F("agentDetect",{},{soft:!0}),testAgent:()=>F("agentTest",{},{soft:!0}),saveAgent:e=>F("agentSave",{config:e},{soft:!0})};function Nt(e){let t=e==="calendar"?"calendar":"board";if(j.view!==t){$({view:t});try{localStorage.setItem(yt,t)}catch{}}}async function St(e){return!e||j.activeSpaceId===e?null:($({detailId:null}),A.selectSpace(e))}function Dt(e){$({filter:e})}function Ye(e){$({query:e})}function At(e){$({doneRange:e})}function Ve(e="todo"){$({dialog:{kind:"task",column:e}})}function Me(e={}){$({dialog:{kind:"event",eventId:null,prefill:e}})}function Xe(e){$({dialog:{kind:"event",eventId:e}})}function It(e){$({dialog:{kind:"event-task",eventId:e}})}function Tt(){$({dialog:{kind:"space"}})}function Mt(e){$({dialog:{kind:"remove-space",id:e}})}function zt(){$({dialog:{kind:"agent"}})}function W(){$({dialog:null})}function ie(e){$({detailId:e})}function le(){$({detailId:null})}var ze=e=>String(e).padStart(2,"0");function Je(e=new Date){let t=e instanceof Date?e:new Date(e);return Number.isNaN(t.getTime())?"":`${t.getFullYear()}-${ze(t.getMonth()+1)}-${ze(t.getDate())}`}function ce(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof e=="string"?e.trim():"");if(!t)return null;let n=Number(t[1]),r=Number(t[2]),s=Number(t[3]),l=new Date(n,r-1,s);return l.getFullYear()!==n||l.getMonth()!==r-1||l.getDate()!==s?null:l}function Ze(e,t){let n=ce(e);return n?(n.setDate(n.getDate()+(Number(t)||0)),Je(n)):""}function Ua(e){let t=ce(e);return t?(t.setDate(t.getDate()-(t.getDay()+6)%7),Je(t)):""}function xe(e){let t=Ua(e);return t?Array.from({length:7},(n,r)=>Ze(t,r)):[]}function Z(e=new Date){return Je(e)}function Pt(e,t=30){let n=Number(e),r=Number(t)>0?Number(t):30;return Number.isFinite(n)?Math.max(0,Math.min(1440-r,Math.floor(n/r)*r)):0}function Rt(e){return typeof e?.endDate=="string"&&e.endDate?e.endDate:e?.date||""}function et(e,t){if(!e||typeof e.date!="string"||typeof t!="string")return!1;let n=Number(e.start),r=Number(e.end);if(!Number.isFinite(n)||!Number.isFinite(r))return!1;let s=Rt(e);if(!s||e.date>t||s<t)return!1;let l=e.date===t?n:0;return(s===t?r:1440)>l}function Lt(e,t){if(!Array.isArray(e))return[];let n=[];for(let r of e){if(!et(r,t))continue;let s=Rt(r);n.push({event:r,start:r.date===t?Number(r.start):0,end:s===t?Number(r.end):1440,continuedBefore:r.date<t,continuedAfter:s>t})}return n.sort((r,s)=>r.start-s.start||r.end-s.end||(Number(r.event.createdAt)||0)-(Number(s.event.createdAt)||0))}function $t(e){let t=(Array.isArray(e)?e:[]).filter(p=>p&&Number.isFinite(Number(p.start))&&Number.isFinite(Number(p.end))).slice().sort((p,i)=>Number(p.start)-Number(i.start)||Number(p.end)-Number(i.end)||(Number(p.createdAt)||0)-(Number(i.createdAt)||0)),n=[],r=[],s=-1,l=()=>{if(!r.length)return;let p=n.length,i=[];for(let m of r){let b=i.findIndex(d=>d<=m.start);b===-1?(b=i.length,i.push(m.end)):i[b]=Math.max(i[b],m.end),n.push({event:m,column:b,columns:i.length})}for(let m=p;m<n.length;m+=1)n[m].columns=i.length;r=[],s=-1};for(let p of t)r.length&&p.start>=s&&l(),r.push(p),s=Math.max(s,p.end);return l(),n}function Ft(e){let t=Number(e);return!Number.isFinite(t)||t<=0?48:Math.max(38,Math.min(56,t/16))}function Y(e){let t=Number(e);if(!Number.isFinite(t))return"";let n=Math.max(0,Math.min(1440,Math.round(t)));return`${ze(Math.floor(n/60))}:${ze(n%60)}`}function tt(e){let t=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(typeof e=="string"?e.trim():"");return t?Number(t[1])*60+Number(t[2]):null}function Wt(e,t="zh-CN"){if(!Array.isArray(e)||!e.length)return"";let n=ce(e[0]),r=ce(e[e.length-1]);if(!n||!r)return"";try{let s=new Intl.DateTimeFormat(t,{...n.getFullYear()===r.getFullYear()?{}:{year:"numeric"},month:"short",day:"numeric"});return`${s.format(n)} \u2013 ${s.format(r)}`}catch{return`${e[0]} \u2013 ${e[e.length-1]}`}}function at(e,t="zh-CN"){let n=ce(e);if(!n)return"";try{return new Intl.DateTimeFormat(t,{weekday:"short"}).format(n)}catch{return""}}function qt(e){let t=ce(e);return t?`${t.getMonth()+1}/${t.getDate()}`:""}var q=X(require("react"),1);var x=X(require("react"),1);function B({size:e=16,strokeWidth:t=1.9,children:n,...r}){return x.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:t,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false",...r},n)}var ne=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M12 5v14M5 12h14"})),Pe=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M8 5.5v13l11-6.5-11-6.5z",fill:"currentColor",stroke:"none"})),nt=e=>x.default.createElement(B,e,x.default.createElement("rect",{x:7,y:7,width:10,height:10,rx:2,fill:"currentColor",stroke:"none"})),de=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M5 12.5l4.2 4.2L19 7"})),ve=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M4 7h16"}),x.default.createElement("path",{d:"M10 4h4l1 3H9l1-3z"}),x.default.createElement("path",{d:"M6.5 7l.8 12.2A1.8 1.8 0 009.1 21h5.8a1.8 1.8 0 001.8-1.8L17.5 7"}),x.default.createElement("path",{d:"M10 11v6M14 11v6"})),ye=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M14 4h6v6"}),x.default.createElement("path",{d:"M20 4l-9 9"}),x.default.createElement("path",{d:"M18 14v4.5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6H10"})),Re=e=>x.default.createElement(B,e,x.default.createElement("circle",{cx:11,cy:11,r:6.5}),x.default.createElement("path",{d:"M16 16l4 4"})),we=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M6 6l12 12M18 6L6 18"}));var Le=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M20 12a8 8 0 10-3.2 6.4L20 20l-1.1-3.4A7.9 7.9 0 0020 12z"})),Ot=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M3.5 7.5a2 2 0 012-2h3.2l1.8 2h6.5a2 2 0 012 2v8a2 2 0 01-2 2h-11.5a2 2 0 01-2-2v-10z"})),$e=e=>x.default.createElement(B,e,x.default.createElement("circle",{cx:12,cy:12,r:8.5}),x.default.createElement("path",{d:"M12 7.5V12l3 2"})),Bt=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z"}),x.default.createElement("path",{d:"M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"})),rt=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M9 6l6 6-6 6"})),Ht=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M15 6l-6 6 6 6"}));var jt=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M12 3.6l8.4 4.2-8.4 4.2-8.4-4.2 8.4-4.2z"}),x.default.createElement("path",{d:"M4.2 12l7.8 3.9 7.8-3.9"}),x.default.createElement("path",{d:"M4.2 16.2l7.8 3.9 7.8-3.9"})),_t=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M4.5 19.5h4L19 9a2.1 2.1 0 000-3l-1-1a2.1 2.1 0 00-3 0L4.5 15.5v4z"}),x.default.createElement("path",{d:"M13.8 6.2l4 4"})),Fe=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M20 11a8 8 0 10-2.6 6.3"}),x.default.createElement("path",{d:"M20 5v6h-6"})),Ee=e=>x.default.createElement(B,e,x.default.createElement("rect",{x:4,y:8,width:16,height:11,rx:3.4}),x.default.createElement("path",{d:"M12 4.2v3.8"}),x.default.createElement("circle",{cx:9.2,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),x.default.createElement("circle",{cx:14.8,cy:13.2,r:1.2,fill:"currentColor",stroke:"none"}),x.default.createElement("path",{d:"M9.6 16.1h4.8"})),Qt=e=>x.default.createElement(B,e,x.default.createElement("rect",{x:3.5,y:4.5,width:17,height:15,rx:3.2}),x.default.createElement("circle",{cx:8.8,cy:9.8,r:1.5}),x.default.createElement("path",{d:"M5 17.2l4.6-4.4 3.1 2.9 2.5-2.2 3.8 3.5"}));function Ut({size:e=22,active:t=!1}){return x.default.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:t?2.1:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},x.default.createElement("rect",{x:3,y:4,width:18,height:16,rx:3.4}),x.default.createElement("path",{d:"M8.2 8.2v7.6M12 8.2v4.6M15.8 8.2v5.6"}))}function Kt({size:e=26}){return x.default.createElement("span",{className:"tb-avatar",style:{width:e,height:e},"aria-hidden":"true"},x.default.createElement("svg",{width:e*.58,height:e*.58,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},x.default.createElement("path",{d:"M12 4l1.7 4.6L18 10.3l-4.3 1.7L12 16.6l-1.7-4.6L6 10.3l4.3-1.7L12 4z"})))}var Gt=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M4 6h16M7 12h10M10 18h4"})),Yt=e=>x.default.createElement(B,e,x.default.createElement("path",{d:"M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"}));function K({icon:e,label:t,onClick:n,disabled:r=!1,tone:s="",className:l=""}){return q.default.createElement("button",{type:"button",className:`tb-iconbtn ${s?`is-${s}`:""} ${l}`.trim(),onClick:p=>{p.stopPropagation(),n?.(p)},disabled:r,title:t,"aria-label":t},q.default.createElement(e,{size:16}))}function Vt({value:e=0,segments:t=10}){let n=Math.round(Math.max(0,Math.min(100,e))/100*t);return q.default.createElement("div",{className:"tb-dots",role:"img","aria-label":`${e}%`},Array.from({length:t},(r,s)=>q.default.createElement("span",{key:s,className:s<n?"is-on":""})))}function Xt({column:e,label:t,accent:n}){return q.default.createElement("span",{className:"tb-status",style:n?{"--tb-accent":n}:void 0},q.default.createElement("i",null),t)}function Q({title:e,titleNode:t,actions:n,onEscape:r,onClose:s,children:l,footer:p,width:i=480,side:m=!1}){let b=Ae(),d=q.default.useId();return q.default.useEffect(()=>{let c=h=>{h.key==="Escape"&&(h.stopPropagation(),(r||s)())};return window.addEventListener("keydown",c,!0),()=>window.removeEventListener("keydown",c,!0)},[s,r]),q.default.createElement("div",{className:m?"tb-scrim is-side":"tb-scrim",onPointerDown:c=>{c.target===c.currentTarget&&s()}},q.default.createElement("div",{className:m?"tb-sheet":"tb-dialog",role:"dialog","aria-modal":"true",...t?{"aria-label":String(e||"")}:{"aria-labelledby":d},style:{width:m?void 0:i}},q.default.createElement("header",{className:"tb-dialog-head"},t||q.default.createElement("h2",{id:d},e),n?q.default.createElement("div",{className:"tb-dialog-head-actions"},n):null,q.default.createElement(K,{icon:we,label:b("Close"),onClick:s})),q.default.createElement("div",{className:"tb-dialog-body"},l),p?q.default.createElement("footer",{className:"tb-dialog-foot"},p):null))}function Jt({toast:e,onClose:t}){let n=q.default.useRef(t);return n.current=t,q.default.useEffect(()=>{if(!e)return;let r=setTimeout(()=>n.current(),e.error?4200:2600);return()=>clearTimeout(r)},[e]),e?q.default.createElement("div",{className:`tb-toast ${e.error?"is-error":""}`,role:"status",key:e.key},e.error?null:q.default.createElement(de,{size:15}),q.default.createElement("span",null,e.text)):null}var Zt=8,Ka=68;function Ga({t:e,event:t,segment:n,hourHeight:r,column:s,columns:l,linked:p}){let i=(n.end-n.start)/60*r,m=n.start/60*r,b=t.endDate||t.date,d=b!==t.date,c=n.start===0&&n.end===1440,h=i<44||l>1&&!d,k=`${t.title} \xB7 ${t.date} ${Y(t.start)} \u2013 ${b} ${Y(t.end)}`,C=N=>{N.stopPropagation(),p?ie(t.taskId):It(t.id)};return o.default.createElement("div",{className:`tb-cal-event ${p?"is-task":""} ${h?"is-compact":""} ${d?"is-multiday":""} ${c?"is-fullday":""} ${n.continuedBefore?"is-continued-before":""} ${n.continuedAfter?"is-continued-after":""}`,style:{top:`${m}px`,height:`${i}px`,left:`calc(${s/l*100}% + 3px)`,width:`calc(${100/l}% - 6px)`},role:"button",tabIndex:0,title:k,onClick:N=>{N.stopPropagation(),Xe(t.id)},onKeyDown:N=>{N.target===N.currentTarget&&(N.key!=="Enter"&&N.key!==" "||(N.preventDefault(),N.stopPropagation(),Xe(t.id)))}},o.default.createElement("div",{className:"tb-cal-event-main"},o.default.createElement("div",{className:"tb-cal-event-title"},t.title),o.default.createElement("div",{className:"tb-cal-event-time"},d?e("Multi-day"):`${Y(n.start)} \u2013 ${Y(n.end)}`),p&&!h?o.default.createElement("span",{className:"tb-cal-event-chip"},`\u2713 ${e("Linked task")}`):null),o.default.createElement("button",{type:"button",className:`tb-cal-event-act ${p?"is-task":"is-text"}`,title:e(p?"Open task":"Create task"),"aria-label":e(p?"Open task":"Create task"),onClick:C},o.default.createElement(p?ye:ne,{size:10}),p?null:o.default.createElement("span",{className:"tb-cal-event-act-label"},e("Task"))))}function Ya(e){return e.getHours()*60+e.getMinutes()}function ta({t:e,week:t,events:n,onResetFilter:r}){let s=U(),l=o.default.useRef(null),[p,i]=o.default.useState(48),[m,b]=o.default.useState(()=>new Date),d=o.default.useRef(Zt*60),c=o.default.useRef(!1),h=o.default.useRef(!1),k=o.default.useMemo(()=>Array.isArray(t)&&t.length===7?t:xe(t),[t]),C=Z(m);o.default.useLayoutEffect(()=>{let w=l.current;if(!w)return;let f=()=>{let M=w.querySelector(".tb-cal-head")?.offsetHeight||Ka,u=Ft(w.clientHeight-M);h.current=!0,i(S=>Math.abs(S-u)<.5?S:u)};f();let v=new ResizeObserver(f);return v.observe(w),()=>v.disconnect()},[]),o.default.useEffect(()=>{let w=setInterval(()=>b(new Date),6e4);return()=>clearInterval(w)},[]),o.default.useLayoutEffect(()=>{let w=l.current;if(!w||!h.current)return;let f=c.current?d.current:Zt*60;w.scrollTop=f/60*p,d.current=f,c.current=!0},[p]);let N=o.default.useCallback(()=>{let w=l.current;w&&(d.current=Math.max(0,Math.min(1440,w.scrollTop/p*60)))},[p]),T=w=>$t(Lt(n,w)),I=o.default.useMemo(()=>new Map(s.tasks.map(w=>[w.id,w])),[s.tasks]),L=Ya(m);return o.default.createElement("div",{className:"tb-cal-wrap"},o.default.createElement("div",{className:"tb-cal"},r&&o.default.createElement("div",{className:"tb-cal-filter-empty"},o.default.createElement("span",null,e("No calendars selected")),o.default.createElement("button",{type:"button",className:"tb-btn",onClick:r},e("Show all calendars"))),o.default.createElement("div",{className:"tb-cal-body",ref:l,onScroll:N},o.default.createElement("div",{className:"tb-cal-head"},o.default.createElement("div",{"aria-hidden":"true"}),k.map(w=>o.default.createElement("div",{key:w,className:`tb-cal-dayhead ${w===C?"is-today":""}`},o.default.createElement("span",{className:"tb-cal-wd"},w===C?`${at(w,J())} \xB7 ${e("Today")}`:at(w,J())),o.default.createElement("span",{className:"tb-cal-dn"},qt(w))))),o.default.createElement("div",{className:"tb-cal-grid",style:{height:`${24*p}px`,"--tb-cal-hour":`${p}px`,"--tb-cal-half":`${p/2}px`}},o.default.createElement("div",{className:"tb-cal-gutter","aria-hidden":"true"},Array.from({length:25},(w,f)=>o.default.createElement("span",{key:f,className:`tb-cal-hour ${f===0?"is-first":""} ${f===24?"is-last":""}`,style:{top:`${f*p}px`}},Y(f*60)))),k.map(w=>o.default.createElement("div",{key:w,className:`tb-cal-lane ${w===C?"is-today":""}`,onClick:f=>{if(f.target!==f.currentTarget)return;let v=f.currentTarget.getBoundingClientRect(),g=Pt((f.clientY-v.top)/p*60);Me({date:w,start:g,end:Math.min(g+60,1440)})}},w===C?o.default.createElement("div",{className:"tb-cal-now",style:{top:`${L/60*p}px`},"aria-hidden":"true"}):null,T(w).map(f=>{let v=f.event;return o.default.createElement(Ga,{key:`${v.event.id}-${w}`,t:e,event:v.event,segment:v,hourHeight:p,column:f.column,columns:f.columns,linked:!!(v.event.taskId&&I.has(v.event.taskId))})})))))))}function Va(e,t={}){let n=e?.date||t.date||Z(),r=e?e.start:Number.isFinite(t.start)?t.start:540,s=e?e.end:Number.isFinite(t.end)?t.end:r+60;return{title:e?.title||"",note:e?.note||"",date:n,endDate:e?.endDate||t.endDate||n,start:Y(r),end:Y(Math.min(s,1439))}}function aa({t:e,spaceOptions:t=[],activeSpaceId:n}){let r=U(),s=r.dialog,l=s?.eventId?r.events.find(z=>z.id===s.eventId):null,p=!!(s?.eventId&&!l),i=Va(l,s?.prefill),[m,b]=o.default.useState(i.title),[d,c]=o.default.useState(i.note),[h,k]=o.default.useState(i.date),[C,N]=o.default.useState(i.endDate),[T,I]=o.default.useState(i.start),[L,w]=o.default.useState(i.end),[f,v]=o.default.useState(!1),[g,M]=o.default.useState(n||t[0]?.id||""),[u,S]=o.default.useState(""),[P,_]=o.default.useState(!1),[R,G]=o.default.useState(!1);if(p)return o.default.createElement(Q,{title:e("Event"),onClose:W,width:420},o.default.createElement("p",{className:"tb-hint"},e("Event not found.")));let te=l?.taskId?r.tasks.find(z=>z.id===l.taskId):null,V=(t.find(z=>z.id===g)||t[0]||null)?.label||e("Default space"),pe=o.default.createElement("label",{className:"tb-field tb-event-space"},o.default.createElement("span",null,e("Space")),o.default.createElement("select",{value:g,disabled:P,onChange:z=>M(z.target.value)},t.map(z=>o.default.createElement("option",{key:z.id,value:z.id},z.label)))),je=async z=>{if(z.preventDefault(),P)return;if(!m.trim()){S(e("Event title is required."));return}let be=tt(T),fe=tt(L);if(!h||!C||be===null||fe===null){S(e("End must be after start."));return}if(C<h||C===h&&fe<=be){S(e("End must be after start."));return}if(f&&!l&&!g){S(e("Choose a space for the task."));return}S(""),_(!0);let oe={title:m,note:d,date:h,endDate:C,start:be,end:fe},ke=l?await A.updateEvent(l.id,oe):await A.addEvent(f?{...oe,createTask:!0,spaceId:g}:oe);_(!1),ke&&(W(),ke.task?D(e("Task created from event")):D(e(l?"Event updated":"Event created")))},ue=async()=>{if(P)return;_(!0);let z=await A.removeEvent(l.id);_(!1),z&&(W(),D(e("Event deleted")))},me=async()=>{if(P)return;if(!g){S(e("Choose a space for the task."));return}S(""),_(!0);let z=await A.eventToTask(l.id,g);_(!1),z&&D(e("Task created from event"))},_e=()=>{te&&(W(),ie(te.id))},Qe=R?o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"tb-hint"},e("Delete this event?")),o.default.createElement("span",{className:"tb-spacer"}),o.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>G(!1)},e("Cancel")),o.default.createElement("button",{type:"button",className:"tb-btn is-danger is-armed",disabled:P,onClick:ue},e("Delete"))):o.default.createElement(o.default.Fragment,null,o.default.createElement("button",{type:"button",className:"tb-btn",onClick:W},e("Cancel")),o.default.createElement("span",{className:"tb-spacer"}),l?o.default.createElement("button",{type:"button",className:"tb-btn is-danger",onClick:()=>G(!0)},o.default.createElement(ve,{size:13}),e("Delete event")):null,o.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:P||!m.trim()},e(l?"Save":"Create event")));return o.default.createElement(Q,{title:e(l?"Edit event":"New event"),onClose:W,width:540},o.default.createElement("form",{className:"tb-form",onSubmit:je},o.default.createElement("label",{className:"tb-field"},o.default.createElement("span",null,e("Event title")),o.default.createElement("input",{value:m,required:!0,maxLength:200,autoFocus:!0,placeholder:e("What is this about?"),onChange:z=>b(z.target.value)})),o.default.createElement("div",{className:"tb-field-row"},o.default.createElement("label",{className:"tb-field"},o.default.createElement("span",null,e("Date")),o.default.createElement("input",{type:"date",value:h,required:!0,onChange:z=>k(z.target.value)})),o.default.createElement("label",{className:"tb-field"},o.default.createElement("span",null,e("End date")),o.default.createElement("input",{type:"date",value:C,required:!0,onChange:z=>N(z.target.value)}))),o.default.createElement("div",{className:"tb-field-row"},o.default.createElement("label",{className:"tb-field"},o.default.createElement("span",null,e("Start time")),o.default.createElement("input",{type:"time",value:T,required:!0,step:1800,onChange:z=>I(z.target.value)})),o.default.createElement("label",{className:"tb-field"},o.default.createElement("span",null,e("End time")),o.default.createElement("input",{type:"time",value:L,required:!0,step:1800,onChange:z=>w(z.target.value)}))),o.default.createElement("label",{className:"tb-field tb-note-field"},o.default.createElement("span",null,e("Notes")),o.default.createElement("textarea",{rows:4,maxLength:2e4,value:d,placeholder:e("Any details for this event."),onChange:z=>c(z.target.value)})),l?te?o.default.createElement("div",{className:"tb-event-link"},o.default.createElement("span",{className:"tb-event-link-label"},e("Linked task")),o.default.createElement("b",{className:"tb-event-link-title"},te.title),o.default.createElement("button",{type:"button",className:"tb-btn",onClick:_e},e("Open task"))):o.default.createElement(o.default.Fragment,null,o.default.createElement("div",{className:"tb-event-task"},pe,o.default.createElement("button",{type:"button",className:"tb-btn",disabled:P,onClick:me},o.default.createElement(ne,{size:13}),e("Create task"))),o.default.createElement("p",{className:"tb-hint"},e("The task is added to the todo column of {space}.",{space:V}))):o.default.createElement(o.default.Fragment,null,o.default.createElement("label",{className:"tb-check"},o.default.createElement("input",{type:"checkbox",checked:f,onChange:z=>v(z.target.checked)}),o.default.createElement("span",null,e("Create a task as well"))),f?o.default.createElement("div",{className:"tb-event-task"},pe,o.default.createElement("p",{className:"tb-hint"},e("The task is added to the todo column of {space}.",{space:V}))):null),u?o.default.createElement("p",{className:"tb-error"},u):null,o.default.createElement("div",{className:"tb-dialog-foot"},Qe)))}function na({t:e,eventId:t,spaceOptions:n=[],activeSpaceId:r}){let s=U(),l=t?s.events.find(I=>I.id===t):null,[p,i]=o.default.useState(r||n[0]?.id||""),[m,b]=o.default.useState(!1),[d,c]=o.default.useState("");if(!l)return o.default.createElement(Q,{title:e("Create task"),onClose:W,width:420},o.default.createElement("p",{className:"tb-hint"},e("Event not found.")));let k=(n.find(I=>I.id===p)||n[0]||null)?.label||e("Default space"),C=l.endDate||l.date,N=`${l.date} ${Y(l.start)} \u2013 ${C===l.date?"":`${C} `}${Y(l.end)}`,T=async I=>{if(I.preventDefault(),m)return;if(!p){c(e("Choose a space for the task."));return}c(""),b(!0);let L=await A.eventToTask(l.id,p);b(!1),L&&(W(),D(e("Task created from event")))};return o.default.createElement(Q,{title:e("Create task"),onClose:W,width:440},o.default.createElement("form",{className:"tb-form",onSubmit:T},o.default.createElement("div",{className:"tb-event-task-summary"},o.default.createElement("b",{className:"tb-event-task-name"},l.title),o.default.createElement("span",{className:"tb-hint"},N)),o.default.createElement("label",{className:"tb-field tb-event-space"},o.default.createElement("span",null,e("Space")),o.default.createElement("select",{value:p,disabled:m,onChange:I=>i(I.target.value)},n.map(I=>o.default.createElement("option",{key:I.id,value:I.id},I.label)))),o.default.createElement("p",{className:"tb-hint"},e("The task is added to the todo column of {space}.",{space:k})),d?o.default.createElement("p",{className:"tb-error"},d):null,o.default.createElement("div",{className:"tb-dialog-foot"},o.default.createElement("button",{type:"button",className:"tb-btn",onClick:W},e("Cancel")),o.default.createElement("span",{className:"tb-spacer"}),o.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:m||!p},e("Create task")))))}function We(e){return e.macSource?.calendarId?`mac:${e.macSource.calendarId}`:"board"}function ra({t:e,options:t,selected:n,onSelect:r,single:s=!1}){let[l,p]=o.default.useState(""),i=o.default.useId(),m=new Map;for(let{name:d}of t)m.set(d,(m.get(d)||0)+1);let b=t.filter(d=>d.name.toLowerCase().includes(l.trim().toLowerCase()));return o.default.createElement("div",{className:"tb-cal-form"},o.default.createElement("div",{className:"tb-cal-search"},o.default.createElement(Re,{size:16}),o.default.createElement("input",{type:"search","aria-label":e("Search calendars"),placeholder:e("Search calendars"),value:l,onChange:d=>p(d.target.value)})),o.default.createElement("div",{className:"tb-cal-choices",role:"group","aria-label":e("Calendars")},b.map(({id:d,name:c,hint:h})=>o.default.createElement("label",{key:d,className:n.has(d)?"is-selected":void 0},o.default.createElement("input",{type:s?"radio":"checkbox",name:i,checked:n.has(d),onChange:k=>r(d,k.target.checked)}),o.default.createElement("span",null,c,m.get(c)>1&&o.default.createElement("small",null,h||d)))),!b.length&&o.default.createElement("p",null,e("No calendars found"))))}function oa({t:e,events:t,filter:n}){let r=new Map;for(let i of t){if(!i.macSource?.calendarId)continue;let m=We(i),b=r.get(m);if(b&&b.createdAt>=i.createdAt)continue;let{name:d,calendarId:c}=i.macSource;r.set(m,{id:m,name:d||c,hint:c,createdAt:i.createdAt})}let s=[{id:"board",name:e("Board events"),hint:e("Local calendar")},...[...r.values()].sort((i,m)=>i.name.localeCompare(m.name)||i.id.localeCompare(m.id))],l=n??new Set(s.map(i=>i.id));function p(i,m){let b=new Set(l);m?b.add(i):b.delete(i),he([...b])}return o.default.createElement(Q,{title:e("Show calendars"),onClose:W,width:440,footer:o.default.createElement("div",{className:"tb-cal-filter-footer"},o.default.createElement("span",{className:"tb-cal-selected-count"},e("{n} calendars selected",{n:s.filter(i=>l.has(i.id)).length})),o.default.createElement("div",{className:"tb-cal-footer-actions"},o.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>he(null)},e("Show all calendars")),o.default.createElement("button",{type:"button",className:"tb-primary",onClick:W},e("Done selecting"))))},o.default.createElement(ra,{t:e,options:s,selected:l,onSelect:p}))}function ea({t:e,entries:t}){return t.length?o.default.createElement("ul",{className:"tb-cal-results"},t.map(({title:n,reason:r},s)=>o.default.createElement("li",{key:s},n&&o.default.createElement("strong",null,n," "),e(r)))):null}function sa({t:e,week:t}){let[n,r]=o.default.useState({from:t[0],to:t[6]}),[s,l]=o.default.useState("import"),[p,i]=o.default.useState([]),[m,b]=o.default.useState(null),[d,c]=o.default.useState(!0),[h,k]=o.default.useState(""),[C,N]=o.default.useState(null),[T,I]=o.default.useState(null),L=o.default.useId(),w=o.default.useCallback(async(u=!1)=>{if(c(!0),k(""),u){let P=await A.macCalendarAuthorize();if(!P?.ok){k(P?.error||"Calendar authorization request failed"),c(!1);return}}let S=await A.macCalendarList();S?.ok?b(S.calendars):(b(null),k(S?.error||"Calendar is unavailable")),c(!1)},[]);o.default.useEffect(()=>{w()},[w]);let f=h==="Calendar permission needed",v=(m??[]).filter(u=>s==="import"||u.writable);function g(){N(null),I(null),k("")}async function M(u){c(!0),k(""),I(null);let S={...n,mode:s,ids:p},P=u?await A.macCalendarConfirm({...S,token:C.token}):await A.macCalendarPreview(S);P?.ok?(u&&I(P),N(u?null:P)):(N(null),["Calendar permission needed","Calendar write-only access","Calendar access denied","Calendar access restricted"].includes(P?.error)&&b(null),k(P?.error||"Calendar is unavailable")),c(!1)}return o.default.createElement(Q,{title:e("Import / export"),onClose:d&&C?()=>{}:W,width:560,footer:o.default.createElement(o.default.Fragment,null,o.default.createElement("span",{className:"tb-spacer"}),f&&o.default.createElement("button",{type:"button",className:"tb-primary",disabled:d,onClick:()=>w(!0)},e("Connect Mac calendar")),!m&&h&&!f&&o.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>w()},e("Check calendar again")),m&&o.default.createElement("button",{type:"button",className:"tb-primary",disabled:d||!p.length||!n.from||!n.to||!!(C&&!C.count),onClick:()=>M(!!C)},e(C?s==="import"?"Confirm import":"Confirm export":"Preview transfer")))},o.default.createElement("div",{className:"tb-cal-form","aria-busy":d},m&&o.default.createElement("fieldset",{disabled:d},o.default.createElement("div",{className:"tb-cal-direction",role:"radiogroup","aria-label":e("Transfer direction")},[["import","Import from Mac"],["export","Export to Mac"]].map(([u,S])=>o.default.createElement("label",{key:u},o.default.createElement("input",{type:"radio",name:L,checked:s===u,onChange:()=>{l(u),i([]),g()}}),o.default.createElement("span",null,e(S))))),o.default.createElement("p",{className:"tb-cal-help"},e("Manual calendar transfer details")),o.default.createElement("div",{className:"tb-cal-date-range"},[["from","Start date"],["to","End date"]].map(([u,S])=>o.default.createElement("label",{key:u},e(S),o.default.createElement("input",{type:"date",value:n[u],onChange:P=>{r({...n,[u]:P.target.value}),g()}})))),o.default.createElement(ra,{key:s,t:e,options:v,selected:new Set(p),single:s==="export",onSelect:(u,S)=>{i(s==="export"?[u]:S?[...p,u]:p.filter(P=>P!==u)),g()}}),s==="export"&&!v.length&&o.default.createElement("p",null,e("No writable calendar"))),d&&o.default.createElement("p",{role:"status",className:"tb-cal-notice"},e("Reading calendar\u2026")),h&&o.default.createElement("p",{role:f?"status":"alert",className:`tb-cal-notice ${f?"":"is-error"}`},e(h)),C&&o.default.createElement("div",{className:"tb-cal-summary","aria-live":"polite"},o.default.createElement("p",null,e("{n} ready, {skipped} skipped",{n:C.count,skipped:C.skipped.length})),o.default.createElement(ea,{t:e,entries:[...C.warnings,...C.skipped]})),T&&o.default.createElement("div",{className:"tb-cal-summary","aria-live":"polite"},o.default.createElement("p",null,e("{n} added, {skipped} skipped, {failed} failed",{n:T.added,skipped:T.skipped.length,failed:T.failed.length})),o.default.createElement(ea,{t:e,entries:[...T.failed,...T.skipped]}))))}var ia=`/* \u4EFB\u52A1\u770B\u677F\u6837\u5F0F\uFF1A\u989C\u8272\u8D70 DSH \u8BED\u4E49 token\uFF0C\u5217\u4E0E\u5361\u7247\u7528\u4F4E\u9971\u548C\u5F69\u8272\u70B9\u7F00\u3002 */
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
  .tb-cal-head-actions .tb-cal-tool, .tb-cal-head-actions .tb-cal-create { min-width: 34px; padding-inline: 8px; }
}
.tb-cal-head-actions .tb-cal-tool { height: 34px; padding-inline: 10px; background: var(--tb-surface); }
.tb-cal-tool:hover, .tb-cal-tool.is-filtered {
  border-color: color-mix(in srgb, var(--tb-brand) 34%, var(--tb-line));
  background: color-mix(in srgb, var(--tb-brand) 9%, var(--tb-surface));
}
.tb-cal-tool-count {
  min-width: 20px;
  padding: 1px 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tb-brand) 15%, var(--tb-surface));
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-size: 11px;
}
.tb-cal-filter-empty { display: flex; align-items: center; gap: 8px; padding: 8px; }
.tb-dialog:has(.tb-cal-form) { min-width: 0; max-width: 100%; }
.tb-cal-form, .tb-cal-form fieldset { display: grid; gap: 12px; min-width: 0; }
.tb-cal-form fieldset { margin: 0; padding: 0; border: 0; }
.tb-cal-form p { margin: 0; }
.tb-cal-filter-footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; width: 100%; }
.tb-cal-footer-actions { margin-inline-start: auto; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
.tb-cal-selected-count, .tb-cal-help { color: var(--tb-ink2); font-size: 12px; line-height: 1.55; }
.tb-cal-form label { display: grid; gap: 5px; min-width: 0; }
.tb-cal-search, .tb-cal-form input[type="date"] {
  min-width: 0;
  min-height: 36px;
  border: 1px solid var(--tb-line);
  border-radius: 9px;
  background: var(--tb-surface);
}
.tb-cal-search { display: flex; align-items: center; gap: 8px; padding-inline: 10px; color: var(--tb-ink2); }
.tb-cal-search:focus-within { border-color: var(--tb-brand); }
.tb-cal-search input {
  width: 100%;
  min-width: 0;
  min-height: 34px;
  border: 0;
  background: transparent;
  color: var(--tb-ink);
}
.tb-cal-search input:focus-visible { outline-offset: -2px; }
.tb-cal-form input[type="date"] { width: 100%; padding: 6px 9px; color: var(--tb-ink); color-scheme: light; }
body[data-ds-dark-theme] .tb-cal-form input[type="date"] { color-scheme: dark; }
.tb-cal-direction {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--tb-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--tb-ink) 5%, var(--tb-surface));
}
.tb-cal-direction label { position: relative; display: flex; text-align: center; }
.tb-cal-direction input { position: absolute; opacity: 0; pointer-events: none; }
.tb-cal-direction span {
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 32px;
  padding: 4px 6px;
  border-radius: 7px;
  border: 1px solid transparent;
  color: var(--tb-ink2);
  overflow-wrap: anywhere;
  cursor: pointer;
}
.tb-cal-direction input:checked + span {
  background: var(--tb-overlay);
  border-color: var(--tb-line);
  color: var(--tb-ink);
  font-weight: 600;
}
.tb-cal-direction input:focus-visible + span { outline: 2px solid var(--tb-brand); }
.tb-cal-date-range { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); gap: 8px; }
.tb-cal-choices, .tb-cal-results { max-height: min(220px, 34vh); overflow-y: auto; overflow-wrap: anywhere; }
.tb-cal-choices {
  padding: 4px;
  border: 1px solid var(--tb-line);
  border-radius: 10px;
  background: var(--tb-surface);
}
.tb-cal-choices label { display: flex; align-items: flex-start; gap: 8px; padding: 8px; border-radius: 6px; cursor: pointer; }
.tb-cal-choices label:hover { background: color-mix(in srgb, var(--tb-ink) 5%, transparent); }
.tb-cal-choices label.is-selected { background: color-mix(in srgb, var(--tb-brand) 10%, transparent); }
.tb-cal-choices input { flex: none; margin: 2px 0 0; accent-color: var(--tb-brand); }
.tb-cal-choices small { display: block; color: var(--tb-ink2); }
.tb-cal-choices > p { padding: 10px; color: var(--tb-ink2); }
.tb-cal-notice, .tb-cal-summary { padding: 10px 12px; border: 1px solid var(--tb-line); border-radius: 9px; background: var(--tb-surface); }
.tb-cal-notice.is-error {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, var(--tb-line));
  color: var(--dsw-alias-state-error-primary);
}
.tb-cal-summary > p { font-weight: 600; }
.tb-cal-results { margin: 8px 0 0; padding-inline-start: 18px; color: var(--tb-ink2); }
.tb-cal-results li + li { margin-top: 5px; }
`;var E=X(require("react"),1);var Ja=[{id:"read-only",key:"Read only"},{id:"workspace-write",key:"Workspace write (recommended)"},{id:"agent-full-access",key:"Full access"}];function la(e,t){switch(e?.state){case"ready":return t("Codex available");case"no-codex":return t("Codex missing");case"no-login":return t("Codex not logged in");case"no-adapter":return t("ACP adapter missing");case"error":return t("Codex runtime error");default:return t("Not checked yet")}}function ca({t:e}){let n=U().agent,r=n?.status,s=n?.config||{},[l,p]=E.default.useState(()=>({codexPath:s.codexPath||"",adapterCommand:s.adapterCommand||"",model:s.model||"",permissionMode:s.permissionMode||"workspace-write",autoApprove:s.autoApprove!==!1})),[i,m]=E.default.useState(!!s.adapterCommand),[b,d]=E.default.useState(""),[c,h]=E.default.useState(null),k=g=>p(M=>({...M,...g})),C=(g,M)=>{if(!g){h({text:M||e("No response from the host"),error:!0});return}let u=g.state==="ready";h({text:M||g.message||la(g,e),error:!u})},N=async()=>{if(b)return;d("detect");let g=await A.detectAgent();d(""),C(g?.agent?.status,g?.agent?.status?.message)},T=async()=>{if(b)return;d("test");let g=await A.testAgent();d(""),g&&(g.ok?h({text:g.models?.length?`${e("Connection OK")} \xB7 ${e("Models")}: ${g.models.join(", ")}`:e("Connection OK"),error:!1}):h({text:g.error||e("Connection failed"),error:!0}))},I=async g=>{if(g.preventDefault(),b)return;d("save");let M=await A.saveAgent(l);if(d(""),!!M){if(!M.ok){h({text:M.error||e("Could not save"),error:!0});return}C(M.agent?.status,e("Codex config saved")),D(e("Codex config saved"))}};E.default.useEffect(()=>{let g=r?.checkedAt||0;(!g||Date.now()-g>5*6e4)&&N()},[]);let L=r?.state||"unknown",w=r?.adapter?.command?.length?r.adapter.command.join(" "):"",f=Array.isArray(r?.models)?r.models:[],v=r?.codex;return E.default.createElement("form",{className:"tb-form tb-agent-form",onSubmit:I},E.default.createElement("div",{className:`tb-agent-status is-${L}`},E.default.createElement("span",{className:"tb-agentdot"}),E.default.createElement("div",{className:"tb-agent-status-text"},E.default.createElement("b",null,la(r,e)),E.default.createElement("span",null,r?.message||e("Not checked yet"))),b==="detect"?E.default.createElement("span",{className:"tb-agent-busy"},e("Checking\u2026")):null),E.default.createElement("dl",{className:"tb-agent-facts"},E.default.createElement("dt",null,e("Installed at")),E.default.createElement("dd",null,v?.path?E.default.createElement("code",null,v.path):"\u2014"),E.default.createElement("dt",null,e("Version")),E.default.createElement("dd",null,v?.version||"\u2014"),E.default.createElement("dt",null,e("Login")),E.default.createElement("dd",null,v?.login||"\u2014"),E.default.createElement("dt",null,e("ACP adapter")),E.default.createElement("dd",null,w?E.default.createElement("code",null,w):"\u2014")),E.default.createElement("label",{className:"tb-field"},E.default.createElement("span",null,e("Codex CLI path")),E.default.createElement("input",{value:l.codexPath,placeholder:e("Auto-detect"),onChange:g=>k({codexPath:g.target.value})}),E.default.createElement("p",{className:"tb-hint"},e("Leave empty to auto-detect. It is passed to the adapter as CODEX_PATH."))),E.default.createElement("label",{className:"tb-field"},E.default.createElement("span",null,e("Default model")),E.default.createElement("input",{value:l.model,list:"tb-codex-models",placeholder:e("Codex default"),onChange:g=>k({model:g.target.value})}),E.default.createElement("datalist",{id:"tb-codex-models"},f.map(g=>E.default.createElement("option",{key:g,value:g}))),E.default.createElement("p",{className:"tb-hint"},e("Leave empty to use the Codex default model."))),E.default.createElement("label",{className:"tb-field"},E.default.createElement("span",null,e("Run permission")),E.default.createElement("select",{value:l.permissionMode,onChange:g=>k({permissionMode:g.target.value})},Ja.map(g=>E.default.createElement("option",{key:g.id,value:g.id},e(g.key)))),E.default.createElement("p",{className:"tb-hint"},l.permissionMode==="agent-full-access"?e("Full access lets Codex run without the workspace sandbox. Use it only for cards you trust."):e("Codex sandbox keeps runs inside the card workspace."))),E.default.createElement("label",{className:"tb-agent-check"},E.default.createElement("input",{type:"checkbox",checked:l.autoApprove!==!1,onChange:g=>k({autoApprove:g.target.checked})}),E.default.createElement("span",null,E.default.createElement("b",null,e("Auto-approve tool calls")),E.default.createElement("small",null,e("Unattended cards need this. The Codex sandbox still applies.")))),E.default.createElement("button",{type:"button",className:"tb-agent-advanced",onClick:()=>m(g=>!g)},i?"\u2212":"+"," ",e("Advanced")),i?E.default.createElement("label",{className:"tb-field"},E.default.createElement("span",null,e("ACP adapter command")),E.default.createElement("input",{value:l.adapterCommand,placeholder:"npx -y @agentclientprotocol/codex-acp",onChange:g=>k({adapterCommand:g.target.value})}),E.default.createElement("p",{className:"tb-hint"},e("Leave empty to use npx or a codex-acp already on PATH."))):null,c?E.default.createElement("p",{className:c.error?"tb-agent-message is-error":"tb-agent-message is-ok"},c.error?null:E.default.createElement(de,{size:14}),c.text):null,E.default.createElement("div",{className:"tb-dialog-foot"},E.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!b,onClick:N},E.default.createElement(Fe,{size:14}),e("Recheck")),E.default.createElement("button",{type:"button",className:"tb-btn",disabled:!!b,onClick:T},e(b==="test"?"Testing\u2026":"Test connection")),E.default.createElement("span",{className:"tb-spacer"}),E.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:!!b},e(b==="save"?"Saving\u2026":"Save"))))}var Za=/!\[([^\]]*)\]\((\/task-board\/image\/img_[A-Za-z0-9]+\.(?:png|jpe?g|gif|webp))\)/g;function qe(e){let t=typeof e=="string"?e:"";if(!t)return[];let n=[],r=0;for(let s of t.matchAll(Za))s.index>r&&n.push({type:"text",text:t.slice(r,s.index)}),n.push({type:"image",src:s[2],alt:s[1].trim()}),r=s.index+s[0].length;return r<t.length&&n.push({type:"text",text:t.slice(r)}),n}function da(e){return qe(e).filter(t=>t.type==="image")}function Oe(e,t="\u56FE\u7247"){return qe(e).map(n=>n.type==="image"?n.alt||t:n.text).join("")}function pa(e,t,n,r){let s=typeof e=="string"?e:"",l=Math.max(0,Math.min(Number(n)||0,s.length)),p=Math.max(l,Math.min(Number(r)||l,s.length)),i=s.slice(0,l),m=s.slice(p),b=i&&!i.endsWith(`
`)?`
`:"",d=m&&!m.startsWith(`
`)?`
`:"";return{value:`${i}${b}${t}${d}${m}`,caret:`${i}${b}${t}`.length}}function ua(e){return String(e||"").replace(/\.[^.]+$/,"").replace(/[\[\]()<>!]/g," ").replace(/\s+/g," ").trim().slice(0,60)}var H=X(require("react"),1);var en="image/png,image/jpeg,image/gif,image/webp",ma=e=>!!e&&(e.type===""||/^image\//i.test(e.type));function ot(e){if(!e)return[];let t=Array.from(e.files||[]);return t.length?t:Array.from(e.items||[]).filter(n=>n.kind==="file").map(n=>n.getAsFile()).filter(Boolean)}function ba(e){return e?Array.from(e.types||[]).includes("Files")?!0:ot(e).length>0:!1}function fa({text:e,t,className:n=""}){let r=H.default.useMemo(()=>qe(e),[e]);return r.length?H.default.createElement("div",{className:`tb-prose ${n}`.trim()},r.map((s,l)=>s.type==="image"?H.default.createElement("a",{key:l,className:"tb-note-figure",href:s.src,target:"_blank",rel:"noreferrer",title:s.alt||t("Image")},H.default.createElement("img",{src:s.src,alt:s.alt||"",loading:"lazy",decoding:"async"})):H.default.createElement("span",{key:l},s.text))):null}function st({value:e,onChange:t,t:n,rows:r=6,maxLength:s=2e4,autoFocus:l=!1,placeholder:p,ariaLabel:i}){let m=H.default.useRef(null),b=H.default.useRef(null),d=H.default.useRef(e);d.current=e;let[c,h]=H.default.useState(0),[k,C]=H.default.useState(!1),N=f=>{if(!f.length)return!1;let v=m.current,g=v?.selectionStart??d.current.length,M=v?.selectionEnd??g,u=pa(d.current,f.join(`
`),g,M);return u.value.length>s?(D(n("The description is too long to add an image."),{error:!0}),!1):(t(u.value),d.current=u.value,requestAnimationFrame(()=>{v?.focus(),v?.setSelectionRange(u.caret,u.caret)}),!0)},T=async f=>{let v=Array.from(f||[]);if(!v.length)return;let g=v.filter(ma);if(!g.length){D(n("Images must be PNG, JPEG, GIF or WebP."),{error:!0});return}h(M=>M+1);try{let M=[];for(let u of g){if(u.size>kt){D(n("Images must be 8 MB or smaller."),{error:!0});continue}let S=await Ct(u);M.push(`![${ua(u.name)||n("Image")}](${S.url})`)}N(M)&&D(n("Image inserted"))}catch(M){D(M?.message||n("Image upload failed"),{error:!0})}finally{h(M=>Math.max(0,M-1))}},I=f=>{let v=ot(f.clipboardData).filter(ma);v.length&&(f.preventDefault(),T(v))},L=f=>{ba(f.dataTransfer)&&(f.preventDefault(),C(!1),T(ot(f.dataTransfer)))},w=da(e);return H.default.createElement("div",{className:`tb-note-editor${k?" is-dragging":""}`,onDragOver:f=>{ba(f.dataTransfer)&&(f.preventDefault(),f.dataTransfer.dropEffect="copy",C(!0))},onDragLeave:f=>{f.currentTarget.contains(f.relatedTarget)||C(!1)},onDrop:L},H.default.createElement("div",{className:"tb-note-tools"},H.default.createElement("button",{type:"button",className:"tb-btn",disabled:c>0,onClick:()=>b.current?.click()},H.default.createElement(Qt,{size:13}),c>0?n("Uploading image\u2026"):n("Insert image")),H.default.createElement("span",{className:"tb-hint"},n("Paste or drop an image here.")),H.default.createElement("input",{ref:b,type:"file",accept:en,multiple:!0,style:{display:"none"},onChange:f=>{let v=Array.from(f.target.files||[]);f.target.value="",T(v)}})),H.default.createElement("textarea",{ref:m,rows:r,value:e,maxLength:s,autoFocus:l,"aria-label":i||n("Description"),placeholder:p,onChange:f=>t(f.target.value),onPaste:I}),w.length?H.default.createElement("div",{className:"tb-note-thumbs"},w.map((f,v)=>H.default.createElement("a",{key:v,href:f.src,target:"_blank",rel:"noreferrer",title:f.alt||n("Image")},H.default.createElement("img",{src:f.src,alt:f.alt||"",loading:"lazy"})))):null)}var ee={todo:{key:"Todo",accent:"#8ea6f4"},doing:{key:"In progress",accent:"#f0b07c"},review:{key:"In review",accent:"#ef93b7"},done:{key:"Done",accent:"#74cbaa"}},tn=[{id:"all",key:"All"},{id:"active",key:"Active"},{id:"review",key:"To review"}],an=[{id:"today",key:"Today"},{id:"7d",key:"Last 7 days"},{id:"30d",key:"Last 30 days"},{id:"all",key:"All"}],ga=["MO","TU","WE","TH","FR","SA","SU"],xa={MO:"Mon",TU:"Tue",WE:"Wed",TH:"Thu",FR:"Fri",SA:"Sat",SU:"Sun"},nn=[{id:"hourly",key:"Hourly"},{id:"daily",key:"Daily"},{id:"weekly",key:"Weekly"}],rn=["00","05","10","15","20","25","30","35","40","45","50","55"];function on(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{return""}}function va(){let e=new Date().getDay();return["SU","MO","TU","WE","TH","FR","SA"][e]||"MO"}function sn(e){let t=Number(String(e||"09:00").slice(3,5))||0;return String(Math.round(t/5)*5%60).padStart(2,"0")}function it(e,t){if(!e)return"";let n=e.time||"09:00";if(e.frequency==="hourly")return t("Every hour at :{minute}",{minute:n.slice(3,5)});if(e.frequency==="weekly"){let r=e.weekdays?.length?e.weekdays:["MO"];return t("Weekly on {days} at {time}",{days:r.map(s=>t(xa[s])).join(" "),time:n})}return e.frequency==="daily"?t("Daily at {time}",{time:n}):e.rrule?t("Custom schedule"):t("Scheduled")}function ya(e){return{frequency:e.frequency,time:e.time,weekdays:e.frequency==="weekly"?e.weekdays:[],timeZone:on()}}function lt(){return{frequency:"daily",time:"09:00",weekdays:[va()]}}function ct(e){let t=String(e||"").replace(/[\\/]+$/,""),n=t.split(/[\\/]/);return n[n.length-1]||t}function wa(e){return e?e.title||ct(e.path):""}function ln(e){return e?e.workspaceTitle||ct(e.workspacePath):""}function Be(e,t){return!e||e.id===ae?t("Default space"):e.name||t("Default space")}function cn({t:e,spaces:t,activeSpaceId:n,counts:r}){let[s,l]=a.default.useState(!1),p=a.default.useRef(null);a.default.useEffect(()=>{if(!s)return;let c=k=>{p.current?.contains(k.target)||l(!1)},h=k=>{k.key==="Escape"&&l(!1)};return document.addEventListener("pointerdown",c),document.addEventListener("keydown",h),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("keydown",h)}},[s]);let i=t.length?t:[{id:ae,name:"",order:0}],m=i.find(c=>c.id===n)||i[0],b=c=>Number(r?.[c.id])||0,d=c=>{l(!1),c.id!==m.id&&St(c.id)};return a.default.createElement("div",{className:"tb-space",ref:p},a.default.createElement("button",{type:"button",className:`tb-space-btn ${s?"is-open":""}`,title:e("Switch space"),"aria-haspopup":"menu","aria-expanded":s,onClick:()=>l(c=>!c)},a.default.createElement(jt,{size:15}),a.default.createElement("span",{className:"tb-space-name"},Be(m,e)),a.default.createElement("span",{className:"tb-space-count"},b(m)),a.default.createElement(rt,{size:13,className:"tb-space-caret"})),s?a.default.createElement("div",{className:"tb-space-menu",role:"menu","aria-label":e("Spaces")},i.map(c=>a.default.createElement("div",{key:c.id,role:"menuitemradio","aria-checked":c.id===m.id,tabIndex:0,className:`tb-space-item ${c.id===m.id?"is-on":""}`,onClick:()=>d(c),onKeyDown:h=>{h.target===h.currentTarget&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d(c))}},a.default.createElement("span",{className:"tb-space-item-name"},Be(c,e)),a.default.createElement("span",{className:"tb-space-item-count"},b(c)),c.id===ae?null:a.default.createElement("button",{type:"button",className:"tb-space-del",title:e("Delete space"),"aria-label":e("Delete space"),onClick:h=>{h.stopPropagation(),l(!1),Mt(c.id)}},a.default.createElement(ve,{size:13})))),a.default.createElement("div",{className:"tb-space-sep"}),a.default.createElement("button",{type:"button",className:"tb-space-new",onClick:()=>{l(!1),Tt()}},a.default.createElement(ne,{size:14}),e("New space"))):null)}function dn({t:e}){let[t,n]=a.default.useState(""),[r,s]=a.default.useState(!1),l=a.default.useRef(null);a.default.useEffect(()=>{l.current?.focus()},[]);let p=async i=>{i.preventDefault();let m=t.trim();if(!m||r)return;s(!0);let b=await A.addSpace(m);s(!1),b&&(W(),D(e("Space created")))};return a.default.createElement("form",{className:"tb-form",onSubmit:p},a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Space name")),a.default.createElement("input",{ref:l,value:t,required:!0,maxLength:60,placeholder:e("e.g. Work"),onChange:i=>n(i.target.value)})),a.default.createElement("p",{className:"tb-hint"},e("Cards in different spaces stay separate.")),a.default.createElement("div",{className:"tb-dialog-foot"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:W},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:r||!t.trim()},e("Create space"))))}function pn({t:e,space:t,count:n}){let[r,s]=a.default.useState(!1),l=async()=>{if(r)return;s(!0);let p=await A.removeSpace(t.id);s(!1),p&&(W(),D(e("Space deleted")))};return a.default.createElement(Q,{title:e("Delete space"),onClose:W,width:440,footer:a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:"tb-btn",onClick:W},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"button",className:"tb-btn is-danger",disabled:r,onClick:l},e("Delete space")))},a.default.createElement("div",{className:"tb-confirm"},a.default.createElement("p",{className:"tb-muted"},e("Delete the space {name}?",{name:Be(t,e)})),a.default.createElement("p",{className:"tb-muted"},e("Its {n} cards move to the default space.",{n}))))}function Ea({t:e,value:t,onChange:n}){let r=t.frequency||"daily",s=Array.isArray(t.weekdays)?t.weekdays:[],l=i=>{let m=s.includes(i)?s.filter(b=>b!==i):[...s,i];n({weekdays:m.length?ga.filter(b=>m.includes(b)):[]})},p=i=>{n(i==="hourly"?{frequency:i,time:`00:${sn(t.time)}`}:{frequency:i,time:r==="hourly"?"09:00":t.time||"09:00"})};return a.default.createElement("div",{className:"tb-auto-editor"},a.default.createElement("div",{className:"tb-seg"},nn.map(i=>a.default.createElement("button",{key:i.id,type:"button",className:r===i.id?"is-on":"",onClick:()=>p(i.id)},e(i.key)))),r==="weekly"?a.default.createElement("div",{className:"tb-weekdays",role:"group","aria-label":e("Days")},ga.map(i=>a.default.createElement("button",{key:i,type:"button",className:s.includes(i)?"is-on":"","aria-pressed":s.includes(i),onClick:()=>l(i)},e(xa[i])))):null,r==="hourly"?a.default.createElement("label",{className:"tb-field tb-auto-time"},a.default.createElement("span",null,e("Minute")),a.default.createElement("select",{value:String(t.time||"00:00").slice(3,5),onChange:i=>n({time:`00:${i.target.value}`})},rn.map(i=>a.default.createElement("option",{key:i,value:i},`:${i}`)))):a.default.createElement("label",{className:"tb-field tb-auto-time"},a.default.createElement("span",null,e("Time")),a.default.createElement("input",{type:"time",value:t.time||"09:00",onChange:i=>n({time:i.target.value||"09:00"})})),a.default.createElement("p",{className:"tb-hint"},e("The card runs on its own and lands in review with the latest result.")))}function He(e){return typeof e.running=="boolean"?e.running:e.column==="doing"}function ka(e,t){switch(e.phase){case"queued":return t("Queued");case"thinking":return t("Thinking");case"tool":return t("Running {name}",{name:e.toolName||"tool"});case"writing":return t("Writing result");case"review":return t("Waiting for review");case"error":return t("Run failed");case"stopped":return t("Stopped");default:return""}}function Ca(e){if(e)try{let t=bt()?.get("uiWorkspace");t?.openSession?t.openSession(e):D("This deployment cannot open sessions",{error:!0})}catch(t){D(t?.message||String(t),{error:!0})}}function ha(e,t){let n=t.getBoundingClientRect();return e.clientY<n.top+n.height/2?"before":"after"}function un({task:e,t}){let n=He(e),r=ee[e.column]?.accent,s=ka(e,t),l=U(),[p,i]=a.default.useState(null);a.default.useEffect(()=>{l.dragging||i(null)},[l.dragging]);let m={draggable:!0,style:{"--tb-accent":r},tabIndex:0,"aria-label":e.title,onClick:()=>ie(e.id),onKeyDown:d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),ie(e.id))},onDragStart:d=>{d.dataTransfer.effectAllowed="move",d.dataTransfer.setData("text/task-id",e.id),d.currentTarget.classList.add("is-dragging"),$({dragging:e.id})},onDragEnd:d=>{d.currentTarget.classList.remove("is-dragging"),$({dragging:null})},onDragOver:d=>{let c=l.dragging;if(!c||c===e.id)return;let h=l.tasks.find(C=>C.id===c);if(!h||h.column!==e.column)return;d.preventDefault(),d.stopPropagation(),d.dataTransfer.dropEffect="move";let k=ha(d,d.currentTarget);k!==p&&i(k)},onDragLeave:d=>{d.currentTarget.contains(d.relatedTarget)||i(null)},onDrop:d=>{let c=l.dragging;if(!c||c===e.id)return;let h=l.tasks.find(k=>k.id===c);!h||h.column!==e.column||(d.preventDefault(),d.stopPropagation(),i(null),A.reorder(c,e.id,ha(d,d.currentTarget)))}},b=p?` is-drop-${p}`:"";return e.column==="done"?a.default.createElement("article",{...m,className:`tb-card is-compact${b}`},a.default.createElement("div",{className:"tb-done-line"},a.default.createElement("span",{className:"tb-done-dot","aria-hidden":"true"}),a.default.createElement("h3",{className:"tb-card-title",title:e.note?Oe(e.note,t("Image")):e.title},e.title)),a.default.createElement("div",{className:"tb-done-meta"},a.default.createElement("span",{title:Ie(e.finishedAt||e.updatedAt,J())},ge(e.finishedAt||e.updatedAt,t)),e.tag?a.default.createElement("span",{className:"tb-done-tag"},`#${e.tag}`):null)):a.default.createElement("article",{...m,className:`tb-card ${n?"is-running":""}${b}`},a.default.createElement("div",{className:"tb-card-chips"},e.tag?a.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.workspacePath?a.default.createElement("span",{className:"tb-chip is-quiet",title:e.workspacePath},a.default.createElement(Ot,{size:11}),ln(e)):null,e.automation?a.default.createElement("span",{className:`tb-chip is-time ${e.automation.active?"":"is-muted"}`,title:it(e.automation,t)},a.default.createElement($e,{size:11}),it(e.automation,t)):null,e.executor==="codex"?a.default.createElement("span",{className:"tb-chip is-codex",title:t("Runs over ACP with the local Codex CLI.")},a.default.createElement(Ee,{size:11}),t("Codex")):null,e.source==="session"?a.default.createElement("span",{className:"tb-chip is-quiet"},a.default.createElement(Le,{size:11}),t("From a session")):e.sessionId?a.default.createElement("span",{className:"tb-chip is-quiet"},a.default.createElement(Le,{size:11}),t("Session")):null),a.default.createElement("h3",{className:"tb-card-title"},e.title),e.note?a.default.createElement("p",{className:"tb-card-note"},Oe(e.note,t("Image"))):null,n?a.default.createElement("div",{className:"tb-card-live"},a.default.createElement("span",{className:"tb-pulse"}),a.default.createElement("span",null,s),e.steps?a.default.createElement("span",{className:"tb-steps"},`\xB7 ${e.steps}`):null):null,a.default.createElement("div",{className:"tb-card-progress"},a.default.createElement("div",{className:"tb-progress-top"},a.default.createElement("span",null,t("Progress")),a.default.createElement("b",null,`${e.progress}%`)),a.default.createElement(Vt,{value:e.progress})),a.default.createElement("footer",{className:"tb-card-foot"},a.default.createElement(Kt,{size:24}),a.default.createElement("span",{className:"tb-time"},ge(e.updatedAt,t)),a.default.createElement("span",{className:"tb-spacer"}),e.sessionId?a.default.createElement(K,{icon:ye,label:t("Open session"),onClick:()=>Ca(e.sessionId)}):null,n?a.default.createElement(K,{icon:nt,label:t("Stop"),onClick:async()=>{await A.stop(e.id)&&D(t(e.executor==="codex"?"Stopped the Codex run":"Stopped the run"))}}):a.default.createElement(K,{icon:Pe,label:e.sessionId?t("Rerun"):t("Run"),onClick:async()=>{await A.dispatch(e.id)&&D(t(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}})))}function mn({column:e,tasks:t,total:n,t:r,spaceId:s,doneRange:l,onDoneRangeChange:p}){let i=ee[e],[m,b]=a.default.useState(!1),d=e==="done"?t.length:n;return a.default.createElement("section",{className:`tb-col ${m?"is-over":""}`,"data-column":e,style:{"--tb-accent":i.accent},onDragOver:c=>{c.preventDefault(),c.dataTransfer.dropEffect="move",m||b(!0)},onDragLeave:c=>{c.currentTarget.contains(c.relatedTarget)||b(!1)},onDrop:c=>{c.preventDefault(),b(!1);let h=c.dataTransfer.getData("text/task-id");h&&(t.some(k=>k.id===h)?A.reorder(h,null):A.move(h,e))}},a.default.createElement("header",{className:"tb-col-head"},a.default.createElement("span",{className:"tb-col-dot"}),a.default.createElement("h2",null,r(i.key)),a.default.createElement("span",{className:"tb-col-count"},d),a.default.createElement("span",{className:"tb-spacer"}),e==="done"&&n?a.default.createElement(K,{icon:ve,label:r("Clear done"),onClick:async()=>{await A.clearDone(s)&&D(r("Done cards cleared"))}}):null,a.default.createElement(K,{icon:ne,label:r("Add a task"),onClick:()=>Ve(e)})),e==="done"?a.default.createElement("div",{className:"tb-done-filter"},a.default.createElement("select",{value:l,"aria-label":r("Filter done by date"),onChange:c=>p(c.target.value)},an.map(c=>a.default.createElement("option",{key:c.id,value:c.id},r(c.key)))),a.default.createElement("span",{className:"tb-done-total"},r("{n} cards",{n}))):null,a.default.createElement("div",{className:"tb-col-body"},t.map(c=>a.default.createElement(un,{key:c.id,task:c,t:r})),n===0?a.default.createElement("div",{className:"tb-empty"},r("No cards yet")):e==="done"&&t.length===0?a.default.createElement("div",{className:"tb-empty"},r("No done cards match this filter")):null))}function bn({t:e,space:t,tasks:n}){let r=t?.queue,s=r?.active===!0,l=s&&r.cardIds?.length||0,p=s?Math.min(r.index||0,l):0,i=(n||[]).filter(N=>N.column==="todo"&&!N.automation&&!He(N)),m=(n||[]).filter(N=>N.column==="todo"&&!He(N)),[b,d]=a.default.useState(!1),c=a.default.useRef(s);a.default.useEffect(()=>{c.current&&!s&&(r?.stopped?D(e("Queue stopped; the running card finishes first")):r?.error?D(e("Queue finished, but some cards need review"),{error:!0}):D(e("Queue finished"))),c.current=s},[s,r?.stopped,r?.error]),a.default.useEffect(()=>{s&&d(!1)},[s]);let h=async()=>{d(!1);let N=await A.startQueue(t?.id);N?.ok&&D(e("Queue started: {n} cards",{n:N.count}))},k=async()=>{await A.stopQueue(t?.id)},C=()=>{i.length&&d(!0)};return a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:`tb-queue ${s?"is-active":""}`,disabled:!s&&!i.length,title:s?e("Stop the queue"):i.length?e("Run {n} todo cards from top to bottom; finished cards go to Done.",{n:i.length}):m.length?e("Scheduled cards are not part of the queue."):e("Add todo cards to run them in order."),"aria-label":e(s?"Stop the queue":"Run todo in order"),onClick:s?k:C},s?a.default.createElement("span",{className:"tb-pulse"}):a.default.createElement(Pe,{size:13}),a.default.createElement("span",null,s?e("Queue {done}/{total}",{done:p,total:l}):e("Run todo in order")),s?a.default.createElement(nt,{size:13}):i.length?a.default.createElement("span",{className:"tb-queue-count"},i.length):null),b?a.default.createElement(Q,{title:e("Run todo in order?"),onClose:()=>d(!1),width:440,footer:a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>d(!1)},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:h},a.default.createElement(Pe,{size:13}),e("Start")))},a.default.createElement("div",{className:"tb-confirm"},a.default.createElement("p",null,e("This runs the {n} todo cards in this space from top to bottom.",{n:i.length})),a.default.createElement("p",{className:"tb-muted"},e("Finished cards move to Done; failed cards stay in review.")))):null)}var fn=[{id:"board",key:"Task board"},{id:"calendar",key:"Calendar"}];function gn(e,t){try{return new Intl.DateTimeFormat(t,{month:"long"}).format(e)}catch{return""}}function hn({t:e,view:t}){return a.default.createElement("div",{className:"tb-viewtabs",role:"tablist","aria-label":e("View")},fn.map(n=>a.default.createElement("button",{key:n.id,type:"button",role:"tab","aria-selected":t===n.id,className:t===n.id?"is-on":"",onClick:()=>Nt(n.id)},e(n.key))))}function xn({t:e,view:t,week:n,onShiftWeek:r,tasks:s,query:l,filter:p,spaces:i,activeSpaceId:m,spaceCounts:b,activeSpace:d,weekEventCount:c,macCalendarAvailable:h,calendarFilterCount:k}){let C=new Date,N=J(),T=t==="calendar",I="",L="";try{I=gn(T&&n?.[3]?new Date(`${n[3]}T00:00:00`):C,N),L=new Intl.DateTimeFormat(N,{month:"long",day:"numeric",weekday:"long"}).format(C)}catch{I="",L=C.toDateString()}let w=s.filter(v=>v.column==="doing").length,f=s.filter(v=>v.column==="review").length;return a.default.createElement("header",{className:T?"tb-head tb-cal-header":"tb-head"},a.default.createElement("div",{className:"tb-head-main"},a.default.createElement("div",{className:"tb-head-id"},a.default.createElement("div",{className:"tb-head-title"},a.default.createElement(hn,{t:e,view:t}),I?a.default.createElement("span",{className:"tb-kicker"},I):null),!T&&a.default.createElement("p",{className:"tb-head-date"},e("Today is {date}",{date:L}),a.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} running",{n:w}),a.default.createElement("span",{className:"tb-sep"},"\xB7"),e("{n} to review",{n:f}))),a.default.createElement("div",{className:"tb-head-top-actions"},T?a.default.createElement("div",{className:"tb-weeknav",role:"group","aria-label":e("Calendar")},a.default.createElement("button",{type:"button",className:"tb-weeknav-step",title:e("Previous week"),"aria-label":e("Previous week"),onClick:()=>r(-7)},a.default.createElement(Ht,{size:15})),a.default.createElement("button",{type:"button",onClick:()=>r(0)},e("This week")),a.default.createElement("button",{type:"button",className:"tb-weeknav-step",title:e("Next week"),"aria-label":e("Next week"),onClick:()=>r(7)},a.default.createElement(rt,{size:15}))):a.default.createElement(a.default.Fragment,null,a.default.createElement(cn,{t:e,spaces:i,activeSpaceId:m,counts:b}),a.default.createElement(bn,{key:d?.id,t:e,space:d,tasks:s})))),a.default.createElement("div",{className:T?"tb-cal-toolbar":"tb-head-bottom"},T?a.default.createElement(a.default.Fragment,null,a.default.createElement("p",{className:"tb-head-date tb-weekmeta"},a.default.createElement("b",null,Wt(n,N)),a.default.createElement("span",{className:"tb-cal-week-count"},a.default.createElement("span",{className:"tb-sep","aria-hidden":"true"},"\xB7"),e("{n} events this week",{n:c}))),a.default.createElement("div",{className:"tb-head-bottom-actions tb-cal-head-actions"},a.default.createElement("button",{type:"button",className:`tb-btn tb-cal-tool ${k===null?"":"is-filtered"}`,"aria-haspopup":"dialog",title:e("Show calendars"),onClick:()=>$({dialog:{kind:"calendar-filter"}})},a.default.createElement(Gt,{size:15}),a.default.createElement("span",{className:"tb-cal-tool-label"},e("Show calendars")),k!==null&&a.default.createElement("span",{className:"tb-cal-tool-count","aria-label":e("{n} calendars selected",{n:k})},k)),h&&a.default.createElement("button",{type:"button",className:"tb-btn tb-cal-tool","aria-haspopup":"dialog",title:e("Import / export"),onClick:()=>$({dialog:{kind:"mac-calendar"}})},a.default.createElement(Yt,{size:15}),a.default.createElement("span",{className:"tb-cal-tool-label"},e("Import / export"))),a.default.createElement("button",{type:"button",className:"tb-primary tb-cal-create",title:e("New event"),onClick:()=>Me({date:n?.includes(Z())?Z():n?.[0]||Z(),start:540,end:600})},a.default.createElement(ne,{size:15}),a.default.createElement("span",{className:"tb-cal-tool-label"},e("New event"))))):a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"tb-head-overview"},a.default.createElement("div",{className:"tb-filters",role:"group","aria-label":e("Task board overview")},tn.map(v=>a.default.createElement("button",{key:v.id,type:"button",className:p===v.id?"is-on":"","aria-pressed":p===v.id,onClick:()=>Dt(v.id)},e(v.key)))),a.default.createElement("label",{className:"tb-search"},a.default.createElement(Re,{size:15}),a.default.createElement("input",{type:"search",value:l,placeholder:e("Search cards"),"aria-label":e("Search cards"),onChange:v=>Ye(v.target.value)}),l?a.default.createElement("button",{type:"button",className:"tb-search-clear","aria-label":e("Close"),onClick:()=>Ye("")},a.default.createElement(we,{size:13})):null)),a.default.createElement("div",{className:"tb-head-bottom-actions"},a.default.createElement("button",{type:"button",className:"tb-primary",onClick:()=>Ve("todo")},a.default.createElement(ne,{size:15}),e("New task")),a.default.createElement(vn,{t:e})))))}function vn({t:e}){let n=U().agent?.status,r=n?.state||"unknown",s=n?.state==="ready"?e("Codex available"):e("Codex runtime");return a.default.createElement("button",{type:"button",className:`tb-agentbtn is-${r}`,onClick:()=>zt(),title:`${s} \xB7 ${n?.message||e("Not checked yet")}`,"aria-label":e("Codex agent")},a.default.createElement(Ee,{size:16}),a.default.createElement("span",{className:"tb-agentdot","aria-hidden":"true"}))}function yn({t:e,defaultColumn:t,tags:n,workspaces:r,spaceId:s}){let[l,p]=a.default.useState(""),[i,m]=a.default.useState(""),[b,d]=a.default.useState(""),[c,h]=a.default.useState(t||"todo"),[k,C]=a.default.useState(""),[N,T]=a.default.useState("dsh"),[I,L]=a.default.useState(!1),[w,f]=a.default.useState(lt),[v,g]=a.default.useState(!1),M=a.default.useRef(null);a.default.useEffect(()=>{M.current?.focus()},[]);let u=Array.isArray(r)?r:[],P=U().agent?.status?.state==="ready",_=async R=>{if(R.preventDefault(),!l.trim()||v)return;g(!0);let G=k?u.find(V=>V.id===k):null,te={title:l,note:i,tag:b,column:c,spaceId:s,executor:N,workspaceId:G?.id??null,workspacePath:G?.path??null,workspaceTitle:G?.title??null};I&&(te.automation=ya(w));let re=await A.add(te);g(!1),re&&(W(),re.warning?D(re.warning,{error:!0}):D(e("Card added")))};return a.default.createElement("form",{className:"tb-form",onSubmit:_,id:"tb-add-form"},a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Title")),a.default.createElement("input",{ref:M,value:l,required:!0,maxLength:200,placeholder:e("What needs to happen?"),onChange:R=>p(R.target.value)})),a.default.createElement("div",{className:"tb-field tb-note-field"},a.default.createElement("span",null,e("Notes")),a.default.createElement(st,{value:i,onChange:m,t:e,rows:3,placeholder:e("Any details, links, or acceptance criteria."),ariaLabel:e("Notes")})),a.default.createElement("div",{className:"tb-field-row"},a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Tag")),a.default.createElement("input",{value:b,maxLength:24,placeholder:e("Tag"),onChange:R=>d(R.target.value)})),a.default.createElement("div",{className:"tb-field"},a.default.createElement("span",null,e("Column")),a.default.createElement("div",{className:"tb-seg"},Object.keys(ee).map(R=>a.default.createElement("button",{key:R,type:"button",className:c===R?"is-on":"",style:{"--tb-accent":ee[R].accent},onClick:()=>h(R)},a.default.createElement("i"),e(ee[R].key)))))),n.length?a.default.createElement("div",{className:"tb-tagrow"},n.slice(0,6).map(R=>a.default.createElement("button",{key:R,type:"button",className:"tb-tagchip",onClick:()=>d(R)},`#${R}`))):null,a.default.createElement("label",{className:"tb-field"},a.default.createElement("span",null,e("Workspace")),a.default.createElement("select",{value:k,onChange:R=>C(R.target.value)},a.default.createElement("option",{value:""},e("Default directory")),u.map(R=>a.default.createElement("option",{key:R.id,value:R.id},wa(R))))),a.default.createElement("div",{className:"tb-field"},a.default.createElement("span",null,e("Executor")),a.default.createElement("div",{className:"tb-seg tb-exec-seg"},a.default.createElement("button",{type:"button",className:N==="dsh"?"is-on":"",onClick:()=>T("dsh")},e("DSH session")),a.default.createElement("button",{type:"button",className:N==="codex"?"is-on":"",disabled:!P,title:e(P?"Runs over ACP with the local Codex CLI.":"Open the agent settings to check Codex."),onClick:()=>T("codex")},a.default.createElement(Ee,{size:12}),e("Codex (ACP)"))),a.default.createElement("p",{className:"tb-hint"},e(N==="codex"?"Codex runs this card over ACP in its workspace. Automation still works.":"DSH runs this card in a session it owns."))),a.default.createElement("div",{className:"tb-field tb-auto-field"},a.default.createElement("span",null,e("Automation")),a.default.createElement("div",{className:"tb-seg"},a.default.createElement("button",{type:"button",className:I?"":"is-on",onClick:()=>L(!1)},e("Off")),a.default.createElement("button",{type:"button",className:I?"is-on":"",onClick:()=>L(!0)},a.default.createElement($e,{size:12}),e("On a schedule")))),I?a.default.createElement(Ea,{t:e,value:w,onChange:R=>f(G=>({...G,...R}))}):null,a.default.createElement("div",{className:"tb-dialog-foot"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:W},e("Cancel")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"submit",className:"tb-btn is-primary",disabled:v||!l.trim()},e("Create"))))}function wn({task:e,t,workspaces:n}){let[r,s]=a.default.useState(!1),[l,p]=a.default.useState(!1),[i,m]=a.default.useState(!1),[b,d]=a.default.useState(!1),[c,h]=a.default.useState(lt),[k,C]=a.default.useState(!1),[N,T]=a.default.useState(""),[I,L]=a.default.useState(!1),[w,f]=a.default.useState(!1),[v,g]=a.default.useState(""),[M,u]=a.default.useState(!1),[S,P]=a.default.useState(!1);a.default.useEffect(()=>{s(!1),p(!1),m(!1),C(!1),L(!1),f(!1),u(!1),P(!1)},[e.id]);let _=ee[e.column],R=He(e),G=ka(e,t),re=U().agent?.status?.state==="ready",V=Array.isArray(n)?n:[],pe=async y=>{if(y===e.executor||R)return;let O=await A.update(e.id,{executor:y});O&&D(O.warning||t("Executor updated"),{error:!!O.warning})},je=async y=>{if(y===e.column||S)return;P(!0);let O=await A.move(e.id,y);P(!1),O&&D(O.warning||t("Status updated"),{error:!!O.warning})},ue=e.workspacePath?V.find(y=>y.id===e.workspaceId)||V.find(y=>y.path===e.workspacePath):null,me=e.workspacePath&&!ue?`path:${e.workspacePath}`:"",_e=ue?ue.id:me,Qe=async y=>{let O=y.target.value,Ce;if(!O)Ce={workspaceId:null,workspacePath:null,workspaceTitle:null};else if(O.startsWith("path:"))Ce={workspaceId:null,workspacePath:O.slice(5),workspaceTitle:e.workspaceTitle||null};else{let Ne=V.find(Pa=>Pa.id===O);if(!Ne)return;Ce={workspaceId:Ne.id,workspacePath:Ne.path,workspaceTitle:Ne.title||null}}let Ue=await A.update(e.id,Ce);Ue&&D(Ue.warning||t("Workspace updated"),{error:!!Ue.warning})},z=()=>{let y=e.automation;h(y?{frequency:y.frequency==="custom"?"daily":y.frequency,time:y.time||"09:00",weekdays:Array.isArray(y.weekdays)&&y.weekdays.length?[...y.weekdays]:[va()]}:lt()),m(!0)},be=async()=>{if(b)return;d(!0);let y=await A.update(e.id,{automation:ya(c)});d(!1),y&&(m(!1),D(y.warning?y.warning:t("Automation updated"),{error:!!y.warning}))},fe=()=>{g(e.title),f(!0)},oe=async()=>{let y=v.trim().slice(0,200);if(!y||M)return;u(!0);let O=await A.update(e.id,{title:y});u(!1),O&&(f(!1),D(t("Title updated")))},ke=()=>{T(e.note||""),C(!0)},Aa=async()=>{if(I)return;L(!0);let y=await A.update(e.id,{note:N});L(!1),y&&(C(!1),D(t("Description updated")))},Ia=async()=>{if(!e.automation)return;let y=!e.automation.active,O=await A.update(e.id,{automation:{active:y}});O&&(O.warning?D(O.warning,{error:!0}):D(t(y?"Automation resumed":"Automation paused")))},Ta=async()=>{if(!l){p(!0);return}let y=await A.update(e.id,{automation:{frequency:"none"}});y&&(p(!1),y.warning?D(y.warning,{error:!0}):D(t("Automation removed")))},Ma=async()=>{if(!r){s(!0);return}le(),await A.remove(e.id)&&D(t("Card deleted"))},za=()=>w?(f(!1),!0):k?(C(!1),!0):!1;return a.default.createElement(Q,{side:!0,title:e.title,titleNode:w?a.default.createElement("div",{className:"tb-title-edit"},a.default.createElement("input",{value:v,maxLength:200,autoFocus:!0,"aria-label":t("Title"),onChange:y=>g(y.target.value),onKeyDown:y=>{y.key==="Enter"&&(y.preventDefault(),oe())}})):void 0,actions:w?a.default.createElement(a.default.Fragment,null,a.default.createElement(K,{icon:de,label:t("Save"),disabled:M||!v.trim(),onClick:oe}),a.default.createElement(K,{icon:we,label:t("Cancel"),onClick:()=>f(!1)})):a.default.createElement(K,{icon:_t,label:t("Rename"),onClick:fe}),onEscape:()=>{za()||le()},onClose:le,footer:a.default.createElement(a.default.Fragment,null,a.default.createElement("button",{type:"button",className:`tb-btn is-danger ${r?"is-armed":""}`,onClick:Ma},t(r?"Delete twice to confirm":"Delete")),a.default.createElement("span",{className:"tb-spacer"}),a.default.createElement("button",{type:"button",className:"tb-btn",onClick:async()=>{await A.move(e.id,"todo")&&le()}},t("Back to todo")),e.column==="done"?null:a.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{if(R){await A.stop(e.id)&&D(t("Stopped the run"));return}await A.dispatch(e.id)&&D(t(e.executor==="codex"?"Dispatched to Codex":"Dispatched to its session"))}},R?t("Stop"):e.sessionId?t("Rerun"):t("Run")),e.column==="review"?a.default.createElement("button",{type:"button",className:"tb-btn is-primary",onClick:async()=>{await A.accept(e.id)&&(D(t(e.automation?"Accepted, back to todo":"Card accepted")),le())}},t(e.automation?"Accept this run":"Accept")):null)},a.default.createElement("div",{className:"tb-detail"},a.default.createElement("div",{className:"tb-detail-chips"},a.default.createElement(Xt,{column:e.column,label:t(_.key),accent:_.accent}),e.tag?a.default.createElement("span",{className:"tb-chip"},`#${e.tag}`):null,e.source==="session"?a.default.createElement("span",{className:"tb-chip is-quiet"},a.default.createElement(Le,{size:11}),t("From a session")):null),R?a.default.createElement("div",{className:"tb-card-live"},a.default.createElement("span",{className:"tb-pulse"}),a.default.createElement("span",null,G),e.steps?a.default.createElement("span",{className:"tb-steps"},`${t("Steps")} \xB7 ${e.steps}`):null):null,a.default.createElement("section",{className:"tb-block"},a.default.createElement("div",{className:"tb-progress-top"},a.default.createElement("span",null,t("Progress")),a.default.createElement("b",null,`${e.progress}%`)),a.default.createElement("div",{className:"tb-bar"},a.default.createElement("i",{style:{width:`${e.progress}%`}}))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Status")),a.default.createElement("div",{className:"tb-seg tb-status-seg",role:"group","aria-label":t("Status")},Object.keys(ee).map(y=>a.default.createElement("button",{key:y,type:"button",className:e.column===y?"is-on":"",style:{"--tb-accent":ee[y].accent},"aria-pressed":e.column===y,disabled:S,onClick:()=>je(y)},a.default.createElement("i"),t(ee[y].key)))),e.automation?a.default.createElement("p",{className:"tb-hint"},t("Done pauses the automation; moving the card out resumes it.")):null),a.default.createElement("section",{className:"tb-block tb-auto-block"},a.default.createElement("div",{className:"tb-auto-head"},a.default.createElement("h4",null,t("Description"))),k?a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"tb-field tb-note-field"},a.default.createElement(st,{value:N,onChange:T,t,rows:6,autoFocus:!0,placeholder:t("Any details, links, or acceptance criteria."),ariaLabel:t("Description")})),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>C(!1)},t("Cancel")),a.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:I,onClick:Aa},t("Save")))):a.default.createElement(a.default.Fragment,null,e.note?a.default.createElement(fa,{text:e.note,t,className:"tb-prose-note"}):a.default.createElement("p",{className:"tb-muted"},t("No description yet.")),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:ke},e.note?t("Edit description"):t("Add description"))))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Workspace")),a.default.createElement("label",{className:"tb-field tb-workspace"},a.default.createElement("select",{value:_e,onChange:Qe,"aria-label":t("Workspace")},a.default.createElement("option",{value:""},t("Default directory")),V.map(y=>a.default.createElement("option",{key:y.id,value:y.id},wa(y))),me?a.default.createElement("option",{value:me},`${e.workspaceTitle||ct(e.workspacePath)} \xB7 ${t("Removed workspace")}`):null),e.workspacePath?a.default.createElement("code",{className:"tb-workspace-path"},e.workspacePath):null),a.default.createElement("p",{className:"tb-hint"},e.automation?t("Scheduled runs start here too."):t("A new session starts in this workspace when you start the card."))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Executor")),a.default.createElement("div",{className:"tb-seg tb-exec-seg"},a.default.createElement("button",{type:"button",className:e.executor==="dsh"?"is-on":"",disabled:R,onClick:()=>pe("dsh")},t("DSH session")),a.default.createElement("button",{type:"button",className:e.executor==="codex"?"is-on":"",disabled:R||!re&&e.executor!=="codex",onClick:()=>pe("codex")},a.default.createElement(Ee,{size:12}),t("Codex (ACP)"))),a.default.createElement("p",{className:"tb-hint"},R?t("Stop the run before switching executor."):e.executor==="codex"?t("Codex runs this card over ACP in its workspace. Automation still works."):t("DSH runs this card in a session it owns."))),a.default.createElement("section",{className:"tb-block tb-auto-block"},a.default.createElement("div",{className:"tb-auto-head"},a.default.createElement("h4",null,t("Automation")),e.automation?a.default.createElement("span",{className:`tb-auto-state ${e.automation.active?"is-live":""}`},e.automation.active?t("Scheduled"):t("Paused")):null),i?a.default.createElement(a.default.Fragment,null,a.default.createElement(Ea,{t,value:c,onChange:y=>h(O=>({...O,...y}))}),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>m(!1)},t("Cancel")),a.default.createElement("button",{type:"button",className:"tb-btn is-primary",disabled:b,onClick:be},t("Save")))):e.automation?a.default.createElement(a.default.Fragment,null,a.default.createElement("div",{className:"tb-auto-rule"},a.default.createElement($e,{size:14}),a.default.createElement("span",null,it(e.automation,t))),a.default.createElement("dl",{className:"tb-auto-meta"},a.default.createElement("dt",null,t("Next run")),a.default.createElement("dd",null,e.automation.runtime?.nextAt?Ie(e.automation.runtime.nextAt,J()):t("No upcoming run")),a.default.createElement("dt",null,t("Last run")),a.default.createElement("dd",null,e.automation.lastFiredAt?ge(e.automation.lastFiredAt,t):t("Not run yet"))),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:Ia},e.automation.active?t("Pause"):t("Resume")),a.default.createElement("button",{type:"button",className:"tb-btn",onClick:z},t("Edit rule")),a.default.createElement("button",{type:"button",className:`tb-btn is-danger ${l?"is-armed":""}`,onClick:Ta},t(l?"Delete twice to confirm":"Remove automation")))):a.default.createElement(a.default.Fragment,null,a.default.createElement("p",{className:"tb-muted"},t("This card only runs when you start it.")),a.default.createElement("div",{className:"tb-auto-actions"},a.default.createElement("button",{type:"button",className:"tb-btn",onClick:z},a.default.createElement(Bt,{size:13}),t("Make it automatic"))))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,e.executor==="codex"?t("Codex run"):t("Session")),e.executor==="codex"?e.codex?.sessionId?a.default.createElement("div",{className:"tb-session"},a.default.createElement("code",null,e.codex.sessionId.slice(0,12)),e.codex.model?a.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.model):null,e.codex.stopReason?a.default.createElement("span",{className:"tb-chip is-quiet"},e.codex.stopReason):null):a.default.createElement("p",{className:"tb-muted"},t("No Codex run yet.")," ",t("Codex starts in this workspace when you run the card.")):e.sessionId?a.default.createElement("div",{className:"tb-session"},a.default.createElement("code",null,e.sessionId.slice(0,8)),a.default.createElement(K,{icon:ye,label:t("Open session"),onClick:()=>Ca(e.sessionId)})):a.default.createElement("p",{className:"tb-muted"},t("No session yet")," ",t("A session is created the first time you run this card."))),a.default.createElement("section",{className:"tb-block"},a.default.createElement("h4",null,t("Latest result")),e.result?a.default.createElement("pre",{className:"tb-result"},e.result):a.default.createElement("p",{className:"tb-muted"},t("No result yet.")),e.error?a.default.createElement("p",{className:"tb-error"},e.error):null),a.default.createElement("div",{className:"tb-meta"},t("Created")," ",Ie(e.createdAt,J())," \xB7 ",t("Updated")," ",ge(e.updatedAt,t))))}function Na(){let e=Ae(),t=U(),n=a.default.useRef(null),[r,s]=a.default.useState(1200),[l,p]=a.default.useState(()=>xe(Z())),i=u=>p(S=>{let P=u===0?Z():Ze(S[0],u);return xe(P)});a.default.useEffect(()=>{Te();let u=setInterval(()=>{document.visibilityState==="visible"&&Te()},2500);return()=>clearInterval(u)},[]),a.default.useEffect(()=>{let u=n.current;if(!u)return;let S=new ResizeObserver(([P])=>s(P.contentRect.width));return S.observe(u),()=>S.disconnect()},[]);let m=t.spaces.length?t.spaces:[{id:ae,name:"",order:0}],b=m.some(u=>u.id===t.activeSpaceId)?t.activeSpaceId:m[0].id,d=m.find(u=>u.id===b)||m[0],c=t.tasks.filter(u=>(u.spaceId||ae)===b),h=t.calendarFilter===null?null:new Set(t.calendarFilter),k=t.events.filter(u=>(h===null||h.has(We(u)))&&l.some(S=>et(u,S))),C=m.map(u=>({id:u.id,label:Be(u,e)})),N={};for(let u of t.tasks){let S=u.spaceId||ae;N[S]=(N[S]||0)+1}let T=t.detailId?t.tasks.find(u=>u.id===t.detailId):null,I=[...new Set(c.map(u=>u.tag).filter(Boolean))],L=t.query.trim().toLowerCase(),w=c.filter(u=>t.filter==="active"&&u.column!=="doing"||t.filter==="review"&&u.column!=="review"||u.column==="done"&&!ft(u,t.doneRange)?!1:L?[u.title,u.note?Oe(u.note):"",u.tag,u.workspaceTitle].some(S=>String(S||"").toLowerCase().includes(L)):!0),f=c.some(u=>u.column!=="done"),v=t.dialog?.kind||"task",g=v==="remove-space"?m.find(u=>u.id===t.dialog.id):null,M=g?t.tasks.filter(u=>(u.spaceId||ae)===g.id).length:0;return a.default.createElement("div",{className:`tb-root ${r<980?"is-narrow":""}`,ref:n},a.default.createElement("style",null,ia),a.default.createElement("div",{className:"tb-ambient","aria-hidden":"true"},a.default.createElement("i"),a.default.createElement("i"),a.default.createElement("i")),a.default.createElement(xn,{t:e,view:t.view,week:l,onShiftWeek:i,tasks:c,query:t.query,filter:t.filter,spaces:m,activeSpaceId:b,spaceCounts:N,activeSpace:d,weekEventCount:k.length,macCalendarAvailable:t.macCalendarAvailable,calendarFilterCount:h===null?null:[...new Set(["board",...t.events.map(We)])].filter(u=>h.has(u)).length}),t.error&&!t.loaded?a.default.createElement("div",{className:"tb-fail"},a.default.createElement("p",null,e("Could not reach the board")),a.default.createElement("span",null,t.error),a.default.createElement("button",{type:"button",className:"tb-btn",onClick:()=>Te()},a.default.createElement(Fe,{size:14}),e("Retry"))):t.loaded?t.view==="calendar"?a.default.createElement(ta,{t:e,week:l,events:k,onResetFilter:h?.size===0?()=>he(null):void 0}):a.default.createElement("div",{className:"tb-board-wrap"},a.default.createElement("div",{className:"tb-board"},t.columns.map(u=>{let S=w.filter(_=>_.column===u),P=c.filter(_=>_.column===u).length;return a.default.createElement(mn,{key:u,column:u,tasks:S,total:P,t:e,spaceId:b,doneRange:t.doneRange,onDoneRangeChange:At})})),c.length>0&&w.length===0&&f?a.default.createElement("p",{className:"tb-none"},e("Nothing matches this filter.")):null):a.default.createElement("div",{className:"tb-loading"},e("Loading board\u2026")),v==="task"&&t.dialog?a.default.createElement(Q,{title:e("New task"),onClose:W,width:520},a.default.createElement(yn,{t:e,defaultColumn:t.dialog.column,tags:I,workspaces:t.workspaces,spaceId:b})):null,t.dialog&&v==="space"?a.default.createElement(Q,{title:e("New space"),onClose:W,width:440},a.default.createElement(dn,{t:e})):null,v==="agent"&&t.dialog?a.default.createElement(Q,{title:e("Codex agent"),onClose:W,width:560},a.default.createElement(ca,{t:e})):null,v==="calendar-filter"&&a.default.createElement(oa,{t:e,events:t.events,filter:h}),v==="mac-calendar"&&a.default.createElement(sa,{t:e,week:l}),v==="event"&&t.dialog?a.default.createElement(aa,{key:t.dialog.eventId||`new-${t.dialog.prefill?.date||""}-${t.dialog.prefill?.start??""}`,t:e,activeSpaceId:b,spaceOptions:C}):null,v==="event-task"&&t.dialog?a.default.createElement(na,{key:t.dialog.eventId,t:e,eventId:t.dialog.eventId,activeSpaceId:b,spaceOptions:C}):null,g?a.default.createElement(pn,{t:e,space:g,count:M}):null,T?a.default.createElement(wn,{task:T,t:e,workspaces:t.workspaces}):null,a.default.createElement(Jt,{toast:t.toast,onClose:()=>$({toast:null})}))}var Sa="task-board";function En({size:e=22,active:t=!1}){return Da.default.createElement(Ut,{size:e,active:t})}var kn=["slots","locale"];function Cn(e){ut(e),e.effect(()=>mt(e),"task-board: locale");let t=e.locale.bind(De);e.slots.inject("main",()=>e.slots.register({name:"main",key:Sa},Na)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Sa,order:12,label:()=>t("Task board")},En))}
return module.exports}})

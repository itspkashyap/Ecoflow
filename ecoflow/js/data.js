// Navigation, demo Kanban tasks and board actions (move / add card).
// Replace the demo `tasks` array with data from api.getTasks() once the backend is ready.
const nav=[['dashboard','Dashboard','🏠'],['log','My Activities','📋'],['dashboard','Kanban Board','▦'],['insights','Insights','📈'],['badges','Challenges','🏆'],['dashboard','Community','👥'],['auth','Settings','⚙️']];
let active='Dashboard';
const tagC={Transport:'background:#dbeafe;color:#1d4ed8',Food:'background:#ffedd5;color:#c2410c',Waste:'background:#e2e8f0;color:#475569',Home:'background:#fef9c3;color:#a16207'};
let tasks=[
 [1,'todo','🚌','Switch 2 commutes to bus','Replace 2 car commutes with public transport this week.','Transport',3.2],
 [2,'todo','🍴','Meatless dinner prep','Plan and cook at least 3 meatless dinners this week.','Food',2.1],
 [3,'todo','♻️','Start a home recycling system','Set up separate bins for paper, plastic and glass.','Waste',1.5],
 [4,'doing','💡','Replace bedroom light with LED','Swap 1 incandescent bulb with an LED one.','Home',0.4],
 [5,'doing','🚲','Try a bike commute','Do at least one bike commute this week.','Transport',2.8],
 [6,'done','👜','Bring reusable water bottle','Use a reusable bottle instead of single-use plastic.','Waste',0.3],
 [7,'done','🍃','Unplug idle electronics','Unplug chargers and devices when not in use.','Home',0.6],
 [8,'done','🛒','Choose local produce','Buy locally sourced fruits and vegetables.','Food',1.1]
].map(([id,st,ic,t,d,tag,s])=>({id,st,ic,t,d,tag,s}));
const nxt={todo:'doing',doing:'done',done:'todo'};
function mv(id){const t=tasks.find(x=>x.id==id);t.st=nxt[t.st];render()}
function addT(){const t=prompt('New task title');if(t){tasks.push({id:Date.now(),st:'todo',ic:'🍃',t,d:'Custom task',tag:'Home',s:0.5});render()}}
const colDef=[['todo','To Do','#94a3b8'],['doing','In Progress','#fbbf24'],['done','Done','#22c55e']];

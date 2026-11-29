// Page renderers: dashboard, daily log, insights, badges, login/sign-up. Plain JS, no build step.

function dash(){
 const habits=[['Travel','Log a trip','🚌','#dcfce7'],['Electricity','Log usage','⚡','#ffedd5'],['Food','Log a meal','🍴','#dcfce7'],['Waste','Log an item','🗑️','#dbeafe']];
 const C=2*Math.PI*42;
 return `<div class="flex justify-between items-start mb-5"><div><h1 class="text-2xl font-black">Good morning, Alex 🌿</h1><p class="text-sm mut">Small actions today. A healthier planet tomorrow.</p></div>
 <div class="text-right text-xs mut hidden sm:block"><p class="font-bold" style="color:var(--tx)">Mon, Apr 28, 2025</p><p class="italic">“Progress, not perfection.” 🌱</p></div></div>
 <div class="grid lg:grid-cols-[1.5fr_1fr_1.6fr] gap-4">
 <div class="card"><div class="flex justify-between text-sm font-bold"><span>✅ Carbon Footprint Summary</span><span class="text-xs font-normal border rounded-md px-2" style="border-color:var(--bd)">Today ⌄</span></div>
  <p class="mt-3"><span class="text-4xl font-black">14.2 kg</span> <span class="text-sm mut">CO₂ today</span></p><p class="text-xs text-green-600 font-bold mt-1">↓ −18% vs avg (17.3 kg)</p>
  <svg viewBox="0 0 200 50" class="w-full h-14 mt-2"><path d="M0 35L25 30L50 36L80 38L110 28L140 22L170 30L200 26V50H0Z" fill="#16a34a22"/><path d="M0 35L25 30L50 36L80 38L110 28L140 22L170 30L200 26" fill="none" stroke="#16a34a" stroke-width="2"/></svg>
  <div class="flex justify-between text-[10px] mut"><span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>12 AM</span></div></div>
 <div class="card flex flex-col items-center"><p class="text-sm font-bold self-start">Eco-Score ⓘ</p>
  <div class="relative mt-2"><svg viewBox="0 0 100 100" class="w-28 h-28 -rotate-90"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--bd)" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="#15803d" stroke-width="9" stroke-linecap="round" stroke-dasharray="${.82*C} ${C}"/></svg>
  <div class="absolute inset-0 grid place-items-center text-center"><div><p class="text-3xl font-black leading-none">82<span class="text-xs mut font-normal"> / 100</span></p><p class="text-[10px] mut">Great progress!</p></div></div></div></div>
 <div class="card"><p class="text-sm font-bold">Log a Sustainable Habit</p><p class="text-xs mut mb-3">Track everyday choices. Make a bigger impact.</p>
  <div class="grid grid-cols-4 gap-2">${habits.map(h=>`<button onclick="go('log')" class="rounded-xl py-3 flex flex-col items-center gap-1" style="background:${h[3]};color:#1e293b"><span class="text-xl">${h[2]}</span><span class="text-xs font-bold">${h[0]}</span><span class="text-[10px] text-slate-500">${h[1]}</span></button>`).join('')}</div></div></div>
 <div class="flex justify-between items-end mt-6 mb-3"><div><h2 class="font-black">▦ Green Kanban Board</h2><p class="text-xs mut">Turn good intentions into real impact.</p></div>
  <button onclick="addT()" class="text-white text-sm font-bold rounded-lg px-4 py-2" style="background:#14463d">+ Add Task</button></div>
 <div class="grid md:grid-cols-3 gap-4">${colDef.map(([k,t,c])=>{const l=tasks.filter(x=>x.st==k);return `<div class="card !p-3"><div class="flex justify-between items-center mb-3 text-sm font-bold"><span class="flex items-center gap-2"><i class="w-2.5 h-2.5 rounded-full inline-block" style="background:${c}"></i>${t}<span class="text-xs rounded-md px-1.5" style="background:var(--soft)">${l.length}</span></span><span class="mut">···</span></div><div class="space-y-2">
  ${l.map(x=>`<div class="flex gap-3 rounded-xl p-3 border" style="border-color:var(--bd)"><span class="w-8 h-8 shrink-0 rounded-lg grid place-items-center" style="background:var(--tint)">${x.ic}</span><div class="flex-1 min-w-0"><p class="text-xs font-bold ${k=='done'?'line-through opacity-50':''}">${x.t}</p><p class="text-[10px] mut mt-0.5">${x.d}</p><div class="flex gap-1.5 mt-2"><span class="tag" style="${tagC[x.tag]}">${x.tag}</span><span class="tag" style="background:#dcfce7;color:#15803d">−${x.s} kg CO₂</span></div></div>
  <button onclick="mv(${x.id})" aria-label="Move card" class="w-4 h-4 rounded border shrink-0 text-[10px] leading-none text-white" style="${k!='todo'?'background:#16a34a;border-color:#16a34a':'border-color:#94a3b8'}">${k!='todo'?'✓':''}</button></div>`).join('')}
  ${k=='doing'?`<button onclick="addT()" class="w-full border border-dashed rounded-xl py-4 text-xs mut" style="border-color:var(--bd)">+ Add another task</button>`:''}</div></div>`}).join('')}</div>`}

const F={travel:{'Petrol car':.192,'Motorcycle':.103,'Bus / metro':.041,'Bike / walk':0},diet:{'High meat':7.2,'Some meat':5.6,'Vegetarian':3.8,'Vegan':2.9},waste:{'Mixed / landfill':.45,'Recycled / compost':.05}};
let L={mode:'Petrol car',km:15,kwh:4,diet:'Vegetarian',kg:1,disp:'Mixed / landfill',saved:false};
function calc(){const t=L.km*F.travel[L.mode],e=L.kwh*.475,f=F.diet[L.diet],w=L.kg*F.waste[L.disp];
 const s=(i,v)=>{const el=document.getElementById(i);if(el)el.textContent=v};
 s('r-t',t.toFixed(2)+' kg');s('r-e',e.toFixed(2)+' kg');s('r-f',f.toFixed(2)+' kg');s('r-w',w.toFixed(2)+' kg');s('r-tot',(t+e+f+w).toFixed(2)+' kg CO2e');
 s('v-km',L.km+' km');s('v-kwh',L.kwh+' kWh (about '+Math.round(L.kwh/1.2)+' hours of AC)')}
function setL(k,v){L[k]=v;L.saved=false;if(k=='diet'||k=='disp')render();else calc()}
function logp(){
 const tile=(ic,bg,t,s,id,body)=>`<div class="soft"><div class="flex items-center gap-3 mb-3"><span class="w-9 h-9 rounded-full grid place-items-center" style="background:${bg}">${ic}</span><div class="flex-1"><p class="font-black text-sm">${t}</p><p class="text-xs mut">${s}</p></div><span id="${id}" class="text-xs font-bold text-green-600"></span></div>${body}</div>`;
 const chips=(o,k)=>Object.keys(o).map(d=>`<button class="chip ${L[k]==d?'on':''}" onclick="setL('${k}','${d}')">${d}</button>`).join('');
 return `<div class="card !p-6 max-w-4xl"><div class="flex justify-between items-start mb-4"><div><h1 class="text-xl font-black hd">Log your day</h1><p class="text-xs mut">Four quick questions. About 60 seconds.</p></div><span class="text-xs text-green-600 border border-green-500/40 rounded-full px-4 py-1.5" style="background:var(--tint)">Thu, 17 Sep 2026</span></div>
 <div class="grid md:grid-cols-2 gap-4">
 ${tile('🚌','#dbeafe','Travel','How did you move today?','r-t',`<div class="flex items-center gap-3 mb-2"><select onchange="setL('mode',this.value)">${Object.keys(F.travel).map(m=>`<option ${m==L.mode?'selected':''}>${m}</option>`).join('')}</select><span id="v-km" class="text-xs mut"></span></div><input type="range" min="0" max="100" value="${L.km}" oninput="setL('km',+this.value)">`)}
 ${tile('⚡','#fef3c7','Electricity','Units used, or hours of AC','r-e',`<p id="v-kwh" class="text-xs mb-2"></p><input type="range" min="0" max="30" value="${L.kwh}" oninput="setL('kwh',+this.value)">`)}
 ${tile('🍴','#fce7f3','Food','Pick what best matches today','r-f',`<div class="flex gap-2 flex-wrap">${chips(F.diet,'diet')}</div>`)}
 ${tile('🗑️','#e2e8f0','Waste','Roughly how much, and how thrown','r-w',`<div class="flex items-center gap-2 flex-wrap"><input type="number" min="0" step="0.5" value="${L.kg}" class="w-14" oninput="setL('kg',+this.value)"><span class="text-xs">kg</span>${chips(F.waste,'disp')}</div>`)}</div>
 <div class="mt-4 text-white rounded-lg px-5 py-3 flex items-center justify-between" style="background:#14463d"><span class="text-sm opacity-80">Today so far</span><span id="r-tot" class="font-black"></span><button onclick="L.saved=true;this.textContent='Saved ✓'" class="text-xs font-black rounded-full px-6 py-1.5" style="background:#4ade80;color:#14463d">Save log</button></div></div>`}

function ins(){
 const sp=[['Food',42,'#15803d'],['Travel',32,'#22c55e'],['Electricity',21,'#86efac'],['Waste',5,'#d1d5db']],C=2*Math.PI*38;let a=0;
 const arcs=sp.map(s=>{const l=s[1]/100*C,e=`<circle cx="50" cy="50" r="38" fill="none" stroke="${s[2]}" stroke-width="18" stroke-dasharray="${l} ${C}" stroke-dashoffset="${-a}"/>`;a+=l;return e}).join('');
 const bars=[78,85,70,60,55,50,46],days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 return `<div class="card !p-6 max-w-4xl"><h1 class="text-xl font-black hd mb-4">Your insights</h1><div class="grid md:grid-cols-2 gap-4">
 <div class="soft"><p class="text-sm font-bold mb-2">Where today’s carbon came from</p><div class="flex items-center gap-5"><div class="relative w-36 h-36"><svg viewBox="0 0 100 100" class="-rotate-90">${arcs}</svg><div class="absolute inset-0 grid place-items-center text-center"><div><p class="text-2xl font-black hd">9.03</p><p class="text-[10px] mut">kg today</p></div></div></div>
 <ul class="text-xs space-y-2">${sp.map(s=>`<li class="flex items-center gap-2"><i class="w-3 h-3 rounded-sm inline-block" style="background:${s[2]}"></i>${s[0]} ${s[1]}%</li>`).join('')}</ul></div></div>
 <div class="soft"><div class="flex justify-between text-sm font-bold"><span>Last 7 days</span><span class="text-xs text-green-600">↓ going down</span></div><div class="flex items-end gap-3 h-32 mt-3 border-b" style="border-color:var(--bd)">${bars.map((h,i)=>`<div class="flex-1 rounded-t" style="height:${h}%;background:${i<3?'#86efac':'#16a34a'}"></div>`).join('')}</div><div class="flex gap-3 text-[10px] mut mt-1">${days.map(d=>`<span class="flex-1 text-center">${d}</span>`).join('')}</div></div></div>
 <div class="mt-4 border border-green-500 rounded-xl p-4 flex items-center gap-4" style="background:var(--tint)"><span class="w-9 h-9 rounded-full bg-green-600 text-white grid place-items-center font-black">!</span><div class="flex-1"><p class="text-sm font-black hd">Food was your biggest source today (42%).</p><p class="text-xs mut">We added a card for you: “Plan 2 meatless dinners this week” — saves about 2.1 kg.</p></div><button onclick="go('dashboard')" class="text-white text-xs font-bold rounded-lg px-4 py-2" style="background:#14463d">Open the board</button></div></div>`}

function badges(){
 const sh=[['Seedling',1],['Sprout',1],['Warrior',0],['Saver',0],['Hero',0],['Neutral',0]];
 return `<div class="rounded-2xl p-6 max-w-4xl space-y-4" style="background:var(--tint)"><div class="grid md:grid-cols-[1.4fr_1fr] gap-4">
 <div class="card text-center !p-6"><div class="w-28 h-28 mx-auto rounded-full border-4 border-green-600 grid place-items-center text-5xl">🍃</div><p class="font-black text-lg mt-3 hd">Badge unlocked!</p><p class="text-xs mut">7-Day Eco Streak · Level 2 Sprout</p><button class="mt-3 text-white text-xs font-bold rounded-full px-5 py-2" style="background:#14463d">Nice, keep going</button></div>
 <div class="card"><p class="font-black text-sm mb-3">Badge shelf</p><div class="grid grid-cols-3 gap-3 text-center text-[10px] mut">${sh.map(b=>`<div><div class="w-12 h-12 mx-auto rounded-full" style="background:${b[1]?'#bbf7d0':'var(--soft)'}"></div>${b[0]}</div>`).join('')}</div><p class="text-[10px] mut mt-3">Grey badges are still locked.</p></div></div>
 <div class="card"><div class="flex justify-between text-xs font-bold"><span>Level 3 — Eco Warrior</span><span class="font-normal mut">420 / 600 XP</span></div><div class="h-3 rounded-full mt-2" style="background:var(--soft)"><div class="h-3 bg-green-600 rounded-full" style="width:70%"></div></div></div></div>`}

function auth(){
 const f=(l,ph,t='text',err='')=>`<label class="block mb-3 text-xs">${l}<input type="${t}" placeholder="${ph}" class="mt-1 w-full !py-2 !px-3" style="${err?'border-color:#ef4444;background:#ef444418':''}">${err?`<span class="text-red-500">${err}</span>`:''}</label>`;
 return `<div class="rounded-2xl p-6 max-w-4xl grid md:grid-cols-2 gap-6" style="background:var(--tint)">
 <div class="card !p-6"><p class="flex items-center gap-2 font-black hd mb-4"><span class="w-7 h-7 rounded-full bg-green-600 grid place-items-center text-sm">🍃</span>EcoFlow</p><h2 class="font-black text-lg">Welcome back</h2><p class="text-xs mut mb-4">Log today in under a minute.</p>${f('Email','you@example.com')}${f('Password','••••••••','password')}<button class="w-full bg-green-600 text-white font-bold rounded-lg py-2 text-sm">Log in</button><p class="text-center text-xs text-green-600 mt-2">New here? Create an account</p></div>
 <div class="card !p-6"><h2 class="font-black text-lg">Create your account</h2><p class="text-xs mut mb-4">Start your first eco streak today.</p>${f('Name','')}${f('Email','','text','This email is already registered.')}${f('Password','','password')}<button class="w-full text-white font-bold rounded-lg py-2 text-sm" style="background:#14463d">Sign up</button></div></div>`}

const pages={dashboard:dash,log:logp,insights:ins,badges,auth};
let view=(location.hash||'#dashboard').slice(1);if(!pages[view])view='dashboard';active=(nav.find(n=>n[0]==view)||nav[0])[1];
function go(v,l){view=v;active=l||(nav.find(n=>n[0]==v)||nav[0])[1];try{location.hash=v}catch(e){}render()}
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(pages[v]&&v!=view){view=v;active=(nav.find(n=>n[0]==v)||nav[0])[1];render()}});
function render(){
 document.getElementById('side').innerHTML=nav.map(n=>`<button class="nav ${active==n[1]?'on':''}" onclick="go('${n[0]}','${n[1]}')"><span>${n[2]}</span>${n[1]}</button>`).join('');
 document.getElementById('tabs').innerHTML=nav.filter((n,i)=>[0,1,3,4,6].includes(i)).map(n=>`<button class="chip whitespace-nowrap ${active==n[1]?'on':''}" onclick="go('${n[0]}','${n[1]}')">${n[1]}</button>`).join('');
 document.getElementById('view').innerHTML=pages[view]();if(view=='log')calc()}
render();

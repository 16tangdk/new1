const SAVE_KEY='hq_state';let state={level:1,xp:0,streak:0,inner:0,log:[],quests:{}};
const QUESTS=[
 {id:'courage',title:'Resist the Siren',desc:'Avoid checking socials today.',effects:{xp:10,inner:2,streak:true}},
 {id:'wisdom',title:'Reframe Ritual',desc:'Reframe one painful thought.',effects:{xp:10,inner:3}},
 {id:'vitality',title:'Movement Spell',desc:'Move your body 15+ min.',effects:{xp:10,inner:2}},
 {id:'charisma',title:'Gather Allies',desc:'Reach out honestly to a friend.',effects:{xp:10,inner:3}}
];
const AFFIRM=['I am enough.','My worth is not up for debate.','I deserve love that feels like home.'];
const REFRAME=[['They replaced me.','This frees me to find alignment.'],['I wasted time.','I gained clarity and strength.']];
function save(){localStorage.setItem(SAVE_KEY,JSON.stringify(state))}
function load(){let d=localStorage.getItem(SAVE_KEY);if(d)state=JSON.parse(d)}
function log(m){state.log.unshift(m);render();save()}
function newQuests(){state.quests={};QUESTS.forEach(q=>state.quests[q.id]=false);log('New quests rolled.')}
function complete(id){if(!state.quests[id]){state.quests[id]=true;state.xp+=10;state.inner=Math.min(100,state.inner+2);log('Quest complete: '+id)}render();save()}
function declareClean(){state.streak++;state.xp+=10;log('Day declared clean.');render();save()}
function markSlip(){state.streak=0;state.xp=Math.max(0,state.xp-20);log('Slip recorded.');render();save()}
function urgeShield(){setTimeout(()=>{state.inner+=3;log('Urge resisted. +Inner Light');render();save()},2000)}
function affirm(){alert(AFFIRM[Math.floor(Math.random()*AFFIRM.length)])}
function reframe(){let [n,p]=REFRAME[Math.floor(Math.random()*REFRAME.length)];alert('Thought: '+n+'\nReframe: '+p)}
function journal(){let t=prompt('Journal entry:');if(t){state.inner+=2;log('Journaled: '+t)}render();save()}
function render(){document.getElementById('levelNum').textContent=state.level;
 document.getElementById('xpNum').textContent=state.xp;document.getElementById('xpCap').textContent=100;
 document.getElementById('streakDays').textContent=state.streak;document.getElementById('ilNum').textContent=state.inner;
 let ql=document.getElementById('questList');ql.innerHTML='';for(let id in state.quests){let q=QUESTS.find(x=>x.id==id);
 let d=document.createElement('div');d.textContent=q.title+' — '+(state.quests[id]?'Done':'Open');d.onclick=()=>complete(id);ql.appendChild(d)}
 let ll=document.getElementById('logList');ll.innerHTML='';state.log.forEach(l=>{let li=document.createElement('li');li.textContent=l;ll.appendChild(li)})}
window.onload=()=>{load();if(!state.log.length)newQuests();render();
 document.getElementById('rerollQuests').onclick=newQuests;
 document.getElementById('declareClean').onclick=declareClean;
 document.getElementById('markSlip').onclick=markSlip;
 document.getElementById('urgeBtn').onclick=urgeShield;
 document.getElementById('affirmBtn').onclick=affirm;
 document.getElementById('reframeBtn').onclick=reframe;
 document.getElementById('journalBtn').onclick=journal;}

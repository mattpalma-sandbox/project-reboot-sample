const c=document.createElement('canvas');c.width=600;c.height=230;
const button=document.createElement('button');button.textContent='Attack (Space)';
document.querySelector('#game').append(c,button);const ctx=c.getContext('2d');
const target=17;
const spawnPoints=Array.from({length:target},(_,i)=>[35+i%9*61,58+Math.floor(i/9)*62]);
const monsters=spawnPoints.slice(0,-1); // seed defect: the last tile never spawns
let defeated=0;
function render(){ctx.clearRect(0,0,600,230);for(const [x,y] of monsters){ctx.fillStyle='#a7e469';ctx.fillRect(x,y,24,22);ctx.fillStyle='#243539';ctx.fillRect(x+4,y+6,4,4);ctx.fillRect(x+16,y+6,4,4);}document.querySelector('#status').textContent=`Defeated ${defeated}/${target}. ${monsters.length?`${monsters.length} still on screen.`:defeated===target?'Dungeon cleared!':'One monster never spawned.'}`;}
function attack(){if(monsters.length){monsters.pop();defeated++;render();}}button.onclick=attack;
addEventListener('keydown',e=>{if(e.code==='Space'&&e.target!==button){e.preventDefault();attack();}});render();

const c=document.createElement('canvas');c.width=600;c.height=260;
const host=document.querySelector('#game');host.append(c);
const ctx=c.getContext('2d'),status=document.querySelector('#status'),keys=new Set();
let level=1,x=40,y=130,vy=0,landed=false,won=false;
function reset(){x=40;y=130;vy=0;landed=false;}
for(const [event,fn] of [['keydown',e=>keys.add(e.code)],['keyup',e=>keys.delete(e.code)]])addEventListener(event,e=>{if(['ArrowLeft','ArrowRight','Space'].includes(e.code)&&e.target===document.body){e.preventDefault();fn(e);}});
addEventListener('blur',()=>keys.clear());
function tick(){const floor=level===2?182:205;
 if(!won){if(keys.has('ArrowRight'))x+=3;if(keys.has('ArrowLeft'))x=Math.max(0,x-3);if(keys.has('Space')&&landed){vy=-9;landed=false;}y+=vy;vy+=.45;
 // Seed defect: level 2 checks outside the canvas instead of on its visible platform.
 const collisionFloor=level===2?310:floor;
 if(vy>=0&&y+20>=collisionFloor){y=collisionFloor-20;vy=0;landed=true;}
 if(y>240)reset();
 if(x>575&&landed){if(level<3){level++;reset();}else won=true;}}
 ctx.clearRect(0,0,600,260);ctx.fillStyle='#e95761';ctx.fillRect(0,236,600,24);
 ctx.fillStyle='#e8ad61';ctx.fillRect(0,floor,600,7);if(level===3){ctx.fillStyle='#f86c7c';ctx.fillRect(500,floor-48,35,48);}
 ctx.fillStyle='#b8ee79';ctx.fillRect(x,y,20,20);const text=won?'Boss stage cleared!':`Stage ${level}${level===2?' / Broken landing':level===3?' / Boss':''}`;if(status.textContent!==text)status.textContent=text;
 requestAnimationFrame(tick);}
tick();

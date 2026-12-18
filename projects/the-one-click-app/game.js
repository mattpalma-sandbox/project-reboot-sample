const host=document.querySelector('#game'),status=document.querySelector('#status');
const run=document.createElement('button');run.textContent='Run one action';
const settings=document.createElement('button');settings.textContent='Open settings';
let configured=false;
settings.addEventListener('click',()=>{configured=true;status.textContent='Settings saved. Try Run one action again.';});
run.addEventListener('click',()=>{
 if(!configured){status.textContent='Blocked by legacy settings gate.';return;} // seed defect
 status.textContent='Done. One local demo action executed.';
});
host.append(run,' ',settings);

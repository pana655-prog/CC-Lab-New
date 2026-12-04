const stage=document.querySelector('.ring-stage'), cards=[...document.querySelectorAll('.ring-card')];
const step=2*Math.PI/cards.length;
let angle=0,target=null,hover=false,drag=false,moved=false,startX=0,lastX=0,lastTime=0;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pause=document.querySelector('#pause');
function pauseLabel(){pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-pressed',String(paused));}pauseLabel();
pause.onclick=()=>{paused=!paused;pauseLabel();};
function turn(n){target=Math.round(angle/step)*step+n*step;}
document.querySelector('#prev').onclick=()=>turn(1);document.querySelector('#next').onclick=()=>turn(-1);
stage.addEventListener('pointerenter',()=>hover=true);stage.addEventListener('pointerleave',()=>hover=false);
stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=true;moved=false;startX=lastX=e.clientX;target=null;});
window.addEventListener('pointermove',e=>{if(!drag)return;if(Math.abs(e.clientX-startX)>5)moved=true;if(moved){stage.classList.add('dragging');angle+=(e.clientX-lastX)*.004;}lastX=e.clientX;});
function release(){drag=false;stage.classList.remove('dragging');}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
stage.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false;}},true);
let focused=false;stage.addEventListener('focusin',()=>focused=true);stage.addEventListener('focusout',()=>focused=false);
function render(t){const dt=Math.min((t-lastTime)/1000,.05);lastTime=t;if(target!==null&&!drag){angle+=(target-angle)*Math.min(1,dt*7);if(Math.abs(target-angle)<.002){angle=target;target=null;}}else if(!paused&&!hover&&!drag&&!focused){angle-=dt*.12;}
const w=stage.clientWidth,h=stage.clientHeight,r=Math.min(w*.34,470),cw=Math.min(w*.36,h*.75,350);stage.style.setProperty('--card-width',cw+'px');stage.style.setProperty('--card-height',cw+'px');let front=0,best=-2;
cards.forEach((card,i)=>{let a=angle+i*step,c=Math.cos(a),x=Math.sin(a)*r,z=(c-1)*r*.7;card.style.transform=`translate(-50%,-50%) translate3d(${x}px,${-18*(1-c)}px,${z}px) rotateY(${a}rad)`;card.style.zIndex=String(Math.round((c+1)*100));card.style.opacity=String(c<0?.18+.16*(c+1):.7+.3*c);card.style.pointerEvents=c<-.15?'none':'auto';if(c>best){best=c;front=i;}});
document.querySelector('#number').textContent=`ASSIGNMENT 0${front+1} / 07`;document.querySelector('#current-title').textContent=cards[front].getAttribute('aria-label');requestAnimationFrame(render);}
requestAnimationFrame(render);

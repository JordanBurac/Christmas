const LETTER=`Dear Bea,

I know wala moy Christmas pero at least I want to greet you heartwarming love through coldest night today like wala ko nag expect nga grabe time flies so fast and I realized nga rhe only one person nga akongvnaka uban nga most nag stay saakoa is worth more than valuable materials I ver had. Having you mahal like I'm so happy to have you with your sincer love and abundant of care. I just wanted to say this the best gift I ever had i you baby. So much happy to be with you and next more running years we're still together fighting challenges as we face and improve our way perspecting building trust, respect and love and of course having you is so much happy and finally I realized is being rich is having a person who's in your side even walang wala ka and naa ka sa tanang butang with full support ug pag pangga.

Salamat kaayo palangga super lovelove kay tika baby sa pag pangga nako and pag atiman sako babyyy. My gift I ever have this Christmas is you mahal and thank you for rivh experience and I hope there's more and more happiness with us and hoping to grow baby. More things and Merry Christmas Babyy`;

const $=s=>document.querySelector(s), scenes=document.querySelectorAll('.scene');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand=(a,b)=>a+Math.random()*(b-a);
const song=new Audio('music.mp3');song.loop=true;
song.onplay=()=>$('#music').textContent='Music on';
song.onpause=()=>$('#music').textContent='Music off';
$('#music').onclick=()=>song.paused?song.play():song.pause();

function bouquet(el){
  el.style.aspectRatio=ART.ratio;
  el.innerHTML=ART.parts.map((p,i)=>`<div class="part${p.still?' still':''}" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;--d:${i*.25}s;--s:${3+i%3}s"><img src="${p.src}" alt=""></div>`).join('');
}
function fly(el,frames,options){el.animate(frames,options).onfinish=()=>el.remove()}
function petal(){
  const p=document.createElement('span');p.className='petal';p.style.left=rand(0,100)+'vw';document.body.append(p);
  fly(p,[{transform:'none'},{transform:`translate(${rand(-90,90)}px,110vh) rotate(${rand(180,720)}deg) rotateX(${rand(180,720)}deg)`}],{duration:rand(5000,9000)});
}
function firework(x,y){
  for(let i=0;i<24;i++){
    const s=document.createElement('span'),a=i/24*Math.PI*2,d=rand(60,160);
    s.className='spark';s.textContent=['♥','✦','✿'][i%3];
    s.style.cssText=`left:${x}px;top:${y}px;color:hsl(${rand(320,420)} 95% 72%)`;document.body.append(s);
    fly(s,[{transform:'scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+40}px) scale(1.3)`,opacity:0}],{duration:rand(900,1500),easing:'cubic-bezier(.1,.7,.3,1)'});
  }
}
function butterfly(){
  const b=document.createElement('span');b.className='fly';b.innerHTML='<b>🦋</b>';document.body.append(b);
  b.style.transform='translate(-10vw,50vh)';
  (function roam(){
    const to=`translate(${rand(3,88)}vw,${rand(5,88)}vh)`;
    b.animate([{transform:b.style.transform},{transform:to}],{duration:rand(3000,5500),easing:'ease-in-out'}).onfinish=roam;
    b.style.transform=to;
  })();
}
let typing,party;
function go(n){
  scenes.forEach((s,i)=>{s.classList.toggle('on',i===n);s.inert=i!==n});
  clearInterval(typing);clearInterval(party);
  if(n===1)$('#gift').classList.remove('open');
  const art=scenes[n].querySelector('.art');if(art)bouquet(art);
  if(n===3){let i=0;const el=$('#letter');el.textContent='';
    typing=setInterval(()=>{el.textContent=LETTER.slice(0,++i);if(i>=LETTER.length)clearInterval(typing)},30)}
  if(n===4&&!calm)party=setInterval(()=>firework(rand(.15,.85)*innerWidth,rand(.1,.5)*innerHeight),1000);
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
$('#start').onclick=()=>{$('#music').hidden=false;song.play().catch(()=>{});go(1)};
$('#gift').onclick=e=>{const g=e.currentTarget;if(g.classList.contains('open'))return;g.classList.add('open');firework(innerWidth/2,innerHeight/2);setTimeout(()=>go(2),1500)};
$('#letter').onclick=()=>{clearInterval(typing);$('#letter').textContent=LETTER};
addEventListener('click',e=>{if(!calm&&e.target.closest('.art'))firework(e.clientX,e.clientY)});
addEventListener('pointerdown',e=>{const h=document.createElement('span');h.className='burst';h.textContent='♥';
  h.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:0px;--y:-90px`;document.body.append(h);setTimeout(()=>h.remove(),1600)});
scenes.forEach((s,i)=>s.inert=i>0);
if(!calm){setInterval(()=>{if(!document.hidden)petal()},500);for(let i=0;i<3;i++)butterfly()}

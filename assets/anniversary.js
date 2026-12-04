'use strict';
// Calendario de Ecuador (UTC-5). El inicio cuenta desde el comienzo de la fecha,
// porque no se ha indicado una hora exacta de inicio de la relación.
function loveTime(now,since='2025-10-21') {
 const dayMs=86400000,offset=5*3600000;
 const [year,month,day]=since.split('-').map(Number);
 const localNow=new Date(now.getTime()-offset),start=Date.UTC(year,month-1,day);
 const current=Math.max(localNow.getTime(),start),date=new Date(current);
 let months=(date.getUTCFullYear()-year)*12+date.getUTCMonth()-(month-1);
 if(date.getUTCDate()<day)months--;months=Math.max(0,months);
 const anchor=Date.UTC(year,month-1+months,day);
 const calendarDays=Math.floor((current-anchor)/dayMs);
 const localYear=date.getUTCFullYear(),annualDate=`${localYear}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
 const today=date.toISOString().slice(0,10),isAnniversary=today===annualDate;
 const nextYear=today<=annualDate?localYear:localYear+1;
 const next=Date.UTC(nextYear,month-1,day)+offset,previous=Date.UTC(nextYear-1,month-1,day)+offset;
 const remaining=isAnniversary?0:Math.max(0,next-now.getTime());
 return {years:Math.floor(months/12),months:months%12,days:calendarDays,hours:date.getUTCHours(),minutes:date.getUTCMinutes(),seconds:date.getUTCSeconds(),totalDays:Math.floor((current-start)/dayMs),nextYear,isAnniversary,remainingDays:Math.floor(remaining/dayMs),remainingHours:Math.floor(remaining/3600000)%24,remainingMinutes:Math.floor(remaining/60000)%60,remainingSeconds:Math.floor(remaining/1000)%60,progress:isAnniversary?100:Math.max(0,Math.min(100,(now.getTime()-previous)/(next-previous)*100))};
}
function initAnniversary(since) {
 const el=id=>document.getElementById(id),section=el('aniversario');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,timer=null,totalAnimated=false,counting=false;
 const onScreen=()=>visible&&!document.hidden&&!el('our-world').hidden;
 function animateNumber(node,value,pad=false){const text=pad?String(value).padStart(2,'0'):String(value);if(node.textContent===text)return;node.textContent=text;if(onScreen()&&!reduced.matches)node.animate([{transform:'translateY(-7px)',opacity:.25},{transform:'translateY(0)',opacity:1}],{duration:340,easing:'cubic-bezier(.2,.7,.2,1)'});}
 function tick(){const t=loveTime(new Date(),since);for(const [key,one,many]of [['years','año','años'],['months','mes','meses'],['days','día','días']])el('love-'+key).nextElementSibling.textContent=t[key]===1?one:many;for(const key of ['years','months','days','hours','minutes','seconds'])animateNumber(el('love-'+key),t[key],['hours','minutes','seconds'].includes(key));for(const [key,value]of Object.entries({days:t.remainingDays,hours:t.remainingHours,minutes:t.remainingMinutes,seconds:t.remainingSeconds}))animateNumber(el('next-'+key),value,key!=='days');if(!counting)el('days').textContent=t.totalDays;el('anniversary-next-date').textContent='21 de octubre de '+t.nextYear;el('anniversary-next-label').textContent=t.isAnniversary?'HOY ES NUESTRO DÍA, MI AMOR':'NUESTRA PRÓXIMA VUELTA AL SOL';el('anniversary-note').textContent=t.isAnniversary?'Feliz aniversario, mi florecita. Volvería a elegirte en todos los mundos.':'Cada segundo nos acerca a otro año juntitos.';section.classList.toggle('is-anniversary',t.isAnniversary);el('anniversary-progress').setAttribute('aria-valuenow',t.progress.toFixed(1));el('anniversary-progress-fill').style.width=t.progress+'%';el('anniversary-progress').style.setProperty('--year-progress',t.progress+'%');}
 function countUp(){if(totalAnimated)return;totalAnimated=true;const total=loveTime(new Date(),since).totalDays;if(reduced.matches){el('days').textContent=total;return;}counting=true;const start=performance.now();function frame(time){const p=Math.min(1,(time-start)/1100);el('days').textContent=Math.round(total*(1-Math.pow(1-p,3)));if(p<1&&onScreen())requestAnimationFrame(frame);else{el('days').textContent=total;counting=false;}}requestAnimationFrame(frame);}
 if('IntersectionObserver'in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)countUp();},{threshold:.15}).observe(section);}else visible=true;
 function start(){clearInterval(timer);tick();if(!document.hidden)timer=setInterval(tick,1000);}document.addEventListener('visibilitychange',start);window.addEventListener('pageshow',start);window.addEventListener('pagehide',()=>clearInterval(timer));start();
 el('anniversary-kiss').addEventListener('click',e=>{el('kiss-note').textContent='Otro besito para ti, mi florecita. Y otro. Y todos los que quieras. ♡';if(reduced.matches)return;const rect=e.currentTarget.getBoundingClientRect();const layer=document.createElement('div');layer.className='heart-burst';layer.setAttribute('aria-hidden','true');document.body.append(layer);for(let i=0;i<18;i++){const heart=document.createElement('span');heart.textContent=i%3?'♡':'♥';heart.style.left=rect.left+rect.width/2+'px';heart.style.top=rect.top+rect.height/2+'px';heart.style.setProperty('--burst-x',(Math.random()-.5)*320+'px');heart.style.setProperty('--burst-y',(-60-Math.random()*210)+'px');heart.style.setProperty('--burst-rotate',(Math.random()-.5)*100+'deg');heart.style.animationDelay=i*15+'ms';layer.append(heart);}setTimeout(()=>layer.remove(),1700);});
}
function initLivingDetails(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');if(reduced.matches)return;
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.animate([{opacity:.15,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.2,.7,.2,1)'});observer.unobserve(entry.target);}},{threshold:.12});for(const item of document.querySelectorAll('.section-top,.daily-card,.detail-card,.letter-card,.pet-family'))observer.observe(item);}
 const photo=document.querySelector('.hero-polaroid');if(photo&&matchMedia('(hover: hover) and (pointer: fine)').matches){photo.addEventListener('pointermove',e=>{if(reduced.matches)return;const rect=photo.getBoundingClientRect();photo.style.setProperty('--tilt-x',((e.clientY-rect.top)/rect.height-.5)*-7+'deg');photo.style.setProperty('--tilt-y',((e.clientX-rect.left)/rect.width-.5)*7+'deg');});photo.addEventListener('pointerleave',()=>{photo.style.setProperty('--tilt-x','0deg');photo.style.setProperty('--tilt-y','0deg');});}
}
if(typeof module!=='undefined')module.exports={loveTime};

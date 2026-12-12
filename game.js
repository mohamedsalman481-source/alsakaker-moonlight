import {makeLevel,clamp} from './data.js';
export const FIXED=1/120;
export function overlaps(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
export class MoonGame{
 constructor(){this.events=[];this.state='idle';}
 emit(type,extra={}){this.events.push({type,...extra});}drain(){return this.events.splice(0);}
 start(index=0,hero='layla'){this.level=makeLevel(index);this.stage=index;this.hero=hero;this.time=0;this.deaths=0;this.hits=0;this.collected=0;this.keyCount=0;this.score=0;this.state='playing';this.projectiles=[];this.shots=[];this.checkpoint={...this.level.start};this.history=[];this.fog=-600;this.gateNotice=0;this.p={...this.level.start,w:34,h:64,vx:0,vy:0,facing:1,ground:false,jumps:0,coyote:0,buffer:0,hp:4,energy:100,inv:1,attack:0,dash:0,dashCD:0,pose:0};this.boss=this.level.boss?{x:this.level.width-800,y:410,hp:14,maxHp:14,time:0,phase:0,active:false,flash:0}:null;if(this.boss){this.level.platforms.push({id:999,x:this.level.width-1900,y:this.level.floor,w:2200,h:32,baseX:this.level.width-1900,baseY:this.level.floor});this.level.hazards=this.level.hazards.filter(h=>h.x<this.level.width-1900);}this.emit('start');return this;}
 switchHero(){if(this.state!=='playing')return;this.hero=this.hero==='layla'?'layali':'layla';this.emit('switch');}
 pause(){if(this.state==='playing')this.state='paused';}resume(){if(this.state==='paused')this.state='playing';}
 damage(n=1,dx=0){const p=this.p;if(p.inv>0||p.dash>0||this.state!=='playing')return false;p.hp-=n;this.hits++;p.inv=1.5;p.vx=dx*220;p.vy=-260;this.emit('hit',{x:p.x,y:p.y});if(p.hp<=0)this.respawn();return true;}
 respawn(){const p=this.p;this.deaths++;p.x=this.checkpoint.x;p.y=this.checkpoint.y;p.vx=p.vy=0;p.hp=4;p.inv=2;p.dash=0;p.jumps=0;p.ground=false;this.shots=[];this.history=[];if(this.level.chase)this.fog=p.x-650;if(this.boss?.active){this.boss.active=false;this.boss.hp=this.boss.maxHp;this.boss.time=0;}this.emit('respawn');}
 fire(){const p=this.p;if(p.attack>0||p.energy<11)return;p.energy-=11;p.attack=this.hero==='layali'?.24:.30;p.pose=.2;this.projectiles.push({x:p.x+17+p.facing*28,y:p.y+26,vx:p.facing*650,life:1.1,pierce:this.hero==='layali'?1:0,r:this.hero==='layla'?16:11,kind:this.hero});this.emit('cast');}
 step(dt,input={}){if(this.state!=='playing')return;dt=Math.min(dt,.034);const p=this.p,l=this.level;this.time+=dt;for(const k of ['inv','attack','dash','dashCD','pose'])p[k]=Math.max(0,p[k]-dt);this.gateNotice=Math.max(0,this.gateNotice-dt);p.energy=Math.min(100,p.energy+dt*(this.hero==='layali'?25:21));
  if(input.jump)p.buffer=.14;else p.buffer=Math.max(0,p.buffer-dt);p.coyote=p.ground?.11:Math.max(0,p.coyote-dt);
  if(input.dash&&p.dashCD<=0){p.dash=.18;p.dashCD=.85;p.inv=Math.max(p.inv,.20);p.vy=Math.min(p.vy,0);this.emit('dash');}
  if(p.buffer>0&&(p.coyote>0||p.jumps<2)){const first=p.coyote>0||p.ground;p.vy=first?-610:-570;p.jumps=first?1:2;p.buffer=0;p.coyote=0;p.ground=false;this.emit(first?'jump':'double');}
  const dir=clamp(Number(input.x)||0,-1,1);if(dir)p.facing=dir>0?1:-1;const target=dir*340,acc=p.ground?2300:1600;p.vx+=clamp(target-p.vx,-acc*dt,acc*dt);if(p.dash>0)p.vx=p.facing*760;
  if(input.attack)this.fire();
  for(const a of l.platforms){a.prevX=a.x;a.prevY=a.y;if(a.move==='x')a.x=a.baseX+Math.sin(this.time*a.speed)*a.amp;if(a.move==='y')a.y=a.baseY+Math.sin(this.time*a.speed)*a.amp;}
  if(p.standing){const a=l.platforms.find(a=>a.id===p.standing);if(a){p.x+=a.x-a.prevX;p.y+=a.y-a.prevY;}}
  const oldBottom=p.y+p.h;p.x=clamp(p.x+p.vx*dt,8,l.width-p.w-8);let grav=p.dash>0?150:1740;for(const w of l.winds)if(overlaps(p,w)){grav=-350;p.vy=Math.max(-520,p.vy-1100*dt);if(Math.random()<dt*12)this.emit('wind',{x:p.x,y:p.y});}
  p.vy=Math.min(1000,p.vy+grav*dt);if(input.jumpHeld===false&&p.vy<-230&&p.buffer<=0)p.vy+=1600*dt;p.y+=p.vy*dt;p.ground=false;p.standing=null;
  if(p.vy>=0){let best=null;for(const a of l.platforms){if(p.x+p.w>a.x&&p.x<a.x+a.w&&oldBottom<=Math.max(a.prevY,a.y)+9&&p.y+p.h>=a.y&&(!best||a.y<best.y))best=a;}if(best){const fast=p.vy>320;p.y=best.y-p.h;p.vy=0;p.ground=true;p.jumps=0;p.standing=best.id;if(fast)this.emit('land',{x:p.x,y:p.y+p.h});}}
  for(const pad of l.pads)if(p.ground&&p.x+p.w>pad.x&&p.x<pad.x+pad.w&&Math.abs(p.y+p.h-pad.y)<6){p.vy=-1000;p.ground=false;p.jumps=1;this.emit('bounce',{x:pad.x,y:pad.y});}
  if(p.y>l.height+100){this.emit('lose');this.respawn();return;}
  if(l.chase){this.fog+=dt*(95+Math.min(this.time*.3,40));if(this.fog>p.x-20){this.emit('lose');this.respawn();return;}}
  for(const h of l.hazards)if(overlaps(p,h))this.damage(1,p.x<h.x?-1:1);
  for(const q of l.gems)if(!q.taken&&Math.hypot(p.x+17-q.x,p.y+28-q.y)<(this.hero==='layla'?58:42)){q.taken=true;this.collected++;this.score+=25;this.emit('gem',{x:q.x,y:q.y});}
  for(const k of l.keys)if(!k.taken&&Math.hypot(p.x+17-k.x,p.y+28-k.y)<52){k.taken=true;this.keyCount++;this.score+=200;this.emit('key',{x:k.x,y:k.y});}
  for(const cp of l.checks)if(!cp.lit&&Math.abs(p.x-cp.x)<55&&Math.abs(p.y+p.h-cp.y)<95){cp.lit=true;this.checkpoint={x:cp.x,y:cp.y-p.h};p.hp=4;p.energy=100;this.emit('checkpoint',{x:cp.x,y:cp.y});}
  for(const e of l.enemies){if(e.dead)continue;e.t+=dt;e.flash=Math.max(0,e.flash-dt);if(e.type==='dive'){const cyc=e.t%3.8;e.x=e.ox+Math.sin(e.t*.8)*e.range;e.y=e.oy+(cyc>2?Math.sin((cyc-2)/1.8*Math.PI)*220:Math.sin(e.t*3)*15);}else{e.x=e.ox+Math.sin(e.t*(e.type==='armour'?.8:1.2))*e.range;e.y=e.oy+Math.sin(e.t*3)*22;}if(Math.abs(e.x-p.x)<43&&Math.abs(e.y-(p.y+30))<43){if(p.dash>0||p.vy>70&&p.y+p.h<e.y+12){e.hp--;e.flash=.25;p.vy=-400;p.jumps=1;if(e.hp<=0){e.dead=true;this.score+=100;this.emit('pop',{x:e.x,y:e.y});}}else this.damage(1,p.x<e.x?-1:1);}}
  for(const b of this.projectiles){b.x+=b.vx*dt;b.life-=dt;for(const e of l.enemies)if(!e.dead&&e.flash<=0&&Math.hypot(b.x-e.x,b.y-e.y)<42){e.hp--;e.flash=.22;if(!b.pierce)b.life=0;else b.pierce--;if(e.hp<=0){e.dead=true;this.score+=100;this.emit('pop',{x:e.x,y:e.y});}break;}}
  this.projectiles=this.projectiles.filter(b=>b.life>0);
  if(this.boss)this.bossStep(dt);
  for(const b of this.shots){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(Math.hypot(b.x-p.x-17,b.y-p.y-30)<b.r+22){if(this.damage(1,b.vx>0?1:-1))b.life=0;}}this.shots=this.shots.filter(b=>b.life>0);
  if(Math.abs(p.x-l.exit.x)<90&&Math.abs(p.y+p.h-l.exit.y)<140){if(this.keyCount>=3&&(!this.boss||this.boss.hp<=0)){this.state='won';this.score+=Math.max(0,1500-Math.floor(this.time)*3)+this.keyCount*100;this.stars=1+(this.collected>=l.maxGems*.65?1:0)+(this.deaths===0&&this.hits<=2?1:0);this.emit('win');}else if(!this.gateNotice){this.gateNotice=4;this.emit('locked',{keys:3-this.keyCount,boss:this.boss?.hp>0});}}
  this.history.push({x:p.x,y:p.y,face:p.facing,frame:p.ground?(Math.abs(p.vx)>35?1+Math.floor(this.time*11)%3:0):p.vy<0?4:5});if(this.history.length>70)this.history.shift();
 }
 bossStep(dt){const b=this.boss,p=this.p,l=this.level;if(b.hp<=0)return;if(!b.active){if(p.x>l.width-1750){b.active=true;b.time=0;this.checkpoint={x:l.width-1750,y:l.floor-p.h};this.emit('boss');}return;}b.time+=dt;b.flash=Math.max(0,b.flash-dt);const phase=b.hp>9?0:b.hp>4?1:2,cycle=5.4-phase*.55,q=b.time%cycle;b.phase=q<1.3?'rest':q<3.6?'volley':'swoop';b.open=b.phase==='rest';const base=l.width-750;b.x=base+Math.sin(b.time*.7)*200;b.y=b.phase==='swoop'?500+Math.sin((q-3.6)/(cycle-3.6)*Math.PI)*160:440+Math.sin(b.time*2)*45;
  if(b.phase==='volley'&&Math.floor((b.time-dt)*3)!==Math.floor(b.time*3)){const a=Math.atan2(p.y+20-b.y,p.x-b.x);for(let k=-phase;k<=phase;k++)this.shots.push({x:b.x,y:b.y,vx:Math.cos(a+k*.18)*220,vy:Math.sin(a+k*.18)*220,r:10,life:5});}
  if(Math.hypot(p.x+17-b.x,p.y+30-b.y)<95)this.damage(1,p.x<b.x?-1:1);
  for(const shot of this.projectiles)if(shot.life>0&&Math.hypot(shot.x-b.x,shot.y-b.y)<105){shot.life=0;if(b.open&&b.flash<=0){b.hp--;b.flash=.2;this.emit('bossHit',{x:b.x,y:b.y});if(b.hp<=0){this.score+=3000;this.shots=[];this.emit('bossDown',{x:b.x,y:b.y});}}else this.emit('blocked',{x:shot.x,y:shot.y});}
 }
}

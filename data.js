export const STAGES=[
 {name:'Moon Gate',world:'castle',tag:'Follow the lantern light',tip:'Jump again in the air. Explore high ledges for moon keys.',length:6600,theme:0},
 {name:'Whispering Walls',world:'castle',tag:'The castle is waking up',tip:'Ride the moving platforms. A dash crosses the wider gaps.',length:7800,theme:1},
 {name:'Glowing Grove',world:'grove',tag:'A little bounce goes a long way',tip:'Pink mushrooms launch you high. Steer while you soar.',length:8600,theme:2},
 {name:'Firefly Falls',world:'grove',tag:'Catch the midnight breeze',tip:'Glowing updrafts lift you. Watch the diving pink bats.',length:9200,theme:3},
 {name:'Clockwork Climb',world:'tower',tag:'The only way is up',tip:'Climb the tower. Moving lifts carry you between landings.',length:3400,height:2400,theme:4,vertical:true},
 {name:'The Chasing Mist',world:'castle',tag:'Keep the light ahead of the fog',tip:'Keep moving! The violet mist follows you. Checkpoints give breathing room.',length:11000,theme:5,chase:true},
 {name:'Crystal Causeway',world:'tower',tag:'Every jump has a rhythm',tip:'Dash through crystals while your shield glows. Armoured bats need two hits.',length:9800,theme:6},
 {name:'Bat King’s Tower',world:'tower',tag:'One last light in the dark',tip:'The King is vulnerable after an attack. Keep moving, then strike his glowing jewel.',length:6000,theme:7,boss:true}
];
export const WORLDS={castle:{top:'#94ee69',edge:'#aa65e5',bg:'bg-castle'},grove:{top:'#f68fe4',edge:'#aa4a98',bg:'bg-grove'},tower:{top:'#ffdf76',edge:'#b87cec',bg:'bg-tower'}};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function nextDestination(save){const gate=save.gates.findIndex((v,i)=>save.stars[i]&&!v);if(gate>=0)return{type:'puzzle',index:gate};const stage=save.stars.findIndex((v,i)=>!v&&unlocked(save,i));return{type:'brief',index:stage<0?7:stage};}
export function unlocked(save,i){return i===0||Boolean(save.stars[i-1]&&save.gates[i-1]);}
export function cleanSave(s={}){s=s&&typeof s==='object'?s:{};const stars=Array.from({length:8},(_,i)=>clamp(Number(s.stars?.[i])||0,0,3)|0);return{stars,gates:Array.from({length:7},(_,i)=>Boolean(s.gates?.[i]&&stars[i])),best:Array.from({length:8},(_,i)=>Math.max(0,Number(s.best?.[i])||0)),hero:s.hero==='layali'?'layali':'layla',muted:!!s.muted,motion:s.motion!==false};}
export function makeLevel(index){const s=STAGES[index],floor=s.vertical?2190:760, platforms=[], gems=[],keys=[],enemies=[],hazards=[],checks=[],pads=[],winds=[];let pid=0;
 const plat=(x,y,w,opts={})=>{const p={id:pid++,x,y,w,h:32,baseX:x,baseY:y,...opts};platforms.push(p);return p;};
 const gem=(x,y)=>gems.push({x,y,taken:false});const line=(x,y,n,step=54)=>{for(let j=0;j<n;j++)gem(x+j*step,y);};
 const bat=(x,y,type='patrol',range=140)=>enemies.push({x,y,ox:x,oy:y,type,range,hp:type==='armour'?2:1,t:0,flash:0,dead:false});
 plat(0,floor,700);line(210,floor-90,7);checks.push({x:160,y:floor,lit:true});
 if(s.vertical){
  let x=650,y=floor;for(let j=0;j<16;j++){const right=j%2===0;x=right?930+(j%3)*160:420+(j%3)*120;y-=115;plat(x,y,480,{move:j%4===2?'y':null,amp:40,speed:1});line(x+70,y-75,6);if(j%3===1)bat(x+250,y-155,j>7?'armour':'patrol',95);if(j%5===3){checks.push({x:x+60,y,lit:false});keys.push({x:x+280,y:y-70,taken:false});}}
  // Three mandatory keys are on the main climb, never beyond a required jump.
  while(keys.length<3){const p=platforms[5+keys.length*4];keys.push({x:p.x+250,y:p.y-75,taken:false});}
  const top=platforms.at(-1);plat(top.x+280,top.y-60,700);const exit={x:top.x+850,y:top.y-60};return{...s,index,floor,width:3400,height:2400,platforms,gems,keys:keys.slice(0,3),enemies,hazards,checks,pads,winds,exit,start:{x:160,y:floor-64},maxGems:gems.length};
 }
 let x=700;let chunk=0;while(x<s.length-900){const gap=chunk===0?90:100+((chunk*29+index*17)%110)+(index>4?30:0),w=440+(chunk%3)*100;const y=floor-(chunk%4===2?65:chunk%4===3?30:0);x+=gap;plat(x,y,w);line(x+45,y-85,Math.floor((w-60)/60),60);
  if(chunk%2===0){const high=plat(x+100,y-145-(chunk%3)*15,260,{move:index>0&&chunk%3===2?'x':null,amp:60,speed:.85+index*.1});line(high.x+50,high.y-72,4);if(keys.length<3&&chunk%4===0)keys.push({x:high.x+130,y:high.y-85,taken:false});}
  if(chunk%3===2)checks.push({x:x+45,y,lit:false});
  if(chunk>0){bat(x+w*.7,y-155,chunk%3===0?'dive':index>4&&chunk%2?'armour':'patrol',100+index*8);if(index>1&&chunk%3===1)bat(x+80,y-290,'dive',130);}
  if(index>1&&chunk%3===1)hazards.push({x:x+w*.55,y:y-27,w:65,h:27});
  if(s.world==='grove'&&chunk%2===1)pads.push({x:x+w-110,y,w:80});
  if(index===3&&chunk%3===1)winds.push({x:x+w-70,y:y-400,w:200,h:500});
  x+=w;chunk++;
 }
 // A continuous final landing gives the boss room space and protects the exit.
 plat(x+90,floor,s.length-x+250);line(x+150,floor-80,6);while(keys.length<3){const ps=platforms.filter(p=>p.w>300),p=ps[Math.floor((keys.length+1)*ps.length/4)];keys.push({x:p.x+p.w*.6,y:p.y-75,taken:false});}
 const exit={x:s.length-180,y:floor};checks.push({x:s.length-1300,y:floor,lit:false});
 return{...s,index,floor,width:s.length+200,height:1000,platforms,gems,keys:keys.slice(0,3),enemies,hazards,checks,pads,winds,exit,start:{x:160,y:floor-64},maxGems:gems.length};
}
export const PUZZLES=[
 {name:'The Moon Riddle',type:'riddle',clue:'I change my shape in the night sky. What am I?',options:['The Moon','A Bat','A Lantern'],answer:0,hint:'Think of a crescent… and a full circle.'},
 {name:'The Three Seals',type:'seals',clue:'Set the seals in order: the lantern shines on the MOON; the MOON wakes the BAT. The lantern comes first.',target:[2,0,1],initial:[0,1,2],hint:'Lantern, then Moon, then Bat.'},
 {name:'Firefly Memory',type:'memory',clue:'Watch the five fireflies. Then repeat their path.',target:[0,2,1,3,2],hint:'Top left, bottom left, top right, bottom right, bottom left.'},
 {name:'Light the Garden',type:'lights',clue:'Light every crystal. Touching one also flips its neighbours above, below, left and right.',moves:[0,4,8],hint:'From the starting pattern, touch the top-left, centre and bottom-right crystals.'},
 {name:'The Clockmaker’s Sum',type:'riddle',clue:'Two bats weigh 6. One moon and one bat weigh 7. One star weighs as much as two moons. What does the star weigh?',options:['6','8','10'],answer:1,hint:'A bat is 3. A moon is 4. Two moons weigh 8.'},
 {name:'Three Linked Gears',type:'gears',clue:'Point every hand UP. Each gear turns itself and the next gear one quarter-turn. The last gear links back to the first.',initial:[3,2,3],hint:'From the starting position, turn the left gear once, then the middle gear once. The right gear wraps around to the left.'},
 {name:'The Star Cipher',type:'cipher',clue:'Read the rune key. Spell MOON to unseal the King’s tower.',target:[1,2,2,3],hint:'Moon crescent, crystal diamond, crystal diamond, star. The word is M O O N.'}
];
export function puzzleState(i){const p=PUZZLES[i];if(p.type==='lights'){let a=Array(9).fill(true);for(const n of p.moves)a=flipLights(a,n);return a;}return p.initial?[...p.initial]:[];}
export function flipLights(a,n){const b=[...a],r=n/3|0,c=n%3;for(const k of [n,r>0?n-3:-1,r<2?n+3:-1,c>0?n-1:-1,c<2?n+1:-1])if(k>=0)b[k]=!b[k];return b;}
export function puzzleSolved(i,a){const p=PUZZLES[i];if(p.type==='riddle')return a[0]===p.answer;if(p.type==='lights')return a.every(Boolean);if(p.type==='gears')return a.every(x=>x===0);return a.length===p.target.length&&a.every((x,j)=>x===p.target[j]);}

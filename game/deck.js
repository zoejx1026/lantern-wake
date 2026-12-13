const panel='#0c1732ed'
function label(text,x,y,size=20,color=cream,font='sans-serif'){
 c.fillStyle=color;c.font='bold '+size+'px '+font;c.textAlign='center';c.textBaseline='middle'
 c.fillText(text,x,y)
}
function journal(){
 box(0,0,1280,720,'#070e23b8')
 box(120,65,1040,590,ink,32)
 label('Field journal',640,120,46,golden,'serif')
 label(haul.length+' landed    /    '+gold+' coins    /    '+new Set(haul.map(a=>a.id)).size+' of 6 species',640,169)
 species.forEach(([name,color],i)=>{
  let x=315+325*Math.floor(i/2),y=293+149*(i%2),list=haul.filter(a=>a.id===i)
  if(i%2===0)label(spots[i/2]+(hot()===i/2?'   •   ACTIVE':''),x,216,17,mint)
  box(x-151,y-55,302,134,'#1c2b49',16)
  c.globalAlpha=list.length?1:.38;fish(x-92,y,.46,i);c.globalAlpha=1
  label(name,x+42,y-22,22,color,'serif')
  label(ranks[i]+'   × '+list.length,x+42,y+9,17)
  label(list.length?'Best '+max(...list.map(a=>a.kg))+' kg   /   '+list.reduce((s,a)=>s+a.value,0)+' coins':'Undiscovered',x,y+52,16)
 })
 label('Active water draws rarer fish.   Heavy tackle slows casting and tension gain.',640,563,19)
 label('L   Close journal       •       R   Restart       •       M   Sound '+(muted?'off':'on'),640,611,18,mint)
}
function hud(){
 const seconds=Math.ceil(clock)
 box(27,23,1226,72,panel,22)
 label('Lantern Wake',185,59,36,golden,'serif')
 label(Math.floor(seconds/60)+'∶'+String(seconds%60).padStart(2,'0'),420,60,30,clock<20?'#ff8261':cream)
 label(haul.length+'  FISH',585,59,20)
 label(chain+'  STREAK',754,59,20,mint)
 label(gold+' / 1000  COINS',1057,49,22,golden)
 box(911,69,292,7,'#384261',4);box(911,69,min(1,gold/1000)*292,7,golden,4)
 box(0,652,1280,68,panel)
 label('G   '+(gear?'Heavy':'Light')+' tackle',136,686,19,mint)
 label('L   Field journal',1141,686,19,mint)
 let hint='Hold Space or mouse to cast'
 if(mode==='ready'){
  box(44,118,452,113,panel,20)
  label('Earn 1,000 coins by dusk',270,158,35,golden,'serif')
  label('Aim for gold. Hook on the bell.',270,201,22)
 }
 if(mode==='aim'){
  box(245,515,790,124,panel,22)
  spots.forEach((spot,i)=>{
   let x=390+i*250
   label(spot+(i===hot()?'  •  ACTIVE':''),x,551,18,i===hot()?mint:cream)
   box(x-121,581,242,22,'#475776',9);box(x-62,581,124,22,golden,7)
  })
  box(260+power*750,568,10,48,cream,4)
  hint='Release on gold   •   Active water boosts rarity'
 }
 if(mode==='fly'||mode==='wait')hint=(perfect?'Perfect cast!   ':'')+spots[zone]+'   /   Wait for the bite…'
 if(mode==='bite'){
  box(455,514,370,103,'#c43639',25)
  label('BITE!   Hold now',640,557,35)
  box(490,589,300*(1-age/1.35),7,cream,4);hint='Space or mouse to hook'
 }
 if(mode==='fight'){
  box(299,520,682,119,panel,22)
  label(surge()?'SURGE':held?'REELING':'COASTING',395,558,18,surge()?'#ff805a':mint)
  label('REEL IN',395,603,17)
  box(479,547,465,23,'#da534b',10);box(545,547,320,23,'#41ae9c')
  box(474+stress*465,539,10,39,cream,4)
  box(479,596,465,13,'#435274',7);box(479,596,465*progress,13,golden,7)
  hint=stress>.75?'Release!   Line near breaking':stress<.23?'Hold!   Line going slack':'Hold to reel   /   Release to cool   •   Stay in green'
 }
 if(mode==='lost')label(reason+'   /   Streak lost',640,578,31)
 if(mode==='land'){
  box(511,132,550,432,panel,29)
  label(ranks[id].toUpperCase()+'   /   '+spots[zone],786,178,20,mint)
  label(species[id][0],786,233,47,cream,'serif')
  glow(786,356,163,species[id][1]+'66')
  fish(762,365-12*max(0,1-age*3),min(1.05+kg*.04,id===3?1:1.36),id,-.11)
  label(kg+' kg    +'+value+' coins',786,463,32,golden)
  label('Catch #'+haul.length+'    •    Streak bonus +'+min(5,chain-1)*10+'%',786,518,20)
 }
 if(mode==='end'){
  box(315,170,650,353,panel,30)
  label(gold>=1000?'Quota met!':'Short of quota',640,257,58,golden,'serif')
  label(gold+' coins   •   '+haul.length+' fish',640,342,32)
  label('Heaviest catch   '+max(0,...haul.map(a=>a.kg))+' kg',640,405,23,mint)
  hint='Space or click to restart'
 }
 label(hint,640,687,22)
 if(book)journal()
}
let last=performance.now()
function frame(now){
 tick(min(.1,(now-last)/1000));last=now
 landscape();boat();tackle();hud();requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

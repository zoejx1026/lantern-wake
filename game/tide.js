const species=[
 ['Reed perch','#8fe2ad',1.3],['Ribbon koi','#ff7652',3.2],
 ['Sun bream','#ffbf45',2],['Sailfin','#63dcff',4.5],
 ['Ink trout','#bd9cff',3.8],['Star crown','#ffe16c',7.6]
]
const spots=['REEDS','SHOAL','SHRINE'], ranks=['Common','Rare','Common','Rare','Uncommon','Mythic']
const {sin,cos,PI,random,round,max,min}=Math
let mode,age,clock,held,book,gear,haul,chain,gold,zone,power,perfect,id,kg,value,
    stress,progress,delay,reason,muted=false,audio,t=0,particles=[]
function reset(){
 mode='ready';clock=150;age=chain=gold=gear=0;haul=[];book=held=false;particles=[]
}
reset()
function note(hz,length=.2,after=0,type='sine'){
 if(!audio||muted)return
 const o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime+after
 o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(.001,a)
 g.gain.exponentialRampToValueAtTime(.09,a+.012)
 g.gain.exponentialRampToValueAtTime(.0001,a+length)
 o.connect(g).connect(audio.destination);o.start(a);o.stop(a+length)
}
function change(next){age=0;mode=next}
function target(){return 560+power*515}
function hot(){return min(2,Math.floor((150-clock)/50))}
function surge(){return sin(age*(3+id*.2)-1.4)>.48}
function splash(x,y,n){
 for(let i=0;i<n;i++)particles.push({x,y,u:random()*360-180,v:-90-random()*240,l:.35+random()*.55})
 note(120,.35,0,'triangle')
}
function press(){
 if(book||held)return
 if(!audio)audio=new AudioContext()
 audio.resume()
 if(mode==='end'){reset();return}
 held=true
 if(mode==='ready'||mode==='land'||mode==='lost'){
  change('aim');power=0;note(260)
 }else if(mode==='bite'){
  change('fight');stress=.32;progress=0
  splash(target(),480,28);note(880)
 }
}
function release(){
 held=false
 if(mode!=='aim')return
 zone=min(2,Math.floor(power*3))
 perfect=Math.abs(power*3-zone-.5)<.25
 const rare=random()<(perfect?.51:.09)+(zone===hot()?.22:0)
 id=zone*2+Number(rare)
 kg=+(species[id][2]*(.72+random()*.62)).toFixed(2)
 delay=1.45+random()*1.8+(gear?.55:0)-(perfect?.6:0)
 change('fly');note(perfect?784:392,.45)
}
function lose(msg){
 reason=msg;chain=0;change('lost');note(220);note(130,.6,.14)
}
function tick(dt){
 if(book)return
 t+=dt;age+=dt
 for(const p of particles){p.x+=dt*p.u;p.y+=dt*p.v;p.v+=700*dt;p.l-=dt}
 particles=particles.filter(p=>p.l>0)
 if(mode==='ready'||mode==='end')return
 clock=max(0,clock-dt)
 if(!clock){change('end');note(gold>=1000?784:165,1);return}
 switch(mode){
 case 'aim':power=1-Math.abs((age*(gear?.62:.9))%2-1);break
 case 'fly':if(age>.54){change('wait');splash(target(),480,15)}break
 case 'wait':if(age>delay){change('bite');note(740);note(1100,.4,.1);splash(target(),480,20)}break
 case 'bite':if(age>1.35)lose('Missed the bite');break
 case 'fight':{
  const pull=surge()
  if(pull&&particles.length<8)splash(target()+(470-target())*progress+80,479,12)
  stress+=dt*(held?(.38+kg*.022+(pull?.61:0)):(pull?-.29:-.49))*(held&&gear?.78:1)
  progress=max(0,progress+dt*(held?(pull?.18:.48)/(1+kg*.052):pull?-.045:-.01))
  if(stress>=1||stress<=0)lose(stress>=1?'Line snapped':'Line went slack')
  else if(progress>=1){
   chain++
   value=round((32+kg*12+(perfect?14:0))*(1+min(5,chain-1)*.1))
   gold+=value;haul.push({id,kg,value});change('land');splash(438,475,50)
   ;[392,494,587,784].forEach((f,i)=>note(f,.65,i*.085))
  }else if(held&&Math.floor(age*9)!==Math.floor((age-dt)*9))note(240+stress*340,.065,0,'triangle')
 }
 }
}
function option(k){
 if(k==='m')muted=!muted
 if(k==='l'||(book&&k==='escape')){release();book=!book}
 if(k==='g'&&!book&&['ready','land','lost'].includes(mode))gear=1-gear
 if(k==='r'&&(book||mode==='end'))reset()
}
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='Space')press()
 else option(e.key.toLowerCase())
}
onkeyup=e=>{if(e.code==='Space')release()}
lake.onpointerdown=e=>{
 const b=lake.getBoundingClientRect(),x=(e.clientX-b.left)*1280/b.width,y=(e.clientY-b.top)*720/b.height
 if(y>652&&x<260)option('g')
 else if(y>652&&x>1000)option('l')
 else if(book)option('l')
 else press()
}
onpointerup=onpointercancel=release
onblur=()=>{release();if(mode!=='end'&&mode!=='ready')book=true}

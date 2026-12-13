function fish(x,y,s,i,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s)
 const color=species[i][1],h=[35,32,48,26,27,44][i]
 const tail=sin(t*9)*8
 path(color,52,0,119,-45+tail,103,tail,119,44+tail)
 path(ink,71,0,110,-28+tail,94,tail,110,28+tail)
 path(color,-44,-16,-18,i===3?-98:-h-20,53,-23,68,0)
 for(let j=0;j<5;j++)line(ink,2,12+j*10,-14,-16+j*10,-(i===3?90:h+17)+j*(i===3?14:6))
 if(i===1||i===5)for(let j=0;j<3;j++)line(color,4,64,0,124,tail+12*j,150,tail+25*j)
 path(color,-21,h-4,17,h+25,23,h-6)
 oval(0,0,82,h,grad(-h,h*2,ink,color,cream))
 c.save();c.beginPath();c.ellipse(0,0,81,h,0,0,7);c.clip()
 for(let j=0;j<6;j++){
 let a=-31+18*j
 if(i===0||i===2)path('#15183588',a,-50,a+13,-50,a+7,15)
 else if(i===1)oval(a,-12+sin(j*4)*18,13,18,'#fff5cd')
 else for(let k=0;k<3;k++)oval(a+cos(k)*7,-17+k*11,3,3,i===4?ink:cream)
 }
 c.restore()
 path(color,-27,6,13,31,4,9)
 oval(-55,-6,11,11,cream);oval(-57,-6,8,8,ink);oval(-60,-9,3,3,'white')
 line(ink,3,-81,3,-67,7)
 if(i===3)path(color,-78,-7,-138,0,-72,5)
 if(i===5)path(golden,-75,-40,-81,-71,-59,-54,-47,-77,-41,-49,-23,-62,-31,-36)
 c.restore()
}
function tackle(){
 const fighting=mode==='fight',cast=['wait','fly','bite','fight'].includes(mode)
 const a=mode==='fly'?age/.54:cast?1:0
 const bend=fighting?stress:0,X=510+60*bend-(mode==='aim'?150*power:0),Y=246+113*bend
 c.beginPath();c.moveTo(343,407);c.quadraticCurveTo(438,211,X,Y)
 c.strokeStyle=ink;c.lineWidth=7;c.stroke();c.strokeStyle=golden;c.lineWidth=2;c.stroke()
 let x=X+17,y=375+6*sin(t*4)
 if(cast){
 x+=(target()-x)*a
 y+=a*105-181*sin(a*PI)
 }
 if(fighting){
 x=target()+(470-target())*progress+20*sin(age*5)
 y=435+36*sin(age*4)
 }
 const col=bend>.78?'#ff684d':cream
 c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo((X+x)/2,(Y+y)/2+52*(1-bend),x,y)
 c.strokeStyle=col;c.lineWidth=fighting?3:2;c.stroke()
 if(cast&&mode!=='fly')for(let j=0;j<3;j++){
 let f=(t+j/3)%1
 c.beginPath();c.ellipse(x,483,f*83,f*13,0,0,7);c.strokeStyle='#fff3cc88';c.lineWidth=2;c.stroke()
 }
 if(fighting){
 const s=.78+kg*.045
 fish(x+79*s,y-14,s,id,-.18+.22*sin(age*6))
 }else{
 if(mode==='bite')y+=12
 box(x-2,y-31,4,30,ink);oval(x,y-8,10,14,'#ff5037');oval(x,y,10,7,cream)
 }
 for(let p of particles)oval(p.x,p.y,2,4,cream)
}

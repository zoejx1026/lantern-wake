const c=lake.getContext('2d'),ink='#101932',cream='#fff2cd',golden='#ffcd62',mint='#79f5d0'
function box(x,y,w,h,f,r=0){
 c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function oval(x,y,w,h,f){
 c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()
}
function path(f,...a){
 c.fillStyle=f;c.beginPath()
 for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
 c.fill()
}
function line(f,w,...a){
 c.strokeStyle=f;c.lineWidth=w;c.beginPath()
 for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
 c.stroke()
}
function grad(y,h,...colors){
 const g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
}
function glow(x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,'transparent');oval(x,y,r,r,g)
}
function noise(i){let a=sin(i*173.2+8)*37843;return a-Math.floor(a)}
function pine(x,y,h,f){
 for(let j=0;j<4;j++){
 let a=y-h+j*h*.18,w=h*(.09+j*.028)
 path(f,x,a,x-w,a+h*.4,x+w,a+h*.4)
 }
}
function landscape(){
 const night=(150-clock)/150
 box(0,0,1280,360,grad(0,340,'#342f70','#cc647c','#ffaf68','#ffde87'))
 c.globalAlpha=night*.92;box(0,0,1280,360,grad(0,340,'#060d32','#282c71','#916ba2'));c.globalAlpha=1
 for(let i=0;i<100;i++)oval(noise(i)*1280,noise(i+57)*239,1,1,'#ffffdd99')
 const sy=197+night*158
 glow(754,sy,218,'#ffbe60');oval(754,sy,72,72,'#fff4be')
 for(let i=0;i<35;i++){
 let x=noise(i)*1280,y=noise(i+7)*173+95
 oval(x,y,noise(i+5)*153,1+noise(i)*4,'#ffbd9f44')
 }
 for(let j=0;j<3;j++){
 const f=['#985574','#593d67','#272951'][j]
 for(let x=0;x<=1280;x+=4){
 let y=268+j*33-63*cos(x/214+j*.54)-19*sin(x/42+j)-noise(x)*4
 box(x,y,5,410-y,f)
 if(j&&x%8===0)pine(x,y+7,10+noise(x+j)*36,f)
 }
 }
 // Shrine on the eastern bluff
 const dark='#171d3b'
 for(let x=955;x<1280;x+=5){
 let y=345-(x-955)*.25+6*sin(x/18)
 box(x,y,6,370-y,dark)
 if(x>1160)pine(x,y,55+noise(x)*96,dark)
 }
 for(let x of [1020,1114]){
 box(x,207,14,130,dark);box(x,218,3,98,'#b44f54')
 box(x-4,283,22,40,dark)
 }
 path(dark,971,187,1012,198,1137,198,1177,187,1161,206,1120,212,1019,212,985,206)
 box(994,229,160,8,dark);box(1062,203,23,32,dark)
 for(let x of [1045,1104]){box(x,235,2,19,dark);glow(x,259,29,'#ff7141');box(x-6,250,13,19,'#ffae49',5)}
 for(let i=0;i<7;i++){
 let x=510+i*34+sin(t*.22)*35,y=178+23*sin(i*4)+i*4
 line(ink,2,x-10,y-5,x,y+sin(t*3+i)*3,x+8,y-5)
 }
 box(0,350,1280,370,grad(350,370,'#db8184','#595282','#184467','#092339','#091831'))
 for(let i=0;i<1150;i++){
 let y=noise(i)*360,x=noise(i+130)*1350-30+sin(t+i)*7
 let glint=Math.abs(x-754)<(90+y*.43)*noise(i+12)
 box(x,y+350,noise(i+1)*(30+y*.18),1+y*.006,glint?(i%2?'#ffd682aa':'#ff997088'):i%2?'#99dbed33':'#12154344')
 }
 for(let i=0;i<72;i++){
 let x=noise(i)*225-50,y=534+noise(i+7)*172
 line(ink,4,x,y,x-23+sin(t+i)*6,y-65*noise(i))
 oval(x,y,29,6,'#123246')
 }
 for(let i=0;i<39;i++){
 let x=noise(i)*1280,y=276+noise(i+101)*300+12*sin(t+i)
 glow(x,y,9,'#ffb64277');oval(x,y,1.7,1.7,golden)
 }
}
function boat(){
 c.save();c.translate(0,4*sin(t*2))
 oval(260,497,182,12,'#08172ccc')
 path(ink,66,435,224,453,455,420,399,485,167,496,105,475)
 path('#984351',82,442,224,458,440,430,413,452,211,473,112,462)
 line(golden,4,69,435,227,452,456,420)
 box(140,304,5,138,ink);box(140,304,53,5,ink)
 line(ink,2,185,306,185,330)
 glow(185,355,96,'#ff7323');box(168,327,34,50,'#ff8333',14)
 box(177,330,16,44,'#ffe992',8)
 for(let y of [325,376])box(172,y,26,5,ink)
 // Tortoiseshell skipper
 c.lineCap='round'
 line(ink,20,286,422,228,421,217,399,224,387)
 oval(294,405,44,40,ink)
 path(ink,249,357,251,300,284,325,311,319,338,291,342,363)
 path('#ef955a',255,313,272,329,255,344)
 oval(297,352,49,37,ink);oval(318,362,28,22,cream)
 oval(319,344,5,7,ink);oval(338,354,6,4,ink)
 line(cream,2,314,363,283,356);line(cream,2,312,369,281,371)
 path('#ff5141',283,388,243,376,184,390+sin(t*4)*7,214,398,194,405,251,392)
 box(257,378,76,15,'#f24b39',7)
 oval(329,406,22,12,cream)
 c.restore()
}

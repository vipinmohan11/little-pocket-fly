/* ===== v1.9.1: Postkarten wie gemalt: goldene Stunde, Dunst, Silhouetten, Spiegelungen (Canvas, einmal gerendert, im Speicher gemerkt) ===== */
var PC={};
PC.r=function(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
PC.hx=function(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)]};
PC.mix=function(a,b,t){var A=PC.hx(a),B=PC.hx(b);return 'rgb('+A.map(function(v,i){return Math.round(v+(B[i]-v)*t)}).join(',')+')'};
PC.cv=function(W,H){var c=document.createElement('canvas');c.width=W;c.height=H;return c};
PC.glow=function(g,x,y,r,st){var gr=g.createRadialGradient(x,y,0,x,y,r);st.forEach(function(s){gr.addColorStop(s[0],s[1])});g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)};
PC.ridge=function(rng,n,rough){var a=[],i;for(i=0;i<=n;i++)a[i]=0;var step=n,amp=1;a[0]=rng();a[n]=rng();while(step>1){var h=step/2;for(i=h;i<n;i+=step)a[i]=(a[i-h]+a[i+h])/2+(rng()-.5)*amp;amp*=rough;step=h}var mn=Math.min.apply(null,a),mx=Math.max.apply(null,a);return a.map(function(v){return (v-mn)/(mx-mn||1)})};
/* Tageszeiten: Himmel, Dunst, Tinte, Wasser, Licht */
PC.TIME={
 gold:{sky:[[0,'#9d93a3'],[.32,'#c9afa2'],[.66,'#e9c79d'],[1,'#f8dfb2']],haze:'#f0d3ab',ink:'#2a1f2a',water:['#e7c79f','#a88f86'],rim:'rgba(255,218,160,1)',sun:1},
 dawn:{sky:[[0,'#8fa3c4'],[.4,'#c9b6c8'],[.75,'#f0c7b8'],[1,'#fbe0c6']],haze:'#efd6cf',ink:'#2b2436',water:['#e8cfc6','#9a91a3'],rim:'rgba(255,214,200,1)',sun:1},
 blue:{sky:[[0,'#2c3560'],[.45,'#4f5a8c'],[.8,'#a27fa0'],[1,'#e2a98f']],haze:'#9c8fb0',ink:'#151629',water:['#7f7aa0','#3a3a5e'],rim:'rgba(255,190,150,.9)',sun:0,lights:1}};
PC.sky=function(g,W,H,hz,sun,T){var gr=g.createLinearGradient(0,0,0,hz);T.sky.forEach(function(p){gr.addColorStop(p[0],p[1])});g.fillStyle=gr;g.fillRect(0,0,W,hz+2);
 if(T.sun){PC.glow(g,sun[0],sun[1],Math.max(W,H)*.9,[[0,'rgba(255,246,222,.9)'],[.06,'rgba(255,228,178,.6)'],[.22,'rgba(250,204,150,.25)'],[.55,'rgba(240,190,150,.06)'],[1,'rgba(240,190,150,0)']]);PC.glow(g,sun[0],sun[1],H*.07,[[0,'#fffef8'],[.55,'rgba(255,250,232,.95)'],[1,'rgba(255,240,200,0)']])}
 else{PC.glow(g,W*.5,hz,W*.8,[[0,'rgba(255,180,140,.35)'],[1,'rgba(255,180,140,0)']]);var r=PC.r(5);g.fillStyle='#fff';for(var i=0;i<60;i++){g.globalAlpha=.3+r()*.6;g.beginPath();g.arc(r()*W,r()*hz*.6,.5+r()*1.2,0,7);g.fill()}g.globalAlpha=1;g.fillStyle='#fdf3d8';g.beginPath();g.arc(W*.8,H*.14,H*.035,0,7);g.fill()}};
PC.clouds=function(g,W,H,rng,T){for(var i=0;i<6;i++){var x=rng()*W,y=H*(.06+rng()*.22),w=W*(.12+rng()*.18);g.save();g.globalAlpha=(T.sun?.18:.1)+rng()*.12;g.fillStyle=T.sun?'#fff3e0':'#c9b5d6';for(var k=0;k<6;k++){g.beginPath();g.ellipse(x+(k-3)*w*.18,y+(rng()-.5)*8,w*.22,w*.06,0,0,7);g.fill()}g.restore()}};
PC.hills=function(g,W,hz,rng,T,layers){layers.forEach(function(L){var r=PC.ridge(rng,256,L.rough||.58);g.fillStyle=PC.mix(T.haze,T.ink,L.t);g.beginPath();g.moveTo(0,hz+2);for(var i=0;i<=256;i++)g.lineTo(i/256*W,L.base-L.amp*r[i]);g.lineTo(W,hz+2);g.closePath();g.fill()})};
PC.city=function(W,H,hz,rng,T,t,lights){var c=PC.cv(W,H),g=c.getContext('2d');g.fillStyle=PC.mix(T.haze,T.ink,t);var x=0,boxes=[];while(x<W){var w=12+rng()*30,h=H*(.015+rng()*.055);g.fillRect(x,hz-h,w,h+2);boxes.push([x,hz-h,w,h]);x+=w+rng()*3}
 if(lights&&T.lights){g.fillStyle='rgba(255,214,140,.85)';boxes.forEach(function(b){for(var k=0;k<3;k++)if(rng()<.5)g.fillRect(b[0]+3+rng()*(b[2]-6),b[1]+3+rng()*(b[3]-5),2,2)})}return c};
PC.rays=function(g,sun,W,H,rng,T){if(!T.sun)return;g.save();g.globalCompositeOperation='screen';for(var i=0;i<8;i++){var a=-Math.PI*.95+rng()*Math.PI*.9,l=W*(.6+rng()*.5),w=.015+rng()*.03;var gr=g.createLinearGradient(sun[0],sun[1],sun[0]+Math.cos(a)*l,sun[1]+Math.sin(a)*l);gr.addColorStop(0,'rgba(255,240,205,.2)');gr.addColorStop(1,'rgba(255,240,205,0)');g.fillStyle=gr;g.beginPath();g.moveTo(sun[0],sun[1]);g.lineTo(sun[0]+Math.cos(a-w)*l,sun[1]+Math.sin(a-w)*l);g.lineTo(sun[0]+Math.cos(a+w)*l,sun[1]+Math.sin(a+w)*l);g.closePath();g.fill()}g.restore()};
PC.water=function(g,W,hz,bot,sun,rng,T){var gr=g.createLinearGradient(0,hz,0,bot);gr.addColorStop(0,T.water[0]);gr.addColorStop(1,T.water[1]);g.fillStyle=gr;g.fillRect(0,hz,W,bot-hz);
 g.save();g.globalCompositeOperation='screen';var sx=T.sun?sun[0]:W*.5;for(var i=0;i<220;i++){var y=hz+Math.pow(rng(),1.6)*(bot-hz),sp=(y-hz)*.9+10,x=sx+(rng()-.5)*sp*1.4,w=2+rng()*12*(1+(y-hz)/(bot-hz));g.globalAlpha=(T.sun?.25:.12)+rng()*.5*(1-(y-hz)/(bot-hz));g.fillStyle=T.sun?'#fff6dc':'#ffd9a8';g.fillRect(x,y,w,1.2)}g.restore()};
PC.reflect=function(g,src,hz,W,bot,a,T){g.save();g.globalAlpha=a;g.translate(0,2*hz);g.scale(1,-1);g.drawImage(src,0,0);g.restore();var gr=g.createLinearGradient(0,hz,0,bot);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,T.sun?'rgba(240,211,171,.55)':'rgba(60,60,100,.5)');g.fillStyle=gr;g.fillRect(0,hz,W,bot-hz)};
PC.rimLayer=function(src,dx,dy,col){var W=src.width,H=src.height,c=PC.cv(W,H),g=c.getContext('2d');g.drawImage(src,dx,dy);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W,H);var o=PC.cv(W,H),k=o.getContext('2d');k.filter='blur(1.5px)';k.drawImage(c,0,0);k.filter='none';k.drawImage(src,0,0);return o};
PC.shade=function(g,x0,x1,dark){var gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'rgba(255,220,170,.18)');gr.addColorStop(1,'rgba(10,5,20,'+(dark||.25)+')');g.save();g.globalCompositeOperation='source-atop';g.fillStyle=gr;g.fillRect(x0,0,x1-x0,g.canvas.height);g.restore()};
PC.windows=function(g,x,y,w,h,rng,T,n){if(!T.lights)return;g.save();g.globalCompositeOperation='source-atop';for(var i=0;i<n;i++){g.fillStyle='rgba(255,'+(190+rng()*40|0)+',120,'+(.5+rng()*.5)+')';g.fillRect(x+rng()*w,y+rng()*h,2.5,3.5)}g.restore()};
PC.palm=function(g,x,y,h,s,col){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.bezierCurveTo(4,-h*.4,-8,-h*.7,0,-h);g.stroke();[[-70,-14],[-50,-46],[-10,-60],[40,-50],[72,-18],[60,10],[-60,8]].forEach(function(l){g.beginPath();g.moveTo(0,-h);g.quadraticCurveTo(l[0]*.5,-h+l[1]-22,l[0],-h+l[1]+18);g.quadraticCurveTo(l[0]*.45,-h+l[1]-4,0,-h);g.fill()});g.restore()};
PC.tree=function(g,x,y,h,col){g.save();g.fillStyle=col;g.fillRect(x-3,y-h*.45,6,h*.45);[[0,-h*.65,h*.32],[-h*.2,-h*.55,h*.24],[h*.2,-h*.55,h*.24],[0,-h*.85,h*.22]].forEach(function(b){g.beginPath();g.arc(x+b[0],y+b[1],b[2],0,7);g.fill()});g.restore()};
PC.kid=function(g,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.fillRect(-8,-36,6,36);g.fillRect(2,-36,6,36);g.beginPath();g.moveTo(-13,-34);g.quadraticCurveTo(-15,-58,-9,-64);g.quadraticCurveTo(0,-69,9,-64);g.quadraticCurveTo(15,-58,13,-34);g.closePath();g.fill();g.beginPath();g.moveTo(-11,-62);g.quadraticCurveTo(-20,-50,-16,-38);g.lineTo(-12,-38);g.quadraticCurveTo(-14,-50,-7,-58);g.fill();g.beginPath();g.ellipse(0,-78,11,12,0,0,7);g.fill();g.beginPath();g.ellipse(0,-83,12.5,8,0,Math.PI,0);g.fill();g.beginPath();g.ellipse(-8,-83,10,2.6,0,0,7);g.fill();g.fillRect(6,-62,13,22);g.restore()};
PC.muya=function(g,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.beginPath();g.ellipse(0,-20,18,20,0,0,7);g.fill();g.beginPath();g.moveTo(-14,-32);g.lineTo(-10,-54);g.lineTo(-2,-38);g.fill();g.beginPath();g.moveTo(14,-32);g.lineTo(10,-54);g.lineTo(2,-38);g.fill();g.beginPath();g.moveTo(14,-14);g.quadraticCurveTo(34,-12,30,-34);g.lineTo(26,-30);g.quadraticCurveTo(28,-18,12,-20);g.fill();g.restore()};
PC.grass=function(g,W,H,top,rng,n,T){g.save();for(var i=0;i<n;i++){var x=rng()*W,h=(H-top)*(.3+rng()*.9),lean=(rng()-.5)*30;g.strokeStyle=PC.mix('#5a4636',T.ink,.6+rng()*.4);g.lineWidth=1+rng()*1.5;g.beginPath();g.moveTo(x,H+4);g.quadraticCurveTo(x+lean*.3,H-h*.5,x+lean,H-h);g.stroke()}g.restore()};
PC.petals=function(g,W,H,rng,n,T){for(var i=0;i<n;i++){var x=rng()*W,y=rng()*H*.9,s=(1.5+rng()*2.5)*W/900;g.save();g.translate(x,y);g.rotate(rng()*6);g.globalAlpha=.35+rng()*.4;g.fillStyle=rng()<.6?'#f2a3c4':'#ffd6e6';g.beginPath();g.ellipse(0,0,s*1.6,s,0,0,7);g.fill();g.restore()}
 g.save();g.globalCompositeOperation='screen';for(var j=0;j<60;j++){g.globalAlpha=.2+rng()*.4;g.fillStyle=T.sun?'#fff3d6':'#ffe2b0';g.beginPath();g.arc(rng()*W,rng()*H,.6+rng()*1.5,0,7);g.fill()}g.restore()};
PC.flare=function(g,sun,W,H,T){if(!T.sun)return;g.save();g.globalCompositeOperation='screen';[[.35,W*.03,.05],[.7,W*.015,.07]].forEach(function(f){var x=sun[0]+(W/2-sun[0])*f[0]*2,y=sun[1]+(H/2-sun[1])*f[0]*2;g.strokeStyle='rgba(255,240,210,'+f[2]*2+')';g.fillStyle='rgba(255,240,210,'+f[2]+')';g.lineWidth=1.2;g.beginPath();g.arc(x,y,f[1],0,7);g.fill();g.stroke()});g.restore()};
PC.vig=function(g,W,H){var gr=g.createRadialGradient(W/2,H*.55,H*.3,W/2,H*.55,W*.75);gr.addColorStop(0,'rgba(40,25,30,0)');gr.addColorStop(1,'rgba(40,25,30,.45)');g.fillStyle=gr;g.fillRect(0,0,W,H)};
PC.lamps=function(g,pts,T){if(!T.lights)return;pts.forEach(function(p){PC.glow(g,p[0],p[1],26,[[0,'rgba(255,214,140,.9)'],[.3,'rgba(255,190,110,.35)'],[1,'rgba(255,190,110,0)']])})};

/* ---------- Wahrzeichen (Silhouetten auf eigener Ebene) ---------- */
PC.spire=function(P,x,top,w,base){P.moveTo(x-w/2,base);P.lineTo(x-w*.42,top+w*2.2);P.quadraticCurveTo(x-w*.32,top+w*.6,x,top);P.quadraticCurveTo(x+w*.32,top+w*.6,x+w*.42,top+w*2.2);P.lineTo(x+w/2,base);P.closePath()};
PC.L = {
 cath:function(s,W,H,b,T,rng){var cx=W*.55,P=new Path2D();s.fillStyle=PC.mix(T.haze,T.ink,.72);P.rect(cx-W*.2,H*.42,W*.4,b-H*.42);PC.spire(P,cx,H*.1,W*.06,H*.45);PC.spire(P,cx-W*.15,H*.24,W*.04,H*.45);PC.spire(P,cx+W*.15,H*.24,W*.04,H*.45);
  for(var i=-5;i<=5;i++){if(Math.abs(i)<2)continue;var x=cx+i*W*.032;P.moveTo(x-3,H*.42);P.lineTo(x,H*.36);P.lineTo(x+3,H*.42);P.closePath()}s.fill(P);
  s.save();s.globalCompositeOperation='destination-out';s.globalAlpha=.6;s.beginPath();s.arc(cx,H*.5,W*.035,0,7);s.fill();[[-.1],[0],[.1]].forEach(function(d){var x=cx+W*d[0],w=W*(d[0]?0.04:0.06);s.beginPath();s.moveTo(x-w/2,b);s.lineTo(x-w/2,H*.62);s.quadraticCurveTo(x,H*.54,x+w/2,H*.62);s.lineTo(x+w/2,b);s.fill()});s.restore();
  PC.shade(s,cx-W*.2,cx+W*.2);PC.windows(s,cx-W*.2,H*.42,W*.4,b-H*.42,rng,T,20);return [cx-W*.2,cx+W*.2]},
 beach:function(s,W,H,b,T,rng){var x=W*.82;s.fillStyle=PC.mix(T.haze,T.ink,.55);s.beginPath();s.moveTo(x-W*.06,b);s.quadraticCurveTo(x-W*.05,H*.3,x+W*.02,H*.18);s.quadraticCurveTo(x+W*.01,H*.4,x+W*.04,b);s.fill();PC.windows(s,x-W*.06,H*.2,W*.1,b-H*.2,rng,T,40);
  s.fillStyle=PC.mix(T.haze,T.ink,.6);s.fillRect(W*.6,b-H*.07,W*.05,H*.07);s.fillRect(W*.67,b-H*.1,W*.04,H*.1);return [x-W*.06,x+W*.04]},
 market:function(s,W,H,b,T,rng){s.fillStyle=PC.mix(T.haze,T.ink,.7);s.fillRect(W*.18,H*.34,W*.64,b-H*.34);s.beginPath();s.moveTo(W*.16,H*.36);s.quadraticCurveTo(W*.5,H*.18,W*.84,H*.36);s.fill();
  s.save();s.globalCompositeOperation='source-atop';var cols=['#e8673a','#f3c13a','#3fa35b','#3b8fe0','#d9668f'];for(var i=0;i<26;i++){s.fillStyle=cols[i%5];s.globalAlpha=.55;s.fillRect(W*.2+i*W*.0235,H*.3,W*.02,H*.05)}s.restore();
  s.save();s.globalCompositeOperation='destination-out';s.globalAlpha=.55;s.beginPath();s.moveTo(W*.42,b);s.lineTo(W*.42,H*.5);s.quadraticCurveTo(W*.5,H*.42,W*.58,H*.5);s.lineTo(W*.58,b);s.fill();s.restore();
  s.fillStyle='rgba(255,220,150,.9)';s.font='bold '+Math.round(H*.035)+'px Figtree,sans-serif';s.textAlign='center';s.fillText('MERCAT',W*.5,H*.42);PC.shade(s,W*.18,W*.82);PC.windows(s,W*.18,H*.36,W*.64,b-H*.36,rng,T,40);return [W*.18,W*.82]},
 park(g, width, height, base, theme) {
  [.22, .37, .53, .68, .84].forEach((x, i) => {
   PC.tree(g, width * x, base, height * (.20 + (i % 3) * .045), PC.mix(theme.haze, theme.ink, .63));
  });
 },
 fort(g, width, height, base, theme) {
  const x = width * .32, y = height * .37, w = width * .36;
  g.fillStyle = PC.mix(theme.haze, theme.ink, .72);
  g.fillRect(x, y, w, base - y);
  g.fillRect(x - w * .1, y - height * .09, w * .16, base - y + height * .09);
  g.fillRect(x + w * .94, y - height * .09, w * .16, base - y + height * .09);
  for (let i = 0; i < 10; i++) g.fillRect(x + i * w / 10, y - height * .025, w * .055, height * .025);
 },
 hemisferic(g, width, height, base, theme) {
  const arch = new Path2D();
  arch.moveTo(width * .12, base);
  arch.quadraticCurveTo(width * .32, base - height * .06, width * .40, base - height * .20);
  arch.quadraticCurveTo(width * .52, base - height * .34, width * .64, base - height * .20);
  arch.quadraticCurveTo(width * .74, base - height * .08, width * .88, base);
  arch.closePath();
  g.fillStyle = PC.mix(theme.haze, '#fff8df', .66);
  g.fill(arch);
  g.strokeStyle = PC.mix(theme.haze, theme.ink, .5);
  for (let i = -6; i <= 6; i++) {
   g.beginPath();
   g.moveTo(width * (.52 + i * .039), base);
   g.quadraticCurveTo(width * (.52 + i * .028), base - height * .12,
     width * (.52 + i * .022), base - height * (.24 - Math.abs(i) * .012));
   g.stroke();
  }
 }
};
PC.MAP = {
 m_seu:['cath','sea','blue'],
 m_bellver:['fort','park','gold'],
 m_hemis:['hemisferic','pond','gold'],
 m_ciencias:['hemisferic','pond','dawn'],
 m_ocean:['hemisferic','pond','blue'],
 m_turia:['park','park','gold']
};
PC.THEMEMAP = {
 meer:['beach','sea','gold'], park:['park','park','gold'], kunst:['cath','plaza','gold'],
 stadt:['cath','plaza','gold'], essen:['market','street','gold'], hoch:['fort','park','gold']
};
PC.render=function(id,W,H){var m=PC.MAP[id]||PC.THEMEMAP[themeOf(id)]||PC.THEMEMAP.stadt,T=PC.TIME[m[2]],fg=m[1],seed=0;for(var i=0;i<id.length;i++)seed=seed*31+id.charCodeAt(i)|0;
 var rng=PC.r(seed),c=PC.cv(W,H),g=c.getContext('2d'),water=fg==='pond'||fg==='sea',hz=H*(fg==='sea'?.66:water?.7:.78),bot=H*(water?.86:.9),sun=[W*(fg==='sea'?.74:.28+rng()*.1),H*(.46+rng()*.08)];
 PC.sky(g,W,H,hz,sun,T);PC.clouds(g,W,H,rng,T);
 var mt=PC.cv(W,H),mg=mt.getContext('2d');PC.hills(mg,W,hz,rng,T,[{base:H*(fg==='sea'?.62:.6),amp:H*(fg==='sea'?.05:.12),t:.12},{base:H*.66,amp:H*.05,t:.24}]);
 if(fg!=='sea'){mg.fillStyle=PC.mix(T.haze,T.ink,.15);var tx=W*.8,ty=H*.52;mg.fillRect(tx-2,ty-50,4,50);mg.fillRect(tx-7,ty-18,14,4)}
 g.drawImage(mt,0,0);var city=fg==='sea'?null:PC.city(W,H,hz,rng,T,.36,1);if(city)g.drawImage(city,0,0);
 var lm=PC.cv(W,H),lg=lm.getContext('2d'),fn=PC.L[m[0]]||PC.L.cath;fn(lg,W,H,hz+2,T,rng);lm=PC.rimLayer(lm,sun[0]<W/2?-3:3,-1,T.rim);
 if(water){if(fg==='sea'){PC.boats(g,W,hz,T)}g.drawImage(lm,0,0);PC.water(g,W,hz,bot,sun,rng,T);PC.reflect(g,lm,hz,W,bot,.42,T);if(city)PC.reflect(g,city,hz,W,bot,.28,T)}
 else{g.drawImage(lm,0,0);var gr=g.createLinearGradient(0,hz,0,H);gr.addColorStop(0,PC.mix(T.haze,T.ink,.45));gr.addColorStop(1,PC.mix(T.haze,T.ink,.8));g.fillStyle=gr;g.fillRect(0,hz,W,H-hz);
  if(fg==='street'||fg==='plaza'){g.strokeStyle=PC.mix(T.haze,T.ink,.6);g.lineWidth=1;for(var k=0;k<14;k++){g.beginPath();g.moveTo(W/2,hz);g.lineTo(W*(k/13*1.6-.3),H);g.stroke()}PC.lamps(g,[[W*.18,hz-H*.12],[W*.84,hz-H*.12]],T);g.fillStyle=PC.mix(T.haze,T.ink,.85);[W*.18,W*.84].forEach(function(x){g.fillRect(x-2,hz-H*.12,4,H*.18);g.beginPath();g.arc(x,hz-H*.125,6,0,7);g.fill()})}}
 PC.rays(g,sun,W,H,rng,T);
 var ink=PC.mix('#3b2c2c',T.ink,.65);
 if(fg==='sea'&&m[0]==='beach'){g.fillStyle=PC.mix('#e9d2a8',T.ink,T.sun?.35:.6);g.fillRect(0,bot-H*.02,W,H-bot+H*.02);[[.2,'#e8673a'],[.32,'#3b8fe0'],[.5,'#f3c13a'],[.66,'#e8673a']].forEach(function(u){var x=W*u[0],y=bot+H*.03;g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.moveTo(x,y+H*.06);g.lineTo(x,y);g.stroke();g.fillStyle=PC.mix(u[1],T.ink,T.sun?.35:.6);g.beginPath();g.ellipse(x,y,W*.04,H*.025,0,Math.PI,0);g.fill()});PC.palm(g,W*.06,H,H*.6,1.05,ink);PC.palm(g,W*.95,H,H*.56,1,ink)}
 else if(fg==='sea'){g.fillStyle=PC.mix('#6b5446',T.ink,.6);g.fillRect(0,bot,W,H-bot);g.strokeStyle=PC.mix('#6b5446',T.ink,.8);g.lineWidth=3;g.beginPath();g.moveTo(0,bot-22);g.lineTo(W,bot-22);g.stroke();for(var r=0;r<30;r++)g.fillRect(r*W/30,bot-22,2.5,24);PC.palm(g,W*.06,H,H*.6,1.05,ink);PC.palm(g,W*.95,H,H*.56,1,ink)}
 else if(fg==='pond'){g.fillStyle=PC.mix('#6b5446',T.ink,.55);g.beginPath();g.moveTo(0,bot-6);for(var q=0;q<=20;q++)g.lineTo(q/20*W,bot-6+Math.sin(q)*4);g.lineTo(W,H);g.lineTo(0,H);g.fill();PC.palm(g,W*.08,H*.97,H*.55,1,ink);PC.palm(g,W*.93,H*.99,H*.6,1.1,ink);PC.grass(g,W,H,H*.86,rng,140,T)}
 else if(fg==='park'){PC.tree(g,W*.05,H,H*.36,ink);PC.tree(g,W*.96,H,H*.4,ink);PC.grass(g,W,H,H*.84,rng,220,T)}
 else{PC.palm(g,W*.05,H,H*.55,.9,ink);}
 PC.kid(g,W*.38,H*.995,H/360,ink);PC.muya(g,W*.45,H*.995,H/400,ink);
 PC.petals(g,W,H,rng,T.sun?10:4,T);PC.flare(g,sun,W,H,T);PC.vig(g,W,H);return c};
PC.boats=function(g,W,hz,T){[[.82,1],[.9,.7],[.66,.55]].forEach(function(b){g.save();g.translate(W*b[0],hz-2);g.scale(b[1],b[1]);g.fillStyle=PC.mix(T.haze,T.ink,.6);g.beginPath();g.moveTo(-20,0);g.lineTo(20,0);g.lineTo(14,7);g.lineTo(-14,7);g.fill();g.beginPath();g.moveTo(0,-2);g.lineTo(0,-48);g.lineTo(18,-4);g.fill();g.beginPath();g.moveTo(-2,-40);g.lineTo(-2,-4);g.lineTo(-16,-4);g.fill();if(T.lights){PC.glow(g,0,-46,8,[[0,'rgba(255,90,80,.9)'],[1,'rgba(255,90,80,0)']])}g.restore()})};
/* Cache + langsames Nachladen, damit nichts ruckelt */
PC.cache={};PC.q=[];PC.busy=false;
PC.get=function(id){if(PC.cache[id])return PC.cache[id];if(PC.q.indexOf(id)<0)PC.q.push(id);PC.pump();return null};
PC.pump=function(){if(PC.busy||!PC.q.length)return;PC.busy=true;setTimeout(function(){var id=PC.q.shift();try{var W=900,H=600;PC.cache[id]=PC.render(id,W,H).toDataURL('image/jpeg',.86)}catch(e){PC.cache[id]='x'}
 document.querySelectorAll('img[data-pc="'+id+'"]').forEach(function(im){if(PC.cache[id]!=='x'){im.src=PC.cache[id];im.classList.add('ok')}});PC.busy=false;PC.pump()},30)};
/* Postkarten-Rahmen über dem Bild */
function pcFrame(id,place,date,sp){var src=PC.get(id),st='';if(sp){var sv=cre(sp,1,0),vb=(sv.match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];st='<svg x="-27" y="-36" width="54" height="54" viewBox="'+vb+'">'+sv.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')+'</svg>'}
 return '<div class="pcf"><img data-pc="'+id+'" '+(src&&src!=='x'?'class="ok" src="'+src+'"':'src="data:image/gif;base64,R0lGODlhAQABAAAAACw="')+' alt=""><svg viewBox="0 0 600 400" font-family="Figtree,sans-serif"><rect x="10" y="10" width="580" height="380" rx="4" fill="none" stroke="#FBF3E4" stroke-width="2" opacity=".8"/>'+
 '<text x="30" y="58" font-family="Caveat,cursive" font-size="34" font-weight="700" fill="#FFF6E4" style="filter:drop-shadow(0 1px 3px rgba(60,30,20,.7))">Grüße aus '+esc(PCITY[STOPID[id]?.n] || 'Spanien')+'</text>'+
 '<text x="30" y="372" font-size="15" font-weight="800" letter-spacing="3" fill="#FFF0D8" style="filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))">'+esc(place.toUpperCase())+'</text>'+
 (st?'<g transform="translate(534 66) rotate(4)" style="filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))"><path d="M-38 -46h76v92h-76z" fill="#FFFBF1"/><path d="M-38 -46h76v92h-76z" fill="none" stroke="#FFFBF1" stroke-width="6" stroke-dasharray=".1 7.5" stroke-linecap="round"/><rect x="-31" y="-39" width="62" height="66" fill="#F3E2C4"/>'+st+'<text y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#9A6B2E" letter-spacing="1.2">MUYA-POST</text></g>':'')+
 '<g transform="translate(474 100) rotate(-12)" opacity=".75" fill="none" stroke="#FFF0D8" stroke-width="1.8"><circle r="26"/><circle r="20"/><text text-anchor="middle" y="-3" font-size="7.5" font-weight="800" fill="#FFF0D8" stroke="none" letter-spacing="1.2">'+esc((PCITY[STOPID[id]?.n] || 'España').toLocaleUpperCase('es'))+'</text><text text-anchor="middle" y="9" font-size="9.5" font-weight="800" fill="#FFF0D8" stroke="none">'+date+'</text></g></svg></div>'}

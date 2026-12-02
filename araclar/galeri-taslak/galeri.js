// ── Galeri taslağı: ünlü tabloların kumla yorumu (deneme) ──
const dalgaF=(h,a,f,ph)=>u=>h+a*Math.sin(6.2832*(f*u+ph));
Object.assign(PAL,{prusya:'#1f4e79',kopuk:'#f4f1e6',kagit:'#ead9b8',kagitKoyu:'#cdb892',fujiKizil:'#b5452c',fujiKoyu:'#7c2f22',cam:'#274a3a',gokMavi:'#3f7fb5',dalgaGok:'#c9bea6',
 vgMavi:'#27408b',vgAcik:'#6f9bd8',vgSari:'#f2c94c',selviYesil:'#1f3a2e',monetSu:'#7f93a8',monetSis:'#b9c2cf',monetTuruncu:'#f08a4b',cigTuruncu:'#f28c38',cigKizil:'#d2452d',cigSari:'#f4c95d',fiyort:'#2f3f6b'});
Object.assign(DEC,{fuji:{e:'🗻',w:.36,h:.22},kayik:{e:'🛶',w:.34,h:.1},selvi:{e:'🌲',w:.26,h:1.0},kizilGunes:{e:'🔴',w:.17,h:.17},koy:{e:'🏘️',w:.66,h:.27},vgAy:{e:'🌙',w:.34,h:.34},vgYildiz:{e:'⭐',w:.24,h:.24},cigFigur:{e:'😱',w:.24,h:.5},sandal:{e:'🛶',w:.36,h:.2}});
['vgAy','vgYildiz','koy','kizilGunes'].forEach(k=>LUMDEC.add(k));
const GAL_CIZ={
 vgAy(x,w,h){const g=x.createRadialGradient(w*.5,h*.5,w*.12,w*.5,h*.5,w*.5);g.addColorStop(0,'rgba(255,214,110,.95)');g.addColorStop(.55,'rgba(255,200,90,.45)');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.beginPath();x.arc(w*.5,h*.5,w*.5,0,6.283);x.fill();
  x.fillStyle='#f6a531';x.beginPath();x.arc(w*.5,h*.5,w*.27,0,6.283);x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(w*.4,h*.44,w*.22,0,6.283);x.fill();x.globalCompositeOperation='source-over';
  x.fillStyle='rgba(255,214,110,.5)';x.beginPath();x.arc(w*.4,h*.44,w*.22,0,6.283);x.fill();},
 vgYildiz(x,w,h){const g=x.createRadialGradient(w*.5,h*.5,w*.05,w*.5,h*.5,w*.5);g.addColorStop(0,'#fffbe0');g.addColorStop(.3,'rgba(255,230,130,.95)');g.addColorStop(.62,'rgba(255,214,110,.4)');g.addColorStop(1,'rgba(255,214,110,0)');x.fillStyle=g;x.beginPath();x.arc(w*.5,h*.5,w*.5,0,6.283);x.fill();
  x.strokeStyle='rgba(255,246,200,.8)';x.lineWidth=w*.03;x.setLineDash([w*.05,w*.05]);x.beginPath();x.arc(w*.5,h*.5,w*.3,0,6.283);x.stroke();x.setLineDash([]);},
 cigFigur(x,w,h){x.fillStyle='#1f2233';x.beginPath();x.moveTo(w*.5,h*.26);x.bezierCurveTo(w*.95,h*.34,w*.7,h*.7,w*.92,h);x.lineTo(w*.1,h);x.bezierCurveTo(w*.3,h*.7,w*.05,h*.36,w*.5,h*.26);x.fill();
  x.fillStyle='#e9d9a8';x.beginPath();x.ellipse(w*.5,h*.17,w*.21,h*.16,0,0,6.283);x.fill();x.beginPath();x.ellipse(w*.24,h*.2,w*.07,h*.1,-.3,0,6.283);x.ellipse(w*.76,h*.2,w*.07,h*.1,.3,0,6.283);x.fill();
  x.fillStyle='#3a3340';x.beginPath();x.ellipse(w*.5,h*.215,w*.06,h*.045,0,0,6.283);x.fill();x.beginPath();x.arc(w*.42,h*.13,w*.03,0,6.283);x.arc(w*.58,h*.13,w*.03,0,6.283);x.fill();},
 sandal(x,w,h){x.fillStyle='#2c3550';x.beginPath();x.moveTo(0,h*.62);x.quadraticCurveTo(w*.5,h*1.25,w,h*.56);x.lineTo(w*.9,h*.78);x.quadraticCurveTo(w*.5,h*1.12,w*.1,h*.82);x.closePath();x.fill();
  x.fillRect(w*.5,h*.12,w*.07,h*.56);x.beginPath();x.arc(w*.535,h*.1,w*.055,0,6.283);x.fill();x.fillRect(w*.26,h*.42,w*.06,h*.3);x.beginPath();x.arc(w*.29,h*.4,w*.045,0,6.283);x.fill();
  x.strokeStyle='#2c3550';x.lineWidth=w*.02;x.beginPath();x.moveTo(w*.56,h*.3);x.lineTo(w*.86,h*.95);x.stroke();},
 fuji(x,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a7fa6');g.addColorStop(1,'#2f5580');x.fillStyle=g;x.beginPath();x.moveTo(0,h);x.quadraticCurveTo(w*.3,h*.7,w*.44,h*.08);x.lineTo(w*.56,h*.08);x.quadraticCurveTo(w*.7,h*.7,w,h);x.closePath();x.fill();
  x.fillStyle='#f6f4ec';x.beginPath();x.moveTo(w*.44,h*.08);x.lineTo(w*.56,h*.08);x.lineTo(w*.64,h*.44);x.lineTo(w*.57,h*.34);x.lineTo(w*.5,h*.5);x.lineTo(w*.43,h*.34);x.lineTo(w*.36,h*.44);x.closePath();x.fill();},
 kayik(x,w,h){x.fillStyle='#d9b77a';x.beginPath();x.moveTo(0,h*.25);x.quadraticCurveTo(w*.5,h*1.5,w,h*.1);x.lineTo(w*.93,h*.5);x.quadraticCurveTo(w*.5,h*1.15,w*.07,h*.6);x.closePath();x.fill();
  x.fillStyle='#3a3340';for(let i=0;i<5;i++){x.beginPath();x.arc(w*(.24+i*.12),h*.3,h*.2,0,6.283);x.fill();}},
 selvi(x,w,h){const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#16302a');g.addColorStop(.5,'#2c5a44');g.addColorStop(1,'#132720');x.fillStyle=g;x.beginPath();x.moveTo(w*.5,0);
  x.bezierCurveTo(w*.95,h*.2,w*.62,h*.42,w*.98,h*.62);x.bezierCurveTo(w*1.02,h*.84,w*.8,h,w*.5,h);x.bezierCurveTo(w*.2,h,w*-.02,h*.84,w*.06,h*.6);x.bezierCurveTo(w*.4,h*.4,w*.08,h*.2,w*.5,0);x.fill();
  x.strokeStyle='rgba(120,190,150,.35)';x.lineWidth=w*.05;for(let i=0;i<4;i++){x.beginPath();x.moveTo(w*(.4+.05*i),h*(.9-.2*i));x.quadraticCurveTo(w*.7,h*(.75-.2*i),w*(.45+.03*i),h*(.6-.2*i));x.stroke();}},
 kizilGunes(x,w,h){const g=x.createRadialGradient(w*.45,h*.42,w*.05,w*.5,h*.5,w*.5);g.addColorStop(0,'#ffb26b');g.addColorStop(1,'#e8552f');x.fillStyle=g;x.beginPath();x.arc(w*.5,h*.5,w*.48,0,6.283);x.fill();},
 koy(x,w,h){x.fillStyle='#1c2440';const ev=(a,b,c,d)=>{x.fillRect(w*a,h*b,w*c,h*(1-b));x.beginPath();x.moveTo(w*(a-.02),h*b);x.lineTo(w*(a+c/2),h*(b-d));x.lineTo(w*(a+c+.02),h*b);x.closePath();x.fill();};
  ev(.02,.6,.2,.22);ev(.26,.68,.16,.18);ev(.7,.62,.22,.22);x.fillRect(w*.5,h*.4,w*.1,h*.6);x.beginPath();x.moveTo(w*.48,h*.42);x.lineTo(w*.55,0);x.lineTo(w*.62,h*.42);x.closePath();x.fill();
  x.fillStyle='#ffd77a';for(const [a,b] of [[.07,.72],[.15,.72],[.31,.8],[.76,.74],[.84,.74],[.53,.6]])x.fillRect(w*a,h*b,w*.035,h*.12);}};
// Büyük Dalga: soldan gelen büyük dalga (sağ yüzü dik), sağ kenarda ikinci dalga; Fuji ikisinin arasındaki çukurda. Dalga kat kat: açık mavi çekirdek, beyaz çizgi, koyu mavi kabuk, köpük.
const dgTaban=dalgaF(.14,.02,1.5,.1),dgW1=u=>u<.3?Math.min(.735,.6+.62*u):.735-1.45*(u-.3),dgW2=u=>.16+1.4*Math.max(0,u-.93),dgTum=mx(dgTaban,dgW1,dgW2);
const dgIc=mx(u=>dgTaban(u)+.012,u=>dgW1(u)-.17,u=>dgW2(u)-.09),dgDis=mx(u=>dgIc(u)+.024,u=>dgTaban(u)+.03,u=>dgW1(u)-.05,u=>dgW2(u)-.03);
const dgKopuk=u=>dgDis(u)+.036+.04*Math.max(0,1-Math.abs(u-.3)/.3);
const fujiF=mx(flat(.16),u=>Math.min(.71,.78-1.15*Math.abs(u-.6))),karF=mx(fujiF,u=>Math.min(.765,.9-1.5*Math.abs(u-.6)));
const GALERI=[
 {ad:'Büyük Dalga',eser:'Hokusai · 1831',sekil:'kavanoz',ortam:'deniz',akis:600,kok:62,ipucu:'Islak kumla dalgayı kat kat yığ: açık mavi, beyaz çizgi, koyu mavi, en üste köpük. Çubukla köpüğün parmaklarını çek, Fuji çukura.',
  katman:[['prusya',dgTaban],['koyuDeniz',dgIc,{islak:true}],['kopuk',u=>dgIc(u)+.022,{islak:true,ince:1}],['prusya',dgDis,{islak:true}],['kopuk',dgKopuk,{islak:true}],['dalgaGok',flat(.88)],['kagit',flat(1)]],
  sus:[{id:'fuji',katman:4,oran:1,u:.83}],
  cubuk:[{katman:4,oran:1,gen:.045,izler:[{u:.17,d:.2},{u:.26,d:.24},{u:.35,d:.27},{u:.44,d:.27},{u:.53,d:.22}]}]},
 {ad:'Kızıl Fuji',eser:'Hokusai · 1831',sekil:'kavanoz',ortam:'ruzgar',akis:620,kok:60,ipucu:'Islak kızıl kumla Fuji\'yi dik yığ, tepesine kar koy, çubukla kar oluklarını çiz.',
  katman:[['cam',lin(.18,.1)],['fujiKizil',fujiF,{islak:true}],['kar',karF,{islak:true}],['gokMavi',mx(karF,flat(.58))],['kopuk',mx(karF,dalgaF(.62,.015,2,.1)),{ince:1}],['gokMavi',flat(.88)],['kopuk',dalgaF(.92,.012,2,.4),{ince:1}],['prusya',flat(1)]],
  cubuk:[{katman:2,oran:1,gen:.035,izler:[{u:.555,d:.09},{u:.6,d:.11},{u:.645,d:.09}]}]},
 {ad:'Yıldızlı Gece',eser:'Van Gogh · 1889',sekil:'kavanoz',ortam:'gece',akis:600,kok:57,minor:true,ipucu:'Selvi ve köy yerine. Sonra gökyüzünü dalga dalga dök: ışıldayan kum girdaplarda parlar.',
  katman:[['selviYesil',mx(flat(.1),tri(.85,.2,.3))],['vgMavi',dalgaF(.3,.05,1,.55)],['koyuDeniz',dalgaF(.46,.045,1.5,.2)],['isik',dalgaF(.505,.045,1.5,.2),{ince:1}],['geceMavi',dalgaF(.69,.04,1,.7)],['vgAcik',dalgaF(.735,.04,1,.7),{ince:1}],['gece',flat(1)]],
  sus:[{id:'selvi',katman:0,oran:1,u:.19},{id:'koy',katman:0,oran:1,u:.62},{id:'vgYildiz',katman:4,oran:.6,u:.45},{id:'vgAy',katman:6,oran:.5,u:.8},{id:'vgYildiz',katman:6,oran:.5,u:.3},{id:'vgYildiz',katman:6,oran:.5,u:.55}],
  cubuk:[{katman:3,oran:1,gen:.04,izler:[{u:.34,d:.07},{u:.7,d:.07}]},{katman:5,oran:1,gen:.04,izler:[{u:.25,d:.07},{u:.62,d:.07}]}]},
 {ad:'Çığlık',eser:'Munch · 1893',sekil:'kavanoz',ortam:'firtina',akis:600,kok:58,minor:true,ipucu:'Köprü soldan iner. Fiyordu doldur, gökyüzünü dalga dalga, turuncu ve kızıl.',
  katman:[['koyuToprak',lin(.4,.1)],['fiyort',mx(lin(.4,.1),dalgaF(.34,.04,1,.3))],['koyuDeniz',dalgaF(.44,.04,1,.5)],['cigSari',dalgaF(.56,.04,1.5,.1)],['cigTuruncu',dalgaF(.68,.045,1.5,.45)],['cigKizil',dalgaF(.8,.04,1.5,.8)],['cigTuruncu',dalgaF(.9,.03,1.5,.2)],['cigSari',flat(1)]],
  sus:[{id:'cigFigur',katman:0,oran:1,u:.32}]},
 {ad:'Gün Doğumu',eser:'Monet · 1872',sekil:'kavanoz',ortam:'deniz',akis:580,kok:64,ipucu:'Sisli liman: su açılarak yükselir. Kayıklar suya, kızıl güneş sisin içine.',
  katman:[['firtina',flat(.16)],['monetSu',flat(.4)],['monetSis',flat(.66),{gecis:'monetTuruncu'}],['monetTuruncu',flat(.82),{gecis:'monetSis'}],['monetSis',flat(1)]],
  sus:[{id:'sandal',katman:1,oran:.45,u:.42},{id:'sandal',katman:1,oran:.9,u:.76},{id:'kizilGunes',katman:2,oran:.62,u:.62}]}];
const GAL0=LEVELS.length;LEVELS.push(...GALERI);

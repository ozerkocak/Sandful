// Reklam kreatif seti: 4 video fikri x 2 kanca (ilk 3 sn yazısı) x 2 dil, üç oranda (9:16, 4:5, 16:9), hepsi oyunun kendisinden.
// Kurallar (fikirler/12-sandful-reklam-otomasyonu.md, 22 Aralık 2026): ilk 3 sn oyun aksiyonu, gerçek oynanış, logo ve ad sonda,
// ses kapalıyken anlaşılır, ekranda en çok 6 kelime, yazılar Reels'in üst %14 ve alt %35'ine girmez, kartta "indir" yazmaz.
// Yöntem reklam-video.js ile aynı (tohumlu kusursuz bot, oyun saati video saatine bağlı, kare kare çekim, ses çevrimdışı işlenir);
// fark: bir video birden çok parçadan kurulur ve parça bölümün ortasından başlayabilir (baştaki adımlar çizilmeden atlanır).
//
// Kullanım (depo kökünden; THREE ve NUNITO reklam-video.js'teki gibi, CALISMA ara dosyaların klasörü):
//   node uygulamalar/sandful/scripts/reklam-set.js kare <fikir> <dil>   kareleri çeker (fikir başına 6-7 dakika; ONIZLEME=0,90,200 yalnız o kareleri çizer)
//   node uygulamalar/sandful/scripts/reklam-set.js ses <fikir>          oyunun sesini üretir (dile bağlı değil)
//   node uygulamalar/sandful/scripts/reklam-set.js kur [fikir] [dil]    videoları kurar: magaza/reklam/video/set/
//   node uygulamalar/sandful/scripts/reklam-set.js gorsel [dil]         statik görseller (çekilmiş karelerden): magaza/reklam/gorsel/
// Fikirler: akis, manzara, yildiz, dunyalar. Diller: en, tr.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const os=require('os');const {execFileSync}=require('child_process');
const FPS=30,KART=3.0,GECIS=0.4,KANCA=3.0,SES_DB=10,OLU=75; // OLU: atlanan adımların üst üste binen sesleri sönsün diye beklenen ses karesi
const APP=path.join(__dirname,'..'),ROOT=path.join(APP,'..','..');const F=(process.env.NUNITO||'')+'/';
const OYUN='file://'+path.join(ROOT,'prototipler','01-kum-sisesi.html');
const WORK=process.env.CALISMA||path.join(os.tmpdir(),'sandful-reklam-set');
const OUT=process.env.CIKTI||path.join(APP,'magaza','reklam','video','set');
const b64=f=>fs.readFileSync(f).toString('base64');
const ARALIK={latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122','latin-ext':'U+0100-02AF,U+1E00-1EFF,U+20A0-20AB,U+20AD-20CF'};
const fontCss=()=>[600,700,800,900].map(w=>['latin','latin-ext'].map(s=>`@font-face{font-family:'Nunito';font-weight:${w};font-style:normal;font-display:block;src:url(data:font/woff2;base64,${b64(F+'nunito-'+s+'-'+w+'-normal.woff2')}) format('woff2');unicode-range:${ARALIK[s]};}`).join('')).join('');
// Oyundaki setTimeout'lar (bildirim yazısının kapanması, sonuç yıldızları, kart sesi) gerçek saatle değil oyun adımıyla çalışsın: kare çekimi saniyede ~1 kare,
// ses koşusu ise gerçek zamandan çok hızlıdır; ikisinde de zamanlayıcı videodaki ana düşmeli. __n atılan adım sayısı, __tik süresi dolanları çalıştırır.
const SAAT=`window.__n=0;window.__tq=[];window.__ti=1e6;window.setTimeout=(fn,ms,...a)=>{const id=++__ti;__tq.push({id,at:__n+Math.round((ms||0)*.06),fn,a});return id;};
 window.clearTimeout=id=>{__tq=__tq.filter(q=>q.id!==id);};window.__tik=()=>{if(!__tq.length)return;const d=__tq.filter(q=>q.at<=__n);if(!d.length)return;__tq=__tq.filter(q=>q.at>__n);d.forEach(q=>q.fn(...q.a));};`;
const MEK='SAVE.mek={sus:1,ufle:1,cubuk:1,gecis:1,salla:1,isilti:1,ruzgar:1,uc:1,islak:1,kart:1};'; // "yeni" kartları çıkmasın

// Parça: lv bölüm (0'dan), sd tohum, atla çizilmeden geçilen adım, bol [[adım, hız], ...] sırayla çekilen dilimler (oyun 60 adım/sn; hız 1 = gerçek hız),
// gecis bir önceki parçadan bu parçaya çapraz geçiş süresi (sn; 0 = kesme), etiket parçanın başında çıkan kısa yazı.
// Her fikir 372 kare (12,4 sn) oyun + 3 sn kapanış kartı = 15,0 sn.
const FIKIR={
 akis:{ad:'akis',seg:[{lv:7,sd:8,atla:24,bol:[[348,1]]},{lv:7,sd:8,atla:808,bol:[[414,1]],gecis:.3}], // 8 Gün batımı: sakin başlangıç, sonra son renk ve kapak
  kanca:{en:['No timer. Just sand.','Watch it fall.'],tr:['Süre yok. Sadece kum.','Akışı izle.']},
  ara:{en:[[6.4,9.6,'Soft sounds. Calm scenes.']],tr:[[6.4,9.6,'Yumuşak sesler. Sakin sahneler.']]}},
 manzara:{ad:'manzara',seg:[{lv:96,sd:1,atla:0,bol:[[2139,2139/572],[172,1]]}], // 97 Uyumayan Şehir: bütün bölüm hızlandırılmış, kapanış gerçek hızda
  kanca:{en:['What will it become?','From sand to skyline.'],tr:['Sence ne olacak?','Kumdan bir şehir kur.']},
  ara:{en:[[5.2,8.4,'Build it piece by piece.']],tr:[[5.2,8.4,'Parça parça kur.']]}},
 yildiz:{ad:'yildiz',seg:[{lv:2,sd:1,atla:1152,bol:[[744,1]]}], // 3 Koy: %75'ten 3 yıldıza ve sonuç kartına (sonuç 282. karede)
  kanca:{en:['So close…','Can you get 3 stars?'],tr:['Az kaldı…','3 yıldızı alabilir misin?']},ara:{en:[],tr:[]}},
 dunyalar:{ad:'dunyalar',seg:[{lv:10,sd:1,atla:1834,bol:[[186,1]]},{lv:116,sd:1,atla:1615,bol:[[186,1]],etiket:{en:'Mountains',tr:'Dağlar'}},
   {lv:72,sd:1,atla:1844,bol:[[186,1]],etiket:{en:'Dessert Jars',tr:'Tatlı Kavanozları'}},{lv:27,sd:1,atla:1583,bol:[[186,1]],etiket:{en:'Four Seasons',tr:'Dört Mevsim'}}], // Mercan, Yalnız Zirve, Damalı Kek, Karlı köy
  kanca:{en:['130 scenes. 8 worlds.','Next stop: the mountains.'],tr:['130 sahne. 8 dünya.','Sıradaki durak: dağlar.']},ara:{en:[],tr:[]}}};
const KART_METIN={tr:['Kumu dök,<br>manzara olsun.','Hemen oyna'],en:['Pour sand.<br>Make art.','Play now']};

// Bir parçanın kare kare adım çizelgesi: her video karesinde atılacak oyun adımı
function cizelge(seg){const a=[];for(const [adim,hiz] of seg.bol){const n=Math.round(adim/(2*hiz));for(let i=0;i<n;i++)a.push(Math.floor((i+1)*adim/n)-Math.floor(i*adim/n));}return a;}
const tarayici=()=>chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
const ff=a=>execFileSync('ffmpeg',['-loglevel','error','-y',...a].map(String),{stdio:'inherit'});

// ── 1) Kareler (3D, SwiftShader) ──
async function kare(fk,dil){
 const dir=path.join(WORK,'kare',fk.ad+'-'+dil);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const oniz=process.env.ONIZLEME?new Set(process.env.ONIZLEME.split(',').map(Number)):null;const font=fontCss();
 const b=await tarayici();const ctx=await b.newContext({viewport:{width:360,height:640},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:dil==='tr'?'tr-TR':'en-US'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync(process.env.THREE),contentType:'application/javascript'}));
 await p.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:font,contentType:'text/css'}));
 await p.goto(OYUN);await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(([MEK,SAAT])=>{eval(MEK);(0,eval)(SAAT);const st=document.createElement('style');st.textContent='#hint{visibility:hidden!important}';document.head.appendChild(st); // ipucu satırı reklamda gizli
  const eski=toast;toast=m=>{if(m!==t('Yerine getir, parmağını kaldır'))eski(m);}; // süs yerleştirme yönlendirmesi de reklamda gizli (kancayla aynı anda çıkıyor); öbür bildirimler kalır
  __game.setTS(0);__game.freeze(true);
  window.__vt={m:new WeakMap(),sync(t){for(const a of document.getAnimations()){try{if(!this.m.has(a))this.m.set(a,t-(a.currentTime||0));a.pause();const c=Math.max(0,t-this.m.get(a));
    const e=a.effect&&a.effect.getComputedTiming().endTime;if(isFinite(e)&&c>=e)a.finish();else a.currentTime=c;}catch(e){}}}};},[MEK,SAAT]);
 const meta={seg:[]};let g=0; // g: videonun başından beri kare
 for(let k=0;k<fk.seg.length;k++){const s=fk.seg[k],cz=cizelge(s);fs.mkdirSync(`${dir}/s${k}`);
  await p.evaluate(([lv,sd,atla])=>{__game.start(lv);seed=sd;__game.autoplay('kusursuz');__game.begin();
   for(let i=0;i<atla;i++){step();__n++;__tik();}
   if(atla){for(const a of document.getAnimations()){try{a.finish();}catch(e){}}for(let i=0;i<12;i++)gfxFrame(lastGfx+250);}},[s.lv,s.sd,s.atla]); // atlamadan sonra kamera ve kum görüntüsü yerine otursun
  let son=-1,st='';
  for(let i=0;i<cz.length;i++,g++){
   if(oniz&&!oniz.has(g)){st=await p.evaluate(n=>{for(let j=0;j<n;j++){step();__n++;__tik();}return __game.state().state;},cz[i]);}
   else{st=await p.evaluate(([n,t])=>{if(n<=2)__game.run(n);else{for(let j=0;j<n;j++)step();gfxFrame(lastGfx+n*1000/60);} // hızlandırılmış dilimde her adım çizilmez: kare başına bir çizim
     __n+=n;__tik();updateHud();__vt.sync(t);return __game.state().state;},[cz[i],g*1000/FPS]);
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
    await p.screenshot({path:`${dir}/s${k}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95});}
   if(st==='result'&&son<0)son=i;if(g%60===0)console.log(fk.ad,dil,'kare',g,st);}
  const z=await p.evaluate(()=>{const q=__game.state();return {pct:q.pct,stars:q.stars,state:q.state};});
  meta.seg.push({N:cz.length,son,...z});console.log(fk.ad,dil,'parça',k,JSON.stringify(meta.seg[k]));}
 meta.hata=errs.slice(0,3);fs.writeFileSync(`${dir}/meta.json`,JSON.stringify(meta));await b.close();}

// ── 2) Ses (3D'siz): aynı çizelge; atlanan adımlarda ses kısılır, üst üste binen sesler sönene kadar beklenir, o aralık kesilir ──
async function ses(fk){
 fs.mkdirSync(path.join(WORK,'ses'),{recursive:true});
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:360,height:640},isMobile:true,hasTouch:true});const p=await ctx.newPage();
 await p.addInitScript(()=>{const O=window.OfflineAudioContext;
  class VAC extends O{constructor(){super(2,48000*120,48000);this.__s=O.prototype.suspend.bind(this);this.__r=O.prototype.resume.bind(this);window.__vac=this;}
   resume(){return Promise.resolve();}suspend(){return Promise.resolve();}close(){return Promise.resolve();}get state(){return 'running';}}
  window.AudioContext=VAC;window.webkitAudioContext=VAC;});
 await p.route('**/three.min.js',r=>r.abort());await p.route('**/fonts.googleapis.com/**',r=>r.abort());
 await p.goto(OYUN);await p.waitForTimeout(2000);
 const hazir=await p.evaluate(async([lv,MEK,fps,SAAT])=>{eval(MEK);__game.setTS(0);__game.freeze(true);__game.start(lv);initAudio();
  const want=1+Object.keys(SAMP_SRC).length;for(let k=0;k<400&&Object.keys(SBUF).length<want;k++)await new Promise(r=>setTimeout(r,50));
  attachPour();(0,eval)(SAAT); // örnekler yüklendikten sonra: yıldız ve kart sesleri oyun adımına göre çalar
  window.__ses={a:0,on:false,done:null,
   async ileri(){const pr=__vac.__s((this.a+1)/fps);if(!this.on){this.on=true;this.done=__vac.startRendering();}else __vac.__r();await pr;this.a++;},
   async parca(lv,sd,atla,cz,olu){const t=AC.currentTime;
    if(atla){master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(0,t);}
    __game.start(lv);seed=sd;__game.autoplay('kusursuz');__game.begin();for(let i=0;i<atla;i++){step();__n++;__tik();}
    if(atla){for(let i=0;i<olu;i++)await this.ileri();const u=AC.currentTime;master.gain.setValueAtTime(0,u);master.gain.linearRampToValueAtTime(.75,u+.03);}
    const a0=this.a;let son=-1;
    for(let i=0;i<cz.length;i++){__game.run(cz[i]);__n+=cz[i];__tik();if(son<0&&__game.state().state==='result')son=i;await this.ileri();}
    const q=__game.state();return {a0,N:cz.length,son,pct:q.pct,stars:q.stars,state:q.state};},
   async bitir(){const n=Math.floor(this.a/fps*48000);__vac.__r();const buf=await this.done;
    const u=new Uint8Array(n*4),v=new DataView(u.buffer),ch=[0,1].map(c=>buf.getChannelData(c));
    for(let i=0;i<n;i++)for(const c of [0,1])v.setInt16(i*4+c*2,Math.max(-1,Math.min(1,ch[c][i]))*32767,true);
    let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}};
  return {sbuf:Object.keys(SBUF).length,want,kum:pourG&&pourG[0]&&pourG[0].nm};},[fk.seg[0].lv,MEK,FPS,SAAT]);
 if(hazir.sbuf<hazir.want||hazir.kum!=='gercek')throw new Error('ses hazır değil: '+JSON.stringify(hazir));
 const seg=[];for(const s of fk.seg)seg.push(await p.evaluate(([lv,sd,atla,cz,olu])=>__ses.parca(lv,sd,atla,cz,olu),[s.lv,s.sd,s.atla,cizelge(s),OLU]));
 const pcm=Buffer.from(await p.evaluate(()=>__ses.bitir()),'base64');await b.close();
 // Parçaları birleştir: kesmede 15 ms kenar yumuşatma, çapraz geçişte aynı süre üst üste bindirme
 const SR=48000,al=(a0,N)=>{const o=new Float32Array(N*SR/FPS*2);const st=a0*SR/FPS;for(let i=0;i<o.length;i++)o[i]=pcm.readInt16LE((st*2+i)*2)/32768;return o;};
 let out=new Float32Array(0);
 seg.forEach((z,k)=>{const x=al(z.a0,z.N),n=x.length/2,g=Math.round((fk.seg[k].gecis||0)*SR),e=Math.round(.015*SR);
  if(k&&!g)for(let i=0;i<e;i++)for(const c of [0,1])x[i*2+c]*=i/e;
  if(k<seg.length-1&&!(fk.seg[k+1].gecis))for(let i=0;i<e;i++)for(const c of [0,1])x[(n-1-i)*2+c]*=i/e;
  if(k&&g){const m=out.length/2,y=new Float32Array((m+n-g)*2);y.set(out);
   for(let i=0;i<n;i++)for(const c of [0,1]){const j=m-g+i;if(i<g)y[j*2+c]=y[j*2+c]*(1-i/g)+x[i*2+c]*(i/g);else y[j*2+c]=x[i*2+c];}out=y;}
  else{const y=new Float32Array(out.length+x.length);y.set(out);y.set(x,out.length);out=y;}});
 const d=Buffer.alloc(out.length*2);for(let i=0;i<out.length;i++)d.writeInt16LE(Math.round(Math.max(-1,Math.min(1,out[i]))*32767),i*2);
 const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+d.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(SR,24);h.writeUInt32LE(SR*4,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(d.length,40);
 fs.writeFileSync(path.join(WORK,'ses',fk.ad+'.wav'),Buffer.concat([h,d]));
 fs.writeFileSync(path.join(WORK,'ses',fk.ad+'.json'),JSON.stringify({seg,sure:out.length/2/SR}));
 console.log(fk.ad,'ses',(out.length/2/SR).toFixed(2)+' sn',JSON.stringify(seg.map(z=>[z.son,z.pct,z.state])));}

// ── 3) Yazılar, çerçeveler ve kapanış kartı (saydam PNG) ──
// Düzen: W x H tuval, oyun görüntüsünün yeri (x,y,w,h), kanca ve ara yazının yeri.
const DUZEN={
 '9x16':{W:1080,H:1920,v:[0,0,1080,1920],ad:'1080x1920'},
 '4x5':{W:1080,H:1350,v:[160,0,760,1350],ad:'1080x1350'},
 '16x9':{W:1920,H:1080,v:[1160,0,608,1080],ad:'1920x1080'}};
const ARKA='background:radial-gradient(90% 60% at 50% 42%,rgba(255,255,255,.65),rgba(255,255,255,0) 70%),linear-gradient(160deg,#fbe9d2 0%,#f1cfa4 55%,#e3ad7c 100%)';
function yaziHtml(dz,font,metin,tur){ // tur: kanca | ara | etiket
 const yan=dz.ad==='1920x1080',b=tur==='kanca'?(yan?104:78):tur==='ara'?(yan?64:54):46;
 // 9:16'da kanca ve yazılar Reels güvenli bandında (üst %14'ün altında, alt %35'in üstünde): renk şeridinin hemen altı
 const yer=yan?`left:90px;top:0;width:${dz.v[0]-180}px;height:${dz.H}px;display:flex;align-items:center;justify-content:flex-start`
  :`left:0;top:${dz.ad==='1080x1920'?(tur==='kanca'?452:468):(tur==='kanca'?300:312)}px;width:${dz.W}px;display:flex;justify-content:center`;
 return `<!doctype html><meta charset="utf-8"><style>${font}html,body{margin:0;width:${dz.W}px;height:${dz.H}px;overflow:hidden;background:transparent}
  .k{position:absolute;${yer}}
  .p{font-family:'Nunito',sans-serif;font-weight:900;font-size:${b}px;line-height:1.12;letter-spacing:-.5px;color:#5a3d26;text-align:${yan?'left':'center'};text-wrap:balance;
   ${yan?'max-width:100%':`max-width:${dz.W-150}px;padding:${Math.round(b*.3)}px ${Math.round(b*.62)}px ${Math.round(b*.36)}px;border-radius:${Math.round(b*.62)}px;background:rgba(255,249,240,.95);box-shadow:0 6px 0 rgba(201,150,100,.45),0 18px 40px rgba(90,50,10,.28)`}}
  .p b{color:#e07a3a;font-weight:900}</style><div class="k"><div class="p">${metin}</div></div>`;}
function cerceveHtml(dz){ // 4:5 ve 16:9: marka zemini, oyun görüntüsünün yeri saydam pencere
 const [x,y,w,h]=dz.v;return `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;width:${dz.W}px;height:${dz.H}px;overflow:hidden;background:transparent}
  .z{position:absolute;inset:0;${ARKA};-webkit-mask:linear-gradient(#000,#000) 0 0/100% 100% no-repeat,linear-gradient(#000,#000) ${x}px ${y}px/${w}px ${h}px no-repeat;-webkit-mask-composite:xor;mask-composite:exclude}
  .g{position:absolute;left:${x-40}px;top:0;width:40px;height:${dz.H}px;background:linear-gradient(90deg,rgba(90,50,10,0),rgba(90,50,10,.16))}
  .g2{position:absolute;left:${x+w}px;top:0;width:40px;height:${dz.H}px;background:linear-gradient(270deg,rgba(90,50,10,0),rgba(90,50,10,.16))}</style><div class="z"></div><div class="g"></div><div class="g2"></div>`;}
function markaHtml(dz,font,dil){ // 16:9'da kancadan sonra solda duran ad ve slogan
 return `<!doctype html><meta charset="utf-8"><style>${font}html,body{margin:0;width:${dz.W}px;height:${dz.H}px;overflow:hidden;background:transparent}
  .k{position:absolute;left:90px;top:0;width:${dz.v[0]-180}px;height:${dz.H}px;display:flex;flex-direction:column;justify-content:center;font-family:'Nunito',sans-serif}
  h1{margin:0;font-weight:900;font-size:120px;line-height:1;letter-spacing:-2px;color:#e8843c;text-shadow:0 3px 0 rgba(255,255,255,.55)}
  h2{margin:22px 0 0;font-weight:800;font-size:60px;line-height:1.15;color:#5a3d26}</style><div class="k"><h1>Sandful</h1><h2>${KART_METIN[dil][0]}</h2></div>`;}
function kartHtml(dz,font,dil){const tam=dz.ad==='1080x1920',[a,c]=KART_METIN[dil],s=dz.H/640*(dz.ad==='1920x1080'?1.6:dz.ad==='1080x1350'?1.2:.88); // ölçek: 360x640 tasarımına göre
 // 9:16'da kartın tamamı Reels güvenli bandında kalır: üstten 285 px (%15) ile 1235 px (%64) arası; düğme alt %35'e girmez
 return `<!doctype html><meta charset="utf-8"><style>${font}html,body{margin:0;width:${dz.W}px;height:${dz.H}px;overflow:hidden}
  body{font-family:'Nunito',sans-serif;${ARKA};display:flex;flex-direction:column;align-items:center;justify-content:${tam?'flex-start':'center'};text-align:center}
  .w{transform:scale(${s/3});${tam?'transform-origin:top center;margin-top:285px;':''}display:flex;flex-direction:column;align-items:center}
  .ic{width:312px;height:312px;border-radius:72px;box-shadow:0 36px 84px rgba(90,50,10,.28)}
  h1{margin:54px 0 0;font-weight:900;font-size:186px;line-height:1;letter-spacing:-3px;color:#e8843c;text-shadow:0 6px 0 rgba(255,255,255,.55)}
  h2{margin:42px 0 0;font-weight:800;font-size:75px;line-height:1.2;color:#5a3d26;white-space:nowrap}
  .b{margin-top:78px;padding:33px 78px;border-radius:999px;background:linear-gradient(#f2a24f,#e07a3a);color:#fff;font-weight:900;font-size:57px;box-shadow:0 12px 0 #c9652a,0 30px 54px rgba(120,60,10,.25)}
  .s{margin-top:42px;font-weight:700;font-size:39px;color:#8a6a4e}
 </style><div class="w"><img class="ic" src="data:image/png;base64,${b64(path.join(APP,'resources','icon.png'))}"><h1>Sandful</h1><h2>${a}</h2><div class="b">${c}</div><div class="s">App Store · Google Play</div></div>`;}
async function png(b,dz,html,dosya,saydam=true){const k=await (await b.newContext({viewport:{width:dz.W,height:dz.H},deviceScaleFactor:1})).newPage();
 await k.setContent(html);await k.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
 await k.screenshot({path:dosya,omitBackground:saydam});await k.context().close();}

// ── 4) Kurgu ──
// Oranlar: 9:16 iki kanca, 4:5 ve 16:9 yalnız A kancası (16:9 yalnız İngilizce: YouTube yatay).
async function kur(fk,dil,b){
 const kd=path.join(WORK,'kare',fk.ad+'-'+dil),meta=JSON.parse(fs.readFileSync(kd+'/meta.json')),sj=JSON.parse(fs.readFileSync(path.join(WORK,'ses',fk.ad+'.json')));
 meta.seg.forEach((m,k)=>{const z=sj.seg[k];if(m.N!==z.N||m.son!==z.son||m.pct!==z.pct)throw new Error(`${fk.ad} ${dil} parça ${k}: ses koşusu görüntüyle tutmuyor ${JSON.stringify([m,z])}`);});
 const T=path.join(WORK,'kur',fk.ad+'-'+dil);fs.rmSync(T,{recursive:true,force:true});fs.mkdirSync(T,{recursive:true});fs.mkdirSync(OUT,{recursive:true});
 // a) oyun görüntüsü: parçalar tek akışta (çapraz geçiş ya da kesme)
 const oyun=T+'/oyun.mp4',gir=[],fl=[];let t=0,son='';
 meta.seg.forEach((m,k)=>{gir.push('-framerate',FPS,'-i',`${kd}/s${k}/%04d.jpg`);fl.push(`[${k}:v]setpts=PTS-STARTPTS,format=yuv420p[p${k}]`);
  if(!k){t=m.N/FPS;son='p0';return;}const g=fk.seg[k].gecis||0;
  if(g){fl.push(`[${son}][p${k}]xfade=transition=fade:duration=${g}:offset=${(t-g).toFixed(4)}[x${k}]`);t+=m.N/FPS-g;}
  else{fl.push(`[${son}][p${k}]concat=n=2:v=1:a=0[x${k}]`);t+=m.N/FPS;}son='x'+k;});
 ff([...gir,'-filter_complex',fl.join(';'),'-map',`[${son}]`,'-r',FPS,'-c:v','libx264','-preset','medium','-crf','10','-pix_fmt','yuv420p',oyun]);
 const sure=t,font=fontCss();if(Math.abs(sure-sj.sure)>.05)throw new Error('süre tutmuyor '+sure+' / '+sj.sure);
 // parça başlangıç anları (etiketler için)
 const bas=[];{let u=0;meta.seg.forEach((m,k)=>{const g=k?(fk.seg[k].gecis||0):0;bas.push(u-g);u+=m.N/FPS-g;});}
 const isler=[['9x16',0],['9x16',1],['4x5',0]];if(dil==='en')isler.push(['16x9',0]);
 for(const [oran,kn] of isler){const dz=DUZEN[oran],[x,y,w,h]=dz.v,tam=oran==='9x16',yan=oran==='16x9';
  const ek=[],yz=[]; // ek girişler ve yazılar [dosya, başlangıç, bitiş]
  const yaz=async(metin,tur,a,z)=>{const f=`${T}/y-${oran}-${yz.length}.png`;await png(b,dz,yaziHtml(dz,font,metin,tur),f);yz.push([f,a,z]);};
  await yaz(fk.kanca[dil][kn],'kanca',0,KANCA);
  if(yan){await png(b,dz,markaHtml(dz,font,dil),`${T}/marka.png`);yz.push([`${T}/marka.png`,KANCA+.25,sure]);}
  else{for(const [a,z,m] of fk.ara[dil])await yaz(m,'ara',a,z);
   for(let k=1;k<fk.seg.length;k++)if(fk.seg[k].etiket)await yaz(fk.seg[k].etiket[dil],'etiket',Math.max(bas[k]+.15,KANCA+.2),bas[k]+2.2);}
  await png(b,dz,kartHtml(dz,font,dil),`${T}/kart-${oran}.png`,false);
  const g=['-i',oyun];let n=1,f=[],v;
  if(tam){f.push('[0:v]setpts=PTS-STARTPTS[g0]');v='g0';}
  else{await png(b,dz,cerceveHtml(dz),`${T}/cerceve-${oran}.png`);g.push('-loop',1,'-framerate',FPS,'-t',sure,'-i',`${T}/cerceve-${oran}.png`);
   f.push(`color=c=0xf1cfa4:s=${dz.W}x${dz.H}:r=${FPS}:d=${sure.toFixed(4)}[zm]`,`[0:v]scale=${w}:${h}:flags=lanczos[sv]`,`[zm][sv]overlay=${x}:${y}[zv]`,`[zv][${n}:v]overlay=0:0:shortest=1[g0]`);v='g0';n++;}
  yz.forEach(([dosya,a,z],i)=>{g.push('-loop',1,'-framerate',FPS,'-t',(z+.05).toFixed(3),'-i',dosya);const gi=a<.01?0:.25,ci=z>=sure-.01?0:.3;
   f.push(`[${n}:v]format=rgba${gi?`,fade=t=in:st=${a}:d=${gi}:alpha=1`:''}${ci?`,fade=t=out:st=${(z-ci).toFixed(3)}:d=${ci}:alpha=1`:''}[o${i}]`,
    `[${v}][o${i}]overlay=0:0:enable='between(t,${a},${z})':eof_action=pass[g${i+1}]`);v='g'+(i+1);n++;});
  g.push('-loop',1,'-framerate',FPS,'-t',KART,'-i',`${T}/kart-${oran}.png`,'-i',path.join(WORK,'ses',fk.ad+'.wav'));
  f.push(`[${v}]format=yuv420p,fps=${FPS},settb=1/${FPS}[gs]`,`[${n}:v]format=yuv420p,fps=${FPS},settb=1/${FPS},setpts=PTS-STARTPTS[kt]`,`[gs][kt]xfade=transition=fade:duration=${GECIS}:offset=${(sure-GECIS).toFixed(4)},format=yuv420p[vv]`);
  const top=sure+KART-GECIS,cik=path.join(OUT,`sandful-${dil}-${fk.ad}-${'ab'[kn]}-${dz.ad}.mp4`);
  ff([...g,'-filter_complex',f.join(';'),'-map','[vv]','-map',`${n+1}:a`,'-r',FPS,'-c:v','libx264','-preset','slow','-crf',process.env.CRF||'21','-maxrate','3600k','-bufsize','7200k','-profile:v','high','-pix_fmt','yuv420p',
   '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af',`volume=${SES_DB}dB,alimiter=limit=0.89,apad,afade=t=out:st=${(top-.7).toFixed(2)}:d=0.7`,'-c:a','aac','-b:a','128k','-ar','48000','-t',top.toFixed(3),'-movflags','+faststart',cik]);
  console.log('yazıldı',path.basename(cik),top.toFixed(2)+' sn',(fs.statSync(cik).size/1e6).toFixed(1)+' MB');}}

// ── 5) Statik görseller: 6 fikir x 3 oran (1,91:1, 1:1, 4:5) x 2 dil; kaynak yukarıda çekilen oyun kareleri ──
// kare: [fikir, parça, kare (-1 = son)], kes: kaynak karede (1080x1920) alınacak kutunun üst kenarı (kutu 1080x1240), gece: koyu zemin.
const GORSEL=[
 {ad:'dokus',kare:[['akis',0,150]],kes:342,en:'Pour sand. Make art.',tr:'Kumu dök, manzara olsun.'},
 {ad:'sakin',kare:[['akis',1,-1]],kes:520,en:'No timer. No rush.',tr:'Süre yok. Acele yok.'},
 {ad:'dunyalar',kare:[['dunyalar',0,-1],['dunyalar',1,-1],['dunyalar',2,-1],['dunyalar',3,-1]],kes:520,en:'130 scenes. 8 worlds.',tr:'130 sahne. 8 dünya.'},
 {ad:'sehir',kare:[['manzara',0,-1]],kes:520,gece:1,en:'Light up the city.',tr:'Şehri ışıklandır.'},
 {ad:'yildiz',kare:[['yildiz',0,-1]],kes:680,en:'Can you get 3 stars?',tr:'3 yıldızı alabilir misin?'},
 {ad:'dag',kare:[['dunyalar',1,-1]],kes:520,en:'A mountain, grain by grain.',tr:'Tane tane bir dağ.'}];
const GORSEL_OLCU=[[1200,628],[1200,1200],[1200,1500]];
function gorselHtml(W,H,g,dil,font,kareler){const yan=W>H*1.5,kare=W===H;
 const ih=yan?H-96:kare?770:1020,iw=Math.round(ih*1080/1240),b=yan?76:kare?84:92; // görsel kutusu ve başlık boyu
 const hucre=(src,w,h)=>`<div style="width:${w}px;height:${h}px;overflow:hidden;position:relative"><img src="${src}" style="position:absolute;left:0;top:${-g.kes*w/1080}px;width:${w}px"></div>`;
 const ic=kareler.length>1?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:${iw}px;height:${ih}px">${kareler.map(k=>hucre(k,(iw-6)/2,(ih-6)/2)).join('')}</div>`:hucre(kareler[0],iw,ih);
 const marka=`<div class="m"><img src="data:image/png;base64,${b64(path.join(APP,'resources','icon.png'))}"><span>Sandful</span></div>`;
 return `<!doctype html><meta charset="utf-8"><style>${font}html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}
  body{font-family:'Nunito',sans-serif;${g.gece?'background:radial-gradient(90% 60% at 50% 40%,rgba(120,110,200,.35),rgba(120,110,200,0) 70%),linear-gradient(160deg,#2a2a5c 0%,#1d1f4a 55%,#15173a 100%)':ARKA};
   display:flex;${yan?'flex-direction:row;align-items:center;justify-content:space-between;padding:0 64px 0 72px':'flex-direction:column;align-items:center;justify-content:space-between;padding:'+(kare?'56px 0 50px':'70px 0 64px')};box-sizing:border-box}
  .t{display:flex;flex-direction:column;${yan?'align-items:flex-start;justify-content:center;gap:44px;max-width:'+(W-iw-200)+'px':'align-items:center'}}
  h1{margin:0;font-weight:900;font-size:${b}px;line-height:1.08;letter-spacing:-1px;color:${g.gece?'#fff':'#5a3d26'};text-align:${yan?'left':'center'};text-wrap:balance;${yan?'':'max-width:'+(W-140)+'px'}}
  .r{border-radius:${Math.round(ih*.05)}px;overflow:hidden;box-shadow:0 ${Math.round(ih*.03)}px ${Math.round(ih*.07)}px rgba(${g.gece?'0,0,20,.5':'90,50,10,.3'});flex:none}
  .m{display:flex;align-items:center;gap:${yan?16:18}px}.m img{width:${yan?64:72}px;height:${yan?64:72}px;border-radius:${yan?15:17}px;box-shadow:0 6px 14px rgba(90,50,10,.25)}
  .m span{font-weight:900;font-size:${yan?50:56}px;letter-spacing:-1px;color:#e8843c}</style>
  ${yan?`<div class="t"><h1>${g[dil]}</h1>${marka}</div><div class="r">${ic}</div>`:`<div class="t"><h1>${g[dil]}</h1></div><div class="r">${ic}</div>${marka}`}`;}
async function gorsel(dil){const cik=path.join(APP,'magaza','reklam','gorsel');fs.mkdirSync(cik,{recursive:true});const font=fontCss(),b=await chromium.launch();
 for(const g of GORSEL){const kareler=g.kare.map(([f,k,i])=>{const d=path.join(WORK,'kare',f+'-'+dil),m=JSON.parse(fs.readFileSync(d+'/meta.json'));
   return 'data:image/jpeg;base64,'+b64(`${d}/s${k}/${String(i<0?m.seg[k].N-1:i).padStart(4,'0')}.jpg`);});
  for(const [W,H] of GORSEL_OLCU){const pg=await (await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1})).newPage();
   await pg.setContent(gorselHtml(W,H,g,dil,font,kareler));await pg.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
   const f=path.join(cik,`sandful-${dil}-${g.ad}-${W}x${H}.jpg`);await pg.screenshot({path:f,type:'jpeg',quality:90});await pg.context().close();
   console.log('yazıldı',path.basename(f),(fs.statSync(f).size/1e3).toFixed(0)+' KB');}}
 await b.close();}

(async()=>{const [is,a1,a2]=process.argv.slice(2);
 if(is==='kare')await kare(FIKIR[a1],a2||'en');
 else if(is==='ses')await ses(FIKIR[a1]);
 else if(is==='kur'){const b=await chromium.launch();for(const fk of Object.values(FIKIR))for(const dil of ['en','tr'])if((!a1||a1===fk.ad)&&(!a2||a2===dil))await kur(fk,dil,b);await b.close();}
 else if(is==='gorsel'){for(const dil of ['en','tr'])if(!a1||a1===dil)await gorsel(dil);}
 else{console.log('kullanım: reklam-set.js kare <fikir> <dil> | ses <fikir> | kur [fikir] [dil] | gorsel [dil]');process.exit(1);}
})().catch(e=>{console.error(e);process.exit(1);});

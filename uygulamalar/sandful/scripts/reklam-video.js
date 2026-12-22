// Reklam videosu: oyunun kendisinden dikey 1080x1920 oyun içi görüntü + oyunun kendi sesi + kapanış kartı (MP4).
// Tohumlu "kusursuz" bot oynar; oyun saati ve CSS animasyonları video saatine bağlanır, kareler tek tek yakalanır
// (SwiftShader saniyede ~1 kare verir; gerçek zamanlı kayıt olmaz). ffmpeg gerekir.
// Ses: aynı koşu 3D'siz ikinci kez oynatılır; oyunun AudioContext'i OfflineAudioContext olur ve her video karesinde durdurulup adım atılır,
// böylece kum kaydı, marimba ve bitiş akoru görüntüyle aynı ana düşer (mantık tohumla birebir tekrarlanır; sonuç karesi tutmazsa durur).
// Kullanım: THREE=<three@0.128.0/build/three.min.js> NUNITO=<@fontsource/nunito/files> NODE_PATH=$(npm root -g) \
//   node uygulamalar/sandful/scripts/reklam-video.js <dil tr|en> [bölüm0=7] [tohum=8] [hız=1.3] [ad=gunbatimi]
// IPUCU=0 alttaki ipucu satırını gizler (360 genişlikte İngilizce ipucu 3 satıra taşıp düğmelerin altına giriyor).
// SES=0 sessiz üretir. YALNIZ_SES=1 kareleri yeniden çekmez: var olan MP4'ün görüntüsünü korur, sesini yeniden üretip değiştirir (birkaç saniye).
// Çıktı: uygulamalar/sandful/magaza/reklam/video/sandful-<dil>-<ad>-1080x1920.mp4 (kare çekimi yaklaşık 9 dakika sürer).
// Yeni bölüm için önce birkaç tohum dene; yüzde ve süre tohuma göre değişir (7. bölümde tohum 8: %96, 3 yıldız, 20,4 sn).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const os=require('os');const {execFileSync}=require('child_process');
const dil=process.argv[2]||'tr',lv=+(process.argv[3]||7),sd=+(process.argv[4]||8),hiz=+(process.argv[5]||1.3),ad=process.argv[6]||'gunbatimi';
const FPS=30,BEKLE=36,KART=3.0,GECIS=0.4,SES=process.env.SES!=='0',YALNIZ_SES=process.env.YALNIZ_SES==='1',SES_DB=10; // SES_DB: oyun içi düzey (-25 LUFS) sosyal medya düzeyine (-15 LUFS) çıkar
const APP=path.join(__dirname,'..'),ROOT=path.join(APP,'..','..');const F=(process.env.NUNITO||'')+'/';
const OYUN='file://'+path.join(ROOT,'prototipler','01-kum-sisesi.html');
const OUT=path.join(APP,'magaza','reklam','video');fs.mkdirSync(OUT,{recursive:true});
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'sandful-video-'));
const b64=f=>fs.readFileSync(f).toString('base64');
const ARALIK={latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122','latin-ext':'U+0100-02AF,U+1E00-1EFF,U+20A0-20AB,U+20AD-20CF'};
const font=YALNIZ_SES?'':[600,700,800,900].map(w=>['latin','latin-ext'].map(s=>`@font-face{font-family:'Nunito';font-weight:${w};font-style:normal;font-display:block;src:url(data:font/woff2;base64,${b64(F+'nunito-'+s+'-'+w+'-normal.woff2')}) format('woff2');unicode-range:${ARALIK[s]};}`).join('')).join('');
const METIN={tr:['Kumu dök,<br>manzara olsun.','Hemen oyna'],en:['Pour sand.<br>Make art.','Free to play']}; // Türkçe kartta "indir" yazmaz (22 Aralık 2026 kuralı); depodaki 17 Aralık videoları eski kartla üretildi
const MEK='SAVE.mek={sus:1,ufle:1,cubuk:1,gecis:1,salla:1,isilti:1,ruzgar:1,uc:1,islak:1,kart:1};'; // "yeni" kartları çıkmasın
const adim=i=>Math.floor((i+1)*2*hiz)-Math.floor(i*2*hiz); // i. video karesinde atılacak oyun adımı (oyun 60 adım/sn)

// 1) Oyun kareleri (3D, SwiftShader)
async function kareler(b){
 const ctx=await b.newContext({viewport:{width:360,height:640},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:dil==='tr'?'tr-TR':'en-US'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync(process.env.THREE),contentType:'application/javascript'}));
 await p.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:font,contentType:'text/css'}));
 await p.goto(OYUN);await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(([lv,sd,ipucu,MEK])=>{eval(MEK);
  if(!ipucu){const st=document.createElement('style');st.textContent='#hint{visibility:hidden!important}';document.head.appendChild(st);}
  __game.setTS(0);__game.freeze(true);__game.start(lv);seed=sd;__game.autoplay('kusursuz');__game.begin();
  // CSS geçişleri ve animasyonları video saatine bağlanır
  window.__vt={m:new WeakMap(),sync(t){for(const a of document.getAnimations()){try{if(!this.m.has(a))this.m.set(a,t-(a.currentTime||0));a.pause();const c=Math.max(0,t-this.m.get(a));
    const e=a.effect&&a.effect.getComputedTiming().endTime;if(isFinite(e)&&c>=e)a.finish();else a.currentTime=c;}catch(e){}}}};},[lv,sd,process.env.IPUCU!=='0',MEK]);
 let i=0,son=-1;
 for(;;i++){const st=await p.evaluate(([n,t])=>{__game.run(n);updateHud();__vt.sync(t);return __game.state().state;},[adim(i),i*1000/FPS]);
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
  await p.screenshot({path:`${TMP}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95});
  if(st==='result'&&son<0)son=i;if(son>=0&&i-son>=BEKLE)break;
  if(i%100===0)console.log('kare',i,st);if(i>1500)break;}
 console.log('oyun',i+1,'kare',JSON.stringify(await p.evaluate(()=>{const s=__game.state();return {pct:s.pct,stars:s.stars};})),errs.slice(0,3));
 await ctx.close();return {N:i+1,son};}

// 2) Ses (3D'siz, hızlı): oyunun sesi kare kare çevrimdışı işlenir
async function ses(b,wav,sure){
 const ctx=await b.newContext({viewport:{width:360,height:640},isMobile:true,hasTouch:true});const p=await ctx.newPage();
 await p.addInitScript(()=>{const O=window.OfflineAudioContext;
  class VAC extends O{constructor(){super(2,48000*90,48000);this.__s=O.prototype.suspend.bind(this);this.__r=O.prototype.resume.bind(this);window.__vac=this;}
   resume(){return Promise.resolve();}suspend(){return Promise.resolve();}close(){return Promise.resolve();}get state(){return 'running';}}
  window.AudioContext=VAC;window.webkitAudioContext=VAC;});
 await p.route('**/three.min.js',r=>r.abort());await p.route('**/fonts.googleapis.com/**',r=>r.abort());
 await p.goto(OYUN);await p.waitForTimeout(2000);
 const hazir=await p.evaluate(async([lv,sd,MEK])=>{eval(MEK);
  __game.setTS(0);__game.freeze(true);__game.start(lv);seed=sd;initAudio();
  const want=1+Object.keys(SAMP_SRC).length;for(let k=0;k<400&&Object.keys(SBUF).length<want;k++)await new Promise(r=>setTimeout(r,50));
  attachPour();
  // Yıldız sesleri oyunda gerçek saatli zamanlayıcıyla çalar; burada susturulur, sonuç karesinde video saatine göre çalınır
  const yildiz=starPop;starPop=()=>{};
  __game.autoplay('kusursuz');__game.begin();
  window.__ses={on:false,done:null,son:false,async kare(n,i,fps){__game.run(n);const s=__game.state();
    if(s.state==='result'&&!this.son){this.son=true;for(let k=0;k<s.stars;k++){const d=.2+k*.24;pluck(L.kok+12+[0,4,7][k],.1,d);bell(L.kok+24+[0,4,7][k],.04,d+.05);}}
    const pr=__vac.__s((i+1)/fps);if(!this.on){this.on=true;this.done=__vac.startRendering();}else __vac.__r();await pr;return s.state;},
   async bitir(sec){const n=Math.floor(sec*48000),ch=[0,1].map(c=>new Float32Array(n));__vac.__r();const buf=await this.done; // bağlam sonuna kadar işlenir, baştaki 'sec' saniye alınır
    for(const c of [0,1])ch[c].set(buf.getChannelData(c).subarray(0,n));
    const u=new Uint8Array(n*4),v=new DataView(u.buffer);for(let i=0;i<n;i++)for(const c of [0,1])v.setInt16(i*4+c*2,Math.max(-1,Math.min(1,ch[c][i]))*32767,true);
    let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}};
  return {sbuf:Object.keys(SBUF).length,want,kum:pourG&&pourG[0]&&pourG[0].nm};},[lv,sd,MEK]);
 if(hazir.sbuf<hazir.want||hazir.kum!=='gercek')throw new Error('ses hazır değil: '+JSON.stringify(hazir));
 let i=0,son=-1;
 for(;;i++){const st=await p.evaluate(([n,i,f])=>__ses.kare(n,i,f),[adim(i),i,FPS]);if(st==='result'&&son<0)son=i;if(son>=0&&i-son>=BEKLE)break;if(i>1500)break;}
 const pcm=Buffer.from(await p.evaluate(s=>__ses.bitir(s),sure),'base64');
 const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(48000,24);h.writeUInt32LE(192000,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
 fs.writeFileSync(wav,Buffer.concat([h,pcm]));await ctx.close();return {N:i+1,son};}

// 3) Kapanış kartı
async function kart(b,png){
 const k=await (await b.newContext({viewport:{width:360,height:640},deviceScaleFactor:3})).newPage();const [a,c]=METIN[dil]||METIN.en;
 await k.setContent(`<!doctype html><meta charset="utf-8"><style>${font}
  html,body{margin:0;width:360px;height:640px;overflow:hidden}
  body{font-family:'Nunito',sans-serif;background:radial-gradient(90% 60% at 50% 42%,rgba(255,255,255,.65),rgba(255,255,255,0) 70%),linear-gradient(160deg,#fbe9d2 0%,#f1cfa4 55%,#e3ad7c 100%);display:flex;flex-direction:column;align-items:center;text-align:center}
  .ic{width:104px;height:104px;border-radius:24px;box-shadow:0 12px 28px rgba(90,50,10,.28);margin-top:150px}
  h1{margin:18px 0 0;font-weight:900;font-size:62px;line-height:1;letter-spacing:-1px;color:#e8843c;text-shadow:0 2px 0 rgba(255,255,255,.55)}
  h2{margin:14px 0 0;font-weight:800;font-size:25px;line-height:1.2;color:#5a3d26}
  .b{margin-top:26px;padding:11px 26px;border-radius:999px;background:linear-gradient(#f2a24f,#e07a3a);color:#fff;font-weight:900;font-size:19px;box-shadow:0 4px 0 #c9652a,0 10px 18px rgba(120,60,10,.25)}
  .s{margin-top:14px;font-weight:700;font-size:13px;color:#8a6a4e}
 </style><img class="ic" src="data:image/png;base64,${b64(path.join(APP,'resources','icon.png'))}"><h1>Sandful</h1><h2>${a}</h2><div class="b">${c}</div><div class="s">App Store · Google Play</div>`);
 await k.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
 await k.screenshot({path:png});}

const ff=a=>execFileSync('ffmpeg',['-loglevel','error','-y',...a].map(String),{stdio:'inherit'});
const sureOku=f=>+execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]).toString().trim();
(async()=>{
 const mp4=path.join(OUT,`sandful-${dil}-${ad}-1080x1920.mp4`),goruntu=TMP+'/goruntu.mp4',wav=TMP+'/ses.wav';
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 let v=null;
 if(YALNIZ_SES)ff(['-i',mp4,'-an','-c:v','copy',goruntu]); // görüntü yeniden kodlanmaz
 else{v=await kareler(b);await kart(b,TMP+'/kart.png');
  ff(['-framerate',FPS,'-i',TMP+'/%04d.jpg','-loop','1','-framerate',FPS,'-t',KART,'-i',TMP+'/kart.png',
   '-filter_complex',`[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]scale=1080:1920,format=yuv420p,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=${GECIS}:offset=${(v.N/FPS-GECIS).toFixed(3)},format=yuv420p[v]`,
   '-map','[v]','-c:v','libx264','-preset','slow','-crf','17','-profile:v','high','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',goruntu]);}
 const sure=sureOku(goruntu);
 if(SES){const s=await ses(b,wav,sure);if(v&&s.son!==v.son)throw new Error(`ses koşusu görüntüyle tutmuyor (sonuç karesi ${s.son} / ${v.son})`);
  console.log('ses: sonuç karesi',s.son,'('+(s.son/FPS).toFixed(2)+' sn)');
  ff(['-i',goruntu,'-i',wav,'-map','0:v','-map','1:a','-c:v','copy','-af',`volume=${SES_DB}dB,alimiter=limit=0.89,afade=t=out:st=${(sure-.7).toFixed(2)}:d=0.7`,'-c:a','aac','-b:a','160k','-ar','48000','-shortest','-movflags','+faststart',TMP+'/son.mp4']);}
 else ff(['-i',goruntu,'-f','lavfi','-t',sure,'-i','anullsrc=r=48000:cl=stereo','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','96k','-shortest','-movflags','+faststart',TMP+'/son.mp4']); // sessiz iz: bazı oynatıcılar izsiz dosyayı sevmez
 await b.close();fs.copyFileSync(TMP+'/son.mp4',mp4);fs.rmSync(TMP,{recursive:true,force:true});
 console.log('yazıldı',mp4,sure.toFixed(1)+' sn',SES?'sesli':'sessiz');
})().catch(e=>{console.error(e);process.exit(1);});

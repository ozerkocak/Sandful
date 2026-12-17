// Reklam videosu: oyunun kendisinden dikey 1080x1920 oyun içi görüntü + kapanış kartı (sessiz MP4).
// Tohumlu "kusursuz" bot oynar; oyun saati ve CSS animasyonları video saatine bağlanır, kareler tek tek yakalanır
// (SwiftShader saniyede ~1 kare verir; gerçek zamanlı kayıt olmaz). ffmpeg gerekir.
// Kullanım: THREE=<three@0.128.0/build/three.min.js> NUNITO=<@fontsource/nunito/files> NODE_PATH=$(npm root -g) \
//   node uygulamalar/sandful/scripts/reklam-video.js <dil tr|en> [bölüm0=7] [tohum=8] [hız=1.3] [ad=gunbatimi]
// IPUCU=0 alttaki ipucu satırını gizler (360 genişlikte İngilizce ipucu 3 satıra taşıp düğmelerin altına giriyor).
// Çıktı: uygulamalar/sandful/magaza/reklam/video/sandful-<dil>-<ad>-1080x1920.mp4 (yaklaşık 9 dakika sürer).
// Yeni bölüm için önce birkaç tohum dene; yüzde ve süre tohuma göre değişir (7. bölümde tohum 8: %96, 3 yıldız, 20,4 sn).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const os=require('os');const {execFileSync}=require('child_process');
const dil=process.argv[2]||'tr',lv=+(process.argv[3]||7),sd=+(process.argv[4]||8),hiz=+(process.argv[5]||1.3),ad=process.argv[6]||'gunbatimi';
const FPS=30,BEKLE=36,KART=3.0,GECIS=0.4;
const APP=path.join(__dirname,'..'),ROOT=path.join(APP,'..','..');const F=(process.env.NUNITO||'')+'/';
const OUT=path.join(APP,'magaza','reklam','video');fs.mkdirSync(OUT,{recursive:true});
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'sandful-video-'));
const b64=f=>fs.readFileSync(f).toString('base64');
const ARALIK={latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122','latin-ext':'U+0100-02AF,U+1E00-1EFF,U+20A0-20AB,U+20AD-20CF'};
const font=[600,700,800,900].map(w=>['latin','latin-ext'].map(s=>`@font-face{font-family:'Nunito';font-weight:${w};font-style:normal;font-display:block;src:url(data:font/woff2;base64,${b64(F+'nunito-'+s+'-'+w+'-normal.woff2')}) format('woff2');unicode-range:${ARALIK[s]};}`).join('')).join('');
const METIN={tr:['Kumu dök,<br>manzara olsun.','Ücretsiz indir'],en:['Pour sand.<br>Make art.','Free to play']};

(async()=>{
 // 1) Oyun kareleri
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
 const ctx=await b.newContext({viewport:{width:360,height:640},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:dil==='tr'?'tr-TR':'en-US'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.route('**/three.min.js',r=>r.fulfill({body:fs.readFileSync(process.env.THREE),contentType:'application/javascript'}));
 await p.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:font,contentType:'text/css'}));
 await p.goto('file://'+path.join(ROOT,'prototipler','01-kum-sisesi.html'));await p.waitForTimeout(2500);
 await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(([lv,sd,ipucu])=>{
  SAVE.mek={sus:1,ufle:1,cubuk:1,gecis:1,salla:1,isilti:1,ruzgar:1,uc:1,islak:1,kart:1}; // "yeni" kartları çıkmasın
  if(!ipucu){const st=document.createElement('style');st.textContent='#hint{visibility:hidden!important}';document.head.appendChild(st);}
  __game.setTS(0);__game.freeze(true);__game.start(lv);seed=sd;__game.autoplay('kusursuz');__game.begin();
  // CSS geçişleri ve animasyonları video saatine bağlanır
  window.__vt={m:new WeakMap(),sync(t){for(const a of document.getAnimations()){try{if(!this.m.has(a))this.m.set(a,t-(a.currentTime||0));a.pause();const c=Math.max(0,t-this.m.get(a));
    const e=a.effect&&a.effect.getComputedTiming().endTime;if(isFinite(e)&&c>=e)a.finish();else a.currentTime=c;}catch(e){}}}};},[lv,sd,process.env.IPUCU!=='0']);
 const r=2*hiz;let i=0,son=-1;
 for(;;i++){const n=Math.floor((i+1)*r)-Math.floor(i*r);
  const st=await p.evaluate(([n,t])=>{__game.run(n);updateHud();__vt.sync(t);return __game.state().state;},[n,i*1000/FPS]);
  await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())));
  await p.screenshot({path:`${TMP}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:95});
  if(st==='result'&&son<0)son=i;if(son>=0&&i-son>=BEKLE)break;
  if(i%100===0)console.log('kare',i,st);if(i>1500)break;}
 const N=i+1;console.log('oyun',N,'kare',JSON.stringify(await p.evaluate(()=>{const s=__game.state();return {pct:s.pct,stars:s.stars};})),errs.slice(0,3));
 // 2) Kapanış kartı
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
 await k.screenshot({path:TMP+'/kart.png'});await b.close();
 // 3) Birleştirme: H.264, 30 kare/sn, sessiz ses izi (bazı oynatıcılar izsiz dosyayı sevmez)
 const mp4=path.join(OUT,`sandful-${dil}-${ad}-1080x1920.mp4`);
 execFileSync('ffmpeg',['-loglevel','error','-y','-framerate',FPS,'-i',TMP+'/%04d.jpg','-loop','1','-framerate',FPS,'-t',KART,'-i',TMP+'/kart.png','-f','lavfi','-t','60','-i','anullsrc=r=44100:cl=stereo',
  '-filter_complex',`[0:v]setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]scale=1080:1920,format=yuv420p,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=${GECIS}:offset=${(N/FPS-GECIS).toFixed(3)},format=yuv420p[v]`,
  '-map','[v]','-map','2:a','-c:v','libx264','-preset','slow','-crf','17','-profile:v','high','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','-c:a','aac','-b:a','96k','-shortest',mp4].map(String),{stdio:'inherit'});
 fs.rmSync(TMP,{recursive:true,force:true});
 console.log('yazıldı',mp4,((N/FPS)+KART-GECIS).toFixed(1)+' sn');
})();

// Sosyal medya görselleri: Facebook sayfa kapağı (1640x720; telefonda ortadaki 1280x720, masaüstünde 1640x624 görünür) ve profil görseli (720x720).
// Mağaza ekran görüntülerindeki (magaza/ekran-goruntuleri/en) telefon ekranlarını kullanır.
// Kullanım: NUNITO=<@fontsource/nunito/files> NODE_PATH=$(npm root -g) node uygulamalar/sandful/scripts/sosyal-gorsel.js
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const F=(process.env.NUNITO||'')+'/';const APP=path.join(__dirname,'..');
const SS=path.join(APP,'magaza','ekran-goruntuleri','en');const OUT=path.join(APP,'magaza','sosyal');fs.mkdirSync(OUT,{recursive:true});
const TMP=path.join(require('os').tmpdir(),'sandful-sosyal.html');
const font=[800,900].map(w=>['latin','latin-ext'].map(s=>`@font-face{font-family:'Nunito';font-weight:${w};src:url(file://${F}nunito-${s}-${w}-normal.woff2) format('woff2');}`).join('')).join('');
// 1206x2622 mağaza karesinde telefonun ekranı: x 157-1049, y 577-2507.
const ph=(n,x,y,r,w)=>{const s=w/892;return `<div class="ph" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><div class="sc" style="width:${w}px;height:${(1930*s).toFixed(1)}px"><img src="file://${SS}/${n}.jpg" style="width:${(1206*s).toFixed(1)}px;margin:${(-577*s).toFixed(1)}px 0 0 ${(-157*s).toFixed(1)}px"></div></div>`;};
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
 const p=await (await b.newContext({viewport:{width:1640,height:720},deviceScaleFactor:1})).newPage();
 fs.writeFileSync(TMP,`<!doctype html><meta charset="utf-8"><style>${font}
  html,body{margin:0;width:1640px;height:720px;overflow:hidden}
  body{position:relative;font-family:'Nunito',sans-serif;background:radial-gradient(60% 120% at 66% 55%,rgba(255,255,255,.6),rgba(255,255,255,0) 62%),linear-gradient(135deg,#fbe9d2 0%,#f1cfa4 55%,#e3ad7c 100%)}
  .t{position:absolute;left:236px;top:196px;width:560px}
  .ic{width:112px;height:112px;border-radius:26px;box-shadow:0 12px 28px rgba(90,50,10,.28);display:block}
  h1{margin:26px 0 0;font-weight:900;font-size:112px;line-height:1;letter-spacing:-2px;color:#e8843c;text-shadow:0 2px 0 rgba(255,255,255,.55)}
  h2{margin:14px 0 0;font-weight:800;font-size:42px;line-height:1.15;color:#5a3d26}
  .ph{position:absolute;padding:9px;border-radius:52px;background:#1c1510;box-shadow:0 32px 60px rgba(60,30,5,.36),0 8px 18px rgba(60,30,5,.22),inset 0 0 0 2px rgba(255,255,255,.12)}
  .sc{overflow:hidden;border-radius:43px}.sc img{display:block;max-width:none}
 </style>
 <div class="t"><img class="ic" src="file://${APP}/resources/icon.png"><h1>Sandful</h1><h2>Relaxing Sand Art</h2></div>
 ${ph('02',800,150,-7,270)}${ph('08',1160,116,7,270)}${ph('01',966,70,0,292)}`);
 await p.goto('file://'+TMP);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
 await p.screenshot({path:OUT+'/facebook-kapak-1640x720.png',type:'png'});
 await p.setViewportSize({width:720,height:720});
 await p.setContent(`<style>html,body{margin:0}img{display:block;width:720px;height:720px}</style><img src="file://${APP}/resources/icon.png">`);await p.evaluate(()=>document.images[0].decode());
 await p.screenshot({path:OUT+'/profil-720.png',type:'png'});
 console.log(fs.readdirSync(OUT));await b.close();})();

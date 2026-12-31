import puppeteer from 'puppeteer-core';
const [, , file, out] = process.argv;
const picks = [
  ['c01','Specimen: the first screen','specimen-first-screen'],
  ['c03','Palette','specimen-palette'],
  ['c03','Go / No-go','specimen-colour-go-no-go'],
  ['c05','Specimen','specimen-shape'],
  ['c07','Buttons and links','specimen-buttons'],
  ['c07','Title band and breadcrumb','specimen-title-band'],
  ['c11','Language switch','specimen-language-switch'],
];
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const p=await b.newPage(); await p.setViewport({width:1280,height:900,deviceScaleFactor:1.5});
await p.goto('file://'+file,{waitUntil:'networkidle0'}); await p.evaluate(()=>document.fonts.ready);
await p.evaluate(()=>{for(const e of document.querySelectorAll('body *')){const c=getComputedStyle(e).position; if(c==='fixed'||c==='sticky') e.style.display='none';}});
for (const [sec,h,name] of picks) {
  const handle = await p.evaluateHandle((sec,h)=>[...document.querySelectorAll(`#${sec} h3`)].find(x=>x.textContent.trim().startsWith(h))?.nextElementSibling, sec, h);
  const el = handle.asElement(); if(!el){console.error('missing',name);continue;}
  await el.screenshot({path:`${out}/${name}.png`}); console.log('ok',name);
}
await b.close();

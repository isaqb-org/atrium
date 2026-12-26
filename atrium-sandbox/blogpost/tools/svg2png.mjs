import puppeteer from 'puppeteer-core'; import path from 'node:path'; import fs from 'node:fs';
const b=await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--allow-file-access-from-files']});
const font='file://'+path.resolve('montserrat.woff2');
for (const f of process.argv.slice(2)) {
  const p=await b.newPage(); await p.setViewport({width:1280,height:700,deviceScaleFactor:2});
  const svg=fs.readFileSync(f,'utf8').replace('<style>',`<style>@font-face{font-family:Montserrat;src:url(${font}) format('woff2');font-weight:100 900}`);
  const tmp=path.join(path.dirname(f),'.tmp.svg'); fs.writeFileSync(tmp,svg);
  await p.goto('file://'+tmp,{waitUntil:'networkidle0'}); await p.evaluate(()=>document.fonts.ready);
  const el=await p.$('svg'); await el.screenshot({path:f.replace(/\.svg$/,'.png')}); fs.unlinkSync(tmp); console.log('ok',f); await p.close();
}
await b.close();

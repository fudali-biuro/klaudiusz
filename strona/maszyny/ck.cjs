const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://www.fudali.com.pl/regulamin-polityka-prywatnosci-cookies/',{waitUntil:'networkidle'});console.log('reg desc:',(await p.evaluate(()=>(document.querySelector('meta[name=description]')||{}).content||'BRAK')).slice(0,50));
await p.goto('https://www.fudali.com.pl/',{waitUntil:'networkidle'});await p.evaluate(async()=>{for(let y=0;y<9000;y+=300){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100));}});
const e=await p.$('.elementor-element-43ab56f1');await e.scrollIntoViewIfNeeded();await p.waitForTimeout(1200);await e.screenshot({path:'/tmp/aud/ban.png'});
console.log(await p.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>/ZOBACZ OFERT/i.test(a.innerText)).map(a=>a.href).join(' ')));
await b.close();})();

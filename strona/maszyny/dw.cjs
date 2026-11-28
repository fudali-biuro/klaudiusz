const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://www.fudali.com.pl/',{waitUntil:'networkidle'});await p.evaluate(async()=>{for(let y=0;y<9000;y+=300){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const h=[...document.querySelectorAll('h2,h3')].find(x=>/dlaczego/i.test(x.innerText));const top=h.getBoundingClientRect().top+scrollY;return [...document.querySelectorAll('[data-elementor-type="wp-page"] > *')].map(s=>{const r=s.getBoundingClientRect();return s.dataset.id+' L'+Math.round(r.left)+' W'+Math.round(r.width)+' top'+Math.round(r.top+scrollY)+' h'+Math.round(r.height)}).join('\n')+'\nH2top '+Math.round(top)});
console.log(r);
await p.evaluate(()=>{const h=[...document.querySelectorAll('h2,h3')].find(x=>/dlaczego/i.test(x.innerText));window.scrollTo(0,h.getBoundingClientRect().top+scrollY-50)});await p.waitForTimeout(800);await p.screenshot({path:'/tmp/aud/dw2.png'});
await b.close();})();

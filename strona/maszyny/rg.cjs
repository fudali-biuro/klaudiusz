const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('https://www.fudali.com.pl/regulamin/',{waitUntil:'networkidle'});console.log(p.url(),await p.evaluate(()=>[location.pathname,!!document.querySelector('#fud-site1'),[...document.querySelectorAll('meta[name=description]')].length]));
await p.goto('https://www.fudali.com.pl/',{waitUntil:'networkidle'});await p.evaluate(async()=>{for(let y=0;y<9000;y+=400){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}});
const s=await p.evaluateHandle(()=>{const h=[...document.querySelectorAll('h2,h3')].find(x=>/dlaczego/i.test(x.innerText));return h&&h.closest('.elementor-top-section,.e-parent')});
if(s.asElement()){await s.asElement().scrollIntoViewIfNeeded();await s.asElement().screenshot({path:'/tmp/aud/dw.png'});console.log(await s.evaluate(e=>e.dataset.id+' '+e.className.slice(0,80)+' W'+Math.round(e.getBoundingClientRect().width)))}else console.log('brak sekcji dlaczego');
await b.close();})();

const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const p=await c.newPage();
await p.goto('https://www.fudali.com.pl/',{waitUntil:'networkidle'});await p.waitForTimeout(1500);
await p.screenshot({path:'/tmp/aud/mn.png',clip:{x:0,y:0,width:390,height:90}});
console.log(await p.evaluate(()=>[...document.querySelectorAll('.elementor-location-header .elementor-menu-toggle')].filter(e=>e.offsetParent).map(e=>getComputedStyle(e,'::after').content+' '+Math.round(e.getBoundingClientRect().left)).join(' | ')));
await b.close();})();

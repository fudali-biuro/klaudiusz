const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [n,o] of [['d',{viewport:{width:1440,height:900}}],['m',{viewport:{width:390,height:844},isMobile:true,hasTouch:true}]]){const c=await b.newContext(o);const p=await c.newPage();
await p.goto('https://www.fudali.com.pl/?add-to-cart=2146',{waitUntil:'networkidle'});await p.goto('https://www.fudali.com.pl/zloz-zamowienie/',{waitUntil:'networkidle'});await p.waitForTimeout(2500);
console.log(n,await p.evaluate(()=>({sw:document.documentElement.scrollWidth,L:Math.round((document.querySelector('.wp-block-woocommerce-checkout')||document.body).getBoundingClientRect().left),en:(document.body.innerText.match(/\b(Contact information|Shipping|Billing|Place order|Order summary|Payment options|Email address)\b/g)||[]).slice(0,6),btn:(document.querySelector('.wc-block-components-checkout-place-order-button')||{}).innerText})));
await p.screenshot({path:'/tmp/aud/co-'+n+'.png',fullPage:true});await c.close();}
const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto('https://www.fudali.com.pl/',{waitUntil:'networkidle'});
console.log(await p.evaluate(()=>[...document.querySelectorAll('.elementor-element-43ab56f1 .elementor-widget-button,.elementor-element-43ab56f1 .elementor-widget-heading')].map(w=>w.dataset.id+':'+w.dataset.widget_type+':'+w.innerText.trim().slice(0,30)).join(' | ')));
await b.close();})();

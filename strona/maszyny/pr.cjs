const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const u of ['/maszyny-budowlane/shanmon-fuji-388/','/maszyny-budowlane/','/maszyny-budowlane/nowa-koparko-ladowarka-cena/','/maszyny-budowlane/alternatywa-dla-jcb-3cx/','/maszyny-budowlane/leasing-koparko-ladowarki/']){
for(let i=0;i<3;i++){const r=await p.goto('https://www.fudali.com.pl'+u,{waitUntil:'networkidle'}).catch(()=>null);if(r&&r.status()<500&&!(await p.content()).includes('upstream request failed'))break;await p.waitForTimeout(4000);}
const h=await p.content();const t=await p.evaluate(()=>document.body.innerText);
console.log(u,'stara 250 000:',(t.match(/250 000/g)||[]).length,'nowa 289 975:',(t.match(/289 975/g)||[]).length,'brutto 356 669:',(t.match(/356 669/g)||[]).length,'schema 289975:',(h.match(/289975/g)||[]).length,'desc:',(await p.evaluate(()=>(document.querySelector('meta[name=description]')||{}).content||'')).match(/\d[\d ]+ zł/)?.[0]);}
await b.close();})();

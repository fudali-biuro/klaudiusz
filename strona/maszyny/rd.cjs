const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const u of ['akcesoria-domowe','drewno-konstrukcyjne-i-deski','architektura-drewniana-i-dekoracje','tarcica-i-deski','altany-i-domki']){await p.goto('https://www.fudali.com.pl/kategorie/'+u+'/',{waitUntil:'networkidle'}).catch(()=>{});await p.waitForTimeout(1500);console.log(u,'→',p.url().replace('https://www.fudali.com.pl',''),await p.title());}
for(const u of ['/kategorie/drewutnie/','/kategorie/wyroby-tartaczne/','/kategorie/przydatne-produkty/','/regulamin/']){await p.goto('https://www.fudali.com.pl'+u,{waitUntil:'networkidle'});console.log(u,(await p.evaluate(()=>(document.querySelector('meta[name=description]')||{}).content||'BRAK')).slice(0,60));}
await b.close();})();

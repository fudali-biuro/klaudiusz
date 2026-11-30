import json,sys
n=int(sys.argv[1])
U=json.load(open('marketing/biblioteka-zdjec/dysk-fudali/up.json'))
B=json.load(open('strona/realizacje/galeria-1292-v1.json'))
UP='https://www.fudali.com.pl/wp-content/uploads/2026/11/'
import re
def fname(t): return re.sub(r'\s+','-',t.replace(' - ',' ').strip())+'.jpg'
old={'Altany':[(2352,'Altana-ogrodowa-FUDALI-z-kwiatami.jpg'),(2353,'Altana-ogrodowa-FUDALI-w-ogrodzie.jpg'),(2354,'Altana-drewniana-FUDALI-z-lukami.jpg'),(2355,'Altana-osmiokatna-FUDALI.jpg'),(2357,'Altana-z-czesciowa-zabudowa-FUDALI.jpg'),(2358,'Altana-prostokatna-FUDALI.jpg'),(2359,'Altana-z-kratka-FUDALI-Osiek-Jasielski.jpg'),(2360,'Wnetrze-altany-FUDALI-ze-stolem.jpg')],
'Pergole i wiaty':[(2356,'Pergola-tarasowa-FUDALI.jpg'),(2373,'Pergola-z-lawka-FUDALI.jpg')],
'Domy drewniane':[(2361,'Dom-z-bali-FUDALI.jpg'),(2362,'Dom-szkieletowy-FUDALI-z-balkonem.jpg'),(2363,'Domek-letniskowy-FUDALI-z-tarasem.jpg'),(2364,'Wnetrze-domu-drewnianego-FUDALI-z-kominkiem.jpg'),(2365,'Salon-w-domu-drewnianym-FUDALI.jpg')],
'Mała architektura':[(2366,'Taras-widokowy-z-lawostolem-FUDALI.jpg'),(2367,'Drewniana-platforma-z-balustrada-FUDALI.jpg'),(2368,'Lawka-i-kosz-drewniany-FUDALI.jpg'),(2369,'Drewniane-ogrodzenie-nad-zbiornikiem-FUDALI.jpg'),(2370,'Drewniane-tablice-informacyjne-FUDALI.jpg')],
'Meble ogrodowe':[(2371,'Lezak-ogrodowy-FUDALI-pod-kwitnaca-wisnia.jpg'),(2372,'Lezak-ogrodowy-FUDALI-na-trawie.jpg')],
'Budowa i produkcja':[]}
IDS={75: 2459, 76: 2460, 77: 2461, 78: 2462, 79: 2463, 80: 2464, 81: 2465, 82: 2466}  # od idx 75 ID nie idą po kolei – dopisuj tu (idx: id)
OV={67:'Hala-produkcyjna-FUDALI-scaled.jpg'}
G={k:[{'id':i,'url':UP+f} for i,f in v] for k,v in old.items()}
for i in range(n):
    u=U[i];G[u['g']].append({'id':IDS.get(i,2381+i),'url':UP+OV.get(i,fname(u['title']))})
ids={'Altany':'d858031','Pergole i wiaty':'p3e1a01','Domy drewniane':'e9663f5','Mała architektura':'b7a1c20','Meble ogrodowe':'9575bcc','Budowa i produkcja':'c4b2d90'}
gal=B['data'][1]['elements'][0]['elements'][0]['settings']
gal['galleries']=[{'gallery_title':k,'_id':ids[k],'multiple_gallery':v} for k,v in G.items() if v]
print(sum(len(v) for v in G.values()),{k:len(v) for k,v in G.items()},file=sys.stderr)
print(json.dumps(B,ensure_ascii=False))

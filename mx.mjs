import fs from 'fs';
const UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36','Accept':'text/html,application/xhtml+xml','Accept-Language':'fr-FR,fr;q=0.9'};
const out=[];
for(const u of ['https://www.momox-shop.fr/search?q=bernie+dupontel','https://www.momox-shop.fr/films-C09/','https://www.momox-shop.fr/suche?q=bernie']){
 try{const r=await fetch(u,{headers:UA}); const t=await r.text(); out.push({u,s:r.status,final:r.url,len:t.length,head:t.slice(0,400),links:[...t.matchAll(/href="([^"]+-M0[^"]*)"/g)].slice(0,10).map(m=>m[1]),apis:[...t.matchAll(/https?:\/\/[a-z0-9.-]*momox[a-z0-9.-]*\/[a-z0-9\/_.-]*api[^"' ]*/gi)].slice(0,10).map(m=>m[0])});}catch(e){out.push({u,err:e.message})}
}
fs.writeFileSync('mx.json',JSON.stringify(out,null,1));

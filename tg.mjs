import fs from 'fs';
const UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36','Accept':'image/avif,image/webp,image/*,*/*'};
async function get(u){ try{const r=await fetch(u,{headers:UA}); const b=Buffer.from(await r.arrayBuffer()); return {s:r.status,t:r.headers.get('content-type')||'',b};}catch(e){return {s:0,t:'',b:Buffer.alloc(0)}} }
const out={recs:[],log:[]};
const q='bib.title all "turnglass"';
const x=await (await fetch(`https://catalogue.bnf.fr/api/SRU?version=1.2&operation=searchRetrieve&query=${encodeURIComponent(q)}&recordSchema=dublincore&maximumRecords=50`)).text();
out.recs=x.split('<srw:record>').slice(1).map(r=>({t:(r.match(/<dc:title>([^<]*)/)||[])[1],isbn:[...r.matchAll(/ISBN\s*([0-9X-]+)/g)].map(m=>m[1]),pub:(r.match(/<dc:publisher>([^<]*)/)||[])[1],date:(r.match(/<dc:date>([^<]*)/)||[])[1]}));
fs.mkdirSync('img',{recursive:true});
for(const r of out.recs) for(const raw of r.isbn){ const i=raw.replace(/-/g,''); if(i.length!==13) continue;
  let g=await get(`https://products-images.di-static.com/image/x/${i}-475x500-1.jpg`);
  out.log.push({i,pub:r.pub,s:g.s,t:g.t,len:g.b.length});
  if(g.s===200&&/image/.test(g.t)&&g.b.length>3000) fs.writeFileSync(`img/tg-${i}.jpg`,g.b);
}
fs.writeFileSync('tg.json',JSON.stringify(out,null,1)); process.exit(0);

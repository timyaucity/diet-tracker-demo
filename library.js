// Matches a dish name, from the AI or typed by a person, to the recipe library.
const LIBID=Object.fromEntries(LIB.map(l=>[l.id,l])),LKEY=new Map();
const lkey=s=>bare(String(s||'')).normalize('NFKC').toLowerCase().replace(/\(.*?\)|（.*?）/g,' ').replace(/[^a-z0-9\u4e00-\u9fff]+/g,' ').trim();
for(const l of LIB)for(const a of[l.zh,l.en,...l.al]){const k=lkey(a);if(k&&!LKEY.has(k))LKEY.set(k,l)}
const LWORD=s=>new Set(lkey(s).split(' ').filter(w=>/^[a-z]/.test(w)&&!['and','with','in','of','the','a','style','on','homemade','traditional','classic','fresh','bowl','plate','dish','served'].includes(w)).map(w=>w.replace(/(?<=[a-z]{3})s$/,'')));
// sure: the whole name is in the library. Otherwise the longest library name inside it, then the closest set of English words.
function libFind(...names){const ks=names.map(lkey).filter(Boolean);
  for(const k of ks)if(LKEY.has(k))return{l:LKEY.get(k),sure:true};
  let best=null,n=0;for(const k of ks)for(const[a,l]of LKEY){const zh=/[\u4e00-\u9fff]/.test(a),w=zh?a.length*3:a.length;if(w<(zh?9:6)||w<=n)continue;if(zh?k.replace(/ /g,'').includes(a):(' '+k+' ').includes(' '+a+' '))best=l,n=w}
  if(best)return{l:best,sure:false};
  for(const x of names){const w=LWORD(x);if(w.size<2)continue;for(const l of LIB)for(const a of[l.en,...l.al]){const v=LWORD(a);if(v.size<2)continue;const both=[...w].filter(y=>v.has(y)).length,s=both/(w.size+v.size-both);if(s>=.6&&s>n)best=l,n=s}}
  return best&&{l:best,sure:false}}
const libItems=(l,v)=>(v==='r'?l.rest:l.home).map(([f,g])=>{const it=mk(FOOD[f],0,'g',1);it.q=it.gr=g;return it});
const libSearch=t=>{const k=lkey(t);if(!k)return[];const q=k.split(' ');return LIB.filter(l=>{const s=lkey([l.zh,l.en,...l.al,...CUI[l.c]].join(' / '));return q.every(w=>s.includes(w))})};
if(typeof module!=='undefined')module.exports={libFind,libItems,libSearch};

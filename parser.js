// Turns free text (Chinese or English) into food items with quantities.
const FOOD={};FOODS.forEach(f=>FOOD[f.id]=f);
const CF='一二三四五六七八九十';
const norm=s=>s.replace(/([二三四五六七八九十])分之([一二三四五六七八九])/g,(m,a,b)=>` ${CF.indexOf(b)+1}/${CF.indexOf(a)+1} `).replace(/⅓/g,' 1/3').replace(/⅔/g,' 2/3').replace(/½/g,' 1/2').replace(/¼/g,' 1/4').replace(/¾/g,' 3/4').normalize('NFKC').toLowerCase().replace(/(?<![無椒少低食海])鹽(?![酥焗水])/g,'食鹽')
  .replace(/\b(white|brown|red)( rice)?\s*(and|&|\+|with|or)\s*(white|brown|red) rice/g,'$1 rice and $4 rice');
const AL={};
for(const f of FOODS)for(const a of [f.zh,f.en,...f.al])AL[norm(a)]??=f;
for(const d of DISHES)for(const a of [d.zh,d.en,...d.al])AL[norm(a)]=d;
// Library dishes: home portion, or the restaurant one when the text says so. A plain food keeps its own name.
const bare=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
for(const l of LIB){const n=l.n||1,per=a=>a.map(([f,g])=>[f,g/n]),d={zh:l.zh,en:l.en,each:l.n?1:0,dn:l.n,parts:per(l.home),rest:per(l.rest)};
  for(const a of new Set([l.zh,l.en,l.en.replace(/ \(.*\)$/,''),...l.al].flatMap(a=>[a,bare(a)]))){const k=norm(a);if(!AL[k]||k==='hot dog'||AL[k].parts&&!AL[k].lib)AL[k]={...d,lib:l.id}}}
for(const a of Object.keys(AL))if(/^[a-z]/.test(a))for(const e of['s','es'])AL[a+e]??=AL[a];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const FRE=new RegExp(Object.keys(AL).sort((a,b)=>b.length-a.length).map(a=>/^[a-z]/.test(a)?`(?<![a-z])${esc(a)}(?![a-z])`:esc(a)+'(?!匙)').join('|'),'g');
const EN={half:.5,quarter:.25,a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,couple:2};
const CN={半:.5,一:1,二:2,兩:2,两:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10};
const NUM='\\d+\\s+\\d+\\/\\d+|\\d+\\s*\\/\\s*\\d+|\\d+(?:\\.\\d+)?|[一二三四五六七八九]?十[一二三四五六七八九]?|[一二兩两三四五六七八九半]|(?<![a-z])(?:half(?: an?)?|a quarter(?: of an?)?|quarter|a half|a couple of|one|two|three|four|five|six|seven|eight|nine|ten|an?)(?: and a half)?(?![a-z])';
const UN=[['kg','公斤|kg|kilos?'],['g','公克|克|grams?|g'],['ml','毫升|ml'],['oz','安士|盎司|oz|ounces?'],['lb','磅|lbs?|pounds?'],['tbsp','湯匙|汤匙|大匙|tablespoons?|tbsps?|匙'],['tsp','茶匙|小匙|teaspoons?|tsps?'],['bowl','飯碗|碗|bowls?'],['pint','品脫|pints?'],['cup','杯|cups?|glass(?:es)?|mugs?'],['plate','碟|盤|盘|plates?|dish(?:es)?'],['tael','兩|両|两|taels?'],['slice','片|slices?'],['serv','份|servings?|portions?'],['fist','拳頭?|fists?'],['palm','掌心?|palms?'],['can','罐|cans?|tins?'],['pc','個|个|隻|只|條|条|粒|顆|颗|根|塊|块|件|串|瓶|包|盒|pieces?|pcs?|bottles?|packs?|whole']];
const UALL=UN.map(([u,r])=>r.split('|').map(x=>/^[a-z]/.test(x)?`${x}(?![a-z])`:x).join('|')).join('|');
const QRE=new RegExp(`(${NUM})\\s*(大|小|中型?|細|small|medium|large|big)?\\s*(${UALL})?(半)?`,'g');
const UX=UN.map(([u,r])=>[u,new RegExp(`^(?:${r})$`)]);
function num(s){s=s.trim();let m;if(m=s.match(/^(\d+)\s+(\d+)\/(\d+)$/))return+m[1]+m[2]/m[3];if(m=s.match(/^(\d+)\s*\/\s*(\d+)$/))return+m[2]?m[1]/m[2]:1;if(/^\d/.test(s))return+s;
  if(s.includes('十')){const[a,b]=s.split('十');return(CN[a]||1)*10+(CN[b]||0)}if(CN[s])return CN[s];
  const h=/ and a half$/.test(s)?.5:0;s=s.replace(/ and a half$/,'');return(/half/.test(s)?.5:/quarter/.test(s)?.25:/couple/.test(s)?2:EN[s]||1)+h}
function qty(t){let r=null,m;QRE.lastIndex=0;while(m=QRE.exec(t)){const u=m[3]?UX.find(x=>x[1].test(m[3]))[0]:null,end=/^\s*(of|的)?\s*(a |the )?(restaurant|take-?away|take-?out|homemade|餐廳|外賣|家常)?\s*$/.test(t.slice(QRE.lastIndex));
  if(!u&&!end)continue;const z=/大|large|big/.test(m[2]||'')?1.3:/小|細|small/.test(m[2]||'')?.75:1;r={q:num(m[1])+(m[4]?.5:0),u,z,i:m.index,end:QRE.lastIndex,touch:end&&!/^\s+$/.test(t.slice(QRE.lastIndex))}}return r}
const MASS={g:1,ml:1,kg:1000,oz:28.35,lb:453.6,tael:37.5};
const GEN={pint:568,bowl:200,cup:240,plate:250,tbsp:15,tsp:5,slice:25,fist:130,palm:90};
const SERV={G:(p)=>1500/p[3],P:p=>700/p[1],D:p=>800/p[1],V:()=>100,F:p=>1500/p[3],O:p=>500/p[2]};
function unitG(f,u){if(MASS[u])return MASS[u];if(f.us[u])return f.us[u];if(u==='serv')return SERV[f.grp]&&isFinite(SERV[f.grp](f.per))?Math.round(SERV[f.grp](f.per)):f.us.pc||100;if(u==='pc'||u==='can')return f.dq&&f.us[f.du]||f.us.slice||f.us.bowl||100;return GEN[u]||100}
// servings in guideline units: bowls for grains, cups for dairy, servings for the rest
function serv(it){const g=it.gr/100,p=it.per;return{G:p[3]*g/60,P:p[1]*g/7,D:p[1]*g/8,V:g,F:p[3]*g/15,O:p[2]*g/5}[it.grp]||0}
function mk(f,q,u,est){const us={...f.us};if(!us[u]&&u!=='g')us[u]=unitG(f,u);q=Math.round(q*100)/100;return{f:f.id,zh:f.zh,en:f.en,grp:f.grp,per:f.per,us,q,u,gr:Math.round(q*(us[u]||1)*10)/10,est:!!est}}
const OUT=/餐廳|酒樓|酒家|食肆|外賣|外帶|外食|restaurant|take-?away|take-?out/;
const STOP=/溏心|茶?餐廳|酒樓|酒家|食肆|外賣|外帶|外食|家常|混合|混|加上|加|配上?|搭配|和|與|跟|同埋?|及|以及|水煮|紅燒|煮|炒|煎|炸|蒸|燜|炆|燉|烤|燒|滷|焗|白灼|灼|烚|燙|的|了|吃|食|喝|飲|我|早餐|午餐|晚餐|今天|一起|少許|一些|些|有|再|用|去皮|無糖|熱|凍|冰|新鮮|大|小|半|約|大約/g;
const STEN=new Set('a an the of and with plus or in on some mixed mix mixture cooked cook cooking fried deep stir pan steamed steam boiled boil roasted roast grilled grill baked bake braised stewed stew i ate had eat drank drink for my to fresh hot cold cup little bit small large medium big about then also breakfast lunch dinner today no without skinless unsweetened sliced chopped each per restaurant takeaway take-away takeout take-out style homemade'.split(' '));
const RICE=new Set(['wrice','brice','mrice','quin']);
function parse(text){
  const t=norm(text),hits=[];let m;FRE.lastIndex=0;while(m=FRE.exec(t))hits.push({f:AL[m[0]],w:m[0],s:m.index,e:FRE.lastIndex});
  const DL=/[,.;。、\n+&]|(?<![a-z])(?:and|with|plus)(?![a-z])|和|與|跟|同|及|加|配|混/;
  const gap=(a,b)=>t.slice(a,b).replace(/(\d)\.(\d)/g,'$1\u00b7$2');
  const Q=s=>qty(s.replace(/\u00b7/g,'.'));
  const has=(f,u)=>!u||MASS[u]||!f.us||f.us[u];
  hits.forEach((h,i)=>{const p=hits[i-1],parts=gap(p?p.e:0,h.s).split(DL),last=parts[parts.length-1];
    if(!p){h.q=Q(last);return}
    if(parts.length>1){if(!p.q)p.q=Q(parts[0]);h.q=Q(last);return}
    const q=Q(last);if(!q)return;
    if(p.q||!q.u||(!has(p.f,q.u)&&has(h.f,q.u))||(q.touch&&!(/^\s/.test(last)===false&&/^[a-z]/.test(h.w))))h.q=q;else p.q=q});
  const L=hits[hits.length-1];if(L&&!L.q)L.q=Q(gap(L.e,t.length).split(DL)[0]);
  const cl=i=>(t.slice(0,i).match(/[,;。\n]/g)||[]).length;hits.forEach(h=>h.c=cl(h.s));
  // One portion shared by several kinds of rice: "a bowl of rice mixed with white and brown rice"
  for(const c of new Set(hits.map(h=>h.c))){let r=hits.filter(h=>h.c===c&&RICE.has(h.f.id));if(r.length<2||r.filter(h=>h.q).length>1)continue;
    const q=r.find(h=>h.q)?.q||{q:1,u:'bowl',z:1,g:1},spec=r.filter(h=>!['飯','米飯','rice'].includes(h.w));
    if(spec.length>1)r.filter(h=>!spec.includes(h)).forEach(h=>h.drop=1),r=spec;r.forEach(h=>h.q={...q,q:q.q/r.length})}
  const out=[],cs={},says=t.split(/[,;。\n]/).map(x=>OUT.test(x));
  for(const h of hits){if(h.drop)continue;const q=h.q;
    if(h.f.parts){const P=says[h.c]&&h.f.rest||h.f.parts,n=h.f.each?(q&&(!q.u||q.u==='pc')?q.q:h.f.dn*(q?q.q:1)):q&&!MASS[q.u]?q.q*q.z:q?q.q*MASS[q.u]/P.reduce((a,p)=>a+ +p[1],0):1;
      P.forEach(([id,g])=>{const w=g*n,it=mk(FOOD[id],w<10?Math.round(w*10)/10:Math.round(w),'g',!q);it.of={zh:h.f.zh,en:h.f.en};out.push(it)});(cs[h.c]??={}).own=1;continue}
    const f=h.f;let it;
    if(!q)it=mk(f,f.dq,f.du,1);
    else if(q.u==='kg'||q.u==='oz'||q.u==='lb'||q.u==='ml')it=mk(f,q.q*MASS[q.u],'g',q.g);
    else it=mk(f,q.q*q.z,q.u||(f.us.pc?'pc':f.du),q.g);
    out.push(it);const k=cs[h.c]??={};if(['oil','lard','coco','butter'].includes(f.id))k.oil=1;if('PV'.includes(f.grp)&&f.id!=='soy'||f.id==='potato')k.dish=1}
  // Cooking oil implied by the cooking method
  t.split(/[,;。\n]/).forEach((s,i)=>{const k=cs[i];if(!k?.dish||k.oil||k.own)return;
    const deep=/炸|deep.?fried/.test(s),med=/炒|煎|紅燒|燜|炆|燉|(?<!水)煮|(?<![a-z])(cook(ed)?|fried|stir|braised?|stew(ed)?|saut)/.test(s),dry=/蒸|烚|灼|燙|水煮|steam|boil|roast|grill|baked/.test(s);
    if(deep||med&&!dry){const o=mk(FOOD.oil,deep?2:1,'tsp',1);o.auto=1;out.push(o)}});
  let rest='',at=0;for(const h of hits){rest+=t.slice(at,h.s)+' ';at=h.e}rest+=t.slice(at);
  const unknown=[...new Set(rest.replace(QRE,' ').replace(STOP,' ').split(/[^a-z\u4e00-\u9fff'-]+/).filter(w=>/[\u4e00-\u9fff]/.test(w)?!UX.some(x=>x[1].test(w)):w.length>2&&!STEN.has(w)))];
  const seen={};out.forEach(o=>{const n=seen[o.f]=(seen[o.f]||0)+1;o.k=o.f+n});
  return{items:out,unknown}}
if(typeof module!=='undefined')module.exports={parse,serv};

// Optional backup to the person's own Google Drive. One file, created by this app; the permission shows the app nothing else.
// The sign-in is kept in memory only, so it ends when the page closes or after about an hour.
const DRIVE_SCOPE='https://www.googleapis.com/auth/drive.file',DRIVE_NAME='diet-diary-每日飲食記錄.json';
const okDoc=(id,d)=>/^[\w-]{1,40}$/.test(id)&&d&&typeof d==='object'&&(d.type==='settings'||/^\d{4}-\d\d-\d\d$/.test(d.date)&&(d.type==='water'&&Number.isFinite(d.n)||d.type==='entry'&&['b','l','d','s'].includes(d.meal)&&Number.isFinite(d.ts)&&Array.isArray(d.items)&&d.items.every(i=>i&&Number.isFinite(i.gr)&&Array.isArray(i.per)&&i.per.length===5&&i.per.every(Number.isFinite))));
// Newest change wins for each record. A record with a time but no content was deleted.
function mergeDocs(a,b){const out={docs:{},mt:{}},t=(x,id)=>x.mt[id]||(x.docs[id]?x.docs[id].ts||1:0);
  for(const id of new Set([a,b].flatMap(x=>[...Object.keys(x.docs),...Object.keys(x.mt)]))){const w=t(b,id)>t(a,id)?b:a;out.mt[id]=t(w,id);if(w.docs[id])out.docs[id]=w.docs[id]}return out}
function readBackup(j){if(!j||j.v!==1||typeof j.docs!=='object'||typeof j.mt!=='object')throw Error('format');const r={docs:{},mt:{}};
  for(const[id,d]of Object.entries(j.docs||{}))if(okDoc(id,d))r.docs[id]=d;for(const[id,n]of Object.entries(j.mt||{}))if(/^[\w-]{1,40}$/.test(id)&&Number.isFinite(n)&&(r.docs[id]||!j.docs[id]))r.mt[id]=n;return r}
function makeDrive({clientId,get,set,changed}){
  let token='',until=0,file='',busy=null,dirty=false,timer,client,state='off';
  const st=s=>{state=s;changed()},live=()=>token&&Date.now()<until;
  const call=async(u,o={})=>{const r=await fetch('https://www.googleapis.com/'+u,{...o,headers:{...o.headers,Authorization:'Bearer '+token}});if(!r.ok)throw Object.assign(Error('drive '+r.status),{status:r.status});return r.json()};
  const find=async()=>(await call('drive/v3/files?'+new URLSearchParams({q:`name='${DRIVE_NAME}' and trashed=false`,orderBy:'createdTime',fields:'files(id)',pageSize:'1'}))).files[0]?.id||'';
  const write=async body=>{if(file)return call(`upload/drive/v3/files/${file}?uploadType=media`,{method:'PATCH',headers:{'Content-Type':'application/json'},body});
    const f=new FormData();f.append('metadata',new Blob([JSON.stringify({name:DRIVE_NAME,mimeType:'application/json'})],{type:'application/json'}));f.append('file',new Blob([body],{type:'application/json'}));file=(await call('upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',body:f})).id};
  async function run(){do{dirty=false;file=await find();if(file)set(mergeDocs(get(),readBackup(await call(`drive/v3/files/${file}?alt=media`))));await write(JSON.stringify({v:1,...get()}))}while(dirty)}
  const sync=()=>{if(!live()){if(state!=='off')st('expired');return}if(busy){dirty=true;return busy}st('busy');
    return busy=run().then(()=>st(live()?'ok':state==='off'?'off':'expired'),e=>{if(e.status===401){token='';st('expired')}else st(e.message==='format'?'format':'error')}).finally(()=>busy=null)};
  return{get state(){return state},
    remember(){state='expired'},
    connect(){if(live())return sync();const g=self.google?.accounts?.oauth2;if(!g)return st('noscript');
      client=client||g.initTokenClient({client_id:clientId,scope:DRIVE_SCOPE,callback:r=>{if(r.error||!g.hasGrantedAllScopes(r,DRIVE_SCOPE))return st('denied');token=r.access_token;until=Date.now()+(r.expires_in-60)*1000;sync()},error_callback:()=>st('denied')});
      client.requestAccessToken({prompt:''})},
    touched(){if(state==='off')return;clearTimeout(timer);timer=setTimeout(sync,1500)},
    disconnect(){clearTimeout(timer);if(token)self.google?.accounts?.oauth2?.revoke(token);token='';until=0;file='';st('off')}}}

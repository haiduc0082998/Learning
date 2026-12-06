/* =====================================================================
   KHO HÓA CHẤT + GHÉP PHÂN TỬ VÔ HẠN  (module độc lập)
   Thứ tự tìm: dữ liệu nội bộ (CHEM_DB) → bộ nhớ đệm IndexedDB → PubChem PUG REST.
   - Không bịa dữ liệu: mọi chất trong kết quả ghép là chất có thật trong dữ liệu
     nội bộ hoặc trong PubChem. Không tìm thấy thì báo thẳng.
   - Công thức hợp hóa trị KHÔNG có nghĩa là chất đó có thật hay bền.
   - Không tự tạo tọa độ 3D: chỉ hiển thị cấu hình 3D do PubChem cung cấp.
   - Dữ liệu ngoài được coi là không tin cậy: luôn escape khi hiển thị,
     không bao giờ chạy dữ liệu nhập vào như mã.
   - Chất nổ và chất độc chiến tranh: chỉ hiện thông tin định danh và cảnh báo,
     không vẽ cấu trúc, không lưu, không ghép.
   ===================================================================== */
(function(){
'use strict';
const DBD=window.CHEM_DB;if(!DBD||!document.querySelector('main'))return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().trim();
const SUBS='₀₁₂₃₄₅₆₇₈₉';const unsub=s=>String(s).replace(/[₀-₉]/g,c=>SUBS.indexOf(c));

/* ---------- nguyên tố ---------- */
const SYM='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const SYMSET=new Set(SYM);
// Nguyên tử khối (IUPAC, giá trị rút gọn)
const AW={H:1.008,He:4.0026,Li:6.94,Be:9.0122,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.180,Na:22.990,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.95,K:39.098,Ca:40.078,Cr:51.996,Mn:54.938,Fe:55.845,Co:58.933,Ni:58.693,Cu:63.546,Zn:65.38,As:74.922,Se:78.971,Br:79.904,Ag:107.87,Sn:118.71,I:126.90,Ba:137.33,Pt:195.08,Au:196.97,Hg:200.59,Pb:207.2};
const VAL={H:1,C:4,N:3,O:2,F:1,Cl:1,Br:1,I:1,S:2,P:3,B:3,Si:4};// hóa trị thường gặp (chỉ để gợi ý)
const VN={H:'Hydrogen',He:'Helium',Li:'Lithium',B:'Boron',C:'Carbon',N:'Nitrogen',O:'Oxygen',F:'Fluorine',Na:'Natri',Mg:'Magnesium',Al:'Nhôm',Si:'Silicon',P:'Phosphorus',S:'Lưu huỳnh',Cl:'Chlorine',K:'Kali',Ca:'Calcium',Fe:'Sắt',Cu:'Đồng',Zn:'Kẽm',Br:'Bromine',Ag:'Bạc',I:'Iodine',Ba:'Barium',Mn:'Manganese',Ne:'Neon',Ar:'Argon'};
const PAL=['H','C','N','O','F','Na','Mg','Al','Si','P','S','Cl','K','Ca','Fe','Cu','Zn','Br','Ag','I','Ba','Li','B','He'];
const MAU=Object.assign({H:'#e8e8e8',C:'#3a3a3a',N:'#3b6fd8',O:'#e0443a',F:'#8fd14f',Cl:'#38b44a',Br:'#9b3b1e',I:'#6b2a8a',S:'#e6c229',P:'#f08a24',Na:'#8a5cd6',K:'#7b4bc4',Li:'#b07ae0',Mg:'#2c9c6a',Ca:'#3d8f5f',Ba:'#2e7d4f',Al:'#a6a6b8',Si:'#c9a77c',Fe:'#c46a2c',Cu:'#c87533',Zn:'#7d8ca3',Ag:'#b8bcc4',B:'#f2a5a5',He:'#d9ffff'},(window.GAME_HOA||{}).mau||{});
const ink=x=>['H','He','S','Si','Ag','Al','B','F'].includes(x)?'#111':'#fff';

/* ---------- công thức ---------- */
function parseF(f){// → {El:n}; bỏ điện tích, hỗ trợ (), [], dấu chấm/· và hệ số đầu
 f=unsub(String(f||'')).replace(/\s+/g,'').replace(/[+-]\d*$|\d*[+-]$/,'');if(!f)return null;
 const tot={};
 for(let part of f.split(/[.·*]/)){if(!part)continue;let mult=1;const m=part.match(/^(\d+)(.*)$/);if(m){mult=+m[1];part=m[2]}
  const st=[{}];const re=/([A-Z][a-z]?)(\d*)|([(\[])|([)\]])(\d*)/g;let x,pos=0;
  while((x=re.exec(part))){if(x.index!==pos)return null;pos=re.lastIndex;
   if(x[1]){if(!SYMSET.has(x[1])&&x[1]!=='D'&&x[1]!=='T')return null;const n=x[2]?+x[2]:1;const t=st[st.length-1];t[x[1]]=(t[x[1]]||0)+n}
   else if(x[3])st.push({});
   else{if(st.length<2)return null;const g=st.pop(),n=x[5]?+x[5]:1,t=st[st.length-1];for(const k in g)t[k]=(t[k]||0)+g[k]*n}}
  if(pos!==part.length||st.length!==1)return null;
  for(const k in st[0])tot[k]=(tot[k]||0)+st[0][k]*mult}
 return Object.keys(tot).length?tot:null}
const hill=a=>{const ks=Object.keys(a);const o=a.C?['C',...(a.H?['H']:[]),...ks.filter(k=>k!=='C'&&k!=='H').sort()]:ks.sort();return o.map(k=>k+(a[k]>1?a[k]:'')).join('')};
const sig=a=>a?Object.keys(a).sort().map(k=>k+a[k]).join(','):'';
const mass=a=>{let m=0;for(const k in a){if(!AW[k])return null;m+=AW[k]*a[k]}return Math.round(m*1000)/1000};
const fH=f=>esc(f).replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>').replace(/(\d*[+-])$/,'<sup>$1</sup>');
const looksF=q=>/^[A-Z]/.test(q)&&!!parseF(q)&&!/\s/.test(q);
const isKey=q=>/^[A-Z]{14}-[A-Z]{10}-[A-Z]$/.test(q);
const looksSmiles=q=>!/\s/.test(q)&&/[=#()\[\]@\/\\]/.test(q)&&!looksF(q);

/* ---------- an toàn ---------- */
const HZX=/(trinitro|tetranitro|hexanitro|pentanitro|nitroglycer|glyceryl trinitrate|nitrocellulose|pentaerythritol tetranitrate|\bpetn\b|\brdx\b|\bhmx\b|\btnt\b|hexogen|octogen|cyclotrimethylenetrinitramine|cyclotetramethylene|\btatp\b|triacetone triperoxide|hexamethylene triperoxide|\bhmtd\b|\bazide\b|fulminate|picric|styphnate|tetryl|\bcl-20\b|hexanitrohexaazaisowurtzitane|ammonium perchlorate|nitrogen triiodide|\bc-?4\b|semtex)/i;
const HZC=/(\bsarin\b|\bsoman\b|\btabun\b|cyclosarin|\bvx\b|novichok|\bmustard gas\b|sulfur mustard|nitrogen mustard|bis\(2-chloroethyl\) sulfide|lewisite|phosgene|diphosgene|chloropicrin|cyanogen chloride|methylphosphonofluorid|phosphonofluoridate|ricin|saxitoxin|tetrodotoxin|botulinum)/i;
// trả về 'cw' (chất độc chiến tranh/độc tố – luôn chặn), 'expl' (chất nổ – mở được ở chế độ thử nghiệm) hoặc false
function hazard(r){if(!r)return false;const t=[r.name,r.name_vi,r.iupac].filter(Boolean).join(' ');if(HZC.test(t))return'cw';
 const s=(r.identifiers&&(r.identifiers.isomeric_smiles||r.identifiers.canonical_smiles))||'';
 if(s&&/P/.test(s)&&/F/.test(s)&&/P\(=O\)|P\(=S\)|=P/.test(s)&&/P\(F\)|FP|P[^.]*F\)/.test(s))return'cw';// fluorophosphonate
 if(HZX.test(t))return'expl';if(!s)return false;
 const nitro=(s.match(/\[N\+\]\(=O\)\[O-\]|\[N\+\]\(\[O-\]\)=O|N\(=O\)=O|\[O-\]\[N\+\]\(=O\)/g)||[]).length;
 if(nitro>=3&&/C|c/.test(s))return'expl';// hợp chất hữu cơ đa nitro
 if(/N=\[N\+\]=\[N-\]|\[N-\]=\[N\+\]=N|\[N-\]=\[N\+\]=\[N-\]/.test(s))return'expl';// azide
 if(/\[C-\]#\[N\+\]\[O-\]/.test(s))return'expl';// fulminate
 return false}
let LAB=false;try{LAB=localStorage.getItem('tlht-chem-lab')==='1'}catch(e){}
const blocked=r=>{const k=hazard(r);return k==='cw'||(k==='expl'&&!LAB)};
const HZMSG='Chất này thuộc nhóm chất nổ hoặc chất độc chiến tranh/độc chất cực mạnh. Trang chỉ hiện thông tin định danh và phân loại nguy hiểm; không hiển thị cấu trúc, không lưu và không dùng trong trò ghép.';
const HZLAB='Chế độ thử nghiệm: đây là <b>chất nổ</b>. Trang cho xem cấu trúc, lưu và ghép để học, nhưng không có và sẽ không có bất kì hướng dẫn điều chế, bảo quản hay sử dụng nào. Ngoài đời chỉ phòng thí nghiệm được cấp phép mới được động vào.';
const HZCW='Chất độc chiến tranh hoặc độc tố cực mạnh: luôn chỉ hiện thông tin định danh, kể cả ở chế độ thử nghiệm.';

/* ---------- dữ liệu nội bộ ---------- */
const LOCAL=DBD.records.map(r=>{const a=r.entity_type==='polymer'?null:parseF(r.formula);return Object.assign({},r,{_src:'local',_a:a,_sig:sig(a),_f:fold([r.name,r.name_vi,r.formula,r.formula_display,(r.classification||[]).join(' '),((r.educational||{}).tags||[]).join(' ')].join(' | '))})});
const byId=new Map(LOCAL.map(r=>[r.id,r]));

/* ---------- IndexedDB (có dự phòng bộ nhớ tạm) ---------- */
const IDB={db:null,ok:false,mem:{records:new Map(),saved:new Map(),recent:new Map()},
 open(){if(this._p)return this._p;this._p=new Promise(res=>{try{const rq=indexedDB.open('learning-chem',1);
  rq.onupgradeneeded=()=>{const d=rq.result;['records','saved'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'})});if(!d.objectStoreNames.contains('recent'))d.createObjectStore('recent',{keyPath:'q'})};
  rq.onsuccess=()=>{this.db=rq.result;this.ok=true;res(true)};rq.onerror=rq.onblocked=()=>res(false)}catch(e){res(false)}});return this._p},
 async all(st){await this.open();if(!this.ok)return[...this.mem[st].values()];return new Promise(res=>{try{const r=this.db.transaction(st).objectStore(st).getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>res([])}catch(e){res([])}})},
 async get(st,k){await this.open();if(!this.ok)return this.mem[st].get(k);return new Promise(res=>{try{const r=this.db.transaction(st).objectStore(st).get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>res(undefined)}catch(e){res(undefined)}})},
 async put(st,v){await this.open();if(!this.ok){this.mem[st].set(v.id||v.q,v);return}return new Promise(res=>{try{const t=this.db.transaction(st,'readwrite');t.objectStore(st).put(v);t.oncomplete=()=>res();t.onerror=()=>res()}catch(e){res()}})},
 async del(st,k){await this.open();if(!this.ok){this.mem[st].delete(k);return}return new Promise(res=>{try{const t=this.db.transaction(st,'readwrite');t.objectStore(st).delete(k);t.oncomplete=()=>res();t.onerror=()=>res()}catch(e){res()}})},
 async clear(st){await this.open();if(!this.ok){this.mem[st].clear();return}return new Promise(res=>{try{const t=this.db.transaction(st,'readwrite');t.objectStore(st).clear();t.oncomplete=()=>res();t.onerror=()=>res()}catch(e){res()}})}};

/* ---------- kiểm tra & làm sạch bản ghi (dữ liệu ngoài, dữ liệu nhập) ---------- */
const S=(v,n=400)=>v==null?null:String(v).slice(0,n);
const N=v=>v==null||v===''||!isFinite(+v)?null:+v;
function clean(r,src){if(!r||typeof r!=='object')return null;const id=S(r.id,120);if(!id||!/^(local|pubchem|user):[\w.:-]+$/.test(id))return null;
 const I=r.identifiers||{},P=r.properties||{},E=r.educational||{},SR=r.source||{};
 const o={id,name:S(r.name,200)||'(không tên)',name_vi:S(r.name_vi,200),iupac:S(r.iupac,400),formula:S(r.formula,80),formula_display:S(r.formula_display,80),entity_type:S(r.entity_type,40)||'molecule',
  classification:Array.isArray(r.classification)?r.classification.slice(0,12).map(x=>S(x,40)):[],
  identifiers:{pubchem_cid:N(I.pubchem_cid),canonical_smiles:S(I.canonical_smiles,2000),isomeric_smiles:S(I.isomeric_smiles,2000),inchi:S(I.inchi,3000),inchikey:I.inchikey&&isKey(String(I.inchikey))?String(I.inchikey):null},
  properties:{molecular_weight:N(P.molecular_weight),formal_charge:N(P.formal_charge),atom_count:N(P.atom_count),heavy_atom_count:N(P.heavy_atom_count)},
  structures:{'2d_available':!!(I.isomeric_smiles||I.canonical_smiles),'3d_available':r.structures&&r.structures['3d_available']===true?true:null},
  source:{provider:S(SR.provider,80)||src,verified:S(SR.verified,40),retrieved_at:S(SR.retrieved_at,40),source_url:/^https:\/\/pubchem\.ncbi\.nlm\.nih\.gov\//.test(SR.source_url||'')?S(SR.source_url,300):null},
  educational:{level:S(E.level,20),description:S(E.description,600),tags:Array.isArray(E.tags)?E.tags.slice(0,12).map(x=>S(x,40)):[],safety:S(E.safety,200)},
  saved_at:S(r.saved_at,40),discovered:!!r.discovered,recipe:S(r.recipe,200)};
 const a=parseF(o.formula);o._a=a;o._sig=sig(a);o._src=src;o._f=fold([o.name,o.name_vi,o.iupac,o.formula].join(' | '));return o}

/* ---------- PubChem PUG REST ---------- */
const PC='https://pubchem.ncbi.nlm.nih.gov/rest/pug';
const PROPS='Title,MolecularFormula,MolecularWeight,IUPACName,SMILES,ConnectivitySMILES,InChI,InChIKey,Charge,HeavyAtomCount';
const PROPS_OLD='Title,MolecularFormula,MolecularWeight,IUPACName,IsomericSMILES,CanonicalSMILES,InChI,InChIKey,Charge,HeavyAtomCount';
const inClaude=/claude/i.test(location.hostname);
const NET={state:inClaude?'blocked?':'unknown',fl:new Map(),last:0};
class PCErr extends Error{constructor(kind,msg){super(msg);this.kind=kind}}
async function pcFetch(path,{text=false,timeout=12000}={}){
 const url=path.startsWith('http')?path:PC+path;
 if(NET.fl.has(url))return NET.fl.get(url);
 const p=(async()=>{
  const wait=Math.max(0,NET.last+220-Date.now());NET.last=Date.now()+wait;if(wait)await new Promise(r=>setTimeout(r,wait));// ≤ 5 yêu cầu/giây
  const ac=new AbortController();const t=setTimeout(()=>ac.abort(),timeout);let res;
  try{res=await fetch(url,{signal:ac.signal})}catch(e){clearTimeout(t);if(e.name==='AbortError')throw new PCErr('timeout','PubChem phản hồi quá lâu.');NET.state='blocked';throw new PCErr('network','Không kết nối được PubChem.')}
  clearTimeout(t);NET.state='ok';
  if(res.status===404)throw new PCErr('notfound','PubChem không có kết quả.');
  if(res.status===503||res.status===429)throw new PCErr('busy','PubChem đang quá tải, thử lại sau ít giây.');
  if(!res.ok){let m='';try{m=(await res.json()).Fault.Message}catch(e){}throw new PCErr('bad',('PubChem báo lỗi '+res.status+(m?': '+m:'')).slice(0,200))}
  return text?res.text():res.json()})();
 NET.fl.set(url,p);p.catch(()=>{}).finally(()=>setTimeout(()=>NET.fl.delete(url),30000));return p}
function fromPC(p){const cid=N(p.CID);if(!cid)return null;const smi=p.SMILES||p.IsomericSMILES||null,can=p.ConnectivitySMILES||p.CanonicalSMILES||null;
 return clean({id:'pubchem:'+cid,name:p.Title||p.IUPACName||('CID '+cid),iupac:p.IUPACName,formula:p.MolecularFormula,entity_type:N(p.Charge)?'ion':(smi&&smi.includes('.')?'multi_component':'molecule'),
  identifiers:{pubchem_cid:cid,canonical_smiles:can,isomeric_smiles:smi,inchi:p.InChI,inchikey:p.InChIKey},properties:{molecular_weight:p.MolecularWeight,formal_charge:p.Charge,heavy_atom_count:p.HeavyAtomCount},
  source:{provider:'PubChem',verified:'pubchem',retrieved_at:new Date().toISOString(),source_url:'https://pubchem.ncbi.nlm.nih.gov/compound/'+cid}},'pubchem')}
async function pcProps(sel,extra=''){let j;try{j=await pcFetch(`${sel}/property/${PROPS}/JSON${extra}`)}catch(e){if(e.kind!=='bad')throw e;j=await pcFetch(`${sel}/property/${PROPS_OLD}/JSON${extra}`)}
 const L=((j||{}).PropertyTable||{}).Properties||[];const out=L.map(fromPC).filter(Boolean);for(const r of out)if(hazard(r)!=='cw')await IDB.put('records',strip(r));return out}
const strip=r=>{const o=Object.assign({},r);delete o._a;delete o._sig;delete o._src;delete o._f;return o};
const enc=encodeURIComponent;
const pc={
 byName:q=>pcProps('/compound/name/'+enc(q)),
 byCID:c=>pcProps('/compound/cid/'+enc(c)),
 byKey:k=>pcProps('/compound/inchikey/'+enc(k)),
 bySmiles:s=>pcProps('/compound/smiles/'+enc(s)),
 byFormula:f=>pcProps('/compound/fastformula/'+enc(f),'?MaxRecords=15'),
 async ghs(cid){const j=await pcFetch(`https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/${enc(cid)}/JSON?heading=${enc('GHS Classification')}`);
  const out={signal:new Set(),picto:new Set(),h:new Set()};
  (function walk(x){if(!x||typeof x!=='object')return;if(Array.isArray(x))return x.forEach(walk);
   if(x.Name&&x.Value){const sw=(x.Value.StringWithMarkup||[]);if(/^Signal$/i.test(x.Name))sw.forEach(v=>v.String&&out.signal.add(v.String));
    if(/Pictogram/i.test(x.Name))sw.forEach(v=>(v.Markup||[]).forEach(m=>m.Extra&&out.picto.add(m.Extra)));
    if(/Hazard Statements/i.test(x.Name))sw.forEach(v=>v.String&&/^H\d{3}/.test(v.String)&&out.h.add(v.String.replace(/\s*\[.*?\]\s*/g,' ').replace(/\s*\(.*?%\)/,'').trim()))}
   for(const k in x)if(typeof x[k]==='object')walk(x[k])})(j);
  return{signal:[...out.signal].slice(0,2),picto:[...out.picto].slice(0,9),h:[...out.h].slice(0,14)}},
 sdf3d:cid=>pcFetch(`/compound/cid/${enc(cid)}/record/SDF?record_type=3d`,{text:true})};
const netMsg=e=>e&&e.kind==='network'?(inClaude?'Trình xem trong Claude chặn kết nối tới trang khác, nên không tra được PubChem ở đây. Mở bản file <b>so-on-tap.html</b> trên máy hoặc trang GitHub Pages để tra trực tuyến; dữ liệu nội bộ và kho đã lưu vẫn dùng bình thường.':'Không kết nối được PubChem (mất mạng hoặc bị chặn). Dữ liệu nội bộ và kho đã lưu vẫn dùng bình thường.'):esc(e&&e.message||'Lỗi không xác định');

/* ---------- tải thư viện vẽ (CDN được phép) ---------- */
const LIBS={sd:'https://cdn.jsdelivr.net/npm/smiles-drawer@2.1.7/dist/smiles-drawer.min.js',m3:'https://cdn.jsdelivr.net/npm/3dmol@2.5.5/build/3Dmol-min.js'};
const libP={};const lib=k=>libP[k]||(libP[k]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=LIBS[k];s.async=true;s.onload=ok;s.onerror=()=>{delete libP[k];no(new Error('Không tải được thư viện vẽ (cần mạng).'))};document.head.appendChild(s)}));
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
async function draw2D(el,smi){try{await lib('sd');const SD=window.SmilesDrawer;el.innerHTML='<svg width="100%" height="260" viewBox="0 0 360 260" role="img" aria-label="Cấu trúc 2D"></svg>';const svg=el.firstChild;
  await new Promise((ok,no)=>SD.parse(smi,tree=>{try{new SD.SvgDrawer({width:360,height:260,compactDrawing:false}).draw(tree,svg,dark()?'dark':'light');ok()}catch(e){no(e)}},no))}
 catch(e){el.innerHTML='<p class="note">Chưa vẽ được cấu trúc 2D ('+esc(e&&e.message||'lỗi phân tích SMILES')+').</p>'}}

/* ---------- từ khóa đời thường → chất ---------- */
const ALIAS={'nuoc':['local:water'],'nuoc da':['local:water'],'hoi nuoc':['local:water'],'khong khi':['mix:khong-khi'],'muoi':['local:sodium-chloride'],'muoi an':['local:sodium-chloride'],'nuoc muoi':['mix:nuoc-muoi'],
 'duong':['local:sucrose','local:glucose','local:fructose'],'duong mia':['local:sucrose'],'duong nho':['local:glucose'],'giam':['mix:giam','local:acetic-acid'],'con':['local:ethanol'],'ruou':['local:ethanol'],
 'xang':['mix:xang','local:octane'],'gas':['mix:gas','local:propane','local:butane'],'bat lua':['local:butane'],'khi thien nhien':['local:methane'],'biogas':['local:methane'],
 'da voi':['local:calcium-carbonate'],'voi song':['local:calcium-oxide'],'voi toi':['local:calcium-hydroxide'],'nuoc voi':['mix:nuoc-voi-trong','local:calcium-hydroxide'],'nuoc voi trong':['mix:nuoc-voi-trong'],
 'thuoc tim':['local:potassium-permanganate'],'baking soda':['local:sodium-bicarbonate'],'bot no':['local:sodium-bicarbonate'],'xut':['local:sodium-hydroxide'],'soda':['local:sodium-carbonate'],
 'oxy gia':['local:hydrogen-peroxide'],'khi cuoi':['local:dinitrogen-monoxide'],'phan dam':['local:urea','local:ammonium-nitrate'],'cat':['local:silicon-dioxide'],'thuy tinh':['local:silicon-dioxide'],'gi sat':['local:iron-iii-oxide'],
 'than':['local:carbon'],'kim cuong':['local:carbon'],'than chi':['local:carbon'],'thuy ngan':['local:mercury'],'vang':['local:gold'],'bac':['local:silver'],'sat':['local:iron'],'dong':['local:copper'],'nhom':['local:aluminium'],
 'kim loai':['local:sodium','local:potassium','local:magnesium','local:calcium','local:aluminium','local:iron','local:copper','local:zinc','local:silver','local:gold','local:mercury'],
 'axit':['local:hydrochloric-acid','local:sulfuric-acid','local:nitric-acid','local:acetic-acid','local:phosphoric-acid','local:carbonic-acid'],'acid':['local:hydrochloric-acid','local:sulfuric-acid','local:nitric-acid','local:acetic-acid'],
 'bazo':['local:sodium-hydroxide','local:potassium-hydroxide','local:calcium-hydroxide','local:copper-ii-hydroxide','local:iron-iii-hydroxide'],'kiem':['local:sodium-hydroxide','local:potassium-hydroxide'],
 'khi':['local:hydrogen','local:oxygen','local:nitrogen','local:carbon-dioxide','local:chlorine','local:methane','local:ammonia','mix:khong-khi'],'khi doc':['local:carbon-monoxide','local:chlorine','local:hydrogen-sulfide','local:sulfur-dioxide','local:nitrogen-dioxide','local:ammonia'],
 'khi hiem':['local:helium','local:neon','local:argon'],'nhien lieu':['local:methane','local:propane','local:butane','local:octane','local:ethanol','local:hydrogen','mix:xang','mix:gas'],
 'nhua':['local:polyethylene','local:polypropylene','local:polyvinyl-chloride','local:polystyrene'],'tui nilon':['local:polyethylene'],'xop':['local:polystyrene'],'cao su':['local:natural-rubber'],'tinh bot':['local:starch'],'giay':['local:cellulose'],'bong':['local:cellulose'],
 'thuoc':['local:aspirin','local:paracetamol'],'ca phe':['local:caffeine'],'vitamin':['local:ascorbic-acid','local:retinol'],'chat beo':['local:tripalmitin'],'dau an':['local:tripalmitin','local:oleic-acid'],'bot ngot':['local:glutamic-acid'],
 'thuoc no':['@expl'],'chat no':['@expl']};
const aliasIds=q=>{const f=fold(q);return ALIAS[f]||null};
/* hỗn hợp quen thuộc (không phải một chất) */
const MIX={'mix:khong-khi':{name:'Không khí',f:'N₂ + O₂ + …',st:'k',parts:[['local:nitrogen','≈ 78 %'],['local:oxygen','≈ 21 %'],['local:argon','≈ 0,9 %'],['local:carbon-dioxide','≈ 0,04 %']],d:'Hỗn hợp khí; thành phần chính là nitrogen và oxygen, có thêm hơi nước, khí hiếm, carbon dioxide.'},
 'mix:nuoc-muoi':{name:'Nước muối (dung dịch NaCl)',f:'NaCl + H₂O',st:'l',parts:[['local:sodium-chloride','chất tan'],['local:water','dung môi']],d:'Dung dịch muối ăn trong nước; dẫn điện được vì có ion Na⁺ và Cl⁻.'},
 'mix:giam':{name:'Giấm ăn',f:'CH₃COOH + H₂O',st:'l',parts:[['local:acetic-acid','≈ 2 – 5 %'],['local:water','phần còn lại']],d:'Dung dịch acetic acid loãng.'},
 'mix:xang':{name:'Xăng',f:'≈ C₅ – C₁₂',st:'l',parts:[['local:octane','đại diện'],['local:toluene','một phần']],d:'Hỗn hợp nhiều hydrocarbon; trong trò chơi dùng octane làm đại diện.'},
 'mix:gas':{name:'Khí gas (LPG)',f:'C₃H₈ + C₄H₁₀',st:'k',parts:[['local:propane',''],['local:butane','']],d:'Khí dầu mỏ hóa lỏng: chủ yếu propane và butane, nén thành lỏng trong bình.'},
 'mix:nuoc-voi-trong':{name:'Nước vôi trong',f:'Ca(OH)₂ + H₂O',st:'l',parts:[['local:calcium-hydroxide','chất tan'],['local:water','dung môi']],d:'Dung dịch Ca(OH)₂ trong suốt; bị vẩn đục khi gặp CO₂.'}};

/* ---------- tìm kiếm theo thứ tự ưu tiên ---------- */
function rank(list,q){const al=aliasIds(q)||[],fq=fold(q),a=looksF(q)?parseF(q):null,s=a&&sig(a);const out=[];
 for(const r of list){let sc=0;if(s&&r._sig===s)sc=100;else if(isKey(q)&&r.identifiers.inchikey===q)sc=100;else if(/^\d+$/.test(q)&&String(r.identifiers.pubchem_cid)===q)sc=100;
  else{const nm=fold(r.name),vi=fold(r.name_vi);if(nm===fq||vi===fq)sc=90;else if(nm.startsWith(fq)||vi.startsWith(fq))sc=70;else if(fq.length>1&&r._f.includes(fq))sc=fq.length>2?45:25}
  const ai=al.indexOf(r.id);if(ai>=0)sc=Math.max(sc,120-ai);
  if(sc)out.push([sc,r])}
 return out.sort((x,y)=>y[0]-x[0]||(x[1].properties.molecular_weight||1e9)-(y[1].properties.molecular_weight||1e9)).map(x=>x[1])}
const dedupe=L=>{const ids=new Set(),keys=new Map();const out=[];for(const r of L){if(ids.has(r.id))continue;ids.add(r.id);const k=r.identifiers.inchikey;
 if(k&&keys.has(k)){const h=keys.get(k);if(h._src==='local'&&!h.identifiers.pubchem_cid&&r.identifiers.pubchem_cid){h.identifiers=Object.assign({},h.identifiers,{pubchem_cid:r.identifiers.pubchem_cid});h._linked=true}if(r._src!=='local')continue}
 if(k&&!keys.has(k))keys.set(k,r);out.push(r)}return out};
async function cached(){return(await IDB.all('records')).map(r=>clean(r,'cache')).filter(Boolean)}
async function savedList(){return(await IDB.all('saved')).map(r=>clean(r,'saved')).filter(Boolean).sort((a,b)=>(b.saved_at||'').localeCompare(a.saved_at||''))}
async function pcSearch(q){if(/^\d+$/.test(q))return pc.byCID(q);if(isKey(q))return pc.byKey(q);if(looksF(q))return pc.byFormula(hill(parseF(q)));if(looksSmiles(q))return pc.bySmiles(q);return pc.byName(q)}
async function findById(id){if(byId.has(id))return byId.get(id);let r=await IDB.get('saved',id);if(r)return clean(r,'saved');r=await IDB.get('records',id);if(r)return clean(r,'cache');
 const m=/^pubchem:(\d+)$/.exec(id);if(m){const L=await pc.byCID(m[1]);return L[0]||null}return null}

/* ---------- giao diện chung ---------- */
const SRCN={local:['Nội bộ','sl'],cache:['Đã tra (lưu đệm)','sc'],saved:['Kho của tôi','ss'],pubchem:['PubChem','sp']};
const atomsBalls=a=>{if(!a)return'';const L=[];for(const k of Object.keys(a))for(let i=0;i<Math.min(a[k],6);i++)L.push(k);const sh=L.slice(0,12);return `<span class="cb-balls">${sh.map(x=>`<i style="background:${MAU[x]||'#8a8f98'};color:${ink(x)}">${sh.length<=6?x:''}</i>`).join('')}</span>`};
const fDisp=r=>r.formula_display?esc(r.formula_display):fH(r.formula||'?');
const card=(r,act='')=>{const hz=hazard(r);const [sn,sc]=SRCN[r._src]||SRCN.local;
 return `<button type="button" class="cbr${hz?' hz':''}" data-open="${esc(r.id)}" ${act}>${atomsBalls(r._a)}<span class="cbr-t"><b>${esc(r.name_vi||r.name)}</b>${r.name_vi&&r.name_vi!==r.name?`<small>${esc(r.name)}</small>`:''}</span><span class="cbr-f">${fDisp(r)}</span><span class="cbr-m">${r.properties.molecular_weight?esc(r.properties.molecular_weight)+' g/mol':''}</span><span class="cbadge ${sc}">${hz?'⚠ Nguy hiểm':sn}</span></button>`};

/* ================= KHO HÓA CHẤT ================= */
const css=`
.kho-s{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.kho-s input{flex:1 1 240px;min-width:0;font:inherit;padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
.kho-s input:focus{outline:2px solid var(--acc);outline-offset:1px}
.kho-st{font-size:14px;color:var(--mut);margin:4px 0 10px;min-height:1.4em}.kho-st b{color:var(--ink)}
.kho-net{font-size:14px;padding:10px 14px;border-radius:12px;background:var(--tint);margin:10px 0}
.cbl{display:grid;gap:8px;margin:8px 0 18px}
.cbr{display:grid;grid-template-columns:auto 1fr auto auto auto;gap:10px;align-items:center;text-align:left;font:inherit;color:inherit;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg);cursor:pointer}
.cbr:hover{border-color:var(--acc)}.cbr-t b{display:block;line-height:1.3}.cbr-t small{color:var(--mut);font-size:13px}.cbr-f{font-weight:700;white-space:nowrap}.cbr-m{font-size:13px;color:var(--mut);white-space:nowrap}
.cbr.hz{border-color:#c0392b80}
.cbadge{font-size:12px;padding:2px 8px;border-radius:99px;white-space:nowrap;background:var(--tint)}.cbadge.sp{background:#2f6fd81f;color:light-dark(#1f4fa0,#9cc0ff)}.cbadge.ss{background:#e8b74033;color:var(--accInk)}.cbadge.sc{background:#7d8ca326}
.cbr.hz .cbadge{background:#c0392b26;color:light-dark(#9b2c1f,#ffb1a6)}
.cb-balls{display:inline-flex;flex-wrap:wrap;gap:2px;max-width:76px}.cb-balls i{width:16px;height:16px;border-radius:50%;font:700 9px/16px system-ui;text-align:center;font-style:normal;box-shadow:inset -2px -2px 3px #0003}
@media(max-width:600px){.cbr{grid-template-columns:auto 1fr auto}.cbr-m{display:none}.cbadge{grid-column:2/4;justify-self:start}}
.kct{overflow:hidden;border:1px solid var(--line);border-radius:16px;padding:16px 18px;margin:14px 0;scroll-margin-top:80px}
.kct h2{margin:0 0 2px;font-size:22px}.kct .sub{color:var(--mut);margin:0 0 10px}
.kgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}@media(max-width:700px){.kgrid{grid-template-columns:1fr}}
.kprops{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:14px;margin:0}.kprops dt{color:var(--mut)}.kprops dd{margin:0;min-width:0;overflow-wrap:anywhere}.kprops code{font-size:13px}
.k2d{background:light-dark(#fff,#0f1a14);border:1px solid var(--line);border-radius:12px;min-height:120px;display:grid;place-items:center;overflow:hidden}
.k3d{position:relative;max-width:100%;height:300px;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-top:8px}
.klab{font-size:12.5px;color:var(--mut);margin:6px 0 0}
.kwarn{padding:10px 14px;border-radius:12px;background:#c0392b1f;border:1px solid #c0392b55;margin:10px 0;font-size:14.5px}
.ksafe{padding:8px 12px;border-radius:10px;background:#e8b74026;font-size:14px;margin:8px 0}
.labtg{display:flex;gap:8px;align-items:flex-start;font-size:14px;padding:10px 14px;border-radius:12px;border:1px dashed #c0392b88;margin:10px 0;cursor:pointer}.labtg input{margin-top:4px;accent-color:#c0392b}
.kbtns{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 0}
.kghs ul{margin:6px 0;padding-left:20px;font-size:14px}
.ksec{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-top:22px}.ksec h3{margin:0}
.krec{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
/* bàn ghép */
.cf{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:16px;margin-top:14px}@media(max-width:820px){.cf{grid-template-columns:1fr}}
.cf section{border:1px solid var(--line);border-radius:16px;padding:14px}
.cf h3{margin:0 0 8px;font-size:16px}
.elg{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:6px}
.elb{aspect-ratio:1;border:0;border-radius:12px;font:700 16px system-ui;cursor:pointer;box-shadow:inset -3px -3px 6px #0003;display:grid;place-items:center;line-height:1}
.elb small{display:block;font:500 8.5px system-ui;opacity:.85;margin-top:1px}
.elb:active{transform:scale(.94)}
.cmine{display:flex;flex-wrap:wrap;gap:6px;max-height:300px;overflow:auto;margin-top:6px}
.mch{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:99px;border:1px solid var(--line);background:var(--soft);font:inherit;font-size:14px;color:inherit;cursor:pointer}
.mch:hover{border-color:var(--acc)}.mch b{font-weight:700}.mch.new{border-color:var(--acc);box-shadow:0 0 0 2px #e8b74055}
.bench{min-height:96px;border:2px dashed var(--line);border-radius:14px;padding:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}
.bench .note{margin:0}
.bit{display:inline-flex;align-items:center;gap:6px;padding:6px 8px 6px 10px;border-radius:12px;background:var(--tint);border:1px solid var(--line);font:inherit;color:inherit;cursor:pointer}
.bit span{opacity:.6}.bplus{opacity:.5;font-weight:700}
.bsum{margin:10px 0 0;font-size:15px;text-align:center}.bsum b{font-size:20px}
.ctools{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
.cact{display:flex;gap:8px;flex-wrap:wrap}
.cres{margin-top:12px}.cres:empty{display:none}
.cres .box{padding:12px 14px;border-radius:14px;border:1px solid var(--line)}.cres .ok{border-color:#2c9c6a88;background:#2c9c6a14}.cres .warn{border-color:#e8b74088;background:#e8b7401a}.cres .bad{border-color:#c0392b66;background:#c0392b12}
.disc{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:12px;border-radius:14px;background:linear-gradient(120deg,#16324a,#1c3528);color:#fff;margin:8px 0}
.disc b{font-size:20px}.disc em{font-style:normal;color:var(--acc);font-weight:700;display:block}
.eqbal{font-size:18px;font-weight:600;margin:6px 0;overflow-x:auto}
.balin{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.balin input{flex:1 1 220px;min-width:0;font:inherit;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--soft);color:var(--ink)}
.pct{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center;font-size:14px}.pct i{display:block;height:8px;border-radius:4px;background:var(--acc)}
`;
document.head.insertAdjacentHTML('beforeend',`<style id="hoachat-css">${css}</style>`);

const nLocal=LOCAL.length;
$('main').insertAdjacentHTML('beforeend',`<div class="view s detail" id="kho-hoa-chat" data-tab="hoa-hoc" data-cat="KHTN · Kho hóa chất">
<a class="back" href="#hoa-hoc">← KHTN</a>
<div class="dh"><div class="eyebrow">Kho kiến thức hóa học · dữ liệu nội bộ + PubChem</div><h1>Kho hóa chất</h1>
<p class="note" style="margin-top:6px">Gõ tên (Việt hoặc Anh), công thức (H2SO4), số CID, InChIKey hoặc SMILES. Trang tìm theo thứ tự: <b>${nLocal} chất nội bộ</b> → các chất đã tra trước đó → <b>PubChem</b> (cơ sở dữ liệu hóa học mở của Thư viện Y khoa Quốc gia Hoa Kỳ, cần mạng). PubChem dùng tên tiếng Anh.</p></div>
<div id="kho-net" class="kho-net" ${inClaude?'':'hidden'}>${inClaude?'Bạn đang xem trong Claude: trình xem chặn kết nối tới trang khác nên <b>chưa tra được PubChem</b> ở đây. Dữ liệu nội bộ, kho đã lưu và trò ghép vẫn chạy. Mở bản file <b>so-on-tap.html</b> hoặc trang GitHub Pages để tra trực tuyến.':''}</div>
<label class="labtg"><input type="checkbox" class="labck" ${LAB?'checked':''}> <b>Chế độ thử nghiệm</b> – cho phép cả chất nổ hiện ra, lưu và ghép (chỉ để học; chất độc chiến tranh vẫn bị chặn)</label>
<form class="kho-s" id="kho-f" role="search"><input id="kho-q" type="search" placeholder="vd: caffeine, muối ăn, C6H12O6, 2244…" autocomplete="off" aria-label="Tìm hóa chất"><button class="btn" type="submit">Tìm (cả PubChem)</button></form>
<div class="kho-st" id="kho-st" aria-live="polite"></div>
<div class="cbl" id="kho-r"></div>
<div id="kho-ct"></div>
<div class="ksec"><h3>Kho của tôi <span class="note" id="kho-sn"></span></h3><span class="kbtns" style="margin:0"><button class="btn sm ghost" type="button" id="kho-exp">Xuất JSON</button><label class="btn sm ghost" style="cursor:pointer">Nhập JSON<input type="file" id="kho-imp" accept="application/json,.json" hidden></label><button class="btn sm ghost" type="button" id="kho-clr">Xóa bộ nhớ đệm</button></span></div>
<div class="cbl" id="kho-saved"></div>
<div class="ksec"><h3>Tìm gần đây</h3></div><div class="krec" id="kho-recent"></div>
<div class="ksec"><h3>Duyệt theo nhóm</h3></div>
<div class="krec">${DBD.index.files.map(f=>`<button type="button" class="chip" data-kcat="${esc(f.category)}">${esc(f.title)} (${f.count})</button>`).join('')}</div>
<p class="note" style="margin-top:18px">Nguồn: dữ liệu nội bộ do Sổ ôn tập soạn (công thức, khối lượng mol tính bằng RDKit từ SMILES); dữ liệu trực tuyến từ <a href="https://pubchem.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubChem</a> (PUG REST). Kho không chứa “mọi chất trên đời”; một SMILES hợp lệ không chứng minh chất đó bền hay đã được điều chế. Cấu trúc 2D vẽ bằng SmilesDrawer, 3D bằng 3Dmol.js từ dữ liệu PubChem.</p>
</div>`);
const catFile=new Map();DBD.records.forEach(r=>{});// giữ chỗ
// gán nhóm theo thứ tự tệp trong index
{let i=0;for(const f of DBD.index.files){for(let j=0;j<f.count;j++)catFile.set(LOCAL[i+j].id,f.category);i+=f.count}}

let cur=null;
const st=h=>{$('#kho-st').innerHTML=h};
const showNet=h=>{const n=$('#kho-net');n.hidden=false;n.innerHTML=h};
let tLocal=0,tPC=0,qSeq=0;
async function doSearch(q,{force=false}={}){q=q.trim();const my=++qSeq;clearTimeout(tPC);
 if(!q){$('#kho-r').innerHTML='';st('');return}
 const loc=rank(LOCAL,q),cac=rank(await cached(),q),sav=rank(await savedList(),q);if(my!==qSeq)return;
 let L=dedupe([...loc,...sav,...cac]);render(L,q);
 const ascii=/^[\x20-\x7e]+$/.test(q);
 if(!ascii&&!force){st(`<b>${L.length}</b> kết quả nội bộ.${L.length?'':' PubChem chỉ hiểu tên tiếng Anh – thử “water”, “glucose”…'}`);return}
 if(!force&&(L.length>=5||q.length<3))return;
 const go=async()=>{if(my!==qSeq)return;st(`${L.length?`<b>${L.length}</b> kết quả nội bộ · `:''}Đang tra PubChem…`);
  try{const R=await pcSearch(q);if(my!==qSeq)return;L=dedupe([...L,...R]);render(L,q);st(`<b>${L.length}</b> kết quả (${R.length} từ PubChem).`);addRecent(q)}
  catch(e){if(my!==qSeq)return;if(e.kind==='network'){showNet(netMsg(e))}st(`<b>${L.length}</b> kết quả nội bộ. ${e.kind==='notfound'?'PubChem không có kết quả cho từ khóa này.':netMsg(e)}`)}};
 if(force)go();else{st(`<b>${L.length}</b> kết quả nội bộ…`);tPC=setTimeout(go,700)}}
function render(L,q){$('#kho-r').innerHTML=L.length?L.slice(0,40).map(r=>card(r)).join(''):'<p class="note">Không có trong dữ liệu nội bộ.</p>';if(L.length)st(`<b>${L.length}</b> kết quả.`)}
async function addRecent(q){await IDB.put('recent',{q,at:Date.now()});const R=(await IDB.all('recent')).sort((a,b)=>b.at-a.at);for(const x of R.slice(15))await IDB.del('recent',x.q);drawRecent()}
async function drawRecent(){const R=(await IDB.all('recent')).sort((a,b)=>b.at-a.at).slice(0,15);$('#kho-recent').innerHTML=R.length?R.map(x=>`<button type="button" class="chip" data-q="${esc(x.q)}">${esc(x.q)}</button>`).join(''):'<span class="note">Chưa có.</span>'}
async function drawSaved(){const L=await savedList();$('#kho-sn').textContent=L.length?`(${L.length})`:'';$('#kho-saved').innerHTML=L.length?L.map(r=>card(r)).join(''):'<p class="note">Chưa lưu chất nào. Mở một chất rồi bấm “Lưu vào kho”, hoặc khám phá chất mới ở bàn ghép.</p>';drawMine()}

async function openRec(id,scroll=true){let r;try{r=await findById(id)}catch(e){$('#kho-ct').innerHTML=`<div class="kct"><p>${netMsg(e)}</p></div>`;return}
 if(!r){$('#kho-ct').innerHTML='<div class="kct"><p>Không tìm thấy bản ghi.</p></div>';return}
 cur=r;const hk=hazard(r),hz=blocked(r);const I=r.identifiers,P=r.properties,E=r.educational,SR=r.source;const isSaved=!!(await IDB.get('saved',r.id));
 const smi=I.isomeric_smiles||I.canonical_smiles||(r.polymer&&r.polymer.monomer_smiles);
 const row=(k,v)=>v==null||v===''?'':`<dt>${k}</dt><dd>${v}</dd>`;
 const ver={'rdkit-computed':'tính bằng RDKit từ SMILES do Sổ ôn tập soạn','curated':'do Sổ ôn tập soạn','pubchem':'lấy trực tiếp từ PubChem','unverified':'chưa xác minh'}[SR.verified]||SR.verified||'';
 $('#kho-ct').innerHTML=`<article class="kct" id="kho-card">
 <h2>${esc(r.name_vi||r.name)} <span style="font-weight:600">· ${fDisp(r)}</span></h2><p class="sub">${esc(r.name)}${r.iupac&&r.iupac!==r.name?' · IUPAC: '+esc(r.iupac):''}</p>
 ${hk==='cw'?`<div class="kwarn">⚠ ${HZCW}</div>`:hz?`<div class="kwarn">⚠ ${HZMSG} Bật <b>Chế độ thử nghiệm</b> ở đầu trang để xem cấu trúc.</div>`:hk?`<div class="kwarn">⚠ ${HZLAB}</div>`:''}
 ${E.safety?`<div class="ksafe">⚠ ${esc(E.safety)}</div>`:''}
 <div class="kgrid"><div>
 ${E.description?`<p style="margin-top:0">${esc(E.description)}</p>`:''}
 <dl class="kprops">${row('Công thức',r.formula?fH(r.formula):null)}${row('Khối lượng mol',P.molecular_weight!=null?esc(P.molecular_weight)+' g/mol':(r.entity_type==='polymer'?'không xác định (phụ thuộc n)':null))}${row('Điện tích',P.formal_charge)}${row('Số nguyên tử',P.atom_count)}${row('Loại',esc(r.entity_type)+(r.entity_type==='ionic_compound'?' – ở thể rắn là tinh thể ion, không phải phân tử riêng lẻ':''))}${row('Phân loại',r.classification.length?esc(r.classification.join(', ')):null)}
 ${hz?'':row('SMILES',smi?`<code>${esc(smi)}</code>`:null)}${row('InChIKey',I.inchikey?`<code>${esc(I.inchikey)}</code>`:null)}${row('PubChem CID',I.pubchem_cid?`<a href="https://pubchem.ncbi.nlm.nih.gov/compound/${esc(I.pubchem_cid)}" target="_blank" rel="noopener">${esc(I.pubchem_cid)}</a>${r._linked?' <span class="note">(khớp InChIKey với PubChem)</span>':''}`:'chưa có (dữ liệu nội bộ)')}
 ${row('Nguồn',`${esc(SR.provider||'')}${ver?' – '+esc(ver):''}${SR.retrieved_at?' · '+esc(String(SR.retrieved_at).slice(0,10)):''}${SR.source_url?` · <a href="${esc(SR.source_url)}" target="_blank" rel="noopener">mở trên PubChem</a>`:''}`)}</dl>
 </div><div>${hz?'':`<div class="k2d" id="k2d">${smi?'<p class="note">Đang vẽ…</p>':'<p class="note">Không có SMILES để vẽ.</p>'}</div><p class="klab">Cấu trúc 2D vẽ tự động từ SMILES (biểu diễn tính toán, không phải ảnh chụp).${r.polymer?' Với polymer: hình là monomer.':''}</p>
 <div id="k3dw"></div>`}</div></div>
 <div class="kbtns">${hz?'':`${isSaved?`<button class="btn sm ghost" type="button" data-unsave="${esc(r.id)}">Bỏ khỏi kho</button>`:`<button class="btn sm" type="button" data-save="${esc(r.id)}">Lưu vào kho</button>`}${r._a?`<button class="btn sm ghost" type="button" data-bench="${esc(r.id)}">Cho lên bàn ghép</button>`:''}${I.pubchem_cid?`<button class="btn sm ghost" type="button" id="k3db">Xem 3D (PubChem)</button>`:''}`}${I.pubchem_cid?`<button class="btn sm ghost" type="button" id="kghsb">Phân loại an toàn GHS</button>`:''}${!I.pubchem_cid&&r._src==='local'&&!hz?`<button class="btn sm ghost" type="button" id="kfind">Tìm bản ghi PubChem</button>`:''}</div>
 <div class="kghs" id="kghs"></div></article>`;
 if(!hz&&smi)draw2D($('#k2d'),smi);
 if(scroll)requestAnimationFrame(()=>$('#kho-card').scrollIntoView({block:'start',behavior:'smooth'}))}

async function save(r,extra={}){if(!r||blocked(r))return false;const o=strip(Object.assign({},r,extra,{saved_at:new Date().toISOString()}));const ok=clean(o,'saved');if(!ok)return false;await IDB.put('saved',strip(ok));return true}

$('#kho-f').addEventListener('submit',e=>{e.preventDefault();doSearch($('#kho-q').value,{force:true})});
$('#kho-q').addEventListener('input',()=>{clearTimeout(tLocal);tLocal=setTimeout(()=>doSearch($('#kho-q').value),180)});
$('#kho-hoa-chat').addEventListener('click',async e=>{
 const o=e.target.closest('[data-open]');if(o){openRec(o.dataset.open);return}
 const q=e.target.closest('[data-q]');if(q){$('#kho-q').value=q.dataset.q;doSearch(q.dataset.q,{force:true});return}
 const c=e.target.closest("[data-kcat]");if(c){const L=LOCAL.filter(r=>catFile.get(r.id)===c.dataset.kcat);$('#kho-q').value='';$('#kho-r').innerHTML=L.map(r=>card(r)).join('');st(`<b>${L.length}</b> chất trong nhóm.`);$('#kho-r').scrollIntoView({block:'start',behavior:'smooth'});return}
 const s=e.target.closest('[data-save]');if(s){if(await save(cur)){await drawSaved();openRec(cur.id,false)}return}
 const u=e.target.closest('[data-unsave]');if(u){await IDB.del('saved',u.dataset.unsave);await drawSaved();openRec(cur.id,false);return}
 const b=e.target.closest('[data-bench]');if(b){benchAdd({rec:cur});location.hash='khtn-craft';return}
 if(e.target.closest('#kfind')){const w=$('#kghs');w.innerHTML='<p class="note">Đang tra PubChem…</p>';try{const k=cur.identifiers.inchikey;const L=k?await pc.byKey(k):await pc.byName(cur.name);w.innerHTML=L.length?`<p>Bản ghi PubChem tương ứng:</p><div class="cbl">${L.slice(0,3).map(r=>card(r)).join('')}</div>`:'<p class="note">Không thấy.</p>'}catch(er){w.innerHTML=`<p class="note">${netMsg(er)}</p>`}return}
 if(e.target.closest('#kghsb')){const w=$('#kghs');w.innerHTML='<p class="note">Đang lấy phân loại GHS từ PubChem…</p>';try{const g=await pc.ghs(cur.identifiers.pubchem_cid);
   w.innerHTML=(g.signal.length||g.h.length)?`<div class="ksafe"><b>Phân loại GHS (PubChem):</b> ${g.signal.map(esc).join(' / ')}${g.picto.length?'<br>Biểu tượng: '+g.picto.map(esc).join(', '):''}<ul>${g.h.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><span class="note">Chỉ là thông tin phân loại nguy hiểm, tổng hợp từ các nguồn trên PubChem.</span></div>`:'<p class="note">PubChem không có phân loại GHS cho chất này.</p>'}
  catch(er){w.innerHTML=`<p class="note">${er.kind==='notfound'?'PubChem không có phân loại GHS cho chất này.':netMsg(er)}</p>`}return}
 if(e.target.closest('#k3db')){const w=$('#k3dw');w.innerHTML='<p class="note">Đang tải cấu hình 3D từ PubChem…</p>';try{const sdf=await pc.sdf3d(cur.identifiers.pubchem_cid);await lib('m3');
   w.innerHTML='<div class="k3d" id="k3d"></div><p class="klab">Cấu hình 3D do PubChem tính toán (mô hình cấu dạng, không phải cấu trúc tinh thể đo thực nghiệm). Kéo để xoay, chụm để phóng to.</p>';
   const v=window.$3Dmol.createViewer($('#k3d'),{backgroundColor:dark()?'#0f1a14':'white'});v.addModel(sdf,'sdf');v.setStyle({},{stick:{radius:.16},sphere:{scale:.28}});v.zoomTo();v.render()}
  catch(er){w.innerHTML=`<p class="note">${er.kind==='notfound'?'PubChem không có cấu hình 3D cho chất này (thường gặp với muối, phức chất, phân tử rất lớn). Trang không tự tạo tọa độ 3D.':netMsg(er)}</p>`}return}
 if(e.target.closest('#kho-clr')){await IDB.clear('records');await IDB.clear('recent');drawRecent();st('Đã xóa bộ nhớ đệm PubChem và lịch sử tìm (kho đã lưu giữ nguyên).');return}
 if(e.target.closest('#kho-exp')){const L=(await IDB.all('saved'));const blob=new Blob([JSON.stringify({format:'learning-chem-export',version:1,exported_at:new Date().toISOString(),records:L},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kho-hoa-chat.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);return}
});
$('#kho-imp').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>5e6)return st('Tệp quá lớn (tối đa 5 MB).');
 let j;try{j=JSON.parse(await f.text())}catch(er){return st('Tệp không phải JSON hợp lệ.')}
 const L=Array.isArray(j)?j:(j&&Array.isArray(j.records)?j.records:null);if(!L)return st('Không thấy danh sách “records” trong tệp.');
 let ok=0,bad=0,hz=0;for(const x of L.slice(0,2000)){const r=clean(x,'saved');if(!r){bad++;continue}if(blocked(r)){hz++;continue}await IDB.put('saved',strip(r));ok++}
 await drawSaved();st(`Đã nhập <b>${ok}</b> chất${bad?`, bỏ qua ${bad} bản ghi sai cấu trúc`:''}${hz?`, chặn ${hz} chất nguy hiểm`:''}.`)});

/* ================= GHÉP PHÂN TỬ VÔ HẠN ================= */
let bench=[];// {k, sym?|rec?, n}
const benchAtoms=()=>{const a={};for(const b of bench){const src=b.sym?{[b.sym]:1}:b.rec._a;for(const k in src)a[k]=(a[k]||0)+src[k]*b.n}return a};
const benchCount=()=>bench.reduce((s,b)=>s+b.n,0);
function benchAdd({sym,rec}){if(benchCount()>=40)return cres("<p>Bàn ghép đầy (tối đa 40 phần).</p>","warn");const k=sym?'el:'+sym:rec.id;const f=bench.find(b=>b.k===k);if(f)f.n++;else bench.push(sym?{k,sym,n:1}:{k,rec,n:1});drawBench()}
const cres=(h,c='')=>{$('#cres').innerHTML=h?`<div class="box ${c}">${h}</div>`:''};
$('main').insertAdjacentHTML('beforeend',`<div class="view s detail" id="khtn-craft" data-tab="hoa-hoc" data-cat="KHTN · Trò chơi">
<a class="back" href="#hoa-hoc">← KHTN</a>
<div class="dh"><div class="eyebrow">Trò chơi · kiểu Infinite Craft</div><h1>Ghép phân tử vô hạn</h1>
<p class="note" style="margin-top:6px">Ghép nguyên tố hoặc chất đã khám phá. Trang cộng số nguyên tử thành công thức, rồi tìm <b>chất có thật</b> mang công thức đó: trước trong ${nLocal} chất nội bộ, sau đó trên PubChem (cần mạng). Chọn một chất để khám phá và lưu vào kho, rồi đem ghép tiếp. Không tìm thấy thì trang nói thẳng, không bịa chất.</p>
<label class="labtg"><input type="checkbox" class="labck" ${LAB?'checked':''}> <b>Chế độ thử nghiệm</b> – cho phép cả chất nổ hiện ra, lưu và ghép (chỉ để học; chất độc chiến tranh vẫn bị chặn)</label>
<p class="note">Muốn làm phản ứng thật (đốt, điện phân, cắt natri…)? Xem <a href="#khtn-game">Phòng thí nghiệm ảo</a>.</p></div>
<div class="cf">
<section><h3>Nguyên tố</h3><div class="elg">${PAL.map(x=>`<button type="button" class="elb" data-el="${x}" style="background:${MAU[x]||'#8a8f98'};color:${ink(x)}" title="${esc(VN[x]||x)}">${x}<small>${AW[x]?AW[x].toFixed(AW[x]<10?2:1).replace('.',','):''}</small></button>`).join('')}</div>
<div class="balin" style="margin-top:10px"><input id="cel" placeholder="Nguyên tố khác (vd Mn, Cr)" maxlength="3" aria-label="Thêm nguyên tố bất kì"><button class="btn sm ghost" type="button" id="celb">Thêm</button></div>
<h3 style="margin-top:14px">Chất của tôi <span class="note" id="cmn"></span></h3><div class="cmine" id="cmine"></div>
<h3 style="margin-top:14px">Chất nội bộ gợi ý</h3><div class="cmine" id="csug"></div></section>
<section><h3>Bàn ghép</h3><div class="bench" id="bench"></div><div class="bsum" id="bsum"></div>
<div class="ctools" role="group" aria-label="Dụng cụ">${[['ghep','🔗 Ghép'],['dot','🔥 Đốt cháy (O₂)'],['tach','🔨 Phân tích'],['can','⚖️ Cân (M, %)'],['kinh','🔍 Kính lúp']].map(([k,n],i)=>`<button type="button" class="chip${i?'':' on'}" data-ct="${k}">${n}</button>`).join('')}</div>
<div class="cact"><button type="button" class="btn gbig" id="crun">Ghép!</button><button type="button" class="btn ghost" id="cclr">Dọn bàn</button></div>
<div class="cres" id="cres" aria-live="polite"></div>
<h3 style="margin-top:18px">⚖️ Cân bằng phương trình</h3><div class="balin"><input id="beq" placeholder="vd: Fe + O2 -> Fe3O4   hoặc   C3H8 + O2 = CO2 + H2O" aria-label="Phương trình cần cân bằng"><button class="btn sm" type="button" id="bgo">Cân bằng</button></div><div id="bout"></div></section>
</div></div>`);
let ctool='ghep';
const TN={ghep:'Ghép!',dot:'Đốt!',tach:'Phân tích!',can:'Cân!',kinh:'Soi!'};
function drawBench(){const B=$('#bench');B.innerHTML=bench.length?bench.map(b=>{const lab=b.sym?`<span style="color:${MAU[b.sym]}">●</span><b>${b.sym}</b>`:`${atomsBalls(b.rec._a)}<b>${fDisp(b.rec)}</b>`;return `<button type="button" class="bit" data-rmb="${esc(b.k)}" title="Bấm để bớt">${b.n>1?`<b>${b.n}×</b>`:''}${lab}<span>×</span></button>`}).join('<span class="bplus">+</span>'):'<p class="note">Bấm nguyên tố hoặc chất để đặt lên bàn.</p>';
 const a=benchAtoms();const m=mass(a);$('#bsum').innerHTML=bench.length?`= <b>${fH(hill(a))}</b>${m?` · M ≈ ${m} g/mol`:''}`:''}
async function drawMine(){const L=(await savedList()).filter(r=>r._a);$('#cmn').textContent=L.length?`(${L.length})`:'';
 $('#cmine').innerHTML=L.length?L.map(r=>`<button type="button" class="mch${r.discovered?' ':''}" data-mine="${esc(r.id)}" title="${esc(r.name)}">${atomsBalls(r._a)}<b>${fDisp(r)}</b><small>${esc(r.name_vi||r.name)}</small></button>`).join(''):'<p class="note">Chưa có – thử ghép 2 H + 1 O!</p>'}
const SUG=['local:water','local:carbon-dioxide','local:methane','local:ammonia','local:sodium-chloride','local:ethanol','local:glucose','local:acetic-acid','local:sulfuric-acid','local:benzene','local:ethylene','local:oxygen'];
$('#csug').innerHTML=SUG.filter(id=>byId.has(id)).map(id=>{const r=byId.get(id);return `<button type="button" class="mch" data-mine="${esc(id)}">${atomsBalls(r._a)}<b>${fDisp(r)}</b><small>${esc(r.name_vi)}</small></button>`}).join('');

async function candidates(a){const s=sig(a);let L=[...LOCAL.filter(r=>r._sig===s),...(await savedList()).filter(r=>r._sig===s),...(await cached()).filter(r=>r._sig===s)];L=dedupe(L);let err=null,pcN=0;
 try{const R=await pc.byFormula(hill(a));pcN=R.length;L=dedupe([...L,...R])}catch(e){err=e}
 const hz=L.filter(blocked).length;return{L:L.filter(r=>!blocked(r)),err,hz,pcN}}
function dbeNote(a){const ks=Object.keys(a);if(!ks.every(k=>VAL[k]))return'';let d=1;for(const k of ks)d+=a[k]*(VAL[k]-2)/2;
 if(d<0||d%1)return`<p class="note">Theo hóa trị thường gặp, công thức ${fH(hill(a))} không tạo được phân tử trung hòa với mọi electron đều ghép đôi (độ bất bão hòa = ${d}). Có thể chỉ tồn tại dạng gốc tự do, ion hoặc không tồn tại.</p>`;
 return`<p class="note">Độ bất bão hòa (số liên kết π + vòng) = ${d}. Hợp hóa trị không có nghĩa là chất chắc chắn tồn tại.</p>`}
async function runCraft(){const a=benchAtoms();if(!bench.length)return cres('<p>Bàn đang trống.</p>','');
 if(ctool==='can'){const m=mass(a);const tot=m||0;return cres(`<p><b>${fH(hill(a))}</b> · M ≈ ${m??'?'} g/mol</p>${m?`<div class="pct">${Object.keys(a).map(k=>{const p=AW[k]*a[k]/tot*100;return `<b>${k}</b><i style="width:${p.toFixed(1)}%;background:${MAU[k]||'var(--acc)'}"></i><span>${p.toFixed(2).replace('.',',')} %</span>`}).join('')}</div>`:''}`,'ok')}
 if(ctool==='tach'){const nb=[];for(const k in a)nb.push({k:'el:'+k,sym:k,n:a[k]});if(benchCount()===nb.reduce((s,b)=>s+b.n,0)&&bench.every(b=>b.sym))return cres('<p>Trên bàn chỉ còn nguyên tố – không phân tích thêm được.</p>','');if(nb.reduce((s,b)=>s+b.n,0)>40)return cres('<p>Chất quá lớn để tách thành từng nguyên tử trên bàn.</p>','warn');bench=nb;drawBench();return cres(`<p>Đã tách thành các nguyên tử: ${Object.keys(a).map(k=>`${a[k]} ${k}`).join(' + ')}. (Đây là phân tích thành phần nguyên tố, không phải một phản ứng thực tế.)</p>`,'ok')}
 if(ctool==='kinh'){const r=bench.length===1&&bench[0].rec;if(!r)return cres('<p>Đặt đúng <b>một</b> chất lên bàn để soi bằng kính lúp.</p>','warn');location.hash='kho-hoa-chat';openRec(r.id);return}
 if(ctool==='dot'){const ks=Object.keys(a);if(!ks.length||!ks.every(k=>'C H O N S'.split(' ').includes(k))||!(a.C||a.H||a.S))return cres('<p>Dụng cụ đốt cháy hỗ trợ chất chỉ gồm C, H, O, N, S (có C, H hoặc S).</p>','warn');
  if(ks.length===1&&ks[0]==='O')return cres('<p>Oxygen không tự cháy – nó duy trì sự cháy.</p>','warn');
  const f=hill(a);const prods=[a.C&&'CO2',a.H&&'H2O',a.N&&'N2',a.S&&'SO2'].filter(Boolean);const R=balance([f,'O2'],prods);
  if(!R)return cres(`<p>Không cân bằng được phương trình đốt cháy cho ${fH(f)}.</p>`,'bad');
  return cres(`<p><b>Phản ứng cháy hoàn toàn</b> (giả định đủ oxygen; sản phẩm theo quy ước SGK, N tạo N₂):</p><div class="eqbal">${eqH(R)}</div><p class="note">Ghi chú: phương trình chỉ cân bằng số nguyên tử; không có nghĩa là chất này dễ cháy hay an toàn để đốt.</p>`,'ok')}
 // ghép
 const f=hill(a);cres(`<p>Đang tìm chất có công thức <b>${fH(f)}</b>…</p>`,'');
 const {L,err,hz,pcN}=await candidates(a);
 if(!L.length){return cres(`<p><b>Chưa tìm thấy chất có thật nào</b> mang công thức ${fH(f)} ${err?'trong dữ liệu nội bộ':'trong dữ liệu nội bộ và PubChem'}.</p>${hz?`<p class="note">Có ${hz} chất trùng công thức thuộc nhóm nguy hiểm nên bị ẩn.${LAB?'':' Bật Chế độ thử nghiệm để xem chất nổ.'}</p>`:''}${err?`<p class="note">${netMsg(err)}</p>`:''}${dbeNote(a)}`,err?'warn':'bad')}
 cres(`<p>Tìm thấy <b>${L.length}</b> chất có thật mang công thức ${fH(f)}${pcN?` (${pcN} từ PubChem)`:''}${L.length>1?' – đây là các <b>đồng phân</b> hoặc dạng khác nhau của cùng công thức. Chọn một để khám phá':' – bấm để khám phá'}:</p><div class="cbl">${L.slice(0,15).map(r=>card(r).replace('data-open=','data-pick=')).join('')}</div>${hz?`<p class="note">Đã ẩn ${hz} chất thuộc nhóm nguy hiểm.${LAB?'':' Bật Chế độ thử nghiệm để xem chất nổ.'}</p>`:''}${err?`<p class="note">${netMsg(err)}</p>`:''}`,'ok');
 if(L.length===1&&L[0]._src==='local')discover(L[0])}
async function discover(r){if(blocked(r))return;const had=!!(await IDB.get('saved',r.id));const recipe=bench.map(b=>(b.n>1?b.n:'')+(b.sym||b.rec.formula_display||b.rec.formula)).join(' + ');
 if(!had)await save(r,{discovered:true,recipe});
 cres(`<div class="disc">${atomsBalls(r._a)}<div><b>${fDisp(r)} · ${esc(r.name_vi||r.name)}</b>${had?'<em>Đã có trong kho</em>':'<em>✨ Khám phá mới! Đã lưu vào kho.</em>'}${hazard(r)?'<em>⚠ Chất nổ – chỉ để học, không có hướng dẫn điều chế</em>':''}<small>${esc(recipe)}</small></div></div>${r.educational&&r.educational.description?`<p>${esc(r.educational.description)}</p>`:''}${r.educational&&r.educational.safety?`<p class="ksafe">⚠ ${esc(r.educational.safety)}</p>`:''}<p class="note">Nguồn: ${esc(r.source.provider)}${r.identifiers.pubchem_cid?' · CID '+esc(r.identifiers.pubchem_cid):''}. <a href="#kho-hoa-chat" data-look="${esc(r.id)}">Xem chi tiết trong Kho hóa chất →</a></p>`,'ok');
 bench=[];drawBench();await drawSaved()}
$('#khtn-craft').addEventListener('click',async e=>{
 const el=e.target.closest('[data-el]');if(el){benchAdd({sym:el.dataset.el});return}
 const mi=e.target.closest('[data-mine]');if(mi){const r=await findById(mi.dataset.mine);if(r&&r._a)benchAdd({rec:r});return}
 const rm=e.target.closest('[data-rmb]');if(rm){const b=bench.find(x=>x.k===rm.dataset.rmb);if(b&&--b.n<=0)bench=bench.filter(x=>x!==b);drawBench();return}
 const t=e.target.closest('[data-ct]');if(t){ctool=t.dataset.ct;$$('#khtn-craft [data-ct]').forEach(x=>x.classList.toggle('on',x===t));$('#crun').textContent=TN[ctool];return}
 const pk=e.target.closest('[data-pick]');if(pk){const id=pk.dataset.pick;const r=byId.get(id)||clean(await IDB.get('records',id),'cache')||clean(await IDB.get('saved',id),'saved');if(r)discover(r);return}
 const lk=e.target.closest('[data-look]');if(lk){openRec(lk.dataset.look);return}
 if(e.target.closest('#crun'))runCraft();else if(e.target.closest('#cclr')){bench=[];drawBench();cres('')}
 else if(e.target.closest('#celb')){const v=$('#cel').value.trim();const s=v.charAt(0).toUpperCase()+v.slice(1).toLowerCase();if(SYMSET.has(s)){benchAdd({sym:s});$('#cel').value=''}else cres(`<p>“${esc(v)}” không phải kí hiệu nguyên tố.</p>`,'warn')}
 else if(e.target.closest('#bgo'))doBal()});
$('#cel').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#celb').click()}});
$('#beq').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doBal()}});

/* ---------- cân bằng phương trình (đại số tuyến tính, số hữu tỉ) ---------- */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const fr=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return[n/g,d/g]};
const fsub=(a,b)=>fr(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),fmul=(a,b)=>fr(a[0]*b[0],a[1]*b[1]),fdiv=(a,b)=>fr(a[0]*b[1],a[1]*b[0]);
function balance(R,P){const sp=[...R,...P];const A=sp.map(parseF);if(A.some(x=>!x))return null;const els=[...new Set(A.flatMap(Object.keys))];
 const M=els.map(e=>sp.map((_,j)=>fr((A[j][e]||0)*(j<R.length?1:-1))));const n=sp.length;let r=0;const piv=[];
 for(let c=0;c<n&&r<M.length;c++){let p=M.findIndex((row,i)=>i>=r&&row[c][0]!==0);if(p<0)continue;[M[r],M[p]]=[M[p],M[r]];const pv=M[r][c];M[r]=M[r].map(x=>fdiv(x,pv));
  for(let i=0;i<M.length;i++)if(i!==r&&M[i][c][0]!==0){const f=M[i][c];M[i]=M[i].map((x,j)=>fsub(x,fmul(f,M[r][j])))}piv.push(c);r++}
 const free=[...Array(n).keys()].filter(c=>!piv.includes(c));if(free.length!==1)return null;
 const x=Array(n).fill(null);x[free[0]]=fr(1);piv.forEach((c,i)=>{x[c]=fr(-M[i][free[0]][0],M[i][free[0]][1])});
 const L=x.reduce((l,v)=>l*v[1]/gcd(l,v[1]),1);let co=x.map(v=>v[0]*L/v[1]);if(co.every(v=>v<0))co=co.map(v=>-v);if(co.some(v=>v<=0))return null;
 const g=co.reduce(gcd);co=co.map(v=>v/g);if(co.some(v=>v>1e6))return null;return{R,P,co}}
const eqH=({R,P,co})=>R.map((s,i)=>(co[i]>1?co[i]+' ':'')+fH(s)).join(' + ')+' → '+P.map((s,i)=>(co[R.length+i]>1?co[R.length+i]+' ':'')+fH(s)).join(' + ');
function doBal(){const v=unsub($('#beq').value).replace(/\s+/g,' ').trim();const out=$('#bout');if(!v)return out.innerHTML='';
 const sides=v.split(/\s*(?:->|→|=+>?|⟶)\s*/);if(sides.length!==2)return out.innerHTML='<p class="note">Viết dạng: chất + chất -> chất + chất.</p>';
 const sp=sides.map(s=>s.split(/\s+\+\s+|\s*\+\s*(?=[A-Z(\[])/).map(x=>x.trim().replace(/^\d+\s*(?=[A-Z(\[])/,'')).filter(Boolean));
 const badF=sp.flat().filter(x=>!parseF(x));if(badF.length)return out.innerHTML=`<p class="note">Không đọc được công thức: ${badF.map(esc).join(', ')}. Viết hoa đúng kí hiệu nguyên tố (vd: Fe, O2, H2SO4).</p>`;
 const R=balance(sp[0],sp[1]);out.innerHTML=R?`<div class="eqbal">${eqH(R)}</div><p class="note">Chỉ cân bằng số nguyên tử của mỗi nguyên tố; không kiểm tra phản ứng có xảy ra trong thực tế hay không.</p>`:'<p class="note">Không cân bằng được: phương trình thiếu/thừa nguyên tố ở một vế, hoặc có nhiều cách cân bằng (cần tách thành các phản ứng riêng).</p>'}

/* ---------- gộp 3 trò chơi vào một chỗ: “Trò chơi khám phá” ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.tcseg{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 4px;padding:4px 0 12px;border-bottom:1px solid var(--line)}
.tcseg a{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:12px;border:1px solid var(--line);text-decoration:none;color:inherit;font-weight:600;font-size:15px}
.tcseg a small{font-weight:500;color:var(--mut);font-size:12.5px}
.tcseg a[aria-current=true]{background:var(--board,#1c3528);color:#fff;border-color:transparent}.tcseg a[aria-current=true] small{color:#fffb}
.tcp{display:none}.tcp.on{display:block}.tcp .dh h1{font-size:26px}
@media(max-width:600px){.tcseg a{flex:1 1 auto;justify-content:center;padding:8px 10px;font-size:14px}.tcseg a small{display:none}}
</style>`);
const GAMES=[['khtn-game','🧪 Phòng thí nghiệm ảo','phản ứng thật'],['khtn-craft','🔗 Ghép phân tử vô hạn','kiểu Infinite Craft'],['kho-hoa-chat','📚 Kho hóa chất','tra cứu']];
let hub=$('#tro-choi');if(!hub){$('main').insertAdjacentHTML('beforeend','<div class="view" id="tro-choi"></div>');hub=$('#tro-choi')}
hub.innerHTML=`<div class="vh"><h1>Trò chơi khám phá</h1><p>Bốn trò chơi hóa học ở cùng một chỗ: làm phản ứng trong phòng thí nghiệm ảo, ghép tự do ra phân tử có thật, tra cứu mọi chất trong kho, và đem chất đã tìm ra đi đốt, ném, thả nước ở sân thử nghiệm. Các chất bạn khám phá được lưu lại và dùng chung giữa các trò.</p></div>
<nav class="tcseg" aria-label="Chọn trò chơi">${GAMES.map(([id,t,d])=>`<a href="#${id}" data-g="${id}">${t}<small>${d}</small></a>`).join('')}</nav><div id="tc-panels"></div>`;
for(const [id] of GAMES){const el=$('#'+id);if(!el)continue;el.classList.remove('view','detail','on');el.classList.add('tcp');el.dataset.tab='tro-choi';el.querySelector(':scope > a.back')?.remove();$('#tc-panels').appendChild(el)}
let curG='khtn-game';try{const v=localStorage.getItem('tlht-tc');if(v)curG=v}catch(e){}
function pickG(id){if(!document.getElementById(id)||!document.getElementById(id).classList.contains('tcp'))id='khtn-game';curG=id;$$('.tcp').forEach(p=>p.classList.toggle('on',p.id===id));$$('.tcseg a').forEach(a=>a.setAttribute('aria-current',String(a.dataset.g===id)));try{localStorage.setItem('tlht-tc',id)}catch(e){}}
function syncG(){const h=decodeURIComponent(location.hash.slice(1));if(!h)return;const el=document.getElementById(h);const p=el&&(el.classList.contains('tcp')?el:el.closest('.tcp'));
 if(p){pickG(p.id);if(p===el&&typeof show==='function'){show('tro-choi');requestAnimationFrame(()=>scrollTo(0,0))}}else if(h==='tro-choi')pickG(curG)}
addEventListener('hashchange',syncG);
$$('#hoa-hoc .gamecall').forEach(x=>x.remove());
const call=`<a class="gamecall" href="#tro-choi"><span class="gc-b">${['H','O','C','N','Na'].map(x=>`<i style="background:${MAU[x]};color:${ink(x)}">${x}</i>`).join('')}</span><span><b>Trò chơi khám phá</b><small>Phòng thí nghiệm ảo · Ghép phân tử vô hạn · Kho hóa chất · Sân thử nghiệm – làm phản ứng, ghép mọi phân tử có thật và lưu lại để dùng tiếp.</small></span><em>Chơi ngay →</em></a>`;
{const k=$('#hoa-hoc #khtn-cong-thuc');if(k)k.insertAdjacentHTML('afterend',call);else $('#hoa-hoc')?.insertAdjacentHTML('beforeend',call)}
$('#khtn-game .dh')?.insertAdjacentHTML('beforeend','<p class="note">Muốn ghép tự do mọi phân tử? Chuyển sang <a href="#khtn-craft">Ghép phân tử vô hạn</a>.</p>');
// sửa đường dẫn “← KHTN” và lời dẫn cũ trỏ sang trò khác
$$('#khtn-craft a[href="#khtn-game"]').forEach(a=>a.textContent='Phòng thí nghiệm ảo');
pickG(curG);

drawBench();drawSaved();drawRecent();
document.addEventListener('change',e=>{if(!e.target.classList||!e.target.classList.contains('labck'))return;LAB=e.target.checked;try{localStorage.setItem('tlht-chem-lab',LAB?'1':'0')}catch(er){}
 $$('.labck').forEach(x=>x.checked=LAB);if(cur)openRec(cur.id,false);if($('#kho-q').value)doSearch($('#kho-q').value)});
if(typeof route==='function'&&location.hash.length>1)route();syncG();
function addGame(id,t,d){const el=$('#'+id);if(!el)return;el.classList.remove('view','detail','on');el.classList.add('tcp');el.dataset.tab='tro-choi';$('#tc-panels').appendChild(el);
 $('.tcseg').insertAdjacentHTML('beforeend',`<a href="#${id}" data-g="${id}">${t}<small>${d}</small></a>`);let v='';try{v=localStorage.getItem('tlht-tc')||''}catch(e){}pickG(v===id?id:curG);syncG()}
window.HOACHAT={addGame,ALIAS,aliasIds,MIX,LOCAL,byId,savedList,findById,fDisp,fH,atomsBalls,eqH,MAU,ink,esc,fold,isLab:()=>LAB,save,parseF,hill,sig,mass,balance,hazard,blocked,clean,rank:(q)=>rank(LOCAL,q),IDB,NET};// để kiểm thử
})();

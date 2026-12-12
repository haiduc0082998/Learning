/* Learning 2.0 – SearchService (mục 8).
   - Chuẩn hóa tiếng Việt TỰ VIẾT (không giao cho thư viện): gập dấu từng kí tự, giữ nguyên độ dài để tô sáng đúng chỗ.
   - Khớp chính xác theo từ (mọi từ trong câu hỏi đều phải có), xếp hạng tiêu đề > thẻ > nội dung.
   - Gõ sai chính tả: từ không có ở đâu cả được thay bằng từ gần nhất (Damerau–Levenshtein) trong vốn từ tiêu đề + thẻ, rồi tìm lại chính xác.
   - Đã đo: ~700 mục, ~500 KB chữ, quét tuần tự < 1 ms → không cần thư viện chỉ mục (FlexSearch) hay Fuse.js. */
(function(g){'use strict';
const MAP=new Map();
function foldChar(c){let r=MAP.get(c);if(r!==undefined)return r;const d=c.normalize('NFD').replace(/[̀-ͯ]/g,'');r=c==='đ'||c==='Đ'?'d':(d[0]||' ').toLowerCase();if(!/[a-z0-9]/.test(r))r=/\p{L}/u.test(c)?'_':' ';MAP.set(c,r);return r}
// gập dấu từng kí tự (UTF-16) – độ dài giữ nguyên để vị trí khớp trên chuỗi gập = vị trí trên chuỗi gốc
function foldKeep(s){s=String(s??'');let o='';for(let i=0;i<s.length;i++){const c=s[i];const code=c.charCodeAt(0);if(code<128){o+=/[A-Za-z0-9]/.test(c)?c.toLowerCase():' ';continue}if(code>=0xD800&&code<=0xDBFF){o+='  ';i++;continue}if(code>=0x300&&code<=0x36f){o+=' ';continue}o+=foldChar(c)}return o}
const tokens=q=>[...new Set(foldKeep(String(q??'').normalize('NFC')).split(/\s+/).filter(Boolean))];
const short=s=>foldKeep(s).replace(/\s+/g,' ').trim();
function prepare(e){const title=String(e.title||'').normalize('NFC'),text=String(e.text||'').normalize('NFC'),tags=[...(e.tags||[]),e.cat||''].join(' · ');
 return Object.assign({},e,{title,text,_t:foldKeep(title),_x:foldKeep(text),_g:foldKeep(tags),_tn:short(title),_gn:short(tags)})}
const wordStart=(s,i)=>i===0||s[i-1]===' ';
function find(s,tok){const out=[];let i=s.indexOf(tok);while(i>=0&&out.length<50){if(wordStart(s,i))out.push(i);i=s.indexOf(tok,i+1)}return out}
// vị trí đầu tiên mà từ khớp ở ĐẦU một từ (tiếng Việt: khớp theo âm tiết, tránh “hia” khớp vào giữa “nghia”)
function wsAt(s,tok){let i=s.indexOf(tok);while(i>=0){if(wordStart(s,i))return i;i=s.indexOf(tok,i+1)}return -1}
function createIndex(entries=[]){const idx={entries:[],fuse:null,add(list){for(const e of list)this.entries.push(prepare(e));this.vocab=null;return this},
 replace(kind,list){this.entries=this.entries.filter(e=>e.kind!==kind);return this.add(list)}};return idx.add(entries)}
function snippet(e,toks,len=200){const at0=wsAt;const s=e._x;if(!s.trim())return{text:'',ranges:[]};let at=-1;
 const phrase=toks.join(' ');const p=new RegExp('(^| )'+toks.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s+'));const m=p.exec(s);if(m)m.index+=m[1].length;if(m)at=m.index;else for(const t of toks){const i=at0(s,t);if(i>=0&&(at<0||i<at))at=i}
 if(at<0)return{text:e.text.slice(0,len).trim()+(e.text.length>len?'…':''),ranges:[]};
 let a=Math.max(0,at-Math.round(len*.35)),b=Math.min(e.text.length,a+len);while(a>0&&s[a-1]!==' '&&at-a<len*.5)a--;
 const ranges=[];for(const t of toks)for(const i of find(s.slice(a,b),t))ranges.push([i,i+t.length]);
 ranges.sort((x,y)=>x[0]-y[0]);const merged=[];for(const r of ranges){const l=merged[merged.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else merged.push([...r])}
 return{text:(a?'…':'')+e.text.slice(a,b)+(b<e.text.length?'…':''),ranges:merged.map(([x,y])=>[x+(a?1:0),y+(a?1:0)])}}
function titleRanges(e,toks){const R=[];for(const t of toks)for(const i of find(e._t,t))R.push([i,i+t.length]);return R.sort((a,b)=>a[0]-b[0])}
// khoảng cách Damerau–Levenshtein (có hoán vị 2 kí tự liền nhau: “hia” ↔ “hai” = 1), dừng sớm khi vượt ngưỡng
function dl(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;const m=a.length,n=b.length;let p2=null,p=[...Array(n+1).keys()],c;
 for(let i=1;i<=m;i++){c=[i];let lo=c[0];for(let j=1;j<=n;j++){const cost=a[i-1]===b[j-1]?0:1;let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+cost);if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;if(v<lo)lo=v}if(lo>max)return max+1;p2=p;p=c}return p[n]}
function vocab(idx){if(idx.vocab)return idx.vocab;const W=new Map();for(const e of idx.entries)for(const w of (e._tn+' '+e._gn).split(' '))if(w.length>=2&&!/^\d+$/.test(w))W.set(w,(W.get(w)||0)+1);idx.vocab=W;return W}
function candidates(idx,t,k=5){const max=t.length<=4?1:2;const out=[];for(const [w,f] of vocab(idx)){const d=dl(t,w,max);if(d<=max)out.push([w,d,f])}return out.sort((a,b)=>a[1]-b[1]||b[2]-a[2]).slice(0,k).map(x=>x[0])}
function present(idx,t){for(const e of idx.entries)if(wsAt(e._t,t)>=0||wsAt(e._g,t)>=0||wsAt(e._x,t)>=0)return true;return false}
// mỗi từ sai lấy tối đa 5 ứng viên gần nhất; chọn tổ hợp cho nhiều kết quả nhất cùng các từ còn lại
function correct(idx,toks){let combos=[[]];for(const t of toks){if(present(idx,t)){combos=combos.map(c=>[...c,t]);continue}if(t.length<3||/^\d+$/.test(t))return null;
  const C=candidates(idx,t);if(!C.length)return null;combos=combos.flatMap(c=>C.map(w=>[...c,w])).slice(0,60)}
 let best=null,bn=0;for(const c of combos){if(c.join(' ')===toks.join(' '))continue;const R=search1(idx,c,{limit:3,fuzzy:false});const n=R.reduce((s,r)=>s+r.score,0)/3;if(n>bn){bn=n;best=c}}return best}
function search(idx,q,opt={}){const toks=tokens(q);if(!toks.length)return[];const main=search1(idx,toks,opt);
 if(toks.length>1&&toks.join('').length>=4&&!main.some(r=>r.where==='title'&&r.score>200)){const j=search1(idx,[toks.join('')],Object.assign({},opt,{fuzzy:false}));if(j.length){const seen=new Map(main.map(r=>[r.entry,r]));for(const r of j){const o=seen.get(r.entry);if(!o){main.push(r);seen.set(r.entry,r)}else if(r.score>o.score){o.score=r.score;o.where=r.where}}main.sort((a,b)=>b.score-a.score)}}
 return main.slice(0,opt.limit||50).map(r=>Object.assign(r,{snippet:snippet(r.entry,r.toks),titleRanges:titleRanges(r.entry,r.toks)}))}
function search1(idx,toks,{limit=50,filter,fuzzy=true}={}){const phrase=new RegExp(toks.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s+'));const out=[];
 for(const e of idx.entries){if(filter&&!filter(e))continue;let sc=0,ok=true,where='';
  for(const t of toks){let best=0;const it=wsAt(e._t,t);if(it>=0){best=it===0?100:60;if(e._t.substr(it,t.length+1)===t+' '||it+t.length===e._t.length)best+=10;where=where||'title'}
   const ig=wsAt(e._g,t);if(ig>=0)best=Math.max(best,28),where=where||'tags';
   if(!best){const ix=wsAt(e._x,t);if(ix>=0){best=10;where=where||'text'}}
   if(!best){ok=false;break}sc+=best}
  if(!ok)continue;if(toks.length>1){if(phrase.test(e._t))sc+=80;else if(phrase.test(e._x))sc+=20+30*toks.length}   // khớp nguyên cụm trong nội dung: thưởng theo độ dài cụm
  if(e._tn===toks.join(' '))sc+=60;sc+=Math.max(0,20-e._tn.length/6)+(e.boost||0);
  out.push({entry:e,score:sc,where,fuzzy:false,toks})}
 out.sort((a,b)=>b.score-a.score);
 // sửa lỗi gõ: chỉ những từ KHÔNG xuất hiện ở đâu cả mới được thay bằng từ gần nhất trong vốn từ (tiêu đề + thẻ), rồi tìm lại chính xác
 if(fuzzy&&!out.length){const fixed=correct(idx,toks);if(fixed&&fixed.join(' ')!==toks.join(' ')){const r=search1(idx,fixed,{limit,filter,fuzzy:false});return r.map(x=>Object.assign(x,{fuzzy:true,corrected:fixed.join(' ')}))}}
 return out.slice(0,Math.max(limit,200))}
/* thu thập mục tĩnh từ trang: phần tử .s; mục không có id thì liên kết tới phần tử cha gần nhất có id */
function collectDom(root=document,catOf=()=>''){const out=[],seen=new Set();for(const el of root.querySelectorAll('.s')){const host=el.id?el:el.parentElement&&el.parentElement.closest('[id]');if(!host)continue;
 const parts=[];const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode()))if(!n.parentNode.closest('svg,script,style,textarea,button'))parts.push(n.nodeValue);
 const text=parts.join(' ').replace(/\s+/g,' ').trim();const hn=el.querySelector('h1,h2,h3,.ff,b');const title=(hn?[...hn.childNodes].map(n=>n.textContent).join(' '):text.slice(0,80)).replace(/\s+/g,' ').trim();
 const key=host.id+'|'+title;if(seen.has(key)||!text)continue;seen.add(key);out.push({id:'dom:'+key,kind:'content',title,text,cat:el.dataset.cat||catOf(el),link:'#'+host.id})}return out}
g.L2Search={dl,candidates,foldKeep,tokens,createIndex,search,snippet,collectDom,prepare};
})(globalThis);

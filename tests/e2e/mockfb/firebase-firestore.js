// Firestore giả lập (máy chủ = localStorage 'mockfs': {đường dẫn: dữ liệu}); không kiểm tra rules.
const S=()=>JSON.parse(localStorage.getItem('mockfs')||'{}'),SS=x=>localStorage.setItem('mockfs',JSON.stringify(x));
const TS='__ts__';const fix=d=>{const o={};for(const k in d)o[k]=d[k]===TS?Date.now():d[k];return o};
const wrap=(id,d)=>({id,exists:()=>d!=null,data:()=>d==null?undefined:JSON.parse(JSON.stringify(d))});
export function getFirestore(){return{}}
export function doc(db,...p){return{path:p.join('/'),id:p[p.length-1]}}
export function collection(db,...p){return{col:p.join('/')}}
export function serverTimestamp(){return TS}
export async function getDoc(r){return wrap(r.id,S()[r.path])}
export async function setDoc(r,d){const s=S();s[r.path]=fix(d);SS(s);bump()}
export async function updateDoc(r,d){const s=S();if(!s[r.path])throw Object.assign(new Error('not-found'),{code:'not-found'});s[r.path]=Object.assign(s[r.path],fix(d));SS(s);bump()}
export async function deleteDoc(r){const s=S();delete s[r.path];SS(s);bump()}
let n=0;export async function addDoc(c,d){const s=S();const id='d'+Date.now()+(n++);s[c.col+'/'+id]=fix(d);SS(s);bump();return{id}}
export function where(f,op,v){return{f,v}}export function limit(n){return{lim:n}}
export function query(c,...q){return{col:c.col,w:q.filter(x=>x.f),lim:(q.find(x=>x.lim)||{}).lim||1e9}}
function run(q){const s=S(),col=q.col||q.col;const out=[];for(const [p,d] of Object.entries(s)){const parts=p.split('/');const c=parts.slice(0,-1).join('/');if(c!==(q.col))continue;if((q.w||[]).every(w=>d[w.f]===w.v))out.push(wrap(parts[parts.length-1],d))}return out.slice(0,q.lim||1e9)}
const snap=L=>({forEach:f=>L.forEach(f),size:L.length,docs:L});
export async function getDocs(q){return snap(run(q.col?q:{col:q.col}))}
const subs=new Set();function bump(){setTimeout(()=>subs.forEach(s=>s()),0)}
export function onSnapshot(q,f){const s=()=>f(snap(run(q)));subs.add(s);s();return()=>subs.delete(s)}
export function writeBatch(){const ops=[];return{set(r,d){ops.push([r,d])},async commit(){const s=S();for(const [r,d] of ops)s[r.path]=fix(d);SS(s);window.__commits=(window.__commits||0)+1}}}

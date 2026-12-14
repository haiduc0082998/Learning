// Firebase Auth giả lập cho kiểm thử (máy chủ = localStorage 'mockusers', phiên = 'mockauth')
const U=()=>JSON.parse(localStorage.getItem('mockusers')||'{}'),SU=x=>localStorage.setItem('mockusers',JSON.stringify(x));
const ls=[];let cur=null;const load=()=>{const id=localStorage.getItem('mockauth');const u=id&&Object.values(U()).find(x=>x.uid===id);cur=u?{uid:u.uid,email:u.email,displayName:u.displayName||null}:null};
const fire=()=>{load();ls.forEach(f=>f(cur))};
export function getAuth(){return{}}
export function onAuthStateChanged(a,f){ls.push(f);load();setTimeout(()=>f(cur),10);return()=>{}}
const err=c=>{const e=new Error(c);e.code=c;return e};
export async function createUserWithEmailAndPassword(a,email,pw){const u=U();if(u[email])throw err('auth/email-already-in-use');if(pw.length<6)throw err('auth/weak-password');u[email]={uid:'uid'+Object.keys(u).length,email,pw};SU(u);localStorage.setItem('mockauth',u[email].uid);setTimeout(fire);load();return{user:cur}}
export async function signInWithEmailAndPassword(a,email,pw){const u=U()[email];if(!u||u.pw!==pw)throw err('auth/invalid-credential');localStorage.setItem('mockauth',u.uid);setTimeout(fire);load();return{user:cur}}
export async function signOut(){localStorage.removeItem('mockauth');setTimeout(fire)}
export async function updateProfile(user,p){const u=U();for(const k in u)if(u[k].uid===user.uid)u[k].displayName=p.displayName;SU(u)}
export async function sendPasswordResetEmail(){window.__reset=1}
export class GoogleAuthProvider{}
export async function signInWithPopup(){throw err('auth/popup-closed-by-user')}

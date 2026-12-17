import { before, beforeEach, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { collection, doc, getDoc, getDocs, query, where, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp, Timestamp } from 'firebase/firestore';

// Never use a production project or an externally hosted emulator.
const PROJECT='demo-learning-rules', HOST='127.0.0.1:8085';
if (process.env.FIRESTORE_EMULATOR_HOST !== HOST) throw Error('Run only against the local Firestore emulator on '+HOST);
let env;
const db=uid=>uid?env.authenticatedContext(uid).firestore():env.unauthenticatedContext().firestore();
const mark=(uid,status='duyet')=>({status,note:'test',by:uid,decidedAt:serverTimestamp()});
const at=Timestamp.fromMillis(1000);
before(async()=>{
 env=await initializeTestEnvironment({projectId:PROJECT,firestore:{host:'127.0.0.1',port:8085,rules:readFileSync(new URL('../../firestore.rules',import.meta.url),'utf8')}});
});
after(async()=>{if(env)await env.cleanup()});
beforeEach(async()=>{
 await env.clearFirestore();
 await env.withSecurityRulesDisabled(async c=>{
  const d=c.firestore(), b=writeBatch(d);
  for(const [uid,role] of [['chief','admin'],['branch','adminnhanh'],['viewer','adminxem'],['learner','user'],['other','user']]) b.set(doc(d,'users',uid),{role,name:uid,email:uid+'@example.invalid',quyen:uid==='learner'?['de']:[]});
  for(const [id,uid,status,page] of [['math','learner','cho','math'],['chem','other','cho','chem'],['self','branch','cho','math'],['approved','learner','duyet','math'],['rejected','other','tu-choi','chem']]) b.set(doc(d,'requests',id),{uid,status,page,title:id,body:'Fixture',kind:'them',link:'',name:uid,pageTitle:page,at});
  for(const [id,uid,quyen] of [['learn','learner','sau'],['other','other','thithu'],['admin','chief','sau'],['self','branch','sau']]) b.set(doc(d,'xinquyen',id),{uid,name:uid,email:uid+'@example.invalid',quyen,lydo:'test',status:'cho',at});
  b.set(doc(d,'comments','comment'),{uid:'learner',name:'learner',text:'test',page:'math',at});
  b.set(doc(d,'ojbai','existing'),{title:'Existing'});
  b.set(doc(d,'giaobai','existing'),{title:'Existing'});
  b.set(doc(d,'nopbai','submission'),{uid:'learner',diem:100});
  b.set(doc(d,'nopcode','submission'),{uid:'learner',code:'print(1)'});
  b.set(doc(d,'cauhinh','security'),{mode:'strict'});
  await b.commit();
 });
});
test('branch reads administration data across subjects and can read submitted code',async()=>{
 const d=db('branch');
 const all=await assertSucceeds(getDocs(collection(d,'requests')));assert.equal(all.size,5);
 const pending=await assertSucceeds(getDocs(query(collection(d,'requests'),where('status','==','cho'))));assert.equal(pending.size,3);
 await assertSucceeds(getDocs(collection(d,'users')));
 await assertSucceeds(getDocs(collection(d,'xinquyen')));
 await assertSucceeds(getDoc(doc(d,'nopcode','submission')));
});
test('branch approves/rejects pending content, cannot alter source, self-review or redecide',async()=>{
 const d=db('branch');
 await assertFails(updateDoc(doc(d,'requests','math'),{...mark('branch'),body:'replacement'}));
 await assertFails(updateDoc(doc(d,'requests','math'),mark('chief')));
 await assertFails(updateDoc(doc(d,'requests','math'),{...mark('branch'),decidedAt:at}));
 await assertFails(updateDoc(doc(d,'requests','self'),mark('branch')));
 await assertFails(updateDoc(doc(d,'requests','approved'),mark('branch','tu-choi')));
 await assertSucceeds(updateDoc(doc(d,'requests','math'),mark('branch')));
 await assertSucceeds(updateDoc(doc(d,'requests','chem'),mark('branch','tu-choi')));
 const r=await assertSucceeds(getDoc(doc(d,'requests','math')));assert.equal(r.data().status,'duyet');assert.equal(r.data().by,'branch');
});
test('branch can delete content requests and comments, not remove another user profile',async()=>{
 const d=db('branch');await assertSucceeds(deleteDoc(doc(d,'requests','approved')));
 await assertSucceeds(deleteDoc(doc(d,'comments','comment')));
 await assertFails(deleteDoc(doc(d,'users','learner')));
});
test('branch can change ordinary learning rights only; cannot set arbitrary privileges',async()=>{
 const d=db('branch'), ref=doc(d,'users','learner');
 await assertSucceeds(updateDoc(ref,{quyen:['de','sau','thithu','chuyensau']}));
 await assertSucceeds(updateDoc(ref,{quyen:[]}));
 await assertFails(updateDoc(ref,{quyen:['admin']}));
 await assertFails(updateDoc(ref,{quyen:['sau'],name:'tampered'}));
 for(const uid of ['chief','viewer','branch']) await assertFails(updateDoc(doc(d,'users',uid),{quyen:['sau']}));
});
test('branch cannot grant, revoke or alter ANY administrative role, including by batch or claims',async()=>{
 const d=db('branch');
 for(const [uid,role] of [['learner','admin'],['learner','adminnhanh'],['learner','adminxem'],['chief','user'],['viewer','admin'],['branch','admin'],['branch','user']]){
  await assertFails(updateDoc(doc(d,'users',uid),{role}));
 }
 await assertFails(updateDoc(doc(d,'users','learner'),{quyen:['de'],role:'adminnhanh'}));
 const batch=writeBatch(d);batch.update(doc(d,'users','learner'),{quyen:['sau']});batch.update(doc(d,'users','chief'),{role:'user'});await assertFails(batch.commit());
 const forged=env.authenticatedContext('learner',{admin:true,role:'admin'}).firestore();
 await assertFails(updateDoc(doc(forged,'users','learner'),{role:'admin'}));
});
test('branch can grant study requests only for normal members, approval must match actual granted right',async()=>{
 const d=db('branch'), r=doc(d,'xinquyen','learn');
 await assertFails(updateDoc(r,mark('branch'))); // no matching rights granted
 await assertFails(updateDoc(doc(d,'xinquyen','admin'),mark('branch','tu-choi')));
 await assertFails(updateDoc(doc(d,'xinquyen','self'),mark('branch','tu-choi')));
 const batch=writeBatch(d);batch.update(r,mark('branch'));batch.update(doc(d,'users','learner'),{quyen:['de','sau']});await assertSucceeds(batch.commit());
 await assertFails(updateDoc(r,mark('branch','tu-choi')));
 await assertSucceeds(updateDoc(doc(d,'xinquyen','other'),mark('branch','tu-choi')));
 await assertFails(deleteDoc(r)); // preserve the review record
});
test('branch manages programming problems, assignments and submitted records',async()=>{
 const d=db('branch');
 await assertSucceeds(setDoc(doc(d,'ojbai','new-problem'),{title:'Test'}));
 await assertSucceeds(setDoc(doc(d,'giaobai','new'),{title:'Test'}));
 await assertSucceeds(deleteDoc(doc(d,'giaobai','existing')));
 await assertSucceeds(deleteDoc(doc(d,'nopbai','submission')));
 await assertSucceeds(deleteDoc(doc(d,'nopcode','submission')));
});
test('branch can configure assistant appearance only, cannot touch security configuration',async()=>{
 const d=db('branch'), ref=doc(d,'cauhinh','troly');
 const cfg={skin:'so',size:64,speed:1,nguSau:90,khen:25,leo:true,keo:true,dau:false,chao:'Hi',by:'branch',at:serverTimestamp()};
 await assertSucceeds(setDoc(ref,cfg));
 await assertFails(setDoc(ref,{...cfg,securityMode:'open'}));
 await assertFails(setDoc(ref,{...cfg,by:'chief'}));
 await assertFails(updateDoc(doc(d,'cauhinh','security'),{mode:'open'}));
 await assertFails(setDoc(doc(d,'cauhinh','new-security'),{mode:'open'}));
 await assertFails(deleteDoc(doc(d,'cauhinh','security')));
});
test('main admin alone manages roles and security, revocation takes effect immediately',async()=>{
 const chief=db('chief'), branch=db('branch');
 await assertSucceeds(updateDoc(doc(chief,'users','learner'),{role:'adminnhanh'}));
 await assertSucceeds(updateDoc(doc(chief,'cauhinh','security'),{mode:'strict-v2'}));
 await assertSucceeds(updateDoc(doc(chief,'users','branch'),{role:'user'}));
 await assertFails(updateDoc(doc(branch,'requests','math'),mark('branch')));
 await assertFails(getDocs(collection(branch,'users')));
});
test('read-only admin, member and guest cannot perform management operations',async()=>{
 const viewer=db('viewer');await assertSucceeds(getDocs(collection(viewer,'users')));
 for(const uid of ['viewer','learner',null]){
  const d=db(uid);await assertFails(updateDoc(doc(d,'requests','chem'),mark(uid||'guest')));
  await assertFails(updateDoc(doc(d,'users','other'),{quyen:['sau']}));
  await assertFails(setDoc(doc(d,'giaobai','new'),{title:'Test'}));
 }
 await assertFails(getDocs(collection(db('learner'),'users')));
 await assertFails(getDocs(collection(db(),'requests')));
});

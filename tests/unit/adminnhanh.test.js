import { describe, it } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Load the actual browser scripts, exposing only closure functions in this isolated test VM.
const src = p => readFileSync(new URL('../../'+p, import.meta.url), 'utf8');
const expose = (s, code) => {
  const i=s.lastIndexOf('})();');
  assert.ok(i>=0); return s.slice(0,i)+code+'\n'+s.slice(i);
};
function setup(role='adminnhanh',quyen=[]){
 const el={isConnected:true,innerHTML:'',querySelector:()=>({value:'Ghi chú kiểm thử'})};
 const reads=[],writes=[],notices=[];
 const people=[{id:'author',role:'user',name:'Học viên'},{id:'reviewer',role,name:'Review'},{id:'chief',role:'admin',name:'Admin chính'},{id:'readonly',role:'adminxem',name:'Chỉ xem'}];
 const permissions=[{id:'ask-other',uid:'author',status:'cho',quyen:'sau',name:'Học viên'},{id:'ask-chief',uid:'chief',status:'cho',quyen:'sau',name:'Admin chính'}];
 const rows=[
  {id:'other',uid:'author',status:'cho',title:'Yêu cầu khác',kind:'them',body:'Bài học'},
  {id:'self',uid:'reviewer',status:'cho',title:'Yêu cầu của tôi',kind:'sua',body:'Góp ý'},
  {id:'done',uid:'author',status:'duyet',title:'Đã duyệt',body:'Nội dung'},
 ];
 const F={collection:(_db,p)=>p,doc:(_db,p,id)=>({p,id}),where:()=>null,limit:()=>null,
  query:(p,..._)=>p,serverTimestamp:()=>123,
  getDocs:async p=>{reads.push(p);const items=p==='requests'?rows:p==='users'?people:p==='xinquyen'?permissions:[];return {forEach:fn=>items.forEach(x=>fn({id:x.id,data:()=>x}))}},
  getDoc:async ({p,id})=>{const items=p==='users'?people:p==='xinquyen'?permissions:rows;return {exists:()=>items.some(x=>x.id===id),data:()=>items.find(x=>x.id===id)}},
  arrayUnion:q=>({add:q}),arrayRemove:q=>({remove:q}),
  writeBatch:()=>{const batch=[];return {update:(ref,data)=>batch.push({ref,data}),commit:async()=>writes.push(...batch)}},
  deleteDoc:async ref=>{writes.push({ref,delete:true})},
  updateDoc:async (ref,data)=>{writes.push({ref,data})}};
 const win={L2Toast:(msg)=>notices.push(msg)};
 const context={window:win,document:{addEventListener(){},getElementById:id=>id==='acc-admin'?el:null},CSS:{escape:s=>s},confirm:()=>true};
 runInNewContext(expose(src('ui/taikhoan.js'),`window.__testProfile=(r,q)=>{ready=true;failed=false;user=r==='guest'?null:{uid:'reviewer',email:'test@example.invalid'};prof={role:r,quyen:q};};`),context);
 win.__testProfile(role,quyen);win.L2Acc.fb=()=>({F,db:{}});
 runInNewContext(expose(src('ui/congdong.js'),'window.__testCD={drawAdmin,act};'),context);
 const act=async (a,id='other',r)=>{const button={dataset:{cd:a,id,r,q:'sau',uid:'author'},closest:()=>el};await win.__testCD.act({target:{closest:()=>button}})};
 return {win,el,reads,writes,notices,act,draw:()=>win.__testCD.drawAdmin()};
}
describe('Admin phân nhánh nâng cao',()=>{
 it('mở toàn bộ quyền lợi học và quản trị, không phải admin chính',()=>{
  const a=setup().win.L2Acc;assert.equal(a.role(),'adminnhanh');assert.equal(a.isBranchAdmin(),true);assert.equal(a.isAdmin(),false);assert.equal(a.isStaff(),true);assert.equal(a.canManage(),true);assert.equal(a.canModerateContent(),true);for(const q of Object.keys(a.QUYEN))assert.equal(a.can(q),true);
 });
 it('các vai trò cũ giữ nguyên quyền',()=>{
  for(const [role,admin,staff,manage] of [['admin',true,true,true],['adminxem',false,true,false],['user',false,false,false],['guest',false,false,false]]){
   const a=setup(role).win.L2Acc;assert.equal(a.isAdmin(),admin);assert.equal(a.isStaff(),staff);assert.equal(a.canManage(),manage);assert.equal(a.isBranchAdmin(),false);assert.equal(a.can('sau'),staff);
  }
 });
 it('bảng quản trị có nội dung, thành viên, xin quyền nhưng không có bộ chọn vai trò',async()=>{
  const t=setup();await t.draw();assert.deepEqual(t.reads,['requests','xinquyen','users']);assert.match(t.el.innerHTML,/Admin phân nhánh/);assert.match(t.el.innerHTML,/data-cd="duyet" data-id="other"/);assert.doesNotMatch(t.el.innerHTML,/data-cd="duyet" data-id="self"/);assert.doesNotMatch(t.el.innerHTML,/data-cd="duyet" data-id="done"/);assert.match(t.el.innerHTML,/data-cd="q-duyet" data-id="ask-other"/);assert.doesNotMatch(t.el.innerHTML,/data-cd="q-duyet" data-id="ask-chief"/);assert.doesNotMatch(t.el.innerHTML,/data-cdrole/);assert.match(t.el.innerHTML,/data-cd="request-del"/);
 });
 it('duyệt/từ chối nội dung đúng danh tính và không tự duyệt hoặc sửa quyết định cũ',async()=>{
  const t=setup();await t.act('duyet');await t.act('tu-choi');await t.act('duyet','self');await t.act('tu-choi','done');
  assert.equal(t.writes.length,2);for(const [i,w] of t.writes.entries()){assert.equal(w.ref.p,'requests');assert.equal(w.ref.id,'other');assert.equal(w.data.status,i===0?'duyet':'tu-choi');assert.equal(w.data.by,'reviewer');assert.equal(w.data.decidedAt,123);assert.deepEqual(Object.keys(w.data).sort(),['by','decidedAt','note','status'])}
 });
 it('cấp/thu hồi quyền học thành viên và duyệt yêu cầu trong batch',async()=>{
  const t=setup();await t.act('q-on','author');await t.act('q-off','author');await t.act('q-duyet','ask-other');await t.act('q-tu-choi','ask-other');assert.equal(t.writes.length,5);assert.deepEqual(t.writes.map(w=>w.ref.p),['users','users','xinquyen','users','xinquyen']);assert.equal(t.writes[3].ref.id,'author');
 });
 it('không thể đổi bất kỳ vai trò nào hoặc cấp quyền học cho quản trị viên',async()=>{
  const t=setup();for(const id of ['author','reviewer','chief','readonly'])await t.act('role',id,'admin');for(const id of ['reviewer','chief','readonly']){await t.act('q-on',id);await t.act('q-off',id)}await t.act('q-duyet','ask-chief');assert.equal(t.writes.length,0);assert.ok(t.notices.length>=11);
 });
 it('được xóa nội dung và bình luận',async()=>{
  const t=setup();await t.act('request-del','other');await t.act('del','comment');assert.deepEqual(t.writes.map(w=>w.ref.p),['requests','comments']);assert.ok(t.writes.every(w=>w.delete));
 });
 it('admin chính vẫn gán vai trò; admin chỉ xem không được duyệt hoặc cấp quyền',async()=>{
  const a=setup('admin');await a.draw();assert.match(a.el.innerHTML,/option value="adminnhanh"/);await a.act('role','author','adminnhanh');assert.equal(a.writes[0].ref.p,'users');assert.equal(a.writes[0].data.role,'adminnhanh');
  const v=setup('adminxem');await v.draw();assert.doesNotMatch(v.el.innerHTML,/data-cdrole/);await v.act('duyet');await v.act('q-on','author');await v.act('request-del','other');assert.equal(v.writes.length,0);
 });
});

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
 const rows=[
  {id:'other',uid:'author',status:'cho',title:'Yêu cầu khác',kind:'them',body:'Bài học'},
  {id:'self',uid:'reviewer',status:'cho',title:'Yêu cầu của tôi',kind:'sua',body:'Góp ý'},
  {id:'done',uid:'author',status:'duyet',title:'Đã duyệt',body:'Nội dung'},
 ];
 const F={collection:(_db,p)=>p,doc:(_db,p,id)=>({p,id}),where:()=>null,limit:()=>null,
  query:(p,..._)=>p,serverTimestamp:()=>123,
  getDocs:async p=>{reads.push(p);const items=p==='requests'?rows:p==='users'?[{id:'author',role:'user',name:'Học viên'}]:[];return {forEach:fn=>items.forEach(x=>fn({id:x.id,data:()=>x}))}},
  getDoc:async ({id})=>({exists:()=>rows.some(x=>x.id===id),data:()=>rows.find(x=>x.id===id)}),
  updateDoc:async (ref,data)=>{writes.push({ref,data})}};
 const win={L2Toast:(msg)=>notices.push(msg)};
 const context={window:win,document:{addEventListener(){},getElementById:id=>id==='acc-admin'?el:null},CSS:{escape:s=>s},confirm:()=>true};
 runInNewContext(expose(src('ui/taikhoan.js'),`window.__testProfile=(r,q)=>{ready=true;failed=false;user=r==='guest'?null:{uid:'reviewer',email:'test@example.invalid'};prof={role:r,quyen:q};};`),context);
 win.__testProfile(role,quyen);win.L2Acc.fb=()=>({F,db:{}});
 runInNewContext(expose(src('ui/congdong.js'),'window.__testCD={drawAdmin,act};'),context);
 const act=async (a,id='other',r)=>{const button={dataset:{cd:a,id,r,q:'sau',uid:'author'},closest:()=>el};await win.__testCD.act({target:{closest:()=>button}})};
 return {win,el,reads,writes,notices,act,draw:()=>win.__testCD.drawAdmin()};
}
describe('Admin phân nhánh',()=>{
 it('admin phân nhánh chỉ có quyền kiểm duyệt và không được tự động mở quyền học tập',()=>{
  const {win}=setup();const a=win.L2Acc;assert.equal(a.role(),'adminnhanh');assert.equal(a.isBranchAdmin(),true);assert.equal(a.canModerateContent(),true);assert.equal(a.isAdmin(),false);assert.equal(a.isStaff(),false);assert.equal(a.can('sau'),false);assert.equal(a.can('de'),false);
  assert.equal(setup('adminnhanh',['sau']).win.L2Acc.can('sau'),true);
 });
 it('admin chính, admin chỉ xem và thành viên giữ quyền trước đó',()=>{
  for(const [role,admin,staff,review] of [['admin',true,true,true],['adminxem',false,true,false],['user',false,false,false],['guest',false,false,false]]){
   const a=setup(role).win.L2Acc;assert.equal(a.isAdmin(),admin);assert.equal(a.isStaff(),staff);assert.equal(a.canModerateContent(),review);assert.equal(a.isBranchAdmin(),false);
  }
 });
 it('bảng kiểm duyệt chỉ đọc requests và chỉ có nút cho yêu cầu người khác đang chờ',async()=>{
  const t=setup();await t.draw();assert.deepEqual(t.reads,['requests']);assert.match(t.el.innerHTML,/Kiểm duyệt nội dung/);assert.match(t.el.innerHTML,/data-cd="duyet" data-id="other"/);assert.doesNotMatch(t.el.innerHTML,/data-cd="duyet" data-id="self"/);assert.doesNotMatch(t.el.innerHTML,/data-cd="duyet" data-id="done"/);assert.doesNotMatch(t.el.innerHTML,/data-cdrole|data-cd="q-duyet"|Thành viên \(/);
 });
 it('cả hai quyết định ghi đúng tài liệu requests và đúng uid người duyệt',async()=>{
  const t=setup();await t.act('duyet');await t.act('tu-choi');
  assert.equal(t.writes.length,2);for(const [i,w] of t.writes.entries()){assert.equal(w.ref.p,'requests');assert.equal(w.ref.id,'other');assert.equal(w.data.status,i===0?'duyet':'tu-choi');assert.equal(w.data.by,'reviewer');assert.equal(w.data.decidedAt,123);assert.deepEqual(Object.keys(w.data).sort(),['by','decidedAt','note','status'])}
 });
 it('chặn thao tác giả mạo cấp quyền, đổi role, tự duyệt hoặc duyệt lại',async()=>{
  const t=setup();for(const a of ['role','q-on','q-off','q-duyet','q-tu-choi'])await t.act(a,'author','admin');
  await t.act('duyet','self');await t.act('tu-choi','done');assert.equal(t.writes.length,0);assert.ok(t.notices.length>=7);
 });
 it('admin chính có lựa chọn phân nhánh, admin chỉ xem không có nút đổi vai trò',async()=>{
  const a=setup('admin');await a.draw();assert.match(a.el.innerHTML,/option value="adminnhanh"/);assert.ok(a.reads.includes('users'));assert.ok(a.reads.includes('xinquyen'));
  await a.act('role','author','adminnhanh');assert.equal(a.writes[0].ref.p,'users');assert.equal(a.writes[0].data.role,'adminnhanh');
  const v=setup('adminxem');await v.draw();assert.doesNotMatch(v.el.innerHTML,/data-cdrole/);await v.act('duyet');assert.equal(v.writes.length,0);
 });
});

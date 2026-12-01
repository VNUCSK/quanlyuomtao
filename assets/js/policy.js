/* IJP · Chính sách phân quyền theo hành động và phạm vi dự án (nguồn duy nhất cho mọi màn hình).
   Mã mức quyền: a toàn quyền · o dự án của mình · g dự án được giao · h dự án được chia sẻ
   s chỉ nội dung của bản thân · p đề xuất, cần người có thẩm quyền duyệt · r theo quyền (phải được cấp riêng) · n không. */
(function(){'use strict';
var ROLES=['U01','U02','U03','U04','U05','U06','U07','U08','U09'];
var LV={a:'Toàn quyền',o:'Dự án của mình',g:'Dự án được giao',h:'Được chia sẻ',s:'Chỉ của bản thân',p:'Đề xuất (cần duyệt)',r:'Theo quyền được cấp',n:'Không'};
var LEG={a:'Có',n:'Không',o:'Dự án mình',g:'Được giao',h:'Được chia sẻ',p:'Đề xuất',s:'Tự đánh giá',r:'Theo quyền'};
/* khóa | tên | nhóm | U01 U02 U03 U04 U05 U06 U07 U08 U09 */
var ACT=[
['proj.view','Xem hồ sơ dự án','Dự án','a a o o g g h h n'],
['proj.create','Tạo hồ sơ dự án mới','Dự án','a a n n n n n n n'],
['proj.edit.core','Sửa tên, thời gian, trạng thái dự án','Dự án','a a n n n n n n n'],
['proj.edit.info','Sửa mô tả, lĩnh vực, nhu cầu kết nối của dự án','Dự án','a a o p n n n n n'],
['proj.share','Phân công, chia sẻ dự án cho tài khoản','Dự án','a a n n n n n n n'],
['proj.delete','Xóa dự án','Dự án','a a n n n n n n n'],
['stage.approve','Duyệt / đề xuất chuyển giai đoạn','Dự án','a a n n p g n n n'],
['qr.approve','Duyệt, thu hồi hồ sơ QR công khai','Dự án','a a p p n n n n n'],
['task.create','Giao / thêm nhiệm vụ','Nhiệm vụ và tiến độ','a a o n p n n n n'],
['task.update','Cập nhật tiến độ nhiệm vụ','Nhiệm vụ và tiến độ','a a o s n n n n n'],
['task.approve','Nghiệm thu nhiệm vụ, duyệt đề xuất nhiệm vụ','Nhiệm vụ và tiến độ','a a o n n n n n n'],
['task.delete','Xóa nhiệm vụ','Nhiệm vụ và tiến độ','a a o n n n n n n'],
['log.write','Ghi nhật ký phát triển','Nhiệm vụ và tiến độ','a a o o n n n n n'],
['member.edit','Quản lý thành viên nhóm','Nhiệm vụ và tiến độ','a a o n n n n n n'],
['kpi.update','Cập nhật giá trị KPI','KPI và minh chứng','a a o r n n n n n'],
['evidence.submit','Nộp / bổ sung minh chứng','KPI và minh chứng','a a o o g r n n n'],
['evidence.verify','Xác minh dữ liệu, minh chứng','KPI và minh chứng','a a n n g g n n n'],
['evidence.public','Đặt quyền chia sẻ / công khai dữ liệu','KPI và minh chứng','a a n n n n n n n'],
['product.edit','Quản lý phiên bản sản phẩm','Sản phẩm','a a o o n n n n n'],
['product.public','Duyệt hiển thị sản phẩm công khai','Sản phẩm','a a n n n n n n n'],
['mentor.assign','Phân công cố vấn cho dự án','Cố vấn','a a n n n n n n n'],
['mentor.log','Ghi phiên cố vấn và khuyến nghị','Cố vấn','a a n n g n n n n'],
['assess.project','Đánh giá dự án (rubric trưởng thành)','Đánh giá','a a o r g g n n n'],
['assess.person','Đánh giá năng lực cá nhân','Đánh giá','a a o s g g n n n'],
['assess.official','Chốt điểm đánh giá chính thức','Đánh giá','a a n n n g n n n'],
['finance.view','Xem dữ liệu tài chính','Tài chính','a a o r r r h h n'],
['finance.edit','Nhập dữ liệu tài chính','Tài chính','a a o n n n n n n'],
['connect.send','Gửi đề nghị kết nối','Kết nối','a a a r a a a a a'],
['connect.manage','Quản lý cơ hội kết nối','Kết nối','a a o n n n n n n'],
['post.edit','Cập nhật theo dõi sau ươm tạo','Kết nối','a a o n n n n n n'],
['prog.create','Tạo chương trình ươm tạo','Chương trình và tuyển chọn','a a n n n n n n n'],
['prog.edit','Sửa, sao chép, xóa chương trình','Chương trình và tuyển chọn','a a n n n n n n n'],
['app.submit','Gửi hồ sơ đăng ký tham gia','Chương trình và tuyển chọn','a a a a a a a a a'],
['app.review','Sàng lọc, chấm điểm, duyệt hồ sơ đăng ký','Chương trình và tuyển chọn','a a n n n g n n n'],
['app.baseline','Chốt dữ liệu đầu kỳ (baseline)','Chương trình và tuyển chọn','a a n n n n n n n'],
['cms.edit','Sửa banner, giới thiệu, nội dung trang chủ','Nội dung công khai','a a n n n n n n n'],
['news.post','Đăng tin tức, thông báo','Nội dung công khai','a a n n n n n n n'],
['media.manage','Tải lên, thay ảnh trên toàn bộ website (banner, giới thiệu, thư viện, đối tác, dự án, thành viên, tin tức)','Nội dung công khai','a a n n n n n n n'],
['media.project','Tải lên, thay ảnh bìa của dự án mình phụ trách','Nội dung công khai','a a o n n n n n n'],
['data.delete','Xóa bản ghi dữ liệu','Hệ thống','a a o n n n n n n'],
['data.export','Xuất dữ liệu, báo cáo','Hệ thống','a a o n g g n n n'],
['admin.config','Cấu hình KPI, biểu mẫu, rubric','Hệ thống','a a n n n n n n n'],
['admin.audit','Xem nhật ký hệ thống','Hệ thống','a a n n n n n n n'],
['admin.accounts','Quản lý tài khoản và phân quyền','Hệ thống','a n n n n n n n n']
].map(function(x){return{k:x[0],l:x[1],g:x[2],d:x[3].split(' ')}});
var MAIN={view:'proj.view',prog:'prog.create',updateKPI:'task.update',assignTask:'task.create',evidence:'evidence.submit',verify:'evidence.verify',assessProject:'assess.project',assessPerson:'assess.person',approveStage:'stage.approve',approveQR:'qr.approve',finance:'finance.view',connect:'connect.send',admin:'admin.accounts'};
var ld=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
function ov(){return Object.assign({},window.IJP_POLICY_FILE||{},ld('ijp_policy_over',{}))}
function U(){return window.IJP_AUTH?IJP_AUTH.user():null}
function roleNow(){var u=U();return u?u.role:'U09'}
function lvl(a,role){var o=ov()[a],i=ROLES.indexOf(role||roleNow()),x=ACT.filter(function(z){return z.k==a})[0];var r=(o&&o[i])||(x&&x.d[i]);return r&&LV[r]?r:'n'}
function inScope(code){var u=U();if(!u)return false;if((u.projects||[]).indexOf(code)>-1)return true;var j=ld('ijp_projects_v1',[]).filter(function(x){return x.c==code})[0];return!!(j&&(j.acl||[]).indexOf(u.role)>-1)}
function scope(){var u=U();if(!u)return[];var r=(u.projects||[]).slice();ld('ijp_projects_v1',[]).forEach(function(j){if((j.acl||[]).indexOf(u.role)>-1&&r.indexOf(j.c)<0)r.push(j.c)});return r}
function self(u,rec){var al=String(u.alias||'').toLowerCase().trim();if(!al||!rec)return false;return[rec.ow,rec.co,rec.sj,rec.mt,rec.n].join(' ').toLowerCase().indexOf(al)>-1}
function can(a,proj,rec){var u=U(),L=lvl(a),no=function(w){return{ok:false,mode:'none',lv:L,reason:w}};
if(L=='n')return no('Vai trò '+roleNow()+' không có quyền này.');
if(L=='a')return{ok:true,mode:'direct',lv:L};
if(!u)return no('Cần đăng nhập.');
if(L=='r'&&(u.grants||[]).indexOf(a)<0)return no('Cần được quản trị cấp quyền riêng cho tài khoản này.');
if(proj!=null&&proj!==''&&!inScope(proj))return no('Dự án '+proj+' nằm ngoài phạm vi của tài khoản.');
if(L=='s'&&rec&&!self(u,rec))return no('Chỉ thao tác được với nội dung do chính bạn phụ trách.');
return{ok:true,mode:L=='p'?'propose':'direct',lv:L,scoped:proj==null||proj===''}}
function any(){return[].slice.call(arguments).some(function(a){var L=lvl(a);return L!='n'&&(L!='r'||((U()||{}).grants||[]).indexOf(a)>-1)})}
function legacy(k){var a=MAIN[k];if(!a)return null;var L=lvl(a);if(L=='r'&&((U()||{}).grants||[]).indexOf(a)<0)return'Không';if(k=='updateKPI'&&L=='s')return'Không';return LEG[L]}
function rowFor(k){var a=MAIN[k];return a?ROLES.map(function(r){return LEG[lvl(a,r)]}):null}
function setOverride(m){try{localStorage.setItem('ijp_policy_over',JSON.stringify(m))}catch(e){}}
window.IJP_POLICY={ROLES:ROLES,LV:LV,ACT:ACT,level:lvl,can:can,any:any,inScope:inScope,scope:scope,legacy:legacy,rowFor:rowFor,overrides:function(){return ld('ijp_policy_over',{})},setOverride:setOverride,reset:function(){try{localStorage.removeItem('ijp_policy_over')}catch(e){}},effective:function(a){return ROLES.map(function(r){return lvl(a,r)})}};
})();

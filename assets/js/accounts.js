/* Cấu hình và tài khoản cho đăng nhập. CHỈ DÙNG THỬ NGHIỆM:
   file này nằm công khai trên GitHub Pages nên ai cũng đọc được. Không đưa dữ liệu thật lên trang này.
   Khi chạy thật hãy chuyển sang máy chủ xác thực (ví dụ Supabase Auth, theo mục 11.2 của bản thiết kế). */
window.IJP_CONFIG={
  demoHint:false,                       /* true: hiện danh sách tài khoản dùng thử ở cửa sổ đăng nhập. Đặt false khi công bố. */
  demoPassword:'1',     /* chỉ dùng để hiện gợi ý; mật khẩu thật nằm ở dạng băm bên dưới */
  demoSwitch:false,                    /* true: hiện lại ô "Tài khoản dùng thử" để đổi vai trò không cần đăng nhập */
  sessionHours:8, rememberDays:7, maxFail:5, lockSec:60, iter:100000
};
/* Tạo tài khoản mới: mở tools/tao-tai-khoan.html, nhập thông tin rồi dán dòng kết quả vào danh sách này. */
window.IJP_ACCOUNTS=[
 {
  "id": "acc-u01",
  "email": "test1@gmail.com",
  "name": "Quản trị viên hệ thống (demo)",
  "role": "U01",
  "salt": "ijp-u01",
  "hash": "d40db2d2d01d24899d7d5f8b96af6d4a79d2d5e3ff89b9e231606cb2922eca0d",
  "active": true,
  "projects": [],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u02",
  "email": "test2@gmail.com",
  "name": "Ban quản lý chương trình (demo)",
  "role": "U02",
  "salt": "ijp-u02",
  "hash": "2d4907cbc69a960966e0de467ea18efa67248bd8e57fa828cba2ba302863e223",
  "active": true,
  "projects": [],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u03",
  "email": "test3@gmail.com",
  "name": "Trưởng nhóm dự án (demo)",
  "role": "U03",
  "salt": "ijp-u03",
  "hash": "eb825320cc07cfc2eb4a73a3d65246128a97593aaca52e226087dfc8bc7af0de",
  "active": true,
  "projects": [
   "INC-2026-001"
  ],
  "alias": "Nguyễn Minh Anh",
  "grants": []
 },
 {
  "id": "acc-u04",
  "email": "test4@gmail.com",
  "name": "Thành viên dự án (sinh viên) (demo)",
  "role": "U04",
  "salt": "ijp-u04",
  "hash": "d48be591e92f1e7dcacd855bc4b0ad2bd0576b82a4c7b6306bb05225c6e103be",
  "active": true,
  "projects": [
   "INC-2026-001"
  ],
  "alias": "Trần Quốc Bảo",
  "grants": [
   "kpi.update"
  ]
 },
 {
  "id": "acc-u05",
  "email": "test5@gmail.com",
  "name": "Cố vấn – Mentor (demo)",
  "role": "U05",
  "salt": "ijp-u05",
  "hash": "356b267e21ccee990c77138783056c59964765d4316532cb467e56464e5ab97b",
  "active": true,
  "projects": [
   "INC-2026-001",
   "INC-2026-002"
  ],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u06",
  "email": "test6@gmail.com",
  "name": "Chuyên gia / Hội đồng đánh giá (demo)",
  "role": "U06",
  "salt": "ijp-u06",
  "hash": "3015d1f2f4223e7724c430a7e78b2a54cc2734231e2cf3e785c010b35ddd889d",
  "active": true,
  "projects": [
   "INC-2026-001",
   "INC-2026-002",
   "INC-2026-003"
  ],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u07",
  "email": "test7@gmail.com",
  "name": "Nhà đầu tư (demo)",
  "role": "U07",
  "salt": "ijp-u07",
  "hash": "ddb457f69aebaa05f88d593a74388def4cf72e3d432ade81b1ec017fed652899",
  "active": true,
  "projects": [
   "INC-2026-001"
  ],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u08",
  "email": "test8@gmail.com",
  "name": "Doanh nghiệp / đối tác (demo)",
  "role": "U08",
  "salt": "ijp-u08",
  "hash": "5ea11bef17be90be446bcf83d3c8aacf8b2d91ea2985d038e35590b3b93f967e",
  "active": true,
  "projects": [
   "INC-2026-001"
  ],
  "alias": "",
  "grants": []
 }
];

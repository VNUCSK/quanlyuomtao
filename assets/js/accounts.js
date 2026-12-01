/* Cấu hình và tài khoản cho đăng nhập. CHỈ DÙNG THỬ NGHIỆM:
   file này nằm công khai trên GitHub Pages nên ai cũng đọc được. Không đưa dữ liệu thật lên trang này.
   Khi chạy thật hãy chuyển sang máy chủ xác thực (ví dụ Supabase Auth, theo mục 11.2 của bản thiết kế). */
window.IJP_CONFIG={
  demoHint:false,                       /* true: hiện danh sách tài khoản dùng thử ở cửa sổ đăng nhập. Đặt false khi công bố. */
  demoPassword:'Demo@2027-{ROLE}',     /* chỉ dùng để hiện gợi ý; mật khẩu thật nằm ở dạng băm bên dưới */
  demoSwitch:false,                    /* true: hiện lại ô "Tài khoản dùng thử" để đổi vai trò không cần đăng nhập */
  sessionHours:8, rememberDays:7, maxFail:5, lockSec:60, iter:100000
};
/* Tạo tài khoản mới: mở tools/tao-tai-khoan.html, nhập thông tin rồi dán dòng kết quả vào danh sách này. */
window.IJP_ACCOUNTS=[
 {
  "id": "acc-u01",
  "email": "u01@ijp.demo",
  "name": "Quản trị viên hệ thống (demo)",
  "role": "U01",
  "salt": "ijp-u01",
  "hash": "252106d8ec3a1dbc147d94f601de2019bdbc144d537719e0adc242498526a0ad",
  "active": true,
  "projects": [],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u02",
  "email": "u02@ijp.demo",
  "name": "Ban quản lý chương trình (demo)",
  "role": "U02",
  "salt": "ijp-u02",
  "hash": "bb5bd08467b5fa69f27f4f979d68595790f1d55ac528002e9aeabc9037986cf4",
  "active": true,
  "projects": [],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u03",
  "email": "u03@ijp.demo",
  "name": "Trưởng nhóm dự án (demo)",
  "role": "U03",
  "salt": "ijp-u03",
  "hash": "7cd8c19f187d664071b4d8a3f3aa7f79287339e4c82139f330ca76b0e2b074dc",
  "active": true,
  "projects": [
   "INC-2026-001"
  ],
  "alias": "Nguyễn Minh Anh",
  "grants": []
 },
 {
  "id": "acc-u04",
  "email": "u04@ijp.demo",
  "name": "Thành viên dự án (sinh viên) (demo)",
  "role": "U04",
  "salt": "ijp-u04",
  "hash": "9427226603c817cfaff73a648d187ff9f755d7540e3d4da3312e1ef0969a6a53",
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
  "email": "u05@ijp.demo",
  "name": "Cố vấn – Mentor (demo)",
  "role": "U05",
  "salt": "ijp-u05",
  "hash": "6418a6356ce96abc9951476dc631884cd6e776e2089da65d3c5d39d70105e539",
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
  "email": "u06@ijp.demo",
  "name": "Chuyên gia / Hội đồng đánh giá (demo)",
  "role": "U06",
  "salt": "ijp-u06",
  "hash": "b54517dd6e9d6f47668ba13c75779f8c1e9f9e89ce237285b8475f2c17e8494c",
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
  "email": "u07@ijp.demo",
  "name": "Nhà đầu tư (demo)",
  "role": "U07",
  "salt": "ijp-u07",
  "hash": "88fd82a8835550f7bfa970682dd3f7e245dbf405ac90a8febf8108c9ba6d8acf",
  "active": true,
  "projects": [
   "INC-2026-001"
  ],
  "alias": "",
  "grants": []
 },
 {
  "id": "acc-u08",
  "email": "u08@ijp.demo",
  "name": "Doanh nghiệp / đối tác (demo)",
  "role": "U08",
  "salt": "ijp-u08",
  "hash": "1cd8ed4743c9208b1bfa8199a8e2c45d96b38992676615bce309c6f6dbf108db",
  "active": true,
  "projects": [
   "INC-2026-001"
  ],
  "alias": "",
  "grants": []
 }
];

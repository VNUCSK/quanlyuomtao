# Innovation Journey Platform – web "Hành trình dự án"

Website Innovation Journey Platform tách từ tab "Hành trình dự án". 8 tab chức năng (Dashboard, Dự án & hồ sơ QR, Tiến độ, Trưởng thành & thị trường, Hồ sơ năng lực, Kết nối đầu tư, Giai đoạn & xác minh, Phân quyền) nằm trên thanh điều hướng như web gốc; địa chỉ #db, #pj, #pr, #mt, #cp, #cn, #sg, #pm. Giữ nguyên màu sắc, bố cục, dữ liệu mẫu và logic tương tác.

- `index.html`: toàn bộ giao diện và logic (mở trực tiếp bằng trình duyệt). Dữ liệu tạm lưu trong localStorage (`ijp_projects_v1`, `ijp_role`).
- `assets/images/logos/`: logo ĐHQGHN hiển thị trên thanh điều hướng.
- `assets/images/projects/`: ảnh dự án, tên file = mã dự án (INC-2026-001.jpg). Trang tự hiển thị nếu có file.
- `assets/images/{banners,products,members}/`, `uploads/`, `exports/`, `backups/`: cấu trúc thư mục như bản gốc.
- `data/`: `roles.json`, `permissions.json`, `projects.json`, `users.sample.json`, dành cho backend; `index.html` đã nhúng sẵn bản sao vai trò và phân quyền.

Khi triển khai thật: đặt `uploads/` và `data/` ngoài thư mục web công khai, chỉ phục vụ qua API có kiểm tra quyền.


## Bổ sung: tab "Sitemap & module" (#md)

File `assets/js/modules.js` thêm sitemap đầy đủ theo bản thiết kế: 9 trang công khai (PUB01–09), 20 trang quản trị (ADM01–20), cộng 3 mục quy trình/dữ liệu/lộ trình. Mỗi thẻ hiển thị quyền xem và quyền nhập liệu theo vai trò đang chọn ở "Tài khoản dùng thử".

Công cụ có sẵn (dữ liệu lưu localStorage, khóa `ijp_*`):
- ADM02 chương trình (sao chép cấu hình), PUB08/ADM03 đăng ký và tuyển chọn 6 bước, ADM07 nhật ký (có thất bại, bài học), ADM10 phiên bản sản phẩm, ADM11 cố vấn (tỷ lệ khuyến nghị đã thực hiện), ADM13 thành viên, ADM16 kết nối 7 bước, ADM18 sau ươm tạo (có tạm dừng/chấm dứt).
- ADM08 KPI: thư viện 35 KPI + KPI tự thêm ở ADM20; mỗi kỳ là bản ghi mới, phân biệt 0 / chưa có dữ liệu / không áp dụng, tổng hợp theo kiểu cộng kỳ, lũy kế, số dư, tỷ lệ, điểm.
- ADM09 xác minh V0–V3 tách riêng quyền truy cập; công khai chỉ khi "Chấp nhận" và do Ban quản lý duyệt.
- ADM12 chỉ số trưởng thành MI và ADM14 chỉ số năng lực CI: chiều chưa đánh giá không quy thành 0.
- ADM15 tài chính: không chia cho 0, tách vốn/tài trợ khỏi doanh thu.
- ADM19 bảng CH01–CH14 và xuất CSV; mục Quy trình (PRE/INC/ACC, 27 bước), Từ điển 39 thực thể, Lộ trình V1–V4 và nghiệm thu NT01–NT14.

Chưa làm trong bản này (cần backend): lưu CSDL thật, tải file minh chứng, xuất PDF/Excel định dạng, Kanban/Gantt trên dữ liệu thật, gửi email thông báo.


## Bổ sung đợt 2 (đối chiếu từng mục PDF)

- 3.1 ADM01: 11 chỉ số Dashboard tự tổng hợp từ các phân hệ, kèm nguồn và phương pháp; lọc theo năm.
- 3.2 / 3.3 / 3.9: bổ sung đủ trường chương trình, hồ sơ đăng ký, loại và nguồn minh chứng.
- 3.4 ADM04: bộ lọc lĩnh vực, giai đoạn, năm, cố vấn, trạng thái tiến độ, mức trưởng thành, nhu cầu đầu tư.
- 3.5 ADM05: hồ sơ dự án đủ 12 tab theo mã dự án (tab tài chính ẩn với vai trò không được xem).
- 3.6 ADM06: 13 trường nhập + mã tự tạo, 3 chế độ Bảng / Kanban / Gantt, tiến độ có trọng số, so kế hoạch (ngưỡng 10 đpt), nhắc quá hạn.
- 7.6: bảng liên kết nhiệm vụ – năng lực trong ADM14.
- Phần X: mục "Mô phỏng dự án 6 tháng" (dữ liệu 10.1, biểu đồ CH02/04/05/06/08/10, 4 báo cáo tự tạo).
- Phần I, II, IX, XI, XIII: mục "Thiết kế tổng thể" (6 nhiệm vụ, kiến trúc, người dùng, sitemap, bảo mật, công nghệ, bảng màu, sản phẩm cốt lõi, 6 tài liệu, so sánh, nguyên tắc cốt lõi).

Còn thiếu (cần backend hoặc làm thêm): lưu phiên bản kế hoạch khi đổi trọng số (6.2), biểu đồ CH03/CH04/CH08 vẽ từ dữ liệu nhập thật (hiện mới vẽ từ dữ liệu mô phỏng), form điểm tự đánh giá / người đánh giá / chính thức (7.3), nhật ký thao tác audit_logs, đăng nhập thật.


## Đăng nhập và phân quyền tài khoản (bản thử nghiệm)

Nút **Đăng nhập** nằm ở góc phải thanh điều hướng. Chưa đăng nhập = **Khách (U09)**, chỉ thấy nội dung công khai. Đăng nhập xong, vai trò của tài khoản quyết định tab và chức năng hiển thị (ma trận ở tab "Phân quyền").

Tài khoản dùng thử (mật khẩu dạng `Demo@2027-` + mã vai trò):

| Vai trò | Email | Mật khẩu |
|---|---|---|
| U01 Quản trị viên | u01@ijp.demo | Demo@2027-U01 |
| U02 Ban quản lý | u02@ijp.demo | Demo@2027-U02 |
| U03 Trưởng nhóm | u03@ijp.demo | Demo@2027-U03 |
| U04 Thành viên | u04@ijp.demo | Demo@2027-U04 |
| U05 Cố vấn | u05@ijp.demo | Demo@2027-U05 |
| U06 Hội đồng | u06@ijp.demo | Demo@2027-U06 |
| U07 Nhà đầu tư | u07@ijp.demo | Demo@2027-U07 |
| U08 Doanh nghiệp | u08@ijp.demo | Demo@2027-U08 |

Tính năng: mật khẩu băm PBKDF2-SHA256 (không lưu dạng rõ), phiên 8 giờ hoặc 7 ngày nếu chọn "Ghi nhớ", khóa 60 giây sau 5 lần sai, đăng xuất, nhật ký đăng nhập. Quản trị viên (U01) vào Sitemap & module > "Quản lý tài khoản" để tạo, khóa/mở, đặt lại mật khẩu.

Thêm tài khoản dùng chung mọi máy: mở `tools/tao-tai-khoan.html` trên máy bạn, dán dòng kết quả vào `assets/js/accounts.js`. Trước khi công bố rộng: đặt `demoHint:false` trong `assets/js/accounts.js` và đổi hết mật khẩu demo.

**Giới hạn cần biết:** GitHub Pages là trang tĩnh nên việc kiểm tra tài khoản diễn ra ngay trên trình duyệt. File `accounts.js` công khai và người am hiểu có thể vượt qua bước đăng nhập, dữ liệu nhập vào chỉ lưu trong trình duyệt của từng máy. Vì vậy chỉ dùng để chạy thử, không đưa dữ liệu thật hay dữ liệu cá nhân lên. Khi triển khai thật cần máy chủ xác thực và CSDL (ví dụ Supabase Auth + Postgres với phân quyền cấp hàng, đúng đề xuất mục 11.2 và 9.3).

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `ijp-demo`).
2. Giải nén zip, tải **nội dung bên trong thư mục `ijp-journey`** (có `index.html` ở gốc) lên repository, không tải cả thư mục bọc ngoài. Nhớ có cả file ẩn `.nojekyll`.
3. Vào Settings > Pages > Source: "Deploy from a branch", chọn nhánh `main`, thư mục `/ (root)`, bấm Save.
4. Chờ 1–2 phút, mở `https://<tên-github>.github.io/<tên-repo>/`.

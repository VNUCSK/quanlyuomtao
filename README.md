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


## Phân quyền thực tế theo hành động và phạm vi dự án

Quyền không chỉ theo vai trò mà theo **44 hành động** (xem, tạo, sửa, duyệt, xóa, xuất...) và **phạm vi dự án** của từng tài khoản. Nguồn duy nhất là `assets/js/policy.js`; mọi nút, form và tab đều đọc từ đây.

Mức quyền: Toàn quyền · Dự án của mình · Dự án được giao · Được chia sẻ · Chỉ của bản thân · Đề xuất (cần duyệt) · Cấp riêng (phải được cấp) · Không.

| Vai trò | Làm được |
|---|---|
| U01 Quản trị hệ thống | Toàn quyền thao tác trên mọi nội dung: đăng banner/tin tức, đánh giá và chốt điểm, sửa mọi dự án, xóa, xuất dữ liệu; quản lý tài khoản, phạm vi dự án, **chỉnh ma trận quyền**; xem nhật ký |
| U02 Ban quản lý | Như U01 trên dữ liệu chương trình/dự án: tạo chương trình và dự án, tuyển chọn, chốt baseline, đăng nội dung trang chủ, đánh giá chính thức, duyệt QR/giai đoạn, nghiệm thu; **gán phạm vi dự án cho tài khoản**; không quản lý tài khoản và ma trận |
| U03 Trưởng nhóm | Chỉ dự án của mình: sửa mô tả/lĩnh vực/nhu cầu kết nối, giao và nghiệm thu nhiệm vụ, nhật ký, KPI, thành viên, sản phẩm, tài chính, tự đánh giá; **đề xuất** công khai QR; không tự xác minh dữ liệu của mình |
| U04 Thành viên | Dự án của mình: ghi nhật ký, sản phẩm, nộp minh chứng; cập nhật nhiệm vụ do mình phụ trách (đạt 100% thì sang "Chờ duyệt"); tự đánh giá năng lực; **đề xuất** sửa thông tin dự án; KPI chỉ khi được cấp riêng |
| U05 Cố vấn | Dự án được giao: ghi phiên cố vấn, xác minh dữ liệu, đánh giá, nộp minh chứng; **đề xuất** nhiệm vụ và chuyển giai đoạn |
| U06 Hội đồng | Dự án được giao: đánh giá, chốt điểm chính thức, duyệt chuyển giai đoạn, xác minh; chấm hồ sơ đăng ký |
| U07, U08 | Chỉ dự án được chia sẻ, xem tài chính được chia sẻ, gửi đề nghị kết nối |
| U09 Khách | Chỉ nội dung công khai, gửi đăng ký và đề nghị kết nối |

Điểm khác bản gốc (PDF 9.2): U01 và U02 được nâng lên thao tác toàn bộ nội dung theo yêu cầu vận hành (bản gốc U01 chỉ quản tài khoản, U02 "theo quyền"). Có thể đổi lại ngay ở ma trận.

Cơ chế đi kèm:
- **Phạm vi dự án**: mỗi tài khoản có danh sách dự án được gán (hoặc dự án đã chia sẻ cho vai trò đó). Form chỉ cho chọn dự án trong phạm vi; gửi mã dự án ngoài phạm vi bị từ chối.
- **Hàng chờ duyệt**: đề xuất của cố vấn (nhiệm vụ) và thành viên (sửa thông tin) chỉ áp dụng sau khi người có thẩm quyền duyệt.
- **Loại điểm đánh giá**: Tự đánh giá / Người đánh giá / Chính thức; chỉ điểm Chính thức dùng để so sánh tiến bộ.
- **Nghiệm thu**: người nhận việc không tự đặt "Hoàn thành".
- **Quyền cấp riêng**: một số quyền (ví dụ cập nhật KPI của thành viên) chỉ có hiệu lực khi quản trị cấp cho đúng tài khoản.
- **Chỉnh ma trận**: U01 vào Sitemap & module > Quản lý tài khoản và phân quyền. Bấm "Xuất file ghi đè" rồi dán nội dung vào `assets/js/policy-override.js` để áp dụng cho mọi người dùng trên GitHub.
- **Nội dung trang chủ**: mục "Nội dung công khai và tin tức" (U01, U02) sửa banner, thông báo nổi bật, giới thiệu và đăng tin.

Lưu ý như phần đăng nhập: quyền được kiểm tra ở trình duyệt nên chỉ đủ cho chạy thử. Khi triển khai thật phải kiểm tra lại ở máy chủ và cơ sở dữ liệu.


## Quản lý hình ảnh (khung ảnh cho tài khoản admin)

Tài khoản có quyền **media.manage** (mặc định U01 và U02) thấy nút **📷 Tải ảnh lên / Thay ảnh** ở mọi khung ảnh, cùng nút **🖼 Quản lý ảnh** ở góc trái dưới màn hình. Trưởng nhóm (U03) có quyền **media.project**: chỉ đổi ảnh bìa dự án của mình. Hai quyền này chỉnh được trong ma trận phân quyền (nhóm "Nội dung công khai").

Các vị trí có khung ảnh:

| Vị trí | Tỷ lệ | Ghi chú |
|---|---|---|
| Logo ĐHQGHN (thanh điều hướng) | giữ nguyên, PNG | chỉ đổi trong bảng Quản lý ảnh |
| Ảnh nền banner trang chủ | 3:1 (1920×640) | tự phủ lớp màu để chữ dễ đọc |
| Ảnh giới thiệu chương trình | 4:3 | mục "Về chương trình" |
| Thư viện hoạt động (6 ảnh) | 3:2 | mục "Khoảnh khắc chương trình", tự ẩn khi chưa có ảnh |
| Logo đối tác, nhà tài trợ (6 logo) | giữ nguyên, PNG | mục "Đối tác và nhà tài trợ", tự ẩn khi chưa có ảnh |
| Ảnh dự án (thẻ, hồ sơ, danh sách) | 16:9 | mỗi mã dự án một ảnh |
| Ảnh thành viên | vuông | chỉ dùng khi cá nhân đồng ý hiển thị |
| Ảnh tin tức | 16:9 | mỗi tin một ảnh, ở mục Nội dung công khai và tin tức |

Cách dùng: bấm nút trên khung > chọn ảnh JPG/PNG/WebP (tối đa 15 MB) > kéo và phóng to để chọn phần hiển thị > "Dùng ảnh này". Ảnh được cắt đúng tỷ lệ, nén và lưu tạm **trong trình duyệt của bạn** (IndexedDB), nên chỉ bạn thấy cho tới khi xuất bản.

**Xuất bản để mọi người cùng thấy:**
1. Bấm **🖼 Quản lý ảnh > Tải gói xuất bản (.zip)**.
2. Giải nén, chép thư mục `assets` vào repository GitHub, giữ nguyên đường dẫn (gói đã gồm `assets/js/media-manifest.js`), rồi commit.
3. Sau 1–2 phút website cập nhật; bản nháp trong trình duyệt tự được dọn.

Gỡ hẳn một ảnh đã xuất bản: xóa file ảnh trong repository và xóa khóa tương ứng trong `assets/js/media-manifest.js`.

Giới hạn: bản nháp chỉ nằm trong trình duyệt đã tải lên (xóa dữ liệu duyệt web sẽ mất, nên xuất bản sớm). Muốn tải ảnh lên là hiện ngay cho mọi người, không qua bước chép vào GitHub, cần máy chủ lưu trữ (ví dụ Supabase Storage); quyền `media.manage` và `media.project` đã sẵn để nối vào.

## Thay đổi để vận hành chuyên nghiệp hơn

- Đặt `demoHint:false` trong `assets/js/accounts.js`: cửa sổ đăng nhập không còn liệt kê tài khoản dùng thử. Mật khẩu demo vẫn hoạt động, **hãy đổi trước khi công bố** (xem phần Đăng nhập ở trên).
- Thêm mô tả trang, ảnh đại diện tab (favicon), thẻ chia sẻ mạng xã hội, liên kết "Bỏ qua điều hướng", viền focus rõ cho bàn phím, tôn trọng chế độ giảm chuyển động.
- Làm lại banner, thêm mục giới thiệu, thư viện hoạt động, đối tác, chân trang có liên hệ và liên kết nhanh; thêm trang `404.html`.
- Dự án, nhân sự và số liệu hiển thị vẫn là **dữ liệu minh họa** và được ghi rõ như vậy; thay bằng dữ liệu thật khi có máy chủ.


## Liên kết dữ liệu giữa các tab và ngày kết thúc tùy chọn

- **Ngày kết thúc dự án không bắt buộc.** Dự án mới theo dõi theo thời gian thực. Khi chưa có ngày kết thúc, hệ thống tính kế hoạch từ hạn của từng nhiệm vụ (nếu có); chưa có thì trạng thái là "Chưa có mốc kế hoạch", không báo lỗi. Ngày bắt đầu và hạn của nhiệm vụ ở ADM06 cũng không bắt buộc.
- **Một nguồn dữ liệu theo mã dự án** (`assets/js/data.js`, `window.IJP_DATA`). Nhiệm vụ nằm trong hồ sơ dự án (`j.tk`), dùng chung giữa tab Dự án & hồ sơ QR, tab Tiến độ và ADM06. KPI, nhật ký, sản phẩm, thành viên, cố vấn, đánh giá, năng lực, kết nối, phễu khách hàng đều lưu theo mã dự án và hiện ở mọi tab liên quan.
- **6 dự án mẫu** (GreenPack, SmartFarm, EduAI, EcoWater, MediTrack, RecycleGo) được nạp đủ số liệu dựng từ danh mục `FP/FU` ở trang Giới thiệu: người dùng thử, khách trả tiền, phiên bản, mức trưởng thành, hành trình, thành viên và điểm năng lực. Nhờ đó con số ở trang Giới thiệu khớp với các tab chức năng. Nút "Nạp dự án mẫu" (khi chưa có dự án) dùng bộ số liệu mục 10.1.
- **Tab có ô chọn dự án** (`assets/js/links.js`): Tiến độ, Trưởng thành & thị trường, Hồ sơ năng lực, Kết nối; Dashboard có thêm thẻ thành viên, phiên cố vấn, dự án có MVP, doanh thu, vốn huy động.
- **Hồ sơ dự án** có thêm tab Sản phẩm, Đội ngũ, Cố vấn; các tab Hành trình, Chỉ số, Minh chứng đọc từ dữ liệu chung cho mọi dự án (không chỉ dự án mẫu).
- **Hồ sơ công khai (QR)** chỉ hiện dữ liệu đã duyệt công khai; doanh thu, chi phí và dữ liệu nội bộ bị ẩn.
- **Mục mới** "Kiểm chứng khách hàng" (Sitemap & module > CV) để nhập số khách tiếp cận, quan tâm, dùng thử, có ý định mua, trả tiền; tab Trưởng thành & thị trường tự vẽ phễu.
- Dữ liệu cũ được chuyển tự động: kho nhiệm vụ riêng (`ijp_tasks`) gộp vào hồ sơ dự án; dự án mẫu cũ được nạp lại đủ số liệu.


## So sánh tất cả dự án trong từng tab chức năng

Các tab **Tiến độ**, **Trưởng thành & thị trường**, **Hồ sơ năng lực** vẫn là các tab riêng, nhưng mỗi tab hiện **toàn bộ dự án ươm tạo để so sánh**. Thanh trên cùng (dính khi cuộn) có lọc theo giai đoạn, sắp xếp, "Mở rộng / Thu gọn tất cả". Ba tab chỉ hiện với tài khoản có quyền xem dữ liệu dự án (đăng nhập U01–U08 theo ma trận); khách chưa đăng nhập không thấy. Mỗi dự án có một màu cố định xuyên suốt các biểu đồ.

- **Tiến độ**: thẻ tổng hợp (số dự án, tiến độ trung bình, đúng tiến độ / cần theo dõi / chậm); bảng so sánh (tiến độ thực tế kèm vạch kế hoạch, chênh lệch, trạng thái, việc xong, quá hạn); biểu đồ tiến độ qua các kỳ của mọi dự án (căn theo tháng kể từ ngày bắt đầu); lộ trình tất cả dự án trên một trục thời gian có vạch hôm nay.
- **Trưởng thành & thị trường**: bảng MI theo 6 chiều (ô đậm = điểm cao) và mức tiến bộ; radar nhiều dự án chồng lên nhau (bỏ chọn để bớt đường); bảng phễu khách hàng cùng tỷ lệ giữa các bước; xếp hạng tỷ lệ chuyển đổi; biểu đồ tăng trưởng nhiều dự án, đổi chỉ số bằng ô chọn.
- **Hồ sơ năng lực**: bảng so sánh mọi thành viên theo 8 năng lực; năng lực trung bình theo dự án; xếp hạng mức tiến bộ.
- Mỗi tab là **một trang dài**: phần so sánh ở trên, bên dưới là **toàn bộ các dự án được trình bày đầy đủ và mở sẵn**, kéo xuống để xem lần lượt (có nút nhảy tới từng dự án, nút Mở rộng/Thu gọn tất cả nếu muốn gọn lại). Trong tab Tiến độ, mục này có **Quá trình phát triển theo thời gian**, chia theo kỳ (khoảng 1 tháng từ ngày bắt đầu):
  - **Đã làm** trong kỳ: nhiệm vụ (kèm ngày, người phụ trách, đã hoàn thành hay còn dở, việc kéo dài sang kỳ sau), nhật ký, phiên cố vấn, phiên bản sản phẩm.
  - **Kết quả và đánh giá**: tiến độ đầu kỳ → cuối kỳ so với kế hoạch, các chỉ số thay đổi (từ → đến), điểm trưởng thành nếu có đánh giá, và xếp loại tự tính.
  - Các kỳ **dự kiến** tiếp theo đến khi **hoàn thành ươm tạo**; dự án đã tốt nghiệp ghi kết quả cuối.
- Khi chưa có lịch sử cập nhật tiến độ từ ngày bắt đầu, phần trước lần cập nhật đầu tiên được nội suy và ghi "ước tính".
- Dữ liệu mẫu của 6 dự án có ngày cho nhật ký, đánh giá trưởng thành, năng lực; tỷ lệ phễu khác nhau giữa các dự án (phiên bản dữ liệu mẫu 3). Lần mở đầu tiên sau khi cập nhật, các bản ghi mẫu cũ của 6 dự án này được thay bằng bản mới; bản ghi bạn nhập sau đó được giữ.
- Đánh giá trưởng thành và năng lực nhập mới tự ghi ngày để xếp đúng kỳ.

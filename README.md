# Website Nhóm 2 – 26C01 – Kỹ năng mềm

**Link website:** https://khangnguyen196.github.io/nhom2-26c01/

Website tĩnh (HTML/CSS/JS), không cần cài đặt gì. Mở `index.html` bằng trình duyệt là xem được.

## Cấu trúc

| File | Trang |
|---|---|
| `index.html` | Trang chủ |
| `thanh-vien.html` | Thành viên (5 thẻ) |
| `thanh-vien-chi-tiet.html?id=khang` | Trang riêng từng thành viên (`khang`, `thanh`, `niem`, `an`, `bang`) |
| `hoat-dong.html` | Hoạt động |
| `noi-quy.html` | Nội quy nhóm |
| `de-an.html` | Đề án |
| `san-pham.html` | Sản phẩm |
| `tai-lieu.html` | Tài liệu |

- `assets/js/data.js` — **toàn bộ nội dung website**. Chỉ cần sửa file này.
- `assets/js/main.js` — dựng giao diện từ `data.js` (thường không cần sửa).
- `assets/css/style.css` — màu sắc, phông chữ. Đổi màu ở các biến `--blue`, `--yellow` đầu file.
- `assets/img/` — logo, poster, ảnh thành viên (`members/`), ảnh đề án và sản phẩm (`de-an/`).
- `assets/docs/` — hợp đồng nhóm (bản đã che số điện thoại), slide PDF.

## Cập nhật nội dung

**Thay logo / ảnh:** chép ảnh mới vào `assets/img/` rồi sửa đường dẫn trong `data.js`
(`group.logo` cho đầu trang, `group.logoFull` cho Trang chủ, `members[].photo`). Ảnh chân dung nên **vuông, cùng kích thước** (ví dụ 600×600).

**Thành viên:** thêm từng dòng vào `contributions` khi có đóng góp mới (để trống thì trang chi tiết ẩn mục này).
Email chỉ hiện khi điền `email` **và** đặt `showEmail: true` (khi thành viên đồng ý).

**Đăng bài Hoạt động sau mỗi buổi họp:** trong `activities`, chép một khối `{ ... }`, sửa ngày (`"2026-10-23"`), tuần, loại,
tiêu đề, tóm tắt, kết quả và ảnh (`photos: ["assets/img/activities/tuan2-1.jpg"]`, để `[]` nếu không có ảnh). Bài mới tự lên đầu.
Khối mẫu nằm sẵn (dạng comment) trong `activities` của `data.js`.

**Hợp đồng nhóm:** file gốc `Nhom2_BB THANH LAP NHOM (2).pdf` có **số điện thoại và email** — không đăng trực tiếp.
Bản đã che sẵn: `assets/docs/hop-dong-nhom.pdf` và 4 ảnh `hop-dong-nhom-1..4.jpg` (khai báo ở `rules.contract`, `rules.contractImages`).

**Sản phẩm (tuần 8):** dán link YouTube vào `products.youtube`, ảnh poster vào `products.poster`,
slide vào `products.slides`: file PDF trong `assets/docs/` (máy tính hiện khung xem, điện thoại chỉ hiện nút mở / tải)
hoặc link Google Slides (Tệp → Chia sẻ → Xuất bản lên web).

## Xem thử trên máy

Mở thẳng `index.html`, hoặc chạy server tĩnh rồi vào http://localhost:8000:

```bash
python -m http.server 8000
```

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `nhom2-26c01`), để **Public**.
2. Tải toàn bộ thư mục lên (trừ file `.docx` và file hợp đồng gốc có số điện thoại).
3. Vào **Settings → Pages → Branch: `main` / root → Save**.
4. Sau 1–2 phút website có ở `https://<tên-github>.github.io/nhom2-26c01/` — ghi link này vào báo cáo (mục Sản phẩm).

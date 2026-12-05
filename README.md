# THẢO ĐO ĐẠC — đo mặt bằng, dựng 3D, xuất SketchUp

Ứng dụng web chạy độc lập (PWA), dùng được trên điện thoại và máy tính, cài được lên màn hình chính, chạy offline sau lần mở đầu tiên.

## Đưa lên GitHub để có link

1. Vào github.com → **New repository** (ví dụ tên `do-mat-bang`), chọn **Public**.
2. **Add file → Upload files**, kéo toàn bộ file trong thư mục này vào (`index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`), rồi **Commit changes**.
3. Vào **Settings → Pages**. Ở mục *Build and deployment*, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, link là `https://TEN-GITHUB.github.io/do-mat-bang/`.

## Dùng ngoài công trình

- Mở link bằng Chrome (Android) hoặc Safari (iPhone) **khi có mạng một lần**, để ứng dụng lưu bộ nhớ đệm.
- Cài lên máy: Android bấm **Cài đặt ứng dụng** (hoặc nút "Cài lên máy" trong ⚙); iPhone bấm **Chia sẻ → Thêm vào MH chính**.
- Sau đó mở được khi không có sóng. Dữ liệu tự lưu trong máy; nên bấm **Lưu dự án** (⚙) để xuất file JSON dự phòng.
- Màn hình được giữ sáng khi đang đo.

## Xuất sang SketchUp

Trong chế độ 3D, bấm **.DAE** (khuyên dùng), **.DXF** hoặc **.OBJ**. Trong SketchUp: File → Import → chọn file → Save thành `.skp`. Đơn vị mét, trục Z hướng lên.

## Tùy chọn: chạy 3D offline hoàn toàn

Mặc định thư viện 3D (three.js r128) tải từ cdnjs và được lưu đệm. Nếu muốn tự chủ, tải file `three.min.js` bản r128 và đặt cạnh `index.html`; ứng dụng sẽ ưu tiên dùng file này.

Khi sửa mã và đưa lên lại, đổi `V="ishum-do-v1"` trong `sw.js` thành `v3` để điện thoại cập nhật bản mới.

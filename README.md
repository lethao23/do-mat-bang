# THẢO ĐO ĐẠC — đo mặt bằng, dựng 3D, xuất SketchUp

Ứng dụng web chạy độc lập (PWA), dùng được trên điện thoại và máy tính, cài được lên màn hình chính, chạy offline sau lần mở đầu tiên.

## Tính năng vẽ

- **Vẽ:** lướt ngón tay hoặc bút để vẽ tường. Một nét có thể gồm nhiều đoạn, nét quay về điểm đầu sẽ tự khép kín phòng. Tự bám góc vuông, lưới và điểm có sẵn.
- **Bút:** khi phát hiện bút, ngón tay chỉ cuộn/thu phóng bản vẽ, bút để vẽ. Có thể bật/tắt trong ⚙ → Chế độ bút.
- **Tẩy:** chạm hoặc lướt qua tường, cửa, cột, thang, chữ để xóa. Có nút Hoàn tác.
- **Cột** (vuông/tròn), **Thang** (lướt từ chân thang theo hướng đi lên), **Chữ** (ghi chú tên khu vực, có nút chọn nhanh).
- **3D** khớp với 2D: cùng kích thước tường, cửa, cột, thang; nút "Nhìn từ trên (khớp 2D)". Chữ ghi chú hiện trong 3D; cột và thang được xuất sang SketchUp.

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

Khi sửa mã và đưa lên lại, đổi `V="ishum-do-v1"` trong `sw.js` thành `v4` để điện thoại cập nhật bản mới.

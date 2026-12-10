# THẢO ĐO ĐẠC — đo mặt bằng, dựng 3D, xuất SketchUp

Ứng dụng web chạy độc lập (PWA), dùng được trên điện thoại và máy tính, cài được lên màn hình chính, chạy offline sau lần mở đầu tiên.

## Tính năng vẽ

- **Vẽ:** lướt ngón tay hoặc bút để vẽ tường. Một nét có thể gồm nhiều đoạn, nét quay về điểm đầu sẽ tự khép kín phòng. Tự bám góc vuông, lưới và điểm có sẵn.
- **Bút:** khi phát hiện bút, ngón tay chỉ cuộn/thu phóng bản vẽ, bút để vẽ. Có thể bật/tắt trong ⚙ → Chế độ bút.
- **Tẩy:** chạm hoặc lướt qua tường, cửa, cột, thang, chữ để xóa. Có nút Hoàn tác.
- **Cột** (vuông/tròn), **Thang** (lướt từ chân thang theo hướng đi lên), **Chữ** (ghi chú tên khu vực, có nút chọn nhanh).
- **3D** khớp với 2D: cùng kích thước tường, cửa, cột, thang; nút "Nhìn từ trên (khớp 2D)". Chữ ghi chú hiện trong 3D; cột và thang được xuất sang SketchUp.

## Bản cập nhật mới (v6)

- **Bản vẽ theo chuẩn thi công:** chuỗi kích thước có vạch xiên và đường gióng (từng đoạn tường, cửa, cột, và tổng); cửa đi có khung, cánh cửa và cung mở, cửa sổ ký hiệu 4 nét; cột tô đặc; ký hiệu D1, S1, C1 và bảng thống kê. PDF in tường xám nhạt viền đen, tỉ lệ chuẩn 1:10, 1:20, 1:25, 1:50, 1:100, 1:200...
- **Chạm vào bất kỳ con số nào** (kích thước tường, đoạn cách cửa, bề rộng cửa, cột, số bậc thang) để sửa; ô nhập tự được chọn sẵn. Chạm ra ngoài thì bảng tự ẩn.
- **Cửa:** chọn nhanh kích thước chuẩn, chỉnh "Cách trước/Cách sau", đổi bản lề, đổi chiều mở.
- **Cầu thang:** kiểu Thẳng hoặc Chữ U; tự tính số bậc theo cao tầng; hiện "LÊN", số bậc, bậc cao × bậc rộng và cảnh báo khi không đạt chuẩn (bậc cao 150–190, rộng 240–320).
- **Khác:** nút Làm lại (Redo), phím Delete / Ctrl+Z / Ctrl+Y / Esc trên máy tính, chọn nhanh độ dày tường 100/110/150/200/220/300.

## Bản cập nhật trước (v5)

- **Thu gọn bảng:** mọi bảng có nút mũi tên ở góc phải để ẩn đi xem bản vẽ/model; bấm "Hiện bảng" để mở lại. Trong 3D, chạm vào model là bảng tự thu gọn.
- **Cột:** hiện kích thước ngay cạnh cột (300×300), tự trừ vào chiều dài tường và diện tích sàn. Cột đặt sát góc/tường theo mặt trong của tường và đi theo khi sửa số đo tường.
- **Nền trắng, không ô vuông;** có thước tỉ lệ ở góc trên trái.
- **Vẽ:** hai chế độ, "Nét tay" (lướt để vẽ, tự nắn thẳng) và "Chấm 2 điểm" (chạm 2 điểm rồi nhập Dài và Góc cho chuẩn). Nút "Bám thẳng" Bật/Tắt để vẽ đường nghiêng tự do. Bắt điểm chuẩn vào đỉnh có sẵn và thẳng hàng với đỉnh khác.
- **Trang bản vẽ:** nút "+ Trang mới" để thêm trang (ví dụ tầng 2); xuất PDF được tất cả trang.

## Bản cập nhật trước

- **Sửa số đo:** chạm vào con số kích thước trên tường, nhập số thật đã đo rồi Enter. Hình chữ nhật vẫn giữ là hình chữ nhật.
- **Nét tay tự thẳng:** lướt tay hoặc bút vẽ nháp, khi thả tay sẽ tự nhận dạng thành đường thẳng, vuông góc, 45°, tự khép kín.
- **Cột bắt chuẩn:** chạm gần góc phòng thì cột nằm sát vào góc trong; chạm gần tường thì cột dán sát mặt tường.
- **Tổng kết:** nút "Tạo model 3D" và "Xuất PDF" (chọn khổ A4/A3/A2/A1, hướng giấy; tự chọn tỉ lệ chuẩn 1:20, 1:50, 1:100... để bản vẽ vừa khổ giấy, có khung tên).
- **3D kiểu SketchUp:** nền trắng, mặt xám nhạt, viền đen.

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

Khi sửa mã và đưa lên lại, đổi `V="ishum-do-v1"` trong `sw.js` thành `v7` để điện thoại cập nhật bản mới.

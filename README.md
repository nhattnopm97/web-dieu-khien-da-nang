# Điều khiển đa năng — Trang giới thiệu & Chính sách quyền riêng tư

Dự án web tĩnh độc lập phục vụ giới thiệu ứng dụng **Điều khiển đa năng** (`com.phanmanhnhat.iracremote`) và cung cấp đường dẫn **Privacy Policy** công khai cho Google Play Console.

## Cấu trúc thư mục

- `index.html`: Trang chủ giới thiệu ứng dụng + tóm tắt quyền riêng tư + Hỏi đáp nhanh.
- `huong-dan.html`: Hướng dẫn sử dụng cho bản 1.6 trở lên.
- `privacy.html`: Chính sách quyền riêng tư đầy đủ (Việt/Anh), là bản duy nhất có hiệu lực và được dẫn từ Google Play và trong ứng dụng.
- `co-gi-moi.html`: Thay đổi trong từng phiên bản. Mỗi lần ra bản mới, thêm một mục ở trên cùng và đổi số phiên bản trong `index.html`.
- `styles.css`: Giao diện chuẩn **Cool Air Light** đồng bộ với ứng dụng Android.
- `assets/app-icon.png`: Biểu tượng ứng dụng 512×512.
- `.nojekyll`: Đảm bảo GitHub Pages phục vụ file tĩnh trực tiếp.

## Cách xem trước trên máy

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory .
```

Mở trình duyệt tới `http://localhost:8765`.

## Cách host lên GitHub Pages

1. Tạo repository **Public** trống trên GitHub với tên `dieu-khien-da-nang-web`.
2. Cập nhật email hỗ trợ trong `index.html` và `privacy.html`, commit rồi push lên nhánh `main`:
   ```bash
   git push -u origin main
   ```
3. Trên GitHub vào **Settings → Pages** → **Deploy from a branch** → chọn nhánh **`main`** (`/ (root)`) → **Save**.
4. Link công khai sau khoảng 30 giây: `https://nhattnopm97.github.io/dieu-khien-da-nang-web/`

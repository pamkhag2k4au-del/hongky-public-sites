# Hồng Ký Public Sites (Repo Public — GitHub Pages `0đ` 24/7)

Chứa **100% nội dung công khai an toàn** (0% dữ liệu tài chính, 0% CCCD/SĐT khách, 0% token/mật khẩu):
- `/portal/` — Cổng Moodboard Quản trị & Tiến độ công khai (`cong-quan-tri-public/`)
- `/thien-y/` — Website Sủi Cảo Thiên Ý (giao diện F&B hiện đại)
- `/` — Trang điều hướng chung sang Portal, Sủi Cảo Thiên Ý và `https://lms.hongkymigia.vn`

## 3 bước đẩy lên GitHub chạy 24/7 ngay (tắt máy vẫn chạy)
1. Tạo 1 repo **Public** trên GitHub của bạn (ví dụ `hongky-public-sites`).
2. Chạy trong PowerShell tại thư mục này:
   ```powershell
   git init -b main
   git add .
   git commit -m "Deploy Hong Ky Public Portal & Website Thien Y"
   git remote add origin https://github.com/<TEN_TAI_KHOAN>/hongky-public-sites.git
   git push -u origin main
   ```
3. Vào **Settings → Pages → Source = GitHub Actions** → tự chạy sau 30 giây.
   - Muốn gắn tên miền **`portal.hongkymigia.vn`**: thêm bản ghi `CNAME portal -> <TEN_TAI_KHOAN>.github.io` trên DNS của `hongkymigia.vn` rồi điền `portal.hongkymigia.vn` vào ô **Custom domain**.

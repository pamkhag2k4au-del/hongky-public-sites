# Website Riêng — Sủi Cảo Thiên Ý (Độc lập 100% với Web Nội Bộ `5173`)

Dự án web tĩnh (Static Web) thuần HTML/CSS/JS cho thương hiệu **Sủi Cảo Thiên Ý** (Công ty CP Hồng Ký Group — MST `0319357389`), sẵn sàng deploy miễn phí **0đ hosting** lên **GitHub Pages** (chạy online 24/7 kể cả khi tắt máy tính).

## Cấu trúc thư mục
- `index.html` — Trang chủ đầy đủ (Hero Full-Bleed, 4 số liệu, 5 món Thực Đơn Tinh Hoa, bảng giá 40 món có lọc danh mục, 3 Combo chính thức, 3 Cách Thưởng Thức, Ghé Thăm Chúng Tôi, Modal Đặt bàn & Đặt món, Footer 4 cột).
- `styles.css` — Giao diện tối sang trọng (`#240E0E` / `#B3122E` / `#F5C542` / `#FFF8E7`), font `Playfair Display` + `Be Vietnam Pro` hỗ trợ 100% tiếng Việt, responsive Desktop & Mobile.
- `app.js` — Bộ lọc thực đơn công khai, giỏ món, gửi yêu cầu Đặt bàn / Đặt món qua API Bridge (`thien-y-public-bridge`) thẳng về Quản lý / Thu ngân.
- `assets/` — 100% ảnh món thật, logo gốc `Asset 6`, 3 ảnh combo đủ món, không gian quán.
- `data/menu-public.json` — Dữ liệu 40 món công khai (chỉ 5 trường công khai, không có bất kỳ dữ liệu nội bộ nào).

## Đưa lên đám mây GitHub Pages (0đ/tháng, chạy 24/7)
```powershell
npx wrangler pages deploy d:\Hongky-vanhanh\web-sui-cao-thien-y --project-name sui-cao-thien-y
```
Sau khi deploy, GitHub Pages cấp ngay link HTTPS 24/7 (HTTPS chuẩn, không quảng cáo). Có thể gắn tên miền riêng (`suicaothieny.vn`) trực tiếp trong GitHub Pages Settings.

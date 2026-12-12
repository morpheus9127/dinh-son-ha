---
trigger: glob
globs: apps/web/app/**
description: Luật cho giao diện mobile-first
---

- Thiết kế cho 360×800 trước. Vùng chạm tối thiểu 44×44 px. Điều hướng chính dùng được một tay.
- Không thao tác nào chỉ làm được bằng rê chuột hoặc chuột phải.
- Mọi chữ người chơi thấy đi qua i18next. Thêm khoá vào cả `vi-VN` và `en-US`.
- Mọi màn có trạng thái trống, đang tải, lỗi.
- Dùng token thiết kế (màu, chữ, khoảng cách), không viết cứng giá trị.
- Không dùng hình từ `@pillage-first/graphics`. Hình mới ghi nguồn vào `assets/NGUON-TAI-SAN.md`.
- Trước khi mở PR: chạy skill `kiem-mobile`, đính ảnh 360×800 và 1440×900 vào PR.

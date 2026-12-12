---
trigger: glob
globs: packages/**
description: Luật cho lõi mô phỏng tất định
---

Bạn đang đụng vào lõi mô phỏng. Lõi thuộc vùng của Codex: nếu bạn không phải tác tử kỹ thuật, chỉ đọc, không sửa, trừ khi issue ghi rõ.

- Không gọi trực tiếp `Date.now()`, `new Date()`, `performance.now()`, `Math.random()`. Dùng đồng hồ và bộ sinh số ngẫu nhiên được tiêm vào.
- Mọi thay đổi trạng thái đi qua lệnh ghi được vào nhật ký lệnh.
- Đổi cấu trúc dữ liệu phải có migration và test mở bản lưu cũ.
- Chạy skill `kiem-tat-dinh` trước khi mở PR.

---
name: ban-giao-pr
description: Dùng khi chuẩn bị mở hoặc cập nhật pull request, để điền đủ mẫu PR của dự án, chạy kiểm tra cuối và viết mục "Cách Tuấn kiểm".
---

# Mở PR đúng chuẩn dự án

## Khi nào dùng
Ngay trước khi mở PR, hoặc khi cập nhật mô tả PR sau khi sửa theo góp ý.

## Các bước
1. Chạy lại kiểu, lint, test liên quan và `node scripts/soat-giay-phep.mjs`. Ghi lệnh và kết quả (đạt hay trượt, số test).
2. Nếu đụng giao diện: chạy skill `kiem-mobile`, lấy ảnh 360×800 và 1440×900.
3. Nếu đụng lõi hoặc lưu/tải: chạy skill `kiem-tat-dinh`.
4. Nếu có nhãn hoặc nội dung online: chạy skill `soat-chong-gian-lan`, dán kết quả.
5. Điền `.github/pull_request_template.md`, đủ mọi mục. Mục nào không áp dụng ghi "Không áp dụng" và lý do một câu.
6. Viết "Cách Tuấn kiểm": 3–7 bước bấm trên điện thoại, mỗi bước có kết quả mong đợi. Không có bước nào cần đọc code hay mở công cụ lập trình.
7. Viết "Điều chưa chắc": chỗ bạn đoán, chỗ cần Tuấn quyết. Không có thì ghi "Không có".
8. Tiêu đề PR theo Conventional Commits, tiếng Anh. Thân PR tiếng Việt. Gắn nhãn `tac-nhan:codex` hoặc `tac-nhan:antigravity`, và đúng một nhãn mức theo mục "Mức rủi ro" trong AGENTS.md. Phân vân giữa hai mức thì chọn mức cao hơn. Ghi `Closes #<số>`.

## Không làm
Không tự merge. Không yêu cầu chính mình soát.

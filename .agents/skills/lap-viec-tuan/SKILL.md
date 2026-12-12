---
name: lap-viec-tuan
description: Dùng đầu tuần khi Tuấn đưa một đặc tả, danh sách mục tiêu, hoặc kết quả khám UX và muốn tách thành các issue sẵn sàng giao cho Codex và Antigravity.
---

# Lập việc cho tuần

## Đầu vào
Đặc tả, ADR, ghi chú khám UX, hoặc danh sách mục tiêu Tuấn dán vào.

## Các bước
1. Tách thành 4–6 việc, mỗi việc vừa một PR (dưới khoảng 400 dòng thay đổi), làm được độc lập hoặc ghi rõ việc nào phải làm trước.
2. Với mỗi việc, soạn theo mẫu `.github/ISSUE_TEMPLATE/viec.yml`: mục tiêu một câu, tiêu chí chấp nhận kiểm được không cần đọc code, phạm vi thư mục, chủ theo bảng vùng sửa trong AGENTS.md, mức mô hình, rủi ro giấy phép, mức rủi ro dự kiến (A, B, C).
3. Tính năng online thì dùng mẫu `tinh-nang-online.yml` và điền nháp 5 câu hỏi. Đánh dấu "cần Gemini Nhiệm vụ và ChatGPT Work phản biện" thay vì tự kết luận.
4. Cân tải: không quá 3 việc cho mỗi tác tử, không quá 2 việc mức C trong tuần.
5. **Trình danh sách cho Tuấn duyệt trước,** dạng bảng ngắn. Chỉ tạo issue sau khi Tuấn đồng ý: `gh issue create --title ... --body-file ... --label tac-nhan:<codex|antigravity>`. Không gắn nhãn `san-sang`: nhãn đó do Tuấn gắn.

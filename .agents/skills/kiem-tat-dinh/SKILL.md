---
name: kiem-tat-dinh
description: Dùng khi thay đổi lõi mô phỏng, lưu/tải, thời gian offline, hoặc nhật ký lệnh, để chứng minh lõi vẫn tất định và bản lưu cũ vẫn mở được.
---

# Kiểm tính tất định và bản lưu

## Các bước
1. Tìm lời gọi cấm trong phần lõi bị đụng: `Date.now`, `new Date`, `performance.now`, `Math.random`, duyệt `Object.keys` hoặc `Map` mà thứ tự ảnh hưởng kết quả, số thực ở chỗ so sánh bằng. Liệt kê kèm tệp và dòng.
2. Chạy test phát lại nhật ký lệnh (sau cổng kỹ thuật sẽ có lệnh riêng, ghi trong AGENTS.md mục "Lệnh"). Yêu cầu: cùng seed và cùng nhật ký cho cùng mã băm trạng thái trên Node và trên trình duyệt.
3. Chạy test mở mọi bản lưu trong `tests/fixtures/ban-luu/`.
4. Nếu đổi cấu trúc dữ liệu: kiểm có migration và có test cho migration đó.
5. Thử tạm dừng, tua nhanh 10 lần, tiếp tục: trạng thái cuối phải giống chạy liền mạch.
6. Báo cáo: mỗi bước "đạt" hoặc "trượt", kèm lệnh và kết quả. Trượt bước nào là P0.

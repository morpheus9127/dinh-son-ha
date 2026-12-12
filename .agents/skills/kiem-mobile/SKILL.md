---
name: kiem-mobile
description: Dùng khi cần kiểm hoặc khám giao diện trên khung điện thoại và PC bằng trình duyệt, chụp ảnh làm bằng chứng cho PR hoặc cho đợt khám UX.
---

# Kiểm giao diện mobile-first

## Khung kiểm
- 360×800 (Android phổ thông, khung chính)
- 390×844 (iPhone)
- 1440×900 (PC)

## Các bước
1. Mở bản xem trước của PR hoặc bản chạy local trong trình duyệt tích hợp.
2. Với mỗi màn bị đụng (hoặc mọi màn nếu là đợt khám): chụp ở cả ba khung, đặt tên `<màn>-<rộng>x<cao>.png`.
3. Kiểm và ghi theo bảng:
   - Vùng chạm dưới 44×44 px
   - Chữ bị cắt, tràn, chồng lên nhau (thử thêm với chuỗi tiếng Việt dài)
   - Thao tác chỉ làm được bằng rê chuột hoặc chuột phải
   - Thiếu trạng thái trống, đang tải, lỗi
   - Phải cuộn ngang ở 360 px
   - Hình còn lấy từ đồ hoạ gốc Pillage First
4. Nếu có Playwright e2e cho màn đó: chạy `npx playwright test --project=mobile`.
5. Kết quả: bảng màn × lỗi, kèm ảnh. Với PR: đính ảnh vào PR. Với đợt khám: ghi vào `docs/ux/`.

## Không làm
Không sửa code trong đợt khám. Không chấm mức can thiệp thay Tuấn và Gemini: chỉ ghi quan sát.

---
name: soat-chong-gian-lan
description: Dùng khi thiết kế, làm hoặc soát bất kỳ tính năng online nào (máy chủ, tài khoản, bảng xếp hạng, thử thách tuần, phòng bạn bè, hợp tác, PvP) để tìm động cơ và cách gian lận trước khi code.
---

# Soát chống gian lận từ thiết kế

Đóng vai người chơi muốn thắng bằng mọi giá. Mục tiêu là tìm kẽ hở trong thiết kế, không phải viết hệ thống bắt gian lận.

## Các câu phải trả lời (ghi rõ từng câu)
1. **Động cơ:** người chơi được gì nếu gian lận? Thứ hạng, phần thưởng, lợi thế mang sang mùa sau, thứ đổi ra tiền được?
2. **Cách làm:** thử lần lượt
   - sửa bản lưu hoặc bộ nhớ trên máy
   - sửa, phát lại, làm giả gói tin gửi máy chủ
   - nhiều tài khoản, tài khoản phụ nuôi tài khoản chính
   - bot, kịch bản tự động
   - thông đồng giữa người chơi
   - lợi dụng giờ máy, múi giờ, mất kết nối, bỏ cuộc
3. **Máy chủ kiểm gì:** liệt kê mọi giá trị máy chủ nhận từ máy người chơi. Giá trị nào không phải "lệnh" mà là "kết quả" thì là P0.
4. **Tiền:** có gì quy ra tiền, mua bán hay trao đổi giữa người chơi không? Có là P0.
5. **Pháp lý:** bật tài khoản, bảng xếp hạng, máy chủ thì issue đã ghi "đã có ý kiến luật sư" chưa? Chưa là P0.

## Cách sửa ưu tiên
Bỏ động cơ trước (thưởng chỉ để khoe, mùa ngắn, xếp hạng nhóm nhỏ), rồi bỏ điều kiện (máy chủ tính, tự động hoá hợp lệ cho tất cả, một số điện thoại một tài khoản). Chỉ khi hai cách trên không đủ mới đề xuất phát hiện gian lận.

## Kết quả
Bảng: kẽ hở, mức (P0/P1/P2), đề xuất sửa thiết kế. Có P0 thì kết luận "Dừng, sửa thiết kế trước khi code".

---
name: soat-giay-phep
description: Dùng khi thêm hoặc đổi hình, icon, âm thanh, phông chữ, gói npm, chữ người chơi thấy, hoặc trước khi phát hành, để chắc chắn không vi phạm AGPL, giấy phép đồ hoạ gốc và thương hiệu Travian.
---

# Soát giấy phép và tài sản

## Các bước
1. Chạy `node scripts/soat-giay-phep.mjs`. Giai đoạn kiểm kê dùng `--bao-cao` để chỉ liệt kê.
2. Với mỗi tệp hình, âm thanh, phông chữ mới trong diff: có dòng tương ứng trong `assets/NGUON-TAI-SAN.md` (nguồn, giấy phép, người tạo) chưa. Chỉ chấp nhận MIT, CC0, hoặc tài sản của Tuấn có hợp đồng.
3. Với mỗi gói npm mới: ghi giấy phép (`npm view <gói> license`). Cờ đỏ: không ghi giấy phép, giấy phép thương mại, giấy phép cấm phái sinh.
4. Kiểm `LICENSE` và thông báo bản quyền gốc còn nguyên.
5. Trước phát hành: kiểm nút "Mã nguồn bản này" trỏ đúng tag.
6. Báo cáo theo danh sách. Chỗ chưa chắc về pháp lý ghi "CẦN KIỂM", không tự kết luận.

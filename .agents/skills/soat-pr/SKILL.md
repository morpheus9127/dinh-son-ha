---
name: soat-pr
description: Dùng khi được yêu cầu soát một pull request do tác tử khác viết (ví dụ "/soat-pr 42"). Đọc diff, chạy test, kiểm giao diện trên trình duyệt nếu cần, rồi để lại nhận xét theo mức P0, P1, P2.
---

# Soát chéo một PR

## Đầu vào
Số PR. Nếu người dùng ghi "soát mù" thì không đọc mô tả PR cho đến bước 5.

## Các bước
1. `gh pr checkout <số>` trong một worktree hoặc nhánh tạm. Không sửa nhánh của bên viết trừ khi được yêu cầu.
2. `gh pr diff <số>`: đọc toàn bộ thay đổi. Đối chiếu với issue liên quan và mục "Soát PR" trong AGENTS.md.
3. Chạy kiểu, lint, test của các gói bị đụng và `node scripts/soat-giay-phep.mjs`.
4. Theo loại thay đổi:
   - Giao diện: chạy skill `kiem-mobile` trên bản xem trước hoặc bản chạy local, chụp 360×800 và 1440×900.
   - Lõi, lưu/tải: chạy skill `kiem-tat-dinh`.
   - Online: chạy skill `soat-chong-gian-lan`.
5. Đọc mô tả PR. Làm thử từng bước trong "Cách Tuấn kiểm" nếu làm được trên trình duyệt. Ghi bước nào sai.
6. Viết nhận xét: một bình luận tổng và các bình luận theo dòng. Mỗi ý có nhãn **P0** (chặn merge), **P1** (nên sửa trước merge), **P2** (gợi ý). Kèm bằng chứng: lệnh, kết quả, ảnh, đoạn mã.
7. Kết luận một dòng: "Đạt", "Đạt sau khi sửa P0/P1", hoặc "Không đạt". Đăng bằng `gh pr review <số> --comment --body-file <tệp>`. Không dùng `--approve`: chỉ Tuấn duyệt.

## Không làm
Không nhận xét định dạng mà Biome đã lo. Không đề xuất viết lại ngoài phạm vi issue.

---
name: bao-cao-ngay
description: Dùng khi cần báo cáo tình trạng dự án đầu ngày (Automation "Báo cáo sáng") hoặc khi Tuấn hỏi "hôm nay có gì cần làm".
---

# Báo cáo ngày

Chỉ đọc, không sửa gì. Kết quả gọn trong một màn hình điện thoại.

## Thu thập
1. PR đang mở: `gh pr list --state open --json number,title,labels,isDraft,reviewDecision,statusCheckRollup,updatedAt`
2. Issue sẵn sàng: `gh issue list --state open --label san-sang --json number,title,labels`
3. CI trên `master`: `gh run list --branch master --limit 5 --json conclusion,name,createdAt`

## Viết báo cáo theo thứ tự
1. **Cần Tuấn làm ngay:** PR có CI xanh và kết luận soát "Đạt", xếp theo mức C, B, A. Ghi ước lượng thời gian kiểm (A 1 phút, B 5 phút, C 10–15 phút) và tổng.
2. **Đang kẹt:** PR có P0, CI đỏ, hoặc chờ soát quá 24 giờ. Ghi một câu lý do.
3. **CI trên master:** xanh hay đỏ. Đỏ là việc ưu tiên số một.
4. **Có thể giao hôm nay:** tối đa 3 issue `san-sang`, ghi chủ (Codex hay Antigravity) và mức mô hình.
5. **Cảnh báo:** số PR chờ Tuấn vượt 3 (giới hạn việc dở dang), hoặc nhánh mở quá 5 ngày.

Không có gì ở mục nào thì ghi "Không có".

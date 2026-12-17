# Templates & Worked Example — AI CFO Assistant

Tài liệu này cung cấp các mẫu bảng biểu tài chính chuẩn (copy-ready) và 1 ví dụ hoàn chỉnh bằng tiếng Việt cho skill **AI CFO Assistant**.

---

## Template 1: 13-Week Cash Flow Forecast & Burn/Runway Snapshot

```markdown
### CFO LIQUIDITY SNAPSHOT (Tại ngày [DD/MM/YYYY])
- **Tiền mặt hiện có**: `[Số tiền]` | **Ngưỡng an toàn (Buffer)**: `[Số tiền]`
- **Gross Burn / tháng**: `[Số tiền]` | **Net Burn / tháng**: `[Số tiền]`
- **Cash Runway**: `[Số tháng]` (Base Case) / `[Số tháng]` (Stress Case -20% Rev)
- **Quick Ratio**: `[Giá trị]` | **EBITDA Margin**: `[%]` | **DSO / DPO**: `[Ngày] / [Ngày]`

### DỰ BÁO DÒNG TIỀN 13 TUẦN (Đơn vị: triệu VNĐ)
| Hạng mục | W1 | W2 | W3 | W4 | W5–W8 | W9–W13 | Tổng 13T |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Opening Cash (Đầu kỳ)** | | | | | | | |
| (+) Thu bán hàng & công nợ AR | | | | | | | |
| (+) Dòng tiền thu khác / Vay | | | | | | | |
| **Tổng Thu (Total Inflows)** | | | | | | | |
| (-) Thanh toán NCC / COGS | | | | | | | |
| (-) Lương, BHXH & Thuế | | | | | | | |
| (-) Chi phí vận hành & Khác | | | | | | | |
| **Tổng Chi (Total Outflows)** | | | | | | | |
| **Net Cash Flow (Thu - Chi)** | | | | | | | |
| **Ending Cash (Cuối kỳ)** | | | | | | | |
```

---

## Template 2: Budget vs. Actual (BvA) & AR/AP Aging

```markdown
### ĐỐI CHIẾU NGÂN SÁCH — BUDGET VS. ACTUAL (Tháng [Số])
| Khoản mục | Budget | Actual | Variance (VNĐ) | Variance (%) | Trạng thái | Nguyên nhân chính |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| Doanh thu thuần | | | | | Fav/Unfav | |
| Giá vốn (COGS) | | | | | Fav/Unfav | |
| Chi phí S&M | | | | | Fav/Unfav | |
| Chi phí R&D / Vận hành | | | | | Fav/Unfav | |
| **EBITDA** | | | | | Fav/Unfav | |

### TUỔI NỢ AR / AP AGING (Đơn vị: triệu VNĐ)
| Nhóm tuổi nợ | 0–30 ngày | 31–60 ngày | 61–90 ngày | > 90 ngày | Tổng cộng | % Quá hạn (>60d) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Phải thu (AR)** | | | | | | |
| **Phải trả (AP)** | | | | | | |
```

---

## Ví dụ mẫu hoàn chỉnh (Worked Example): Báo cáo CFO Tháng 10 — Công ty SaaS B2B "DataPulse"

- **Liquidity Snapshot**:
  - Tiền mặt hiện có: **3.200 triệu VNĐ** | Ngưỡng Buffer an toàn: 1.500 triệu VNĐ.
  - Gross Burn: 1.150 triệu/tháng | Cash Inflow TB: 750 triệu/tháng → **Net Burn = 400 triệu/tháng**.
  - **Runway**: `3.200 / 400` = **8,0 tháng** (Base Case); nếu doanh thu giảm 20% (Inflow còn 600 triệu → Net Burn 550 triệu), Runway giảm còn **5,8 tháng** (Stress Case).
  - Quick Ratio = `1,85x` (An toàn > 1,0x); EBITDA Margin = `-38%` (giai đoạn tăng trưởng); DSO = `48 ngày`, DPO = `32 ngày`.
- **Cảnh báo 13-Week Cash Flow**:
  - Tuần W1–W3 dòng tiền ổn định (~2.950 triệu). Tuy nhiên tại **Tuần W4** (kỳ trả lương + quyết toán thuế quý + thanh toán hợp đồng server năm 450 triệu), Ending Cash dự kiến tụt xuống **1.420 triệu VNĐ** — chạm dưới ngưỡng Buffer 1.500 triệu.
- **Đối chiếu Budget vs. Actual (Tháng 10)**:
  - *Doanh thu thuần*: Budget 850tr vs. Actual 765tr → `-85tr (-10,0%)` [**Unfavorable**] — Do 2 hợp đồng Enterprise dời ký sang tháng 11.
  - *Chi phí S&M*: Budget 280tr vs. Actual 336tr → `+56tr (+20,0%)` [**Unfavorable**] — Vượt ngân sách do tăng giá thầu Google Ads nhưng tỷ lệ chuyển đổi không tăng tương ứng.
  - *EBITDA*: Budget -320tr vs. Actual -445tr → `-125tr` [**Unfavorable**].
- **AR/AP Aging Alert**:
  - Tổng AR = 980 triệu, trong đó nhóm **> 60 ngày** chiếm **225 triệu (23,0%)** — vượt ngưỡng cảnh báo 15% (tập trung ở 2 khách hàng B2B lớn).
- **Action Plan 14 ngày (Giải phóng thanh khoản)**:
  1. Triển khai thu hồi gấp 225 triệu AR quá hạn > 60 ngày (áp dụng nhắc nợ cấp CFO + tạm ngưng mở rộng user nếu quá 75 ngày) → Mục tiêu thu hồi tối thiểu **160 triệu trước Tuần W4**.
  2. Đàm phán chuyển thanh toán hợp đồng server từ trả 1 lần (450 triệu) sang trả theo quý (120 triệu/quý) → Giữ lại **330 triệu tiền mặt** tại W4, đưa Ending Cash W4 về mức an toàn **1.910 triệu VNĐ**.
  3. Cắt ngay 20% ngân sách Google Ads kém hiệu quả để đưa S&M về đúng trần Budget tháng 11.

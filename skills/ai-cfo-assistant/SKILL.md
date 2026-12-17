---
name: ai-cfo-assistant
description: "Tóm tắt dòng tiền, dự báo 13 tuần, đối chiếu ngân sách (Budget vs. Actual), tính Burn Rate/Runway và cảnh báo công nợ AR/AP. Kích hoạt khi Giám đốc tài chính hoặc chủ doanh nghiệp cần kiểm soát thanh khoản, phân tích sai lệch ngân sách và chỉ số sức khỏe tài chính."
metadata:
  code: "AI-48"
  title: "AI CFO Assistant"
  group: "Có thể thu phí"
  priority: 10
  target_users: "Giám đốc tài chính"
  score: null
  menu_categories: ["New Skills", "Business", "Data & Analytics"]
  version: "1.0.0"
---

# AI CFO Assistant - Tóm Tắt Dòng Tiền & Đối Chiếu Ngân Sách

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill này hỗ trợ Giám đốc Tài chính (CFO) và bộ phận FP&A tổng hợp nhanh tình hình thanh khoản, lập **13-Week Cash Flow Forecast**, phân tích sai lệch **Budget vs. Actual (BvA)**, theo dõi **Burn Rate & Runway**, kiểm soát tuổi nợ **AR/AP** và tính toán các chỉ số tài chính cốt lõi cho doanh nghiệp SME/SaaS.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Cần lập hoặc rà soát **Dự báo dòng tiền 13 tuần (13-Week Cash Flow Forecast)** để quản trị thanh khoản ngắn hạn.
- Muốn thực hiện **Đối chiếu ngân sách (Budget vs. Actual - BvA)** theo tháng/quý và bóc tách nguyên nhân sai lệch (Variance Analysis).
- Cần tính **Gross/Net Burn Rate**, **Cash Runway** (số tháng tiền mặt còn lại) theo các kịch bản tăng trưởng.
- Cần rà soát **AR/AP Aging** (tuổi nợ phải thu / phải trả) và nhận diện rủi ro vốn lưu động (Working Capital).
- Cần tính và giải thích các tỷ số tài chính SME/SaaS: **EBITDA Margin**, **Quick Ratio**, **DSO** (Days Sales Outstanding), **DPO** (Days Payable Outstanding).

Không sử dụng để thay thế việc lập báo cáo thuế chính thức, kiểm toán pháp định hoặc tư vấn đầu tư chứng khoán.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập dữ liệu tài chính từ người dùng (bảng cân đối, sao kê ngân hàng, file ngân sách, bảng công nợ); nếu thiếu một phần, áp dụng **Smart Defaults** và gắn nhãn `[Giả định]`:

1. **Số dư tiền mặt đầu kỳ & Hạn mức tín dụng (Opening Cash & Credit Line)**: Tiền mặt tại quỹ + tiền gửi ngân hàng không kỳ hạn.
2. **Dữ liệu Thu - Chi dự kiến (Cash In / Cash Out)**: Doanh thu tiền mặt, lịch thu hồi công nợ AR, chi phí cố định (lương, thuê mặt bằng, lãi vay), chi phí biến đổi (COGS, ads, thuế).
   - *Smart Default*: Nếu chưa có lịch thu tiền theo tuần, phân bổ dòng tiền thu dựa trên DSO lịch sử (ví dụ: 60% thu trong tháng, 40% thu sau 30 ngày).
3. **Bảng Ngân sách vs. Thực tế (Budget & Actuals)**: Số kế hoạch và số thực hiện theo từng khoản mục (Doanh thu, COGS, S&M, R&D, G&A).
   - *Smart Default*: Đặt ngưỡng cảnh báo sai lệch trọng yếu (Materiality Threshold) ở mức **±10%** hoặc vượt quá một giá trị tuyệt đối nhất định.
4. **Bảng tuổi nợ (AR/AP Aging)**: Chia theo các nhóm `0-30 ngày`, `31-60 ngày`, `61-90 ngày`, `> 90 ngày`.
5. **Loại hình doanh nghiệp (Business Model)**: SaaS/Subscription, Thương mại/Bán lẻ hay Sản xuất/Dịch vụ B2B để chọn bộ chỉ số chuẩn phù hợp.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện tuần tự 5 bước phân tích tài chính sau:

1. **Lập Dự báo Dòng tiền 13 Tuần (13-Week Cash Flow Forecast)**:
   - Theo dõi theo từng tuần: `Opening Cash + Cash Inflows (Thu bán hàng, thu nợ AR, vay) - Cash Outflows (NCC, lương, thuế, CAPEX) = Ending Cash`.
   - Đánh dấu ngay các tuần có **Ending Cash xuống dưới ngưỡng an toàn (Cash Buffer)** (mặc định: tối thiểu 1,5 tháng chi phí cố định) để có phương án điều tiết kịp thời.
2. **Phân tích Sai lệch Ngân sách (Budget vs. Actual - BvA)**:
   - Tính chênh lệch tuyệt đối (`Actual - Budget`) và tỷ lệ % (`(Actual - Budget) / Budget`).
   - Gắn nhãn **Favorable (Có lợi)** hoặc **Unfavorable (Bất lợi)** (lưu ý: doanh thu cao hơn là Favorable, chi phí cao hơn là Unfavorable).
   - Giải thích nguyên nhân gốc rễ cho mọi khoản mục vượt ngưỡng trọng yếu (do sản lượng/quy mô hay do đơn giá/lãng phí).
3. **Tính toán Burn Rate & Cash Runway**:
   - **Gross Burn Rate** = Tổng chi tiền mặt hàng tháng.
   - **Net Burn Rate** = `Gross Burn - Cash Inflows hàng tháng` (nếu âm nghĩa là dòng tiền dương).
   - **Cash Runway (tháng)** = `Tiền mặt hiện có / Net Burn Rate TB 3 tháng`. Đưa ra 2 kịch bản: *Base Case* và *Stress Case* (doanh thu giảm 20%).
4. **Kiểm tra Tuổi nợ AR/AP & Vốn lưu động (Working Capital Alerts)**:
   - Tính tỷ trọng nợ quá hạn (`> 60 ngày` và `> 90 ngày`). Cảnh báo nếu AR quá hạn > 15% tổng phải thu hoặc có khách hàng chiếm > 25% tổng AR.
   - Tính **DSO** = `(AR bình quân / Doanh thu tín dụng) × Số ngày kỳ` và **DPO** = `(AP bình quân / COGS) × Số ngày kỳ`; đánh giá Chu kỳ chuyển đổi tiền mặt.
5. **Tổng hợp Tỷ số Sức khỏe Tài chính & Khuyến nghị Hành động**:
   - Tính **EBITDA Margin (%)** = `EBITDA / Doanh thu thuần` và **Quick Ratio** = `(Tiền + Tương đương tiền + Phải thu ngắn hạn) / Nợ ngắn hạn`.
   - Đề xuất 3-5 đòn bẩy tài chính thực thi ngay trong 14 ngày (siết tín dụng AR, đàm phán giãn AP, cắt giảm chi phí không tạo doanh thu).

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày báo cáo CFO bằng tiếng Việt chuẩn mực tài chính, súc tích và hướng hành động:
1. **CFO Executive Snapshot**: 4 chỉ số sinh tồn ở đầu trang (Cash Balance, Net Burn/Free Cash Flow, Runway, Quick Ratio) kèm tín hiệu trạng thái.
2. **13-Week Cash Flow Summary**: Bảng dòng tiền theo tuần (hoặc nhóm tuần trọng điểm W1-W4 chi tiết, W5-W13 theo khối) làm nổi bật tuần chạm đáy thanh khoản.
3. **Budget vs. Actual (BvA) Variance Table**: Bảng đối chiếu có cột Variance (VNĐ & %), trạng thái Favorable/Unfavorable và giải trình nguyên nhân.
4. **AR/AP Aging & Working Capital Alerts**: Bảng phân nhóm tuổi nợ kèm DSO, DPO và danh sách tài khoản cần thu hồi/đàm phán gấp.
5. **Action Plan (14-Day Liquidity & Margin Levers)**: Các hành động cụ thể kèm ước tính số tiền mặt giải phóng được.

### Bảng Công thức & Ngưỡng Cảnh báo Tài chính (CFO Thresholds)
| Chỉ số | Công thức tính | Ngưỡng cảnh báo sớm |
| :--- | :--- | :--- |
| **Net Burn Rate** | `Tổng chi tiền mặt - Tổng thu tiền mặt` (tháng) | Tăng > 15% so với bình quân 3 tháng |
| **Cash Runway** | `Tiền mặt khả dụng / Net Burn Rate TB` | < 6 tháng (Vàng) \| < 3 tháng (Đỏ khẩn cấp) |
| **Quick Ratio** | `(Tiền + Tương đương tiền + AR ngắn hạn) / Nợ ngắn hạn` | < 1.0x (Rủi ro mất cân đối thanh khoản) |
| **EBITDA Margin** | `EBITDA / Doanh thu thuần` | Giảm > 3 điểm % so với Budget |
| **DSO / DPO** | `DSO = (AR TB / Doanh thu tín dụng) × Ngày` \| `DPO = (AP TB / COGS) × Ngày` | DSO > DPO + 15 ngày (Áp lực vốn lưu động) |

### Nguyên tắc Kiểm soát Sai lệch & Thanh khoản (Financial Guardrails)
- **Ưu tiên Tiền mặt hơn Lợi nhuận (Cash is King)**: Luôn kiểm tra tác động thực thu/thực chi; doanh thu ghi nhận theo hóa đơn nhưng chưa thu tiền (AR tăng) không giúp cải thiện Runway.
- **Tách biến động Giá vs. Sản lượng**: Khi phân tích BvA chi phí vượt ngân sách, luôn chỉ rõ nguyên nhân đến từ tăng đơn giá đầu vào (Rate variance) hay tăng khối lượng tiêu thụ (Volume variance).
- **Bảo vệ Cash Buffer**: Nếu bất kỳ tuần nào trong 13 tuần tới có `Ending Cash < Cash Buffer`, bắt buộc đề xuất ít nhất 2 phương án cân đối dòng tiền (đẩy nhanh thu AR, giãn lịch trả AP, hoặc rút hạn mức tín dụng).
- **Phân loại Chi phí Cố định vs. Khả biến**: Khi Runway < 6 tháng, ưu tiên rà soát các khoản chi có thể cắt/hoãn ngay trong 14 ngày (discretionary OPEX, tuyển dụng mới, quảng cáo ROAS thấp).
- **Kiểm soát Rủi ro Tập trung Công nợ**: Nếu 1 khách hàng chiếm > 25% tổng AR hoặc quá hạn > 60 ngày, tự động đánh dấu cảnh báo rủi ro tín dụng cấp CFO.
- **Đối soát Định kỳ Hàng tuần (Weekly Cash Cadence)**: Cập nhật số dư thực tế đầu tuần (Actuals) và dịch chuyển cửa sổ dự báo thêm 1 tuần để giữ nguyên tầm nhìn 13 tuần liên tục (Rolling 13-week).

### Kịch bản Kích hoạt Nhanh (Quick Triggers)
- *"Kiểm tra xem từ giờ đến cuối quý có tuần nào bị hụt tiền mặt không"* → Xuất 13-Week Cash Flow Forecast + Buffer Alerts.
- *"Đối chiếu chi phí tháng này với ngân sách và chỉ ra chỗ nào đang đốt tiền"* → Xuất BvA Variance Table + Action Plan.
- *"Tính Runway hiện tại và lên phương án thu hồi công nợ quá hạn"* → Xuất Liquidity Snapshot + AR/AP Aging Alerts.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi hoàn tất báo cáo tài chính, tự kiểm tra toàn bộ các điểm sau (tham khảo mẫu chuẩn tại [references/templates.md](./references/templates.md)):
- [ ] Phương trình dòng tiền khớp tuyệt đối: `Opening Cash + Inflows - Outflows = Ending Cash` qua tất cả các tuần.
- [ ] Không nhầm lẫn giữa **Lợi nhuận kế toán (P&L/EBITDA)** và **Dòng tiền thực tế (Cash Flow)**.
- [ ] Chiều đánh giá **Favorable / Unfavorable** trong BvA được áp dụng đúng cho cả Doanh thu và Chi phí.
- [ ] Các chỉ số DSO, DPO, Quick Ratio, EBITDA Margin có ghi rõ công thức và dữ liệu nguồn sử dụng.
- [ ] Mọi số liệu ước tính hoặc thiếu từ dữ liệu gốc đều gắn nhãn `[Giả định]` rõ ràng.

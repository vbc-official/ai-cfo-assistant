# AI CFO Assistant (`AI-48`)

> **Tóm tắt dòng tiền và đối chiếu ngân sách.** — Dành cho **Giám đốc tài chính** | Phân nhóm: **Ưu tiên #10 (AI Business Assistant)** | Danh mục: `New Skills, Business, Data & Analytics`

Tóm tắt dòng tiền và đối chiếu ngân sách.

---

## Khi nào sử dụng (When to Use)

- Cần lập hoặc rà soát **Dự báo dòng tiền 13 tuần (13-Week Cash Flow Forecast)** để quản trị thanh khoản ngắn hạn.
- Muốn thực hiện **Đối chiếu ngân sách (Budget vs. Actual - BvA)** theo tháng/quý và bóc tách nguyên nhân sai lệch (Variance Analysis).
- Cần tính **Gross/Net Burn Rate**, **Cash Runway** (số tháng tiền mặt còn lại) theo các kịch bản tăng trưởng.
- Cần rà soát **AR/AP Aging** (tuổi nợ phải thu / phải trả) và nhận diện rủi ro vốn lưu động (Working Capital).
- Cần tính và giải thích các tỷ số tài chính SME/SaaS: **EBITDA Margin**, **Quick Ratio**, **DSO** (Days Sales Outstanding), **DPO** (Days Payable Outstanding).

## Quy trình thực hiện (Workflow)

1. **Lập Dự báo Dòng tiền 13 Tuần (13-Week Cash Flow Forecast)**:
2. **Phân tích Sai lệch Ngân sách (Budget vs. Actual - BvA)**:
3. **Tính toán Burn Rate & Cash Runway**:
4. **Kiểm tra Tuổi nợ AR/AP & Vốn lưu động (Working Capital Alerts)**:
5. **Tổng hợp Tỷ số Sức khỏe Tài chính & Khuyến nghị Hành động**:

## Tài liệu bên trong

- [skills/ai-cfo-assistant/SKILL.md](./skills/ai-cfo-assistant/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-cfo-assistant/references/templates.md](./skills/ai-cfo-assistant/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-cfo-assistant.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-cfo-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-cfo-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-cfo-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-cfo-assistant/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).

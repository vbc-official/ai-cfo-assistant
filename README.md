# AI CFO Assistant

> **EN:** Summarize cash flow and budget variance reports | **VI:** Tóm tắt dòng tiền và đối chiếu ngân sách
> **Target Users / Đối tượng:** CFOs / Giám đốc tài chính | **Group:** Priority #10 (AI Business Assistant) | **Categories:** `New Skills, Business, Data & Analytics`

Summarize cash flow and budget variance reports. Tóm tắt dòng tiền và đối chiếu ngân sách.

---

## When to Use / Khi nào sử dụng

- Cần lập hoặc rà soát **Dự báo dòng tiền 13 tuần (13-Week Cash Flow Forecast)** để quản trị thanh khoản ngắn hạn.
- Muốn thực hiện **Đối chiếu ngân sách (Budget vs. Actual - BvA)** theo tháng/quý và bóc tách nguyên nhân sai lệch (Variance Analysis).
- Cần tính **Gross/Net Burn Rate**, **Cash Runway** (số tháng tiền mặt còn lại) theo các kịch bản tăng trưởng.
- Cần rà soát **AR/AP Aging** (tuổi nợ phải thu / phải trả) và nhận diện rủi ro vốn lưu động (Working Capital).
- Cần tính và giải thích các tỷ số tài chính SME/SaaS: **EBITDA Margin**, **Quick Ratio**, **DSO** (Days Sales Outstanding), **DPO** (Days Payable Outstanding).

## Workflow / Quy trình thực hiện

1. **Lập Dự báo Dòng tiền 13 Tuần (13-Week Cash Flow Forecast)**:
2. **Phân tích Sai lệch Ngân sách (Budget vs. Actual - BvA)**:
3. **Tính toán Burn Rate & Cash Runway**:
4. **Kiểm tra Tuổi nợ AR/AP & Vốn lưu động (Working Capital Alerts)**:
5. **Tổng hợp Tỷ số Sức khỏe Tài chính & Khuyến nghị Hành động**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-cfo-assistant/SKILL.md](./skills/ai-cfo-assistant/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-cfo-assistant/references/templates.md](./skills/ai-cfo-assistant/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-cfo-assistant.git
```

### Antigravity (Plugin)
Copy `ai-cfo-assistant/` into your plugins directory / Chép thư mục `ai-cfo-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-cfo-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-cfo-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-cfo-assistant/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-cfo-assistant/SKILL.md` and bilingual templates in `skills/ai-cfo-assistant/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần lập hoặc rà soát Dự báo dòng tiền 13 tuần (13-Week Cash Flow Forecast) để quản trị thanh khoản ngắn hạn"*
- *"Muốn thực hiện Đối chiếu ngân sách (Budget vs. Actual - BvA) theo tháng/quý và bóc tách nguyên nhân sai lệch (Variance Analysis)"*
- *"Cần tính Gross/Net Burn Rate, Cash Runway (số tháng tiền mặt còn lại) theo các kịch bản tăng trưởng"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).

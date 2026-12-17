import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-cfo-assistant",
  "title": "AI CFO Assistant - Summarize cash flow and budget variance reports | Tóm tắt dòng tiền và đối chiếu ngân sách",
  "description": "Summarize cash flow and budget variance reports. Tóm tắt dòng tiền và đối chiếu ngân sách. Target: CFOs / Giám đốc tài chính.",
  "prompts": [
    "Cần lập hoặc rà soát Dự báo dòng tiền 13 tuần (13-Week Cash Flow Forecast) để quản trị thanh khoản ngắn hạn",
    "Muốn thực hiện Đối chiếu ngân sách (Budget vs. Actual - BvA) theo tháng/quý và bóc tách nguyên nhân sai lệch (Variance Analysis)",
    "Cần tính Gross/Net Burn Rate, Cash Runway (số tháng tiền mặt còn lại) theo các kịch bản tăng trưởng"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}

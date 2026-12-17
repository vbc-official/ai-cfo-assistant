#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };

#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-gift-finder",
  "title": "AI Gift Finder - Recommend thoughtful, personalized gifts by recipient profile, occasion, budget, and local availability | Gợi ý quà tặng tinh tế cá nhân hóa theo người nhận, dịp lễ, ngân sách và lời chúc đi kèm",
  "description": "Recommend thoughtful, personalized gifts by recipient profile, occasion, budget, and local availability. Gợi ý quà tặng tinh tế cá nhân hóa theo người nhận, dịp lễ, ngân sách và lời chúc đi kèm. Target: Shoppers, Friends, Corporates / Người mua quà, Doanh nghiệp.",
  "prompts": [
    "Find personalized gift ideas for a partner, parent, friend, colleague, boss, or corporate client",
    "Match gifts to a specific occasion (birthday, anniversary, Tet, Christmas, housewarming, wedding, graduation, client appreciation)",
    "Stay within a specific budget in VND or USD while balancing practicality and emotional value"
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

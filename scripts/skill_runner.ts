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

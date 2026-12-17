# AI Gift Finder

> **EN:** Recommend thoughtful, personalized gifts by recipient profile, occasion, budget, and local availability | **VI:** Gợi ý quà tặng tinh tế cá nhân hóa theo người nhận, dịp lễ, ngân sách và lời chúc đi kèm
> **Target Users / Đối tượng:** Shoppers, Friends, Corporates / Người mua quà, Doanh nghiệp | **Group:** Global Bilingual | **Categories:** `Lifestyle, E-commerce`

Recommend thoughtful, personalized gifts by recipient profile, occasion, budget, and local availability. Gợi ý quà tặng tinh tế cá nhân hóa theo người nhận, dịp lễ, ngân sách và lời chúc đi kèm.

---

## When to Use / Khi nào sử dụng

- Find personalized gift ideas for a partner, parent, friend, colleague, boss, or corporate client.
- Match gifts to a specific occasion (birthday, anniversary, Tet, Christmas, housewarming, wedding, graduation, client appreciation).
- Stay within a specific budget in VND or USD while balancing practicality and emotional value.
- Draft a heartfelt, witty, or formal gift card note to accompany the present.
- Tìm quà tặng cá nhân hóa cho người yêu, bố mẹ, bạn bè, đồng nghiệp, sếp hoặc đối tác doanh nghiệp.

## Workflow / Quy trình thực hiện

1. **Interest-to-Gift Mapping (Giải mã sở thích thành ý tưởng quà)**
2. **Three-Tier Curation (Phân tầng 3 mức ngân sách)**
3. **Cultural & Taboo Check (Kiểm tra tinh tế & Kiêng kỵ văn hóa)**
4. **Presentation & Pairing Tip (Mẹo gói quà & Trải nghiệm mở hộp)**
5. **Ready-to-Write Card Notes (Mẫu lời chúc viết thiệp)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-gift-finder/SKILL.md](./skills/ai-gift-finder/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-gift-finder/references/templates.md](./skills/ai-gift-finder/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-gift-finder.git
```

### Antigravity (Plugin)
Copy `ai-gift-finder/` into your plugins directory / Chép thư mục `ai-gift-finder/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-gift-finder\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-gift-finder/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-gift-finder/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-gift-finder/SKILL.md` and bilingual templates in `skills/ai-gift-finder/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Find personalized gift ideas for a partner, parent, friend, colleague, boss, or corporate client"*
- *"Match gifts to a specific occasion (birthday, anniversary, Tet, Christmas, housewarming, wedding, graduation, client appreciation)"*
- *"Stay within a specific budget in VND or USD while balancing practicality and emotional value"*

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

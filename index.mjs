import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SKILL_PATH = join(here, "skills", "huashu-nuwa", "SKILL.md");

const DESCRIPTION =
  "女娲造人：输入人名/主题/甚至只是模糊需求，自动深度调研→思维框架提炼→生成可运行的人物Skill。" +
  "两种入口：(1)明确人名→直接蒸馏 (2)模糊需求→诊断推荐→再蒸馏。" +
  "触发词：「造skill」「蒸馏XX」「女娲」「造人」「XX的思维方式」「做个XX视角」「更新XX的skill」「升级XX的skill」。" +
  "模糊需求也触发：「我想提升决策质量」「有没有一种思维方式能帮我...」「我需要一个思维顾问」。" +
  "English triggers: \"distill [person]\", \"nuwa\", \"create a [person] perspective skill\", \"how does [person] think\".";

function stripFrontmatter(text) {
  if (!text.startsWith("---")) return text;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return text;
  const after = text.indexOf("\n", end + 4);
  return after === -1 ? text : text.slice(after + 1).replace(/^\s*\n/, "");
}

export function apply(ctx) {
  const raw = readFileSync(SKILL_PATH, "utf8");
  const body = stripFrontmatter(raw);
  ctx.skills.register({
    name: "huashu-nuwa",
    description: DESCRIPTION,
    body,
  });
}

export const main = { apply };

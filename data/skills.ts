export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "AI / LLM",
    items: ["文心大模型", "Prompt Engineering", "RAG", "Agent Workflow", "SFT微调", "Function Calling", "Coze"],
  },
  {
    category: "产品设计",
    items: ["需求拆解", "PRD", "Figma", "Axure", "用户研究", "ProcessOn"],
  },
  {
    category: "数据分析",
    items: ["埋点设计", "漏斗分析", "A/B Testing", "SQL", "用户行为分析"],
  },
  {
    category: "领域经验",
    items: ["教育产品", "家长端", "儿童交互", "服务机器人", "SaaS", "对话系统"],
  },
  {
    category: "效率工具",
    items: ["飞书多维表格", "Claude", "Cursor", "Jira", "Git"],
  },
];

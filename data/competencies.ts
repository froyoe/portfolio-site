export interface Competency {
  title: string;
  icon: string;
  points: string[];
}

export const competencies: Competency[] = [
  {
    title: "决策型AI设计",
    icon: "🧠",
    points: ["多路径决策引擎", "风险量化与可解释推荐", "渐进信任机制"],
  },
  {
    title: "家长端深度洞察",
    icon: "👨‍👧",
    points: ["90后家长心理画像", "教育焦虑转化为产品需求", "真实用户视角"],
  },
  {
    title: "AI工程落地",
    icon: "⚙️",
    points: ["大模型应用（Prompt/RAG/SFT）", "多Agent工作流", "对话系统与多模态"],
  },
  {
    title: "数据驱动迭代",
    icon: "📊",
    points: ["行为指标拆解体系", "全链路漏斗分析", "A/B测试与增长实验"],
  },
];

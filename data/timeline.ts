export interface TimelineEntry {
  period: string;
  company: string;
  role: string;
  description: string;
  isCurrent?: boolean;
  isMuted?: boolean;
}

export const timeline: TimelineEntry[] = [
  {
    period: "2024 - 至今",
    company: "个人AI实践",
    role: "独立开发者",
    description: "为自己的家庭构建AI教育和健康管理系统，从真实用户痛点验证产品逻辑",
    isCurrent: true,
  },
  {
    period: "2021 - 2024",
    company: "百度",
    role: "AI产品经理 · 服务机器人方向",
    description: "负责AI服务机器人对话系统与多路径决策引擎，100+酒店商业化落地",
  },
  {
    period: "2019 - 2021",
    company: "作业帮",
    role: "AI产品经理 · K12及低幼教育",
    description: "从0到1构建帮帮英语、鸭鸭启蒙AI互动课产品，打通学员端与家长端体验",
  },
  {
    period: "2013 - 2019",
    company: "早期经历",
    role: "产品经理 / 运营",
    description: "优客逸家租房APP、九猪企业SaaS、新蛋电商等产品实践，积累全栈产品能力",
    isMuted: true,
  },
];

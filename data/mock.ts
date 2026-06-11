export type Resource = {
  id: number;
  title: string;
  course: string;
  description: string;
  uploader: string;
  tags: string[];
  downloads: number;
  favorites: number;
  rating: number;
  type: string;
};

export type Post = {
  id: number;
  title: string;
  author: string;
  summary: string;
  tags: string[];
  reads: number;
  likes: number;
  favorites: number;
  publishedAt: string;
};

export type Navigator = {
  id: number;
  name: string;
  grade: string;
  major: string;
  strengths: string;
  contentCount: number;
  helpedCount: number;
  likes: number;
  badge: "学习领航员" | "竞赛领航员" | "科创领航员" | "升学领航员" | "规划领航员";
};

export type Category = {
  title: string;
  description: string;
};

export const resources: Resource[] = [
  {
    id: 1,
    title: "高等数学 A 期末复习知识图谱",
    course: "高等数学",
    description: "按章节梳理极限、导数、积分与级数重点，附常见题型拆解。",
    uploader: "张同学",
    tags: ["高等数学", "期末复习", "往年题"],
    downloads: 628,
    favorites: 146,
    rating: 4.9,
    type: "复习资料"
  },
  {
    id: 2,
    title: "线性代数矩阵专题错题整理",
    course: "线性代数",
    description: "覆盖行列式、秩、特征值与二次型，适合考前查漏补缺。",
    uploader: "李同学",
    tags: ["线性代数", "课程笔记", "期末复习"],
    downloads: 432,
    favorites: 92,
    rating: 4.8,
    type: "课程笔记"
  },
  {
    id: 3,
    title: "大学物理实验报告模板合集",
    course: "大学物理",
    description: "包含误差分析、数据处理表格与规范写作示例。",
    uploader: "王同学",
    tags: ["大学物理", "实验报告"],
    downloads: 516,
    favorites: 121,
    rating: 4.7,
    type: "实验报告"
  },
  {
    id: 4,
    title: "大学英语四级备考听力精听计划",
    course: "大学英语",
    description: "四周精听安排、错题记录方式与考场节奏建议。",
    uploader: "陈同学",
    tags: ["大学英语", "学习方法"],
    downloads: 298,
    favorites: 77,
    rating: 4.6,
    type: "学习方法"
  },
  {
    id: 5,
    title: "C 语言程序设计实验题参考思路",
    course: "专业基础课",
    description: "整理常见实验题解题思路、调试技巧与报告注意事项。",
    uploader: "赵同学",
    tags: ["专业基础课", "实验报告"],
    downloads: 384,
    favorites: 85,
    rating: 4.7,
    type: "实验资料"
  },
  {
    id: 6,
    title: "工程制图基础概念与易错点",
    course: "专业基础课",
    description: "面向新生的制图规范、视图关系和尺寸标注入门整理。",
    uploader: "刘同学",
    tags: ["专业基础课", "课程笔记"],
    downloads: 246,
    favorites: 61,
    rating: 4.5,
    type: "课程笔记"
  },
  {
    id: 7,
    title: "概率论章节练习与答案解析",
    course: "专业基础课",
    description: "按随机变量、分布、估计与检验分类整理练习题。",
    uploader: "周同学",
    tags: ["专业基础课", "往年题", "期末复习"],
    downloads: 351,
    favorites: 88,
    rating: 4.8,
    type: "题库"
  },
  {
    id: 8,
    title: "大学物理力学部分公式速查卡",
    course: "大学物理",
    description: "把力学公式、适用条件与典型题入口整理到一页速查表。",
    uploader: "孙同学",
    tags: ["大学物理", "期末复习"],
    downloads: 469,
    favorites: 103,
    rating: 4.9,
    type: "速查表"
  }
];

export const posts: Post[] = [
  {
    id: 1,
    title: "挑战杯项目从选题到答辩的完整流程",
    author: "胡同学",
    summary: "从问题发现、团队分工、文本打磨到答辩问答，复盘一次完整参赛周期。",
    tags: ["挑战杯", "项目选题", "答辩"],
    reads: 1420,
    likes: 236,
    favorites: 118,
    publishedAt: "2026-06-02"
  },
  {
    id: 2,
    title: "数学建模三天时间如何高效分工",
    author: "沈同学",
    summary: "分享建模、编程、写作三类角色的协作节奏和关键交付节点。",
    tags: ["数学建模", "团队协作"],
    reads: 1098,
    likes: 205,
    favorites: 96,
    publishedAt: "2026-05-28"
  },
  {
    id: 3,
    title: "大创申报书常见问题与修改建议",
    author: "梁同学",
    summary: "围绕研究目标、技术路线、创新点和预算表，整理导师最常指出的问题。",
    tags: ["大创", "申报书"],
    reads: 876,
    likes: 164,
    favorites: 88,
    publishedAt: "2026-05-20"
  },
  {
    id: 4,
    title: "互联网+商业计划书如何突出创新性",
    author: "韩同学",
    summary: "从痛点、市场、技术壁垒与落地路径四个角度强化项目表达。",
    tags: ["互联网+", "商业计划书"],
    reads: 964,
    likes: 173,
    favorites: 92,
    publishedAt: "2026-05-16"
  },
  {
    id: 5,
    title: "机械创新设计竞赛结构方案迭代记录",
    author: "郑同学",
    summary: "记录从草图、仿真、加工到测试的方案迭代，附材料选择经验。",
    tags: ["机械创新设计", "科创实践"],
    reads: 725,
    likes: 121,
    favorites: 66,
    publishedAt: "2026-05-08"
  },
  {
    id: 6,
    title: "英语竞赛备赛：演讲稿与临场表达",
    author: "许同学",
    summary: "拆解选题、文稿结构、语音语调训练和问答应对方法。",
    tags: ["英语竞赛", "表达训练"],
    reads: 642,
    likes: 108,
    favorites: 51,
    publishedAt: "2026-04-30"
  },
  {
    id: 7,
    title: "挑战杯社会调查类项目资料归档清单",
    author: "马同学",
    summary: "用清单方式整理访谈、问卷、政策资料与支撑材料的归档规范。",
    tags: ["挑战杯", "资料归档"],
    reads: 588,
    likes: 97,
    favorites: 44,
    publishedAt: "2026-04-22"
  },
  {
    id: 8,
    title: "从院赛到省赛：答辩 PPT 如何升级",
    author: "林同学",
    summary: "结合评委视角，说明如何压缩内容、突出贡献并讲清楚项目价值。",
    tags: ["答辩", "PPT", "经验复盘"],
    reads: 803,
    likes: 151,
    favorites: 74,
    publishedAt: "2026-04-18"
  }
];

export const navigators: Navigator[] = [
  {
    id: 1,
    name: "胡锦诚",
    grade: "2023 级",
    major: "智能制造工程",
    strengths: "学业规划、组织建设、竞聘经验",
    contentCount: 18,
    helpedCount: 96,
    likes: 312,
    badge: "规划领航员"
  },
  {
    id: 2,
    name: "张雨晴",
    grade: "2022 级",
    major: "机械工程",
    strengths: "高等数学、线性代数、期末复习",
    contentCount: 26,
    helpedCount: 138,
    likes: 428,
    badge: "学习领航员"
  },
  {
    id: 3,
    name: "李明远",
    grade: "2021 级",
    major: "车辆工程",
    strengths: "挑战杯、互联网+、项目答辩",
    contentCount: 21,
    helpedCount: 117,
    likes: 356,
    badge: "竞赛领航员"
  },
  {
    id: 4,
    name: "王思涵",
    grade: "2023 级",
    major: "自动化",
    strengths: "数学建模、Python、数据分析",
    contentCount: 16,
    helpedCount: 82,
    likes: 241,
    badge: "竞赛领航员"
  },
  {
    id: 5,
    name: "陈嘉禾",
    grade: "2022 级",
    major: "机器人工程",
    strengths: "科创项目、机械结构、实验记录",
    contentCount: 23,
    helpedCount: 104,
    likes: 297,
    badge: "科创领航员"
  },
  {
    id: 6,
    name: "赵清越",
    grade: "2021 级",
    major: "能源与动力工程",
    strengths: "保研准备、科研入门、导师沟通",
    contentCount: 15,
    helpedCount: 73,
    likes: 226,
    badge: "升学领航员"
  },
  {
    id: 7,
    name: "刘子墨",
    grade: "2024 级",
    major: "工科试验班",
    strengths: "新生适应、英语学习、时间管理",
    contentCount: 12,
    helpedCount: 65,
    likes: 184,
    badge: "学习领航员"
  },
  {
    id: 8,
    name: "孙若宁",
    grade: "2022 级",
    major: "材料成型及控制工程",
    strengths: "大创申报、论文阅读、实验安全",
    contentCount: 19,
    helpedCount: 89,
    likes: 263,
    badge: "科创领航员"
  }
];

export const categories: Category[] = [
  {
    title: "降低信息获取门槛",
    description: "把分散在聊天记录、个人电脑和口头分享中的经验整理成清晰入口。"
  },
  {
    title: "沉淀书院公共资源",
    description: "持续归档课程资料、竞赛复盘与成长路径，让资源能够长期复用。"
  },
  {
    title: "人人皆可成为领航员",
    description: "不只看成绩和奖项，每位同学都能在自己擅长的方向分享价值。"
  }
];

export const competitionCategories = [
  "挑战杯",
  "互联网+",
  "大创",
  "数学建模",
  "机械创新设计",
  "英语竞赛"
];

export const studyTags = [
  "全部",
  "高等数学",
  "线性代数",
  "大学物理",
  "大学英语",
  "专业基础课",
  "期末复习",
  "实验报告",
  "往年题"
];

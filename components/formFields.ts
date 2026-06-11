import type { ModalField } from "@/components/ModalForm";
import { competitionCategories } from "@/data/mock";

export const uploadResourceFields: ModalField[] = [
  { name: "title", label: "资料标题", placeholder: "如：高等数学期末复习知识图谱" },
  { name: "course", label: "所属课程", placeholder: "如：高等数学 / 大学物理" },
  {
    name: "type",
    label: "资料类型",
    type: "select",
    options: ["课程笔记", "复习资料", "实验报告", "往年题", "题库", "学习方法"]
  },
  { name: "description", label: "资料简介", type: "textarea", placeholder: "简要说明资料内容和适用对象" },
  { name: "uploader", label: "上传者姓名", placeholder: "请输入姓名" },
  { name: "contact", label: "联系方式", placeholder: "手机号 / 微信 / 邮箱" },
  { name: "file", label: "上传文件", type: "file" }
];

export const publishPostFields: ModalField[] = [
  { name: "title", label: "标题", placeholder: "如：挑战杯项目从选题到答辩的完整流程" },
  {
    name: "competition",
    label: "竞赛类型",
    type: "select",
    options: competitionCategories
  },
  { name: "summary", label: "经验摘要", type: "textarea", placeholder: "用几句话说明这篇经验能帮助什么同学" },
  { name: "content", label: "正文", type: "textarea", placeholder: "可以记录流程、清单、踩坑与复盘" },
  { name: "author", label: "作者", placeholder: "请输入姓名" },
  { name: "tags", label: "标签", placeholder: "如：答辩、组队、申报书" }
];

export const navigatorApplyFields: ModalField[] = [
  { name: "name", label: "姓名", placeholder: "请输入姓名" },
  { name: "grade", label: "年级", placeholder: "如：2023 级" },
  { name: "major", label: "专业", placeholder: "如：智能制造工程" },
  { name: "strengths", label: "擅长方向", placeholder: "课程学习 / 竞赛 / 科创 / 升学 / 规划" },
  { name: "share", label: "可分享内容", type: "textarea", placeholder: "你愿意沉淀哪些资料、经验或答疑内容" },
  { name: "contact", label: "联系方式", placeholder: "手机号 / 微信 / 邮箱" },
  { name: "bio", label: "个人简介", type: "textarea", placeholder: "简要介绍你的经历和希望帮助的同学" }
];

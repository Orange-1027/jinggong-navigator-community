import { Flag, Megaphone, PenLine, Route, Trophy, Users } from "lucide-react";
import CategoryCard from "@/components/CategoryCard";
import ModalForm from "@/components/ModalForm";
import PostCard from "@/components/PostCard";
import SectionTitle from "@/components/SectionTitle";
import { publishPostFields } from "@/components/formFields";
import { competitionCategories, posts } from "@/data/mock";

const categoryIcons = [Trophy, Megaphone, Flag, Route, Users, PenLine];

const timeline = ["赛事发布", "组队报名", "材料准备", "院内选拔", "校赛/省赛/国赛", "总结复盘"];

const recruitments = [
  {
    title: "数学建模招募编程手",
    description: "希望熟悉 Python / Matlab，能完成数据处理、模型求解与可视化。",
    tag: "数学建模"
  },
  {
    title: "挑战杯项目招募 PPT 设计成员",
    description: "负责答辩视觉呈现、逻辑梳理和展示节奏优化。",
    tag: "挑战杯"
  },
  {
    title: "机械创新设计项目招募结构设计成员",
    description: "参与机构方案设计、三维建模、材料选择和测试记录。",
    tag: "机械创新设计"
  }
];

export default function CompetitionPage() {
  return (
    <div className="page-shell py-16">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionTitle
          eyebrow="COMPETITION ARCHIVE"
          title="竞赛经验专区"
          description="让竞赛经验不再只停留在获奖同学的个人经历中，而是沉淀成可传承、可复用的书院资源。"
        />
        <ModalForm
          title="发布竞赛经验"
          description="记录一次复盘，也是在为后来同学铺路。"
          triggerLabel="发布经验"
          triggerIcon={<PenLine className="h-4 w-4" aria-hidden="true" />}
          fields={publishPostFields}
          buttonClassName="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-card transition hover:bg-primary-700"
        />
      </div>

      <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {competitionCategories.map((category, index) => (
          <CategoryCard
            key={category}
            title={category}
            description="沉淀赛事节点、材料模板、团队分工与答辩复盘。"
            icon={categoryIcons[index]}
            compact
          />
        ))}
      </section>

      <section className="mt-16">
        <SectionTitle eyebrow="LATEST POSTS" title="经验帖列表" description="从真实参赛经历中提炼可复用的方法、清单和提醒。" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-[2rem] bg-ink-900 p-6 text-white shadow-soft md:p-10">
        <SectionTitle
          eyebrow="PROCESS"
          title="竞赛流程时间线"
          description="把每个阶段需要准备的事项前置，让同学们能更早进入状态。"
          tone="light"
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-6">
          {timeline.map((item, index) => (
            <div key={item} className="relative rounded-2xl border border-white/12 bg-white/8 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-300 font-black text-ink-900">
                {index + 1}
              </div>
              <p className="mt-4 font-bold">{item}</p>
              {index < timeline.length - 1 ? (
                <div className="absolute right-[-10px] top-1/2 hidden h-px w-5 bg-gold-300/60 lg:block" />
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionTitle eyebrow="TEAM UP" title="组队招募" description="让合适的人在合适的项目里相遇，也让招募信息有地方被看见。" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {recruitments.map((item) => (
            <article key={item.title} className="subtle-border rounded-2xl bg-white p-5 shadow-card">
              <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">{item.tag}</span>
              <h3 className="mt-4 text-xl font-bold text-ink-900">{item.title}</h3>
              <p className="mt-3 leading-7 text-ink-700">{item.description}</p>
              <button className="mt-5 inline-flex rounded-full border border-primary-600/25 px-4 py-2 text-sm font-bold text-primary-700 transition hover:bg-primary-50">
                查看招募详情
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

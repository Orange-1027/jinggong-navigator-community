import { Compass, FilePlus2, HeartHandshake, UserPlus } from "lucide-react";
import CategoryCard from "@/components/CategoryCard";
import ModalForm from "@/components/ModalForm";
import NavigatorCard from "@/components/NavigatorCard";
import SectionTitle from "@/components/SectionTitle";
import { navigatorApplyFields } from "@/components/formFields";
import { navigators } from "@/data/mock";

const steps = [
  {
    title: "申请成为领航员",
    description: "选择自己最熟悉的课程、竞赛、科创、升学或规划方向，提交基础信息。",
    icon: UserPlus
  },
  {
    title: "发布资料 / 经验 / 答疑内容",
    description: "把个人资料和经历整理成可阅读、可检索、可复用的内容。",
    icon: FilePlus2
  },
  {
    title: "帮助同学并沉淀公共资源",
    description: "通过浏览、收藏、答疑和反馈，让资源持续更新、持续传承。",
    icon: HeartHandshake
  }
];

export default function NavigatorPage() {
  return (
    <div className="page-shell py-16">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <SectionTitle
            eyebrow="NAVIGATOR CENTER"
            title="领航员中心"
            description="每一位同学都可以在自己擅长的领域发光。学习优秀的同学可以分享课程经验，竞赛获奖的同学可以分享备赛方法，参与学生组织和科创活动的同学可以留下成长经验。"
          />
          <div className="mt-8">
            <ModalForm
              title="申请成为领航员"
              description="成为领航员不是站到台前，而是把你走过的路整理成后来同学能参考的路标。"
              triggerLabel="申请成为领航员"
              triggerIcon={<UserPlus className="h-4 w-4" aria-hidden="true" />}
              fields={navigatorApplyFields}
              buttonClassName="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-card transition hover:bg-primary-700"
            />
          </div>
        </div>
        <div className="rounded-[2rem] bg-ink-900 p-6 text-white shadow-soft">
          <div className="rounded-[1.5rem] border border-white/12 bg-white/8 p-6">
            <Compass className="h-10 w-10 text-gold-300" aria-hidden="true" />
            <p className="mt-6 font-serif text-3xl font-black">人人都可以成为领航员</p>
            <p className="mt-4 leading-8 text-white/76">
              领航员机制关注的是“我能帮同学少走哪一步弯路”。一份清晰的笔记、一次真诚的复盘、一个耐心的答疑，都能成为书院成长共同体的一部分。
            </p>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <SectionTitle eyebrow="MECHANISM" title="三步共建机制" description="从个人经验出发，经过整理、发布和反馈，最终形成书院长期可用的公共资源。" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <CategoryCard key={step.title} title={step.title} description={step.description} icon={step.icon} />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle eyebrow="HONOR BOARD" title="领航员榜单" description="把愿意分享、愿意答疑、愿意共建的同学放在更容易被看见的位置。" />
          <ModalForm
            title="申请成为领航员"
            triggerLabel="我也要申请"
            triggerIcon={<UserPlus className="h-4 w-4" aria-hidden="true" />}
            fields={navigatorApplyFields}
            buttonClassName="inline-flex items-center justify-center gap-2 rounded-full border border-primary-600/25 bg-white px-5 py-3 text-sm font-bold text-primary-700 transition hover:bg-primary-50"
          />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {navigators.map((navigator) => (
            <NavigatorCard key={navigator.id} navigator={navigator} />
          ))}
        </div>
      </section>
    </div>
  );
}

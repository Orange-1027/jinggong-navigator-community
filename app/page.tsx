import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, GraduationCap, LibraryBig, Sparkles, Trophy, Upload, UserPlus, Users } from "lucide-react";
import CategoryCard from "@/components/CategoryCard";
import ModalForm from "@/components/ModalForm";
import NavigatorCard from "@/components/NavigatorCard";
import PostCard from "@/components/PostCard";
import ResourceCard from "@/components/ResourceCard";
import SectionTitle from "@/components/SectionTitle";
import StatCard from "@/components/StatCard";
import { navigatorApplyFields, uploadResourceFields } from "@/components/formFields";
import { categories, navigators, posts, resources } from "@/data/mock";

const valueIcons = [GraduationCap, LibraryBig, Compass];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="absolute inset-0 opacity-28">
          <Image src="/hero-bg.png" alt="" fill priority className="object-cover" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-primary-900/90 to-ink-800" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fffaf4] to-transparent" />
        <div className="page-shell relative grid min-h-[calc(100vh-80px)] items-center gap-10 py-16 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-gold-100 backdrop-blur">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              学业指导中心共建平台
            </div>
            <h1 className="mt-6 font-serif text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              精工领航学业社区
            </h1>
            <p className="mt-5 text-2xl font-semibold text-gold-100">
              让每位同学都能成为成长路上的“领航员”
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-white/78">
              汇聚课程资料、竞赛经验、朋辈答疑与成长资源，由学业指导中心组织建设，由书院同学共同参与、共同维护、共同成长。
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/study"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-300 px-7 py-3.5 text-base font-black text-ink-900 shadow-soft transition hover:bg-white"
              >
                浏览资源
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <ModalForm
                title="申请成为领航员"
                description="把你的资料、经验和答疑能力沉淀为书院共同资源。"
                triggerLabel="成为领航员"
                triggerIcon={<UserPlus className="h-5 w-5" aria-hidden="true" />}
                fields={navigatorApplyFields}
                buttonClassName="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-base font-black text-white backdrop-blur transition hover:bg-white hover:text-primary-700"
              />
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="subtle-border rounded-[2rem] bg-white/12 p-6 shadow-soft backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-white p-6 text-ink-900 shadow-card">
                <div className="flex items-center gap-4 border-b border-gold-700/15 pb-5">
                  <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-primary-50">
                    <Image src="/jinggong-emblem.png" alt="精工书院院徽" fill className="object-contain p-2" sizes="64px" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary-700">本周共建行动</p>
                    <p className="mt-1 text-2xl font-black">资料归档 + 经验复盘</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-4">
                  {[
                    ["课程资料审核", "32 份待沉淀"],
                    ["竞赛复盘整理", "8 篇新经验"],
                    ["朋辈答疑预约", "18 个问题已响应"]
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between rounded-2xl bg-primary-50/70 px-4 py-3">
                      <span className="font-semibold text-ink-700">{label}</span>
                      <span className="font-black text-primary-700">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell -mt-12 relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="学习资料库" value="128+" note="覆盖公共基础与专业基础课程" />
        <StatCard label="竞赛经验帖" value="36+" note="从申报、组队到答辩复盘" />
        <StatCard label="学生领航员" value="24 人" note="由不同年级同学共同参与" />
        <StatCard label="覆盖方向" value="4 大板块" note="学习、竞赛、科创、规划" />
      </section>

      <section className="page-shell mt-24">
        <SectionTitle
          eyebrow="CORE VALUES"
          title="把个人经验沉淀成书院公共资产"
          description="精工领航不是单向发布信息，而是让每位同学都能贡献自己擅长的一部分，让后来者少走弯路。"
          align="center"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              description={category.description}
              icon={valueIcons[index]}
            />
          ))}
        </div>
      </section>

      <section className="page-shell mt-24 grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="mb-7 flex items-end justify-between gap-4">
            <SectionTitle eyebrow="STUDY" title="热门学习资料" />
            <Link href="/study" className="hidden items-center gap-1 text-sm font-bold text-primary-700 sm:flex">
              查看全部 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5">
            {resources.slice(0, 3).map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
        <div>
          <div className="mb-7 flex items-end justify-between gap-4">
            <SectionTitle eyebrow="COMPETITION" title="最新竞赛经验" />
            <Link href="/competition" className="hidden items-center gap-1 text-sm font-bold text-primary-700 sm:flex">
              查看全部 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24 bg-primary-50/70 py-20">
        <div className="page-shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="NAVIGATORS"
              title="本周领航员"
              description="看见身边同学的力量，也让自己的经验被更多人看见。"
            />
            <div className="flex flex-wrap gap-3">
              <ModalForm
                title="上传学习资料"
                triggerLabel="上传资料"
                triggerIcon={<Upload className="h-4 w-4" aria-hidden="true" />}
                fields={uploadResourceFields}
                buttonClassName="inline-flex items-center justify-center gap-2 rounded-full border border-primary-600/20 bg-white px-5 py-3 text-sm font-bold text-primary-700 transition hover:bg-primary-50"
              />
              <Link
                href="/navigator"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-3 text-sm font-bold text-white shadow-card transition hover:bg-primary-700"
              >
                进入领航员中心
                <Users className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {navigators.slice(0, 3).map((navigator) => (
              <NavigatorCard key={navigator.id} navigator={navigator} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell mt-24">
        <div className="subtle-border overflow-hidden rounded-[2rem] bg-ink-900 text-white shadow-soft">
          <div className="grid gap-8 p-8 md:grid-cols-[0.8fr_1.2fr] md:p-12">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gold-300 text-ink-900">
                <Trophy className="h-8 w-8" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.16em] text-gold-300">LONG-TERM VISION</p>
                <h2 className="mt-2 font-serif text-3xl font-black">让经验被传承</h2>
              </div>
            </div>
            <p className="text-lg leading-9 text-white/78">
              过去，很多宝贵经验只存在于个人电脑、聊天记录和学长学姐的口头分享中。现在，我们希望通过精工领航学业社区，把这些分散的信息沉淀为书院长期可用、持续更新的公共资源。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

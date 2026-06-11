import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gold-700/15 bg-ink-900 text-white">
      <div className="page-shell grid gap-8 py-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <p className="font-serif text-2xl font-black">精工领航学业社区</p>
          <p className="mt-4 max-w-2xl leading-8 text-white/72">
            由书院学业指导中心牵头建设，以共建、共享、成长、传承为核心，让同学们的经验成为可以持续流动的公共资源。
          </p>
        </div>
        <div>
          <p className="font-bold text-gold-300">页面导航</p>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <Link href="/">首页</Link>
            <Link href="/study">学习资料</Link>
            <Link href="/competition">竞赛经验</Link>
            <Link href="/navigator">领航员中心</Link>
          </div>
        </div>
        <div>
          <p className="font-bold text-gold-300">展示说明</p>
          <p className="mt-4 text-sm leading-7 text-white/72">
            当前为竞聘展示 Demo，表单与数据均为前端模拟，后续可接入审核、归档和统计系统。
          </p>
        </div>
      </div>
    </footer>
  );
}

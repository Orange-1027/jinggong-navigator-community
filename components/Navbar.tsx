"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, Menu, Upload, UserPlus, X } from "lucide-react";
import { useState } from "react";
import ModalForm from "@/components/ModalForm";
import { navigatorApplyFields, uploadResourceFields } from "@/components/formFields";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/study", label: "学习资料" },
  { href: "/competition", label: "竞赛经验" },
  { href: "/navigator", label: "领航员中心" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-700/15 bg-white/86 backdrop-blur-xl">
      <nav className="page-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-700 text-white shadow-card">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="font-serif text-xl font-black text-ink-900">精工领航</p>
            <p className="text-xs font-semibold tracking-[0.16em] text-primary-600">ACADEMIC COMMUNITY</p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  active ? "bg-primary-50 text-primary-700" : "text-ink-700 hover:bg-primary-50 hover:text-primary-700"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ModalForm
            title="上传学习资料"
            description="把你整理好的课程资料沉淀为书院同学都能使用的公共资源。"
            triggerLabel="上传资料"
            triggerIcon={<Upload className="h-4 w-4" aria-hidden="true" />}
            fields={uploadResourceFields}
            buttonClassName="inline-flex items-center justify-center gap-2 rounded-full border border-primary-600/25 bg-white px-4 py-2.5 text-sm font-bold text-primary-700 transition hover:bg-primary-50"
          />
          <ModalForm
            title="申请成为领航员"
            description="在你擅长的方向发光，把经验、方法和资源留给更多同学。"
            triggerLabel="成为领航员"
            triggerIcon={<UserPlus className="h-4 w-4" aria-hidden="true" />}
            fields={navigatorApplyFields}
            buttonClassName="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow-card transition hover:bg-primary-700"
          />
        </div>

        <button
          type="button"
          aria-label="打开导航"
          onClick={() => setOpen((value) => !value)}
          className="rounded-full p-2 text-ink-900 transition hover:bg-primary-50 lg:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-gold-700/15 bg-white lg:hidden">
          <div className="page-shell grid gap-3 py-4">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-bold ${
                    active ? "bg-primary-50 text-primary-700" : "text-ink-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <ModalForm
                title="上传学习资料"
                triggerLabel="上传资料"
                triggerIcon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
                fields={uploadResourceFields}
              />
              <ModalForm
                title="申请成为领航员"
                triggerLabel="成为领航员"
                triggerIcon={<UserPlus className="h-4 w-4" aria-hidden="true" />}
                fields={navigatorApplyFields}
              />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

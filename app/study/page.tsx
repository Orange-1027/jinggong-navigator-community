"use client";

import { Search, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import ModalForm from "@/components/ModalForm";
import ResourceCard from "@/components/ResourceCard";
import SectionTitle from "@/components/SectionTitle";
import { uploadResourceFields } from "@/components/formFields";
import { resources, studyTags } from "@/data/mock";

export default function StudyPage() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("全部");

  const filteredResources = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const matchTag = tag === "全部" || resource.tags.includes(tag) || resource.course === tag;
      const content = `${resource.title} ${resource.course} ${resource.description} ${resource.tags.join(" ")} ${resource.type}`.toLowerCase();
      const matchQuery = !keyword || content.includes(keyword);
      return matchTag && matchQuery;
    });
  }, [query, tag]);

  return (
    <div className="page-shell py-16">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionTitle
          eyebrow="STUDY RESOURCE"
          title="学习资料库"
          description="汇聚课程笔记、复习资料、实验报告与学习方法，让优质学习资源被更多同学看见。"
        />
        <ModalForm
          title="上传学习资料"
          description="资料提交后将由学业指导中心进行整理、审核和归档。"
          triggerLabel="上传资料"
          triggerIcon={<Upload className="h-4 w-4" aria-hidden="true" />}
          fields={uploadResourceFields}
          buttonClassName="inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-card transition hover:bg-primary-700"
        />
      </div>

      <section className="subtle-border mt-10 rounded-3xl bg-white/88 p-5 shadow-card">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary-600" aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索课程、资料、关键词……"
            className="w-full rounded-2xl border border-gold-700/18 bg-primary-50/50 py-4 pl-12 pr-4 text-base outline-none transition placeholder:text-ink-700/45 focus:border-primary-600 focus:bg-white"
          />
        </label>
        <div className="mt-5 flex flex-wrap gap-3">
          {studyTags.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                tag === item
                  ? "bg-primary-600 text-white shadow-card"
                  : "bg-white text-ink-700 ring-1 ring-gold-700/15 hover:text-primary-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredResources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </section>

      {filteredResources.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-primary-50 p-8 text-center font-semibold text-primary-700">
          暂未找到匹配资料，可以换一个关键词或成为首位上传者。
        </div>
      ) : null}
    </div>
  );
}

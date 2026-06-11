"use client";

import { FormEvent, ReactNode, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

export type ModalField = {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "textarea" | "select" | "file";
  options?: string[];
};

type ModalFormProps = {
  title: string;
  description?: string;
  triggerLabel: string;
  triggerIcon?: ReactNode;
  fields: ModalField[];
  submitLabel?: string;
  buttonClassName?: string;
};

export default function ModalForm({
  title,
  description,
  triggerLabel,
  triggerIcon,
  fields,
  submitLabel = "提交",
  buttonClassName
}: ModalFormProps) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo 版本暂不提交，后续将接入学业指导中心审核系统。");
  }

  function closeModal() {
    setOpen(false);
    window.setTimeout(() => setMessage(""), 180);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          buttonClassName ??
          "inline-flex items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-3 text-sm font-bold text-white shadow-card transition hover:bg-primary-700"
        }
      >
        {triggerIcon}
        <span>{triggerLabel}</span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
          <button
            type="button"
            aria-label="关闭弹窗"
            className="absolute inset-0 bg-ink-900/52 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-soft sm:p-8">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-gold-700">
                  精工领航学业社区
                </p>
                <h3 className="mt-2 font-serif text-2xl font-black text-ink-900">{title}</h3>
                {description ? <p className="mt-2 leading-7 text-ink-700">{description}</p> : null}
              </div>
              <button
                type="button"
                aria-label="关闭"
                onClick={closeModal}
                className="rounded-full p-2 text-ink-700 transition hover:bg-primary-50 hover:text-primary-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
              {fields.map((field) => (
                <label key={field.name} className="grid gap-2 text-sm font-semibold text-ink-800">
                  {field.label}
                  {field.type === "textarea" ? (
                    <textarea
                      name={field.name}
                      placeholder={field.placeholder}
                      rows={4}
                      className="rounded-2xl border border-gold-700/18 bg-primary-50/30 px-4 py-3 font-normal text-ink-900 outline-none transition placeholder:text-ink-700/45 focus:border-primary-600 focus:bg-white"
                    />
                  ) : field.type === "select" ? (
                    <select
                      name={field.name}
                      defaultValue=""
                      className="rounded-2xl border border-gold-700/18 bg-primary-50/30 px-4 py-3 font-normal text-ink-900 outline-none transition focus:border-primary-600 focus:bg-white"
                    >
                      <option value="" disabled>
                        请选择
                      </option>
                      {field.options?.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "file" ? (
                    <div className="rounded-2xl border border-dashed border-primary-600/35 bg-primary-50/40 px-4 py-5 text-center font-normal text-ink-700">
                      <input name={field.name} type="file" className="mx-auto block max-w-full text-sm" />
                      <p className="mt-2 text-xs text-ink-700/70">Demo 表单仅展示上传入口，不会真实传输文件。</p>
                    </div>
                  ) : (
                    <input
                      name={field.name}
                      type="text"
                      placeholder={field.placeholder}
                      className="rounded-2xl border border-gold-700/18 bg-primary-50/30 px-4 py-3 font-normal text-ink-900 outline-none transition placeholder:text-ink-700/45 focus:border-primary-600 focus:bg-white"
                    />
                  )}
                </label>
              ))}

              {message ? (
                <div className="flex items-start gap-3 rounded-2xl bg-primary-50 p-4 text-sm font-semibold text-primary-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{message}</p>
                </div>
              ) : null}

              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full border border-ink-800/15 px-5 py-3 text-sm font-bold text-ink-800 transition hover:bg-ink-900 hover:text-white"
                >
                  稍后再说
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-card transition hover:bg-primary-700"
                >
                  {submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}

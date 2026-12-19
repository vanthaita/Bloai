"use client";

import { useState, type FormEvent } from "react";

const fields = [
  ["url", "Địa chỉ trang đích", "https://www.bloai.blog/doc-nhanh"],
  ["utm_source", "Nguồn (utm_source)", "facebook"],
  ["utm_medium", "Kênh (utm_medium)", "social"],
  ["utm_campaign", "Chiến dịch (utm_campaign)", "ban-tin-thang-12"],
  ["utm_content", "Vị trí hoặc phiên bản (tuỳ chọn)", "anh-bia"],
] as const;

export default function Builder() {
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  function build(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      const url = new URL(String(data.get("url")).trim());
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error();
      for (const [key] of fields) {
        if (key === "url") continue;
        const value = String(data.get(key) ?? "").trim();
        if (value) url.searchParams.set(key, value);
        else if (key === "utm_content") url.searchParams.delete(key);
        else throw new Error();
      }
      setResult(url.href);
    } catch {
      setError("Hãy nhập URL http hoặc https và điền đủ nguồn, kênh, chiến dịch.");
    }
  }
  return <form className="my-6 space-y-4" onSubmit={build} onChange={() => { setResult(""); setError(""); }}>
    {fields.map(([key, label, placeholder]) => <label key={key} className="block font-medium">{label}
      <input className="mt-1 block w-full rounded border border-slate-400 p-2" name={key} type={key === "url" ? "url" : "text"} required={key !== "utm_content"} placeholder={placeholder} />
    </label>)}
    <button className="rounded bg-slate-900 px-4 py-2 font-bold text-white">Tạo liên kết</button>
    {error && <p role="alert">{error}</p>}
    {result && <label className="block font-semibold">Liên kết để sao chép<textarea readOnly value={result} onFocus={e => e.target.select()} className="mt-2 block w-full border p-2" rows={3} /></label>}
  </form>;
}

"use client";
import { useEffect, useState } from "react";
import { imagePrompts } from "@/lib/image-prompts";
const key = "bloai.image-prompt.favorites.v1";
export default function PromptShelf() {
  const [saved, setSaved] = useState<string[]>([]),
    [only, setOnly] = useState(false),
    [message, setMessage] = useState("");
  useEffect(() => {
    try {
      const ids: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(ids))
        setSaved(ids.filter((i): i is string => typeof i === "string"));
    } catch {}
  }, []);
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((i) => i !== id)
      : [...saved, id];
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setSaved(next);
    } catch {
      setMessage("Trình duyệt chưa cho phép lưu trên thiết bị.");
    }
  }
  async function copy(prompt: string) {
    try {
      await navigator.clipboard.writeText(prompt);
      setMessage("Đã sao chép prompt.");
    } catch {
      setMessage("Hãy chọn văn bản prompt và sao chép thủ công.");
    }
  }
  return (
    <>
      <label className="my-6 block">
        <input
          className="mr-2"
          type="checkbox"
          checked={only}
          onChange={(e) => setOnly(e.target.checked)}
        />
        Chỉ hiện prompt đã lưu ({saved.length})
      </label>
      <p role="status" className="text-sm">
        {message}
      </p>
      {only && !saved.length && (
        <p>Bạn chưa lưu prompt nào trên thiết bị này.</p>
      )}
      {imagePrompts
        .filter((p) => !only || saved.includes(p.id))
        .map((p) => (
          <section className="mt-8" key={p.id} id={p.id}>
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="my-2 leading-7">{p.prompt}</p>
            <div className="flex gap-5 text-sm">
              <button className="underline" onClick={() => copy(p.prompt)}>
                Sao chép
              </button>
              <button
                aria-pressed={saved.includes(p.id)}
                className="underline"
                onClick={() => toggle(p.id)}
              >
                {saved.includes(p.id) ? "Bỏ lưu" : "Lưu trên thiết bị"}
              </button>
            </div>
          </section>
        ))}
    </>
  );
}

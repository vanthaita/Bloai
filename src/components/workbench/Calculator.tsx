"use client";

import { useState, type FormEvent } from "react";
import type { Tool } from "@/lib/workbench/tools";

export function Calculator({ tool }: { tool: Pick<Tool, "slug" | "a" | "b"> }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = new URLSearchParams({
      a: String(data.get("a")),
      b: String(data.get("b")),
    });
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/tools/" + tool.slug + "?" + query);
      const result = (await response.json()) as {
        value: number;
        unit: string;
        error?: string;
      };
      setMessage(
        response.ok
          ? result.value.toLocaleString("vi-VN", { maximumFractionDigits: 6 }) +
              " " +
              result.unit
          : (result.error ?? "Không tính được kết quả."),
      );
    } catch {
      setMessage("Không kết nối được. Hãy thử lại.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      onSubmit={submit}
      className="my-8 rounded-xl border border-slate-300 bg-slate-50 p-5"
    >
      <fieldset disabled={busy} className="grid gap-4 sm:grid-cols-2">
        {(["a", "b"] as const).map((k) => (
          <label key={k} className="font-semibold">
            {tool[k].label}
            <input
              name={k}
              type="number"
              min="0"
              step="any"
              required
              defaultValue={tool[k].value}
              onChange={() => setMessage("")}
              className="mt-2 block w-full rounded border border-slate-400 bg-white px-3 py-2"
            />
          </label>
        ))}
        <button className="w-fit rounded bg-blue-800 px-5 py-2 font-semibold text-white">
          {busy ? "Đang tính…" : "Tính kết quả"}
        </button>
      </fieldset>
      <output className="block pt-3 text-lg font-semibold" aria-live="polite">
        {message}
      </output>
    </form>
  );
}

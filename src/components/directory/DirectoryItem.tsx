export const auditDate = "19/12/2026";

const messages: Record<string, string> = {
  blocked: "Website giới hạn truy cập hoặc chặn kiểm tra tự động.",
  redirect: "Địa chỉ chuyển sang tên miền khác; chưa xác nhận đích mới.",
  unconfirmed: "Chưa xác nhận được kết nối tới website.",
  unavailable: "Website trả lỗi khi kiểm tra.",
  review: "Trang đích cần được kiểm tra lại.",
};

export function DirectoryItem({tool}: {tool:{name:string;url:string;description:string;status:string}}) {
  const clickable = tool.status === "ok" || tool.status === "blocked";
  return <li>
    <h2 className="text-lg font-semibold">{clickable
      ? <a className="underline underline-offset-4" href={tool.url} rel="external">{tool.name}</a>
      : tool.name}</h2>
    <p className="mt-1 leading-relaxed">{tool.description}</p>
    {messages[tool.status] && <p className="mt-1 text-sm text-slate-600">{messages[tool.status]}</p>}
  </li>;
}

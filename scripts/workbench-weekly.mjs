import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();
const today = new Date(Date.now() + 7 * 3600000).toISOString().slice(0,10);
const dates = Array.from({length:14}, (_,i)=>new Date(Date.parse(today+"T00:00:00Z")-(14-i)*86400000).toISOString().slice(0,10));
const query = redis.pipeline();
for (const date of dates) query.hgetall("bloai:workbench:v1:"+date);
const rows = await query.exec();
function summarize(start) {
  const totals = {use:{},entry:{}};
  const observedDates=[];
  for (let i=start;i<start+7;i++) {
    if (rows[i] && Object.keys(rows[i]).length) observedDates.push(dates[i]);
    for (const [field,value] of Object.entries(rows[i] ?? {})) {
      const [kind, slug] = field.split(":");
      if ((kind==="use" || kind==="entry") && Number(value)>0) totals[kind][slug]=(totals[kind][slug]??0)+Number(value);
    }
  }
  const rank = scores => Object.entries(scores).sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0]));
  return {start:dates[start],end:dates[start+6],observedDates,tools:rank(totals.use),guideEntries:rank(totals.entry)};
}
console.log(JSON.stringify({timezone:"Asia/Ho_Chi_Minh",week:summarize(7),previousWeek:summarize(0)},null,2));

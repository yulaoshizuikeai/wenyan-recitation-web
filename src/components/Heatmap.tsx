import React from "react";
import { getLocalDateString } from "../utils/date";

interface HeatmapProps {
  records: { date: string; count: number }[];
  streak?: number;
  totalReviews?: number;
}

const WEEKDAY_LABELS = ["", "一", "", "三", "", "五", ""];

export const Heatmap: React.FC<HeatmapProps> = ({ records }) => {
  const recordMap = new Map<string, number>();
  for (const r of records) {
    recordMap.set(r.date, r.count);
  }

  const today = new Date();
  const todayDow = today.getDay();
  const totalWeeks = 26;
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - ((totalWeeks - 1) * 7 + todayDow));

  const weeks: { dateStr: string; count: number; month: number; isFuture: boolean }[][] = [];
  const todayStr = getLocalDateString(today);

  for (let w = 0; w < totalWeeks; w++) {
    const week: (typeof weeks)[number] = [];
    for (let d = 0; d < 7; d++) {
      const cur = new Date(startDate);
      cur.setDate(startDate.getDate() + w * 7 + d);
      const dateStr = getLocalDateString(cur);
      const isFuture = dateStr > todayStr;
      week.push({
        dateStr,
        count: isFuture ? 0 : recordMap.get(dateStr) || 0,
        month: cur.getMonth() + 1,
        isFuture,
      });
    }
    weeks.push(week);
  }

  const monthMarkers = weeks.map((week, idx) => {
    const first = week[0];
    if (idx === 0) return `${first.month}月`;
    const prevFirst = weeks[idx - 1][0];
    return first.month !== prevFirst.month ? `${first.month}月` : "";
  });

  const getColorClass = (count: number, isFuture: boolean) => {
    if (isFuture) return "bg-transparent pointer-events-none";
    if (count === 0) return "bg-zinc-100 dark:bg-zinc-800/80 hover:ring-1 hover:ring-zinc-400";
    if (count < 5) return "bg-emerald-200 dark:bg-emerald-900/60 hover:ring-1 hover:ring-emerald-400";
    if (count < 15) return "bg-emerald-400 dark:bg-emerald-700 hover:ring-1 hover:ring-emerald-300";
    if (count < 30) return "bg-emerald-600 dark:bg-emerald-500 hover:ring-1 hover:ring-emerald-200";
    return "bg-emerald-800 dark:bg-emerald-400 hover:ring-1 hover:ring-emerald-200";
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-zinc-900 dark:bg-zinc-100"></span>
            <span>研墨足迹 · 近半年背诵强度</span>
          </h3>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">每日保持温习，积跬步以致千里</p>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
          <span>少</span>
          <div className="w-2.5 h-2.5 rounded-xs bg-zinc-100 dark:bg-zinc-800"></div>
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-200 dark:bg-emerald-900/60"></div>
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-400 dark:bg-emerald-700"></div>
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500"></div>
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-800 dark:bg-emerald-400"></div>
          <span>多</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="inline-flex flex-col gap-1.5 min-w-full">
          <div className="flex items-center gap-1 pl-6 text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
            {monthMarkers.map((label, idx) => (
              <div key={idx} className="w-3.5 sm:flex-1 sm:min-w-[14px] text-left whitespace-nowrap">
                {label}
              </div>
            ))}
          </div>

          <div className="flex items-start gap-1.5">
            <div className="flex flex-col gap-1 text-[10px] text-zinc-400 dark:text-zinc-500 pr-1 select-none">
              {WEEKDAY_LABELS.map((lbl, idx) => (
                <div key={idx} className="h-3.5 leading-[14px] w-3 text-right">
                  {lbl}
                </div>
              ))}
            </div>

            <div className="flex flex-1 gap-1">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1 sm:flex-1">
                  {week.map((d, dIdx) => (
                    <div
                      key={dIdx}
                      title={d.isFuture ? undefined : `${d.dateStr}: 背诵 ${d.count} 次`}
                      className={`w-3.5 h-3.5 sm:w-full sm:max-w-[16px] rounded-xs transition-colors ${
                        d.isFuture ? "" : "cursor-pointer"
                      } ${getColorClass(d.count, d.isFuture)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

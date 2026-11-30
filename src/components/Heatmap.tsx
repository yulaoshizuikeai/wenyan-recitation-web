import React, { useEffect, useMemo, useRef } from "react";
import { getLocalDateString } from "../utils/date";

interface HeatmapProps {
  records: { date: string; count: number }[];
  streak?: number;
  totalReviews?: number;
}

const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const Heatmap: React.FC<HeatmapProps> = ({ records }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { weeks, monthMarkers, periodTotal } = useMemo(() => {
    const recordMap = new Map<string, number>();
    for (const r of records) {
      recordMap.set(r.date, r.count);
    }

    const today = new Date();
    const todayDow = today.getDay();
    const totalWeeks = 53;
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - ((totalWeeks - 1) * 7 + todayDow));

    const grid: { dateStr: string; count: number; month: number; isFuture: boolean }[][] = [];
    const todayStr = getLocalDateString(today);
    let total = 0;

    for (let w = 0; w < totalWeeks; w++) {
      const week: (typeof grid)[number] = [];
      for (let d = 0; d < 7; d++) {
        const cur = new Date(startDate);
        cur.setDate(startDate.getDate() + w * 7 + d);
        const dateStr = getLocalDateString(cur);
        const isFuture = dateStr > todayStr;
        const count = isFuture ? 0 : recordMap.get(dateStr) || 0;
        total += count;
        week.push({
          dateStr,
          count,
          month: cur.getMonth(),
          isFuture,
        });
      }
      grid.push(week);
    }

    const markers = grid.map((week, idx) => {
      const first = week[0];
      if (idx === 0) return MONTH_NAMES[first.month];
      const prevFirst = grid[idx - 1][0];
      return first.month !== prevFirst.month ? MONTH_NAMES[first.month] : "";
    });
    // 如果第 0 周的月份标签距离下一个月份标签不足 3 周，隐藏第 0 周标签避免重叠（如 NovDec）
    const nextMonthIdx = markers.findIndex((m, idx) => idx > 0 && m !== "");
    if (nextMonthIdx > 0 && nextMonthIdx < 3) {
      markers[0] = "";
    }

    return { weeks: grid, monthMarkers: markers, periodTotal: total };
  }, [records]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = el.scrollWidth;
    }
  }, []);

  const getColorClass = (count: number, isFuture: boolean) => {
    if (isFuture) return "bg-transparent";
    if (count === 0) {
      return "bg-[#ebedf0] dark:bg-[#161b22] ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.05]";
    }
    if (count < 5) {
      return "bg-[#9be9a8] dark:bg-[#0e4429] ring-1 ring-inset ring-black/[0.05] dark:ring-white/[0.06]";
    }
    if (count < 15) {
      return "bg-[#40c463] dark:bg-[#006d32] ring-1 ring-inset ring-black/[0.05] dark:ring-white/[0.06]";
    }
    if (count < 30) {
      return "bg-[#30a14e] dark:bg-[#26a641] ring-1 ring-inset ring-black/[0.05] dark:ring-white/[0.06]";
    }
    return "bg-[#216e39] dark:bg-[#39d353] ring-1 ring-inset ring-black/[0.06] dark:ring-white/[0.08]";
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 shadow-xs transition-colors">
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <div className="text-xs font-mono text-zinc-700 dark:text-zinc-300">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">{periodTotal}</span>
          <span className="text-zinc-500 dark:text-zinc-400"> 次研习 · 近一年</span>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-400 dark:text-zinc-500 select-none">
          <span>Less</span>
          <div className="w-[11px] h-[11px] rounded-[2px] bg-[#ebedf0] dark:bg-[#161b22] ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.05]" />
          <div className="w-[11px] h-[11px] rounded-[2px] bg-[#9be9a8] dark:bg-[#0e4429]" />
          <div className="w-[11px] h-[11px] rounded-[2px] bg-[#40c463] dark:bg-[#006d32]" />
          <div className="w-[11px] h-[11px] rounded-[2px] bg-[#30a14e] dark:bg-[#26a641]" />
          <div className="w-[11px] h-[11px] rounded-[2px] bg-[#216e39] dark:bg-[#39d353]" />
          <span>More</span>
        </div>
      </div>

      <div ref={scrollRef} className="overflow-x-auto pb-1">
        <div className="inline-flex flex-col gap-1 min-w-max">
          {/* Month labels */}
          <div className="flex items-center gap-[3px] pl-7 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 select-none">
            {monthMarkers.map((label, idx) => (
              <div key={idx} className="w-[13px] text-left whitespace-nowrap overflow-visible">
                {label}
              </div>
            ))}
          </div>

          {/* Weekday labels + 53x7 compact grid */}
          <div className="flex items-start gap-1.5">
            <div className="flex flex-col gap-[3px] text-[10px] font-mono text-zinc-400 dark:text-zinc-500 select-none w-[22px] shrink-0">
              {WEEKDAY_LABELS.map((lbl, idx) => (
                <div key={idx} className="h-[13px] leading-[13px] text-right pr-0.5">
                  {lbl}
                </div>
              ))}
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.map((d) => (
                    <div
                      key={d.dateStr}
                      title={d.isFuture ? undefined : `${d.dateStr}: ${d.count} 次`}
                      className={`w-[13px] h-[13px] rounded-[2px] ${getColorClass(d.count, d.isFuture)}`}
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

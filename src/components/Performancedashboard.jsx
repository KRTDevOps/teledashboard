import React from "react";
import { performanceData } from "../data";

const IconSet = {
  phone: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7.8 3h2.4l1 4-1.6 1.6a14.8 14.8 0 0 0 5.8 5.8L17 12l4 1v2.4A2.6 2.6 0 0 1 18.4 18C10.5 18 6 13.5 6 5.6A2.6 2.6 0 0 1 8.6 3Z" />
    </svg>
  ),
  phoneOff: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7.8 3h2.4l1 4-1.6 1.6a14.8 14.8 0 0 0 5.8 5.8L17 12l4 1v2.4A2.6 2.6 0 0 1 18.4 18" />
      <path d="m4 4 16 16" />
    </svg>
  ),
  phoneUp: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7.8 3h2.4l1 4-1.6 1.6a14.8 14.8 0 0 0 5.8 5.8L17 12l4 1v2.4A2.6 2.6 0 0 1 18.4 18C10.5 18 6 13.5 6 5.6A2.6 2.6 0 0 1 8.6 3Z" />
      <path d="M14 5h5m0 0-2-2m2 2-2 2" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4m8-4v4M4 10h16" />
    </svg>
  ),
  checkCircle: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.2 2.2 4.8-4.8" />
    </svg>
  ),
  trend: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 16 10 11l3 3 6-6" />
      <path d="M14 8h5v5" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6l4 2" />
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="4" />
      <path d="M8.5 12.5 7 21l5-3 5 3-1.5-8.5" />
    </svg>
  )
};

const Performancedashboard = () => {
  return (
    <section className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-r from-[#176ef1] via-[#4d4ff4] to-[#b012ff] px-5 py-5 text-white shadow-[0_12px_26px_rgba(86,77,255,0.3)]">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-[34px] font-extrabold tracking-tight">{performanceData.title}</h2>
            <p className="mt-2 text-[14px] text-white/85">{performanceData.date}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/85">Target Progress</p>
            <p className="text-5xl font-extrabold leading-none">{performanceData.targetProgress}%</p>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {performanceData.metrics.map((metric) => (
            <div key={metric.id} className="metric-tile">
              <span className="mb-2 inline-flex text-white/90">{IconSet[metric.icon]}</span>
              <p className="text-sm text-white/90">{metric.title}</p>
              <p className="mt-1 text-4xl font-bold leading-none">{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <p className="mb-2 text-sm font-medium text-white/90">{performanceData.dailyTarget}</p>
          <div className="h-3 rounded-full bg-white/25 p-[2px]">
            <div className="h-full w-[64%] rounded-full bg-white shadow-[0_2px_8px_rgba(255,255,255,0.5)]" />
          </div>
          <p className="mt-1 text-right text-xs font-semibold text-white/90">{performanceData.targetProgress}%</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {performanceData.bottomCards.map((item) => (
          <div key={item.id} className="dashboard-card px-4 py-4">
            <div className="flex items-center gap-3">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full ${item.iconBg}`}>{IconSet[item.icon]}</span>
              <p className="text-[22px] font-bold text-[#111827]">{item.title}</p>
            </div>
            <p className="mt-3 text-[35px] font-extrabold leading-none text-[#111827]">{item.value}</p>
            <p className="mt-2 text-sm text-[#9ca3b0]">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Performancedashboard;

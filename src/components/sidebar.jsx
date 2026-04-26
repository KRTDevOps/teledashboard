import React from "react";
import { sidebarItems } from "../data";

const Icons = {
  users: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M16 19a4 4 0 0 0-8 0" />
      <circle cx="12" cy="11" r="3" />
      <path d="M7 19a3.5 3.5 0 0 0-3-3.4M17 15.6A3.5 3.5 0 0 1 20 19" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7.8 3h2.4l1 4-1.6 1.6a14.8 14.8 0 0 0 5.8 5.8L17 12l4 1v2.4A2.6 2.6 0 0 1 18.4 18C10.5 18 6 13.5 6 5.6A2.6 2.6 0 0 1 8.6 3Z" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4m8-4v4M4 10h16" />
    </svg>
  ),
  note: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 4h8l4 4v12H6z" />
      <path d="M14 4v4h4" />
    </svg>
  ),
  transfer: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 7h11m0 0-3-3m3 3-3 3M20 17H9m0 0 3 3m-3-3 3-3" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.2 2.2 4.8-4.8" />
    </svg>
  ),
  payment: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 6h12M6 18h12M8 12h8" />
      <rect x="4" y="4" width="16" height="16" rx="3" />
    </svg>
  ),
  history: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 12a8 8 0 1 0 2.3-5.7" />
      <path d="M4 4v5h5M12 8v5l3 2" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 19V5M5 19h14" />
      <rect x="8" y="11" width="2.8" height="6" rx="1" />
      <rect x="12.8" y="8" width="2.8" height="9" rx="1" />
      <rect x="17.6" y="6" width="2.8" height="11" rx="1" />
    </svg>
  )
};

const colorMap = {
  blue: "bg-[#eaf0ff] text-[#5a78ff]",
  purple: "bg-[#f3ecff] text-[#9654ff]",
  green: "bg-[#e8fff0] text-[#42b869]"
};

const Sidebar = () => {
  return (
    <aside className="dashboard-card h-[calc(100vh-126px)] w-[240px] px-4 py-5">
      <ul className="space-y-2">
        {sidebarItems.map((item) => (
          <li key={item.id}>
            <button
              className={`sidebar-item w-full ${item.active ? "sidebar-item-active" : "hover:bg-[#f8f9ff]"}`}
              type="button"
            >
              <span className="flex items-center gap-3">
                <span className={item.active ? "text-[#4f5bff]" : "text-[#9aa1b2]"}>{Icons[item.icon]}</span>
                {item.label}
              </span>
              {item.count ? (
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${colorMap[item.countColor]}`}>
                  {item.count}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;

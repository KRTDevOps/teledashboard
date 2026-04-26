import React from "react";
import { headerData } from "../data";

const BellIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#6a6f7d]" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M15 17h5l-1.4-1.4a2 2 0 0 1-.6-1.4V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5" />
    <path d="M9 17a3 3 0 0 0 6 0" />
  </svg>
);

const DotIcon = () => <span className="h-2 w-2 rounded-full bg-[#10b8ff]" />;

const Header = () => {
  return (
    <header className="dashboard-card flex items-center justify-between px-7 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#5b6cff] text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 7h6m-6 4h6m-6 4h3" />
            <rect x="4" y="3" width="16" height="18" rx="3" />
          </svg>
        </div>
        <div>
          <h1 className="text-[36px] font-extrabold leading-none text-[#3f2567]">{headerData.title}</h1>
          <p className="mt-1 text-sm text-[#8b90a0]">{headerData.welcome}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full border border-[#eef0f6] bg-white px-4 py-2 text-sm font-medium text-[#3f4a5e]">
          <DotIcon />
          {headerData.status}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#eef0f6] bg-white px-4 py-2 text-sm font-medium text-[#3f4a5e]">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#7d8495]" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v6l4 2" />
          </svg>
          {headerData.time}
        </div>

        <button className="relative rounded-full p-2">
          <BellIcon />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff3b59] px-1 text-[10px] font-semibold text-white">
            {headerData.notifications}
          </span>
        </button>

        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#5f6cff] to-[#8d35ff] text-sm font-semibold text-white">
          {headerData.profileInitial}
        </button>
      </div>
    </header>
  );
};

export default Header;

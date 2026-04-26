export const headerData = {
  title: "Telecaller Dashboard",
  welcome: "Welcome, Priya Sharma",
  status: "Active",
  time: "15:44:27",
  notifications: 12,
  profileInitial: "P"
};

export const sidebarItems = [
  { id: 1, label: "Lead List", count: 23, countColor: "blue", icon: "users" },
  { id: 2, label: "Click-to-Call", count: null, countColor: null, icon: "phone", active: true },
  { id: 3, label: "Follow-ups", count: 8, countColor: "purple", icon: "calendar" },
  { id: 4, label: "Call Notes", count: null, countColor: null, icon: "note" },
  { id: 5, label: "Transfer Leads", count: null, countColor: null, icon: "transfer" },
  { id: 6, label: "Onboarding", count: null, countColor: null, icon: "check" },
  { id: 7, label: "Payment Follow-up", count: 5, countColor: "green", icon: "payment" },
  { id: 8, label: "Call History", count: null, countColor: null, icon: "history" },
  { id: 9, label: "Perfomance", count: null, countColor: null, icon: "chart" }
];

export const performanceData = {
  title: "Today's Performance",
  date: "Thursday 27 November, 2025",
  targetProgress: 64,
  dailyTarget: "Daily Target: 32 / 50 calls",
  metrics: [
    { id: 1, title: "Total calls", value: 45, icon: "phone" },
    { id: 2, title: "Connected", value: 32, icon: "phoneOff" },
    { id: 3, title: "Intersted", value: 12, icon: "phoneUp" },
    { id: 4, title: "Follow-Ups", value: 8, icon: "calendar" },
    { id: 5, title: "Converted", value: 3, icon: "checkCircle" }
  ],
  bottomCards: [
    {
      id: 1,
      title: "Success Rate",
      value: "71%",
      subtitle: "Connected vs Total",
      icon: "trend",
      iconBg: "bg-emerald-500"
    },
    {
      id: 2,
      title: "Call Duration",
      value: "180 min",
      subtitle: "Total Today",
      icon: "clock",
      iconBg: "bg-fuchsia-500"
    },
    {
      id: 3,
      title: "Conversion",
      value: "25%",
      subtitle: "Intersted to Closed",
      icon: "target",
      iconBg: "bg-amber-500"
    },
    {
      id: 4,
      title: "Rating",
      value: "4.8 ⭐",
      subtitle: "Customer Feedback",
      icon: "award",
      iconBg: "bg-sky-500"
    }
  ]
};

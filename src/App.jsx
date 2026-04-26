import React from "react";
import Header from "./components/Header";
import Performancedashboard from "./components/Performancedashboard";
import Sidebar from "./components/sidebar";
import "./styles/dashboard.css";

const App = () => {
  return (
    <div className="dashboard-shell p-5">
      <Header />
      <main className="mt-5 flex gap-5">
        <Sidebar />
        <div className="flex-1">
          <Performancedashboard />
        </div>
      </main>
    </div>
  );
};

export default App;

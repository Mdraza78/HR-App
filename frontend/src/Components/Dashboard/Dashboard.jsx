// src/Components/Dashboard/Dashboard.jsx
import React from "react";
import Card from "../Card/Card";
import WelcomeBanner from "./WelcomeBanner";
import MenuToggle from "../MenuToggle/MenuToggle";
import "./Dashboard.css";

const Dashboard = ({ isMenuOpen, onMenuToggle }) => {
  return (
    <section className="dashboard-section">
      <div className="dashboard-header-top">
        <MenuToggle isMenuOpen={isMenuOpen} onToggle={onMenuToggle} />
      </div>
      <WelcomeBanner />
      <header className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening in your organization.</p>
      </header>
      <div className="dashboard-cards">
        <Card
          title="Total Employees"
          value="247"
          icon="users"
          change="+12% from last month"
          positive
        />
        <Card
          title="Monthly Payroll"
          value="$482,350"
          icon="dollar-sign"
          change="+8% from last month"
          positive
        />
        <Card
          title="Attendance Rate"
          value="94.2%"
          icon="calendar"
          change="-2% from last month"
          positive={false}
        />
        <Card
          title="Performance Score"
          value="88.5%"
          icon="trending-up"
          change="+5% from last month"
          positive
        />
      </div>
    </section>
  );
};

export default Dashboard;

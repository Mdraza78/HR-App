// src/Components/Sidebar/Sidebar.jsx
import React from "react";
import {
  LayoutDashboard,
  Users,
  DollarSign,
  Calendar,
  UserCheck,
  TrendingUp,
  FileText,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar-container">
      <div className="sidebar-header">
        <div className="sidebar-logo-icon">
          <Users size={28} color="#209bde" />
        </div>
        <div className="sidebar-logo-text">
          <h2>HR Pro</h2>
          <small>Management System</small>
        </div>
      </div>
      <nav className="sidebar-menu">
        <NavLink to="/" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"} end>
          <LayoutDashboard size={16} />
          Dashboard
        </NavLink>
        <NavLink to="/employee" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <Users size={16} />
          Employee Management
        </NavLink>
        <NavLink to="/payroll" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <DollarSign size={16} />
          Payroll Processing
        </NavLink>
        <NavLink to="/attendance" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <Calendar size={16} />
          Attendance & Leave
        </NavLink>
        <NavLink to="/recruitment" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <UserCheck size={16} />
          Recruitment
        </NavLink>
        <NavLink to="/performance" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <TrendingUp size={16} />
          Performance Tracking
        </NavLink>
      </nav>
      <div className="sidebar-logout">
        <LogOut size={16} />
        Logout
      </div>
    </div>
  );
};

export default Sidebar;

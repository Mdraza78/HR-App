import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar/Sidebar";
import Dashboard from "./Components/Dashboard/Dashboard";
import EmployeeManagement from "./Components/EmployeeManagement/EmployeeManagement";
import AttendanceLeave from "./Components/AttendanceLeave/AttendanceLeave";
import PayrollProcessing from "./Components/PayrollProcessing/PayrollProcessing";
import RecruitmentManagement from "./Components/RecruitementManagement/RecruitementManagement";
import PerformanceTracking from "./Components/PerformanceTracking/PerformanceTracking";
import "./App.css";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const handleMenuToggle = () => {
    setIsMenuOpen(prev => !prev);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        {isMenuOpen && <Sidebar />}
        <div className={`main-content ${!isMenuOpen ? 'sidebar-closed' : ''}`}>
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard 
                  isMenuOpen={isMenuOpen} 
                  onMenuToggle={handleMenuToggle} 
                />
              } 
            />
            <Route 
              path="/employee" 
              element={<EmployeeManagement/>} 
            />
            <Route 
              path="/payroll" 
              element={<PayrollProcessing/>} 
            />
            <Route 
              path="/attendance" 
              element={<AttendanceLeave/>} 
            />
            <Route 
              path="/recruitment" 
              element={<RecruitmentManagement/>} 
            />
            <Route 
              path="/performance" 
              element={<PerformanceTracking/>} 
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

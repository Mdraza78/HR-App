// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar/Sidebar";
import Dashboard from "./Components/Dashboard/Dashboard";
import EmployeeManagement from "./Components/EmployeeManagement/EmployeeManagement";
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
            {/* Additional routes */}
            <Route 
              path="/employee" 
              element={<EmployeeManagement/>} 
            />
            <Route 
              path="/payroll" 
              element={
                <div style={{ padding: '2rem' }}>
                  <h1>Payroll Processing</h1>
                  <p>Payroll processing content coming soon...</p>
                </div>
              } 
            />
            <Route 
              path="/attendance" 
              element={
                <div style={{ padding: '2rem' }}>
                  <h1>Attendance & Leave</h1>
                  <p>Attendance & leave content coming soon...</p>
                </div>
              } 
            />
            <Route 
              path="/recruitment" 
              element={
                <div style={{ padding: '2rem' }}>
                  <h1>Recruitment</h1>
                  <p>Recruitment content coming soon...</p>
                </div>
              } 
            />
            <Route 
              path="/performance" 
              element={
                <div style={{ padding: '2rem' }}>
                  <h1>Performance Tracking</h1>
                  <p>Performance tracking content coming soon...</p>
                </div>
              } 
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

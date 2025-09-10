// src/Components/Dashboard/WelcomeBanner.jsx
import React, { useState, useEffect } from "react";
import { Calendar, Bell, MessageSquare } from "lucide-react";
import "./WelcomeBanner.css";

const WelcomeBanner = () => {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
  const updateGreeting = () => {
  // Use Intl.DateTimeFormat for accurate IST time
  const now = new Date();
  const hours = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"})).getHours();

  console.log("IST hours:", hours); // For debugging

  if (hours >= 4 && hours < 12) {
    setGreeting("Good Morning!");
  } else if (hours >= 12 && hours < 17) {
    setGreeting("Good Afternoon!");
  } else if (hours >= 17 && hours < 21) {
    setGreeting("Good Evening!");
  } else {
    setGreeting("Good Night!");
  }
};


    // Update immediately
    updateGreeting();

    // Update every minute to keep it accurate
    const interval = setInterval(updateGreeting, 60000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="welcome-banner">
      <div className="banner-content">
        <div className="banner-left">
          <div className="banner-greeting">
            <span>{greeting}</span> <span className="wave">👋</span>
          </div>
          <div className="banner-subtext">
            Welcome back to your HR dashboard. Here's what's happening today.
          </div>
          <div className="banner-actions">
            <button className="banner-btn">
              <Calendar size={18} style={{ marginRight: 8 }} />
              Schedule Meeting
            </button>
            <a href="#" className="banner-link">
              <Bell size={18} style={{ marginRight: 8 }} />
              View Notifications
            </a>
          </div>
        </div>
        <div className="banner-right">
          <div className="banner-icon-wrapper">
            <span className="banner-icon-bg"></span>
            <MessageSquare size={52} strokeWidth={2} className="banner-message-icon" />
          </div>
        </div>
      </div>
      <div className="banner-back-circle circle-1"></div>
      <div className="banner-back-circle circle-2"></div>
    </div>
  );
};

export default WelcomeBanner;

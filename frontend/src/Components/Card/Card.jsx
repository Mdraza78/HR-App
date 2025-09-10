// src/Components/Card/Card.jsx
import React from "react";
import {
  Users,
  DollarSign,
  Calendar,
  TrendingUp,
} from "lucide-react";
import "./Card.css";

const iconMap = {
  "users": Users,
  "dollar-sign": DollarSign,
  "calendar": Calendar,
  "trending-up": TrendingUp,
};

const Card = ({ title, value, icon, change, positive }) => {
  const Icon = iconMap[icon] || null;

  return (
    <article className="card-container">
      <header className="card-header">
        <h3>{title}</h3>
        <div className="card-icon">
          {Icon && <Icon size={25} color="#3b82f6" />}
        </div>
      </header>
      <p className="card-value">{value}</p>
      <p className={`card-change ${positive ? "positive" : "negative"}`}>
        {change}
      </p>
    </article>
  );
};

export default Card;

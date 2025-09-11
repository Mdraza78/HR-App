// src/Components/MenuToggle/MenuToggle.jsx
import React from 'react';
import { Menu } from 'lucide-react';
import './MenuToggle.css';

const MenuToggle = ({ onToggle }) => {
  return (
    <button className="menu-toggle-btn" onClick={onToggle}>
      <Menu size={24} strokeWidth={2} />
    </button>
  );
};

export default MenuToggle;

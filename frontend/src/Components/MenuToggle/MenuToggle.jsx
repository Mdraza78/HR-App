// src/Components/MenuToggle/MenuToggle.jsx
import React from 'react';
import { Menu, X } from 'lucide-react';
import './MenuToggle.css';

const MenuToggle = ({ isMenuOpen, onToggle }) => {
  return (
    <button className="menu-toggle-btn" onClick={onToggle}>
      {isMenuOpen ? (
        <X size={24} strokeWidth={2} />
      ) : (
        <Menu size={24} strokeWidth={2} />
      )}
    </button>
  );
};

export default MenuToggle;

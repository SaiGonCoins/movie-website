import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="logo">
        <h2>🎬 MovieApp</h2>
      </div>
      <nav className="nav-menu">
        <Link to="/">Trang chủ</Link>
        <Link to="/about">Giới thiệu</Link>
      </nav>
    </header>
  );
}

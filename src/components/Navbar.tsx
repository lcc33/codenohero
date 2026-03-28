import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: 'HOME', to: '/' },
    { label: 'HTML', to: '/lessons/html' },
    { label: 'CSS', to: '/lessons/css' },
    { label: 'JAVASCRIPT', to: '/lessons/js' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: '#1A1208',
        borderBottom: '2px solid #1A1208',
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        className="font-display text-lg font-black tracking-tight"
        style={{ color: '#F0EBD8' }}
      >
        Code<span style={{ color: '#00FFCC' }}>no</span>Hero
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => {
          const active = location.pathname === link.to;
          return (
            <Link
              key={link.label}
              to={link.to}
              className="text-xs font-sans font-medium tracking-widest transition-colors duration-150"
              style={{
                color: active ? '#00FFCC' : '#F0EBD8',
                textDecoration: active ? 'underline' : 'none',
                textUnderlineOffset: '4px',
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Start Button */}
      <Link
        to="/lessons/html"
        className="hidden md:block text-xs font-sans font-bold tracking-widest px-4 py-2 rounded-full transition-all duration-200"
        style={{
          background: '#00FFCC',
          color: '#1A1208',
          border: '2px solid #1A1208',
        }}
        onMouseEnter={e => {
          (e.target as HTMLElement).style.background = '#F0EBD8';
        }}
        onMouseLeave={e => {
          (e.target as HTMLElement).style.background = '#00FFCC';
        }}
      >
        START →
      </Link>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-5 h-0.5 bg-cream transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: '#F0EBD8' }} />
        <span className={`block w-5 h-0.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} style={{ background: '#F0EBD8' }} />
        <span className={`block w-5 h-0.5 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: '#F0EBD8' }} />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 py-6 flex flex-col items-center gap-5"
          style={{ background: '#1A1208', borderBottom: '2px solid #1A1208' }}
        >
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-sans tracking-widest"
              style={{ color: '#F0EBD8' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

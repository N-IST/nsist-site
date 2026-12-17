import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import resumosLeicIcon from '../assets/resumos-leic.png';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/career', label: 'Career' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <NavLink
          to="/"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="navbar-brand-mark" aria-hidden="true">
            NS
          </span>
          <span className="navbar-brand-text">NSIST</span>
        </NavLink>

        <nav className="navbar-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive ? 'navbar-link active' : 'navbar-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <a
            href="https://resumos.leic.pt/"
            target="_blank"
            rel="noopener noreferrer"
            className="external-chip"
            title="Resumos LEIC"
            aria-label="Resumos LEIC (opens in new tab)"
          >
            <img
              src={resumosLeicIcon}
              alt=""
              className="external-chip-icon"
              aria-hidden="true"
            />
            <span className="external-chip-label">Resumos LEIC</span>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <span aria-hidden="true">✕</span>
            ) : (
              <span aria-hidden="true">☰</span>
            )}
          </button>
        </div>
      </div>

      <nav
        className={`mobile-drawer${menuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              isActive ? 'navbar-link active' : 'navbar-link'
            }
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        <a
          href="https://resumos.leic.pt/"
          target="_blank"
          rel="noopener noreferrer"
          className="external-chip"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={resumosLeicIcon}
            alt=""
            className="external-chip-icon"
            aria-hidden="true"
          />
          <span>Resumos LEIC</span>
        </a>
      </nav>
    </header>
  );
}

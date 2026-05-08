import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { FaCoffee, FaBars, FaTimes } from 'react-icons/fa'

const links = [
  { to: '/',        label: 'หน้าแรก' },
  { to: '/menu',    label: 'เมนู' },
  { to: '/about',   label: 'เกี่ยวกับเรา' },
  { to: '/contact', label: 'ติดต่อ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <NavLink to="/" style={styles.logo} onClick={() => setOpen(false)}>
          <FaCoffee style={{ marginRight: 8, color: '#d4a97a' }} />
          SharingCoffee
        </NavLink>

        {/* Hamburger — แสดงเฉพาะ mobile ด้วย CSS class */}
        <button
          className="nav-burger"
          onClick={() => setOpen(o => !o)}
          aria-label="toggle menu"
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

        {/* Links — ใช้ CSS class จัดการ responsive */}
        <ul className={`nav-links${open ? ' open' : ''}`}>
          {links.map(l => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backgroundColor: '#3b1f0e',
    boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
  },
  container: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
    position: 'relative',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#f5e6d3',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
  },
}

import { FaCoffee, FaFacebook, FaInstagram, FaLine } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.brand}>
          <FaCoffee style={{ color: '#d4a97a', marginRight: 8 }} />
          <span style={styles.brandName}>SharingCoffee</span>
          <p style={styles.tagline}>แบ่งปันทุกช่วงเวลาดีๆ ด้วยกาแฟสักแก้ว ☕</p>
        </div>

        <div style={styles.links}>
          <p style={styles.linkHeader}>เมนู</p>
          {[['/', 'หน้าแรก'], ['/menu', 'เมนู'], ['/about', 'เกี่ยวกับเรา'], ['/contact', 'ติดต่อ']].map(([to, label]) => (
            <Link key={to} to={to} style={styles.link}>{label}</Link>
          ))}
        </div>

        <div style={styles.social}>
          <p style={styles.linkHeader}>ติดตามเรา</p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: 8 }}>
            <a href="#" style={styles.icon}><FaFacebook size={22} /></a>
            <a href="#" style={styles.icon}><FaInstagram size={22} /></a>
            <a href="#" style={styles.icon}><FaLine size={22} /></a>
          </div>
          <p style={{ ...styles.link, marginTop: 16 }}>📍 123 ถ.กาแฟหอม กรุงเทพฯ</p>
          <p style={styles.link}>📞 02-XXX-XXXX</p>
        </div>
      </div>
      <div style={styles.bottom}>
        © {new Date().getFullYear()} SharingCoffee. All rights reserved.
      </div>
    </footer>
  )
}

const styles = {
  footer: { backgroundColor: '#2c1a0e', color: '#d4a97a', paddingTop: '3rem' },
  container: {
    maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem 2rem',
    display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between',
  },
  brand: { flex: '1 1 220px' },
  brandName: { fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: '#f5e6d3', fontWeight: 700 },
  tagline: { color: '#a0622a', marginTop: 8, fontSize: '0.9rem', lineHeight: 1.6 },
  links: { flex: '1 1 140px', display: 'flex', flexDirection: 'column', gap: 6 },
  social: { flex: '1 1 180px' },
  linkHeader: { color: '#f5e6d3', fontWeight: 700, marginBottom: 8, fontSize: '0.95rem' },
  link: { color: '#a0622a', textDecoration: 'none', fontSize: '0.88rem' },
  icon: { color: '#d4a97a', transition: 'color 0.2s' },
  bottom: {
    textAlign: 'center', padding: '1rem', borderTop: '1px solid #3b1f0e',
    color: '#7a5c42', fontSize: '0.82rem',
  },
}

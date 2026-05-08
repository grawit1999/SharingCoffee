import { Link } from 'react-router-dom'
import { FaCoffee, FaLeaf, FaHeart, FaStar } from 'react-icons/fa'

const features = [
  { icon: <FaCoffee size={32} />, title: 'เมล็ดคัดพิเศษ', desc: 'คัดสรรเมล็ดกาแฟจากแหล่งปลูกชั้นนำทั่วโลก หอมละมุน ทุกแก้ว' },
  { icon: <FaLeaf size={32} />,   title: 'ออร์แกนิก 100%', desc: 'วัตถุดิบสดใหม่ ปลอดสารพิษ ดีต่อสุขภาพคุณและสิ่งแวดล้อม' },
  { icon: <FaHeart size={32} />,  title: 'ทำด้วยใจ', desc: 'บาริสต้ามือชีพที่รักการชงกาแฟ พร้อมส่งมอบประสบการณ์ดีๆ' },
]

const highlights = [
  { name: 'Signature Latte',   price: '95', emoji: '☕', desc: 'กาแฟลาเต้สูตรพิเศษ หอมนม ละมุนลิ้น' },
  { name: 'Cold Brew Tonic',   price: '110', emoji: '🧊', desc: 'Cold brew ผสม tonic สดชื่น ฟินทุกซิป' },
  { name: 'Honey Cortado',     price: '85', emoji: '🍯', desc: 'เอสเพรสโซ่ตัดด้วยนมและน้ำผึ้งแท้' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay} />
        <div style={styles.heroContent}>
          <p style={styles.heroSub}>ยินดีต้อนรับสู่</p>
          <h1 style={styles.heroTitle}>SharingCoffee</h1>
          <p style={styles.heroDesc}>แบ่งปันทุกช่วงเวลาดีๆ ด้วยกาแฟสักแก้ว</p>
          <div className="hero-btn-group" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/menu" className="btn-coffee" style={{ textDecoration: 'none', display: 'inline-block' }}>
              ดูเมนูของเรา
            </Link>
            <Link to="/contact" style={styles.heroOutlineBtn}>
              หาเราได้ที่ไหน
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={styles.section}>
        <h2 className="section-title" style={{ textAlign: 'center' }}>ทำไมต้องเลือกเรา?</h2>
        <div className="section-divider" />
        <div style={styles.featureGrid}>
          {features.map(f => (
            <div key={f.title} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h5 style={styles.featureTitle}>{f.title}</h5>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlight Menu */}
      <section style={{ ...styles.section, backgroundColor: '#f5e6d3' }}>
        <h2 className="section-title" style={{ textAlign: 'center' }}>เมนูแนะนำ</h2>
        <div className="section-divider" />
        <div style={styles.menuGrid}>
          {highlights.map(item => (
            <div key={item.name} style={styles.menuCard}>
              <div style={styles.menuEmoji}>{item.emoji}</div>
              <div style={styles.menuBadge}>
                <FaStar size={11} style={{ marginRight: 4 }} /> แนะนำ
              </div>
              <h5 style={styles.menuName}>{item.name}</h5>
              <p style={styles.menuDesc}>{item.desc}</p>
              <p style={styles.menuPrice}>฿{item.price}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/menu" className="btn-coffee" style={{ textDecoration: 'none' }}>
            ดูเมนูทั้งหมด →
          </Link>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={styles.ctaBanner}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#f5e6d3', fontSize: '2rem', marginBottom: 12 }}>
          มาเยี่ยมเราวันนี้!
        </h2>
        <p style={{ color: '#d4a97a', marginBottom: 24 }}>เปิดทุกวัน 07:00 – 21:00 น.</p>
        <Link to="/contact" className="btn-coffee" style={{ textDecoration: 'none', backgroundColor: '#d4a97a', color: '#3b1f0e' }}>
          ดูที่ตั้งร้าน
        </Link>
      </section>
    </>
  )
}

const styles = {
  hero: {
    position: 'relative',
    minHeight: '92vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #3b1f0e 0%, #6f3d1f 50%, #a0622a 100%)',
    overflow: 'hidden',
  },
  heroOverlay: {
    position: 'absolute', inset: 0,
    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
  },
  heroContent: { position: 'relative', textAlign: 'center', padding: '2rem' },
  heroSub:   { color: '#d4a97a', letterSpacing: '0.2em', fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: 8 },
  heroTitle: { fontFamily: "'Playfair Display', serif", color: '#f5e6d3', fontSize: 'clamp(2.8rem, 8vw, 5rem)', fontWeight: 700, marginBottom: 16 },
  heroDesc:  { color: '#d4a97a', fontSize: '1.15rem', marginBottom: 32 },
  heroOutlineBtn: {
    textDecoration: 'none', display: 'inline-block',
    border: '2px solid #d4a97a', color: '#d4a97a',
    padding: '0.6rem 1.8rem', borderRadius: 30,
    fontWeight: 700, transition: 'all 0.25s',
  },
  section: { padding: '5rem 1.5rem', maxWidth: '100%' },
  featureGrid: {
    display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center',
    maxWidth: 900, margin: '0 auto',
  },
  featureCard: {
    flex: '1 1 220px', background: '#fff', borderRadius: 16,
    padding: '2rem 1.5rem', textAlign: 'center',
    boxShadow: '0 4px 20px rgba(111,61,31,0.1)',
    transition: 'transform 0.2s',
  },
  featureIcon: { color: '#a0622a', marginBottom: 16 },
  featureTitle: { fontFamily: "'Playfair Display', serif", color: '#3b1f0e', marginBottom: 8 },
  featureDesc: { color: '#7a5c42', fontSize: '0.92rem', lineHeight: 1.6 },
  menuGrid: {
    display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center',
    maxWidth: 1000, margin: '0 auto',
  },
  menuCard: {
    flex: '1 1 260px', background: '#fff', borderRadius: 16,
    padding: '2rem', position: 'relative', overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(111,61,31,0.12)',
  },
  menuEmoji: { fontSize: '3rem', marginBottom: 12 },
  menuBadge: {
    display: 'inline-flex', alignItems: 'center',
    background: '#6f3d1f', color: '#f5e6d3',
    fontSize: '0.72rem', fontWeight: 700,
    padding: '2px 10px', borderRadius: 20, marginBottom: 10,
  },
  menuName: { fontFamily: "'Playfair Display', serif", color: '#3b1f0e', marginBottom: 6 },
  menuDesc: { color: '#7a5c42', fontSize: '0.88rem', marginBottom: 12, lineHeight: 1.6 },
  menuPrice: { fontWeight: 700, color: '#6f3d1f', fontSize: '1.2rem' },
  ctaBanner: {
    padding: '5rem 1.5rem', textAlign: 'center',
    background: 'linear-gradient(135deg, #2c1a0e, #3b1f0e)',
  },
}

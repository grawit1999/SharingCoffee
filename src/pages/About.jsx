import { FaCoffee, FaAward, FaUsers, FaSeedling } from 'react-icons/fa'

const stats = [
  { icon: <FaCoffee size={28} />, value: '50+', label: 'เมนูกาแฟ' },
  { icon: <FaUsers size={28} />,  value: '200+', label: 'ลูกค้าต่อวัน' },
  { icon: <FaAward size={28} />,  value: '5+',   label: 'ปีแห่งประสบการณ์' },
  { icon: <FaSeedling size={28} />, value: '3',  label: 'สาขา' },
]

const team = [
  { name: 'คุณสมชาย',  role: 'Head Barista & ผู้ก่อตั้ง', emoji: '👨‍🍳', desc: 'ประสบการณ์กว่า 10 ปีกับกาแฟสเปเชียลตี้' },
  { name: 'คุณสมหญิง', role: 'Pastry Chef',                emoji: '👩‍🍳', desc: 'ผู้อยู่เบื้องหลังขนมและอาหารสุดอร่อยทุกชิ้น' },
  { name: 'คุณธนา',    role: 'Coffee Sourcing',            emoji: '🌍', desc: 'ดูแลการคัดสรรเมล็ดกาแฟจากทั่วโลก' },
]

export default function About() {
  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.heroSub}>เรื่องราวของเรา</p>
          <h1 style={styles.heroTitle}>SharingCoffee</h1>
          <p style={styles.heroDesc}>
            เริ่มต้นจากความฝันของคนรักกาแฟ สู่ร้านกาแฟที่แบ่งปันทุกช่วงเวลาดีๆ
          </p>
        </div>
      </div>

      {/* Story */}
      <section style={styles.section}>
        <div style={styles.storyGrid}>
          <div style={styles.storyText}>
            <h2 className="section-title">จุดเริ่มต้นของ SharingCoffee</h2>
            <div style={styles.divider} />
            <p style={styles.para}>
              SharingCoffee ก่อตั้งขึ้นในปี 2562 โดยกลุ่มเพื่อนที่รักกาแฟและเชื่อว่า
              "กาแฟสักแก้วเปลี่ยนวันของคนได้" ด้วยปรัชญานี้ เราจึงใส่ใจทุกขั้นตอน
              ตั้งแต่การคัดสรรเมล็ดกาแฟ ไปจนถึงการชงทุกแก้วด้วยความตั้งใจ
            </p>
            <p style={styles.para}>
              เราต้องการให้ SharingCoffee เป็นมากกว่าร้านกาแฟ — เป็นสถานที่ที่คุณ
              รู้สึกได้ถึงความอบอุ่น ความผ่อนคลาย และการแบ่งปันที่แท้จริง
              ไม่ว่าจะมาคนเดียว กับเพื่อน หรือนัดประชุมงาน
            </p>
            <p style={styles.para}>
              ทุกวันนี้เรามี 3 สาขาในกรุงเทพฯ และยังคงเติบโตด้วยหัวใจเดิม
              — แบ่งปันกาแฟดี ในบรรยากาศอบอุ่น ให้ทุกคน
            </p>
          </div>
          <div style={styles.storyVisual}>
            <div style={styles.coffeeArt}>☕</div>
            <div style={styles.coffeeArtCaption}>Brewed with love since 2562</div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ ...styles.section, backgroundColor: '#3b1f0e', padding: '4rem 1.5rem' }}>
        <div style={styles.statsGrid}>
          {stats.map(s => (
            <div key={s.label} style={styles.statCard}>
              <div style={{ color: '#d4a97a', marginBottom: 10 }}>{s.icon}</div>
              <div style={styles.statValue}>{s.value}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ ...styles.section, textAlign: 'center' }}>
        <h2 className="section-title">ทีมงานของเรา</h2>
        <div className="section-divider" />
        <div style={styles.teamGrid}>
          {team.map(m => (
            <div key={m.name} style={styles.teamCard}>
              <div style={styles.teamEmoji}>{m.emoji}</div>
              <h5 style={styles.teamName}>{m.name}</h5>
              <p style={styles.teamRole}>{m.role}</p>
              <p style={styles.teamDesc}>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section style={{ ...styles.section, backgroundColor: '#f5e6d3', textAlign: 'center' }}>
        <h2 className="section-title">ค่านิยมของเรา</h2>
        <div className="section-divider" />
        <div style={styles.valuesGrid}>
          {[
            ['🌱', 'ยั่งยืน', 'วัตถุดิบออร์แกนิก บรรจุภัณฑ์รักษ์โลก'],
            ['🤝', 'แบ่งปัน', 'ชุมชนของคนรักกาแฟ เติบโตด้วยกัน'],
            ['✨', 'คุณภาพ', 'ไม่ยอมลดมาตรฐาน ทุกแก้วทุกจาน'],
          ].map(([emoji, title, desc]) => (
            <div key={title} style={styles.valueCard}>
              <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{emoji}</div>
              <h5 style={{ fontFamily: "'Playfair Display', serif", color: '#3b1f0e', marginBottom: 8 }}>{title}</h5>
              <p style={{ color: '#7a5c42', fontSize: '0.9rem' }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#fdf6ee' },
  hero: {
    background: 'linear-gradient(135deg, #2c1a0e, #6f3d1f)',
    padding: '6rem 1.5rem', textAlign: 'center',
  },
  heroContent: {},
  heroSub: { color: '#d4a97a', letterSpacing: '0.15em', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: 8 },
  heroTitle: { fontFamily: "'Playfair Display', serif", color: '#f5e6d3', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 700, marginBottom: 16 },
  heroDesc: { color: '#d4a97a', fontSize: '1.1rem', maxWidth: 600, margin: '0 auto' },
  section: { padding: '5rem 1.5rem' },
  storyGrid: {
    maxWidth: 1000, margin: '0 auto', display: 'flex',
    flexWrap: 'wrap', gap: '3rem', alignItems: 'center',
  },
  storyText: { flex: '1 1 300px' },
  divider: { width: 60, height: 3, background: '#d4a97a', borderRadius: 2, margin: '0.8rem 0 1.5rem' },
  para: { color: '#5a3e2b', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.98rem' },
  storyVisual: { flex: '0 1 280px', textAlign: 'center' },
  coffeeArt: {
    fontSize: '8rem', display: 'block',
    background: 'linear-gradient(135deg, #f5e6d3, #d4a97a)',
    borderRadius: '50%', width: 200, height: 200, lineHeight: '200px',
    margin: '0 auto',
    boxShadow: '0 8px 32px rgba(111,61,31,0.2)',
  },
  coffeeArtCaption: { color: '#a0622a', fontSize: '0.85rem', fontStyle: 'italic', marginTop: 16 },
  statsGrid: {
    maxWidth: 900, margin: '0 auto',
    display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center',
  },
  statCard: { flex: '1 1 150px', textAlign: 'center', padding: '1.5rem 1rem' },
  statValue: { fontFamily: "'Playfair Display', serif", color: '#f5e6d3', fontSize: '2.5rem', fontWeight: 700 },
  statLabel: { color: '#d4a97a', fontSize: '0.88rem', marginTop: 4 },
  teamGrid: {
    maxWidth: 900, margin: '0 auto',
    display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center',
  },
  teamCard: {
    flex: '1 1 220px', background: '#fff', borderRadius: 16, padding: '2rem 1.5rem',
    boxShadow: '0 4px 20px rgba(111,61,31,0.10)',
  },
  teamEmoji: { fontSize: '3.5rem', marginBottom: 12 },
  teamName: { fontFamily: "'Playfair Display', serif", color: '#3b1f0e', marginBottom: 4 },
  teamRole: { color: '#a0622a', fontSize: '0.85rem', fontWeight: 600, marginBottom: 10 },
  teamDesc: { color: '#7a5c42', fontSize: '0.88rem', lineHeight: 1.6 },
  valuesGrid: {
    maxWidth: 900, margin: '0 auto',
    display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center',
  },
  valueCard: {
    flex: '1 1 200px', background: '#fff', borderRadius: 16, padding: '2rem',
    boxShadow: '0 2px 12px rgba(111,61,31,0.08)',
  },
}

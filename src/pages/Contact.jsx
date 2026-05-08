import { useState } from 'react'
import { FaMapMarkerAlt, FaPhone, FaClock, FaEnvelope, FaFacebook, FaInstagram, FaLine } from 'react-icons/fa'

const branches = [
  { name: 'สาขาสีลม',    address: '123 ถ.สีลม แขวงสีลม เขตบางรัก กรุงเทพฯ', phone: '02-111-2222', hours: 'จ–ศ 07:00–20:00 | ส–อา 08:00–21:00' },
  { name: 'สาขาอารีย์',  address: '45/6 ถ.พหลโยธิน ซอยอารีย์ กรุงเทพฯ', phone: '02-333-4444', hours: 'ทุกวัน 07:00–21:00' },
  { name: 'สาขาทองหล่อ', address: '89 ถ.สุขุมวิท 55 เขตวัฒนา กรุงเทพฯ', phone: '02-555-6666', hours: 'ทุกวัน 08:00–22:00' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>ติดต่อเรา</h1>
        <p style={styles.heroSub}>เราพร้อมต้อนรับคุณเสมอ ☕</p>
      </div>

      <div style={styles.container}>
        {/* Branches */}
        <section style={styles.section}>
          <h2 className="section-title" style={{ textAlign: 'center' }}>สาขาของเรา</h2>
          <div className="section-divider" />
          <div style={styles.branchGrid}>
            {branches.map(b => (
              <div key={b.name} style={styles.branchCard}>
                <h5 style={styles.branchName}>📍 {b.name}</h5>
                <div style={styles.branchRow}><FaMapMarkerAlt style={styles.branchIcon} /><span>{b.address}</span></div>
                <div style={styles.branchRow}><FaPhone style={styles.branchIcon} /><span>{b.phone}</span></div>
                <div style={styles.branchRow}><FaClock style={styles.branchIcon} /><span>{b.hours}</span></div>
              </div>
            ))}
          </div>
        </section>

        {/* Map Placeholder */}
        <div style={styles.mapPlaceholder}>
          <span style={{ fontSize: '3rem' }}>🗺️</span>
          <p style={{ color: '#a0622a', marginTop: 12, fontWeight: 600 }}>แผนที่ร้าน</p>
          <p style={{ color: '#7a5c42', fontSize: '0.88rem' }}>ฝัง Google Maps ที่นี่</p>
        </div>

        {/* Contact Info + Form */}
        <section style={styles.contactGrid}>
          {/* Info */}
          <div style={styles.infoBox}>
            <h3 style={styles.boxTitle}>ข้อมูลติดต่อ</h3>
            {[
              { icon: <FaEnvelope />,   text: 'hello@sharingcoffee.com' },
              { icon: <FaPhone />,      text: '02-111-2222' },
              { icon: <FaClock />,      text: 'ทุกวัน 07:00 – 22:00 น.' },
              { icon: <FaMapMarkerAlt />,text: 'กรุงเทพมหานคร ประเทศไทย' },
            ].map((item, i) => (
              <div key={i} style={styles.infoRow}>
                <span style={styles.infoIcon}>{item.icon}</span>
                <span style={styles.infoText}>{item.text}</span>
              </div>
            ))}

            <h5 style={{ ...styles.boxTitle, marginTop: 28, fontSize: '1rem' }}>ติดตามเรา</h5>
            <div style={{ display: 'flex', gap: '1rem', marginTop: 12 }}>
              {[FaFacebook, FaInstagram, FaLine].map((Icon, i) => (
                <a key={i} href="#" style={styles.socialBtn}><Icon size={20} /></a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={styles.formBox}>
            <h3 style={styles.boxTitle}>ส่งข้อความหาเรา</h3>
            {sent ? (
              <div style={styles.successBox}>
                <p style={{ fontSize: '2rem', marginBottom: 8 }}>✅</p>
                <p style={{ fontWeight: 700, color: '#3b1f0e' }}>ขอบคุณที่ติดต่อเรา!</p>
                <p style={{ color: '#7a5c42', fontSize: '0.9rem' }}>เราจะตอบกลับภายใน 1-2 วันทำการ</p>
                <button onClick={() => setSent(false)} style={{ ...styles.submitBtn, marginTop: 16 }}>
                  ส่งข้อความใหม่
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={styles.form}>
                {[
                  { name: 'name',    label: 'ชื่อของคุณ',   type: 'text',  placeholder: 'สมชาย ใจดี' },
                  { name: 'email',   label: 'อีเมล',         type: 'email', placeholder: 'you@example.com' },
                  { name: 'subject', label: 'เรื่อง',        type: 'text',  placeholder: 'สอบถามข้อมูล...' },
                ].map(f => (
                  <div key={f.name} style={styles.formGroup}>
                    <label style={styles.label}>{f.label}</label>
                    <input
                      type={f.type} name={f.name} required
                      placeholder={f.placeholder}
                      value={form[f.name]} onChange={handleChange}
                      style={styles.input}
                    />
                  </div>
                ))}
                <div style={styles.formGroup}>
                  <label style={styles.label}>ข้อความ</label>
                  <textarea
                    name="message" required rows={4}
                    placeholder="สวัสดีค่ะ ต้องการสอบถาม..."
                    value={form.message} onChange={handleChange}
                    style={{ ...styles.input, resize: 'vertical' }}
                  />
                </div>
                <button type="submit" className="btn-coffee" style={{ width: '100%' }}>
                  ส่งข้อความ ✉️
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#fdf6ee' },
  hero: {
    background: 'linear-gradient(135deg, #3b1f0e, #6f3d1f)',
    padding: '5rem 1.5rem', textAlign: 'center',
  },
  heroTitle: { fontFamily: "'Playfair Display', serif", color: '#f5e6d3', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 },
  heroSub: { color: '#d4a97a', fontSize: '1.1rem', marginTop: 12 },
  container: { maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem' },
  section: { padding: '4rem 0' },
  branchGrid: { display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' },
  branchCard: {
    flex: '1 1 280px', background: '#fff', borderRadius: 16, padding: '1.5rem',
    boxShadow: '0 4px 16px rgba(111,61,31,0.10)',
  },
  branchName: { fontFamily: "'Playfair Display', serif", color: '#3b1f0e', marginBottom: 12 },
  branchRow: { display: 'flex', gap: 10, marginBottom: 8, color: '#5a3e2b', fontSize: '0.9rem', alignItems: 'flex-start' },
  branchIcon: { color: '#a0622a', marginTop: 3, flexShrink: 0 },
  mapPlaceholder: {
    background: '#f5e6d3', borderRadius: 16, height: 220,
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    marginBottom: '3rem', border: '2px dashed #d4a97a',
  },
  contactGrid: {
    display: 'flex', flexWrap: 'wrap', gap: '2rem', paddingBottom: '5rem',
  },
  infoBox: {
    flex: '1 1 260px', background: '#3b1f0e', borderRadius: 16,
    padding: '2rem', color: '#f5e6d3',
  },
  formBox: {
    flex: '2 1 320px', background: '#fff', borderRadius: 16,
    padding: '2rem', boxShadow: '0 4px 20px rgba(111,61,31,0.10)',
  },
  boxTitle: { fontFamily: "'Playfair Display', serif", color: '#f5e6d3', fontSize: '1.3rem', marginBottom: 16 },
  infoRow: { display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 },
  infoIcon: { color: '#d4a97a', marginTop: 3, flexShrink: 0 },
  infoText: { color: '#d4a97a', fontSize: '0.92rem', lineHeight: 1.5 },
  socialBtn: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 40, height: 40, borderRadius: '50%',
    background: 'rgba(212,169,122,0.15)', color: '#d4a97a',
    transition: 'background 0.2s',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { color: '#3b1f0e', fontWeight: 600, fontSize: '0.9rem' },
  input: {
    padding: '0.6rem 0.9rem', borderRadius: 10,
    border: '2px solid #e8d5be', fontSize: '0.95rem',
    outline: 'none', fontFamily: 'inherit',
    transition: 'border-color 0.2s',
    color: '#3b1f0e',
  },
  submitBtn: {
    background: '#6f3d1f', color: '#fff', border: 'none',
    padding: '0.65rem 1.5rem', borderRadius: 30, fontWeight: 700, cursor: 'pointer',
  },
  successBox: { textAlign: 'center', padding: '2rem 0' },
}

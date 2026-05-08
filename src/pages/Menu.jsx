import { useState } from 'react'

const categories = ['ทั้งหมด', 'กาแฟร้อน', 'กาแฟเย็น', 'ชา & ไม่มีคาเฟอีน', 'อาหาร & ขนม']

const menuItems = [
  // กาแฟร้อน
  { name: 'Espresso',         cat: 'กาแฟร้อน',           price: 65,  emoji: '☕', desc: 'เอสเพรสโซ่เข้มข้น หอมกรุ่น' },
  { name: 'Americano',        cat: 'กาแฟร้อน',           price: 70,  emoji: '☕', desc: 'เอสเพรสโซ่ผสมน้ำร้อน กลมกล่อม' },
  { name: 'Latte',            cat: 'กาแฟร้อน',           price: 85,  emoji: '☕', desc: 'เอสเพรสโซ่กับนมร้อนนุ่มนวล' },
  { name: 'Cappuccino',       cat: 'กาแฟร้อน',           price: 85,  emoji: '☕', desc: 'โฟมนมหนาเต็มแก้ว คลาสสิก' },
  { name: 'Honey Cortado',    cat: 'กาแฟร้อน',           price: 90,  emoji: '🍯', desc: 'เอสเพรสโซ่ + นม + น้ำผึ้งแท้' },

  // กาแฟเย็น
  { name: 'Iced Latte',       cat: 'กาแฟเย็น',           price: 90,  emoji: '🧊', desc: 'ลาเต้เย็น ดื่มง่าย สดชื่น' },
  { name: 'Cold Brew',        cat: 'กาแฟเย็น',           price: 100, emoji: '🧊', desc: 'Cold brew 12 ชั่วโมง กลมเข้ม' },
  { name: 'Cold Brew Tonic',  cat: 'กาแฟเย็น',           price: 110, emoji: '🧊', desc: 'Cold brew + Tonic water ฟู่' },
  { name: 'Signature Latte',  cat: 'กาแฟเย็น',           price: 95,  emoji: '⭐', desc: 'สูตรพิเศษของ SharingCoffee' },
  { name: 'Caramel Frappe',   cat: 'กาแฟเย็น',           price: 105, emoji: '🍮', desc: 'เฟรปเป้คาราเมล ปั่นเนียน' },

  // ชา & ไม่มีคาเฟอีน
  { name: 'Matcha Latte',     cat: 'ชา & ไม่มีคาเฟอีน', price: 90,  emoji: '🍵', desc: 'มัทฉะแท้จากญี่ปุ่น + นมร้อน' },
  { name: 'Thai Milk Tea',    cat: 'ชา & ไม่มีคาเฟอีน', price: 80,  emoji: '🧡', desc: 'ชาไทยโบราณ หอม หวาน มัน' },
  { name: 'Chamomile Honey',  cat: 'ชา & ไม่มีคาเฟอีน', price: 75,  emoji: '🌼', desc: 'คาโมมายล์ + น้ำผึ้ง ผ่อนคลาย' },
  { name: 'Chocolate Milk',   cat: 'ชา & ไม่มีคาเฟอีน', price: 85,  emoji: '🍫', desc: 'โกโก้เข้มข้น นมอุ่นๆ สบายใจ' },

  // อาหาร & ขนม
  { name: 'Croissant',        cat: 'อาหาร & ขนม',        price: 65,  emoji: '🥐', desc: 'ครัวซ็องท์สด กรอบนอก นุ่มใน' },
  { name: 'Banana Cake',      cat: 'อาหาร & ขนม',        price: 55,  emoji: '🍌', desc: 'เค้กกล้วยหอม ช촉촉 หอม' },
  { name: 'Toast Set',        cat: 'อาหาร & ขนม',        price: 70,  emoji: '🍞', desc: 'ขนมปังปิ้ง + เนย + แยม' },
  { name: 'Cheesecake Slice', cat: 'อาหาร & ขนม',        price: 85,  emoji: '🍰', desc: 'ชีสเค้กนิ่ม เนื้อครีมมี่' },
]

export default function Menu() {
  const [activeTab, setActiveTab] = useState('ทั้งหมด')

  const filtered = activeTab === 'ทั้งหมด'
    ? menuItems
    : menuItems.filter(i => i.cat === activeTab)

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1 className="section-title" style={{ color: '#f5e6d3' }}>เมนูของเรา</h1>
        <p style={styles.headerSub}>คัดสรรวัตถุดิบดี เพื่อทุกช่วงเวลาของคุณ</p>
      </div>

      {/* Category Tabs */}
      <div style={styles.tabsWrap}>
        <div style={styles.tabs}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{ ...styles.tab, ...(activeTab === cat ? styles.tabActive : {}) }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={styles.grid}>
        {filtered.map(item => (
          <div key={item.name} style={styles.card}>
            <div style={styles.cardEmoji}>{item.emoji}</div>
            <div style={styles.cardBody}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h5 style={styles.cardName}>{item.name}</h5>
                <span style={styles.cardPrice}>฿{item.price}</span>
              </div>
              <p style={styles.cardDesc}>{item.desc}</p>
              <span style={styles.cardCat}>{item.cat}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', backgroundColor: '#fdf6ee' },
  header: {
    background: 'linear-gradient(135deg, #3b1f0e, #6f3d1f)',
    padding: '5rem 1.5rem 4rem',
    textAlign: 'center',
  },
  headerSub: { color: '#d4a97a', fontSize: '1.05rem', marginTop: 8 },
  tabsWrap: { background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', position: 'sticky', top: 64, zIndex: 10 },
  tabs: {
    maxWidth: 1000, margin: '0 auto', padding: '0.75rem 1rem',
    display: 'flex', gap: '0.5rem', overflowX: 'auto', flexWrap: 'nowrap',
  },
  tab: {
    whiteSpace: 'nowrap', padding: '0.45rem 1.2rem', borderRadius: 20,
    border: '2px solid #d4a97a', background: 'transparent',
    color: '#6f3d1f', fontWeight: 600, cursor: 'pointer',
    fontSize: '0.88rem', transition: 'all 0.2s',
  },
  tabActive: { background: '#6f3d1f', color: '#fff', borderColor: '#6f3d1f' },
  grid: {
    maxWidth: 1100, margin: '0 auto', padding: '2.5rem 1.5rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    background: '#fff', borderRadius: 16, overflow: 'hidden',
    boxShadow: '0 3px 16px rgba(111,61,31,0.10)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex', flexDirection: 'column',
  },
  cardEmoji: {
    fontSize: '3.5rem', textAlign: 'center',
    padding: '1.5rem 1rem 0.5rem',
    background: 'linear-gradient(to bottom, #f5e6d3, #fff)',
  },
  cardBody: { padding: '1rem 1.2rem 1.4rem', flex: 1 },
  cardName: { fontFamily: "'Playfair Display', serif", color: '#3b1f0e', fontSize: '1.05rem' },
  cardPrice: { fontWeight: 700, color: '#6f3d1f', fontSize: '1.1rem', whiteSpace: 'nowrap', marginLeft: 8 },
  cardDesc: { color: '#7a5c42', fontSize: '0.85rem', margin: '6px 0 10px', lineHeight: 1.5 },
  cardCat: {
    display: 'inline-block', background: '#f5e6d3', color: '#6f3d1f',
    fontSize: '0.75rem', padding: '2px 10px', borderRadius: 20, fontWeight: 600,
  },
}

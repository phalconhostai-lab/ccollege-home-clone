const topLinks = [
  'นักศึกษาปัจจุบัน',
  'บุคลากร',
  'ศิษย์เก่า',
  'ผู้ปกครอง',
  'สถานประกอบการ',
]

const navItems = [
  'หน้าหลัก',
  'เกี่ยวกับเรา',
  'หลักสูตร',
  'หน่วยงาน',
  'สาขาวิชา',
  'ข่าวและกิจกรรม',
  'จัดซื้อจัดจ้าง',
  'บริการ',
  'ติดต่อเรา',
  'ITA',
  'สมัครเรียน',
]

const cards = [
  {
    title: 'แผนกวิชาช่างยนต์ คว้ารางวัลระดับชาติ',
    date: '20 ก.พ. 2569',
    image:
      'https://www.ccollege.net/wp-content/uploads/2025/11/%E0%B8%99%E0%B8%B2%E0%B8%A2%E0%B8%A3%E0%B8%93%E0%B8%8A%E0%B8%B1%E0%B8%A2-%E0%B8%81%E0%B8%A5%E0%B8%B2%E0%B8%87%E0%B9%80%E0%B8%AD%E0%B8%81-1.png',
  },
  {
    title: 'กิจกรรมพัฒนาศักยภาพนักศึกษา ประจำภาคเรียน',
    date: '15 ก.พ. 2569',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'ประกาศรับสมัครนักศึกษาใหม่ รอบทั่วไป',
    date: '10 ก.พ. 2569',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4 py-2 text-sm text-slate-600">
          <span>📞 044-812-076</span>
          <span>✉️ admin@ccollege.ac.th</span>
          <span>📍 260 หมู่ที่ 4 ต.ในเมือง อ.เมือง จ.ชัยภูมิ 36000</span>
          <div className="ml-auto hidden gap-4 lg:flex">
            {topLinks.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-5">
          <div className="flex items-center gap-4">
            <img
              src="https://www.ccollege.net/wp-content/uploads/2025/11/Screenshot-2568-11-16-at-19.26.15-100x100.png"
              alt="logo"
              className="h-16 w-16 rounded-full border"
            />
            <div>
              <h1 className="text-3xl font-bold text-sky-900">วิทยาลัยเทคนิคชัยภูมิ</h1>
              <p className="text-sm text-slate-600">
                สำนักงานคณะกรรมการการอาชีวศึกษา กระทรวงศึกษาธิการ
              </p>
            </div>
          </div>
          <div className="hidden gap-3 text-2xl text-slate-500 md:flex">
            <span>📘</span>
            <span>▶️</span>
            <span>💬</span>
            <span>🎵</span>
          </div>
        </div>

        <nav className="bg-sky-700 text-white">
          <div className="mx-auto flex max-w-[1200px] flex-wrap gap-6 px-4 py-4 text-base font-medium">
            {navItems.map((item) => (
              <a key={item} href="#" className="hover:text-sky-200">
                {item}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 pb-12 pt-6">
        <section
          className="relative min-h-[520px] overflow-hidden rounded-2xl bg-cover bg-center shadow-lg"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(15,23,42,.35), rgba(2,132,199,.2)), url('https://www.ccollege.net/wp-content/uploads/2026/02/national-champions-2569-3.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-transparent" />
          <div className="relative flex min-h-[520px] items-end p-8 md:p-12">
            <div className="max-w-2xl text-white">
              <p className="mb-3 text-xl font-semibold text-amber-300">นักศึกษา</p>
              <h2 className="mb-4 text-4xl font-extrabold leading-tight md:text-5xl">
                แผนกวิชาตัวถังและสีรถยนต์
                <br />
                ชนะเลิศ ระดับชาติ
              </h2>
              <p className="text-lg text-slate-100">
                ทักษะเทคโนโลยีอุตสาหกรรมตัวถังและสีรถยนต์ ระดับ ปวช.
                การแข่งขันทักษะวิชาชีพและวิชาพื้นฐาน
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <h3 className="text-3xl font-bold text-slate-900">ข่าวสารและกิจกรรม</h3>
          <p className="mt-2 text-slate-600">
            รวมข่าวประชาสัมพันธ์ กิจกรรมนักเรียน นักศึกษา และประกาศสำคัญของวิทยาลัย
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {cards.map((card) => (
              <article
                key={card.title}
                className="overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img src={card.image} alt={card.title} className="h-48 w-full object-cover" />
                <div className="p-4">
                  <p className="text-sm text-slate-500">{card.date}</p>
                  <h4 className="mt-2 text-lg font-semibold text-slate-900">{card.title}</h4>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

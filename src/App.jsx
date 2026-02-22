const quickAudience = ['นักศึกษาปัจจุบัน', 'บุคลากร', 'ศิษย์เก่า', 'ผู้ปกครอง', 'สถานประกอบการ']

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

const heroSlides = [
  'https://www.ccollege.net/wp-content/uploads/2026/02/national-champions-2569-3.jpg',
  'https://www.ccollege.net/wp-content/uploads/2026/02/banner-2569-it-champion.jpg',
  'https://www.ccollege.net/wp-content/uploads/2026/02/banner-it-color-3.jpg',
]

const cards = [
  {
    title: 'แผนกวิชาเทคนิคพื้นฐาน เปิดรับสมัครนักศึกษาใหม่',
    date: '20 ก.พ. 2569',
    image: 'https://www.ccollege.net/wp-content/uploads/2025/11/นายรณชัย-กลางเอก-1.png',
  },
  {
    title: 'ประชาสัมพันธ์กิจกรรมการแข่งขันทักษะวิชาชีพ',
    date: '18 ก.พ. 2569',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'ประกาศจัดซื้อจัดจ้างและข่าวสารงานพัสดุ',
    date: '15 ก.พ. 2569',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  },
]

function TopBar() {
  return (
    <div className="border-b border-slate-200 bg-[#f8fafc] text-[13px] text-slate-600">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-4 gap-y-1 px-3 py-2 md:px-4">
        <span className="whitespace-nowrap">📞 044-812-076</span>
        <span className="whitespace-nowrap">✉️ admin@ccollege.ac.th</span>
        <span className="whitespace-nowrap">📍 260 หมู่ที่ 4 ต.ในเมือง อ.เมือง จ.ชัยภูมิ 36000</span>
        <div className="ml-auto hidden items-center gap-4 lg:flex">
          {quickAudience.map((item) => (
            <a key={item} href="#" className="hover:text-sky-700">
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

function HeaderBrand() {
  return (
    <div className="bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-3 py-4 md:px-4 md:py-5">
        <div className="flex min-w-0 items-center gap-3 md:gap-4">
          <img
            src="https://www.ccollege.net/wp-content/uploads/2025/11/Screenshot-2568-11-16-at-19.26.15-100x100.png"
            alt="ตราวิทยาลัยเทคนิคชัยภูมิ"
            className="h-12 w-12 rounded-full border border-slate-200 md:h-16 md:w-16"
          />
          <div className="min-w-0">
            <h1 className="truncate text-xl font-extrabold text-[#0f5f87] md:text-[44px] md:leading-none">
              วิทยาลัยเทคนิคชัยภูมิ
            </h1>
            <p className="hidden text-sm text-slate-600 md:block">
              สำนักงานคณะกรรมการการอาชีวศึกษา กระทรวงศึกษาธิการ
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 text-2xl text-slate-500 md:flex">
          {['📘', '▶️', '💬', '🎵'].map((icon, i) => (
            <button
              key={i}
              className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white hover:bg-slate-50"
              type="button"
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function MainNav() {
  return (
    <nav className="bg-[#0a77ab] text-white shadow-sm">
      <div className="mx-auto max-w-[1240px] px-3 md:px-4">
        <div className="-mx-1 flex overflow-x-auto whitespace-nowrap py-3 text-[15px] font-semibold md:mx-0 md:flex-wrap md:gap-2 md:overflow-visible md:py-0">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="inline-flex items-center rounded-md px-3 py-2 transition hover:bg-white/15"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto max-w-[1240px] px-3 pb-3 pt-0 md:px-4 md:pb-4">
        <div className="relative min-h-[320px] overflow-hidden md:min-h-[560px]">
          <img
            src={heroSlides[0]}
            alt="แบนเนอร์หน้าแรก"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/10 to-transparent" />

          <button className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/35 px-3 py-2 text-xl text-white backdrop-blur hover:bg-black/45 md:left-4" type="button">
            ‹
          </button>
          <button className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/35 px-3 py-2 text-xl text-white backdrop-blur hover:bg-black/45 md:right-4" type="button">
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 md:bottom-5">
            {heroSlides.map((_, i) => (
              <span
                key={i}
                className={`h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function NewsSection() {
  return (
    <section className="mx-auto max-w-[1240px] px-3 pb-10 pt-6 md:px-4 md:pb-14 md:pt-8">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">ข่าวสารและกิจกรรม</h2>
          <p className="mt-1 text-sm text-slate-600 md:text-base">
            รวมข่าวประกาศต่างๆ เช่น ข่าวประชาสัมพันธ์ทั่วไป กิจกรรมนักเรียน/นักศึกษา และจัดซื้อจัดจ้าง
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {cards.map((card) => (
          <article
            key={card.title}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <img src={card.image} alt={card.title} className="h-44 w-full object-cover md:h-52" />
            <div className="space-y-2 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-sky-700">{card.date}</p>
              <h3 className="line-clamp-2 text-base font-bold text-slate-900 md:text-lg">{card.title}</h3>
              <a href="#" className="inline-block text-sm font-semibold text-sky-700 hover:text-sky-800">
                อ่านเพิ่มเติม →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-200">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-3 py-8 md:grid-cols-4 md:px-4">
        <div>
          <h4 className="mb-3 text-base font-bold">เกี่ยวกับเรา</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>ประวัติวิทยาลัย</li>
            <li>คณะผู้บริหาร</li>
            <li>แผนยุทธศาสตร์</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-base font-bold">หลักสูตร</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>ระดับ ปวช.</li>
            <li>ระดับ ปวส.</li>
            <li>ทวิภาคี</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-base font-bold">ติดต่อ</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>โทร: 044-812-076</li>
            <li>อีเมล: admin@ccollege.ac.th</li>
            <li>ชัยภูมิ 36000</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-base font-bold">สมัครเรียน</h4>
          <p className="text-sm text-slate-300">เปิดรับสมัครนักศึกษาใหม่ทุกระดับชั้น</p>
          <button className="mt-4 rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500" type="button">
            สมัครออนไลน์
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 py-3 text-center text-xs text-slate-400">
        © 2026 Chaiyaphum Technical College
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f3f4f6]">
      <TopBar />
      <HeaderBrand />
      <MainNav />
      <Hero />
      <NewsSection />
      <Footer />
    </div>
  )
}

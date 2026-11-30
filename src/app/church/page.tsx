import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Church Profile 2026',
  description: 'Learn about Strong Tower of Zion Healing Center, its ministries, weekly programs, and work in Kira, Uganda.',
}

const weeklyProgram = [
  { day: 'Monday', items: [{ name: "Ministers' Altar", time: '4:00 PM – 6:00 PM' }] },
  { day: 'Tuesday', items: [{ name: 'Intercession', time: '11:00 AM – 5:00 PM' }] },
  {
    day: 'Wednesday',
    items: [
      { name: 'Counseling', time: '9:00 AM – 4:00 PM' },
      { name: 'Bible Study', time: '4:00 PM – 7:00 PM' },
    ],
  },
  { day: 'Thursday', items: [{ name: 'Worship Team', time: '4:00 PM – 6:00 PM' }] },
  { day: 'Friday', items: [{ name: 'Holy Spirit Encounter', time: '4:00 PM – 7:00 PM' }] },
  { day: 'Saturday', items: [{ name: 'Worship Team', time: '4:00 PM – 6:00 PM' }] },
  {
    day: 'Sunday',
    items: [
      { name: 'Morning Service', time: '8:30 AM – 10:00 AM' },
      { name: 'Second Service', time: '10:00 AM – 1:30 PM' },
    ],
  },
]

const departments = ['Youth', 'Women', 'Men', 'Children', 'Worship Team', 'Intercessors']

const futurePlans = [
  'Expand Uprising Leaders with more classrooms and a feeding program.',
  'Establish a Bible School to train pastors and evangelists.',
  'Establish a Christian University for godly leadership.',
]

const supportNeeds = [
  'Scholastic materials, feeding, and classrooms for Uprising Leaders.',
  'Church land and building expansion.',
  'The Bible School project.',
]

export default function ChurchPage() {
  return (
    <>
      <section className="relative min-h-[72vh] flex items-end overflow-hidden">
        <Image
          src="/pictures/himsan-prayer.jpg"
          alt="Strong Tower of Zion congregation worshipping"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/65 to-[#0a0f1e]/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32 w-full">
          <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">
            Founded 1 June 2018 · Kira Division, Wakiso District, Uganda
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 max-w-3xl leading-tight">
            Strong Tower of Zion<br />
            <em className="not-italic text-[#d4a843]">Healing Center</em>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mb-8 leading-relaxed">
            A strong tower of refuge and healing to all nations through the power of Jesus Christ.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#weekly-program"
              className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-7 py-3.5 rounded-xl transition-all"
            >
              See Our Weekly Program
            </Link>
            <Link
              href="#support"
              className="border border-white/20 hover:border-white text-white font-semibold px-7 py-3.5 rounded-xl transition-all"
            >
              Support Our Work
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="bg-white border border-[#14213D]/10 rounded-xl p-7">
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-3">Our Vision · Proverbs 18:10</p>
              <p className="text-[#14213D] leading-relaxed">
                To be a strong tower of refuge and healing to all nations through the power of Jesus Christ.
              </p>
            </article>
            <article className="bg-white border border-[#14213D]/10 rounded-xl p-7">
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-3">Our Mission</p>
              <p className="text-[#14213D] leading-relaxed">
                To win souls, heal the brokenhearted, and raise disciples through the Miraculous Power in the Name of Jesus Christ.
              </p>
            </article>
            <article className="bg-white border border-[#14213D]/10 rounded-xl p-7">
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-3">Our Belief</p>
              <p className="text-[#14213D] leading-relaxed">
                We believe in Jesus Christ—His Name brings Salvation, Miracles, Healing, Signs and Wonders. We believe in the Bible and the power of the Holy Spirit.
              </p>
            </article>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16">
            <div className="bg-[#070c18] border border-white/8 rounded-2xl p-8">
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Leadership</p>
              <h2 className="text-2xl font-bold text-white mb-5">Serving Kira and beyond.</h2>
              <ul className="space-y-3 text-gray-300">
                <li>Lead Pastors: Apostle Kabuye Swaibu and Pastor Hadijah Kabuye</li>
                <li>Church Elders and Deacons</li>
              </ul>
              <h3 className="text-white font-semibold mt-7 mb-3">Church departments</h3>
              <div className="flex flex-wrap gap-2">
                {departments.map(department => (
                  <span key={department} className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-sm text-gray-300">
                    {department}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-[#070c18] border border-white/8 rounded-2xl p-8">
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Ministries & achievements</p>
              <h2 className="text-2xl font-bold text-white mb-5">Faith in action.</h2>
              <div className="space-y-5 text-gray-300 leading-relaxed">
                <div>
                  <h3 className="text-white font-semibold mb-1">The Church</h3>
                  <p>A growing congregation in Kira with healing and deliverance services.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Uprising Leaders — already started</h3>
                  <p>
                    The school is running, providing education, love, and hope to orphans and needy children in Kira. It needs support to grow.
                  </p>
                </div>
                <p className="text-sm text-gray-400">
                  Our weekly ministry also includes Sunday Healing Service, Bible Study, Friday Overnight Prayers, and Evangelism.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="weekly-program" className="py-20 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-2">Join us through the week</p>
            <h2 className="text-4xl font-bold text-white">Weekly Program</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {weeklyProgram.map(({ day, items }) => (
              <article key={day} className="bg-[#111827] border border-white/8 rounded-2xl p-6">
                <h3 className="text-[#d4a843] font-bold text-lg mb-4">{day}</h3>
                <ul className="space-y-4">
                  {items.map(({ name, time }) => (
                    <li key={name}>
                      <p className="text-white font-semibold">{name}</p>
                      <p className="text-gray-400 text-sm mt-1">{time}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-2">Looking ahead</p>
              <h2 className="text-3xl font-bold text-[#14213D] mb-6">Our future plans</h2>
              <ol className="space-y-4">
                {futurePlans.map((plan, index) => (
                  <li key={plan} className="flex gap-4 bg-white border border-[#14213D]/10 rounded-xl p-5">
                    <span className="text-[#0096C7] font-bold">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-[#475569] leading-relaxed">{plan}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div id="support" className="scroll-mt-24">
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-2">Our appeal</p>
              <h2 className="text-3xl font-bold text-[#14213D] mb-3">Partner with us.</h2>
              <p className="text-[#64748B] leading-relaxed mb-5">
                We welcome partners who can support these needs:
              </p>
              <ul className="space-y-3 mb-8">
                {supportNeeds.map(need => (
                  <li key={need} className="flex gap-3 text-[#475569]">
                    <span className="text-[#0096C7]" aria-hidden="true">✦</span>
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
              <h3 className="text-[#14213D] font-semibold mb-4">Bank transfer details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <article className="bg-white border border-[#14213D]/10 rounded-xl p-5">
                  <h4 className="text-[#007DA4] font-semibold mb-3">Housing Finance Bank</h4>
                  <dl className="space-y-2 text-sm">
                    <div><dt className="text-[#64748B]">Account number</dt><dd className="text-[#14213D] font-mono">1500133687</dd></div>
                    <div><dt className="text-[#64748B]">Currency</dt><dd className="text-[#14213D]">SHS (Ugandan Shillings)</dd></div>
                    <div><dt className="text-[#64748B]">Form type</dt><dd className="text-[#14213D]">Balance of Account Inquiry Slip</dd></div>
                  </dl>
                </article>
                <article className="bg-white border border-[#14213D]/10 rounded-xl p-5">
                  <h4 className="text-[#007DA4] font-semibold mb-3">Centenary Bank</h4>
                  <dl className="space-y-2 text-sm">
                    <div><dt className="text-[#64748B]">Account name</dt><dd className="text-[#14213D]">Kabuye Swaibu</dd></div>
                    <div><dt className="text-[#64748B]">Account number</dt><dd className="text-[#14213D] font-mono">3203286114</dd></div>
                    <div><dt className="text-[#64748B]">Branch</dt><dd className="text-[#14213D]">Entebbe Road Standard Branch</dd></div>
                  </dl>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-2">Visit or get in touch</p>
            <h2 className="text-2xl font-bold text-white">Strong Tower of Zion Healing Center</h2>
            <p className="text-gray-400 mt-2">Kira Division, Wakiso District, Uganda</p>
            <p className="text-gray-400 text-sm mt-1">Lead Pastors: Apostle Kabuye Swaibu and Pastor Hadijah Kabuye</p>
          </div>
          <Link href="/#contact" className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-7 py-3.5 rounded-xl transition-all shrink-0">
            Contact the Church
          </Link>
        </div>
      </section>
    </>
  )
}

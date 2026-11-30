import Image from 'next/image'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Strong Tower of Zion Healing Center',
  description: 'Strong Tower of Zion Healing Center serves Kira, Uganda through healing ministry and Uprising Leaders.',
}

const galleryImages = [
  { src: '/pictures/WhatsApp Image 2026-07-01 at 12.54.16 AM (1).jpeg', alt: 'Worship together', caption: 'Worship together' },
  { src: '/pictures/WhatsApp Image 2026-07-01 at 1.25.27 AM.jpeg', alt: 'Sharing the Word', caption: 'Sharing the Word' },
  { src: '/pictures/WhatsApp Image 2026-07-01 at 7.04.59 AM.jpeg', alt: 'Ministry leadership', caption: 'Ministry leadership' },
  { src: '/pictures/WhatsApp Image 2026-07-01 at 12.51.41 AM.jpeg', alt: 'One ministry family', caption: 'One ministry family' },
  { src: '/pictures/WhatsApp Image 2026-07-01 at 7.05.25 AM.jpeg', alt: 'Evening worship', caption: 'Evening worship' },
  { src: '/pictures/WhatsApp Image 2026-07-17 at 10.02.00 PM.jpeg', alt: 'Students learning', caption: 'Students learning' },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F8F9FA]">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFB703]/10 rounded-full blur-3xl animate-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#0096C7]/10 rounded-full blur-3xl animate-glow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div className="animate-fade-up">
            <p className="text-[#0096C7] text-sm font-semibold tracking-widest uppercase mb-4">
              A refuge of faith, healing, and hope.
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-[#14213D] mb-6">
              A strong tower.<br />
              <span className="text-[#0096C7]">Healing through Jesus.</span>
            </h1>
            <p className="text-[#64748B] text-lg leading-relaxed mb-8 max-w-lg">
              Strong Tower of Zion Healing Center serves the Kira community through the power of Jesus Christ and support for Uprising Leaders.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/church#support"
                className="bg-[#FFB703] hover:bg-[#F5A900] text-[#14213D] font-bold px-7 py-3.5 rounded-xl transition-all duration-200 hover:scale-105"
              >
                Support the School
              </Link>
              <Link
                href="/church"
                className="border border-[#0096C7]/30 hover:border-[#0096C7] text-[#14213D] hover:text-[#007DA4] font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
              >
                About the Church →
              </Link>
            </div>
            {/* Quick info */}
            <div className="flex flex-wrap gap-6">
              <div className="bg-white rounded-xl px-5 py-3 border border-[#14213D]/10 shadow-sm">
                <p className="text-[#14213D] font-bold">Kira Division</p>
                <p className="text-[#64748B] text-sm">Wakiso District, Uganda</p>
              </div>
              <div className="bg-white rounded-xl px-5 py-3 border border-[#14213D]/10 shadow-sm">
                <p className="text-[#14213D] font-bold">Sunday · 8:30 AM – 1:30 PM</p>
                <p className="text-[#64748B] text-sm">Morning and second services</p>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="animate-fade-up-delay relative">
            <div className="relative rounded-xl overflow-hidden shadow-xl shadow-[#14213D]/15 ring-1 ring-[#14213D]/10">
              <Image
                src="/pictures/WhatsApp Image 2026-07-01 at 12.53.23 AM.jpeg"
                alt="Members and children of Strong Tower of Zion gathered together"
                width={700}
                height={520}
                className="w-full object-cover"
                priority
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <div className="flex gap-4 text-sm font-medium text-white">
                  <span>✦ Learn</span><span>•</span><span>Heal</span><span>•</span><span>Serve</span>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-[#FFB703] text-[#14213D] text-xs font-bold px-4 py-2 rounded-full shadow-lg">
              ✦ A place of faith & purpose
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#14213D] text-white text-xs font-semibold px-4 py-2 rounded-full border border-white/10 shadow-lg">
              ♥ Everyone is welcome
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT VALUES ── */}
      <section className="py-24 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Welcome home</p>
            <h2 className="text-4xl font-bold text-white mb-4">A place to learn, worship, and grow together.</h2>
            <p className="text-gray-400 leading-relaxed">
              Founded on 1 June 2018, Strong Tower of Zion Healing Center is based in Kira Division, Wakiso District, Uganda.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: '01', title: 'Excellent Learning', desc: 'Curious minds, caring teachers, and a strong foundation for every child.' },
              { n: '02', title: 'Living Faith', desc: 'A practical faith shaped by grace, truth, prayer, and everyday courage.', featured: true },
              { n: '03', title: 'Stronger Community', desc: 'Families supporting one another and serving the neighbourhood together.' },
            ].map(({ n, title, desc, featured }) => (
              <div
                key={n}
                className={`rounded-2xl p-8 border transition-all hover:-translate-y-1 ${
                  featured
                    ? 'bg-[#d4a843]/10 border-[#d4a843]/40'
                    : 'bg-white/3 border-white/8'
                }`}
              >
                <span className={`text-4xl font-black mb-4 block ${featured ? 'text-[#d4a843]' : 'text-white/20'}`}>{n}</span>
                <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHOOL PREVIEW ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/pictures/WhatsApp Image 2026-07-01 at 1.25.26 AM.jpeg"
                alt="A young child sharing from the Bible at church"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/60 to-transparent" />
              <div className="absolute bottom-4 left-4 bg-[#d4a843] text-[#0a0f1e] text-xs font-bold px-3 py-1.5 rounded-full">
                Uprising Leaders
              </div>
            </div>
            <div>
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-3">Uprising Leaders</p>
              <h2 className="text-4xl font-bold text-[#14213D] mb-4">A school already running in Kira.</h2>
              <p className="text-[#64748B] leading-relaxed mb-6">
                The school provides education, love, and hope to orphans and needy children. Support is needed for scholastic materials, feeding, and classrooms.
              </p>
              <ul className="space-y-2 mb-8">
                {['The school is already started and running', 'Uprising Leaders is growing in Kira', 'Growing with partner support'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#475569]">
                    <span className="w-5 h-5 rounded-full bg-[#0096C7]/10 text-[#007DA4] flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/church#support" className="bg-[#FFB703] hover:bg-[#F5A900] text-[#14213D] font-bold px-6 py-3 rounded-xl transition-all">
                  Support the School
                </Link>
                <Link href="/gallery" className="text-[#007DA4] hover:text-[#0096C7] font-semibold px-6 py-3 transition-colors">
                  See our gallery →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="bg-[#d4a843] text-[#0a0f1e] py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-ticker">
          {'LEARN WITH JOY ✦ GROW WITH PURPOSE ✦ CREATE WITH COURAGE ✦ SERVE WITH LOVE ✦ '.repeat(6)}
        </div>
      </div>

      {/* ── CHURCH PREVIEW ── */}
      <section className="py-24 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Strong Tower of Zion Healing Center</p>
              <h2 className="text-4xl font-bold text-white mb-4">Join us in worship, prayer, and service.</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Our weekly program includes worship, intercession, counseling, Bible study, and healing services in Kira.
              </p>
              <ul className="space-y-2 mb-8">
                {['Sunday services from 8:30 AM to 1:30 PM', 'Church departments for all ages', 'Healing, prayer, and Bible study'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-[#d4a843]/20 text-[#d4a843] flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/church" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all">
                  Church Profile & Schedule
                </Link>
                <Link href="/#contact" className="text-[#d4a843] font-semibold px-6 py-3 transition-colors hover:text-white">
                  Ask for prayer →
                </Link>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] order-1 lg:order-2">
              <Image
                src="/pictures/WhatsApp Image 2026-07-01 at 12.51.38 AM (2).jpeg"
                alt="Children and adults worshipping together"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/60 to-transparent" />
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20">
                Sunday · 8:30 AM – 1:30 PM
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-2">Ministry in motion</p>
              <h2 className="text-4xl font-bold text-[#14213D]">Our story in pictures</h2>
            </div>
            <Link href="/gallery" className="text-[#007DA4] hover:text-[#0096C7] font-semibold text-sm transition-colors shrink-0">
              View full gallery →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galleryImages.map(({ src, alt, caption }) => (
              <Link key={src} href="/gallery" className="relative group rounded-xl overflow-hidden aspect-square">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <span className="text-white text-xs font-medium">{caption}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Your next step</p>
              <h2 className="text-4xl font-bold text-white mb-4">We would love to welcome you.</h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Tell us what you are interested in and a member of our team will get in touch.
              </p>
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-3 text-gray-300">
                  <span className="w-9 h-9 rounded-full bg-[#d4a843]/10 border border-[#d4a843]/30 flex items-center justify-center text-[#d4a843]">⌖</span>
                  Kira Division, Wakiso District, Uganda
                </p>
                <p className="flex items-center gap-3 text-gray-300">
                  <span className="w-9 h-9 rounded-full bg-[#d4a843]/10 border border-[#d4a843]/30 flex items-center justify-center text-[#d4a843]">✦</span>
                  Apostle Kabuye Swaibu and Pastor Hadijah Kabuye
                </p>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}

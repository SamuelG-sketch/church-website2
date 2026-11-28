import Image from 'next/image'
import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Strong Tower of Zion Healing Ministries',
  description: 'A welcoming home where children learn with confidence, families find belonging, and faith becomes a life of service.',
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
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d4a843]/10 rounded-full blur-3xl animate-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-900/20 rounded-full blur-3xl animate-glow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div className="animate-fade-up">
            <p className="text-[#d4a843] text-sm font-semibold tracking-widest uppercase mb-4">
              One community. A lifetime of purpose.
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-6">
              Growing minds.<br />
              <span className="text-[#d4a843]">Strengthening faith.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              A welcoming home where children learn with confidence, families find belonging, and faith becomes a life of service.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/school"
                className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-7 py-3.5 rounded-xl transition-all duration-200 hover:scale-105"
              >
                Explore Our School
              </Link>
              <Link
                href="/church"
                className="border border-white/20 hover:border-[#d4a843] text-white hover:text-[#d4a843] font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
              >
                Plan a Sunday Visit →
              </Link>
            </div>
            {/* Quick info */}
            <div className="flex flex-wrap gap-6">
              <div className="bg-white/5 rounded-xl px-5 py-3 border border-white/10">
                <p className="text-white font-bold">8:00 AM – 3:30 PM</p>
                <p className="text-gray-400 text-sm">School Hours</p>
              </div>
              <div className="bg-white/5 rounded-xl px-5 py-3 border border-white/10">
                <p className="text-white font-bold">Sunday · 10:00 AM</p>
                <p className="text-gray-400 text-sm">Worship Service</p>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="animate-fade-up-delay relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10">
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
            <div className="absolute -top-4 -left-4 bg-[#d4a843] text-[#0a0f1e] text-xs font-bold px-4 py-2 rounded-full shadow-lg">
              ✦ A place of faith & purpose
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#111827] text-white text-xs font-semibold px-4 py-2 rounded-full border border-white/10 shadow-lg">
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
              Strong Tower of Zion brings education and ministry under one shared mission: to nurture wise, compassionate people who know their purpose.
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
                Strong Tower School
              </div>
            </div>
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Strong Tower School Ministry</p>
              <h2 className="text-4xl font-bold text-white mb-4">Education that prepares the whole child.</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                From early years through secondary school, students are known, challenged, and encouraged. Our approach combines strong academics with character, creativity, and faith.
              </p>
              <ul className="space-y-2 mb-8">
                {['Small classes and attentive teachers', 'Academic, arts, and sports programs', 'Safe, joyful, values-led learning'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-[#d4a843]/20 text-[#d4a843] flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/#contact" className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-6 py-3 rounded-xl transition-all">
                  Request Admission Info
                </Link>
                <Link href="/gallery" className="text-[#d4a843] hover:text-white font-semibold px-6 py-3 transition-colors">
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
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Zion Healing Ministries</p>
              <h2 className="text-4xl font-bold text-white mb-4">Come as you are. Grow from where you are.</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Sunday is only the beginning. Worship with us, find a small group, help your children discover faith, and join meaningful work in our community.
              </p>
              <ul className="space-y-2 mb-8">
                {['Warm, uplifting Sunday worship', 'Children, youth, and family ministries', 'Prayer, care, and community outreach'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-[#d4a843]/20 text-[#d4a843] flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/#contact" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all">
                  Plan Your Visit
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
                Every Sunday · 10:00 AM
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
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-2">Ministry in motion</p>
              <h2 className="text-4xl font-bold text-white">Our story in pictures</h2>
            </div>
            <Link href="/gallery" className="text-[#d4a843] hover:text-white font-semibold text-sm transition-colors shrink-0">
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
                <a href="tel:+000123456789" className="flex items-center gap-3 text-gray-300 hover:text-[#d4a843] transition-colors">
                  <span className="w-9 h-9 rounded-full bg-[#d4a843]/10 border border-[#d4a843]/30 flex items-center justify-center text-[#d4a843]">📞</span>
                  +000 123 456 789
                </a>
                <a href="mailto:hello@strongtowerofzion.org" className="flex items-center gap-3 text-gray-300 hover:text-[#d4a843] transition-colors">
                  <span className="w-9 h-9 rounded-full bg-[#d4a843]/10 border border-[#d4a843]/30 flex items-center justify-center text-[#d4a843]">✉️</span>
                  hello@strongtowerofzion.org
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}

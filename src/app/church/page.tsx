import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Church',
  description: 'Visit Strong Tower of Zion Healing Ministries for worship, prayer, fellowship, and a welcoming community.',
}

const ministries = [
  { icon: 'W', title: 'Worship & Word', desc: 'Gather to praise, learn, pray, and respond to God together.' },
  { icon: 'F', title: 'Families & Children', desc: 'A church community that encourages parents and nurtures young lives.' },
  { icon: 'P', title: 'Prayer & Healing', desc: 'Compassionate prayer and spiritual support for people in every season.' },
  { icon: 'C', title: 'Community Care', desc: 'Serving neighbours and families with practical love and generosity.' },
]

const expectations = [
  { n: '01', title: 'A genuine welcome', desc: 'Friendly people will help you feel at home and find your way when you arrive.' },
  { n: '02', title: 'Joyful worship', desc: 'We lift our voices together with gratitude, expectation, and freedom.' },
  { n: '03', title: 'A meaningful message', desc: 'Biblical teaching connects faith with the realities of everyday life.' },
  { n: '04', title: 'Prayer and care', desc: 'There is space to receive prayer and find encouragement without judgment.' },
]

export default function ChurchPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[80vh] flex items-end overflow-hidden">
        <Image
          src="/pictures/himsan-prayer.jpg"
          alt="Strong Tower congregation worshipping"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-[#0a0f1e]/60 to-[#0a0f1e]/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-32 w-full">
          <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">
            Strong Tower of Zion Healing Ministries
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 max-w-2xl leading-tight">
            Come as you are.<br />
            <em className="not-italic text-[#d4a843]">Encounter hope.</em>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mb-8 leading-relaxed">
            A welcoming church family where we worship Jesus, pray with faith, care for people, and grow together in God&apos;s purpose.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              href="/#contact"
              className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-7 py-3.5 rounded-xl transition-all hover:scale-105"
            >
              Plan Your Sunday Visit
            </Link>
            <Link
              href="/gallery"
              className="border border-white/20 hover:border-white text-white font-semibold px-7 py-3.5 rounded-xl transition-all"
            >
              See Our Community →
            </Link>
          </div>
          {/* Service card */}
          <div className="inline-flex flex-wrap gap-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-7 py-4">
            <div>
              <span className="text-gray-400 text-xs block mb-0.5">Sunday worship</span>
              <strong className="text-white text-lg">10:00 AM</strong>
            </div>
            <div className="border-l border-white/10 pl-6">
              <span className="text-gray-400 text-xs block mb-0.5">What to expect</span>
              <strong className="text-white text-sm">Warm welcome · Worship · Word · Prayer</strong>
            </div>
            <Link href="/#contact" className="flex items-center gap-1 text-[#d4a843] font-semibold text-sm pl-4 border-l border-white/10">
              Get directions →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WELCOME ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/pictures/WhatsApp Image 2026-07-01 at 12.54.16 AM (1).jpeg"
                alt="The Strong Tower congregation worshipping together"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <figcaption className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full border border-white/20">
                One family in faith
              </figcaption>
            </div>
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">You are welcome here</p>
              <h2 className="text-4xl font-bold text-white mb-5">A church where people are seen, loved, and strengthened.</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                Whether you are exploring faith, returning to church, or looking for a spiritual home, there is a place for you at Strong Tower of Zion.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Our gatherings make room for heartfelt worship, practical teaching, prayer, healing, fellowship, and service to the community.
              </p>
              <Link href="/#contact" className="text-[#d4a843] hover:text-white font-semibold transition-colors">
                Tell us you are coming →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT TO EXPECT ── */}
      <section className="py-24 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-2">Your first Sunday</p>
              <h2 className="text-4xl font-bold text-white">What you can expect.</h2>
            </div>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              No pressure and no need to have everything figured out — just a sincere welcome and a community ready to walk with you.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {expectations.map(({ n, title, desc }) => (
              <div key={n} className="bg-white/3 border border-white/8 rounded-2xl p-7 hover:border-[#d4a843]/30 transition-all">
                <span className="text-3xl font-black text-[#d4a843]/30 block mb-4">{n}</span>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MINISTRIES ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-2">Life together</p>
              <h2 className="text-4xl font-bold text-white">There is a place for every generation.</h2>
            </div>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              Faith grows stronger through relationships, service, and shared purpose throughout the week.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ministries.map(({ icon, title, desc }) => (
              <div key={title} className="bg-[#111827] border border-white/8 rounded-2xl p-7 hover:-translate-y-1 transition-all group">
                <div className="w-11 h-11 rounded-xl bg-[#d4a843]/10 border border-[#d4a843]/30 text-[#d4a843] font-bold flex items-center justify-center mb-5 group-hover:bg-[#d4a843] group-hover:text-[#0a0f1e] transition-all">
                  {icon}
                </div>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE BAND ── */}
      <section className="py-20 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-w-md mx-auto w-full">
              <Image
                src="/pictures/WhatsApp Image 2026-07-01 at 1.25.27 AM.jpeg"
                alt="A pastor sharing the Word at Strong Tower of Zion"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 448px"
              />
            </div>
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-4">A life of purpose</p>
              <blockquote className="text-2xl font-bold text-white leading-snug mb-6 italic">
                &ldquo;Faith becomes visible when we worship together, care for people, and serve with love.&rdquo;
              </blockquote>
              <Link href="/gallery" className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-6 py-3 rounded-xl inline-block transition-all">
                Explore our gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gradient-to-b from-[#0a0f1e] to-[#070c18] text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">This Sunday</p>
          <h2 className="text-4xl font-bold text-white mb-4">There is a seat waiting for you.</h2>
          <p className="text-gray-400 leading-relaxed mb-8">
            Come worship with us and discover a community where you can heal, grow, and belong.
          </p>
          <Link href="/#contact" className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-8 py-4 rounded-xl inline-block transition-all hover:scale-105">
            Plan Your Visit
          </Link>
        </div>
      </section>
    </>
  )
}

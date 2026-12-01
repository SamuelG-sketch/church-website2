import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Uprising Leaders',
  description: 'Learn about the running Uprising Leaders school in Kira.',
}

const values = [
  { n: '01', title: 'Confident Minds', desc: 'Clear teaching and active learning help children build strong foundations and believe in their ability.' },
  { n: '02', title: 'Kind Hearts', desc: 'Respect, empathy, and service are practiced every day — not simply spoken about.' },
  { n: '03', title: 'Purposeful Lives', desc: 'Faith and character help learners make wise choices and use their gifts for good.' },
]

const programs = [
  { tag: 'Learn', title: 'Strong Foundations', desc: 'Core learning experiences designed to develop understanding, communication, and problem-solving.' },
  { tag: 'Create', title: 'Expression & Imagination', desc: 'Opportunities to make, perform, explore ideas, and discover individual gifts.' },
  { tag: 'Belong', title: 'Community & Character', desc: 'A caring culture where cooperation, prayer, service, and friendship shape the school day.' },
]

const lifePhotos = [
  { src: '/pictures/WhatsApp Image 2026-07-17 at 10.02.00 PM.jpeg', alt: 'Confidence grows here', caption: 'Confidence grows here' },
  { src: '/pictures/WhatsApp Image 2026-07-17 at 10.02.01 PM (2).jpeg', alt: 'Learning by doing', caption: 'Learning by doing' },
  { src: '/pictures/WhatsApp Image 2026-07-17 at 10.02.01 PM (4).jpeg', alt: 'Curious every day', caption: 'Curious every day' },
  { src: '/pictures/WhatsApp Image 2026-07-17 at 10.02.02 PM (1).jpeg', alt: 'Joy in every lesson', caption: 'Joy in every lesson' },
  { src: '/pictures/WhatsApp Image 2026-07-17 at 10.02.01 PM.jpeg', alt: 'Friends who grow together', caption: 'Friends who grow together' },
  { src: '/pictures/WhatsApp Image 2026-07-17 at 10.02.02 PM.jpeg', alt: 'Growing together', caption: 'Growing together' },
]

export default function SchoolPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="pt-28 pb-16 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <Image
                src="/pictures/logo/school-logo.jpeg"
                alt="Land of Hope Junior School logo"
                width={128}
                height={128}
                className="rounded-xl mb-5"
              />
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-3">Uprising Leaders</p>
              <h1 className="text-5xl md:text-6xl font-bold text-[#14213D] mb-5 leading-tight">
                Education, love, and{' '}
                <em className="not-italic text-[#0096C7]">hope for every child.</em>
              </h1>
              <p className="text-[#64748B] text-lg leading-relaxed mb-8">
                Already running in Kira, Uprising Leaders provides education, love, and hope for every child. We are seeking support to help the school grow.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/church#support"
                  className="bg-[#FFB703] hover:bg-[#F5A900] text-[#14213D] font-bold px-7 py-3.5 rounded-xl transition-all hover:scale-105"
                >
                  Support the School
                </Link>
                <Link href="#school-life" className="border border-[#0096C7]/30 hover:border-[#0096C7] text-[#14213D] font-semibold px-7 py-3.5 rounded-xl transition-all">
                  Explore School Life ↓
                </Link>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/pictures/WhatsApp Image 2026-07-01 at 12.53.23 AM.jpeg"
                alt="Children and members of the Strong Tower community gathered together"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/55 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-sm font-medium">A place to learn and belong</div>
            </div>
          </div>

          {/* Facts strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { val: 'Already running', label: 'Serving children in Kira' },
              { val: 'Education', label: 'For orphans and needy children' },
              { val: 'Love + hope', label: 'A caring school community' },
              { val: 'Growing', label: 'Support is needed to expand' },
            ].map(({ val, label }) => (
              <div key={label} className="bg-white border border-[#14213D]/10 rounded-xl px-5 py-4 text-center">
                <p className="text-[#14213D] font-bold">{val}</p>
                <p className="text-[#64748B] text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-14">
            <div>
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-2">Our approach</p>
              <h2 className="text-4xl font-bold text-[#14213D]">Education that shapes the whole child.</h2>
            </div>
            <div className="space-y-4 text-[#64748B] leading-relaxed text-sm pt-2">
              <p>
                By the grace of God, Uprising Leaders has already started to provide education, love, and hope to children in Kira.
              </p>
              <p>
                Partners can help the running school grow by supporting scholastic materials, a feeding program, and additional classrooms.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ n, title, desc }) => (
              <div key={n} className="bg-white border border-[#14213D]/10 rounded-xl p-8 shadow-sm hover:border-[#0096C7]/40 hover:-translate-y-1 transition-all">
                <span className="text-4xl font-black text-[#0096C7]/30 block mb-5">{n}</span>
                <h3 className="text-[#14213D] font-bold text-xl mb-2">{title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHOOL PROPOSAL ── */}
      <section aria-labelledby="school-proposal" className="py-16 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-white border border-[#14213D]/10 rounded-2xl p-8 md:p-10 shadow-sm">
            <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-2">School project</p>
            <h2 id="school-proposal" className="text-3xl font-bold text-[#14213D] mb-3">
              Read the Land of Hope school proposal.
            </h2>
            <p className="text-[#64748B] leading-relaxed mb-6">
              Learn more about the school&apos;s purpose, programs, and plans for growth in the project proposal.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/scholol%20proposal.pdf"
                target="_blank"
                rel="noreferrer"
                className="bg-[#0096C7] hover:bg-[#007DA4] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                View proposal (PDF)
              </a>
              <a
                href="/scholol%20proposal.pdf"
                download="land-of-hope-christian-school-proposal.pdf"
                className="border border-[#14213D]/20 hover:border-[#0096C7] text-[#14213D] font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCHOOL LIFE ── */}
      <section id="school-life" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-2">A day at Strong Tower</p>
              <h2 className="text-4xl font-bold text-[#14213D]">School life is full of discovery.</h2>
            </div>
            <p className="text-[#64748B] max-w-sm text-sm leading-relaxed">
              From focused lessons to friendships, creativity, and celebration, every day gives children new ways to grow.
            </p>
          </div>

          {/* Green Day feature */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            <div className="lg:col-span-2 relative h-[520px] lg:h-[560px] rounded-xl overflow-hidden bg-[#F8F9FA]">
              <Image
                src="/pictures/WhatsApp Image 2026-07-17 at 10.02.02 PM.jpeg"
                alt="A Uprising Leaders student taking part in Green Day"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <figcaption className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full border border-white/20">
                Green Day at Strong Tower
              </figcaption>
            </div>
            <div className="lg:col-span-3 bg-[#F8F9FA] border border-[#14213D]/10 rounded-xl p-8 flex flex-col justify-center">
              <span className="text-3xl mb-4 block text-[#0096C7]">✦</span>
              <p className="text-xs text-[#0096C7] uppercase tracking-widest mb-2">Learning beyond the classroom</p>
              <h3 className="text-[#14213D] font-bold text-2xl mb-3">Growing a love for nature, healthy food, and one another.</h3>
              <p className="text-[#64748B] text-sm leading-relaxed mb-6">
                Our Green Day activity turned learning into a celebration — full of colour, curiosity, and confident young voices.
              </p>
              <Link href="/church#support" className="bg-[#FFB703] hover:bg-[#F5A900] text-[#14213D] font-bold px-6 py-3 rounded-xl inline-block w-fit transition-all">
                Support the School
              </Link>
            </div>
          </div>

          {/* Photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {lifePhotos.map(({ src, alt, caption }) => (
              <div key={src} className="relative rounded-xl overflow-hidden aspect-square group">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <span className="text-white text-xs font-medium">{caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-[#0096C7] text-xs font-semibold tracking-widest uppercase mb-2">What children experience</p>
            <h2 className="text-4xl font-bold text-[#14213D]">More than lessons.</h2>
          </div>
          <div className="space-y-4">
            {programs.map(({ tag, title, desc }) => (
              <div key={tag} className="flex flex-col sm:flex-row gap-6 items-start bg-white border border-[#14213D]/10 rounded-xl p-8 shadow-sm hover:border-[#0096C7]/40 transition-all group">
                <div className="bg-[#0096C7]/10 border border-[#0096C7]/30 text-[#007DA4] font-bold px-4 py-1.5 rounded-full text-sm shrink-0 group-hover:bg-[#0096C7] group-hover:text-white transition-all">
                  {tag}
                </div>
                <div>
                  <h3 className="text-[#14213D] font-bold text-xl mb-2">{title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-[#14213D] text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-[#FFB703] text-xs font-semibold tracking-widest uppercase mb-3">Take the next step</p>
          <h2 className="text-4xl font-bold text-white mb-4">Help Uprising Leaders learn and grow.</h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            Partner with us to provide scholastic materials, meals, and classrooms for the children we serve.
          </p>
          <Link href="/church#support" className="bg-[#FFB703] hover:bg-[#F5A900] text-[#14213D] font-bold px-8 py-4 rounded-xl inline-block transition-all hover:scale-105">
            Support Uprising Leaders
          </Link>
        </div>
      </section>
    </>
  )
}

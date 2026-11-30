import { Suspense } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import GalleryClient from './GalleryClient'
import type { Metadata } from 'next'
import type { MediaPost } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos and videos from Strong Tower of Zion Healing Center and Uprising Leaders.',
}

// Fallback static photos for when Supabase is not yet configured
const staticPhotos: MediaPost[] = [
  { id: 's1', title: 'Worship together', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 12.54.16 AM (1).jpeg', created_at: '' },
  { id: 's2', title: 'Sharing the Word', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 1.25.27 AM.jpeg', created_at: '' },
  { id: 's3', title: 'Ministry leadership', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 7.04.59 AM.jpeg', created_at: '' },
  { id: 's4', title: 'One ministry family', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 12.51.41 AM.jpeg', created_at: '' },
  { id: 's5', title: 'Evening worship', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 7.05.25 AM.jpeg', created_at: '' },
  { id: 's6', title: 'Students learning', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-17 at 10.02.00 PM.jpeg', created_at: '' },
  { id: 's7', title: 'Joyful community', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-17 at 10.02.01 PM.jpeg', created_at: '' },
  { id: 's8', title: 'Green Day', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-17 at 10.02.02 PM.jpeg', created_at: '' },
  { id: 's9', title: 'Confidence grows here', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-17 at 10.02.00 PM (1).jpeg', created_at: '' },
  { id: 's10', title: 'Fellowship', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 12.51.38 AM (2).jpeg', created_at: '' },
  { id: 's11', title: 'Community gathering', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 7.04.42 AM.jpeg', created_at: '' },
  { id: 's12', title: 'Sunday service', caption: null, type: 'image', storage_path: '', public_url: '/pictures/WhatsApp Image 2026-07-01 at 12.51.33 AM.jpeg', created_at: '' },
]

async function getMediaPosts(): Promise<MediaPost[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('media_posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error || !data || data.length === 0) return staticPhotos
    return data
  } catch {
    return staticPhotos
  }
}

async function GallerySection() {
  const posts = await getMediaPosts()
  return <GalleryClient posts={posts} />
}

export default function GalleryPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="pt-28 pb-16 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-3">Stories from our community</p>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Faith, learning, and life —<br />
                <em className="not-italic text-[#d4a843]">shared together.</em>
              </h1>
            </div>
            <div className="bg-[#d4a843]/10 border border-[#d4a843]/30 rounded-2xl p-6 text-center w-fit">
              <span className="text-5xl font-black text-[#d4a843]">ST</span>
              <p className="text-xs text-gray-400 mt-1">Our community<br />in motion</p>
            </div>
          </div>
          <p className="text-gray-400 text-lg mt-6 max-w-xl leading-relaxed">
            Explore moments of worship, joyful school days, fellowship, and service from across our ministry family.
          </p>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <Suspense fallback={<div className="py-20 text-center text-gray-400">Loading gallery...</div>}>
        <GallerySection />
      </Suspense>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#070c18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#d4a843]/10 to-transparent border border-[#d4a843]/20 rounded-3xl p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="text-[#d4a843] text-xs font-semibold tracking-widest uppercase mb-2">Come and belong</p>
              <h2 className="text-3xl font-bold text-white">Your story can begin here.</h2>
              <p className="text-gray-400 text-sm mt-2">Join us for Sunday worship or learn more about Uprising Leaders.</p>
            </div>
            <Link
              href="/#contact"
              className="bg-[#d4a843] hover:bg-[#b8912e] text-[#0a0f1e] font-bold px-8 py-4 rounded-xl inline-block transition-all hover:scale-105 shrink-0"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import type { MediaPost } from '@/lib/types'

type Filter = 'all' | 'image' | 'video'

export default function GalleryClient({ posts }: { posts: MediaPost[] }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [lightbox, setLightbox] = useState<MediaPost | null>(null)

  const filtered = filter === 'all' ? posts : posts.filter(p => p.type === filter)
  const photos = posts.filter(p => p.type === 'image').length
  const videos = posts.filter(p => p.type === 'video').length

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-xs text-[#0096C7] font-medium uppercase tracking-widest mb-1">Latest moments</p>
            <h2 className="text-3xl font-bold text-[#14213D]">Community posts</h2>
          </div>
          <div className="flex gap-2 bg-white border border-[#14213D]/10 rounded-xl p-1">
            {(['all', 'image', 'video'] as Filter[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                  filter === f
                    ? 'bg-[#d4a843] text-[#0a0f1e]'
                    : 'text-[#64748B] hover:text-[#14213D]'
                }`}
              >
                {f === 'all' ? `All (${posts.length})` : f === 'image' ? `Photos (${photos})` : `Videos (${videos})`}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-gray-500">No {filter === 'all' ? '' : filter} posts yet.</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map(post => (
              <div
                key={post.id}
                onClick={() => post.type === 'image' && setLightbox(post)}
                className={`group relative rounded-xl overflow-hidden bg-[#111827] border border-white/8 ${
                  post.type === 'image' ? 'cursor-pointer' : ''
                }`}
              >
                {post.type === 'image' ? (
                  <>
                    <div className="aspect-square relative">
                      <Image
                        src={post.public_url}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                        <p className="text-white text-xs font-medium line-clamp-2">{post.title}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="aspect-square relative">
                    <video
                      src={post.public_url}
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                    />
                    <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">
                      Video
                    </div>
                  </div>
                )}
                {(post.caption || post.title) && (
                  <div className="p-3">
                    <p className="text-white text-xs font-semibold truncate">{post.title}</p>
                    {post.caption && <p className="text-gray-500 text-xs truncate">{post.caption}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition"
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <div
            className="relative max-w-4xl max-h-[85vh] w-full"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative">
              <Image
                src={lightbox.public_url}
                alt={lightbox.title}
                width={1200}
                height={900}
                className="rounded-xl object-contain max-h-[80vh] w-full"
              />
            </div>
            {(lightbox.title || lightbox.caption) && (
              <div className="mt-3 text-center">
                <p className="text-white font-semibold">{lightbox.title}</p>
                {lightbox.caption && <p className="text-gray-400 text-sm">{lightbox.caption}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { deleteMedia, deleteEnquiry } from '@/app/actions'
import type { MediaPost, EnquiryRecord } from '@/lib/types'
import { Upload, Trash2, LogOut, Image as ImageIcon, Video, BarChart3, Mail, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminPage() {
  const [posts, setPosts] = useState<MediaPost[]>([])
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'media' | 'enquiries'>('media')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [preview, setPreview] = useState<{ url: string; name: string; type: string } | null>(null)
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all')
  const fileRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const fetchPosts = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const [mediaRes, enquiriesRes] = await Promise.all([
      supabase.from('media_posts').select('*').order('created_at', { ascending: false }),
      supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
    ])
    setPosts(mediaRes.data ?? [])
    setEnquiries(enquiriesRes.data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchPosts() }, [fetchPosts])

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = '/admin/login'
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setPreview({ url: URL.createObjectURL(file), name: file.name, type: file.type })
  }

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const file = fileRef.current?.files?.[0]
    if (!file) return

    setUploading(true)
    setProgress(10)

    const fd = new FormData(e.currentTarget)
    const title = fd.get('title') as string
    const caption = fd.get('description') as string
    const type = file.type.startsWith('video/') ? 'video' : 'image'
    const ext = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

    setProgress(30)

    const supabase = createClient()
    const { error: uploadError } = await supabase.storage
      .from('ministry-media')
      .upload(fileName, file, { contentType: file.type })

    if (uploadError) {
      toast.error(uploadError.message)
      setUploading(false)
      setProgress(0)
      return
    }

    setProgress(70)

    const { data: { publicUrl } } = supabase.storage.from('ministry-media').getPublicUrl(fileName)

    const { error: dbError } = await supabase.from('media_posts').insert({
      title, caption: caption || null, type, storage_path: fileName, public_url: publicUrl,
    })

    setProgress(100)

    if (dbError) {
      toast.error(dbError.message)
    } else {
      toast.success('Published successfully!')
      formRef.current?.reset()
      setPreview(null)
      fetchPosts()
    }

    setUploading(false)
    setTimeout(() => setProgress(0), 1000)
  }

  async function handleDelete(post: MediaPost) {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return
    const result = await deleteMedia(post.id, post.storage_path)
    if (result.success) {
      toast.success('Deleted.')
      setPosts(p => p.filter(x => x.id !== post.id))
    } else {
      toast.error(result.message ?? 'Failed to delete.')
    }
  }

  async function handleDeleteEnquiry(item: EnquiryRecord) {
    if (!confirm(`Delete enquiry from "${item.first_name} ${item.last_name}"? This cannot be undone.`)) return
    const result = await deleteEnquiry(item.id)
    if (result.success) {
      toast.success('Enquiry deleted.')
      setEnquiries(prev => prev.filter(x => x.id !== item.id))
    } else {
      toast.error(result.message ?? 'Failed to delete enquiry.')
    }
  }

  const filtered = filter === 'all' ? posts : posts.filter(p => p.type === filter)
  const imgCount = posts.filter(p => p.type === 'image').length
  const vidCount = posts.filter(p => p.type === 'video').length

  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Admin header */}
      <header className="bg-[#070c18] border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#d4a843] flex items-center justify-center font-bold text-[#0a0f1e] text-xs">ST</div>
          <div>
            <p className="text-white font-bold text-sm leading-none">Strong Tower of Zion</p>
            <p className="text-[#d4a843] text-xs">Media Studio</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" className="text-xs text-gray-400 hover:text-white transition border border-white/10 rounded-lg px-3 py-1.5">View website</a>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total items', value: posts.length, icon: <BarChart3 size={18} /> },
            { label: 'Photos', value: imgCount, icon: <ImageIcon size={18} /> },
            { label: 'Videos', value: vidCount, icon: <Video size={18} /> },
            { label: 'Enquiries', value: enquiries.length, icon: <Mail size={18} /> },
          ].map(({ label, value, icon }) => (
            <div key={label} className="bg-[#111827] border border-white/8 rounded-2xl px-6 py-5 flex items-center gap-4">
              <div className="text-[#d4a843]">{icon}</div>
              <div>
                <p className="text-3xl font-black text-white">{value}</p>
                <p className="text-gray-400 text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Section tabs */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('media')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                activeTab === 'media' ? 'bg-[#d4a843] text-[#0a0f1e]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Media Studio
            </button>
            <button
              onClick={() => setActiveTab('enquiries')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-2 ${
                activeTab === 'enquiries' ? 'bg-[#d4a843] text-[#0a0f1e]' : 'text-gray-400 hover:text-white'
              }`}
            >
              Visitor Enquiries
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                activeTab === 'enquiries' ? 'bg-[#0a0f1e]/20 text-[#0a0f1e]' : 'bg-white/10 text-gray-300'
              }`}>
                {enquiries.length}
              </span>
            </button>
          </div>
          <button
            onClick={fetchPosts}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition border border-white/10 rounded-lg px-3 py-2 disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {activeTab === 'enquiries' ? (
          <div className="bg-[#111827] border border-white/8 rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-8 bg-[#d4a843]/10 border border-[#d4a843]/30 text-[#d4a843] rounded-xl flex items-center justify-center font-bold text-sm">
                <Mail size={16} />
              </span>
              <div>
                <h2 className="text-white font-bold">Visitor enquiries</h2>
                <p className="text-gray-400 text-xs">Messages submitted through the contact form.</p>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-16 text-gray-500 text-sm">Loading enquiries…</div>
            ) : enquiries.length === 0 ? (
              <div className="text-center py-16 text-gray-500 text-sm">No visitor enquiries yet.</div>
            ) : (
              <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                {enquiries.map(item => (
                  <div
                    key={item.id}
                    className="bg-white/[0.03] border border-white/8 rounded-xl p-5 flex flex-col gap-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-white font-semibold text-sm">
                          {item.first_name} {item.last_name}
                        </p>
                        <a
                          href={`mailto:${item.email}`}
                          className="text-[#d4a843] hover:underline text-xs"
                        >
                          {item.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-[#d4a843]/15 border border-[#d4a843]/30 text-[#d4a843] text-xs font-medium px-2.5 py-1 rounded-full">
                          {item.interest}
                        </span>
                        <span className="text-gray-500 text-xs">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                        <button
                          onClick={() => handleDeleteEnquiry(item)}
                          className="text-gray-400 hover:text-red-400 hover:bg-red-500/10 p-1.5 rounded-lg transition"
                          title="Delete enquiry"
                          aria-label={`Delete enquiry from ${item.first_name} ${item.last_name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                    {item.message && (
                      <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap border-t border-white/5 pt-3">
                        {item.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Upload panel */}
          <div className="lg:col-span-2 bg-[#111827] border border-white/8 rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-8 bg-[#d4a843]/10 border border-[#d4a843]/30 text-[#d4a843] rounded-xl flex items-center justify-center font-bold text-sm">01</span>
              <div>
                <h2 className="text-white font-bold">Upload media</h2>
                <p className="text-gray-400 text-xs">Add one photo or video at a time.</p>
              </div>
            </div>

            <form ref={formRef} onSubmit={handleUpload} className="space-y-5">
              {/* Drop zone */}
              <label className="block cursor-pointer">
                <input
                  ref={fileRef}
                  name="media"
                  type="file"
                  accept="image/*,video/*"
                  required
                  className="sr-only"
                  onChange={handleFileChange}
                />
                {preview ? (
                  <div className="relative rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                    {preview.type.startsWith('video') ? (
                      <video src={preview.url} className="max-h-full" controls />
                    ) : (
                      <Image src={preview.url} alt="preview" fill className="object-contain" />
                    )}
                    <button
                      type="button"
                      onClick={e => { e.preventDefault(); setPreview(null); if (fileRef.current) fileRef.current.value = '' }}
                      className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1 hover:bg-red-500 transition"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-white/15 hover:border-[#d4a843]/50 rounded-xl p-10 text-center transition-all">
                    <Upload className="mx-auto text-[#d4a843] mb-3" size={28} />
                    <p className="text-white font-semibold text-sm">Drop a photo or video here</p>
                    <p className="text-gray-500 text-xs mt-1">or click to browse your device</p>
                    <p className="text-gray-600 text-xs mt-2">Photos up to 15 MB · Videos up to 100 MB</p>
                  </div>
                )}
              </label>

              <label className="block">
                <span className="text-xs text-gray-400 mb-1.5 block font-medium">Title</span>
                <input
                  name="title"
                  maxLength={120}
                  required
                  placeholder="Sunday worship service"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#d4a843] transition"
                />
              </label>

              <label className="block">
                <span className="text-xs text-gray-400 mb-1.5 block font-medium">Caption <span className="text-gray-600">(optional)</span></span>
                <textarea
                  name="description"
                  maxLength={120}
                  rows={2}
                  placeholder="Add a short description for visitors"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#d4a843] transition resize-none"
                />
              </label>

              {progress > 0 && (
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#d4a843] rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-[#d4a843] hover:bg-[#b8912e] disabled:opacity-60 text-[#0a0f1e] font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Upload size={16} />
                {uploading ? 'Uploading…' : 'Publish to Gallery'}
              </button>
            </form>
          </div>

          {/* Media library */}
          <div className="lg:col-span-3 bg-[#111827] border border-white/8 rounded-2xl p-7">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 bg-[#d4a843]/10 border border-[#d4a843]/30 text-[#d4a843] rounded-xl flex items-center justify-center font-bold text-sm">02</span>
                <div>
                  <h2 className="text-white font-bold">Media library</h2>
                  <p className="text-gray-400 text-xs">Everything currently published.</p>
                </div>
              </div>
              <div className="flex gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
                {(['all', 'image', 'video'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                      filter === f ? 'bg-[#d4a843] text-[#0a0f1e]' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="text-center py-16 text-gray-500 text-sm">Loading library…</div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16 text-gray-500 text-sm">No media yet. Upload your first photo or video.</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[520px] overflow-y-auto pr-1">
                {filtered.map(post => (
                  <div key={post.id} className="group relative rounded-xl overflow-hidden bg-black/30 border border-white/5">
                    <div className="aspect-square relative">
                      {post.type === 'image' ? (
                        <Image src={post.public_url} alt={post.title} fill className="object-cover" sizes="150px" />
                      ) : (
                        <video src={post.public_url} className="w-full h-full object-cover" preload="metadata" />
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button
                          onClick={() => handleDelete(post)}
                          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="absolute top-1.5 left-1.5 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full capitalize">
                        {post.type}
                      </div>
                    </div>
                    <div className="p-2">
                      <p className="text-white text-xs font-medium truncate">{post.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  )
}

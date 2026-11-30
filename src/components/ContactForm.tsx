'use client'

import { useRef, useState } from 'react'
import { submitEnquiry } from '@/app/actions'
import toast from 'react-hot-toast'

const interests = [
  'Support the Vulnerable Children’s School',
  'Visiting the church',
  'Prayer and pastoral care',
  'Serving or volunteering',
]

export default function ContactForm() {
  const ref = useRef<HTMLFormElement>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPending(true)
    const fd = new FormData(e.currentTarget)
    const result = await submitEnquiry(fd)
    setPending(false)
    if (result.success) {
      toast.success(result.message)
      ref.current?.reset()
    } else {
      toast.error(result.message)
    }
  }

  return (
    <form
      ref={ref}
      onSubmit={handleSubmit}
      className="bg-[#111827] rounded-2xl p-8 border border-white/8 space-y-5"
    >
      <div className="grid grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs text-gray-400 font-medium mb-1.5 block">First name</span>
          <input
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#d4a843] transition"
          />
        </label>
        <label className="block">
          <span className="text-xs text-gray-400 font-medium mb-1.5 block">Last name</span>
          <input
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#d4a843] transition"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs text-gray-400 font-medium mb-1.5 block">Email address</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#d4a843] transition"
        />
      </label>

      <label className="block">
        <span className="text-xs text-gray-400 font-medium mb-1.5 block">I&apos;m interested in</span>
        <select
          name="interest"
          required
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#d4a843] transition appearance-none"
        >
          <option value="" className="bg-[#111827]">Choose one</option>
          {interests.map(i => (
            <option key={i} value={i} className="bg-[#111827]">{i}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="text-xs text-gray-400 font-medium mb-1.5 block">Message <span className="text-gray-600">(optional)</span></span>
        <textarea
          name="message"
          rows={4}
          placeholder="How can we help?"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#d4a843] transition resize-none"
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-[#d4a843] hover:bg-[#b8912e] disabled:opacity-60 text-[#0a0f1e] font-bold py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02] disabled:scale-100"
      >
        {pending ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  )
}

import { Suspense } from 'react'
import { connection } from 'next/server'
import Link from 'next/link'

async function CopyrightYear() {
  await connection()
  return <>{new Date().getFullYear()}</>
}

export default function Footer() {
  return (
    <footer className="bg-[#14213D] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#FFB703] flex items-center justify-center font-bold text-[#14213D] text-sm">ST</div>
              <div>
                <p className="text-white font-bold text-sm leading-none">Strong Tower of Zion</p>
                <p className="text-[#FFB703] text-xs">Healing Center</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Growing minds. Strengthening faith. Serving together.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/school', label: 'Our School' },
                { href: '/church', label: 'Our Church' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/#contact', label: 'Contact Us' },
                { href: '/admin', label: 'Admin' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-gray-300 hover:text-[#FFB703] text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Kira Division, Wakiso District, Uganda</li>
              <li className="pt-2">
                <span className="text-xs text-gray-500">Lead Pastors</span>
                <p className="text-white font-medium">Apostle Kabuye Swaibu and Pastor Hadijah Kabuye</p>
              </li>
              <li>
                <span className="text-xs text-gray-500">Sunday Services</span>
                <p className="text-white font-medium">8:30 AM – 1:30 PM</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>
            © <Suspense fallback="2026"><CopyrightYear /></Suspense> Strong Tower of Zion Healing Center. All rights reserved.
          </span>
          <span>Made with purpose.</span>
        </div>
      </div>
    </footer>
  )
}

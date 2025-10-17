import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-neutral-800 bg-neutral-950 text-neutral-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-4">ShopHub</h3>
            <p className="text-sm text-neutral-400">Modern shopping with fast delivery and secure checkout.</p>
          </div>
          <div>
            <h4 className="text-neutral-100 font-medium mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link className="hover:text-white" href="/About">About</Link></li>
              <li><Link className="hover:text-white" href="/Contact">Contact</Link></li>
              <li><Link className="hover:text-white" href="/">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-neutral-100 font-medium mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link className="hover:text-white" href="/">Help Center</Link></li>
              <li><Link className="hover:text-white" href="/">Shipping</Link></li>
              <li><Link className="hover:text-white" href="/">Returns</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-neutral-100 font-medium mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link className="hover:text-white" href="/">Privacy</Link></li>
              <li><Link className="hover:text-white" href="/">Terms</Link></li>
              <li><Link className="hover:text-white" href="/">Cookies</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} ShopHub. All rights reserved.</p>
          <p>Built with Next.js · No gradients · Dark theme</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
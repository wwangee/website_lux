'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen">
        <header className="border-b">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
            <nav className="hidden md:flex gap-8">
              <Link href="/products" className="text-slate-600 hover:text-slate-900">Products</Link>
              <Link href="/custom-development" className="text-slate-600 hover:text-slate-900">Custom Development</Link>
              <Link href="/applications" className="text-slate-600 hover:text-slate-900">Applications</Link>
              <Link href="/about" className="text-slate-600 hover:text-slate-900">About</Link>
              <Link href="/contact" className="text-slate-900 font-medium">Contact</Link>
            </nav>
          </div>
        </header>
        <section className="py-20 px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">✓</span>
            </div>
            <h1 className="text-2xl font-bold mb-4">Thank You</h1>
            <p className="text-slate-600 mb-8">
              We have received your inquiry and will respond within 2 business days.
            </p>
            <Link href="/" className="text-slate-900 hover:underline">
              Return to Home
            </Link>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/products" className="text-slate-600 hover:text-slate-900">Products</Link>
            <Link href="/custom-development" className="text-slate-600 hover:text-slate-900">Custom Development</Link>
            <Link href="/applications" className="text-slate-600 hover:text-slate-900">Applications</Link>
            <Link href="/about" className="text-slate-600 hover:text-slate-900">About</Link>
            <Link href="/contact" className="text-slate-900 font-medium">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-slate-600 mb-12">
            Ready to discuss your project? Fill out the form below and we'll get back to you within 2 business days.
          </p>

          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-medium mb-2">General Inquiries</h3>
              <p className="text-slate-600 text-sm">Questions about our products or capabilities</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Business Partnerships</h3>
              <p className="text-slate-600 text-sm">Collaboration and partnership opportunities</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Supplier Contact</h3>
              <p className="text-slate-600 text-sm">For potential suppliers and vendors</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name *</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-2">Company / Organization</label>
                <input
                  type="text"
                  id="company"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="country" className="block text-sm font-medium mb-2">Country</label>
                <input
                  type="text"
                  id="country"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="application" className="block text-sm font-medium mb-2">Application Area</label>
                <select
                  id="application"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                >
                  <option value="">Select...</option>
                  <option value="bioimaging">Bioimaging</option>
                  <option value="microscopy">Microscopy</option>
                  <option value="life-science">Life Science Research</option>
                  <option value="healthcare">Research-oriented Healthcare</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="stage" className="block text-sm font-medium mb-2">Project Stage</label>
                <select
                  id="stage"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                >
                  <option value="">Select...</option>
                  <option value="research">Research / Concept</option>
                  <option value="development">Development</option>
                  <option value="prototype">Prototype</option>
                  <option value="production">Production</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="resolution" className="block text-sm font-medium mb-2">Expected Resolution</label>
                <input
                  type="text"
                  id="resolution"
                  placeholder="e.g., 2048×2048"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="framerate" className="block text-sm font-medium mb-2">Frame Rate</label>
                <input
                  type="text"
                  id="framerate"
                  placeholder="e.g., 100 fps"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="interface" className="block text-sm font-medium mb-2">Interface Preference</label>
                <select
                  id="interface"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                >
                  <option value="">Select...</option>
                  <option value="usb3">USB 3.0</option>
                  <option value="coaxpress">CoaXPress</option>
                  <option value="csi2">CSI-2 (MIPI)</option>
                  <option value="ethernet">GigE Vision</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="customization" className="block text-sm font-medium mb-2">Customization Needs</label>
              <textarea
                id="customization"
                rows={3}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                placeholder="Describe your customization requirements..."
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message *</label>
              <textarea
                id="message"
                required
                rows={5}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                placeholder="Tell us about your project and how we can help..."
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      <footer className="py-8 px-4 border-t mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-500">© 2026 sCMOS Imaging. Luxembourg-based startup.</div>
          <div className="flex gap-6 text-sm">
            <Link href="/legal/privacy" className="text-slate-500 hover:text-slate-900">Privacy</Link>
            <Link href="/legal/notice" className="text-slate-500 hover:text-slate-900">Legal</Link>
            <Link href="/contact" className="text-slate-500 hover:text-slate-900">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

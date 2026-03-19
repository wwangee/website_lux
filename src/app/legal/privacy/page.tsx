import Link from 'next/link'

export default function Privacy() {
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
            <Link href="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-slate">
            <p className="text-slate-600 mb-6">Last updated: March 2026</p>
            
            <h2 className="text-xl font-semibold mb-4">1. Introduction</h2>
            <p className="text-slate-600 mb-6">
              This Privacy Policy describes how we collect, use, and protect your personal information when you use our website or contact us.
            </p>

            <h2 className="text-xl font-semibold mb-4">2. Information We Collect</h2>
            <p className="text-slate-600 mb-6">
              We collect information you provide through our contact form, including name, email, company, and project details. We also collect basic usage data through cookies.
            </p>

            <h2 className="text-xl font-semibold mb-4">3. How We Use Your Information</h2>
            <p className="text-slate-600 mb-6">
              We use your information to respond to inquiries, provide information about our products and services, and improve our website.
            </p>

            <h2 className="text-xl font-semibold mb-4">4. Data Protection</h2>
            <p className="text-slate-600 mb-6">
              We implement appropriate security measures to protect your personal information in accordance with GDPR regulations.
            </p>

            <h2 className="text-xl font-semibold mb-4">5. Contact</h2>
            <p className="text-slate-600">
              For questions about this Privacy Policy, please contact us through our contact page.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-500">© 2026 sCMOS Imaging. Luxembourg-based startup.</div>
          <div className="flex gap-6 text-sm">
            <Link href="/legal/privacy" className="text-slate-900 font-medium">Privacy</Link>
            <Link href="/legal/notice" className="text-slate-500 hover:text-slate-900">Legal</Link>
            <Link href="/legal/cookies" className="text-slate-500 hover:text-slate-900">Cookies</Link>
            <Link href="/contact" className="text-slate-500 hover:text-slate-900">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

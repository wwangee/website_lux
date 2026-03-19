import Link from 'next/link'

export default function Notice() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
        </div>
      </header>
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Legal Notice</h1>
          <div className="prose prose-slate">
            <p className="text-slate-600 mb-6">Last updated: March 2026</p>
            <h2 className="text-xl font-semibold mb-4">Company Information</h2>
            <p className="text-slate-600 mb-6">sCMOS Imaging is a registered company in Luxembourg.</p>
            <h2 className="text-xl font-semibold mb-4">Disclaimer</h2>
            <p className="text-slate-600 mb-6">This website is for informational purposes only. We strive for accuracy but cannot guarantee all information is current or complete.</p>
            <h2 className="text-xl font-semibold mb-4">Intellectual Property</h2>
            <p className="text-slate-600">All content on this website is protected by copyright and other intellectual property rights.</p>
          </div>
        </div>
      </section>
      <footer className="py-8 px-4 border-t mt-auto">
        <div className="max-w-6xl mx-auto flex gap-6 text-sm">
          <Link href="/legal/privacy" className="text-slate-500 hover:text-slate-900">Privacy</Link>
          <Link href="/legal/cookies" className="text-slate-500 hover:text-slate-900">Cookies</Link>
        </div>
      </footer>
    </div>
  )
}

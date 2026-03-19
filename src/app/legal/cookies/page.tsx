import Link from 'next/link'

export default function Cookies() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
        </div>
      </header>
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Cookie Policy</h1>
          <div className="prose prose-slate">
            <p className="text-slate-600 mb-6">Last updated: March 2026</p>
            <h2 className="text-xl font-semibold mb-4">What Are Cookies</h2>
            <p className="text-slate-600 mb-6">Cookies are small text files stored on your device when you visit websites.</p>
            <h2 className="text-xl font-semibold mb-4">How We Use Cookies</h2>
            <p className="text-slate-600 mb-6">We use cookies to understand site usage and improve user experience. We do not use cookies for advertising tracking.</p>
            <h2 className="text-xl font-semibold mb-4">Managing Cookies</h2>
            <p className="text-slate-600">You can control or delete cookies through your browser settings.</p>
          </div>
        </div>
      </section>
      <footer className="py-8 px-4 border-t mt-auto">
        <div className="max-w-6xl mx-auto flex gap-6 text-sm">
          <Link href="/legal/privacy" className="text-slate-500 hover:text-slate-900">Privacy</Link>
          <Link href="/legal/notice" className="text-slate-500 hover:text-slate-900">Legal</Link>
        </div>
      </footer>
    </div>
  )
}

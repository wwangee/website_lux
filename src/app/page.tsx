import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">
            sCMOS Imaging
          </Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/products" className="text-slate-600 hover:text-slate-900">Products</Link>
            <Link href="/custom-development" className="text-slate-600 hover:text-slate-900">Custom Development</Link>
            <Link href="/applications" className="text-slate-600 hover:text-slate-900">Applications</Link>
            <Link href="/about" className="text-slate-600 hover:text-slate-900">About</Link>
            <Link href="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-4 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/hero-bg.svg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Custom sCMOS Camera Modules for Bioimaging and Microscopy
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            We develop imaging modules for life science, microscopy, and research-oriented applications.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/contact" className="px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
              Discuss Your Project
            </Link>
            <Link href="/products" className="px-6 py-3 border border-slate-300 rounded-lg hover:bg-slate-50">
              View Products
            </Link>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-12">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium mb-3">Custom sCMOS Camera Modules</h3>
              <p className="text-slate-600">Tailored imaging solutions built on proven sensor platforms.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium mb-3">Imaging Integration for Microscopy</h3>
              <p className="text-slate-600">Seamless module integration into existing microscopy systems.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium mb-3">Engineering Collaboration</h3>
              <p className="text-slate-600">Partner with us on application-specific imaging challenges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-12">Application Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Bioimaging', 'Microscopy', 'Life Science Research', 'Research-oriented Healthcare'].map((app) => (
              <div key={app} className="p-6 border rounded-lg hover:shadow-md transition">
                <h3 className="font-medium mb-2">{app}</h3>
                <Link href="/applications" className="text-sm text-slate-500 hover:text-slate-900">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Foundation */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-4">Product Foundation</h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Two reference sCMOS camera platforms ready for customization to your specific requirements.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="/images/product-1.svg" alt="SCMOS-2000" className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-lg font-medium mb-3">SCMOS-2000</h3>
              <p className="text-slate-600 mb-4">High-performance sCMOS sensor platform for demanding scientific imaging.</p>
              <ul className="text-sm text-slate-500 space-y-1 mb-4">
                <li>Resolution: 2048 × 2048</li>
                <li>Frame Rate: 100 fps</li>
                <li>Interface: Camera Link / USB 3.0</li>
              </ul>
            <Link href="/products" className="text-slate-900 font-medium hover:underline">
                Learn More →
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="/images/product-2.svg" alt="SCMOS-500" className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-lg font-medium mb-3">SCMOS-500</h3>
              <p className="text-slate-600 mb-4">Compact sCMOS module for integrated microscopy systems.</p>
              <ul className="text-sm text-slate-500 space-y-1 mb-4">
                <li>Resolution: 1280 × 1024</li>
                <li>Frame Rate: 200 fps</li>
                <li>Interface: Camera Link / USB 3.0</li>
              </ul>
            <Link href="/products" className="text-slate-900 font-medium hover:underline">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-center mb-12">Why Work With Us</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🇱🇺</span>
              </div>
              <h3 className="font-medium mb-2">Luxembourg-based</h3>
              <p className="text-sm text-slate-600">European quality standards</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">⚙️</span>
              </div>
              <h3 className="font-medium mb-2">Engineering-driven</h3>
              <p className="text-sm text-slate-600">Technical depth over marketing</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🔧</span>
              </div>
              <h3 className="font-medium mb-2">Customization-focused</h3>
              <p className="text-sm text-slate-600">Solutions tailored to your needs</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🚀</span>
              </div>
              <h3 className="font-medium mb-2">Startup agility</h3>
              <p className="text-sm text-slate-600">Fast response, long-term partnership</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to discuss your project?</h2>
          <p className="text-slate-300 mb-8">Let&apos;s talk about how we can support your imaging requirements.</p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-white text-slate-900 rounded-lg hover:bg-slate-100 font-medium">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-500">
            © 2026 sCMOS Imaging. Luxembourg-based startup.
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="/legal/privacy" className="text-slate-500 hover:text-slate-900">Privacy</Link>
            <Link href="/legal/notice" className="text-slate-500 hover:text-slate-900">Legal</Link>
            <Link href="/legal/cookies" className="text-slate-500 hover:text-slate-900">Cookies</Link>
            <Link href="/contact" className="text-slate-500 hover:text-slate-900">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

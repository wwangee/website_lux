import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/products" className="text-slate-600 hover:text-slate-900">Products</Link>
            <Link href="/custom-development" className="text-slate-600 hover:text-slate-900">Custom Development</Link>
            <Link href="/applications" className="text-slate-600 hover:text-slate-900">Applications</Link>
            <Link href="/about" className="text-slate-900 font-medium">About</Link>
            <Link href="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">About Us</h1>
          
          <div className="prose prose-slate max-w-none">
            <section className="mb-12">
              <h2 className="text-xl font-semibold mb-4">Company Overview</h2>
              <p className="text-slate-600 leading-relaxed">
                We are a Luxembourg-based startup focused on developing custom sCMOS imaging solutions for demanding scientific applications. 
                Our team combines deep expertise in sensor technology with a commitment to engineering excellence, serving customers 
                across Europe and globally.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-xl font-semibold mb-4">Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To enable researchers and instrument makers with precisely tailored imaging modules that accelerate scientific discovery. 
                We believe that the best imaging solutions come from close collaboration between our engineering team and the researchers 
                who understand their applications best.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-xl font-semibold mb-4">Luxembourg Base</h2>
              <p className="text-slate-600 leading-relaxed">
                Located in Luxembourg, we benefit from the country's strong support for technology innovation and its position 
                at the heart of Europe. Our location enables us to serve customers across the European Union with the quality 
                standards and reliability that come with European manufacturing.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-xl font-semibold mb-4">Working Style</h2>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="text-slate-400 mt-1">•</span>
                  <span><strong>Engineering-first approach</strong> — Technical solutions come before marketing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-slate-400 mt-1">•</span>
                  <span><strong>Close collaboration</strong> — We work as partners, not suppliers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-slate-400 mt-1">•</span>
                  <span><strong>Long-term partnership</strong> — We build lasting relationships with customers and suppliers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-slate-400 mt-1">•</span>
                  <span><strong>Technical depth</strong> — We invest in understanding your specific challenges</span>
                </li>
              </ul>
            </section>

            <section className="mb-12 p-6 bg-slate-50 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Why sCMOS?</h2>
              <p className="text-slate-600 leading-relaxed">
                sCMOS technology offers a unique combination of high resolution, fast frame rates, and low noise 
                — making it ideal for demanding scientific imaging applications. We focus specifically on sCMOS 
                because it provides the flexibility and performance required for custom instrumentation, where 
                off-the-shelf solutions often fall short.
              </p>
            </section>
          </div>

          <div className="text-center mt-12">
            <Link href="/contact" className="inline-block px-8 py-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium">
              Contact Us
            </Link>
          </div>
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

import Link from 'next/link'

const applications = [
  {
    id: 'bioimaging',
    name: 'Bioimaging',
    image: '/images/bioimaging.svg',
    overview: 'Our sCMOS cameras provide high-sensitivity imaging for live cell imaging, fluorescence microscopy, and quantitative biological analysis.',
    needs: ['High sensitivity', 'Low noise', 'Fast frame rates', 'Large field of view'],
    value: ['Scientific-grade sCMOS sensors', 'Flexible configuration', 'OEM integration support', 'Proven platform reliability']
  },
  {
    id: 'microscopy',
    name: 'Microscopy',
    image: '/images/microscopy.svg',
    overview: 'We deliver camera modules optimized for integration into confocal, widefield, and super-resolution microscopy systems.',
    needs: ['System integration', 'Trigger synchronization', 'Compact form factor', 'High quantum efficiency'],
    value: ['Modular design', 'Custom mounting options', 'Multiple interface support', 'Engineering collaboration']
  },
  {
    id: 'life-science',
    name: 'Life Science Research',
    image: '/images/life-science.svg',
    overview: 'Supporting advancing research with imaging solutions for genomics, proteomics, and cell biology applications.',
    needs: ['Quantitative accuracy', 'Long-term stability', 'Multi-channel support', 'Data compatibility'],
    value: ['Characterized sensors', 'Software development kits', 'Calibration support', 'Long-term partnership']
  },
  {
    id: 'healthcare',
    name: 'Research-oriented Healthcare',
    image: '/images/custom-dev.svg',
    overview: 'Enabling next-generation diagnostic and research instruments for healthcare technology development.',
    needs: ['Regulatory awareness', 'Precision and repeatability', 'Prototype support', 'Production scalability'],
    value: ['Quality-focused processes', 'Documentation support', 'Prototype to production', 'European manufacturing']
  }
]

export default function Applications() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/products" className="text-slate-600 hover:text-slate-900">Products</Link>
            <Link href="/custom-development" className="text-slate-600 hover:text-slate-900">Custom Development</Link>
            <Link href="/applications" className="text-slate-900 font-medium">Applications</Link>
            <Link href="/about" className="text-slate-600 hover:text-slate-900">About</Link>
            <Link href="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Applications</h1>
          <p className="text-lg text-slate-600 max-w-2xl mb-12">
            Our sCMOS camera platforms serve a range of scientific and research applications. Find the solution that matches your needs.
          </p>

          <div className="space-y-12">
            {applications.map((app) => (
              <div key={app.id} className="border rounded-lg overflow-hidden">
                <div className="bg-slate-50 p-8">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h2 className="text-2xl font-semibold mb-4">{app.name}</h2>
                      <p className="text-slate-600 mb-6">{app.overview}</p>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-medium mb-3 text-sm uppercase tracking-wide text-slate-500">Typical Needs</h3>
                          <ul className="space-y-2">
                            {app.needs.map((need) => (
                              <li key={need} className="flex items-center gap-2 text-sm">
                                <span className="text-slate-400">•</span>
                                <span>{need}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-medium mb-3 text-sm uppercase tracking-wide text-slate-500">Our Value</h3>
                          <ul className="space-y-2">
                            {app.value.map((v) => (
                              <li key={v} className="flex items-center gap-2 text-sm">
                                <span className="text-green-500">✓</span>
                                <span>{v}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <img src={app.image} alt={app.name} className="w-full h-48 object-contain" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600 mb-6">Not sure which solution fits your needs?</p>
            <Link href="/contact" className="inline-block px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
              Get in Touch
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

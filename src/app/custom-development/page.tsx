import Link from 'next/link'

export default function CustomDevelopment() {
  const capabilities = [
    { title: 'Sensor Configuration', description: 'Custom pixel configurations, readout modes, and noise optimization' },
    { title: 'Interface & Data Output', description: 'USB3, CoaXPress, CSI-2, Ethernet, or custom interfaces' },
    { title: 'Mechanical Form Factor', description: 'Tailored housing dimensions, mounting options, and thermal management' },
    { title: 'Firmware Features', description: 'Custom control software, trigger modes, and processing algorithms' },
    { title: 'Optical Integration', description: 'Lens mounts, optical paths, and system-level integration' }
  ]

  const workflow = [
    { step: 1, title: 'Requirement Discussion', description: 'We discuss your application needs and technical requirements in detail.' },
    { step: 2, title: 'Feasibility Review', description: 'Our engineering team evaluates technical feasibility and identifies optimal approaches.' },
    { step: 3, title: 'Prototype Definition', description: 'We define the specification and timeline for your custom solution.' },
    { step: 4, title: 'Development & Integration', description: 'Full development support from prototype to production integration.' }
  ]

  const projects = [
    'Microscopy OEM modules',
    'Research imaging instruments',
    'Laboratory integration projects',
    'Early-stage application validation'
  ]

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/products" className="text-slate-600 hover:text-slate-900">Products</Link>
            <Link href="/custom-development" className="text-slate-900 font-medium">Custom Development</Link>
            <Link href="/applications" className="text-slate-600 hover:text-slate-900">Applications</Link>
            <Link href="/about" className="text-slate-600 hover:text-slate-900">About</Link>
            <Link href="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h1 className="text-3xl font-bold mb-4">Custom Development</h1>
              <p className="text-lg text-slate-600">
                We collaborate with customers to develop application-specific sCMOS camera modules tailored to unique imaging requirements.
              </p>
            </div>
            <div className="bg-slate-50 rounded-lg p-8">
              <img src="/images/custom-dev.svg" alt="Custom Development" className="w-full h-64 object-contain" />
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-8">What Can Be Customized</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {capabilities.map((cap) => (
              <div key={cap.title} className="p-6 border rounded-lg">
                <h3 className="font-medium mb-2">{cap.title}</h3>
                <p className="text-sm text-slate-600">{cap.description}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-semibold mb-8">Collaboration Workflow</h2>
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {workflow.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {item.step}
                </div>
                <h3 className="font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-semibold mb-8">Suitable Projects</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-16 max-w-2xl">
            {projects.map((project) => (
              <div key={project} className="flex items-center gap-3">
                <span className="text-slate-400">•</span>
                <span>{project}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/contact" className="inline-block px-8 py-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium">
              Start a Discussion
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

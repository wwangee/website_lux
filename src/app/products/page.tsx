import Link from 'next/link'

const products = [
  {
    id: 'scmos-2000',
    name: 'SCMOS-2000',
    description: 'High-performance sCMOS sensor platform for demanding scientific imaging applications. Built on proven technology with extensive customization possibilities.',
    resolution: '2048 × 2048',
    pixelSize: '6.5 μm',
    frameRate: '100 fps (full frame)',
    sensor: 'sCMOS',
    interface: 'Camera Link / USB 3.0',
    applications: ['Bioimaging', 'Microscopy', 'Scientific Research', 'Life Science'],
    customizable: ['Sensor configuration', 'Interface', 'Mechanical form factor', 'Firmware features']
  },
  {
    id: 'scmos-500',
    name: 'SCMOS-500',
    description: 'Compact sCMOS module designed for integration into microscopy systems and OEM instruments. Space-optimized without compromising performance.',
    resolution: '1280 × 1024',
    pixelSize: '6.5 μm',
    frameRate: '200 fps (full frame)',
    sensor: 'sCMOS',
    interface: 'Camera Link / USB 3.0',
    applications: ['Microscopy OEM', 'Lab Integration', 'Instrumentation', 'Embedded Systems'],
    customizable: ['Optical interface', 'Data output', 'Power management', 'Custom mounting']
  }
]

export default function Products() {
  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold text-slate-800">sCMOS Imaging</Link>
          <nav className="hidden md:flex gap-8">
            <Link href="/products" className="text-slate-900 font-medium">Products</Link>
            <Link href="/custom-development" className="text-slate-600 hover:text-slate-900">Custom Development</Link>
            <Link href="/applications" className="text-slate-600 hover:text-slate-900">Applications</Link>
            <Link href="/about" className="text-slate-600 hover:text-slate-900">About</Link>
            <Link href="/contact" className="text-slate-600 hover:text-slate-900">Contact</Link>
          </nav>
        </div>
      </header>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Products</h1>
          <p className="text-lg text-slate-600 max-w-2xl mb-12">
            Two reference sCMOS camera platforms as a foundation for customization. Each product can be tailored to your specific application requirements.
          </p>

          <div className="space-y-16">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg overflow-hidden">
                <div className="bg-slate-50 p-8">
                  <h2 className="text-2xl font-semibold mb-4">{product.name}</h2>
                  <p className="text-slate-600 mb-6">{product.description}</p>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    <div>
                      <span className="text-sm text-slate-500 block">Resolution</span>
                      <span className="font-medium">{product.resolution}</span>
                    </div>
                    <div>
                      <span className="text-sm text-slate-500 block">Pixel Size</span>
                      <span className="font-medium">{product.pixelSize}</span>
                    </div>
                    <div>
                      <span className="text-sm text-slate-500 block">Frame Rate</span>
                      <span className="font-medium">{product.frameRate}</span>
                    </div>
                    <div>
                      <span className="text-sm text-slate-500 block">Sensor Type</span>
                      <span className="font-medium">{product.sensor}</span>
                    </div>
                    <div>
                      <span className="text-sm text-slate-500 block">Interface</span>
                      <span className="font-medium">{product.interface}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <span className="text-sm text-slate-500 block mb-2">Applications</span>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app) => (
                        <span key={app} className="px-3 py-1 bg-slate-200 text-slate-700 rounded-full text-sm">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-slate-500 block mb-2">Customizable Options</span>
                    <div className="flex flex-wrap gap-2">
                      {product.customizable.map((item) => (
                        <span key={item} className="px-3 py-1 border border-slate-300 rounded-full text-sm">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t bg-white">
                  <Link href="/contact" className="inline-block px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
                    Discuss Your Requirements
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 p-6 bg-slate-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Need Something Different?</h3>
            <p className="text-slate-600 mb-4">
              Our platforms serve as a foundation for fully customized solutions. Contact us to discuss your specific requirements.
            </p>
            <Link href="/custom-development" className="text-slate-900 font-medium hover:underline">
              Learn about custom development →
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

import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-semibold tracking-tight">Clarify</span>
        <div className="flex items-center gap-4">
          <Link href="/compare" className="text-sm text-gray-600 hover:text-gray-900">Try it free</Link>
          <Link href="/compare" className="text-sm bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
            Get started
          </Link>
        </div>
      </nav>

      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full mb-6">
          Built for weddings · works for any vendor
        </div>
        <h1 className="text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-tight">
          Compare proposals.<br />Book with confidence.
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          Catering quotes aren't apples to apples. One vendor includes the bar, another doesn't. Clarify normalizes every proposal so you see the true cost side by side.
        </p>
        <Link href="/compare" className="inline-block bg-gray-900 text-white px-8 py-4 rounded-xl text-base hover:bg-gray-700 transition-colors">
          Start comparing for free
        </Link>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 border border-gray-100 rounded-xl">
          <div className="text-2xl mb-3">📄</div>
          <h3 className="font-medium text-gray-900 mb-2">Upload your proposals</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Drop in your vendor PDFs and we extract the key terms automatically.</p>
        </div>
        <div className="p-6 border border-gray-100 rounded-xl">
          <div className="text-2xl mb-3">⚖️</div>
          <h3 className="font-medium text-gray-900 mb-2">Normalize the pricing</h3>
          <p className="text-sm text-gray-500 leading-relaxed">Add or remove line items across all vendors to build a true apples-to-apples comparison.</p>
        </div>
        <div className="p-6 border border-gray-100 rounded-xl">
          <div className="text-2xl mb-3">✓</div>
          <h3 className="font-medium text-gray-900 mb-2">Book with confidence</h3>
          <p className="text-sm text-gray-500 leading-relaxed">See the real total per person and share the comparison with your partner or planner.</p>
        </div>
      </section>

      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-400">
        © 2025 Clarify. All rights reserved.
      </footer>
    </main>
  )
}
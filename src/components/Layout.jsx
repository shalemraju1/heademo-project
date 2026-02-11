export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">

      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-10 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Hedamo</h1>
            <p className="text-xs text-slate-500">Structured product disclosures</p>
          </div>

          <nav className="flex gap-8 text-sm text-slate-600">
            <span>Disclosures</span>
            <span>Producers</span>
            <span>About</span>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-10 py-4 text-xs text-slate-500">
          Hedamo presents producer-declared information and does not verify accuracy.
        </div>
      </footer>

    </div>
  )
}

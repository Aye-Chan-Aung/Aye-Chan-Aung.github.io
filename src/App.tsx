// Phase 1 placeholder: confirms tokens, fonts and the glass blur render correctly.
// Replaced by the real sections in Phase 3.
function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-content items-center p-5 md:p-10">
      <div className="glass relative w-full overflow-hidden p-6 md:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(232,128,70,0.45)_0%,rgba(232,128,70,0)_65%)]"
        />
        <div className="relative">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-glass-strong px-3 py-1.5 text-[13px] font-medium">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green shadow-[0_0_10px_#4ade80]" />
            Open to internships · Bangkok
          </p>
          <h1 className="mb-4 font-display text-hero-sm md:text-hero">Aye Chan Aung</h1>
          <p className="mb-6 text-xl leading-[1.45]">
            I build explainable AI models and the web apps that put them in people's hands.
          </p>
          <div className="font-display text-highlight text-lime">98.89%</div>
          <p className="mt-2 text-sm text-muted">Phase 1 scaffold: tokens, fonts and glass check.</p>
        </div>
      </div>
    </main>
  )
}

export default App

export default function Y2KReelGenerator() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative font-sans">
      {/* Background FX */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ff660033,transparent_40%),radial-gradient(circle_at_bottom,#7c3aed33,transparent_35%)]" />
      <div className="absolute inset-0 opacity-20 mix-blend-screen bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 px-6 py-12 md:px-12 lg:px-24">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-16">
          <div>
            <p className="uppercase tracking-[0.35em] text-xs text-orange-400 mb-3">
              prod.ygnent presents
            </p>
            <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight">
              REEL
              <br />
              <span className="text-orange-500">FORGE</span>
            </h1>
            <p className="mt-5 text-zinc-400 max-w-xl text-sm md:text-base leading-relaxed">
              Upload your beat. Type a cinematic underground aesthetic prompt.
              Generate fast-cut Instagram reels with glitch visuals, VHS textures,
              Y2K overlays, and artist-style motion graphics.
            </p>
          </div>

          <div className="bg-zinc-900/70 border border-orange-500/30 rounded-3xl p-6 backdrop-blur-xl w-full md:w-[360px] shadow-2xl shadow-orange-500/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                System Status
              </span>
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            </div>

            <div className="space-y-3 text-sm text-zinc-300">
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span>Visual Engine</span>
                <span className="text-orange-400">Online</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span>Audio Sync</span>
                <span className="text-orange-400">Realtime</span>
              </div>
              <div className="flex justify-between">
                <span>Render Style</span>
                <span className="text-orange-400">Y2K</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Generator */}
        <section className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Upload Side */}
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-[2rem] p-8 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Create Your Reel</h2>
              <span className="text-xs px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">
                Beta Build
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-2 text-zinc-400 uppercase tracking-[0.2em]">
                  Upload Audio
                </label>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-orange-500/30 rounded-2xl p-10 hover:border-orange-400 transition cursor-pointer bg-zinc-900/60">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-14 h-14 text-orange-400 mb-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 9l10.5-3m0 0L9 3m10.5 3v12c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3c.512 0 1.005.128 1.438.354L18 8.25M9 9v12c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3c.512 0 1.005.128 1.438.354L7.5 5.25"
                    />
                  </svg>
                  <span className="text-lg font-semibold mb-1">
                    Drag & Drop Beat
                  </span>
                  <span className="text-zinc-500 text-sm">
                    MP3 / WAV / AIFF Supported
                  </span>
                  <input type="file" className="hidden" />
                </label>
              </div>

              <div>
                <label className="block text-sm mb-2 text-zinc-400 uppercase tracking-[0.2em]">
                  Visual Prompt
                </label>
                <textarea
                  placeholder="Example: dark cyber tunnel, anime heartbreak visuals, underground rage concert clips, chrome text, VHS overlays, Playboi Carti aesthetic"
                  className="w-full h-40 rounded-2xl bg-zinc-900 border border-zinc-800 focus:border-orange-500 outline-none p-5 resize-none text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="bg-orange-500 hover:bg-orange-400 transition text-black font-bold py-4 rounded-2xl shadow-lg shadow-orange-500/30">
                  Generate Reel
                </button>
                <button className="bg-zinc-900 hover:bg-zinc-800 transition border border-zinc-700 py-4 rounded-2xl">
                  Random Style
                </button>
              </div>
            </div>
          </div>

          {/* Preview Side */}
          <div className="relative">
            <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-orange-500/20 to-purple-500/20 blur-2xl" />

            <div className="relative bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-5 shadow-2xl overflow-hidden">
              <div className="aspect-[9/16] rounded-[2rem] overflow-hidden relative bg-zinc-900 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1887&auto=format&fit=crop"
                  alt="preview"
                  className="absolute inset-0 w-full h-full object-cover opacity-70"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                {/* Fake UI */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/80 z-10">
                  <span>Rendering Preview</span>
                  <span>00:27</span>
                </div>

                <div className="relative z-10 text-center px-8">
                  <div className="text-5xl md:text-6xl font-black leading-none mb-5 drop-shadow-[0_0_15px_rgba(255,120,0,0.8)]">
                    Y2K
                    <br />
                    VISUALS
                  </div>

                  <p className="text-zinc-300 text-sm leading-relaxed max-w-xs mx-auto">
                    Auto-generated edits synced to your producer tag,
                    transitions, bass hits, and aesthetic mood.
                  </p>
                </div>

                {/* VHS Lines */}
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.08)_50%)] bg-[size:100%_4px]" />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-xs uppercase tracking-[0.15em]">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-center">
                  Auto Captions
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-center">
                  Beat Sync
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-center">
                  Viral Cuts
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mt-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-14 h-[1px] bg-orange-500" />
            <span className="uppercase tracking-[0.3em] text-sm text-zinc-400">
              Features
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'AI Scene Matching',
                text: 'The engine reads your prompt and creates visuals that match the emotional energy of your beat.',
              },
              {
                title: 'Underground Templates',
                text: 'Chrome typography, anime overlays, VHS grain, and distorted transitions inspired by underground aesthetics.',
              },
              {
                title: 'Export Ready',
                text: 'Download optimized vertical videos instantly for Instagram Reels, TikTok, and YouTube Shorts.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-zinc-950/70 border border-zinc-800 rounded-3xl p-7 hover:border-orange-500/40 transition duration-300"
              >
                <div className="text-orange-400 text-sm mb-4 uppercase tracking-[0.3em]">
                  0{index + 1}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 border-t border-zinc-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div>
            Built for underground producers & artists.
          </div>

          <div className="uppercase tracking-[0.25em] text-orange-400">
            Created by prod.ygnent
          </div>
        </footer>
      </div>
    </div>
  )
}

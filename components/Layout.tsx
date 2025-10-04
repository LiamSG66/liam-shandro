import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-base text-soft relative">
      {/* Global flowing background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-radial-fade" aria-hidden="true" />
        <div
          className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full blur-3xl opacity-30 animate-float"
          style={{ background: 'conic-gradient(from 180deg at 50% 50%, #7A0026, #CBB7C3, transparent 60%)' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)]" aria-hidden="true" />
      </div>
      <header className="sticky top-0 z-30 backdrop-blur border-b border-glass/60 bg-[rgba(10,10,10,0.6)]">
        <div className="container-wide py-4 flex items-center justify-between">
          <a href="/" className="font-semibold text-white">Liam Shandro</a>
          <nav className="flex items-center gap-6 text-sm">
            <a href="/coaching" className="hover:text-white">Coaching</a>
            <a href="/asa" className="hover:text-white">ASA</a>
            <a href="/blog" className="hover:text-white">Blog</a>
            <div className="w-px h-5 bg-white/10" />
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/liamshandro" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
            <a aria-label="TikTok" href="https://www.tiktok.com/@liamshandro" target="_blank" rel="noreferrer" className="hover:text-white">TikTok</a>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-glass/60 bg-[rgba(10,10,10,0.6)]">
        <div className="container-wide py-8 text-sm text-soft/70 flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Liam Shandro</span>
          <nav className="flex gap-6">
            <a href="/coaching" className="hover:text-white">Coaching</a>
            <a href="/asa" className="hover:text-white">ASA</a>
            <a href="/blog" className="hover:text-white">Blog</a>
            <a href="#" className="hover:text-white">Privacy</a>
          </nav>
        </div>
      </footer>

      {/* Sticky mobile CTA: Join ASA */}
      <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
        <a
          href="https://www.skool.com/asa/join"
          className="glass rounded-full px-6 py-3 text-sm font-semibold text-white shadow-glow"
        >
          Join AI Sales Academy
        </a>
      </div>
    </div>
  );
}

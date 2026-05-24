'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Clock, Menu, X } from 'lucide-react'
import {
  Shader,
  Swirl,
  ChromaFlow,
  FilmGrain,
  FlutedGlass,
} from 'shaders/react'
import ScrollReveal from '@/components/scroll-reveal'

/* ─────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────── */

const NAV_LINKS = ['Philosophy', 'Process', 'Projects', 'Materials', 'Expertise', 'Contact']

const BENTO_PROJECTS = [
  {
    title: 'The Mayfair Residence',
    location: 'London, UK',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600',
    span: 'md:col-span-2 md:row-span-2',
    large: true,
  },
  {
    title: 'Nordic Townhouse',
    location: 'Copenhagen',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800',
    span: '',
    large: false,
  },
  {
    title: 'Villa Bianca',
    location: 'Lake Como',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    span: '',
    large: false,
  },
  {
    title: 'Material Study No. 04',
    location: 'Concept',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2400',
    span: 'md:col-span-3',
    large: false,
  },
]

const EXPERTISE_ITEMS = [
  'Interior Architecture',
  'Custom Furnishings',
  'Art & Object Curation',
  'Creative Direction',
]

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We begin with deep listening — understanding how you live, what you value, and the spatial rhythms that shape your daily life.',
  },
  {
    num: '02',
    title: 'Concept',
    desc: 'Through material palettes, spatial sketches, and mood narratives, we develop a design language unique to your home.',
  },
  {
    num: '03',
    title: 'Refinement',
    desc: 'Every surface, fixture, and proportion is considered — curated with the precision of an architectural detail drawing.',
  },
  {
    num: '04',
    title: 'Realisation',
    desc: 'We oversee every element from workshop to installation, ensuring the finished space matches the original vision exactly.',
  },
]

const MATERIALS = [
  { name: 'Carrara Marble', color: '#E8E2D6', accent: '#C4B89A' },
  { name: 'Burnished Brass', color: '#B68C5A', accent: '#8B6914' },
  { name: 'Danish Oak', color: '#A68B6B', accent: '#7A6347' },
  { name: 'Belgian Linen', color: '#D9D0C3', accent: '#B8AD9E' },
  { name: 'Forest Stone', color: '#5A7A6E', accent: '#3D5A4E' },
  { name: 'Ivory Plaster', color: '#F2EDE5', accent: '#D4CFC7' },
]

const STATS = [
  { value: '47', label: 'Residential Projects' },
  { value: '8', label: 'Years of Practice' },
  { value: '12', label: 'Design Awards' },
  { value: '3', label: 'International Studios' },
]

/* ─────────────────────────────────────────────
   ANIMATED COUNTER HOOK
   ───────────────────────────────────────────── */

function useAnimatedCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const startTime = Date.now()
    const step = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target, duration])

  return { count, ref }
}

/* ─────────────────────────────────────────────
   GOLDEN RATIO SPIRAL SVG
   ───────────────────────────────────────────── */

function GoldenRatioSpiral({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="golden-spiral-rotate" style={{ transformOrigin: '310px 310px' }}>
        {/* Concentric golden ratio rectangles */}
        <rect x="0" y="0" width="500" height="500" rx="4" fill="none" stroke="#B68C5A" strokeWidth="0.5" opacity="0.15" />
        <rect x="0" y="0" width="309" height="500" rx="3" fill="none" stroke="#B68C5A" strokeWidth="0.5" opacity="0.12" />
        <rect x="0" y="0" width="309" height="309" rx="3" fill="none" stroke="#B68C5A" strokeWidth="0.5" opacity="0.10" />
        <rect x="191" y="0" width="118" height="309" rx="2" fill="none" stroke="#B68C5A" strokeWidth="0.4" opacity="0.08" />
        <rect x="191" y="118" width="118" height="191" rx="2" fill="none" stroke="#B68C5A" strokeWidth="0.4" opacity="0.06" />

        {/* Golden spiral path */}
        <path
          d="M309 0 A191 191 0 0 1 309 309 A118 118 0 0 1 191 309 A73 73 0 0 1 191 191 A45 45 0 0 1 236 191 A28 28 0 0 1 236 219 A17 17 0 0 1 219 219"
          fill="none"
          stroke="#B68C5A"
          strokeWidth="1"
          className="golden-spiral-draw"
          opacity="0.25"
        />

        {/* Diagonal golden ratio lines */}
        <line x1="0" y1="0" x2="500" y2="500" stroke="#B68C5A" strokeWidth="0.3" opacity="0.08" />
        <line x1="309" y1="0" x2="309" y2="500" stroke="#B68C5A" strokeWidth="0.3" opacity="0.06" />
        <line x1="0" y1="309" x2="500" y2="309" stroke="#B68C5A" strokeWidth="0.3" opacity="0.06" />
      </g>
    </svg>
  )
}

/* ─────────────────────────────────────────────
   ARCHITECTURAL GRID LINES
   ───────────────────────────────────────────── */

function ArchitecturalGrid({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Horizontal grid lines */}
      <line x1="0" y1="80" x2="600" y2="80" stroke="#B68C5A" strokeWidth="0.5" opacity="0.08" className="grid-line-draw" />
      <line x1="0" y1="160" x2="600" y2="160" stroke="#B68C5A" strokeWidth="0.5" opacity="0.06" className="grid-line-draw grid-line-draw-delay-1" />
      <line x1="0" y1="240" x2="600" y2="240" stroke="#B68C5A" strokeWidth="0.5" opacity="0.06" className="grid-line-draw grid-line-draw-delay-2" />
      <line x1="0" y1="320" x2="600" y2="320" stroke="#B68C5A" strokeWidth="0.5" opacity="0.08" className="grid-line-draw grid-line-draw-delay-3" />

      {/* Vertical grid lines */}
      <line x1="120" y1="0" x2="120" y2="400" stroke="#B68C5A" strokeWidth="0.5" opacity="0.06" className="grid-line-draw grid-line-draw-delay-1" />
      <line x1="240" y1="0" x2="240" y2="400" stroke="#B68C5A" strokeWidth="0.5" opacity="0.05" className="grid-line-draw grid-line-draw-delay-2" />
      <line x1="360" y1="0" x2="360" y2="400" stroke="#B68C5A" strokeWidth="0.5" opacity="0.05" className="grid-line-draw grid-line-draw-delay-2" />
      <line x1="480" y1="0" x2="480" y2="400" stroke="#B68C5A" strokeWidth="0.5" opacity="0.06" className="grid-line-draw grid-line-draw-delay-3" />

      {/* Measurement annotation marks */}
      <line x1="120" y1="390" x2="240" y2="390" stroke="#B68C5A" strokeWidth="0.8" opacity="0.12" className="grid-line-draw grid-line-draw-delay-3" />
      <line x1="120" y1="386" x2="120" y2="394" stroke="#B68C5A" strokeWidth="0.8" opacity="0.12" />
      <line x1="240" y1="386" x2="240" y2="394" stroke="#B68C5A" strokeWidth="0.8" opacity="0.12" />
    </svg>
  )
}

/* ─────────────────────────────────────────────
   STAT COUNTER COMPONENT
   ───────────────────────────────────────────── */

function StatCounter({ value, label }: { value: number; label: string }) {
  const { count, ref } = useAnimatedCounter(value)
  return (
    <div ref={ref} className="text-center">
      <div className="text-[clamp(2.5rem,5vw,4rem)] leading-none font-light text-[#F2EDE5] tracking-[-0.03em]">
        {count}
      </div>
      <div className="text-[12px] tracking-[0.15em] uppercase text-[#B68C5A] mt-3 font-medium">
        {label}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
   ───────────────────────────────────────────── */

export default function Home() {
  const [time, setTime] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [navScrolled, setNavScrolled] = useState(false)
  const parallaxRef = useRef<HTMLImageElement>(null)

  /* ── Live London clock ── */
  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Europe/London',
          hour: '2-digit',
          minute: '2-digit',
        })
      )
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  /* ── Lock body scroll when mobile menu open ── */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  /* ── Navbar background on scroll ── */
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Simple parallax for cinematic image ── */
  useEffect(() => {
    const img = parallaxRef.current
    if (!img) return
    const onScroll = () => {
      const y = window.scrollY
      if (y > 400) {
        img.style.transform = `translateY(${(y - 400) * 0.12}px) scale(1.05)`
      } else {
        img.style.transform = 'translateY(0) scale(1.05)'
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ═══════════════════════════════════════════
          FIXED NAVIGATION BAR
          ═══════════════════════════════════════════ */}
      <div
        className={`fixed top-0 left-0 right-0 p-3 max-w-[1440px] mx-auto w-full z-50 transition-all duration-500 ${
          mobileMenuOpen ? 'z-[60]' : ''
        }`}
      >
        <nav
          className={`
            flex items-center justify-between
            px-[6px] py-[6px]
            rounded-full
            backdrop-blur-xl
            border border-white/10
            transition-all duration-500
            ${
              navScrolled
                ? 'bg-[rgba(13,74,63,0.7)] shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)]'
                : 'bg-[rgba(255,255,255,0.08)]'
            }
          `}
        >
          {/* LEFT: Logo & Links */}
          <div className="flex items-center gap-10 pl-4">
            <a href="#" className="flex flex-col uppercase text-[#F2EDE5] tracking-[-0.04em] leading-[0.9] font-light select-none">
              <span className="text-[14px]">Whitestone</span>
              <span className="text-[14px]">Studio</span>
            </a>
            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-[14px] text-[#F2EDE5]/80 hover:text-[#F2EDE5] transition-all duration-500">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT (Desktop) */}
          <div className="hidden md:flex items-center gap-6">
            <span className="hidden lg:block text-[13px] text-[#F2EDE5]/70 tracking-wide">
              Currently booking for 2026
            </span>
            <div className="flex items-center gap-2 text-[13px] text-[#F2EDE5]/70 tracking-wide">
              <Clock size={14} className="opacity-70" />
              <span className="w-[52px]">{time}</span>
              <span>LON</span>
            </div>
            <a href="#contact" className="bg-[#F2EDE5] text-[#0D4A3F] rounded-full pl-5 pr-2 py-2 text-[13px] font-medium group flex items-center gap-3 transition-colors duration-500 hover:bg-[#D9D0C3]">
              <span className="overflow-hidden h-[20px] block">
                <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
                  <span className="h-[20px] flex items-center">Inquire</span>
                  <span className="h-[20px] flex items-center">Inquire</span>
                </span>
              </span>
              <div className="w-6 h-6 rounded-full bg-[#0D4A3F] flex items-center justify-center shrink-0">
                <ArrowRight size={12} className="text-[#F2EDE5] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:rotate-[-45deg]" />
              </div>
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="bg-[#F2EDE5] text-[#0D4A3F] rounded-full pl-4 pr-3 py-2 text-[13px] font-medium flex items-center gap-2 transition-colors duration-500">
              <span className="overflow-hidden h-[18px] relative w-[36px] block">
                <span className={`absolute inset-0 flex items-center transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${mobileMenuOpen ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>Menu</span>
                <span className={`absolute inset-0 flex items-center transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>Close</span>
              </span>
              <div className="relative w-[14px] h-[14px]">
                <Menu size={14} strokeWidth={2.5} className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${mobileMenuOpen ? 'rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`} />
                <X size={14} strokeWidth={2.5} className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${mobileMenuOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-50'}`} />
              </div>
            </button>
          </div>
        </nav>
      </div>

      {/* ═══════════════════════════════════════════
          MOBILE MENU OVERLAY
          ═══════════════════════════════════════════ */}
      <div className={`fixed inset-0 z-[55] transition-all duration-500 md:hidden ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setMobileMenuOpen(false)} />
        <div className="absolute bottom-0 left-0 right-0 h-full flex flex-col justify-end pointer-events-none">
          <div className={`mx-3 mb-3 rounded-[28px] bg-[#F2EDE5] px-6 pt-8 pb-10 pointer-events-auto transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-2xl ${mobileMenuOpen ? 'translate-y-0' : 'translate-y-[120%]'}`}>
            <div className="flex flex-col gap-6 text-[#0D4A3F] text-[28px] leading-[1.1] font-light tracking-tight">
              {NAV_LINKS.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="border-b border-[#0D4A3F]/10 pb-4 flex items-center justify-between group">
                  {link}
                  <ArrowRight size={20} strokeWidth={2} className="opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </a>
              ))}
            </div>
            <div className="flex items-center justify-between mt-12 pt-6 border-t border-[#0D4A3F]/10">
              <span className="text-[13px] text-[#0D4A3F]/70 font-medium tracking-wide uppercase">London Studio</span>
              <div className="flex items-center gap-2 text-[13px] text-[#0D4A3F]/70 font-medium">
                <Clock size={14} />
                <span>{time}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════ */}
      <header className="relative min-h-screen bg-[#0D4A3F] flex flex-col justify-end pt-32 pb-16 lg:pb-24 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto overflow-hidden">
        {/* Shader layer */}
        <div className="absolute inset-0 z-0 pointer-events-none w-screen left-1/2 -translate-x-1/2">
          <Shader>
            <Swirl colorA="#0f5a4d" colorB="#0a3d34" detail={1.2} />
            <ChromaFlow baseColor="#0D4A3F" downColor="#d8cfc2" leftColor="#cdbba6" rightColor="#e9e2d8" upColor="#d9d0c3" momentum={10} radius={2.2} />
            <FlutedGlass aberration={0.22} angle={90} frequency={7} highlight={0.08} highlightSoftness={0.3} lightAngle={-90} refraction={3} shape="rounded" softness={1} speed={0.08} />
            <FilmGrain strength={0.04} />
          </Shader>
        </div>

        {/* Ambient video */}
        <div className="absolute inset-0 z-[1] pointer-events-none w-screen left-1/2 -translate-x-1/2 overflow-hidden">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-[0.18] mix-blend-soft-light">
            <source src="/hero-sm.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Floating architectural particles in hero */}
        <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
          {/* Golden ratio mini spiral - top right */}
          <div className="absolute top-[15%] right-[8%] w-32 h-32 opacity-[0.06] float-drift">
            <GoldenRatioSpiral className="w-full h-full golden-spiral-pulse" />
          </div>
          {/* Cross marker - architectural annotation */}
          <div className="absolute top-[40%] right-[25%] float-drift-slow opacity-[0.08]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B68C5A" strokeWidth="0.8">
              <line x1="12" y1="0" x2="12" y2="24" />
              <line x1="0" y1="12" x2="24" y2="12" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          </div>
          {/* Dimension line - bottom left */}
          <div className="absolute bottom-[30%] left-[5%] float-drift-slower opacity-[0.07]">
            <svg width="80" height="12" viewBox="0 0 80 12" fill="none" stroke="#B68C5A" strokeWidth="0.6">
              <line x1="0" y1="6" x2="80" y2="6" />
              <line x1="0" y1="2" x2="0" y2="10" />
              <line x1="80" y1="2" x2="80" y2="10" />
            </svg>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full">
          <ScrollReveal>
            <div className="flex flex-col max-w-[1000px]">
              <h2 className="text-[13px] sm:text-[14px] tracking-[0.18em] uppercase text-[#D9D0C3] mb-6 sm:mb-8 font-medium">
                Whitestone Studio
              </h2>
              <h1 className="text-[clamp(2.5rem,7vw,7rem)] leading-[0.92] tracking-[-0.04em] font-light text-[#F2EDE5]">
                Designing timeless interiors
                <br />
                that feel deeply lived in.
              </h1>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="flex flex-col mt-10 lg:mt-16 md:pl-[20%] lg:pl-[35%] w-full">
              <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#D9D0C3] max-w-[500px]">
                We create refined residential spaces through material clarity,
                architectural balance, and intentional detail.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mt-10 sm:mt-12">
                <a href="#projects" className="bg-[#F2EDE5] text-[#0D4A3F] rounded-full pl-6 pr-2 py-2 text-[14px] font-medium group flex items-center gap-4 transition-all duration-500 hover:bg-[#D9D0C3] shadow-[0_4px_20px_rgba(242,237,229,0.15)]">
                  <span className="overflow-hidden h-[20px] block">
                    <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-1/2">
                      <span className="h-[20px] flex items-center">Explore Archive</span>
                      <span className="h-[20px] flex items-center">Explore Archive</span>
                    </span>
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#0D4A3F] flex items-center justify-center shrink-0">
                    <ArrowRight size={14} className="text-[#F2EDE5] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:translate-x-1" />
                  </div>
                </a>
                <div className="rounded-[6px] bg-[rgba(255,255,255,0.08)] border border-white/10 backdrop-blur-xl px-4 py-3 flex items-center gap-3 cursor-default">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="opacity-90">
                    <path d="M4 22h16M4 22V10l8-6 8 6v12M10 22v-6h4v6M14 10h-4" />
                  </svg>
                  <span className="text-[13px] font-light tracking-wide">Award Winning Studio</span>
                  <span className="bg-[#F2EDE5] text-[#0D4A3F] rounded px-2 py-[2px] text-[10px] font-medium ml-1 uppercase tracking-wide">Est. 2018</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </header>

      {/* ═══════════════════════════════════════════
          PHILOSOPHY SECTION
          — with golden ratio animation bg
          ═══════════════════════════════════════════ */}
      <section id="philosophy" className="py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto relative z-10 bg-[#0D4A3F] overflow-hidden">
        {/* Golden Ratio spiral — live 24/7 background animation */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-[600px] h-[600px] sm:w-[700px] sm:h-[700px] lg:w-[900px] lg:h-[900px] opacity-[0.05] golden-spiral-pulse">
            <GoldenRatioSpiral className="w-full h-full golden-spiral-rotate" />
          </div>
        </div>

        {/* Architectural grid — right side */}
        <div className="absolute right-0 top-0 w-[400px] h-full pointer-events-none opacity-[0.04] hidden lg:block">
          <ArchitecturalGrid className="w-full h-full" />
        </div>

        {/* Floating annotation marks */}
        <div className="absolute top-[20%] left-[3%] float-drift opacity-[0.06] pointer-events-none hidden lg:block">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#B68C5A" strokeWidth="0.6">
            <circle cx="20" cy="20" r="8" />
            <line x1="20" y1="0" x2="20" y2="12" />
            <line x1="20" y1="28" x2="20" y2="40" />
            <line x1="0" y1="20" x2="12" y2="20" />
            <line x1="28" y1="20" x2="40" y2="20" />
          </svg>
        </div>
        <div className="absolute bottom-[25%] right-[6%] float-drift-slow opacity-[0.05] pointer-events-none hidden lg:block">
          <svg width="60" height="20" viewBox="0 0 60 20" fill="none" stroke="#B68C5A" strokeWidth="0.6">
            <line x1="0" y1="10" x2="60" y2="10" />
            <line x1="0" y1="4" x2="0" y2="16" />
            <line x1="60" y1="4" x2="60" y2="16" />
            <text x="30" y="7" textAnchor="middle" fill="#B68C5A" fontSize="5" fontFamily="system-ui">1.618</text>
          </svg>
        </div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-start relative z-10">
          <ScrollReveal className="md:w-1/3">
            <span className="text-[12px] tracking-[0.2em] uppercase text-[#B68C5A] font-medium">
              01. Philosophy
            </span>
          </ScrollReveal>

          <ScrollReveal className="md:w-2/3" delay={100}>
            <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.3] font-light text-[#F2EDE5] max-w-[700px]">
              We believe that true luxury is quiet. It is found in the tactile quality of natural
              materials, the seamless flow of light, and the perfect calibration of space.
            </h3>

            <div className="mt-12 lg:mt-20 flex flex-col sm:flex-row gap-8">
              <div className="flex-1 border-t border-white/10 pt-6">
                <h4 className="text-[#F2EDE5] text-[14px] uppercase tracking-widest mb-3">Materiality</h4>
                <p className="text-[#D9D0C3]/80 text-[14px] leading-[1.7]">
                  Sourcing rare stones, sustainable woods, and custom patinas that age beautifully over time. Each material is chosen for its ability to deepen in character as years pass, creating spaces that grow more refined with use.
                </p>
              </div>
              <div className="flex-1 border-t border-white/10 pt-6">
                <h4 className="text-[#F2EDE5] text-[14px] uppercase tracking-widest mb-3">Proportion</h4>
                <p className="text-[#D9D0C3]/80 text-[14px] leading-[1.7]">
                  Guided by the golden ratio and classical architectural principles, we compose spaces where every dimension feels inevitable. Proportion is the invisible architecture that makes a room feel calm and complete.
                </p>
              </div>
              <div className="flex-1 border-t border-white/10 pt-6">
                <h4 className="text-[#F2EDE5] text-[14px] uppercase tracking-widest mb-3">Context</h4>
                <p className="text-[#D9D0C3]/80 text-[14px] leading-[1.7]">
                  Honoring the architectural heritage of every site while introducing modern, breathable interventions that respect history without being constrained by it.
                </p>
              </div>
            </div>

            {/* Interior image under philosophy */}
            <div className="mt-16 lg:mt-24 relative rounded-[16px] overflow-hidden group img-zoom-hover">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1400"
                alt="Refined interior with natural light"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D4A3F]/40 to-transparent" />
              {/* Architectural corner marks on image */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#B68C5A]/30" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[#B68C5A]/30" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-[#B68C5A]/30" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#B68C5A]/30" />
              {/* Caption */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F2EDE5]/80">Private Residence, Kensington</span>
                <span className="text-[11px] text-[#B68C5A]/60">2024</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PROCESS SECTION
          ═══════════════════════════════════════════ */}
      <section id="process" className="py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto relative z-10 bg-[#0D4A3F] overflow-hidden">
        {/* Background architectural lines */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="archGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#B68C5A" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#archGrid)" />
          </svg>
        </div>

        <div className="relative z-10">
          <ScrollReveal>
            <span className="text-[12px] tracking-[0.2em] uppercase text-[#B68C5A] font-medium block mb-4">
              02. Process
            </span>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-light tracking-tight text-[#F2EDE5] mb-6 max-w-[500px]">
              From vision to dwelling.
            </h2>
            <p className="text-[#D9D0C3]/70 text-[15px] leading-[1.6] max-w-[420px] mb-16 lg:mb-24">
              Every project follows a deliberate creative journey — a rhythm of listening, conceiving, refining, and delivering that ensures nothing is left to chance.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 100}>
                <div className="group relative">
                  {/* Step number with golden accent */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-[36px] font-light text-[#B68C5A]/30 leading-none">{step.num}</span>
                    <div className="h-[1px] flex-1 bg-white/10 group-hover:bg-[#B68C5A]/30 transition-colors duration-500" />
                  </div>
                  <h3 className="text-[20px] font-light text-[#F2EDE5] mb-3 tracking-tight">{step.title}</h3>
                  <p className="text-[#D9D0C3]/70 text-[14px] leading-[1.7]">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CINEMATIC IMAGE BREAK
          ═══════════════════════════════════════════ */}
      <ScrollReveal className="w-full h-[60vh] md:h-[80vh] relative overflow-hidden">
        <img
          ref={parallaxRef}
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2400"
          alt="Luxury architectural interior"
          className="absolute inset-0 w-full h-full object-cover origin-bottom scale-105"
          style={{ transform: 'translateY(0) scale(1.05)' }}
        />
        <div className="absolute inset-0 bg-black/20" />
        {/* Golden ratio annotation on image */}
        <div className="absolute bottom-8 right-8 opacity-[0.15] pointer-events-none hidden lg:block float-drift-slow">
          <GoldenRatioSpiral className="w-40 h-40" />
        </div>
      </ScrollReveal>

      {/* ═══════════════════════════════════════════
          SELECTED WORKS — BENTO GRID
          ═══════════════════════════════════════════ */}
      <section id="projects" className="py-24 sm:py-32 lg:py-40 bg-[#F2EDE5] text-[#0D4A3F] rounded-t-[40px] -mt-10 relative z-20">
        <div className="px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 lg:mb-24">
            <ScrollReveal>
              <span className="text-[12px] tracking-[0.2em] uppercase text-[#B68C5A] font-medium block mb-4">03. Selected Works</span>
              <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-[-0.03em] font-light">Archive</h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <p className="text-[15px] max-w-[300px] text-[#0D4A3F]/70 mb-2 hidden md:block">
                A curated selection of residential spaces designed for living.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]">
            {BENTO_PROJECTS.map((project, i) => (
              <ScrollReveal key={project.title} className={`group relative overflow-hidden rounded-[16px] ${project.span} img-zoom-hover bg-[#E8E2D6]`} delay={i * 100}>
                <a href="#" className="block w-full h-full">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 transition-opacity duration-700 opacity-0 group-hover:opacity-100 ${project.large ? 'bg-gradient-to-t from-black/60 via-black/10 to-transparent' : project.span.includes('col-span-3') ? 'bg-gradient-to-r from-black/60 via-black/20 to-transparent' : 'bg-black/40'}`} />
                  {project.large ? (
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                      <span className="text-[11px] uppercase tracking-[0.2em] mb-2 block">{project.location}</span>
                      <h3 className="text-3xl md:text-4xl font-light tracking-tight">{project.title}</h3>
                    </div>
                  ) : project.span.includes('col-span-3') ? (
                    <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-8 md:p-16 text-white translate-x-[-20px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                      <span className="text-[11px] uppercase tracking-[0.2em] mb-2">{project.location}</span>
                      <h3 className="text-3xl md:text-5xl font-light tracking-tight">{project.title}</h3>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col justify-center items-center text-white scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-out text-center p-6">
                      <span className="text-[11px] uppercase tracking-[0.2em] mb-2">{project.location}</span>
                      <h3 className="text-xl font-light">{project.title}</h3>
                    </div>
                  )}
                </a>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-16 flex justify-center">
            <a href="#" className="text-[#0D4A3F] border-b border-[#0D4A3F] pb-1 text-[13px] uppercase tracking-widest hover:text-[#B68C5A] hover:border-[#B68C5A] transition-colors duration-300">
              View Complete Archive
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MATERIALS PALETTE
          ═══════════════════════════════════════════ */}
      <section id="materials" className="py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto bg-[#08382F] text-[#F2EDE5] relative overflow-hidden">
        {/* Subtle grid pattern bg */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="matGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="0.5" fill="#B68C5A" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#matGrid)" />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-start mb-16 lg:mb-24">
            <ScrollReveal className="md:w-1/3">
              <span className="text-[12px] tracking-[0.2em] uppercase text-[#B68C5A] font-medium block mb-4">
                04. Materials
              </span>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-light tracking-tight">
                Tactile palettes.
              </h2>
            </ScrollReveal>
            <ScrollReveal className="md:w-2/3" delay={100}>
              <p className="text-[#D9D0C3]/70 text-[15px] leading-[1.6] max-w-[500px]">
                Every project begins with material selection. We source from quarries, forests, and ateliers across Europe, choosing surfaces that will age with grace and reward the touch.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MATERIALS.map((mat, i) => (
              <ScrollReveal key={mat.name} delay={i * 80}>
                <div className="group cursor-pointer">
                  <div
                    className="aspect-square rounded-[12px] mb-3 transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)] relative overflow-hidden"
                    style={{ backgroundColor: mat.color }}
                  >
                    {/* Inner accent gradient */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `linear-gradient(135deg, transparent 40%, ${mat.accent}40 100%)` }}
                    />
                    {/* Corner mark */}
                    <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#0D4A3F]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <span className="text-[12px] tracking-wide text-[#D9D0C3]/80 group-hover:text-[#F2EDE5] transition-colors duration-300">
                    {mat.name}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STATS SECTION
          ═══════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto bg-[#0D4A3F] relative z-10">
        {/* Architectural divider line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#B68C5A]/20 to-transparent mb-20" />

        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {STATS.map((stat) => (
              <StatCounter key={stat.label} value={parseInt(stat.value)} label={stat.label} />
            ))}
          </div>
        </ScrollReveal>

        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#B68C5A]/20 to-transparent mt-20" />
      </section>

      {/* ═══════════════════════════════════════════
          EXPERTISE SECTION
          ═══════════════════════════════════════════ */}
      <section id="expertise" className="py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto text-[#F2EDE5] relative overflow-hidden">
        {/* Floating golden spiral */}
        <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none opacity-[0.03] golden-spiral-pulse hidden lg:block">
          <GoldenRatioSpiral className="w-full h-full golden-spiral-rotate" />
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 relative z-10">
          <ScrollReveal className="lg:w-1/3 lg:sticky lg:top-32">
            <span className="text-[12px] tracking-[0.2em] uppercase text-[#B68C5A] font-medium block mb-6">05. Expertise</span>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-light tracking-tight mb-6">
              End-to-end spatial curation.
            </h2>
            <p className="text-[#D9D0C3]/70 text-[15px] leading-[1.6] max-w-[320px]">
              From foundational architecture to the final layer of styling, we manage every facet of the design journey.
            </p>
          </ScrollReveal>

          <ScrollReveal className="lg:w-3/5 w-full" delay={100}>
            {EXPERTISE_ITEMS.map((item) => (
              <div key={item} className="border-t border-white/10 group cursor-pointer">
                <div className="py-8 flex items-center justify-between transition-colors duration-500 group-hover:text-[#B68C5A]">
                  <h3 className="text-2xl md:text-3xl font-light tracking-tight">{item}</h3>
                  <span className="text-lg font-light opacity-50">+</span>
                </div>
              </div>
            ))}
            <div className="border-t border-white/10" />
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TESTIMONIAL SECTION
          ═══════════════════════════════════════════ */}
      <section className="py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto bg-[#08382F] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
          <div className="absolute left-[10%] top-[20%] w-32 h-32 float-drift">
            <GoldenRatioSpiral className="w-full h-full" />
          </div>
        </div>

        <div className="relative z-10 max-w-[800px] mx-auto text-center">
          <ScrollReveal>
            <span className="text-[12px] tracking-[0.2em] uppercase text-[#B68C5A] font-medium block mb-12">Testimonial</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <blockquote className="text-[clamp(1.25rem,2.5vw,2rem)] leading-[1.4] font-light text-[#F2EDE5] mb-8">
              &ldquo;Whitestone understood our home before we did. They transformed a house into a sanctuary — every room breathes with intention, every surface tells a story.&rdquo;
            </blockquote>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#B68C5A]/20 flex items-center justify-center text-[#B68C5A] text-[14px] font-light">EC</div>
              <div className="text-left">
                <div className="text-[14px] text-[#F2EDE5] font-light">Eleanor Cavendish</div>
                <div className="text-[12px] text-[#D9D0C3]/60">The Mayfair Residence</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER / CONTACT
          ═══════════════════════════════════════════ */}
      <footer id="contact" className="bg-[#08382F] pt-24 sm:pt-32 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen" style={{ background: 'radial-gradient(circle at 50% 150%, rgba(15,90,77,0.8), transparent 60%)' }} />

        {/* Golden ratio spiral in footer bg */}
        <div className="absolute right-[-100px] bottom-[-100px] w-[400px] h-[400px] pointer-events-none opacity-[0.03] hidden lg:block">
          <GoldenRatioSpiral className="w-full h-full golden-spiral-rotate" />
        </div>

        <div className="px-5 sm:px-8 lg:px-12 max-w-[1440px] mx-auto relative z-10 flex flex-col items-center text-center">
          <ScrollReveal>
            <span className="text-[12px] tracking-[0.2em] uppercase text-[#B68C5A] font-medium block mb-8">06. Contact</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="text-[clamp(3rem,8vw,8rem)] leading-[0.9] font-light text-[#F2EDE5] tracking-[-0.04em] mb-12 cursor-pointer hover:opacity-80 transition-opacity duration-500">
              Let&apos;s discuss
              <br />
              your space.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <a href="mailto:hello@whitestonestudio.com" className="inline-flex items-center gap-3 text-[#F2EDE5] border border-white/20 rounded-full px-8 py-4 hover:bg-[#F2EDE5] hover:text-[#0D4A3F] transition-colors duration-500 group mb-32">
              <span className="text-[14px] font-medium tracking-wide">hello@whitestonestudio.com</span>
              <svg className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="19" x2="19" y2="5" />
                <polyline points="9 5 19 5 19 15" />
              </svg>
            </a>
          </ScrollReveal>

          <ScrollReveal className="w-full border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[12px] text-[#F2EDE5]/50 uppercase tracking-widest">
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#F2EDE5] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#F2EDE5] transition-colors">Pinterest</a>
              <a href="#" className="hover:text-[#F2EDE5] transition-colors">LinkedIn</a>
            </div>
            <p>&copy; 2026 Whitestone Studio. All Rights Reserved.</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B68C5A] animate-pulse" />
              Based in London
            </div>
          </ScrollReveal>
        </div>
      </footer>
    </>
  )
}

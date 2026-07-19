'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowRight, Clock, Menu, X } from 'lucide-react'

// Dynamically import shader components to prevent SSR window reference errors in Next.js
const Shader = dynamic(() => import('shaders/react').then(mod => mod.Shader), { ssr: false })
const Swirl = dynamic(() => import('shaders/react').then(mod => mod.Swirl), { ssr: false })
const ChromaFlow = dynamic(() => import('shaders/react').then(mod => mod.ChromaFlow), { ssr: false })
const FlutedGlass = dynamic(() => import('shaders/react').then(mod => mod.FlutedGlass), { ssr: false })
const FilmGrain = dynamic(() => import('shaders/react').then(mod => mod.FilmGrain), { ssr: false })

export default function AxionLandingPage() {
  const [time, setTime] = useState('')
  const [mounted, setMounted] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [animateMenu, setAnimateMenu] = useState(false)

  // Live London Time
  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      const londonTime = new Date().toLocaleString('en-GB', {
        timeZone: 'Europe/London',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
      setTime(londonTime)
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Manage mobile menu mounting/animating
  const handleOpenMenu = () => {
    setIsMenuOpen(true)
    setTimeout(() => setAnimateMenu(true), 10)
  }

  const handleCloseMenu = () => {
    setAnimateMenu(false)
    setTimeout(() => setIsMenuOpen(false), 500)
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 antialiased selection:bg-gray-900 selection:text-white">
      {/* SECTION 1: HERO */}
      <section className="relative h-screen w-full bg-[#EFEFEF] overflow-hidden flex flex-col justify-between">
        {/* Animated Shader Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none w-full h-full">
          <Shader className="w-full h-full">
            <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
            <ChromaFlow
              baseColor="#ffffff"
              downColor="#ff5f03"
              leftColor="#ff5f03"
              rightColor="#ff5f03"
              upColor="#ff5f03"
              momentum={13}
              radius={3.5}
            />
            <FlutedGlass
              aberration={0.61}
              angle={31}
              frequency={8}
              highlight={0.12}
              highlightSoftness={0}
              lightAngle={-90}
              refraction={4}
              shape="rounded"
              softness={1}
              speed={0.15}
            />
            <FilmGrain strength={0.05} />
          </Shader>
        </div>

        {/* Navigation */}
        <nav className="relative z-20 w-full max-w-[1440px] mx-auto p-2 sm:p-3 mt-2 sm:mt-4 px-5 sm:px-8 lg:px-12">
          <div className="bg-white rounded-full p-[5px] flex items-center justify-between shadow-sm">
            {/* LEFT */}
            <div className="flex items-center gap-3 sm:gap-4 pl-1.5 sm:pl-2">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-900 rounded-full flex items-center justify-center">
                <span className="text-white text-[10px] sm:text-[11px] font-bold tracking-tight">AX</span>
              </div>
              <div className="hidden md:flex items-center gap-6">
                <a href="#projects" className="text-[14px] text-gray-900 hover:text-gray-500 transition-colors duration-300 font-medium font-semibold">Projects</a>
                <a href="#studio" className="text-[14px] text-gray-900 hover:text-gray-500 transition-colors duration-300 font-medium font-semibold">Studio</a>
                <a href="#journal" className="text-[14px] text-gray-900 hover:text-gray-500 transition-colors duration-300 font-medium font-semibold">Journal</a>
                <a href="#connect" className="text-[14px] text-gray-900 hover:text-gray-500 transition-colors duration-300 font-medium font-semibold">Connect</a>
              </div>
            </div>

            {/* RIGHT */}
            <div className="hidden md:flex items-center gap-6 pr-1.5">
              <span className="hidden lg:inline text-[13px] text-gray-600 font-medium font-semibold">Taking on projects for Q1 2026</span>
              <div className="flex items-center gap-1.5 text-gray-600 font-medium font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-[13px]">{mounted ? time : '--:--'} in London</span>
              </div>
              
              {/* CTA Button with Hover Text Roll */}
              <button className="group relative bg-gray-900 text-white text-[13px] font-medium rounded-full pl-5 pr-2 py-2 flex items-center gap-2 cursor-pointer transition-all duration-300">
                <div className="overflow-hidden h-[20px] flex flex-col">
                  <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">Book a strategy call</span>
                  <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">Book a strategy call</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 text-gray-900 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45" />
                </div>
              </button>
            </div>

            {/* MOBILE TOGGLE */}
            <button
              onClick={handleOpenMenu}
              className="md:hidden w-9 h-9 sm:w-10 sm:h-10 bg-gray-900 rounded-full flex items-center justify-center text-white cursor-pointer mr-1"
            >
              <Menu className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div
            className={`fixed inset-0 z-50 bg-black/60 flex flex-col justify-end md:hidden transition-opacity duration-500 ${
              animateMenu ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Backdrop click to close */}
            <div className="absolute inset-0 -z-10" onClick={handleCloseMenu} />
            
            {/* Bottom Sheet */}
            <div
              className={`bg-white rounded-2xl mx-3 mb-3 p-6 pb-8 flex flex-col gap-6 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                animateMenu ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 rounded-full text-[13px] text-gray-600 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{mounted ? time : '--:--'} in London</span>
                </div>
                <button
                  onClick={handleCloseMenu}
                  className="w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-3 mt-4 pl-1">
                <a href="#projects" onClick={handleCloseMenu} className="text-[28px] sm:text-[32px] font-medium text-gray-900 hover:text-gray-500 transition-colors">Projects</a>
                <a href="#studio" onClick={handleCloseMenu} className="text-[28px] sm:text-[32px] font-medium text-gray-900 hover:text-gray-500 transition-colors">Studio</a>
                <a href="#journal" onClick={handleCloseMenu} className="text-[28px] sm:text-[32px] font-medium text-gray-900 hover:text-gray-500 transition-colors">Journal</a>
                <a href="#connect" onClick={handleCloseMenu} className="text-[28px] sm:text-[32px] font-medium text-gray-900 hover:text-gray-500 transition-colors">Connect</a>
              </div>

              {/* Start a project Button */}
              <button className="group w-full bg-[#F26522] hover:bg-[#e05a1a] text-white text-[14px] font-medium rounded-full pl-6 pr-2 py-3 flex items-center justify-between transition-all duration-300 mt-4 cursor-pointer">
                <span className="font-semibold">Start a project</span>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-[#F26522] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45" />
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16 lg:pb-20 flex-1 flex flex-col justify-end">
          <span className="text-[13px] sm:text-[14px] text-gray-900 tracking-wide font-semibold mb-5 sm:mb-8 uppercase">Axion Studio</span>
          
          <h1 className="text-[clamp(1.75rem,7vw,4.2rem)] sm:text-[clamp(2.5rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900">
            We craft digital experiences<br className="hidden sm:block" /><span className="sm:hidden"> </span>for brands ready to dominate<br className="hidden sm:block" /><span className="sm:hidden"> </span>their category online.
          </h1>

          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5">
            {/* Orange Button with Hover Text Roll */}
            <button className="group relative bg-[#F26522] hover:bg-[#e05a1a] text-white text-[13px] sm:text-[14px] font-medium rounded-full pl-5 sm:pl-6 pr-2 py-2 flex items-center justify-between sm:justify-start gap-3 cursor-pointer transition-all duration-300 w-full sm:w-auto">
              <div className="overflow-hidden h-[20px] flex flex-col">
                <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">Start a project</span>
                <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">Start a project</span>
              </div>
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4 text-[#F26522] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45" />
              </div>
            </button>

            {/* Partner Badge */}
            <div className="bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow duration-300 rounded-[4px] px-3.5 py-2 sm:py-2.5 flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto justify-center sm:justify-start">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-[#E8704E]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                <path d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z"/>
              </svg>
              <span className="text-[13px] sm:text-[14px] font-semibold text-gray-900">Certified Partner</span>
              <span className="text-[10px] sm:text-[11px] bg-gray-900 text-white px-1.5 sm:px-2 py-0.5 rounded font-bold">Featured</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT */}
      <section id="studio" className="bg-white pt-16 sm:pt-20 lg:pt-32 pb-12 sm:pb-16 lg:pb-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Badge row */}
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-[12px] font-semibold flex items-center justify-center">
              1
            </div>
            <span className="text-[12px] sm:text-[13px] font-medium border border-gray-200 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
              Introducing Axion
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[clamp(1.5rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-gray-900 mb-12 sm:mb-16 lg:mb-28">
            Strategy-led creatives, delivering<br className="hidden sm:block" /><span className="sm:hidden"> </span>results in digital and beyond.
          </h2>

          {/* DESKTOP CONTENT AREA (hidden on mobile/tablet) */}
          <div className="hidden lg:grid grid-cols-[26%_1fr_48%] items-end gap-6 xl:gap-8">
            {/* Left Column (Small Image) */}
            <div className="w-full">
              <img
                src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85"
                alt="Introducing Axion small showcase"
                className="w-full aspect-[438/346] rounded-2xl object-cover shadow-sm"
              />
            </div>

            {/* Center Column (Paragraph & Button) */}
            <div className="self-start flex flex-col items-end text-right justify-between h-full py-2 pl-4 pr-6">
              <p className="text-[16px] xl:text-[18px] leading-[1.65] font-medium text-gray-900 whitespace-nowrap">
                Through research, creative thinking<br />and iteration we help growing brands<br />realize their digital full potential.
              </p>
              <button className="group relative bg-[#F26522] hover:bg-[#e05a1a] text-white text-[13px] sm:text-[14px] font-medium rounded-full pl-5 sm:pl-6 pr-2 py-2 flex items-center gap-2 cursor-pointer transition-all duration-300 mt-8">
                <div className="overflow-hidden h-[20px] flex flex-col text-left">
                  <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">About our studio</span>
                  <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">About our studio</span>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-[#F26522] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45" />
                </div>
              </button>
            </div>

            {/* Right Column (Large Image) */}
            <div className="w-full">
              <img
                src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85"
                alt="Introducing Axion large showcase"
                className="w-full aspect-[3/2] rounded-2xl object-cover shadow-sm"
              />
            </div>
          </div>

          {/* MOBILE/TABLET CONTENT AREA (hidden on desktop) */}
          <div className="lg:hidden flex flex-col gap-8">
            <div className="flex flex-col items-start gap-4">
              <p className="text-[15px] sm:text-[17px] leading-[1.6] font-medium text-gray-900">
                Through research, creative thinking and iteration we help growing brands realize their digital full potential.
              </p>
              <button className="group relative bg-[#F26522] hover:bg-[#e05a1a] text-white text-[13px] sm:text-[14px] font-medium rounded-full pl-5 sm:pl-6 pr-2 py-2 flex items-center gap-2 cursor-pointer transition-all duration-300">
                <div className="overflow-hidden h-[20px] flex flex-col">
                  <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">About our studio</span>
                  <span className="h-[20px] flex items-center transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-translate-y-full">About our studio</span>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-[#F26522] transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:-rotate-45" />
                </div>
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
              <img
                src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090123_74be96d4-9c1b-40cf-932a-96f4f4babed3.png&w=1280&q=85"
                alt="Introducing Axion small showcase"
                className="w-full sm:w-[45%] aspect-[438/346] rounded-xl sm:rounded-2xl object-cover shadow-sm"
              />
              <img
                src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260516_090133_c157d30b-a99a-4477-bec1-a446149ec3f2.png&w=1280&q=85"
                alt="Introducing Axion large showcase"
                className="w-full sm:w-[55%] aspect-[900/600] rounded-xl sm:rounded-2xl object-cover shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CASE STUDIES */}
      <section id="projects" className="bg-[#F5F5F5] pt-16 sm:pt-20 lg:pt-28 pb-16 sm:pb-20 lg:pb-28">
        <div className="max-w-[1440px] mx-auto">
          {/* Badge row */}
          <div className="flex items-center gap-3 mb-6 sm:mb-8 px-5 sm:px-8 lg:px-12">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-900 text-white text-[11px] sm:text-[12px] font-semibold flex items-center justify-center">
              2
            </div>
            <span className="text-[12px] sm:text-[13px] font-medium border border-gray-300 rounded-full px-3 sm:px-4 py-1 sm:py-1.5">
              Featured client work
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[clamp(1.75rem,7vw,4.2rem)] sm:text-[clamp(2.5rem,5vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.03em] text-gray-900 mb-10 sm:mb-14 lg:mb-16 px-5 sm:px-8 lg:px-12">
            Our projects
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7 px-5 sm:px-8 lg:px-12">
            {/* Card 1 (Narrativ) */}
            <div className="flex flex-col">
              <div className="aspect-[329/246] rounded-2xl overflow-hidden bg-[#1a1d2e] relative group cursor-pointer shadow-sm">
                <video
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_122702_390f5305-8719-41d5-ae80-d23ab3796c28.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Expanding White Hover Button */}
                <div className="absolute bottom-4 left-4 h-9 bg-white rounded-full flex items-center px-2.5 overflow-hidden transition-all duration-300 ease-in-out w-9 group-hover:w-[148px] gap-2 shadow-md">
                  <div className="flex items-center justify-center shrink-0 w-4 h-4">
                    {/* Link Icon drawn manually with 2 arc paths */}
                    <svg
                      className="w-3.5 h-3.5 text-gray-900 transition-transform duration-300 -rotate-45 group-hover:rotate-0"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </div>
                  <span className="text-[13px] font-semibold text-gray-900 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    Learn more
                  </span>
                </div>
              </div>
              <p className="text-[13px] sm:text-[14px] text-gray-600 mt-4 leading-relaxed font-medium">
                Winner of Site of the Month 2025 - an interactive 3D showcase driving record engagement
              </p>
              <h3 className="text-[14px] sm:text-[15px] font-bold text-gray-900 mt-1 uppercase tracking-tight">
                Narrativ
              </h3>
            </div>

            {/* Card 2 (Luminar) */}
            <div className="flex flex-col">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#6b6b6b] relative group cursor-pointer shadow-sm">
                <video
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260516_123323_f909c2b8-ff6c-4edf-882b-8ebcdbe389b5.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Expanding Dark Hover Button */}
                <div className="absolute bottom-4 left-4 h-9 bg-gray-900 rounded-full flex items-center px-2.5 overflow-hidden transition-all duration-300 ease-in-out w-9 group-hover:w-[168px] gap-2 shadow-md text-white">
                  <div className="flex items-center justify-center shrink-0 w-4 h-4">
                    <ArrowRight className="w-3.5 h-3.5 text-white transition-transform duration-300 -rotate-45 group-hover:rotate-0" />
                  </div>
                  <span className="text-[13px] font-semibold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    View case study
                  </span>
                </div>
              </div>
              <p className="text-[13px] sm:text-[14px] text-gray-600 mt-4 leading-relaxed font-medium">
                Transforming a dated platform into a conversion-focused brand experience
              </p>
              <h3 className="text-[14px] sm:text-[15px] font-bold text-gray-900 mt-1 uppercase tracking-tight">
                Luminar
              </h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

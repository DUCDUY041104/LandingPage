import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Compass, Zap, BatteryCharging, ShieldCheck, Bike, Flame, Award, Wrench, PhoneCall } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Navbar from './Navbar';
import { store } from '../data/products';

export default function Hero({ 
  activeCategory, 
  onSelectCategory, 
  onOpenCart, 
  onOpenSearch, 
  cartCount 
}) {
  const videoRef = useRef(null);
  const heroContainerRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);
  const badgeLeftRef = useRef(null);
  const badgeRightRef = useRef(null);
  const ctaButtonsRef = useRef(null);
  const quickCategoriesRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.4;
    }
  }, []);

  // GSAP Entrance & Synchronized Text Reveal Animation
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial state: hide elements for reveal
    gsap.set([headlineRef.current, subheadlineRef.current, ctaButtonsRef.current, quickCategoriesRef.current], { opacity: 0, y: 40 });
    gsap.set([badgeLeftRef.current, badgeRightRef.current], { opacity: 0, scale: 0.85 });
    gsap.set(heroContainerRef.current, { scale: 0.98, opacity: 0 });

    // Step 1: Hero container entrance
    tl.to(heroContainerRef.current, {
      scale: 1,
      opacity: 1,
      duration: 1.1,
      ease: 'power4.out'
    });

    // Step 2: Synchronized Text Reveal
    tl.to(headlineRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.9,
    }, '-=0.6');

    tl.to(subheadlineRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, '-=0.5');

    // Step 3: Quick Category Selector Tabs
    tl.to(quickCategoriesRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, '-=0.5');

    // Step 4: Parallax badges and action buttons
    tl.to([badgeLeftRef.current, badgeRightRef.current], {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.5)'
    }, '-=0.4');

    tl.to(ctaButtonsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, '-=0.5');
  }, { scope: heroContainerRef });

  const scrollToExplore = (cat = 'all') => {
    if (onSelectCategory) onSelectCategory(cat);
    const section = document.getElementById('explore-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <div 
      ref={heroContainerRef}
      className="w-full min-h-[720px] md:h-[calc(100vh-2.5rem)] md:min-h-[700px] md:max-h-[940px] bg-[#7bb5cc] rounded-[36px] md:rounded-[44px] overflow-hidden shadow-2xl ring-1 ring-black/5 relative flex flex-col items-center justify-center transition-all duration-500 transform-gpu py-20 md:py-0"
    >
      
      {/* 1. Navigation Bar */}
      <Navbar 
        activeCategory={activeCategory} 
        onSelectCategory={onSelectCategory}
        onOpenCart={onOpenCart}
        onOpenSearch={onOpenSearch}
        cartCount={cartCount}
      />

      {/* Subtle background gradients and glow */}
      <div className="absolute top-0 left-0 w-full h-2/3 bg-gradient-to-b from-white/25 via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/30 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-wander-orange/30 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-emerald-400/25 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '10s' }} />

      {/* 2. Background Video with Deep Contrast Mask */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none z-0 opacity-45">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full md:w-auto min-w-[900px] max-w-none md:max-w-[1500px] scale-105 transition-transform duration-1000"
          style={{
            maskImage: 'radial-gradient(65% 100% at bottom, black 15%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(65% 100% at bottom, black 15%, transparent 90%)'
          }}
        >
          <source 
            src="https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/travel_hike_bg_video_1.mp4" 
            type="video/mp4" 
          />
        </video>
      </div>

      {/* Floating Value Badges (Desktop & Large Tablet only) */}
      <div 
        ref={badgeLeftRef}
        className="absolute top-1/4 left-6 md:left-14 z-20 hidden xl:flex flex-col gap-2 p-4.5 rounded-3xl glass-promax animate-float-slow max-w-xs pointer-events-none shadow-2xl border border-white/70"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-800 flex items-center justify-center font-bold shadow-inner shrink-0">
            <Award size={24} className="text-emerald-700" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-wander-dark/60 block">Chính Sách Cam Kết</span>
            <span className="text-sm font-outfit font-bold text-wander-dark block leading-snug">{store.policy.warranty}</span>
            <span className="text-[11px] text-emerald-700 font-semibold block mt-0.5">✔ {store.policy.delivery}</span>
          </div>
        </div>
      </div>

      <div 
        ref={badgeRightRef}
        className="absolute top-1/3 right-6 md:right-14 z-20 hidden xl:flex flex-col gap-2 p-4.5 rounded-3xl glass-promax animate-float-medium max-w-xs pointer-events-none shadow-2xl border border-white/70"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-wander-orange/20 text-wander-orange flex items-center justify-center font-bold shadow-inner shrink-0">
            <Wrench size={24} className="text-wander-orange" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-wander-dark/60 block">Dịch Vụ Hậu Mãi VIP</span>
            <span className="text-sm font-outfit font-bold text-wander-dark block leading-snug">{store.policy.support}</span>
            <span className="text-[11px] text-wander-orange font-semibold block mt-0.5">✔ Miễn phí bảo dưỡng 2 năm</span>
          </div>
        </div>
      </div>

      {/* Centered Content Alignment */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-4xl sm:-mt-6 md:-mt-10 select-none pointer-events-auto">
        
        {/* Eyebrow Text */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-promax mb-6 shadow-md hover:scale-105 transition-transform duration-300 border border-white/60">
          <Zap className="w-4 h-4 text-wander-orange fill-wander-orange animate-pulse" />
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-wander-dark font-inter">
            {store.name} • {store.slogan}
          </span>
        </div>

        {/* Main Headline */}
        <div className="overflow-hidden mb-5">
          <h1 
            ref={headlineRef}
            className="text-4xl sm:text-6xl md:text-7xl font-outfit font-bold leading-[1.08] tracking-tight text-wander-dark text-balance drop-shadow-sm"
          >
            Xe Điện Chính Hãng DiBao & LTB Bike.
          </h1>
        </div>

        {/* Subheadline */}
        <div className="overflow-hidden mb-8">
          <p 
            ref={subheadlineRef}
            className="text-base sm:text-xl max-w-2xl mx-auto text-[#2a3b45]/90 font-inter font-normal leading-relaxed text-pretty drop-shadow-2xs px-2"
          >
            {store.description}
          </p>
        </div>

        {/* Quick Explorer Switcher right in Hero */}
        <div ref={quickCategoriesRef} className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-9">
          <button
            onClick={() => scrollToExplore('Xe điện Vespa')}
            className="px-4.5 py-2.5 rounded-2xl bg-white/85 hover:bg-white text-wander-dark hover:text-wander-orange font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer border border-white/60"
          >
            <Flame size={18} className="text-red-500" />
            <span>Xe Điện Vespa</span>
          </button>
          <button
            onClick={() => scrollToExplore('Xe điện Xmen')}
            className="px-4.5 py-2.5 rounded-2xl bg-white/85 hover:bg-white text-wander-dark hover:text-wander-blue font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer border border-white/60"
          >
            <Bike size={18} className="text-wander-blue" />
            <span>Xe Điện Xmen</span>
          </button>
          <button
            onClick={() => scrollToExplore('Xe điện')}
            className="px-4.5 py-2.5 rounded-2xl bg-white/85 hover:bg-white text-wander-dark hover:text-emerald-700 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer border border-white/60"
          >
            <Zap size={18} className="text-emerald-600" />
            <span>Xe Điện Học Sinh</span>
          </button>
          <button
            onClick={() => scrollToExplore('services')}
            className="px-4.5 py-2.5 rounded-2xl bg-white/85 hover:bg-white text-wander-dark hover:text-wander-orange font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer border border-white/60"
          >
            <Wrench size={18} className="text-wander-orange" />
            <span>6 Dịch Vụ Hậu Mãi</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div ref={ctaButtonsRef} className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <button
            onClick={() => scrollToExplore('all')}
            className="bg-white/95 backdrop-blur-md border-2 border-wander-dark/80 text-wander-dark uppercase tracking-wide text-xs sm:text-sm font-bold px-7 sm:px-8 py-4 rounded-full hover:bg-wander-dark hover:text-white transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer flex items-center gap-3 group transform hover:-translate-y-1"
          >
            <span>Khám Phá Tất Cả Dòng Xe</span>
            <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300 text-wander-orange group-hover:text-wander-orange" />
          </button>

          <a
            href={`tel:${store.phone}`}
            className="btn-depth-orange text-white uppercase tracking-wide text-xs sm:text-sm font-bold px-7 sm:px-8 py-4 rounded-full transition-all duration-300 cursor-pointer flex items-center gap-2.5 shadow-xl hover:scale-105"
          >
            <PhoneCall size={18} className="animate-pulse" />
            <span>Gọi Tư Vấn: {store.phone}</span>
          </a>
        </div>
      </div>

      {/* 3. "Shop Now" Inverted Cutout (Bottom Right - Hidden on extra small screens for clean mobile space) */}
      <div className="hidden sm:block absolute bottom-0 right-0 z-30 bg-[#f3efe8] rounded-tl-[44px] pt-7 sm:pt-8 pl-8 sm:pl-10 pb-7 sm:pb-8 pr-8 sm:pr-10 shadow-[-10px_-10px_30px_rgba(0,0,0,0.05)] border-t border-l border-white/60">
        
        {/* Corner 1 (top junction) */}
        <div 
          className="absolute bottom-full right-0 w-11 h-11 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 0 0, transparent 44px, #f3efe8 44px)'
          }}
        />

        {/* Corner 2 (left junction) */}
        <div 
          className="absolute bottom-0 right-full w-11 h-11 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 0 0, transparent 44px, #f3efe8 44px)'
          }}
        />

        {/* Button & Text inside Cutout */}
        <div 
          onClick={() => {
            const el = document.getElementById('store-manager-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            else scrollToExplore('all');
          }}
          className="flex items-center gap-4 cursor-pointer group select-none"
        >
          <div className="flex flex-col text-left">
            <span className="text-wander-dark font-outfit text-base sm:text-lg font-bold group-hover:text-wander-orange transition-colors duration-200 leading-tight">
              Showroom Nam Định
            </span>
            <span className="text-[#2a3b45]/60 text-xs font-inter group-hover:text-[#2a3b45]/90 transition-colors duration-200">
              {store.address} &gt;
            </span>
          </div>
          <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-wander-orange/15 group-hover:bg-wander-orange flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-md group-hover:shadow-lg group-hover:shadow-orange-500/30 shrink-0">
            <ArrowUpRight className="w-6 h-6 text-wander-dark group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
          </div>
        </div>

      </div>

    </div>
  );
}

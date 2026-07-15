import React, { useState } from 'react';
import { Mountain, Search, ShoppingCart, Menu, X, ArrowRight, Zap, ShieldCheck, PhoneCall } from 'lucide-react';
import { store } from '../data/products';

export default function Navbar({ 
  activeCategory, 
  onSelectCategory, 
  onOpenCart, 
  onOpenSearch, 
  cartCount = 0 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Tất Cả Xe Điện', id: 'all' },
    { name: 'Xe Điện Vespa', id: 'Xe điện Vespa' },
    { name: 'Xe Điện Xmen', id: 'Xe điện Xmen' },
    { name: 'Xe Điện Học Sinh', id: 'Xe điện' },
    { name: 'Dịch Vụ Hậu Mãi', id: 'services', isService: true },
    { name: 'Showroom Live', id: 'interactive-showroom' },
    { name: 'Cửa Hàng Nam Định', id: 'store-manager' },
  ];

  const handleLinkClick = (id) => {
    onSelectCategory(id);
    setMobileMenuOpen(false);
    if (id === 'interactive-showroom') {
      const el = document.getElementById('interactive-showroom');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (id === 'store-manager') {
      const el = document.getElementById('store-manager-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (id === 'services') {
      const el = document.getElementById('explore-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const catalogEl = document.getElementById('explore-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="absolute top-4 left-4 right-4 md:left-8 md:right-8 z-50 px-6 py-4 lg:px-10 w-auto flex items-center justify-between select-none glass-promax rounded-full shadow-lg transition-all duration-300 hover:shadow-xl border border-white/40">
        {/* Logo (Left) */}
        <div 
          onClick={() => {
            onSelectCategory('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative p-2 rounded-xl bg-white/40 group-hover:bg-wander-orange group-hover:text-white transition-all duration-300 shadow-2xs">
            <Mountain size={24} className="text-wander-dark group-hover:text-white transition-colors duration-200" />
            <Zap size={14} className="absolute -top-1 -right-1 text-wander-orange fill-wander-orange group-hover:text-white group-hover:fill-white animate-bounce" />
          </div>
          <div className="flex flex-col text-left leading-tight">
            <span className="font-outfit font-bold text-xl uppercase tracking-wider text-wander-dark group-hover:text-wander-orange transition-colors duration-200">
              THẾ QUỲNH <span className="text-wander-orange font-normal">EV</span>
            </span>
            <span className="text-[10px] font-inter text-wander-text/70 uppercase tracking-widest hidden sm:block">
              {store.slogan}
            </span>
          </div>
        </div>

        {/* Links (Center) */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5">
          {navLinks.map((link) => {
            const isActive = activeCategory === link.id;
            const isService = link.isService;
            const isSpecial = link.id === 'interactive-showroom' || link.id === 'store-manager';
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-inter font-medium transition-all duration-300 cursor-pointer relative py-1.5 px-3 rounded-full ${
                  isService 
                    ? 'text-emerald-700 hover:text-white hover:bg-emerald-600 font-semibold shadow-2xs' 
                    : isSpecial
                      ? 'text-wander-dark font-semibold bg-white/50 border border-white/60 hover:bg-wander-dark hover:text-white shadow-2xs hover:shadow-md'
                      : isActive 
                        ? 'text-white bg-wander-orange font-semibold shadow-md shadow-orange-500/30 scale-105' 
                        : 'text-wander-dark/90 hover:text-wander-orange hover:bg-white/40'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Icons (Right) */}
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href={`tel:${store.phone}`}
            className="text-white bg-gradient-to-r from-red-600 to-wander-orange hover:opacity-95 transition-all duration-300 cursor-pointer py-2 px-4 hidden sm:flex items-center gap-2 rounded-full border border-white/60 text-xs font-bold shadow-md hover:scale-105"
            aria-label="Hotline tư vấn"
            title={`Hotline: ${store.phone}`}
          >
            <PhoneCall size={15} className="animate-pulse" />
            <span>Hotline: {store.phone}</span>
          </a>

          <button
            onClick={onOpenSearch}
            className="text-wander-dark hover:text-white hover:bg-wander-orange transition-all duration-300 cursor-pointer p-2.5 rounded-full bg-white/40 border border-white/50 shadow-2xs hover:shadow-md"
            aria-label="Tìm Kiếm Xe Điện & Phụ Kiện"
            title="Tìm kiếm xe điện"
          >
            <Search size={20} />
          </button>

          <button
            onClick={onOpenCart}
            className="relative text-wander-dark hover:text-white hover:bg-wander-orange transition-all duration-300 cursor-pointer p-2.5 rounded-full bg-white/40 border border-white/50 shadow-2xs hover:shadow-md"
            aria-label="Giỏ Hàng"
            title="Giỏ xe điện"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-wander-orange text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md border-2 border-white animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-wander-dark hover:text-white hover:bg-wander-orange transition-all duration-300 cursor-pointer p-2.5 rounded-full bg-white/40 border border-white/50 shadow-2xs"
            aria-label="Mở Menu Điều Hướng"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 glass-promax-dark flex flex-col justify-between p-8 lg:hidden animate-fade-in text-white">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-wander-orange shadow-lg shadow-orange-500/30">
                <Mountain size={26} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-outfit font-bold text-xl uppercase tracking-widest text-white">
                  THẾ QUỲNH <span className="text-wander-orange font-normal">EV</span>
                </span>
                <span className="text-[11px] text-white/70 font-inter">{store.slogan}</span>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:text-wander-orange transition-colors p-2.5 rounded-full bg-white/10 border border-white/20"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col gap-3.5 my-auto overflow-y-auto max-h-[65vh] pr-2">
            <span className="text-xs uppercase tracking-widest text-wander-orange font-bold font-inter">
              Danh Mục & Trạm Bảo Hành DiBao / LTB Bike
            </span>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left text-xl font-outfit font-medium flex items-center justify-between py-3 px-4 rounded-2xl transition-all border border-white/5 ${
                  link.isService 
                    ? 'text-emerald-400 bg-emerald-500/10 font-bold border-emerald-500/30' 
                    : activeCategory === link.id 
                      ? 'text-white font-bold bg-wander-orange shadow-lg shadow-orange-500/30 translate-x-2' 
                      : 'text-white/90 hover:bg-white/10 hover:translate-x-1'
                }`}
              >
                <span>{link.name}</span>
                <ArrowRight size={20} className="opacity-60" />
              </button>
            ))}
            <a
              href={`tel:${store.phone}`}
              className="text-left text-lg font-outfit font-bold text-white bg-red-600/30 border border-red-500 flex items-center justify-between py-3 px-4 rounded-2xl mt-2"
            >
              <span>Hotline: {store.phone}</span>
              <PhoneCall size={20} className="animate-pulse text-red-400" />
            </a>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-white/70 text-sm font-inter">
            <span>© 2026 {store.name}</span>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenCart(); }} 
              className="px-5 py-2.5 rounded-full bg-wander-orange text-white font-semibold hover:bg-orange-600 flex items-center gap-2 shadow-md shadow-orange-500/30"
            >
              <span>Xem Giỏ Xe ({cartCount})</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

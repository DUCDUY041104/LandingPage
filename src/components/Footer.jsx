import React from 'react';
import { Mountain, Globe, MessageCircle, Share2, MapPin, Phone, Mail, ShieldCheck, Zap, Award, Truck, Wrench, PhoneCall } from 'lucide-react';
import { store, brands, categories } from '../data/products';

export default function Footer({ onSelectCategory }) {
  const scrollToTop = (cat = 'all') => {
    if (onSelectCategory) onSelectCategory(cat);
    const section = document.getElementById('explore-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#1f3d47] text-white pt-20 pb-12 px-6 lg:px-16 rounded-t-[44px] md:rounded-t-[56px] select-none relative overflow-hidden shadow-2xl border-t border-white/10">
      
      {/* Background Decorative Glow Blobs */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-wander-orange/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-wander-blue/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/15 relative z-10">
        
        {/* Col 1: Brand & Bio (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div>
            <div 
              onClick={() => scrollToTop('all')}
              className="flex items-center gap-3 cursor-pointer group mb-5"
            >
              <div className="p-2.5 rounded-2xl bg-wander-orange group-hover:bg-white group-hover:text-wander-orange transition-all duration-300 shadow-lg shadow-orange-500/30">
                <Mountain size={28} className="text-white group-hover:text-wander-orange transition-colors" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-outfit font-bold text-2xl uppercase tracking-wider text-white">
                  THẾ QUỲNH <span className="text-wander-orange font-normal">EV</span>
                </span>
                <span className="text-xs font-inter text-white/70 uppercase tracking-widest font-bold">
                  {store.slogan}
                </span>
              </div>
            </div>

            <p className="text-sm font-inter text-white/80 max-w-sm leading-relaxed mb-6">
              {store.description}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href={store.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="px-4 h-11 rounded-full bg-white/10 hover:bg-wander-orange hover:text-white flex items-center gap-2 justify-center transition-all duration-300 cursor-pointer border border-white/15 hover:scale-105 shadow-sm text-xs font-bold"
                aria-label="Facebook Xe Điện Thế Quỳnh"
              >
                <Globe size={16} />
                <span>Facebook</span>
              </a>
              {store.social.zalo && (
                <a
                  href={store.social.zalo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 h-11 rounded-full bg-white/10 hover:bg-blue-600 hover:text-white flex items-center gap-2 justify-center transition-all duration-300 cursor-pointer border border-white/15 hover:scale-105 shadow-sm text-xs font-bold font-mono"
                >
                  <MessageCircle size={16} />
                  <span>Zalo: {store.phone}</span>
                </a>
              )}
            </div>
          </div>

          <div className="text-xs text-white/50 font-inter pt-2">
            <span>© 2026 {store.name}. All rights reserved.</span>
          </div>
        </div>

        {/* Col 2: Brands & Categories (2 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-outfit font-bold text-lg text-white uppercase tracking-wider flex items-center gap-2">
            <Zap size={16} className="text-wander-orange fill-wander-orange" /> Dòng Xe & Thương Hiệu
          </h4>
          <ul className="space-y-3 font-inter text-sm text-white/80">
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => scrollToTop(cat.name)}
                  className="hover:text-wander-orange transition-colors duration-200 cursor-pointer flex items-center gap-2 font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-wander-orange/60" />
                  <span>{cat.name}</span>
                </button>
              </li>
            ))}
            <li className="pt-2 border-t border-white/10">
              <span className="text-xs uppercase text-white/50 font-bold block mb-2">Thương hiệu phân phối:</span>
              <div className="flex flex-wrap gap-2">
                {brands.map((b) => (
                  <span key={b.id} className="text-xs bg-white/10 px-3 py-1 rounded-full font-semibold text-emerald-300">
                    {b.name}
                  </span>
                ))}
              </div>
            </li>
          </ul>
        </div>

        {/* Col 3: Policies (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-outfit font-bold text-lg text-white uppercase tracking-wider flex items-center gap-2">
            <Award size={16} className="text-emerald-400" /> Cam Kết Bảo Hành
          </h4>
          <ul className="space-y-3.5 font-inter text-xs sm:text-sm text-white/80">
            <li className="flex items-start gap-2.5">
              <ShieldCheck size={18} className="text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>{store.policy.warranty}</strong> chính hãng DiBao & LTB</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Truck size={18} className="text-wander-blue shrink-0 mt-0.5" />
              <span><strong>{store.policy.delivery}</strong> tận nhà cho mọi đơn hàng</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Wrench size={18} className="text-wander-orange shrink-0 mt-0.5" />
              <span><strong>{store.policy.support}</strong> và cứu hộ khẩn cấp 24/7</span>
            </li>
          </ul>
        </div>

        {/* Col 4: Showroom & Hotline (3 cols) */}
        <div className="lg:col-span-3 space-y-4 bg-white/5 p-6 rounded-3xl border border-white/10">
          <h4 className="font-outfit font-bold text-lg text-white uppercase tracking-wider flex items-center gap-2">
            <MapPin size={18} className="text-wander-orange" /> Trạm Showroom Nam Định
          </h4>
          
          <div className="space-y-3 font-inter text-sm text-white/90">
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin className="w-5 h-5 text-wander-orange shrink-0 mt-0.5" />
              <span>{store.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href={`tel:${store.phone}`} className="font-bold text-emerald-400 hover:underline">Hotline: {store.phone}</a>
            </p>
            <p className="flex items-center gap-2.5 text-xs text-white/70">
              <Mail className="w-4 h-4 text-wander-blue shrink-0" />
              <span>Email: {store.email}</span>
            </p>
          </div>

          <div className="pt-3 border-t border-white/10 text-xs text-white/70 space-y-1">
            <span className="block">Giờ mở cửa: <strong>{store.openingHours.weekdays}</strong></span>
            <span className="block">Chủ Nhật: <strong>{store.openingHours.sunday}</strong></span>
          </div>

          <a
            href={`tel:${store.phone}`}
            className="w-full py-3 btn-depth-orange text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg mt-4 cursor-pointer hover:scale-102 transition-transform"
          >
            <PhoneCall size={16} className="animate-pulse" />
            <span>Gọi Tư Vấn Gấp: {store.phone}</span>
          </a>
        </div>

      </div>

      {/* Bottom Sub-Footer Banner */}
      <div className="max-w-[1500px] mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-inter text-white/60 relative z-10">
        <div className="flex items-center gap-6">
          <span>{store.name} • {store.slogan}</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">Phân phối chính hãng DiBao & LTB Bike</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-emerald-400 font-bold">✔ BẢO HÀNH CHÍNH HÃNG 24 THÁNG</span>
        </div>
      </div>

    </footer>
  );
}

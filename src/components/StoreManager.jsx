import React, { useState, useRef } from 'react';
import { STORES, PRODUCTS, store } from '../data/products';
import { MapPin, Phone, ShieldCheck, CheckCircle2, Zap, Wrench, BatteryCharging, RefreshCw, ArrowRight, Bike, Flame, Mail, Clock, PhoneCall } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function StoreManager() {
  const [selectedStore, setSelectedStore] = useState(STORES[0]);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('Sáng Mai • 08:30 Sáng');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const testRideModels = PRODUCTS;
  const [selectedBikeForTest, setSelectedBikeForTest] = useState(testRideModels[0]?.name || 'DiBao Vespa Pansy');

  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.fromTo(leftPanelRef.current,
      { opacity: 0, x: -60 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo(rightPanelRef.current,
      { opacity: 0, x: 60 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, { scope: containerRef });

  const handleBookTestRide = (e) => {
    e.preventDefault();
    if (bookingName.trim()) {
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
        setBookingName('');
        setBookingPhone('');
      }, 6000);
    }
  };

  return (
    <section ref={containerRef} id="store-manager-section" className="w-full py-28 px-4 md:px-8 max-w-[1600px] mx-auto select-none relative">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-[#1f3d47]/15 pb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-wander-orange font-inter mb-2.5 block flex items-center gap-2">
            <Wrench size={16} className="text-wander-orange animate-spin" style={{ animationDuration: '8s' }} /> Cửa Hàng & Trạm Bảo Dưỡng Uy Tín
          </span>
          <h2 className="text-3xl sm:text-5xl font-outfit font-bold text-wander-dark tracking-tight drop-shadow-xs">
            Hệ Thống {store.name}
          </h2>
        </div>
        
        {/* Store Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {STORES.map(item => {
            const isActive = selectedStore.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setSelectedStore(item); setBookingSuccess(false); }}
                className={`px-6 py-3 rounded-full text-sm font-inter font-bold transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center gap-2.5 shadow-xs ${
                  isActive
                    ? 'btn-depth-dark text-white scale-105 ring-2 ring-wander-dark/30'
                    : 'bg-white/80 backdrop-blur-md text-wander-text hover:bg-white hover:shadow-md border border-white/60'
                }`}
              >
                <MapPin size={16} className={isActive ? 'text-wander-orange' : 'text-wander-dark/60'} />
                <span>Showroom Nam Định</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono ${isActive ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'bg-emerald-500/10 text-emerald-700'}`}>
                  Chính Hãng
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Store Showroom & Management Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start">
        
        {/* Left Store Info & Fleet Status (Col 7) */}
        <div ref={leftPanelRef} className="lg:col-span-7 depth-card rounded-[40px] p-7 sm:p-10 border border-white/80 shadow-xl bg-white/60 space-y-8">
          
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between border-b border-[#1f3d47]/15 pb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-2xl sm:text-3xl font-outfit font-bold text-wander-dark">{store.name}</h3>
                <span className="px-3.5 py-1 bg-emerald-500/15 text-emerald-700 text-xs font-bold rounded-full flex items-center gap-1.5 shadow-2xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" /> {store.slogan}
                </span>
              </div>
              <p className="text-sm font-inter text-wander-text/80 flex items-center gap-2 font-medium">
                <MapPin size={18} className="text-wander-orange shrink-0" /> {store.address}
              </p>
            </div>
            
            <div className="text-left sm:text-right text-xs text-wander-text/80 bg-[#f3efe8] p-4 rounded-2xl border border-white/80 shadow-inner space-y-1">
              <span className="block font-bold text-wander-dark text-sm flex items-center gap-1.5 justify-start sm:justify-end">
                <Clock size={14} className="text-emerald-600" /> T2 - T7: {store.openingHours.weekdays}
              </span>
              <span className="block font-semibold">Chủ Nhật: <strong className="text-wander-orange">{store.openingHours.sunday}</strong></span>
              <span className="block font-semibold">Hotline: <strong className="text-red-600">{store.phone}</strong></span>
            </div>
          </div>

          {/* Live Fleet Telemetry Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4.5">
            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white shadow-sm hover:shadow-md transition-shadow">
              <span className="text-xs text-wander-text/70 uppercase font-bold block mb-1.5 flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-wander-blue" /> Cam Kết Bảo Hành
              </span>
              <span className="text-2xl sm:text-3xl font-outfit font-bold text-wander-dark">24 Tháng</span>
              <span className="text-xs text-emerald-600 font-bold block mt-1">Chính Hãng 100%</span>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white shadow-sm hover:shadow-md transition-shadow">
              <span className="text-xs text-wander-text/70 uppercase font-bold block mb-1.5 flex items-center gap-1.5">
                <Zap size={16} className="text-wander-orange animate-bounce" /> Hậu Mãi Độc Quyền
              </span>
              <span className="text-2xl sm:text-3xl font-outfit font-bold text-wander-orange">Miễn Phí</span>
              <span className="text-xs text-wander-text/70 block mt-1 font-semibold">Bảo Dưỡng 2 Năm</span>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white shadow-sm hover:shadow-md transition-shadow col-span-2 sm:col-span-1">
              <span className="text-xs text-wander-text/70 uppercase font-bold block mb-1.5 flex items-center gap-1.5">
                <RefreshCw size={16} className="text-emerald-600 animate-spin" style={{ animationDuration: '8s' }} /> Hỗ Trợ Tận Nhà
              </span>
              <span className="text-2xl sm:text-3xl font-outfit font-bold text-wander-dark">24/7</span>
              <span className="text-xs text-wander-text/70 block mt-1 font-semibold">Cứu Hộ & Sửa Chữa</span>
            </div>
          </div>

          {/* Live Inventory Table */}
          <div className="space-y-4 pt-2">
            <h4 className="text-lg font-outfit font-bold text-wander-dark flex items-center justify-between">
              <span>Các Dòng Xe Sẵn Sàng Tại {store.name}</span>
              <span className="text-xs font-inter font-bold text-wander-orange bg-orange-500/10 px-3 py-1 rounded-full animate-pulse">Giao xe tận nơi</span>
            </h4>

            <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-2">
              {testRideModels.map((prod) => (
                <div key={prod.id} className="bg-white/90 backdrop-blur-xs p-4 rounded-2xl flex items-center justify-between gap-4 border border-white shadow-2xs hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      onError={(e) => { e.target.src = prod.fallbackImage || prod.thumbnail; }}
                      className="w-14 h-14 rounded-xl object-cover bg-[#f0ece3] shrink-0 shadow-sm" 
                    />
                    <div>
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <Flame size={14} className="text-red-500" />
                        <span className="text-[10px] uppercase font-bold text-wander-text/60">
                          {prod.brand} • {prod.category}
                        </span>
                      </div>
                      <h5 className="text-base font-outfit font-bold text-wander-dark">{prod.name}</h5>
                      <span className="text-xs text-wander-text/70 font-inter font-semibold">{prod.specs[0]} • {prod.displayPriceVND}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedBikeForTest(prod.name)}
                      className="px-3.5 py-2 rounded-xl bg-[#f3efe8] hover:bg-wander-orange hover:text-white transition-all duration-300 cursor-pointer text-xs font-bold shadow-xs whitespace-nowrap"
                      title="Đăng ký lái thử"
                    >
                      Lái Thử Ngay
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Test Ride Booking Panel (Col 5) */}
        <div ref={rightPanelRef} className="lg:col-span-5 glass-promax-dark text-white rounded-[40px] p-8 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden border border-white/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-wander-orange/15 rounded-full blur-3xl pointer-events-none" />

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-wander-orange block mb-2 font-inter flex items-center gap-1.5">
              <Zap size={14} className="fill-wander-orange animate-pulse" /> Đặt Lịch Lái Thử & Tư Vấn
            </span>
            <h3 className="text-3xl font-outfit font-bold mb-3">
              Trải Nghiệm Trực Tiếp
            </h3>
            <p className="text-sm font-inter text-white/80 leading-relaxed">
              Kính mời quý khách đến trải nghiệm lái thử miễn phí xe điện DiBao & LTB Bike tại <strong className="text-white font-bold">{store.address}</strong>.
            </p>
          </div>

          {bookingSuccess ? (
            <div className="bg-emerald-950/90 border border-emerald-500/50 rounded-3xl p-8 text-center space-y-4 animate-scale-up shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/50 animate-bounce">
                <CheckCircle2 size={36} />
              </div>
              <h4 className="text-2xl font-outfit font-bold text-white">Đã Xác Nhận Đặt Lịch!</h4>
              <p className="text-sm font-inter text-emerald-200 leading-relaxed">
                {store.name} sẽ chuẩn bị mẫu xe <strong className="text-white font-bold">{selectedBikeForTest}</strong> và liên hệ sđt của bạn sớm nhất!
              </p>
              <div className="text-xs bg-black/40 p-3.5 rounded-xl font-mono text-white/90 border border-white/10 font-bold">
                Hotline hỗ trợ gấp: {store.phone}
              </div>
            </div>
          ) : (
            <form onSubmit={handleBookTestRide} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs uppercase tracking-wider text-white/80 mb-2 font-bold">Mẫu Xe Bạn Muốn Lái Thử / Quan Tâm</label>
                <select
                  value={selectedBikeForTest}
                  onChange={(e) => setSelectedBikeForTest(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-hidden focus:ring-2 focus:ring-wander-orange transition-all cursor-pointer font-medium"
                >
                  {testRideModels.map((prod) => (
                    <option key={prod.id} value={prod.name} className="bg-[#1f3d47] text-white">
                      {prod.name} ({prod.brand})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/80 mb-2 font-bold">Họ Và Tên Của Bạn</label>
                <input
                  type="text"
                  required
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-hidden focus:ring-2 focus:ring-wander-orange transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/80 mb-2 font-bold">Số Điện Thoại Của Bạn</label>
                <input
                  type="tel"
                  required
                  value={bookingPhone}
                  onChange={(e) => setBookingPhone(e.target.value)}
                  placeholder="Ví dụ: 0912xxx..."
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-hidden focus:ring-2 focus:ring-wander-orange transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/80 mb-2 font-bold">Thời Gian Dự Kiến</label>
                <select
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-hidden focus:ring-2 focus:ring-wander-orange transition-all cursor-pointer font-medium"
                >
                  <option className="bg-[#1f3d47]">Sáng Mai • 08:30 Sáng</option>
                  <option className="bg-[#1f3d47]">Chiều Mai • 02:30 Chiều</option>
                  <option className="bg-[#1f3d47]">Thứ Bảy Tuần Này • 09:00 Sáng</option>
                  <option className="bg-[#1f3d47]">Chủ Nhật Tuần Này • 10:00 Sáng</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 btn-depth-orange text-white rounded-full font-bold hover:scale-102 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xl group mt-6"
              >
                <span>Xác Nhận Đặt Lịch Trải Nghiệm</span>
                <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
            </form>
          )}

          <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between text-xs text-white/70 font-inter font-medium gap-2">
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-emerald-400" /> {store.policy.delivery}</span>
            <a href={`tel:${store.phone}`} className="flex items-center gap-1.5 hover:text-white"><Phone size={14} className="text-wander-orange" /> Hotline: {store.phone}</a>
          </div>

        </div>

      </div>

    </section>
  );
}

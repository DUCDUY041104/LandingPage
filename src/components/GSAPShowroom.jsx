import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Zap, BatteryCharging, Gauge, Award, Sparkles, Check, Shield, Info, Bike, Flame, PhoneCall } from 'lucide-react';
import { products, store } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

export default function GSAPShowroom({ onAddToCart }) {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const badge1Ref = useRef(null);
  const badge2Ref = useRef(null);
  
  // Choose between the 3 core products from Xe Điện Thế Quỳnh
  const [selectedVehicleKey, setSelectedVehicleKey] = useState('vespa'); // 'vespa' | 'xmen' | 'i10'
  const [activeMode, setActiveMode] = useState('standard'); // 'eco', 'standard', 'sport'
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [isAdded, setIsAdded] = useState(false);

  const flagshipVespa = products[0]; // DiBao Vespa Pansy
  const flagshipXmen = products[1];  // LTB Xmen
  const flagshipI10 = products[2];   // Xe điện i10 Plus

  const activeVehicle = selectedVehicleKey === 'vespa' 
    ? flagshipVespa 
    : selectedVehicleKey === 'xmen' 
      ? flagshipXmen 
      : flagshipI10;

  const activeColor = activeVehicle.colors[selectedColorIndex] || activeVehicle.colors[0];
  const activeHex = (activeVehicle.colorHexes && activeVehicle.colorHexes[selectedColorIndex]) || '#dc2626';

  // Motor Modes configuration based on vehicle
  const modes = selectedVehicleKey === 'vespa' ? {
    eco: { name: 'Chế Độ Eco Tiết Kiệm', power: '600W', range: '80 km', speed: '38 km/h', torque: '65 Nm', color: 'bg-emerald-600' },
    standard: { name: 'Chế Độ Tiêu Chuẩn', power: '800W', range: '75 km', speed: '45 km/h', torque: '80 Nm', color: 'bg-wander-blue' },
    sport: { name: 'Chế Độ Sport Max', power: '1000W Đỉnh', range: '70 km', speed: '50 km/h', torque: '95 Nm', color: 'bg-red-600' }
  } : selectedVehicleKey === 'xmen' ? {
    eco: { name: 'Chế Độ Eco Học Sinh', power: '800W', range: '85 km', speed: '40 km/h', torque: '75 Nm', color: 'bg-emerald-600' },
    standard: { name: 'Chế Độ Thể Thao', power: '1000W', range: '80 km', speed: '50 km/h', torque: '90 Nm', color: 'bg-blue-600' },
    sport: { name: 'Chế Độ Turbo Xmen', power: '1200W Đỉnh', range: '70 km', speed: '55 km/h', torque: '110 Nm', color: 'bg-red-600' }
  } : {
    eco: { name: 'Chế Độ Eco êm ái', power: '600W', range: '80 km', speed: '35 km/h', torque: '60 Nm', color: 'bg-emerald-600' },
    standard: { name: 'Chế Độ Tiêu Chuẩn', power: '800W', range: '75 km', speed: '45 km/h', torque: '75 Nm', color: 'bg-emerald-700' },
    sport: { name: 'Chế Độ leo dốc', power: '950W Đỉnh', range: '65 km', speed: '48 km/h', torque: '85 Nm', color: 'bg-amber-600' }
  };

  const currentStats = modes[activeMode] || modes.standard;

  const hotspots = selectedVehicleKey === 'vespa' ? [
    {
      id: 'motor',
      title: 'Động Cơ 800W Chính Hãng DiBao',
      desc: 'Mô-men xoắn mạnh mẽ, vận hành êm ái, chống nước tuyệt đối khi đi mưa ngập tại Nam Định.',
      pos: { top: '65%', left: '48%' },
      icon: <Zap size={14} className="text-wander-orange animate-bounce" />
    },
    {
      id: 'battery',
      title: 'Ắc Quy 60V-20Ah Cao Cấp',
      desc: 'Tầm xa hoạt động 70-80km mỗi lần sạc đầy. Thời gian sạc tiêu chuẩn từ 6-8 giờ với bộ tự ngắt.',
      pos: { top: '50%', left: '45%' },
      icon: <BatteryCharging size={14} className="text-emerald-500" />
    },
    {
      id: 'design',
      title: 'Thiết Kế Vespa Sang Trọng',
      desc: 'Đèn pha LED viền kim cương sáng rõ, nước sơn tĩnh điện 3 lớp chống trầy xước và bền màu.',
      pos: { top: '35%', left: '60%' },
      icon: <Sparkles size={14} className="text-amber-400" />
    },
    {
      id: 'warranty',
      title: 'Bảo Hành Chính Hãng 24 Tháng',
      desc: 'Bảo hành khung & động cơ tới 24 tháng. Hỗ trợ cứu hộ và sửa chữa tận nhà nhanh chóng từ Thế Quỳnh.',
      pos: { top: '75%', left: '72%' },
      icon: <Award size={14} className="text-red-500" />
    }
  ] : selectedVehicleKey === 'xmen' ? [
    {
      id: 'motor',
      title: 'Động Cơ 1000W Thể Thao',
      desc: 'Khả năng bứt tốc mạnh mẽ, leo dốc hầm cầu vượt và đường dốc nhẹ nhàng cho học sinh.',
      pos: { top: '68%', left: '55%' },
      icon: <Zap size={14} className="text-blue-500 animate-bounce" />
    },
    {
      id: 'battery',
      title: 'Ắc Quy 60V-20Ah Khỏe Khoắn',
      desc: 'Quãng đường di chuyển tới 80km. Bộ pin bền bỉ, bảo hành dài hạn 1 đổi 1 lỗi từ nhà sản xuất.',
      pos: { top: '50%', left: '45%' },
      icon: <BatteryCharging size={14} className="text-emerald-500" />
    },
    {
      id: 'brakes',
      title: 'Phanh Đĩa Thủy Lực Trước Sau',
      desc: 'Hệ thống phanh đĩa thể thao an toàn, kết hợp phuộc giảm xóc chịu tải trọng lớn và êm ái.',
      pos: { top: '75%', left: '28%' },
      icon: <Gauge size={14} className="text-wander-orange" />
    },
    {
      id: 'warranty',
      title: 'Bảo Hành Lên Tới 24 Tháng',
      desc: 'Giao xe tận nơi và dịch vụ bảo dưỡng định kỳ miễn phí trong 2 năm tại Thế Quỳnh.',
      pos: { top: '38%', left: '68%' },
      icon: <Award size={14} className="text-amber-500" />
    }
  ] : [
    {
      id: 'motor',
      title: 'Động Cơ 800W Bền Bỉ',
      desc: 'Xe điện i10 Plus nhỏ gọn nhưng sở hữu động cơ 800W vượt trội, vận hành ổn định trên mọi cung đường.',
      pos: { top: '66%', left: '50%' },
      icon: <Zap size={14} className="text-emerald-500 animate-bounce" />
    },
    {
      id: 'battery',
      title: 'Bộ Pin/Ắc Quy 60V-20Ah',
      desc: 'Quãng đường di chuyển 75km. Sạc 6 giờ là đầy, đáp ứng hoàn hảo nhu cầu đi học và đi chợ hàng ngày.',
      pos: { top: '48%', left: '42%' },
      icon: <BatteryCharging size={14} className="text-emerald-500" />
    },
    {
      id: 'frame',
      title: 'Khung Xe Nhỏ Gọn Siêu Chắc',
      desc: 'Dễ dàng xoay xở trong ngõ nhỏ, trọng lượng nhẹ phù hợp cho cả học sinh và người cao tuổi.',
      pos: { top: '36%', left: '55%' },
      icon: <Shield size={14} className="text-blue-500" />
    },
    {
      id: 'warranty',
      title: 'Cam Kết Uy Tín Thế Quỳnh',
      desc: 'Bảo hành chính hãng 24 tháng cùng chính sách hỗ trợ cứu hộ tận nhà 24/7 uy tín.',
      pos: { top: '75%', left: '70%' },
      icon: <Award size={14} className="text-amber-500" />
    }
  ];

  // GSAP ScrollTrigger Animation
  useGSAP(() => {
    const el = containerRef.current;
    if (!el) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        end: 'top 30%',
        scrub: 1,
      }
    });

    tl.fromTo(cardRef.current, 
      { y: 80, scale: 0.94, opacity: 0.5 },
      { y: 0, scale: 1, opacity: 1, ease: 'power3.out' }
    );

    tl.fromTo([badge1Ref.current, badge2Ref.current], 
      { y: 40, opacity: 0 }, 
      { y: 0, opacity: 1, stagger: 0.2 }, 
      0.2
    );
  }, { scope: containerRef });

  const handleAdd = () => {
    onAddToCart({
      ...activeVehicle,
      name: `${activeVehicle.name} (${activeColor})`,
      price: activeVehicle.priceNum || activeVehicle.price || 18500000
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  const handleSwitchVehicle = (key) => {
    setSelectedVehicleKey(key);
    setActiveHotspot(null);
    setSelectedColorIndex(0);
  };

  return (
    <section 
      id="interactive-showroom" 
      ref={containerRef}
      className="w-full py-24 px-4 md:px-8 max-w-[1600px] mx-auto select-none relative overflow-hidden"
    >
      {/* Glowing Ambient Light Blobs */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-wander-blue/15 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '9s' }} />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-wander-orange/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '7s' }} />

      {/* Background Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 relative z-10">
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass-promax mb-5 shadow-sm">
          <Sparkles className="w-4 h-4 text-wander-orange animate-spin" style={{ animationDuration: '6s' }} />
          <span className="text-xs font-bold uppercase tracking-widest text-wander-dark font-inter">
            Showroom Cấu Hình & Thông Số Kỹ Thuật Live
          </span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-outfit font-bold text-wander-dark tracking-tight mb-4 drop-shadow-xs">
          Trải Nghiệm Xe Điện Thế Quỳnh
        </h2>
        <p className="text-base sm:text-lg font-inter text-wander-text/80 leading-relaxed">
          Chuyển đổi giữa các dòng xe chính hãng <strong className="text-wander-dark font-bold">DiBao Vespa Pansy</strong>, <strong className="text-wander-dark font-bold">LTB Xmen</strong> và <strong className="text-wander-dark font-bold">i10 Plus</strong>. Nhấn vào các ghim tương tác màu cam để xem thông số động cơ & ắc quy chi tiết.
        </p>

        {/* Vehicle Type Switcher Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8">
          <button
            onClick={() => handleSwitchVehicle('vespa')}
            className={`px-6 py-3.5 rounded-full font-outfit font-bold text-sm sm:text-base flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-md ${
              selectedVehicleKey === 'vespa'
                ? 'btn-depth-dark text-white scale-105 ring-4 ring-wander-dark/20'
                : 'bg-white/80 text-wander-dark hover:bg-white border border-white/80'
            }`}
          >
            <Flame size={18} className={selectedVehicleKey === 'vespa' ? 'text-red-400' : 'text-red-500'} />
            <span>DiBao Vespa Pansy</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-black/20 text-white">800W</span>
          </button>

          <button
            onClick={() => handleSwitchVehicle('xmen')}
            className={`px-6 py-3.5 rounded-full font-outfit font-bold text-sm sm:text-base flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-md ${
              selectedVehicleKey === 'xmen'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white scale-105 ring-4 ring-blue-500/20'
                : 'bg-white/80 text-wander-dark hover:bg-white border border-white/80'
            }`}
          >
            <Bike size={18} className={selectedVehicleKey === 'xmen' ? 'text-white' : 'text-blue-600'} />
            <span>LTB Xmen</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-black/20 text-white">1000W</span>
          </button>

          <button
            onClick={() => handleSwitchVehicle('i10')}
            className={`px-6 py-3.5 rounded-full font-outfit font-bold text-sm sm:text-base flex items-center gap-2 transition-all duration-300 cursor-pointer shadow-md ${
              selectedVehicleKey === 'i10'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white scale-105 ring-4 ring-emerald-500/20'
                : 'bg-white/80 text-wander-dark hover:bg-white border border-white/80'
            }`}
          >
            <Zap size={18} className={selectedVehicleKey === 'i10' ? 'text-white' : 'text-emerald-600'} />
            <span>Xe điện i10 Plus</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-black/20 text-white">800W</span>
          </button>
        </div>
      </div>

      {/* Showroom Grid Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        
        {/* Left / Center Vehicle Showcase Card with Hotspots (Col 7) */}
        <div 
          ref={cardRef}
          className="lg:col-span-7 bg-gradient-to-br from-white via-white/95 to-[#f0ece3] rounded-[44px] p-6 md:p-10 border-2 border-white/80 shadow-[0_35px_60px_-15px_rgba(31,61,71,0.22)] relative transition-all duration-500 transform-gpu"
        >
          {/* Top Bar inside Card */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-red-500 animate-ping shadow-md shadow-red-500/50" />
              <span className="font-outfit font-bold text-base sm:text-lg text-wander-dark tracking-wide uppercase">
                {activeVehicle.name} • Màu {activeColor}
              </span>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-wander-orange text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-orange-500/30 animate-pulse">
              {activeVehicle.brand} Chính Hãng
            </span>
          </div>

          {/* Interactive Vehicle Stage with Hotspots */}
          <div className="relative aspect-[16/11] rounded-[32px] overflow-hidden bg-gradient-to-tr from-[#1f3d47]/10 via-[#f3efe8]/50 to-[#1f3d47]/5 border border-white shadow-inner flex items-center justify-center p-4">
            
            <img 
              src={activeVehicle.image} 
              alt={activeVehicle.name} 
              onError={(e) => { e.target.src = activeVehicle.fallbackImage || activeVehicle.thumbnail; }}
              className="w-full h-full object-cover rounded-[26px] drop-shadow-2xl transition-all duration-700 hover:scale-103"
            />

            {/* Instruction Overlay */}
            <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-xs font-inter font-bold text-wander-dark border border-white flex items-center gap-2 shadow-sm pointer-events-none">
              <Info size={14} className="text-wander-orange" />
              <span>Nhấn vào các ghim màu cam để xem công nghệ & bảo hành</span>
            </div>

            {/* Interactive Hotspot Pins */}
            {hotspots.map((pin) => {
              const isActive = activeHotspot && activeHotspot.id === pin.id;
              return (
                <div 
                  key={pin.id}
                  style={{ top: pin.pos.top, left: pin.pos.left }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveHotspot(isActive ? null : pin); }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer shadow-xl ${
                      isActive 
                        ? 'bg-wander-dark text-white scale-125 ring-4 ring-wander-orange' 
                        : 'bg-wander-orange text-white hover:scale-115 animate-pulse'
                    }`}
                  >
                    {pin.icon}
                  </button>

                  {/* Hotspot Popup Tooltip with Smart Mobile Alignment */}
                  {isActive && (
                    <div 
                      className={`absolute bottom-full mb-3 w-64 sm:w-72 p-4.5 rounded-2xl glass-promax-dark text-white text-left shadow-2xl border border-white/25 animate-scale-up z-30 pointer-events-auto ${
                        pin.x > 65 
                          ? 'right-0 -mr-4' 
                          : pin.x < 35 
                            ? 'left-0 -ml-4' 
                            : 'left-1/2 -translate-x-1/2'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono font-bold text-wander-orange uppercase tracking-wider">Thông Số Kỹ Thuật Live</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setActiveHotspot(null); }}
                          className="text-white/60 hover:text-white text-xs font-bold px-1.5 py-0.5 rounded-md hover:bg-white/10"
                        >
                          ✕
                        </button>
                      </div>
                      <h4 className="text-sm font-outfit font-bold text-white mb-1.5">{pin.title}</h4>
                      <p className="text-xs font-inter leading-relaxed text-white/90 mb-3">{pin.desc}</p>
                      <div className="text-[11px] font-mono text-emerald-400 font-bold bg-black/40 px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-1.5">
                        <Check size={13} /> BẢO HÀNH CHÍNH HÃNG 24 THÁNG
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Bottom Left Badge */}
            <div 
              ref={badge1Ref}
              className="absolute bottom-4 left-4 z-10 bg-[#1f3d47]/95 backdrop-blur-xl text-white p-3 sm:p-3.5 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-wander-orange flex items-center justify-center shadow-md shrink-0">
                <Zap size={18} className="text-white fill-white" />
              </div>
              <div className="text-left">
                <span className="text-[10px] uppercase tracking-wider text-white/70 font-bold block">Công Suất Động Cơ</span>
                <span className="text-sm font-outfit font-bold text-white">{activeVehicle.specifications.motor}</span>
              </div>
            </div>

            {/* Bottom Right Badge */}
            <div 
              ref={badge2Ref}
              className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-xl text-wander-dark p-3 sm:p-3.5 rounded-2xl shadow-xl border border-white/60 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shrink-0">
                <BatteryCharging size={18} />
              </div>
              <div className="text-left">
                <span className="text-[10px] uppercase tracking-wider text-wander-text/70 font-bold block">Quãng Đường Tối Đa</span>
                <span className="text-sm font-outfit font-bold text-emerald-700">{activeVehicle.specifications.range}</span>
              </div>
            </div>
          </div>

          {/* Bottom Color Palette Selection */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[#1f3d47]/10 mt-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-inter font-bold text-wander-text/80">Chọn Màu Ngoại Thất:</span>
              <div className="flex gap-2.5">
                {activeVehicle.colors.map((col, idx) => {
                  const hex = (activeVehicle.colorHexes && activeVehicle.colorHexes[idx]) || '#3b82f6';
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`w-9 h-9 rounded-full border-2 transition-all duration-300 cursor-pointer flex items-center justify-center ${
                        selectedColorIndex === idx ? 'scale-125 border-wander-dark shadow-lg ring-2 ring-wander-orange/50' : 'border-white/80 opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: hex }}
                      title={`Màu ${col}`}
                    >
                      {selectedColorIndex === idx && (
                        <span className="w-2 h-2 rounded-full bg-white shadow-sm" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-xs font-inter bg-emerald-500/15 text-emerald-800 px-4 py-2 rounded-full flex items-center gap-2 font-bold shadow-2xs">
              <Shield size={14} className="text-emerald-700" />
              <span>{store.policy.warranty}</span>
            </div>
          </div>

        </div>

        {/* Right Live Configurator & Telemetry Panel (Col 5) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-7 glass-promax p-8 md:p-10 rounded-[40px] shadow-2xl border border-white/70 relative">
          
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-wander-orange font-inter mb-2 block flex items-center gap-1.5">
              <Zap size={14} className="fill-wander-orange animate-pulse" /> Tùy Chỉnh Chế Độ & Thông Số
            </span>
            <h3 className="text-3xl font-outfit font-bold text-wander-dark mb-3 leading-tight">
              {activeVehicle.name}
            </h3>
            <p className="text-sm font-inter text-wander-text/80 mb-6 leading-relaxed">
              {activeVehicle.description}
            </p>

            {/* Mode Selectors */}
            <div className="grid grid-cols-3 gap-3.5 mb-8">
              {Object.keys(modes).map((modeKey) => {
                const mode = modes[modeKey];
                const isSelected = activeMode === modeKey;
                return (
                  <button
                    key={modeKey}
                    onClick={() => setActiveMode(modeKey)}
                    className={`p-3.5 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer border ${
                      isSelected
                        ? 'bg-wander-dark text-white shadow-xl scale-105 border-wander-dark ring-2 ring-wander-orange/50'
                        : 'bg-white/80 text-wander-dark hover:bg-white border-white/60 shadow-xs hover:shadow-md'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${mode.color} mb-2 shadow-sm ${isSelected ? 'animate-ping' : ''}`} />
                    <span className="text-[11px] font-bold uppercase tracking-wider font-outfit block mb-1 leading-tight">
                      {mode.name.replace('Chế Độ ', '')}
                    </span>
                    <span className="text-[11px] opacity-85 font-inter font-semibold">{mode.power}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Telemetry Stats Grid */}
            <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 grid grid-cols-2 gap-5 border border-white/80 shadow-inner mb-6">
              <div className="p-2.5 rounded-xl bg-white/60">
                <span className="text-xs text-wander-text/70 font-inter font-bold block mb-1 flex items-center gap-1.5">
                  <BatteryCharging size={16} className="text-emerald-600" /> Quãng Đường Tối Đa
                </span>
                <span className="text-xl sm:text-2xl font-outfit font-bold text-wander-dark">
                  {activeVehicle.specifications.range}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-white/60">
                <span className="text-xs text-wander-text/70 font-inter font-bold block mb-1 flex items-center gap-1.5">
                  <Gauge size={16} className="text-wander-orange" /> Tốc Độ Vận Hành
                </span>
                <span className="text-xl sm:text-2xl font-outfit font-bold text-wander-dark">
                  {activeVehicle.specifications.speed}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-white/60">
                <span className="text-xs text-wander-text/70 font-inter font-bold block mb-1 flex items-center gap-1.5">
                  <Zap size={16} className="text-wander-blue" /> Ắc Quy / Sạc Đầy
                </span>
                <span className="text-lg sm:text-xl font-outfit font-bold text-wander-dark">
                  {activeVehicle.specifications.battery} ({activeVehicle.specifications.charging})
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-white/60">
                <span className="text-xs text-wander-text/70 font-inter font-bold block mb-1 flex items-center gap-1.5">
                  <Award size={16} className="text-amber-500" /> Cam Kết Bảo Hành
                </span>
                <span className="text-lg sm:text-xl font-outfit font-bold text-wander-dark">
                  {activeVehicle.warranty}
                </span>
              </div>
            </div>

          </div>

          {/* Pricing & Order Action */}
          <div className="pt-6 border-t border-[#1f3d47]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-wander-text/70 uppercase font-bold tracking-wider block">Giá Bán Của Thế Quỳnh</span>
              <span className="text-2xl sm:text-3xl font-outfit font-bold text-wander-dark">
                {activeVehicle.displayPriceVND || `Liên hệ: ${store.phone}`}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
              <a
                href={`tel:${store.phone}`}
                className="px-6 py-4 rounded-full font-bold bg-gradient-to-r from-red-600 to-orange-600 text-white transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-105"
              >
                <PhoneCall size={18} className="animate-pulse" />
                <span>Gọi Tư Vấn</span>
              </a>

              <button
                onClick={handleAdd}
                className={`px-6 py-4 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg ${
                  isAdded 
                    ? 'bg-emerald-600 text-white shadow-emerald-600/40 scale-95' 
                    : 'btn-depth-orange text-white hover:scale-105'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check size={18} />
                    <span>Đã Thêm Vào Giỏ</span>
                  </>
                ) : (
                  <>
                    <Zap size={18} className="fill-white animate-bounce" />
                    <span>Thêm Giỏ Hàng</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

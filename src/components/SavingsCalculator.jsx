import React, { useState } from 'react';
import { Zap, Fuel, TrendingDown, ShieldCheck, Award, ArrowRight, Sparkles, DollarSign, Calculator } from 'lucide-react';
import { store } from '../data/products';

export default function SavingsCalculator() {
  const [dailyKm, setDailyKm] = useState(25); // km per day
  const [gasPrice, setGasPrice] = useState(24500); // VND per liter
  const [gasConsumption, setGasConsumption] = useState(2.2); // liters per 100km for typical scooter
  const [electricCostPer100Km, setElectricCostPer100Km] = useState(3500); // VND electricity per 100km

  // Calculations
  const monthlyKm = dailyKm * 30;
  const yearlyKm = dailyKm * 365;

  // Gas costs
  const gasCostPerKm = (gasConsumption / 100) * gasPrice;
  const monthlyGasCost = Math.round(monthlyKm * gasCostPerKm);
  const yearlyGasCost = Math.round(yearlyKm * gasCostPerKm);

  // Electric costs
  const electricCostPerKm = electricCostPer100Km / 100;
  const monthlyElectricCost = Math.round(monthlyKm * electricCostPerKm);
  const yearlyElectricCost = Math.round(yearlyKm * electricCostPerKm);

  // Savings
  const monthlySavings = monthlyGasCost - monthlyElectricCost;
  const yearlySavings = yearlyGasCost - yearlyElectricCost;
  const threeYearSavings = yearlySavings * 3;

  // CO2 reduction (1 liter of gasoline ~ 2.3 kg CO2)
  const yearlyCo2Saved = Math.round((yearlyKm / 100) * gasConsumption * 2.3);

  const formatVND = (num) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(num);

  return (
    <section id="savings-calculator" className="w-full py-24 px-4 md:px-8 max-w-[1600px] mx-auto select-none relative overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-wander-orange/15 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />

      <div className="text-center max-w-3xl mx-auto mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-promax mb-4 shadow-sm">
          <Calculator className="w-4 h-4 text-emerald-600 animate-bounce" />
          <span className="text-xs font-bold uppercase tracking-widest text-wander-dark font-inter">
            Phân Tích Kinh Tế & Chi Phí Vận Hành
          </span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-outfit font-bold text-wander-dark tracking-tight mb-4 drop-shadow-xs">
          Bảng Tính Tiết Kiệm Chi Phí: <span className="text-emerald-700">Xe Điện</span> vs <span className="text-red-600">Xe Xăng</span>
        </h2>
        <p className="text-sm sm:text-base font-inter text-wander-text/80 leading-relaxed">
          Di chuyển bằng xe điện DiBao & LTB Bike tiết kiệm đến <strong className="text-emerald-700 font-bold">90% chi phí nhiên liệu</strong> mỗi tháng. Kéo thanh trượt bên dưới để xem số tiền thực tế bạn và gia đình giữ lại được trong túi!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-stretch relative z-10">
        
        {/* Left Slider & Parameter Controls (Col 6) */}
        <div className="lg:col-span-6 depth-card rounded-[40px] p-7 sm:p-10 border border-white/80 shadow-xl bg-white/70 flex flex-col justify-between space-y-8">
          <div>
            <h3 className="text-2xl font-outfit font-bold text-wander-dark mb-6 flex items-center gap-3">
              <span className="w-4 h-4 rounded-full bg-wander-orange shadow-sm animate-ping" />
              <span>Nhu Cầu Di Chuyển Hàng Ngày Của Bạn</span>
            </h3>

            {/* Slider 1: Daily Distance */}
            <div className="bg-white/80 p-6 rounded-3xl border border-white shadow-xs space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <label htmlFor="dailyKmInput" className="text-sm sm:text-base font-bold text-wander-dark flex items-center gap-2">
                  <Zap size={18} className="text-wander-orange" />
                  <span>Quãng đường đi lại mỗi ngày:</span>
                </label>
                <span className="text-2xl font-outfit font-bold text-wander-orange bg-orange-500/10 px-4 py-1 rounded-2xl border border-orange-500/20">
                  {dailyKm} km
                </span>
              </div>
              
              <input
                id="dailyKmInput"
                type="range"
                min="5"
                max="100"
                step="5"
                value={dailyKm}
                onChange={(e) => setDailyKm(Number(e.target.value))}
                aria-label="Quãng đường đi lại mỗi ngày"
                className="w-full h-3.5 bg-[#e2ded6] rounded-lg appearance-none cursor-pointer accent-wander-orange transition-all"
              />

              <div className="flex justify-between text-xs text-wander-text/60 font-mono font-bold">
                <span>5 km (Chợ / Đi học gần)</span>
                <span>25 km (Tiêu chuẩn)</span>
                <span>100 km (Di chuyển nhiều)</span>
              </div>
            </div>

            {/* Preset shortcuts */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="text-xs font-bold text-wander-text/70">Mức ước tính nhanh:</span>
              {[15, 25, 45, 65].map((kmVal) => (
                <button
                  key={kmVal}
                  onClick={() => setDailyKm(kmVal)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    dailyKm === kmVal
                      ? 'bg-wander-dark text-white shadow-md'
                      : 'bg-white/80 text-wander-dark hover:bg-white border border-white'
                  }`}
                >
                  {kmVal} km/ngày
                </button>
              ))}
            </div>

            {/* Gas vs Electric Assumptions info box */}
            <div className="grid grid-cols-2 gap-4 bg-[#f3efe8] p-5 rounded-2xl border border-white/70 text-xs text-wander-text/80">
              <div className="space-y-1">
                <span className="font-bold text-red-700 uppercase block flex items-center gap-1">
                  <Fuel size={14} /> Xe tay ga / xe máy xăng:
                </span>
                <p>Tiêu thụ trung bình ~2.2L / 100km.</p>
                <p className="font-semibold text-wander-dark">Giá xăng hiện tại: {new Intl.NumberFormat('vi-VN').format(gasPrice)}đ/lít</p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-emerald-700 uppercase block flex items-center gap-1">
                  <Zap size={14} /> Xe điện Thế Quỳnh:
                </span>
                <p>Sạc điện 1 lần đầy đi 70-80km.</p>
                <p className="font-semibold text-emerald-800">Chi phí sạc chỉ ~3.500đ / 100km</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#1f3d47]/10 flex items-center justify-between text-xs font-inter text-wander-text/70">
            <span>* Số liệu tính toán dựa trên mức giá điện sinh hoạt và giá xăng trung bình tại Việt Nam.</span>
          </div>
        </div>

        {/* Right Comparison & Savings Card (Col 6) */}
        <div className="lg:col-span-6 glass-promax-dark text-white rounded-[40px] p-7 sm:p-10 shadow-2xl flex flex-col justify-between relative overflow-hidden border border-white/20 space-y-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block mb-2 font-inter flex items-center gap-1.5">
              <Sparkles size={14} /> Kết Quả Tiết Kiệm Của Bạn
            </span>
            <h3 className="text-3xl sm:text-4xl font-outfit font-bold text-white leading-tight mb-6">
              Số Tiền Bạn Tiết Kiệm Được Khi Chọn Xe Điện:
            </h3>

            {/* Big Highlight Box */}
            <div className="bg-gradient-to-br from-emerald-600/90 to-teal-700/90 p-7 sm:p-8 rounded-3xl border border-emerald-400/40 shadow-2xl mb-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-15 group-hover:scale-110 transition-transform">
                <DollarSign size={100} />
              </div>
              <span className="text-xs uppercase tracking-widest font-bold text-emerald-200 block mb-1">
                Tiết kiệm sau 3 năm sử dụng (Hòa vốn mua xe mới):
              </span>
              <div className="text-3xl sm:text-5xl font-outfit font-extrabold text-white tracking-tight drop-shadow-md my-2">
                {formatVND(threeYearSavings)}
              </div>
              <span className="text-xs font-inter text-emerald-100 block bg-black/20 w-fit px-3 py-1.5 rounded-xl border border-white/10 font-bold mt-3">
                ✔ Tương đương đủ tiền mua thêm 1 chiếc xe điện LTB mới!
              </span>
            </div>

            {/* Monthly vs Yearly Breakdown Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15">
                <span className="text-xs text-white/70 uppercase font-bold block mb-1">Tiết kiệm mỗi tháng:</span>
                <span className="text-2xl font-outfit font-bold text-emerald-400">{formatVND(monthlySavings)}</span>
                <span className="text-[11px] text-white/60 block mt-1">Chi phí sạc chỉ {formatVND(monthlyElectricCost)}/tháng vs {formatVND(monthlyGasCost)} tiền xăng</span>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15">
                <span className="text-xs text-white/70 uppercase font-bold block mb-1">Giảm phát thải khí thải CO2:</span>
                <span className="text-2xl font-outfit font-bold text-amber-400">~{yearlyCo2Saved} kg / năm</span>
                <span className="text-[11px] text-white/60 block mt-1">Góp phần bảo vệ môi trường xanh tại Nam Định</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-white/80">
              <span className="block font-bold">Cam kết từ {store.name}:</span>
              <span>Miễn phí bảo dưỡng 2 năm + Giao xe tận nhà</span>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('explore-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 btn-depth-orange text-white rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Chọn Mẫu Xe Tiết Kiệm Ngay</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

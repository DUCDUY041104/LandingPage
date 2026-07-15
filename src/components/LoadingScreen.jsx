import React, { useState, useEffect } from 'react';
import { Mountain, Zap, Shield, Sparkles, Bike, Flame } from 'lucide-react';
import { store } from '../data/products';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('KẾT NỐI HỆ THỐNG XE ĐIỆN THẾ QUỲNH...');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 200);
          return 100;
        }
        
        const next = prev + Math.floor(Math.random() * 12) + 6;
        const current = next > 100 ? 100 : next;

        if (current < 30) {
          setStatus('ĐỒNG BỘ DANH MỤC XE ĐIỆN DIBAO & LTB BIKE...');
        } else if (current < 65) {
          setStatus('KIỂM TRA THÔNG SỐ ẮC QUY 60V-20AH CAO CẤP...');
        } else if (current < 90) {
          setStatus('KÍCH HOẠT CAM KẾT BẢO HÀNH CHÍNH HÃNG 24 THÁNG...');
        } else {
          setStatus('SHOWROOM SẴN SÀNG • CHÀO MỪNG ĐẾN VỚI THẾ QUỲNH EV');
        }

        return current;
      });
    }, 35);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 400);
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-[#1f3d47] text-white flex flex-col items-center justify-between p-8 md:p-14 select-none transition-all duration-500 ease-in-out ${
        isExiting ? 'opacity-0 pointer-events-none scale-105 filter blur-sm' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Subtle Glowing Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-wander-orange/15 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-wander-blue/15 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      
      {/* Top Header */}
      <div className="w-full max-w-5xl flex items-center justify-between border-b border-white/10 pb-6 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-wander-orange text-white shadow-lg shadow-orange-500/30 animate-pulse">
            <Mountain size={24} />
          </div>
          <div>
            <span className="font-outfit font-bold text-xl uppercase tracking-widest block leading-none">THẾ QUỲNH EV</span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold">{store.slogan}</span>
          </div>
        </div>

        <button 
          onClick={handleSkip}
          className="text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-all cursor-pointer"
        >
          Vào Showroom Ngay &gt;&gt;
        </button>
      </div>

      {/* Center Boot Logo & Progress */}
      <div className="flex flex-col items-center justify-center text-center max-w-xl z-10 my-auto">
        <div className="relative mb-10 group">
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-[32px] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center shadow-[0_0_50px_rgba(217,119,43,0.3)] backdrop-blur-xl relative overflow-hidden">
            <div className="absolute inset-2 rounded-[24px] border-2 border-dashed border-wander-orange/50 animate-spin" style={{ animationDuration: '12s' }} />
            <div className="flex gap-2">
              <Bike size={36} className="text-wander-blue animate-bounce" />
              <Flame size={36} className="text-wander-orange animate-pulse" />
            </div>
          </div>
          <div className="absolute -bottom-3 -right-3 bg-emerald-500 text-white p-2 rounded-xl shadow-lg animate-bounce">
            <Sparkles size={18} />
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-outfit font-bold tracking-tight mb-3 text-balance">
          Hệ Thống {store.name}
        </h1>
        <p className="text-sm font-inter text-white/70 mb-8 max-w-md">
          {store.description}
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-white/10 p-1.5 rounded-full border border-white/20 shadow-inner mb-4">
          <div 
            className="h-3 rounded-full bg-gradient-to-r from-wander-blue via-wander-orange to-emerald-400 transition-all duration-150 ease-out shadow-[0_0_15px_rgba(217,119,43,0.6)] relative overflow-hidden"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/30 animate-pulse" />
          </div>
        </div>

        {/* Stats and Percentage */}
        <div className="w-full flex items-center justify-between text-xs font-mono">
          <span className="text-wander-orange font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-wander-orange animate-ping" />
            {status}
          </span>
          <span className="text-white font-bold text-sm">{progress}%</span>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 text-xs font-inter text-white/50 z-10 gap-4">
        <div className="flex items-center gap-2">
          <Shield size={14} className="text-emerald-400" />
          <span>{store.policy.warranty} • {store.policy.delivery}</span>
        </div>
        <div className="font-mono text-[11px] bg-black/30 px-3 py-1 rounded-full border border-white/5">
          Hotline: {store.phone} • {store.address}
        </div>
      </div>
    </div>
  );
}

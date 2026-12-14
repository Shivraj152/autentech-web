'use client';

import React from 'react';
import PhoneStatusBar from '@/components/ui/PhoneStatusBar';

interface DeviceFrameProps {
  device?: 'phone' | 'laptop';
  children: React.ReactNode;
}

export default function DeviceFrame({ device = 'phone', children }: DeviceFrameProps) {
  if (device === 'laptop') {
    return (
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center select-none group">
        {/* MacBook Display Lid */}
        <div className="w-full bg-[#1e2029] rounded-t-2xl p-[3px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(59,130,246,0.1)] border border-[#363a4a] relative">
          {/* Outer aluminum edge highlight */}
          <div className="w-full bg-[#0a0c12] rounded-t-[14px] p-2 relative flex flex-col border border-black/80">
            {/* Top camera housing notch */}
            <div className="w-28 h-3.5 bg-black rounded-b-lg mx-auto -mt-2 mb-1 flex items-center justify-center gap-2 z-20 shadow-md">
              <div className="w-1.5 h-1.5 rounded-full bg-[#111] border border-[#222] flex items-center justify-center">
                <div className="w-0.5 h-0.5 rounded-full bg-[#1d4ed8]/80" />
              </div>
              <div className="w-1 h-1 rounded-full bg-[#052e16]" />
            </div>

            {/* Laptop Screen Content */}
            <div className="w-full bg-bg rounded-lg overflow-hidden border border-hair/40 aspect-[16/10] relative flex flex-col shadow-inner">
              {/* Glass Specular Reflection Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] pointer-events-none z-10" />
              {children}
            </div>
          </div>
        </div>

        {/* Laptop Aluminum Base & Hinge */}
        <div className="w-[106%] h-4 bg-gradient-to-b from-[#2a2d3a] via-[#1a1c24] to-[#12131a] rounded-b-2xl border-b border-x border-[#3b3f52] flex items-center justify-center relative shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
          {/* Center thumb notch */}
          <div className="w-20 h-1.5 bg-[#0f1016] rounded-b-md border-t border-[#3b3f52]/40" />
        </div>
      </div>
    );
  }

  // Realistic iPhone Titanium Chassis
  return (
    <div className="w-full max-w-[325px] sm:max-w-[340px] mx-auto relative select-none group">
      {/* Side Hardware Buttons (Action Button & Volume left, Power right) */}
      <div className="absolute -left-[3px] top-24 w-[3px] h-7 bg-gradient-to-r from-[#5a5d66] to-[#2d2f36] rounded-l-sm" />
      <div className="absolute -left-[3px] top-36 w-[3px] h-12 bg-gradient-to-r from-[#5a5d66] to-[#2d2f36] rounded-l-sm" />
      <div className="absolute -left-[3px] top-52 w-[3px] h-12 bg-gradient-to-r from-[#5a5d66] to-[#2d2f36] rounded-l-sm" />
      <div className="absolute -right-[3px] top-36 w-[3px] h-16 bg-gradient-to-l from-[#5a5d66] to-[#2d2f36] rounded-r-sm" />

      {/* Titanium Outer Rim (Precision Beveled Metal Finish) */}
      <div className="w-full p-[3px] rounded-[52px] bg-gradient-to-b from-[#8e929d] via-[#484b54] to-[#7a7d88] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9),0_0_35px_rgba(59,130,246,0.12)] border border-white/20 relative">
        {/* Antenna band cuts */}
        <div className="absolute top-12 left-0 w-[3px] h-1 bg-[#1a1b20]" />
        <div className="absolute top-12 right-0 w-[3px] h-1 bg-[#1a1b20]" />
        <div className="absolute bottom-14 left-0 w-[3px] h-1 bg-[#1a1b20]" />
        <div className="absolute bottom-14 right-0 w-[3px] h-1 bg-[#1a1b20]" />

        {/* Inner OLED Bezel */}
        <div className="w-full bg-black rounded-[49px] p-[8px] relative flex flex-col border border-black/90">
          
          {/* Phone Display Area */}
          <div className="w-full bg-[#07090e] rounded-[42px] overflow-hidden border border-white/10 aspect-[9/19] relative flex flex-col shadow-inner">
            
            {/* Top iOS Status Bar & Centered Dynamic Island */}
            <PhoneStatusBar
              testId="device-phone-status-bar"
              className="px-4 pt-2.5 pb-1.5 shrink-0"
            />

            {/* Screen Glass Specular Reflection Sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06] pointer-events-none z-20" />

            {/* Content Slot */}
            <div className="flex-1 w-full relative z-10 flex flex-col overflow-hidden">
              {children}
            </div>

            {/* Bottom iOS Home Indicator Bar */}
            <div className="w-full py-2 flex justify-center items-center z-30 bg-transparent">
              <div className="w-28 h-1 bg-white/50 rounded-full shadow-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

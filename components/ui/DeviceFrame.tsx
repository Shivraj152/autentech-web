import React from 'react';

interface DeviceFrameProps {
  device?: 'phone' | 'laptop';
  children: React.ReactNode;
}

export default function DeviceFrame({ device = 'phone', children }: DeviceFrameProps) {
  if (device === 'laptop') {
    return (
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
        {/* Laptop Screen Body */}
        <div className="w-full bg-[#0b0d14] rounded-t-xl border-t border-x border-hair p-2 shadow-2 relative">
          {/* Web camera dot */}
          <div className="w-1.5 h-1.5 rounded-full bg-hair mx-auto mb-1.5" />
          <div className="w-full bg-bg rounded-lg overflow-hidden border border-hair/50 aspect-[16/10] relative">
            {children}
          </div>
        </div>
        {/* Laptop Base */}
        <div className="w-[108%] h-3.5 bg-[#181b26] rounded-b-xl border-b border-x border-hair flex items-center justify-center relative shadow-3">
          <div className="w-16 h-1 bg-hair/60 rounded-full" />
        </div>
      </div>
    );
  }

  // Phone Frame (§5.6: 36px radius, glass surface, lime glow)
  return (
    <div className="w-full max-w-[320px] mx-auto p-3 rounded-[36px] bg-[#0b0d14] border-[1.5px] border-hair shadow-[0_0_24px_rgba(198,255,61,0.08)] relative">
      {/* Top speaker notch */}
      <div className="w-20 h-3.5 bg-bg-2 rounded-full mx-auto mb-2 flex items-center justify-center">
        <div className="w-8 h-1 bg-hair/80 rounded-full" />
      </div>

      <div className="w-full bg-bg rounded-[24px] overflow-hidden border border-hair/40 aspect-[9/18] relative flex flex-col">
        {children}
      </div>

      {/* Bottom home indicator line */}
      <div className="w-24 h-1 bg-hair/60 rounded-full mx-auto mt-2" />
    </div>
  );
}

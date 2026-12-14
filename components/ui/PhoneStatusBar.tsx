'use client';

import React, { useEffect, useState } from 'react';
import { Wifi } from 'lucide-react';

interface BatteryManagerLike {
  level: number;
  charging: boolean;
  addEventListener?: (event: string, listener: () => void) => void;
  removeEventListener?: (event: string, listener: () => void) => void;
}

interface PhoneStatusBarProps {
  className?: string;
  showBatteryPct?: boolean;
  testId?: string;
}

/** Formats current local device time as compact H:MM without AM/PM clutter. */
function formatLocalClock(): string {
  try {
    return new Date()
      .toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
      .replace(/\s?[AP]M/i, '');
  } catch {
    return '9:41';
  }
}

/**
 * Shared mobile status bar with live clock, centered Dynamic Island pill,
 * cellular signal, Wi-Fi indicator, and real-time battery level.
 */
export default function PhoneStatusBar({
  className = '',
  showBatteryPct = true,
  testId,
}: PhoneStatusBarProps) {
  const [phoneTime, setPhoneTime] = useState('9:41');
  const [batteryPct, setBatteryPct] = useState(94);
  const [isCharging, setIsCharging] = useState(false);

  useEffect(() => {
    const syncClock = () => setPhoneTime(formatLocalClock());
    syncClock();
    const clockTimer = window.setInterval(syncClock, 15000);

    let batteryObj: BatteryManagerLike | null = null;
    const syncBattery = () => {
      if (!batteryObj) return;
      setBatteryPct(Math.round(batteryObj.level * 100));
      setIsCharging(Boolean(batteryObj.charging));
    };

    const navWithBattery = navigator as Navigator & {
      getBattery?: () => Promise<BatteryManagerLike>;
    };
    if (typeof navWithBattery.getBattery === 'function') {
      navWithBattery
        .getBattery()
        .then((bat) => {
          batteryObj = bat;
          syncBattery();
          bat.addEventListener?.('levelchange', syncBattery);
          bat.addEventListener?.('chargingchange', syncBattery);
        })
        .catch(() => {});
    }

    return () => {
      window.clearInterval(clockTimer);
      batteryObj?.removeEventListener?.('levelchange', syncBattery);
      batteryObj?.removeEventListener?.('chargingchange', syncBattery);
    };
  }, []);

  return (
    <div
      data-testid={testId}
      className={`relative z-30 grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-[11px] font-semibold tracking-tight select-none text-white ${className}`}
    >
      {/* Left: Live Local Time */}
      <span className="justify-self-start tabular-nums pl-1 text-white/95 font-mono text-[11px] whitespace-nowrap">
        {phoneTime}
      </span>

      {/* Center: Dynamic Island Notch */}
      <div
        className="justify-self-center w-[84px] h-[22px] rounded-full bg-black border border-white/12 flex items-center justify-between px-2.5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.85)]"
        aria-hidden="true"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#0a0d18] border border-white/15 flex items-center justify-center relative overflow-hidden">
          <div className="w-1 h-1 rounded-full bg-[#38bdf8]/80" />
        </div>
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/70" />
      </div>

      {/* Right: Cellular Signal + Wi-Fi + Live Battery */}
      <div className="justify-self-end flex items-center gap-1 pr-0.5 text-white/95 whitespace-nowrap">
        <svg viewBox="0 0 16 12" className="w-3 h-2.5 fill-current shrink-0" aria-hidden="true">
          <rect x="0" y="8" width="2.5" height="4" rx="0.7" />
          <rect x="4" y="6" width="2.5" height="6" rx="0.7" />
          <rect x="8" y="3.5" width="2.5" height="8.5" rx="0.7" />
          <rect x="12" y="1" width="2.5" height="11" rx="0.7" />
        </svg>
        <Wifi className="w-3 h-3 shrink-0" aria-hidden="true" />
        <div className="flex items-center gap-1" aria-label={`Battery ${batteryPct}%`}>
          {showBatteryPct && (
            <span className="text-[9px] font-mono tabular-nums text-white/85">
              {batteryPct}%
            </span>
          )}
          <div className="flex items-center">
            <div className="w-[18px] h-[10px] rounded-[3px] border border-white/75 p-[1.5px] flex items-center">
              <div
                className={`h-full rounded-[1.5px] ${
                  isCharging || batteryPct > 25 ? 'bg-[#22c55e]' : 'bg-amber-400'
                }`}
                style={{ width: `${Math.max(15, Math.min(100, batteryPct))}%` }}
              />
            </div>
            <span className="w-[1.5px] h-[4px] bg-white/75 rounded-r-sm ml-[1px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

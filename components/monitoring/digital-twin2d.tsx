'use client';

import React from 'react';
import { useProcessPlantStore } from '@/store/process-plant-store';
import { Card } from '@/components/ui/card';

const temperature_fill_color = (temperature: number): string => {
  if (temperature < 65) return '#38bdf8';
  if (temperature <= 85) return '#22c55e';
  return '#f97316';
};

const valve_fill_color = (open: boolean): string => (open ? '#22c55e' : '#ef4444');

function ValveSymbol({ x, y, label, open }: { x: number; y: number; label: string; open: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="16" fill={valve_fill_color(open)} opacity="0.9" />
      <path d="M-9 -9 L9 9 M-9 9 L9 -9" stroke="white" strokeWidth="3" strokeLinecap="round" opacity={open ? 0.2 : 1} />
      <text x="0" y="-22" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold dark:fill-slate-300">
        {label}
      </text>
    </g>
  );
}

function PumpSymbol({ x, y, label, running }: { x: number; y: number; label: string; running: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="22" fill={running ? '#16a34a' : '#64748b'} opacity="0.95" />
      <g transform={running ? 'rotate(0)' : 'rotate(0)'}>
        <path d="M0 -12 L8 0 L0 12 L-8 0 Z" fill="white">
          {running ? <animateTransform attributeName="transform" attributeType="XML" type="rotate" from="0 0 0" to="360 0 0" dur="1.3s" repeatCount="indefinite" /> : null}
        </path>
      </g>
      <text x="0" y="36" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold dark:fill-slate-300">
        {label}
      </text>
    </g>
  );
}

function Tank({
  x,
  y,
  width,
  height,
  fillLevel,
  fillColor,
  title,
  subtitle,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  fillLevel: number;
  fillColor: string;
  title: string;
  subtitle: string;
}) {
  const clamped = Math.max(0, Math.min(100, fillLevel));
  const innerHeight = height - 18;
  const liquidHeight = (innerHeight * clamped) / 100;

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width={width} height={height} rx="12" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <rect x="8" y={height - liquidHeight - 8} width={width - 16} height={liquidHeight} rx="8" fill={fillColor} opacity="0.75" />
      <rect x="0" y="0" width={width} height={height} rx="12" fill="none" stroke="#0f172a" strokeWidth="1.5" />
      <text x={width / 2} y={-10} textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">
        {title}
      </text>
      <text x={width / 2} y={height + 16} textAnchor="middle" className="fill-slate-600 text-[10px] font-medium dark:fill-slate-400">
        {subtitle}
      </text>
    </g>
  );
}

export function DigitalTwin2D() {
  const process_status = useProcessPlantStore((state) => state.process_status);
  const system_time = useProcessPlantStore((state) => state.system_time);
  const control_mode = useProcessPlantStore((state) => state.control_mode);
  const T1_Diverted = useProcessPlantStore((state) => state.T1_Diverted);
  const T2_Heated_Vessel = useProcessPlantStore((state) => state.T2_Heated_Vessel);
  const T2_Setpoint = useProcessPlantStore((state) => state.T2_Setpoint);
  const T3_Feed = useProcessPlantStore((state) => state.T3_Feed);
  const T4_Holding = useProcessPlantStore((state) => state.T4_Holding);
  const L1_Feed_Tank_Level = useProcessPlantStore((state) => state.L1_Feed_Tank_Level);
  const HL_High_Level_OK = useProcessPlantStore((state) => state.HL_High_Level_OK);
  const LL_Low_Level_OK = useProcessPlantStore((state) => state.LL_Low_Level_OK);
  const F1_Flow = useProcessPlantStore((state) => state.F1_Flow);
  const N1_Feed_Pump = useProcessPlantStore((state) => state.N1_Feed_Pump);
  const N2_HW_Pump = useProcessPlantStore((state) => state.N2_HW_Pump);
  const SOL1_Alarm_Valve = useProcessPlantStore((state) => state.SOL1_Alarm_Valve);
  const SOL2_Feed = useProcessPlantStore((state) => state.SOL2_Feed);
  const SOL3_Cold_Water = useProcessPlantStore((state) => state.SOL3_Cold_Water);
  const SOL4_Wash_Seq = useProcessPlantStore((state) => state.SOL4_Wash_Seq);
  const SOL5_Wash_Seq = useProcessPlantStore((state) => state.SOL5_Wash_Seq);
  const V1_Inlet = useProcessPlantStore((state) => state.V1_Inlet);
  const V3_Recycle = useProcessPlantStore((state) => state.V3_Recycle);

  const vessel_fill = Math.max(8, Math.min(100, (L1_Feed_Tank_Level * 0.7) + (T2_Heated_Vessel / 2)));
  const vessel_color = temperature_fill_color(T2_Heated_Vessel);
  const tank_fill_color = temperature_fill_color(T3_Feed);

  const status_badge =
    process_status === 'RUNNING'
      ? 'bg-emerald-500 text-white'
      : process_status === 'ALARMING'
        ? 'bg-rose-500 text-white'
        : 'bg-slate-300 text-slate-800 dark:bg-slate-700 dark:text-slate-100';

  return (
    <Card className="overflow-hidden border-slate-200/80 bg-slate-50 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-500">Process schematic</div>
          <div className="text-xl font-black text-slate-900 dark:text-slate-50">HTST Pasteurization Mini-Plant</div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={`rounded-full px-3 py-1 ${status_badge}`}>{process_status}</span>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">{control_mode}</span>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">{system_time}</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 1280 720" className="h-[620px] w-full min-w-[1080px]">
          <defs>
            <linearGradient id="pipeGradient" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1280" height="720" rx="24" fill="#f8fafc" />

          <path d="M 120 150 H 250" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 120 240 H 250" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 250 195 H 360" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 360 195 H 500" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 500 195 H 650" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 650 195 H 790" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 790 195 H 930" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 930 195 H 1070" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />

          <path d="M 250 320 H 420" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 420 320 H 620" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 620 320 H 760" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 760 320 H 930" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 930 320 H 1080" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />

          <Tank x={40} y={80} width={110} height={120} fillLevel={L1_Feed_Tank_Level} fillColor={tank_fill_color} title="Feed Tank A" subtitle={`L1 ${L1_Feed_Tank_Level.toFixed(0)}%`} />
          <Tank x={40} y={250} width={110} height={120} fillLevel={Math.max(0, 100 - L1_Feed_Tank_Level)} fillColor={tank_fill_color} title="Feed Tank B" subtitle="Reserve / wash" />

          <ValveSymbol x={180} y={150} label="V1" open={V1_Inlet} />
          <ValveSymbol x={180} y={240} label="SOL2" open={SOL2_Feed} />
          <ValveSymbol x={305} y={195} label="N1" open={N1_Feed_Pump} />
          <PumpSymbol x={360} y={195} label="N1 Feed" running={N1_Feed_Pump} />

          <g transform="translate(480 120)">
            <rect x="0" y="0" width="170" height="120" rx="16" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
            <path d="M 18 35 H 152 M 18 60 H 152 M 18 85 H 152" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
            <text x="85" y="-10" textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">HEX 1</text>
          </g>

          <g transform="translate(680 120)">
            <rect x="0" y="0" width="170" height="120" rx="16" fill="#ecfeff" stroke="#06b6d4" strokeWidth="2" />
            <path d="M 18 35 H 152 M 18 60 H 152 M 18 85 H 152" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
            <text x="85" y="-10" textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">HEX 2</text>
          </g>

          <g transform="translate(880 120)">
            <rect x="0" y="0" width="170" height="120" rx="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <path d="M 18 35 H 152 M 18 60 H 152 M 18 85 H 152" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
            <text x="85" y="-10" textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">HEX 3</text>
          </g>

          <g transform="translate(1080 130)">
            <rect x="0" y="0" width="120" height="220" rx="22" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <rect x="12" y={220 - (198 * vessel_fill) / 100} width="96" height={(198 * vessel_fill) / 100} rx="14" fill={vessel_color} opacity="0.85" />
            <rect x="12" y="12" width="96" height="198" rx="14" fill="none" stroke="#1e3a8a" strokeWidth="1.5" />
            <path d="M 48 18 C 70 55, 70 170, 48 202 C 26 170, 26 55, 48 18" fill="none" stroke="#1d4ed8" strokeWidth="3" />
            <text x="60" y="-10" textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">Heated Vessel N2</text>
            <text x="60" y="236" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">T2 {T2_Heated_Vessel.toFixed(1)}°C / SP {T2_Setpoint.toFixed(1)}°C</text>
          </g>

          <PumpSymbol x={1040} y={285} label="N2 HW" running={N2_HW_Pump} />
          <ValveSymbol x={995} y={320} label="SOL1" open={SOL1_Alarm_Valve} />

          <g transform="translate(180 420)">
            <rect x="0" y="0" width="800" height="90" rx="18" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            <path d="M 40 45 H 760" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
            <text x="400" y="28" textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">Holding Tube</text>
          </g>

          <ValveSymbol x={250} y={320} label="SOL3" open={SOL3_Cold_Water} />
          <ValveSymbol x={480} y={320} label="SOL4" open={SOL4_Wash_Seq} />
          <ValveSymbol x={650} y={320} label="SOL5" open={SOL5_Wash_Seq} />
          <ValveSymbol x={820} y={320} label="V3" open={V3_Recycle} />

          <g transform="translate(520 470)">
            <rect x="0" y="0" width="170" height="120" rx="18" fill="#ecfccb" stroke="#65a30d" strokeWidth="2" />
            <text x="85" y="28" textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">Holding Dead Time</text>
            <text x="85" y="58" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">T4 {T4_Holding.toFixed(1)}°C</text>
            <text x="85" y="82" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">F1 {F1_Flow.toFixed(1)} L/h</text>
          </g>

          <path d="M 930 460 H 1135 V 360" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 1080 460 H 1165" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 1165 360 V 265" stroke="url(#pipeGradient)" strokeWidth="10" strokeLinecap="round" />

          <g transform="translate(1170 240)">
            <rect x="0" y="0" width="70" height="110" rx="16" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
            <text x="35" y="45" textAnchor="middle" className="fill-slate-800 text-[12px] font-black dark:fill-slate-200">Diverted</text>
            <text x="35" y="68" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">T1</text>
            <text x="35" y="88" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">{T1_Diverted.toFixed(1)}°C</text>
          </g>

          <g transform="translate(1040 570)">
            <rect x="0" y="0" width="170" height="80" rx="16" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
            <text x="85" y="30" textAnchor="middle" className="fill-slate-900 text-[12px] font-black dark:fill-slate-100">Alarm / Safety</text>
            <text x="85" y="54" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">HL {HL_High_Level_OK ? 'OK' : 'HIGH'} · LL {LL_Low_Level_OK ? 'OK' : 'LOW'}</text>
          </g>

          <text x="70" y="690" className="fill-slate-500 text-[11px] font-semibold">L1 Feed Level</text>
          <text x="300" y="690" className="fill-slate-500 text-[11px] font-semibold">T3 Feed</text>
          <text x="560" y="690" className="fill-slate-500 text-[11px] font-semibold">T4 Holding</text>
          <text x="840" y="690" className="fill-slate-500 text-[11px] font-semibold">T2 Heated Vessel</text>
        </svg>
      </div>
    </Card>
  );
}

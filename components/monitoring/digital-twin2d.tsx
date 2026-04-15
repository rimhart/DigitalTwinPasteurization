'use client';

import React from 'react';
import { useProcessPlantStore } from '@/store/process-plant-store';
import { Card } from '@/components/ui/card';

const temperature_fill_color = (temperature: number): string => {
<<<<<<< HEAD
  if (temperature < 65) return '#38bdf8';
=======
  if (temperature < 65) return '#3b82f6';
>>>>>>> 26b1202 (second commit for the graph)
  if (temperature <= 85) return '#22c55e';
  return '#f97316';
};

<<<<<<< HEAD
const valve_fill_color = (open: boolean): string => (open ? '#22c55e' : '#ef4444');

function ValveSymbol({ x, y, label, open }: { x: number; y: number; label: string; open: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="16" fill={valve_fill_color(open)} opacity="0.9" />
      <path d="M-9 -9 L9 9 M-9 9 L9 -9" stroke="white" strokeWidth="3" strokeLinecap="round" opacity={open ? 0.2 : 1} />
      <text x="0" y="-22" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold dark:fill-slate-300">
=======
type ThemeMode = 'light' | 'dark';

const THEME_PALETTE = {
  light: {
    card: 'border-slate-200 bg-white shadow-sm',
    panel: '#ffffff',
    panelBorder: '#171717',
    canvas: '#ffffff',
    canvasBorder: '#d4d4d8',
    text: '#111827',
    muted: '#52525b',
    line: '#111827',
    secondaryLine: '#6b7280',
    product: '#111827',
    hot: '#f97316',
    cold: '#2563eb',
    recycle: '#7c3aed',
    valveOpen: '#111827',
    valveClosed: '#111827',
    valveFill: '#ffffff',
    pumpRunning: '#ffffff',
    pumpStopped: '#f4f4f5',
    tagFill: '#ffffff',
    tagStroke: '#111827',
    tagText: '#111827',
    labelBg: 'transparent',
  },
  dark: {
    card: 'border-slate-700 bg-[#0f1115] shadow-xl',
    panel: '#181b20',
    panelBorder: '#4b5563',
    canvas: '#23272d',
    canvasBorder: '#3f4650',
    text: '#f8fafc',
    muted: '#cbd5e1',
    line: '#f8fafc',
    secondaryLine: '#9ca3af',
    product: '#61c03d',
    hot: '#fb923c',
    cold: '#60a5fa',
    recycle: '#f59e0b',
    valveOpen: '#c4f18a',
    valveClosed: '#fda4af',
    valveFill: '#15191f',
    pumpRunning: '#c4f18a',
    pumpStopped: '#30343b',
    tagFill: '#15191f',
    tagStroke: '#6b7280',
    tagText: '#e2e8f0',
    labelBg: 'transparent',
  },
} as const;

function useThemeMode(): ThemeMode {
  const [theme, set_theme] = React.useState<ThemeMode>('light');

  React.useEffect(() => {
    const update_theme = () => {
      set_theme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    };

    update_theme();

    const observer = new MutationObserver(update_theme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return theme;
}

function ValveIcon({ x, y, id, open, palette }: { x: number; y: number; id: string; open: boolean; palette: (typeof THEME_PALETTE)[ThemeMode] }) {
  const color = open ? palette.valveOpen : palette.valveClosed;

  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -10 -10 L 0 0 L -10 10" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M 10 -10 L 0 0 L 10 10" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {!open ? <path d="M -8 -8 L 8 8" stroke={palette.canvas} strokeWidth="1.8" /> : null}
      <text x="0" y="-16" textAnchor="middle" fill={palette.text} fontSize="11" fontWeight="700">
        {id}
      </text>
    </g>
  );
}

function PumpIcon({ x, y, id, running, palette }: { x: number; y: number; id: string; running: boolean; palette: (typeof THEME_PALETTE)[ThemeMode] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="18" fill={running ? palette.pumpRunning : palette.pumpStopped} stroke={palette.secondaryLine} strokeWidth="1.7" />
      <path d="M -7 0 L 0 -7 L 7 0 L 0 7 Z" fill={running ? '#111827' : palette.secondaryLine}>
        {running ? (
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from="0 0 0"
            to="360 0 0"
            dur="1.2s"
            repeatCount="indefinite"
          />
        ) : null}
      </path>
      <text x="0" y="-24" textAnchor="middle" fill={palette.text} fontSize="11" fontWeight="700">
        {id}
      </text>
    </g>
  );
}

function Tag({ x, y, label, palette }: { x: number; y: number; label: string; palette: (typeof THEME_PALETTE)[ThemeMode] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-13" y="-11" width="26" height="22" rx="7" fill={palette.tagFill} stroke={palette.tagStroke} strokeWidth="1.5" />
      <text x="0" y="4" textAnchor="middle" fill={palette.tagText} fontSize="10" fontWeight="700">
>>>>>>> 26b1202 (second commit for the graph)
        {label}
      </text>
    </g>
  );
}

<<<<<<< HEAD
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
=======
function LegendLine({
  x,
  y,
  color,
  label,
  textColor,
  dash = '8 6',
}: {
  x: number;
  y: number;
  color: string;
  label: string;
  textColor: string;
  dash?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M 0 8 H 42" stroke={color} strokeWidth="2.5" strokeDasharray={dash} />
      <text x="50" y="12" fill={textColor} fontSize="12">
        {label}
>>>>>>> 26b1202 (second commit for the graph)
      </text>
    </g>
  );
}

export function DigitalTwin2D() {
<<<<<<< HEAD
  const process_status = useProcessPlantStore((state) => state.process_status);
  const system_time = useProcessPlantStore((state) => state.system_time);
  const control_mode = useProcessPlantStore((state) => state.control_mode);
=======
  const theme = useThemeMode();
  const palette = THEME_PALETTE[theme];

  const process_status = useProcessPlantStore((state) => state.process_status);
  const system_time = useProcessPlantStore((state) => state.system_time);
  const control_mode = useProcessPlantStore((state) => state.control_mode);

>>>>>>> 26b1202 (second commit for the graph)
  const T1_Diverted = useProcessPlantStore((state) => state.T1_Diverted);
  const T2_Heated_Vessel = useProcessPlantStore((state) => state.T2_Heated_Vessel);
  const T2_Setpoint = useProcessPlantStore((state) => state.T2_Setpoint);
  const T3_Feed = useProcessPlantStore((state) => state.T3_Feed);
  const T4_Holding = useProcessPlantStore((state) => state.T4_Holding);
  const L1_Feed_Tank_Level = useProcessPlantStore((state) => state.L1_Feed_Tank_Level);
  const HL_High_Level_OK = useProcessPlantStore((state) => state.HL_High_Level_OK);
  const LL_Low_Level_OK = useProcessPlantStore((state) => state.LL_Low_Level_OK);
  const F1_Flow = useProcessPlantStore((state) => state.F1_Flow);
<<<<<<< HEAD
=======

>>>>>>> 26b1202 (second commit for the graph)
  const N1_Feed_Pump = useProcessPlantStore((state) => state.N1_Feed_Pump);
  const N2_HW_Pump = useProcessPlantStore((state) => state.N2_HW_Pump);
  const SOL1_Alarm_Valve = useProcessPlantStore((state) => state.SOL1_Alarm_Valve);
  const SOL2_Feed = useProcessPlantStore((state) => state.SOL2_Feed);
  const SOL3_Cold_Water = useProcessPlantStore((state) => state.SOL3_Cold_Water);
  const SOL4_Wash_Seq = useProcessPlantStore((state) => state.SOL4_Wash_Seq);
  const SOL5_Wash_Seq = useProcessPlantStore((state) => state.SOL5_Wash_Seq);
  const V1_Inlet = useProcessPlantStore((state) => state.V1_Inlet);
  const V3_Recycle = useProcessPlantStore((state) => state.V3_Recycle);

<<<<<<< HEAD
  const vessel_fill = Math.max(8, Math.min(100, (L1_Feed_Tank_Level * 0.7) + (T2_Heated_Vessel / 2)));
  const vessel_color = temperature_fill_color(T2_Heated_Vessel);
  const tank_fill_color = temperature_fill_color(T3_Feed);

  const status_badge =
=======
  const statusColor =
>>>>>>> 26b1202 (second commit for the graph)
    process_status === 'RUNNING'
      ? 'bg-emerald-500 text-white'
      : process_status === 'ALARMING'
        ? 'bg-rose-500 text-white'
<<<<<<< HEAD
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
=======
        : theme === 'dark'
          ? 'bg-slate-500 text-white'
          : 'bg-slate-200 text-slate-800';

  const vessel_fill = Math.max(12, Math.min(100, (L1_Feed_Tank_Level * 0.7) + T2_Heated_Vessel / 2));
  const vessel_fill_color = temperature_fill_color(T2_Heated_Vessel);
  const feed_fill = Math.max(10, Math.min(88, L1_Feed_Tank_Level));

  return (
    <Card className={`overflow-hidden p-4 ${palette.card}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">HTST Process Schematic</div>
          <div className="text-lg font-black text-inherit">P&amp;ID Style Digital Twin View</div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={`rounded-full px-3 py-1 ${statusColor}`}>{process_status}</span>
          <span className={`rounded-full border px-3 py-1 ${theme === 'dark' ? 'border-slate-600 bg-slate-900 text-slate-200' : 'border-slate-300 bg-white text-slate-800'}`}>{control_mode}</span>
          <span className={`rounded-full border px-3 py-1 font-mono ${theme === 'dark' ? 'border-slate-600 bg-slate-900 text-slate-300' : 'border-slate-300 bg-white text-slate-700'}`}>{system_time}</span>
        </div>
      </div>

      <div className={`overflow-x-auto rounded-xl border ${theme === 'dark' ? 'border-slate-700 bg-[#181b20]' : 'border-slate-300 bg-white'}`}>
        <svg viewBox="0 0 1320 720" className="h-[620px] w-full min-w-[1120px]">
          <defs>
            <marker id="arrow-product" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 z" fill={palette.product} />
            </marker>
            <marker id="arrow-hot" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 z" fill={palette.hot} />
            </marker>
            <marker id="arrow-cold" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 z" fill={palette.cold} />
            </marker>
            <marker id="arrow-recycle" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 z" fill={palette.recycle} />
            </marker>
          </defs>

          <rect x="0" y="0" width="1320" height="720" fill={palette.canvas} />

          <g stroke={theme === 'dark' ? '#3a414a' : '#d4d4d8'} strokeDasharray="4 4">
            <rect x="24" y="18" width="284" height="220" rx="8" fill="none" />
            <rect x="962" y="24" width="178" height="170" rx="8" fill="none" />
          </g>

          <g>
            <text x="28" y="40" fill={palette.text} fontSize="16" fontWeight="700">Wash/treat sequencing</text>
            <ValveIcon x={44} y={76} id="SOL4" open={SOL4_Wash_Seq} palette={palette} />
            <ValveIcon x={138} y={76} id="SOL5" open={SOL5_Wash_Seq} palette={palette} />
            <rect x="200" y="54" width="86" height="54" rx="6" fill={theme === 'dark' ? '#1b1f26' : '#ffffff'} stroke={theme === 'dark' ? '#7c7f86' : '#111827'} />
            <text x="216" y="77" fill={palette.text} fontSize="12" fontWeight="700">Alarms</text>
            <text x="220" y="96" fill={HL_High_Level_OK ? '#22c55e' : '#ef4444'} fontSize="12" fontWeight="700">HL</text>
            <text x="244" y="96" fill={palette.text} fontSize="12" fontWeight="700">•</text>
            <text x="255" y="96" fill={LL_Low_Level_OK ? '#22c55e' : '#ef4444'} fontSize="12" fontWeight="700">LL</text>
          </g>

          <g>
            <text x="50" y="286" fill={palette.text} fontSize="17" fontWeight="700">Feed</text>
            <rect x="28" y="304" width="86" height="140" rx="8" fill={theme === 'dark' ? '#1b1f26' : '#ffffff'} stroke={palette.text} strokeWidth="2" />
            <rect x="32" y={304 + (88 - feed_fill)} width="78" height={feed_fill + 40} rx="4" fill={theme === 'dark' ? '#94a3b8' : '#cbd5e1'} opacity="0.85" />
            <text x="40" y="332" fill={palette.text} fontSize="14" fontWeight="700">HL</text>
            <text x="40" y="436" fill="#60a5fa" fontSize="14" fontWeight="700">LL</text>
            <text x="60" y="466" fill={palette.text} fontSize="14" fontWeight="700">Tank</text>
            <Tag x={148} y={340} label="L1" palette={palette} />
            <text x="26" y="468" fill={palette.text} fontSize="12" fontWeight="700">Tank A</text>
          </g>

          <g>
            <text x="160" y="286" fill={palette.text} fontSize="17" fontWeight="700">Tank B</text>
            <rect x="160" y="304" width="86" height="140" rx="8" fill={theme === 'dark' ? '#1b1f26' : '#ffffff'} stroke={palette.text} strokeWidth="2" />
            <rect x="164" y={304 + (88 - feed_fill)} width="78" height={feed_fill + 40} rx="4" fill={theme === 'dark' ? '#94a3b8' : '#cbd5e1'} opacity="0.85" />
            <Tag x={270} y={340} label="L1" palette={palette} />
            <text x="198" y="466" fill={palette.text} fontSize="12" fontWeight="700">Reserve</text>
          </g>

          <g stroke={palette.product} strokeWidth="2.8" fill="none" strokeDasharray="10 7" markerEnd="url(#arrow-product)">
            <path d="M 114 362 H 242" />
            <path d="M 296 362 H 398" />
            <path d="M 488 362 H 846" />
            <path d="M 914 362 H 980 V 292" />
          </g>

          <g stroke={palette.product} strokeWidth="2.2" fill="none" strokeDasharray="8 6" markerEnd="url(#arrow-product)">
            <path d="M 160 444 H 690 V 314" />
          </g>

          <ValveIcon x={242} y={362} id="SOL2" open={SOL2_Feed} palette={palette} />
          <ValveIcon x={372} y={362} id="V3" open={V3_Recycle} palette={palette} />
          <text x="340" y="396" fill={palette.text} fontSize="14" fontWeight="700">Recycle</text>

          <PumpIcon x={408} y={362} id="N1" running={N1_Feed_Pump} palette={palette} />
          <text x="370" y="412" fill={palette.text} fontSize="14" fontWeight="700">Feed pump</text>

          <Tag x={210} y={340} label="T3" palette={palette} />
          <text x="180" y="320" fill={palette.text} fontSize="12" fontWeight="700">T3 {T3_Feed.toFixed(1)} C</text>

          <g>
            <rect x="500" y="320" width="66" height="84" rx="5" fill={theme === 'dark' ? '#1b1f26' : '#ffffff'} stroke={theme === 'dark' ? '#8b8f97' : '#111827'} />
            <rect x="590" y="320" width="66" height="84" rx="5" fill={theme === 'dark' ? '#1b1f26' : '#ffffff'} stroke={theme === 'dark' ? '#8b8f97' : '#111827'} />
            <rect x="680" y="320" width="66" height="84" rx="5" fill={theme === 'dark' ? '#1b1f26' : '#ffffff'} stroke={theme === 'dark' ? '#8b8f97' : '#111827'} />
            <g stroke={theme === 'dark' ? '#61656d' : '#71717a'} strokeWidth="1.3">
              <path d="M 500 338 H 566 M 500 356 H 566 M 500 374 H 566" />
              <path d="M 590 338 H 656 M 590 356 H 656 M 590 374 H 656" />
              <path d="M 680 338 H 746 M 680 356 H 746 M 680 374 H 746" />
            </g>
            <text x="496" y="428" fill={palette.text} fontSize="14" fontWeight="700">HEX-1</text>
            <text x="586" y="428" fill={palette.text} fontSize="14" fontWeight="700">HEX-2</text>
            <text x="676" y="428" fill={palette.text} fontSize="14" fontWeight="700">HEX-3</text>
          </g>

          <g>
            <rect x="780" y="334" width="110" height="58" rx="5" fill={theme === 'dark' ? '#1b1f26' : '#ffffff'} stroke={theme === 'dark' ? '#8b8f97' : '#111827'} strokeDasharray="5 4" />
            <text x="796" y="355" fill={palette.text} fontSize="12" fontWeight="700">Holding</text>
            <text x="796" y="372" fill={palette.text} fontSize="12" fontWeight="700">tube</text>
            <text x="796" y="388" fill={palette.text} fontSize="12" fontWeight="700">dead time</text>
          </g>

          <Tag x={760} y={360} label="F1" palette={palette} />
          <text x="740" y="322" fill={palette.text} fontSize="12" fontWeight="700">F1 {F1_Flow.toFixed(1)} L/h</text>

          <Tag x={860} y={442} label="T4" palette={palette} />
          <text x="840" y="464" fill={palette.hot} fontSize="13" fontWeight="700">T4 {T4_Holding.toFixed(1)} C</text>

          <g stroke={palette.hot} strokeWidth="2.6" fill="none" strokeDasharray="8 6" markerEnd="url(#arrow-hot)">
            <path d="M 850 436 H 1184" />
            <path d="M 1184 436 V 378" />
          </g>
          <text x="986" y="428" fill={palette.hot} fontSize="14" fontWeight="700">Hot water</text>

          <g stroke={palette.cold} strokeWidth="2.6" fill="none" strokeDasharray="8 6" markerEnd="url(#arrow-cold)">
            <path d="M 64 580 H 480" />
            <path d="M 510 580 V 410" />
          </g>
          <text x="18" y="585" fill={palette.text} fontSize="16" fontWeight="700">Cold water</text>
          <ValveIcon x={230} y={580} id="V1" open={V1_Inlet} palette={palette} />
          <ValveIcon x={320} y={580} id="SOL3" open={SOL3_Cold_Water} palette={palette} />
          <Tag x={160} y={580} label="PRV1" palette={palette} />
          <text x="478" y="588" fill={palette.text} fontSize="16" fontWeight="700">Drain</text>

          <g>
            <text x="994" y="66" fill={palette.text} fontSize="16" fontWeight="700">Diverted product</text>
            <path d="M 986 260 V 150" stroke={palette.recycle} strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#arrow-recycle)" />
            <ValveIcon x={986} y={284} id="SOL1" open={SOL1_Alarm_Valve} palette={palette} />
            <text x="1000" y="302" fill={theme === 'dark' ? '#f87171' : '#b91c1c'} fontSize="12" fontWeight="700">Alarm valve</text>
            <Tag x={950} y={250} label="T1" palette={palette} />
            <text x="915" y="270" fill={palette.text} fontSize="12" fontWeight="700">T1 {T1_Diverted.toFixed(1)} C</text>
            <path d="M 970 284 H 360 V 230 H 260" stroke={palette.recycle} strokeWidth="2.5" strokeDasharray="6 4" fill="none" markerEnd="url(#arrow-recycle)" />
            <text x="365" y="275" fill={palette.recycle} fontSize="14" fontWeight="700">Recycle stream</text>
          </g>

          <g>
            <text x="10" y="474" fill={palette.text} fontSize="17" fontWeight="700">Finished</text>
            <text x="10" y="494" fill={palette.text} fontSize="17" fontWeight="700">product</text>
            <path d="M 480 444 H 16" stroke={palette.product} strokeWidth="2.6" strokeDasharray="8 6" markerEnd="url(#arrow-product)" />
          </g>

          <g>
            <text x="1142" y="96" fill={palette.text} fontSize="16" fontWeight="700">Heated vessel</text>
            <rect x="1110" y="106" width="180" height="206" rx="12" fill={theme === 'dark' ? '#1f232a' : '#ffffff'} stroke={palette.text} strokeWidth="2" />
            <Tag x={1138} y={136} label="T2" palette={palette} />
            <rect x="1114" y="180" width="172" height="128" rx="8" fill={vessel_fill_color} opacity={theme === 'dark' ? '0.42' : '0.28'} />
            <path d="M 1128 272 C 1140 254, 1158 254, 1170 272 C 1182 290, 1200 290, 1212 272 C 1224 254, 1242 254, 1254 272" stroke={palette.hot} strokeWidth="3" fill="none" />
            <text x="1250" y="184" fill={palette.text} fontSize="13" fontWeight="700">Power</text>
            <text x="1248" y="260" fill={palette.hot} fontSize="12" fontWeight="700">HW</text>
            <text x="1246" y="278" fill={palette.hot} fontSize="12" fontWeight="700">pump</text>
            <PumpIcon x={1290} y={206} id="N2" running={N2_HW_Pump} palette={palette} />
            <text x="1168" y="338" fill={palette.text} fontSize="13" fontWeight="700">T2 {T2_Heated_Vessel.toFixed(1)} C</text>
            <text x="1168" y="355" fill={palette.hot} fontSize="12" fontWeight="700">SP {T2_Setpoint.toFixed(1)} C</text>
          </g>

          <g transform="translate(24 644)">
            <rect x="0" y="0" width="1272" height="58" rx="8" fill={theme === 'dark' ? '#171a1f' : '#f4f4f5'} stroke={theme === 'dark' ? '#3e444d' : '#d4d4d8'} />
            <LegendLine x={16} y={0} color={palette.product} label="Product flow" textColor={palette.text} />
            <LegendLine x={190} y={0} color={palette.hot} label="Hot water" textColor={palette.text} />
            <LegendLine x={324} y={0} color={palette.cold} label="Cold water" textColor={palette.text} />
            <LegendLine x={460} y={0} color={palette.recycle} label="Recycle stream" textColor={palette.text} />
            <g transform="translate(660 20)">
              <path d="M -10 -8 L 0 0 L -10 8 M 10 -8 L 0 0 L 10 8" stroke={palette.valveOpen} strokeWidth="2.4" fill="none" />
              <text x="20" y="12" fill={palette.text} fontSize="12">Valve open</text>
            </g>
            <g transform="translate(814 20)">
              <path d="M -10 -8 L 0 0 L -10 8 M 10 -8 L 0 0 L 10 8" stroke={palette.valveClosed} strokeWidth="2.4" fill="none" />
              <path d="M -8 -8 L 8 8" stroke={palette.text} strokeWidth="1.8" />
              <text x="20" y="12" fill={palette.text} fontSize="12">Valve closed</text>
            </g>
            <g transform="translate(984 20)">
              <circle cx="0" cy="0" r="10" fill={palette.valveOpen} stroke={palette.secondaryLine} />
              <text x="18" y="5" fill={palette.text} fontSize="12">Pump running</text>
            </g>
            <g transform="translate(1138 20)">
              <circle cx="0" cy="0" r="10" fill={palette.pumpStopped} stroke={palette.secondaryLine} />
              <text x="18" y="5" fill={palette.text} fontSize="12">Pump stopped</text>
            </g>
          </g>
>>>>>>> 26b1202 (second commit for the graph)
        </svg>
      </div>
    </Card>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 26b1202 (second commit for the graph)

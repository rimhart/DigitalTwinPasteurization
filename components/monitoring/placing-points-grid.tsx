'use client';

import React from 'react';
import { useProcessPlantStore } from '@/store/process-plant-store';
import { usePlcStore } from '@/store/plc-store';
import { useMQTT } from '@/hooks/use-mqtt';
import { MQTT_TOPICS } from '@/lib/mqtt/topics';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

type TemperatureRow = {
  label: string;
  value: number;
  safe_min: number;
  safe_max: number;
  setpoint?: number;
};

const temperature_badge = (value: number, safe_min: number, safe_max: number): string => {
  if (value < safe_min) return 'bg-sky-500/15 text-sky-700 dark:text-sky-300';
  if (value > safe_max) return 'bg-rose-500/15 text-rose-700 dark:text-rose-300';
  return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
};

function DataRow({ label, value, suffix, tone }: { label: string; value: string | number; suffix?: string; tone?: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</div>
      </div>
      <div className={`rounded-lg px-3 py-1.5 text-sm font-black ${tone ?? 'bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-50'}`}>
        {value}{suffix ?? ''}
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onCheckedChange,
  description,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  description: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
      <div>
        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{label}</div>
        <div className="text-xs text-slate-500">{description}</div>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

export function PlacingPointsGrid() {
  const process_status = useProcessPlantStore((state) => state.process_status);
  const system_time = useProcessPlantStore((state) => state.system_time);
  const T1_Diverted = useProcessPlantStore((state) => state.T1_Diverted);
  const T2_Heated_Vessel = useProcessPlantStore((state) => state.T2_Heated_Vessel);
  const T2_Setpoint = useProcessPlantStore((state) => state.T2_Setpoint);
  const T3_Feed = useProcessPlantStore((state) => state.T3_Feed);
  const T4_Holding = useProcessPlantStore((state) => state.T4_Holding);
  const L1_Feed_Tank_Level = useProcessPlantStore((state) => state.L1_Feed_Tank_Level);
  const HL_High_Level_OK = useProcessPlantStore((state) => state.HL_High_Level_OK);
  const LL_Low_Level_OK = useProcessPlantStore((state) => state.LL_Low_Level_OK);
  const F1_Flow = useProcessPlantStore((state) => state.F1_Flow);

  const sol1 = usePlcStore((state) => state.sol1);
  const sol2 = usePlcStore((state) => state.sol2);
  const sol3 = usePlcStore((state) => state.sol3);
  const sol4 = usePlcStore((state) => state.sol4);
  const sol5 = usePlcStore((state) => state.sol5);
  const v1 = usePlcStore((state) => state.v1);
  const v3 = usePlcStore((state) => state.v3);
  const n1 = usePlcStore((state) => state.n1);
  const n2 = usePlcStore((state) => state.n2);
  const heated_vessel_power = usePlcStore((state) => state.heated_vessel_power);

  const write_sol1 = usePlcStore((state) => state.write_sol1);
  const write_sol2 = usePlcStore((state) => state.write_sol2);
  const write_sol3 = usePlcStore((state) => state.write_sol3);
  const write_sol4 = usePlcStore((state) => state.write_sol4);
  const write_sol5 = usePlcStore((state) => state.write_sol5);
  const write_v1 = usePlcStore((state) => state.write_v1);
  const write_v3 = usePlcStore((state) => state.write_v3);
  const write_n1 = usePlcStore((state) => state.write_n1);
  const write_n2 = usePlcStore((state) => state.write_n2);
  const write_heated_vessel_power = usePlcStore((state) => state.write_heated_vessel_power);

  const { publish } = useMQTT();

  const temperatures: TemperatureRow[] = [
    { label: 'T1 Diverted', value: T1_Diverted, safe_min: 0, safe_max: 80 },
    { label: 'T2 Heated Vessel', value: T2_Heated_Vessel, safe_min: 65, safe_max: 85, setpoint: T2_Setpoint },
    { label: 'T3 Feed', value: T3_Feed, safe_min: 0, safe_max: 45 },
    { label: 'T4 Holding', value: T4_Holding, safe_min: 70, safe_max: 85 },
  ];

  const publish_toggle = (topic: string, setter: (value: boolean) => void, value: boolean) => {
    setter(value);
    publish(topic, { state: value });
  };

  return (
    <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
      <Card className="border-slate-200/80 p-4 dark:border-slate-800">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">HTST Mini Plant — Digital Twin HMI</div>
            <div className="text-lg font-black text-slate-900 dark:text-slate-50">Sensor and actuator summary</div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={process_status === 'RUNNING' ? 'default' : 'secondary'}>{process_status}</Badge>
            <Badge variant="outline" className="font-mono">{system_time}</Badge>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-2 text-sm font-black uppercase tracking-[0.22em] text-slate-600 dark:text-slate-300">Temperature Sensors</div>
            <div className="grid gap-3 lg:grid-cols-2">
              {temperatures.map((row) => (
                <div key={row.label} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-black text-slate-900 dark:text-slate-100">{row.label}</div>
                      <div className="text-xs text-slate-500">Safe range {row.safe_min}°C - {row.safe_max}°C</div>
                    </div>
                    <Badge className={temperature_badge(row.value, row.safe_min, row.safe_max)} variant="secondary">
                      {row.value.toFixed(1)}°C
                    </Badge>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <DataRow label="PV" value={row.value.toFixed(1)} suffix=" °C" />
                    <DataRow label="SP" value={(row.setpoint ?? row.safe_max).toFixed(1)} suffix=" °C" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm font-black uppercase tracking-[0.22em] text-slate-600 dark:text-slate-300">Level & Flow</div>
            <div className="grid gap-3 lg:grid-cols-2">
              <DataRow label="L1 Feed tank level" value={L1_Feed_Tank_Level.toFixed(1)} suffix=" %" tone="bg-sky-500/10 text-sky-700 dark:text-sky-300" />
              <DataRow label="F1 Flow" value={F1_Flow.toFixed(1)} suffix=" L/h" tone="bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" />
              <DataRow label="HL High level" value={HL_High_Level_OK ? 'OK' : 'TRIP'} tone={HL_High_Level_OK ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'} />
              <DataRow label="LL Low level" value={LL_Low_Level_OK ? 'OK' : 'TRIP'} tone={LL_Low_Level_OK ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'} />
            </div>
          </div>
        </div>
      </Card>

      <Card className="border-slate-200/80 p-4 dark:border-slate-800">
        <div className="mb-4">
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Valves & Actuators</div>
          <div className="text-lg font-black text-slate-900 dark:text-slate-50">PLC write states</div>
        </div>

        <div className="space-y-3">
          <ToggleRow label="SOL1 Alarm valve" description="Diverted product path" checked={sol1} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_SOL1, write_sol1, value)} />
          <ToggleRow label="SOL2 Feed" description="Feed line valve" checked={sol2} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_SOL2, write_sol2, value)} />
          <ToggleRow label="SOL3 Cold water" description="Cooling path" checked={sol3} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_SOL3, write_sol3, value)} />
          <ToggleRow label="SOL4 Wash sequence" description="CIP wash valve A" checked={sol4} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_SOL4, write_sol4, value)} />
          <ToggleRow label="SOL5 Wash sequence" description="CIP wash valve B" checked={sol5} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_SOL5, write_sol5, value)} />
          <ToggleRow label="V1 Inlet" description="Cold water inlet" checked={v1} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_V1, write_v1, value)} />
          <ToggleRow label="V3 Recycle" description="Recycle stream" checked={v3} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_V3, write_v3, value)} />
          <ToggleRow label="N1 Feed pump" description="Primary feed pump" checked={n1} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_N1, write_n1, value)} />
          <ToggleRow label="N2 HW pump" description="Heated vessel recirculation pump" checked={n2} onCheckedChange={(value) => publish_toggle(MQTT_TOPICS.HTST_CONTROL_N2, write_n2, value)} />
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Heated vessel power</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">Duty cycle for N2 coil</div>
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-slate-50">{heated_vessel_power}%</div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={heated_vessel_power}
            onChange={(event) => {
              const value = Number(event.target.value);
              write_heated_vessel_power(value);
              publish(MQTT_TOPICS.HTST_CONTROL_HEATED_VESSEL_POWER, { value });
            }}
            className="mt-4 h-2 w-full appearance-none rounded-full bg-slate-200 accent-emerald-500"
          />
        </div>
      </Card>
    </div>
  );
}
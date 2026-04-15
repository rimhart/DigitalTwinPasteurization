'use client';

import React from 'react';
import { useMQTT } from '@/hooks/use-mqtt';
import { useProcessPlantStore } from '@/store/process-plant-store';
import { usePlcStore } from '@/store/plc-store';
import { MQTT_TOPICS } from '@/lib/mqtt/topics';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ConveyorControlsProps {
  is_enabled?: boolean;
}

const control_mode_styles: Record<string, string> = {
  PID: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
  MRAC: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
  MPC: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
};

export function ConveyorControls({ is_enabled = true }: ConveyorControlsProps) {
  const process_status = useProcessPlantStore((state) => state.process_status);
  const system_time = useProcessPlantStore((state) => state.system_time);
  const control_mode = useProcessPlantStore((state) => state.control_mode);
  const ack_alarms_pending = useProcessPlantStore((state) => state.ack_alarms_pending);
  const set_process_status = useProcessPlantStore((state) => state.set_process_status);
  const set_ack_alarms_pending = useProcessPlantStore((state) => state.set_ack_alarms_pending);
  const set_control_mode = useProcessPlantStore((state) => state.set_control_mode);

  const write_start = usePlcStore((state) => state.write_start);
  const write_stop = usePlcStore((state) => state.write_stop);
  const write_ack_alarms = usePlcStore((state) => state.write_ack_alarms);
  const write_heated_vessel_power = usePlcStore((state) => state.write_heated_vessel_power);
  const heated_vessel_power = usePlcStore((state) => state.heated_vessel_power);

  const { publish } = useMQTT();

  const handle_start = () => {
    if (!is_enabled) return;
    set_process_status('RUNNING');
    write_start();
    publish(MQTT_TOPICS.HTST_CONTROL_START, { state: true });
  };

  const handle_stop = () => {
    if (!is_enabled) return;
    set_process_status('STOPPED');
    write_stop();
    publish(MQTT_TOPICS.HTST_CONTROL_STOP, { state: true });
  };

  const handle_ack = () => {
    if (!is_enabled) return;
    set_ack_alarms_pending(false);
    write_ack_alarms();
    publish(MQTT_TOPICS.HTST_CONTROL_ACK_ALARMS, { state: true });
  };

  const handle_mode = (mode: 'PID' | 'MRAC' | 'MPC') => {
    if (!is_enabled) return;
    set_control_mode(mode);
    publish(MQTT_TOPICS.HTST_CONTROL_MODE, { state: mode });
  };

  const disabled = !is_enabled;

  return (
    <Card className="border-slate-200/80 bg-gradient-to-br from-slate-50 to-white p-5 shadow-sm dark:border-slate-800 dark:from-slate-950 dark:to-slate-900">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Process Control</div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-50">HTST Mini Plant</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className={control_mode_styles[control_mode] ?? ''}>{control_mode}</Badge>
            <Badge variant={process_status === 'RUNNING' ? 'default' : 'outline'}>{process_status}</Badge>
            <Badge variant="outline" className="font-mono">{system_time}</Badge>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-[1.1fr_1fr]">
          <div className="grid gap-3 sm:grid-cols-3">
            <Button size="lg" className="h-16 rounded-2xl text-lg font-black shadow-lg shadow-emerald-500/20" onClick={handle_start} disabled={disabled}>
              START
            </Button>
            <Button size="lg" variant="destructive" className="h-16 rounded-2xl text-lg font-black shadow-lg shadow-rose-500/20" onClick={handle_stop} disabled={disabled}>
              STOP
            </Button>
            <Button size="lg" variant="outline" className="h-16 rounded-2xl text-lg font-black" onClick={handle_ack} disabled={disabled || !ack_alarms_pending}>
              ACK ALARMS
            </Button>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Heated vessel power</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Duty cycle output to N2 coil</div>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">{heated_vessel_power}%</div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={heated_vessel_power}
              disabled={disabled}
              onChange={(event) => {
                const value = Number(event.target.value);
                write_heated_vessel_power(value);
                publish(MQTT_TOPICS.HTST_CONTROL_HEATED_VESSEL_POWER, { value });
              }}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-emerald-500"
            />

            <div className="grid grid-cols-3 gap-2">
              {(['PID', 'MRAC', 'MPC'] as const).map((mode) => (
                <Button
                  key={mode}
                  type="button"
                  variant={control_mode === mode ? 'default' : 'outline'}
                  className="rounded-xl"
                  onClick={() => handle_mode(mode)}
                  disabled={disabled}
                >
                  {mode}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold uppercase tracking-[0.2em]">Outputs:</span>
          <Badge variant="outline">SOL1-SOL5</Badge>
          <Badge variant="outline">V1 / V3</Badge>
          <Badge variant="outline">N1 / N2</Badge>
        </div>
      </div>
    </Card>
  );
}
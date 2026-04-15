'use client';

import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type {
  HTSTActuatorKey,
  HTSTBooleanSensorKey,
  HTSTNumericSensorKey,
  HTSTProcessState,
  HTSTTelemetryUpdate,
} from '@/types';

interface ProcessPlantStoreState extends HTSTProcessState {
  update_telemetry: (update: HTSTTelemetryUpdate) => void;
  set_process_status: (process_status: HTSTProcessState['process_status']) => void;
  set_control_mode: (control_mode: HTSTProcessState['control_mode']) => void;
  set_system_time: (system_time: string) => void;
  set_ack_alarms_pending: (ack_alarms_pending: boolean) => void;
  set_numeric_sensor: (key: HTSTNumericSensorKey, value: number) => void;
  set_boolean_sensor: (key: HTSTBooleanSensorKey, value: boolean) => void;
  set_actuator_state: (key: HTSTActuatorKey, value: boolean) => void;
  set_power_duty_cycle: (value: number) => void;
  reset_process_state: () => void;
}

const create_initial_state = (): HTSTProcessState => ({
  process_status: 'STOPPED',
  system_time: '00:00:00',
  ack_alarms_pending: false,
  control_mode: 'PID',
  T1_Diverted: 0,
  T2_Heated_Vessel: 0,
  T2_Setpoint: 72,
  T3_Feed: 0,
  T4_Holding: 0,
  L1_Feed_Tank_Level: 0,
  HL_High_Level_OK: true,
  LL_Low_Level_OK: true,
  F1_Flow: 0,
  N1_Feed_Pump: false,
  N2_HW_Pump: false,
  Power_Duty_Cycle: 0,
  SOL1_Alarm_Valve: false,
  SOL2_Feed: false,
  SOL3_Cold_Water: false,
  SOL4_Wash_Seq: false,
  SOL5_Wash_Seq: false,
  V1_Inlet: false,
  V3_Recycle: false,
});

export const useProcessPlantStore = create<ProcessPlantStoreState>()(
  subscribeWithSelector((set) => ({
    ...create_initial_state(),

    update_telemetry: (update) =>
      set((state) => ({
        ...state,
        ...update,
      })),

    set_process_status: (process_status) => set({ process_status }),
    set_control_mode: (control_mode) => set({ control_mode }),
    set_system_time: (system_time) => set({ system_time }),
    set_ack_alarms_pending: (ack_alarms_pending) => set({ ack_alarms_pending }),
    set_numeric_sensor: (key, value) => set({ [key]: value } as Partial<ProcessPlantStoreState>),
    set_boolean_sensor: (key, value) => set({ [key]: value } as Partial<ProcessPlantStoreState>),
    set_actuator_state: (key, value) => set({ [key]: value } as Partial<ProcessPlantStoreState>),
    set_power_duty_cycle: (value) => set({ Power_Duty_Cycle: Math.max(0, Math.min(100, value)) }),

    reset_process_state: () => set(create_initial_state()),
  }))
);

'use client';

import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { HTSTProcessState } from '@/types';

interface PLCStoreState {
  sol1: boolean;
  sol2: boolean;
  sol3: boolean;
  sol4: boolean;
  sol5: boolean;
  v1: boolean;
  v3: boolean;
  n1: boolean;
  n2: boolean;
  heated_vessel_power: number;
  start_command: boolean;
  stop_command: boolean;
  ack_alarms_command: boolean;
  process_status: HTSTProcessState['process_status'];
  control_mode: HTSTProcessState['control_mode'];
  write_sol1: (state: boolean) => void;
  write_sol2: (state: boolean) => void;
  write_sol3: (state: boolean) => void;
  write_sol4: (state: boolean) => void;
  write_sol5: (state: boolean) => void;
  write_v1: (state: boolean) => void;
  write_v3: (state: boolean) => void;
  write_n1: (state: boolean) => void;
  write_n2: (state: boolean) => void;
  write_heated_vessel_power: (value: number) => void;
  write_start: () => void;
  write_stop: () => void;
  write_ack_alarms: () => void;
  set_process_status: (status: HTSTProcessState['process_status']) => void;
  set_control_mode: (mode: HTSTProcessState['control_mode']) => void;
  reset_all_states: () => void;
}

const initial_timestamp = new Date().toISOString();

export const usePlcStore = create<PLCStoreState>()(
  subscribeWithSelector((set) => ({
    sol1: false,
    sol2: false,
    sol3: false,
    sol4: false,
    sol5: false,
    v1: false,
    v3: false,
    n1: false,
    n2: false,
    heated_vessel_power: 0,
    start_command: false,
    stop_command: false,
    ack_alarms_command: false,
    process_status: 'STOPPED',
    control_mode: 'PID',

    write_sol1: (state) => set({ sol1: state }),
    write_sol2: (state) => set({ sol2: state }),
    write_sol3: (state) => set({ sol3: state }),
    write_sol4: (state) => set({ sol4: state }),
    write_sol5: (state) => set({ sol5: state }),
    write_v1: (state) => set({ v1: state }),
    write_v3: (state) => set({ v3: state }),
    write_n1: (state) => set({ n1: state }),
    write_n2: (state) => set({ n2: state }),
    write_heated_vessel_power: (value) => set({ heated_vessel_power: Math.max(0, Math.min(100, value)) }),
    write_start: () => set({ start_command: true, stop_command: false }),
    write_stop: () => set({ stop_command: true, start_command: false }),
    write_ack_alarms: () => set({ ack_alarms_command: true }),
    set_process_status: (status) => set({ process_status: status }),
    set_control_mode: (mode) => set({ control_mode: mode }),
    reset_all_states: () => set({
      sol1: false,
      sol2: false,
      sol3: false,
      sol4: false,
      sol5: false,
      v1: false,
      v3: false,
      n1: false,
      n2: false,
      heated_vessel_power: 0,
      start_command: false,
      stop_command: false,
      ack_alarms_command: false,
      process_status: 'STOPPED',
      control_mode: 'PID',
    }),
  }))
);


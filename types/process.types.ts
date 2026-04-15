export type HTSTProcessStatus = 'RUNNING' | 'STOPPED' | 'PAUSED' | 'ALARMING';
export type HTSTControlMode = 'PID' | 'MRAC' | 'MPC';

export interface HTSTProcessState {
  process_status: HTSTProcessStatus;
  system_time: string;
  ack_alarms_pending: boolean;
  control_mode: HTSTControlMode;

  T1_Diverted: number;
  T2_Heated_Vessel: number;
  T2_Setpoint: number;
  T3_Feed: number;
  T4_Holding: number;
  L1_Feed_Tank_Level: number;
  HL_High_Level_OK: boolean;
  LL_Low_Level_OK: boolean;
  F1_Flow: number;

  N1_Feed_Pump: boolean;
  N2_HW_Pump: boolean;
  Power_Duty_Cycle: number;
  SOL1_Alarm_Valve: boolean;
  SOL2_Feed: boolean;
  SOL3_Cold_Water: boolean;
  SOL4_Wash_Seq: boolean;
  SOL5_Wash_Seq: boolean;
  V1_Inlet: boolean;
  V3_Recycle: boolean;
}

export type HTSTNumericSensorKey =
  | 'T1_Diverted'
  | 'T2_Heated_Vessel'
  | 'T2_Setpoint'
  | 'T3_Feed'
  | 'T4_Holding'
  | 'L1_Feed_Tank_Level'
  | 'F1_Flow'
  | 'Power_Duty_Cycle';

export type HTSTBooleanSensorKey = 'HL_High_Level_OK' | 'LL_Low_Level_OK';

export type HTSTActuatorKey =
  | 'N1_Feed_Pump'
  | 'N2_HW_Pump'
  | 'SOL1_Alarm_Valve'
  | 'SOL2_Feed'
  | 'SOL3_Cold_Water'
  | 'SOL4_Wash_Seq'
  | 'SOL5_Wash_Seq'
  | 'V1_Inlet'
  | 'V3_Recycle';

export interface HTSTTelemetryUpdate {
  process_status?: HTSTProcessStatus;
  system_time?: string;
  ack_alarms_pending?: boolean;
  control_mode?: HTSTControlMode;
  T1_Diverted?: number;
  T2_Heated_Vessel?: number;
  T2_Setpoint?: number;
  T3_Feed?: number;
  T4_Holding?: number;
  L1_Feed_Tank_Level?: number;
  HL_High_Level_OK?: boolean;
  LL_Low_Level_OK?: boolean;
  F1_Flow?: number;
  N1_Feed_Pump?: boolean;
  N2_HW_Pump?: boolean;
  Power_Duty_Cycle?: number;
  SOL1_Alarm_Valve?: boolean;
  SOL2_Feed?: boolean;
  SOL3_Cold_Water?: boolean;
  SOL4_Wash_Seq?: boolean;
  SOL5_Wash_Seq?: boolean;
  V1_Inlet?: boolean;
  V3_Recycle?: boolean;
}

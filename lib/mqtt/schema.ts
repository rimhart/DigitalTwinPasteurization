'use client';

import { z } from 'zod';

const positive_temperature = z.number().min(0).max(150);
const percentage = z.number().min(0).max(100);

export const mqtt_htst_telemetry_schema = z.object({
	process_status: z.enum(['RUNNING', 'STOPPED', 'PAUSED', 'ALARMING']).optional(),
	system_time: z.string().optional(),
	ack_alarms_pending: z.boolean().optional(),
	control_mode: z.enum(['PID', 'MRAC', 'MPC']).optional(),
	T1_Diverted: positive_temperature.optional(),
	T2_Heated_Vessel: positive_temperature.optional(),
	T2_Setpoint: positive_temperature.optional(),
	T3_Feed: positive_temperature.optional(),
	T4_Holding: positive_temperature.optional(),
	L1_Feed_Tank_Level: percentage.optional(),
	HL_High_Level_OK: z.boolean().optional(),
	LL_Low_Level_OK: z.boolean().optional(),
	F1_Flow: z.number().min(0).max(5000).optional(),
	N1_Feed_Pump: z.boolean().optional(),
	N2_HW_Pump: z.boolean().optional(),
	Power_Duty_Cycle: percentage.optional(),
	SOL1_Alarm_Valve: z.boolean().optional(),
	SOL2_Feed: z.boolean().optional(),
	SOL3_Cold_Water: z.boolean().optional(),
	SOL4_Wash_Seq: z.boolean().optional(),
	SOL5_Wash_Seq: z.boolean().optional(),
	V1_Inlet: z.boolean().optional(),
	V3_Recycle: z.boolean().optional(),
});

export const mqtt_htst_control_bool_schema = z.object({
	state: z.boolean(),
	timestamp: z.string().optional(),
});

export const mqtt_htst_control_power_schema = z.object({
	value: percentage,
	timestamp: z.string().optional(),
});

export const mqtt_htst_status_schema = z.object({
	status: z.enum(['RUNNING', 'STOPPED', 'PAUSED', 'ALARMING']),
	timestamp: z.string().optional(),
});
'use client';

import { useEffect, useRef, useCallback } from 'react';
import mqtt, { MqttClient } from 'mqtt';
import { useSystemStore } from '@/store/system-store';
import { useProcessPlantStore } from '@/store/process-plant-store';
import { usePlcStore } from '@/store/plc-store';
import { MQTT_TOPICS, SUBSCRIBE_TOPICS } from '@/lib/mqtt/topics';
import {
  mqtt_htst_control_bool_schema,
  mqtt_htst_control_power_schema,
  mqtt_htst_status_schema,
} from '@/lib/mqtt/schema';
import { APP_CONFIG } from '@/lib/constants/config';

interface UseMqttReturn {
  is_connected: boolean;
  publish: (topic: string, payload: Record<string, unknown>) => void;
  reconnect: () => void;
  disconnect: () => void;
}

type ConnectionState = 'idle' | 'connecting' | 'connected' | 'disconnected' | 'error';

const is_record = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

const first_array_item = (value: unknown): unknown => {
  if (Array.isArray(value) && value.length > 0) {
    return value[0];
  }

  return value;
};

const normalize_payload = (message: Buffer): unknown => {
  const raw: unknown = JSON.parse(message.toString());

  if (!is_record(raw)) {
    return raw;
  }

  if (is_record(raw.d)) {
    for (const key of Object.keys(raw.d)) {
      const candidate = first_array_item(raw.d[key]);
      if (candidate !== undefined) {
        return candidate;
      }
    }
  }

  for (const key of Object.keys(raw)) {
    if (key !== 'ts') {
      const candidate = first_array_item(raw[key]);
      if (candidate !== undefined) {
        return candidate;
      }
    }
  }

  return raw;
};

export function useMQTT(): UseMqttReturn {
  const client_primary_ref = useRef<MqttClient | null>(null);
  const connection_state_ref = useRef<ConnectionState>('idle');
  const is_mounted_ref = useRef<boolean>(false);
  const reconnect_attempts = useRef<number>(0);
  const subscription_complete_ref = useRef<boolean>(false);

  const mqtt_connected = useSystemStore((state) => state.mqtt_connected);
  const set_mqtt_connected = useSystemStore((state) => state.set_mqtt_connected);
  const set_last_mqtt_update = useSystemStore((state) => state.set_last_mqtt_update);
  const set_error_message = useSystemStore((state) => state.set_error_message);

  const set_process_status = useProcessPlantStore((state) => state.set_process_status);
  const set_system_time = useProcessPlantStore((state) => state.set_system_time);
  const set_control_mode = useProcessPlantStore((state) => state.set_control_mode);
  const set_ack_alarms_pending = useProcessPlantStore((state) => state.set_ack_alarms_pending);
  const set_numeric_sensor = useProcessPlantStore((state) => state.set_numeric_sensor);
  const set_boolean_sensor = useProcessPlantStore((state) => state.set_boolean_sensor);
  const set_actuator_state = useProcessPlantStore((state) => state.set_actuator_state);
  const set_power_duty_cycle = useProcessPlantStore((state) => state.set_power_duty_cycle);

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
  const write_start = usePlcStore((state) => state.write_start);
  const write_stop = usePlcStore((state) => state.write_stop);
  const write_ack_alarms = usePlcStore((state) => state.write_ack_alarms);

  const get_broker_urls = useCallback(() => {
    let primary: string = APP_CONFIG.MQTT_BROKER_DEV;
    if (typeof process !== 'undefined' && process.env?.NODE_ENV === 'production') {
      primary = APP_CONFIG.MQTT_BROKER_PROD;
    }

    return { primary };
  }, []);

  const handle_message = useCallback((topic: string, message: Buffer): void => {
    try {
      const normalized = normalize_payload(message);
      set_last_mqtt_update(new Date().toISOString());

      if (topic === MQTT_TOPICS.MQTT_STATUS || topic === MQTT_TOPICS.HTST_STATUS) {
        const parsed = mqtt_htst_status_schema.safeParse(
          is_record(normalized) ? normalized : { status: normalized }
        );
        if (parsed.success) {
          set_process_status(parsed.data.status);
        }
        return;
      }

      if (topic === MQTT_TOPICS.HTST_SYSTEM_TIME && typeof normalized === 'string') {
        set_system_time(normalized);
        return;
      }

      if (topic === MQTT_TOPICS.HTST_CONTROL_MODE) {
        if (normalized === 'PID' || normalized === 'MRAC' || normalized === 'MPC') {
          set_control_mode(normalized);
        }
        return;
      }

      if (topic === MQTT_TOPICS.HTST_ACK_ALARMS_PENDING && typeof normalized === 'boolean') {
        set_ack_alarms_pending(normalized);
        return;
      }

      if (topic === MQTT_TOPICS.HTST_TEMP_PV_T1 && typeof normalized === 'number') {
        set_numeric_sensor('T1_Diverted', normalized);
        return;
      }
      if (topic === MQTT_TOPICS.HTST_TEMP_PV_T2 && typeof normalized === 'number') {
        set_numeric_sensor('T2_Heated_Vessel', normalized);
        return;
      }
      if (topic === MQTT_TOPICS.HTST_TEMP_SP_T2 && typeof normalized === 'number') {
        set_numeric_sensor('T2_Setpoint', normalized);
        return;
      }
      if (topic === MQTT_TOPICS.HTST_TEMP_PV_T3 && typeof normalized === 'number') {
        set_numeric_sensor('T3_Feed', normalized);
        return;
      }
      if (topic === MQTT_TOPICS.HTST_TEMP_PV_T4 && typeof normalized === 'number') {
        set_numeric_sensor('T4_Holding', normalized);
        return;
      }
      if (topic === MQTT_TOPICS.HTST_LEVEL_PV_L1 && typeof normalized === 'number') {
        set_numeric_sensor('L1_Feed_Tank_Level', Math.max(0, Math.min(100, normalized)));
        return;
      }
      if (topic === MQTT_TOPICS.HTST_LEVEL_HL && typeof normalized === 'boolean') {
        set_boolean_sensor('HL_High_Level_OK', normalized);
        return;
      }
      if (topic === MQTT_TOPICS.HTST_LEVEL_LL && typeof normalized === 'boolean') {
        set_boolean_sensor('LL_Low_Level_OK', normalized);
        return;
      }
      if (topic === MQTT_TOPICS.HTST_FLOW_PV_F1 && typeof normalized === 'number') {
        set_numeric_sensor('F1_Flow', normalized);
        return;
      }

      if (
        topic === MQTT_TOPICS.HTST_CONTROL_SOL1 ||
        topic === MQTT_TOPICS.HTST_CONTROL_SOL2 ||
        topic === MQTT_TOPICS.HTST_CONTROL_SOL3 ||
        topic === MQTT_TOPICS.HTST_CONTROL_SOL4 ||
        topic === MQTT_TOPICS.HTST_CONTROL_SOL5 ||
        topic === MQTT_TOPICS.HTST_CONTROL_V1 ||
        topic === MQTT_TOPICS.HTST_CONTROL_V3 ||
        topic === MQTT_TOPICS.HTST_CONTROL_N1 ||
        topic === MQTT_TOPICS.HTST_CONTROL_N2
      ) {
        const parsed = mqtt_htst_control_bool_schema.safeParse(
          is_record(normalized) ? normalized : { state: normalized }
        );

        if (!parsed.success) {
          return;
        }

        if (topic === MQTT_TOPICS.HTST_CONTROL_SOL1) set_actuator_state('SOL1_Alarm_Valve', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_SOL2) set_actuator_state('SOL2_Feed', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_SOL3) set_actuator_state('SOL3_Cold_Water', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_SOL4) set_actuator_state('SOL4_Wash_Seq', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_SOL5) set_actuator_state('SOL5_Wash_Seq', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_V1) set_actuator_state('V1_Inlet', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_V3) set_actuator_state('V3_Recycle', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_N1) set_actuator_state('N1_Feed_Pump', parsed.data.state);
        if (topic === MQTT_TOPICS.HTST_CONTROL_N2) set_actuator_state('N2_HW_Pump', parsed.data.state);
        return;
      }

      if (topic === MQTT_TOPICS.HTST_CONTROL_HEATED_VESSEL_POWER) {
        const parsed = mqtt_htst_control_power_schema.safeParse(
          is_record(normalized) ? normalized : { value: normalized }
        );

        if (parsed.success) {
          set_power_duty_cycle(parsed.data.value);
        }
      }
    } catch (error) {
      console.error(`Failed to parse MQTT message from ${topic}:`, error);
      set_error_message(`MQTT parsing error on ${topic}`);
    }
  }, [set_ack_alarms_pending, set_actuator_state, set_boolean_sensor, set_control_mode, set_error_message, set_last_mqtt_update, set_numeric_sensor, set_power_duty_cycle, set_process_status, set_system_time]);

  const subscribe_to_topics_primary = useCallback((): void => {
    if (!client_primary_ref.current?.connected || subscription_complete_ref.current) {
      return;
    }

    let subscribed_count = 0;
    const total_topics = SUBSCRIBE_TOPICS.length;

    SUBSCRIBE_TOPICS.forEach((topic) => {
      client_primary_ref.current?.subscribe(topic, { qos: APP_CONFIG.MQTT_QOS }, (error) => {
        subscribed_count += 1;

        if (error) {
          console.error(`Failed to subscribe to ${topic}:`, error);
        }

        if (subscribed_count === total_topics) {
          subscription_complete_ref.current = true;
        }
      });
    });
  }, []);

  const connect = useCallback((): void => {
    if (connection_state_ref.current === 'connecting' || connection_state_ref.current === 'connected' || client_primary_ref.current?.connected) {
      return;
    }

    if (!is_mounted_ref.current) {
      return;
    }

    try {
      const { primary } = get_broker_urls();
      connection_state_ref.current = 'connecting';
      subscription_complete_ref.current = false;

      const connection_options = {
        clientId: `hmi-${Math.random().toString(36).slice(2, 11)}`,
        clean: true,
        keepalive: APP_CONFIG.MQTT_KEEP_ALIVE,
        reconnectPeriod: APP_CONFIG.MQTT_RECONNECT_PERIOD * Math.pow(2, Math.min(reconnect_attempts.current, 3)),
        connectTimeout: APP_CONFIG.MQTT_CONNECT_TIMEOUT,
      };

      client_primary_ref.current = mqtt.connect(primary, connection_options);

      client_primary_ref.current.on('connect', () => {
        connection_state_ref.current = 'connected';
        reconnect_attempts.current = 0;
        set_mqtt_connected(true);
        set_error_message(null);
        subscribe_to_topics_primary();
      });

      client_primary_ref.current.on('message', handle_message);

      client_primary_ref.current.on('error', (error) => {
        set_mqtt_connected(false);
        set_error_message(`MQTT Error: ${error.message}`);
      });

      client_primary_ref.current.on('close', () => {
        set_mqtt_connected(false);
      });
    } catch (error) {
      console.error('Failed to initialize MQTT client:', error);
      connection_state_ref.current = 'error';
      set_error_message('Failed to initialize MQTT connection');
    }
  }, [get_broker_urls, handle_message, set_error_message, set_mqtt_connected, subscribe_to_topics_primary]);

  const reconnect = useCallback((): void => {
    if (client_primary_ref.current) {
      client_primary_ref.current.end(true);
      client_primary_ref.current = null;
    }

    connection_state_ref.current = 'idle';
    reconnect_attempts.current = 0;

    setTimeout(() => {
      connect();
    }, 1000);
  }, [connect]);

  const disconnect = useCallback((): void => {
    if (client_primary_ref.current) {
      client_primary_ref.current.removeAllListeners();
      client_primary_ref.current.end(true);
      client_primary_ref.current = null;
    }

    connection_state_ref.current = 'disconnected';
    subscription_complete_ref.current = false;
    set_mqtt_connected(false);
  }, [set_mqtt_connected]);

  const publish = useCallback((topic: string, payload: Record<string, unknown>): void => {
    if (!client_primary_ref.current?.connected) {
      return;
    }

    client_primary_ref.current.publish(topic, JSON.stringify(payload), { qos: APP_CONFIG.MQTT_QOS }, (error) => {
      if (error) {
        console.error(`Failed to publish to ${topic}:`, error);
      }
    });

    if (topic === MQTT_TOPICS.HTST_CONTROL_SOL1 && typeof payload.state === 'boolean') write_sol1(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_SOL2 && typeof payload.state === 'boolean') write_sol2(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_SOL3 && typeof payload.state === 'boolean') write_sol3(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_SOL4 && typeof payload.state === 'boolean') write_sol4(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_SOL5 && typeof payload.state === 'boolean') write_sol5(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_V1 && typeof payload.state === 'boolean') write_v1(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_V3 && typeof payload.state === 'boolean') write_v3(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_N1 && typeof payload.state === 'boolean') write_n1(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_N2 && typeof payload.state === 'boolean') write_n2(payload.state);
    if (topic === MQTT_TOPICS.HTST_CONTROL_HEATED_VESSEL_POWER && typeof payload.value === 'number') write_heated_vessel_power(payload.value);
    if (topic === MQTT_TOPICS.HTST_CONTROL_START) write_start();
    if (topic === MQTT_TOPICS.HTST_CONTROL_STOP) write_stop();
    if (topic === MQTT_TOPICS.HTST_CONTROL_ACK_ALARMS) write_ack_alarms();
  }, [write_ack_alarms, write_heated_vessel_power, write_n1, write_n2, write_sol1, write_sol2, write_sol3, write_sol4, write_sol5, write_start, write_stop, write_v1, write_v3]);

  useEffect(() => {
    if (is_mounted_ref.current) {
      return;
    }

    is_mounted_ref.current = true;
    connect();

    return () => {
      is_mounted_ref.current = false;

      if (client_primary_ref.current) {
        client_primary_ref.current.removeAllListeners();
        client_primary_ref.current.end(false);
        client_primary_ref.current = null;
      }

      connection_state_ref.current = 'idle';
      subscription_complete_ref.current = false;
      set_mqtt_connected(false);
    };
  }, [connect, set_mqtt_connected]);

  return {
    is_connected: mqtt_connected,
    publish,
    reconnect,
    disconnect,
  };
}
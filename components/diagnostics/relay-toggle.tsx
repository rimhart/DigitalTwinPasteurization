'use client';

import React from 'react';
import { usePlcStore } from '@/store/plc-store';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function RelayToggle() {
  const sol1 = usePlcStore((state) => state.sol1);
  const sol2 = usePlcStore((state) => state.sol2);
  const sol3 = usePlcStore((state) => state.sol3);
  const sol4 = usePlcStore((state) => state.sol4);
  const sol5 = usePlcStore((state) => state.sol5);
  const v1 = usePlcStore((state) => state.v1);
  const v3 = usePlcStore((state) => state.v3);
  const n1 = usePlcStore((state) => state.n1);
  const n2 = usePlcStore((state) => state.n2);

  const write_sol1 = usePlcStore((state) => state.write_sol1);
  const write_sol2 = usePlcStore((state) => state.write_sol2);
  const write_sol3 = usePlcStore((state) => state.write_sol3);
  const write_sol4 = usePlcStore((state) => state.write_sol4);
  const write_sol5 = usePlcStore((state) => state.write_sol5);
  const write_v1 = usePlcStore((state) => state.write_v1);
  const write_v3 = usePlcStore((state) => state.write_v3);
  const write_n1 = usePlcStore((state) => state.write_n1);
  const write_n2 = usePlcStore((state) => state.write_n2);

  const controls: Array<{ id: string; name: string; active: boolean; toggle: (checked: boolean) => void }> = [
    { id: 'sol1', name: 'SOL1 Alarm Valve', active: sol1, toggle: write_sol1 },
    { id: 'sol2', name: 'SOL2 Feed', active: sol2, toggle: write_sol2 },
    { id: 'sol3', name: 'SOL3 Cold Water', active: sol3, toggle: write_sol3 },
    { id: 'sol4', name: 'SOL4 Wash A', active: sol4, toggle: write_sol4 },
    { id: 'sol5', name: 'SOL5 Wash B', active: sol5, toggle: write_sol5 },
    { id: 'v1', name: 'V1 Inlet', active: v1, toggle: write_v1 },
    { id: 'v3', name: 'V3 Recycle', active: v3, toggle: write_v3 },
    { id: 'n1', name: 'N1 Feed Pump', active: n1, toggle: write_n1 },
    { id: 'n2', name: 'N2 HW Pump', active: n2, toggle: write_n2 },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {controls.map((control) => (
        <div
          key={control.id}
          className="flex items-center justify-between p-3 rounded-lg border bg-card"
        >
          <Label
            htmlFor={`relay-${control.id}`}
            className="font-medium cursor-pointer"
          >
            {control.name}
          </Label>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-semibold uppercase ${control.active
                  ? 'text-green-600'
                  : 'text-gray-400'
                }`}
            >
              {control.active ? 'on' : 'off'}
            </span>
            <Switch
              id={`relay-${control.id}`}
              checked={control.active}
              onCheckedChange={control.toggle}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

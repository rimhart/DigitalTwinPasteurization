'use client';

import React from 'react';
import { usePlcStore } from '@/store/plc-store';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function PlacingPointModifier() {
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

  const rows: Array<{ id: string; label: string; checked: boolean; onChange: (value: boolean) => void }> = [
    { id: 'sol1', label: 'SOL1 Alarm Valve', checked: sol1, onChange: write_sol1 },
    { id: 'sol2', label: 'SOL2 Feed', checked: sol2, onChange: write_sol2 },
    { id: 'sol3', label: 'SOL3 Cold Water', checked: sol3, onChange: write_sol3 },
    { id: 'sol4', label: 'SOL4 Wash Seq A', checked: sol4, onChange: write_sol4 },
    { id: 'sol5', label: 'SOL5 Wash Seq B', checked: sol5, onChange: write_sol5 },
    { id: 'v1', label: 'V1 Inlet', checked: v1, onChange: write_v1 },
    { id: 'v3', label: 'V3 Recycle', checked: v3, onChange: write_v3 },
    { id: 'n1', label: 'N1 Feed Pump', checked: n1, onChange: write_n1 },
    { id: 'n2', label: 'N2 HW Pump', checked: n2, onChange: write_n2 },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {rows.map((row) => (
        <div key={row.id} className="flex items-center justify-between rounded-lg border bg-card p-3">
          <Label htmlFor={`diag-${row.id}`} className="font-medium">
            {row.label}
          </Label>
          <Switch id={`diag-${row.id}`} checked={row.checked} onCheckedChange={row.onChange} />
        </div>
      ))}
      </div>
  );
}

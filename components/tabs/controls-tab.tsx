'use client';

import React from 'react';
import { ConveyorControls } from '../controls/conveyor-control';
import { Card } from '@/components/ui/card';
import { useProcessPlantStore } from '@/store/process-plant-store';
import { Badge } from '@/components/ui/badge';

export function ControlsTab() {
  const process_status = useProcessPlantStore((state) => state.process_status);
  const control_mode = useProcessPlantStore((state) => state.control_mode);
  const system_time = useProcessPlantStore((state) => state.system_time);

  return (
    <div className="space-y-4">
      <Card className="border-slate-200/80 bg-gradient-to-br from-white to-slate-50 p-4 dark:border-slate-800 dark:from-slate-950 dark:to-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">HTST Mini Plant</div>
<<<<<<< HEAD
            <h1 className="text-2xl font-black text-slate-900 dark:text-slate-50">Digital Twin HMI</h1>
=======
            <h1 className="text-2xl font-black text-slate-900 dark:text-slate-50">HTST Digital Twin HMI</h1>
>>>>>>> 26b1202 (second commit for the graph)
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={process_status === 'RUNNING' ? 'default' : 'secondary'}>{process_status}</Badge>
            <Badge variant="outline">{control_mode}</Badge>
            <Badge variant="outline" className="font-mono">{system_time}</Badge>
          </div>
        </div>
      </Card>

      <ConveyorControls is_enabled />
    </div>
  );
}
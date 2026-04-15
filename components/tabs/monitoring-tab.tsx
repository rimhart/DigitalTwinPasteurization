'use client';

import { DigitalTwin2D } from '../monitoring/digital-twin2d';
import { PlacingPointsGrid } from '@/components/monitoring/placing-points-grid';
import { Card } from '@/components/ui/card';

export function MonitoringTab() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <DigitalTwin2D />
      </Card>

      <Card className="p-6">
        <PlacingPointsGrid />
      </Card>
    </div>
  );
}


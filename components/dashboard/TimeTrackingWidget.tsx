/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo time tracking widget component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface TimeEntry {
  id: string;
  employee: string;
  project: string;
  hours: number;
  date: string;
}

interface TimeTrackingWidgetProps {
  entries?: TimeEntry[];
  className?: string;
}

const mockEntries: TimeEntry[] = [
  { id: '1', employee: 'Michael Chen', project: 'Product Development', hours: 8, date: 'Today' },
  { id: '2', employee: 'Emily Rodriguez', project: 'UI/UX Design', hours: 7.5, date: 'Today' },
  { id: '3', employee: 'David Kim', project: 'Marketing Campaign', hours: 6, date: 'Today' },
];

export const TimeTrackingWidget: React.FC<TimeTrackingWidgetProps> = ({
  entries = mockEntries,
  className = '',
}) => {
  const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0);

  return (
    <Card title="Time Tracking" subtitle={`Total: ${totalHours} hours today`} className={className}>
      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{entry.employee}</p>
              <p className="text-xs text-gray-500 mt-1">{entry.project}</p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="info">{entry.hours}h</Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};


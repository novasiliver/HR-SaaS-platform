/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo timesheet component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface TimeEntry {
  date: string;
  project: string;
  hours: number;
  description: string;
}

interface TimeSheetProps {
  entries?: TimeEntry[];
  week?: string;
  totalHours?: number;
  status?: 'draft' | 'submitted' | 'approved';
  className?: string;
}

const mockEntries: TimeEntry[] = [
  { date: '2024-01-15', project: 'Project Alpha', hours: 8, description: 'Feature development' },
  { date: '2024-01-16', project: 'Project Beta', hours: 6, description: 'Bug fixes' },
  { date: '2024-01-17', project: 'Project Alpha', hours: 7.5, description: 'Code review' },
];

export const TimeSheet: React.FC<TimeSheetProps> = ({
  entries = mockEntries,
  week = 'Week of Jan 15, 2024',
  totalHours = 21.5,
  status = 'draft',
  className = '',
}) => {
  return (
    <Card
      title="Timesheet"
      subtitle={week}
      headerAction={
        <Badge
          variant={status === 'approved' ? 'success' : status === 'submitted' ? 'info' : 'warning'}
          size="sm"
        >
          {status}
        </Badge>
      }
      className={className}
    >
      <div className="space-y-3">
        {entries.map((entry, index) => (
          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">{entry.project}</p>
              <p className="text-sm text-gray-600">{entry.date} • {entry.description}</p>
            </div>
            <span className="text-lg font-bold text-gray-900">{entry.hours}h</span>
          </div>
        ))}
        <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
          <span className="font-semibold text-gray-900">Total Hours</span>
          <span className="text-xl font-bold text-blue-600">{totalHours}h</span>
        </div>
        {status === 'draft' && (
          <Button variant="primary" className="w-full mt-4">
            Submit Timesheet
          </Button>
        )}
      </div>
    </Card>
  );
};


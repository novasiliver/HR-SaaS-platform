/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo break tracker component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface BreakRecord {
  type: 'lunch' | 'coffee' | 'personal';
  startTime: string;
  endTime?: string;
  duration?: number;
}

interface BreakTrackerProps {
  breaks?: BreakRecord[];
  className?: string;
}

const mockBreaks: BreakRecord[] = [
  { type: 'lunch', startTime: '12:00', endTime: '13:00', duration: 60 },
  { type: 'coffee', startTime: '15:30', endTime: '15:45', duration: 15 },
];

export const BreakTracker: React.FC<BreakTrackerProps> = ({
  breaks = mockBreaks,
  className = '',
}) => {
  const totalBreakTime = breaks.reduce((sum, b) => sum + (b.duration || 0), 0);

  return (
    <Card title="Break Tracker" className={className}>
      <div className="space-y-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Total Break Time Today</p>
          <p className="text-2xl font-bold text-gray-900">{totalBreakTime} minutes</p>
        </div>
        <div className="space-y-2">
          {breaks.map((breakRecord, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 capitalize">{breakRecord.type} Break</p>
                <p className="text-sm text-gray-600">
                  {breakRecord.startTime} - {breakRecord.endTime || 'In Progress'}
                </p>
              </div>
              {breakRecord.duration && (
                <span className="text-sm font-medium text-gray-700">{breakRecord.duration} min</span>
              )}
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full">
          Start Break
        </Button>
      </div>
    </Card>
  );
};


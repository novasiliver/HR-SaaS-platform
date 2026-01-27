/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo overtime tracker component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface OvertimeRecord {
  week: string;
  regularHours: number;
  overtimeHours: number;
  totalHours: number;
}

interface OvertimeTrackerProps {
  records?: OvertimeRecord[];
  className?: string;
}

const mockRecords: OvertimeRecord[] = [
  { week: 'Week 1', regularHours: 40, overtimeHours: 5, totalHours: 45 },
  { week: 'Week 2', regularHours: 40, overtimeHours: 8, totalHours: 48 },
  { week: 'Week 3', regularHours: 40, overtimeHours: 2, totalHours: 42 },
];

export const OvertimeTracker: React.FC<OvertimeTrackerProps> = ({
  records = mockRecords,
  className = '',
}) => {
  const totalOvertime = records.reduce((sum, r) => sum + r.overtimeHours, 0);

  return (
    <Card title="Overtime Tracking" className={className}>
      <div className="mb-4 p-4 bg-yellow-50 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Total Overtime This Month</span>
          <span className="text-2xl font-bold text-yellow-600">{totalOvertime}h</span>
        </div>
      </div>
      <div className="space-y-3">
        {records.map((record, index) => (
          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">{record.week}</p>
              <p className="text-sm text-gray-600">
                {record.regularHours}h regular + {record.overtimeHours}h overtime
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900">{record.totalHours}h</p>
              {record.overtimeHours > 0 && (
                <Badge variant="warning" size="sm">
                  +{record.overtimeHours}h OT
                </Badge>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo attendance widget component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface AttendanceStats {
  present: number;
  absent: number;
  late: number;
  onLeave: number;
  total: number;
}

interface AttendanceWidgetProps {
  stats?: AttendanceStats;
  className?: string;
}

const mockStats: AttendanceStats = {
  present: 195,
  absent: 12,
  late: 8,
  onLeave: 32,
  total: 247,
};

export const AttendanceWidget: React.FC<AttendanceWidgetProps> = ({
  stats = mockStats,
  className = '',
}) => {
  const presentPercentage = (stats.present / stats.total) * 100;

  return (
    <Card title="Today's Attendance" className={className}>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Present</span>
            <span className="text-sm font-bold text-gray-900">
              {stats.present} ({Math.round(presentPercentage)}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full"
              style={{ width: `${presentPercentage}%` }}
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div>
            <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
            <p className="text-xs text-gray-500 mt-1">Absent</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-600">{stats.late}</p>
            <p className="text-xs text-gray-500 mt-1">Late</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">{stats.onLeave}</p>
            <p className="text-xs text-gray-500 mt-1">On Leave</p>
          </div>
        </div>
      </div>
    </Card>
  );
};


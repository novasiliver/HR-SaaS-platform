/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee attendance component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface AttendanceRecord {
  date: string;
  checkIn: string;
  checkOut: string;
  hours: number;
  status: 'present' | 'late' | 'absent' | 'half-day';
}

interface EmployeeAttendanceProps {
  records?: AttendanceRecord[];
  period?: string;
  className?: string;
}

const mockRecords: AttendanceRecord[] = [
  { date: '2024-01-15', checkIn: '09:00', checkOut: '18:00', hours: 8, status: 'present' },
  { date: '2024-01-14', checkIn: '09:15', checkOut: '18:00', hours: 7.75, status: 'late' },
  { date: '2024-01-13', checkIn: '09:00', checkOut: '13:00', hours: 4, status: 'half-day' },
  { date: '2024-01-12', checkIn: '09:00', checkOut: '18:00', hours: 8, status: 'present' },
];

export const EmployeeAttendance: React.FC<EmployeeAttendanceProps> = ({
  records = mockRecords,
  period = 'This Week',
  className = '',
}) => {
  const getStatusBadge = (status: AttendanceRecord['status']) => {
    const config = {
      present: { variant: 'success' as const, label: 'Present' },
      late: { variant: 'warning' as const, label: 'Late' },
      absent: { variant: 'error' as const, label: 'Absent' },
      'half-day': { variant: 'info' as const, label: 'Half Day' },
    };
    return config[status];
  };

  return (
    <Card title="Attendance" subtitle={period} className={className}>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Check In
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Check Out
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Hours
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {records.map((record, index) => {
              const statusConfig = getStatusBadge(record.status);
              return (
                <tr key={index}>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {record.date}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                    {record.checkIn}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                    {record.checkOut}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {record.hours}h
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge variant={statusConfig.variant} size="sm">
                      {statusConfig.label}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
};


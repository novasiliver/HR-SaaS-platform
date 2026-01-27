/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll calendar component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface PayrollEvent {
  date: string;
  type: 'payday' | 'processing' | 'deadline';
  description: string;
}

interface PayrollCalendarProps {
  events?: PayrollEvent[];
  month?: string;
  className?: string;
}

const mockEvents: PayrollEvent[] = [
  { date: '2024-02-15', type: 'processing', description: 'Payroll Processing Starts' },
  { date: '2024-02-28', type: 'deadline', description: 'Timesheet Submission Deadline' },
  { date: '2024-02-29', type: 'payday', description: 'Payday' },
];

export const PayrollCalendar: React.FC<PayrollCalendarProps> = ({
  events = mockEvents,
  month = 'February 2024',
  className = '',
}) => {
  const getTypeColor = (type: PayrollEvent['type']) => {
    const colors = {
      payday: 'bg-green-100 text-green-800',
      processing: 'bg-blue-100 text-blue-800',
      deadline: 'bg-red-100 text-red-800',
    };
    return colors[type];
  };

  return (
    <Card title="Payroll Calendar" subtitle={month} className={className}>
      <div className="space-y-3">
        {events.map((event, index) => (
          <div
            key={index}
            className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg"
          >
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-gray-600">
                  {new Date(event.date).getDate()}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(event.type)}`}>
                  {event.type}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-900">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};


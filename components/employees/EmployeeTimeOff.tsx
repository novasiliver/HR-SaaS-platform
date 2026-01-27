/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee time off component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface TimeOffRequest {
  id: string;
  type: 'vacation' | 'sick' | 'personal' | 'other';
  startDate: string;
  endDate: string;
  days: number;
  status: 'pending' | 'approved' | 'rejected';
}

interface TimeOffBalance {
  type: string;
  total: number;
  used: number;
  remaining: number;
}

interface EmployeeTimeOffProps {
  requests?: TimeOffRequest[];
  balance?: TimeOffBalance[];
  className?: string;
}

const mockRequests: TimeOffRequest[] = [
  {
    id: '1',
    type: 'vacation',
    startDate: '2024-02-15',
    endDate: '2024-02-20',
    days: 5,
    status: 'approved',
  },
  {
    id: '2',
    type: 'sick',
    startDate: '2024-01-10',
    endDate: '2024-01-10',
    days: 1,
    status: 'approved',
  },
];

const mockBalance: TimeOffBalance[] = [
  { type: 'Vacation', total: 20, used: 8, remaining: 12 },
  { type: 'Sick Leave', total: 10, used: 2, remaining: 8 },
  { type: 'Personal Days', total: 5, used: 1, remaining: 4 },
];

export const EmployeeTimeOff: React.FC<EmployeeTimeOffProps> = ({
  requests = mockRequests,
  balance = mockBalance,
  className = '',
}) => {
  return (
    <div className={`space-y-6 ${className}`}>
      <Card
        title="Time Off Balance"
        headerAction={
          <Button variant="primary" size="sm">
            Request Time Off
          </Button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {balance.map((item, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">{item.type}</p>
              <p className="text-2xl font-bold text-gray-900">{item.remaining}</p>
              <p className="text-xs text-gray-500 mt-1">
                {item.used} of {item.total} used
              </p>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Recent Requests">
        <div className="space-y-3">
          {requests.map((request) => (
            <div
              key={request.id}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
            >
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-gray-900 capitalize">{request.type}</span>
                  <Badge
                    variant={
                      request.status === 'approved'
                        ? 'success'
                        : request.status === 'rejected'
                        ? 'error'
                        : 'warning'
                    }
                    size="sm"
                  >
                    {request.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">
                  {request.startDate} - {request.endDate} ({request.days} days)
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};


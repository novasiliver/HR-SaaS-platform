/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll history component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface PayrollRecord {
  id: string;
  period: string;
  grossPay: number;
  netPay: number;
  status: 'paid' | 'pending' | 'failed';
  payDate: string;
}

interface PayrollHistoryProps {
  records?: PayrollRecord[];
  className?: string;
}

const mockRecords: PayrollRecord[] = [
  {
    id: '1',
    period: 'January 2024',
    grossPay: 8500,
    netPay: 6000,
    status: 'paid',
    payDate: '2024-01-31',
  },
  {
    id: '2',
    period: 'December 2023',
    grossPay: 8500,
    netPay: 6000,
    status: 'paid',
    payDate: '2023-12-31',
  },
];

export const PayrollHistory: React.FC<PayrollHistoryProps> = ({
  records = mockRecords,
  className = '',
}) => {
  return (
    <Card title="Payroll History" className={className}>
      <div className="space-y-3">
        {records.map((record) => (
          <div
            key={record.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="font-medium text-gray-900">{record.period}</span>
                <Badge
                  variant={record.status === 'paid' ? 'success' : record.status === 'failed' ? 'error' : 'warning'}
                  size="sm"
                >
                  {record.status}
                </Badge>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>Gross: ${record.grossPay.toLocaleString()}</span>
                <span>Net: ${record.netPay.toLocaleString()}</span>
                <span>Paid: {record.payDate}</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              View Payslip
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
};


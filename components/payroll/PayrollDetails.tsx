/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll details component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface PayrollBreakdown {
  category: string;
  amount: number;
  type: 'earning' | 'deduction';
}

interface PayrollDetailsProps {
  breakdown?: PayrollBreakdown[];
  className?: string;
}

const mockBreakdown: PayrollBreakdown[] = [
  { category: 'Base Salary', amount: 8000, type: 'earning' },
  { category: 'Overtime', amount: 500, type: 'earning' },
  { category: 'Bonus', amount: 1000, type: 'earning' },
  { category: 'Federal Tax', amount: -1800, type: 'deduction' },
  { category: 'State Tax', amount: -500, type: 'deduction' },
  { category: 'Health Insurance', amount: -200, type: 'deduction' },
];

export const PayrollDetails: React.FC<PayrollDetailsProps> = ({
  breakdown = mockBreakdown,
  className = '',
}) => {
  const earnings = breakdown.filter((b) => b.type === 'earning');
  const deductions = breakdown.filter((b) => b.type === 'deduction');

  return (
    <Card title="Payroll Breakdown" className={className}>
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Earnings</h4>
          <div className="space-y-2">
            {earnings.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{item.category}</span>
                <span className="text-sm font-medium text-green-600">
                  +${item.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Deductions</h4>
          <div className="space-y-2">
            {deductions.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{item.category}</span>
                <span className="text-sm font-medium text-red-600">
                  ${item.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};


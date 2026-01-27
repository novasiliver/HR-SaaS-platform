/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll summary component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface PayrollSummaryProps {
  totalGross?: number;
  totalDeductions?: number;
  totalNet?: number;
  period?: string;
  className?: string;
}

export const PayrollSummary: React.FC<PayrollSummaryProps> = ({
  totalGross = 450000,
  totalDeductions = 125000,
  totalNet = 325000,
  period = 'January 2024',
  className = '',
}) => {
  return (
    <Card title="Payroll Summary" subtitle={period} className={className}>
      <div className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-700">Total Gross Pay</span>
          <span className="text-xl font-bold text-gray-900">${totalGross.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-gray-700">Total Deductions</span>
          <span className="text-xl font-bold text-red-600">-${totalDeductions.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg border-2 border-green-200">
          <span className="text-sm font-medium text-green-700">Net Pay</span>
          <span className="text-2xl font-bold text-green-600">${totalNet.toLocaleString()}</span>
        </div>
      </div>
    </Card>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payslip viewer component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface PayslipViewerProps {
  employeeName?: string;
  period?: string;
  grossPay?: number;
  netPay?: number;
  className?: string;
}

export const PayslipViewer: React.FC<PayslipViewerProps> = ({
  employeeName = 'Sarah Johnson',
  period = 'January 2024',
  grossPay = 8500,
  netPay = 6000,
  className = '',
}) => {
  return (
    <Card title="Payslip" subtitle={period} className={className}>
      <div className="space-y-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Employee</p>
          <p className="text-lg font-semibold text-gray-900">{employeeName}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Gross Pay</p>
            <p className="text-xl font-bold text-gray-900">${grossPay.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Net Pay</p>
            <p className="text-xl font-bold text-green-600">${netPay.toLocaleString()}</p>
          </div>
        </div>
        <div className="flex space-x-3 pt-4 border-t border-gray-200">
          <Button variant="primary">Download PDF</Button>
          <Button variant="outline">Email Payslip</Button>
        </div>
      </div>
    </Card>
  );
};


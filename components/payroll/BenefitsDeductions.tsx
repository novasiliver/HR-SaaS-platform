/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo benefits deductions component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface BenefitDeduction {
  name: string;
  amount: number;
  type: 'health' | 'dental' | 'vision' | 'retirement' | 'other';
}

interface BenefitsDeductionsProps {
  deductions?: BenefitDeduction[];
  className?: string;
}

const mockDeductions: BenefitDeduction[] = [
  { name: 'Health Insurance', amount: 200, type: 'health' },
  { name: 'Dental Insurance', amount: 50, type: 'dental' },
  { name: '401(k) Contribution', amount: 500, type: 'retirement' },
  { name: 'Life Insurance', amount: 25, type: 'other' },
];

export const BenefitsDeductions: React.FC<BenefitsDeductionsProps> = ({
  deductions = mockDeductions,
  className = '',
}) => {
  const total = deductions.reduce((sum, d) => sum + d.amount, 0);

  return (
    <Card title="Benefits Deductions" className={className}>
      <div className="space-y-3">
        {deductions.map((deduction, index) => (
          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-900">{deduction.name}</span>
            <span className="text-sm font-bold text-red-600">
              -${deduction.amount.toLocaleString()}
            </span>
          </div>
        ))}
        <div className="pt-3 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700">Total Deductions</span>
            <span className="text-lg font-bold text-red-600">-${total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};


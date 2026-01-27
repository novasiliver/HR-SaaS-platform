/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo tax summary component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface TaxItem {
  name: string;
  amount: number;
  ytd: number;
}

interface TaxSummaryProps {
  taxes?: TaxItem[];
  year?: number;
  className?: string;
}

const mockTaxes: TaxItem[] = [
  { name: 'Federal Income Tax', amount: 1800, ytd: 21600 },
  { name: 'State Income Tax', amount: 500, ytd: 6000 },
  { name: 'Social Security', amount: 527, ytd: 6324 },
  { name: 'Medicare', amount: 123, ytd: 1476 },
];

export const TaxSummary: React.FC<TaxSummaryProps> = ({
  taxes = mockTaxes,
  year = 2024,
  className = '',
}) => {
  const total = taxes.reduce((sum, tax) => sum + tax.amount, 0);
  const totalYTD = taxes.reduce((sum, tax) => sum + tax.ytd, 0);

  return (
    <Card title={`Tax Summary - ${year}`} className={className}>
      <div className="space-y-4">
        {taxes.map((tax, index) => (
          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">{tax.name}</p>
              <p className="text-xs text-gray-500">YTD: ${tax.ytd.toLocaleString()}</p>
            </div>
            <span className="text-lg font-bold text-gray-900">${tax.amount.toLocaleString()}</span>
          </div>
        ))}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700">Total Taxes</span>
            <div className="text-right">
              <p className="text-xl font-bold text-gray-900">${total.toLocaleString()}</p>
              <p className="text-xs text-gray-500">YTD: ${totalYTD.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};


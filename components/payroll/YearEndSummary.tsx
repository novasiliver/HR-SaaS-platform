/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo year-end summary component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface YearEndSummaryProps {
  year?: number;
  totalGross?: number;
  totalNet?: number;
  totalTaxes?: number;
  className?: string;
}

export const YearEndSummary: React.FC<YearEndSummaryProps> = ({
  year = 2023,
  totalGross = 102000,
  totalNet = 72000,
  totalTaxes = 30000,
  className = '',
}) => {
  return (
    <Card title={`${year} Year-End Summary`} className={className}>
      <div className="space-y-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Total Gross Earnings</p>
          <p className="text-3xl font-bold text-blue-600">${totalGross.toLocaleString()}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Net Pay</p>
            <p className="text-2xl font-bold text-gray-900">${totalNet.toLocaleString()}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Taxes</p>
            <p className="text-2xl font-bold text-red-600">${totalTaxes.toLocaleString()}</p>
          </div>
        </div>
        <div className="pt-4 border-t border-gray-200">
          <Button variant="primary" className="w-full">
            Download W-2 Form
          </Button>
        </div>
      </div>
    </Card>
  );
};


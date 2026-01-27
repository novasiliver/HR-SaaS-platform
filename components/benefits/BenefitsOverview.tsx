/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo benefits overview component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface Benefit {
  name: string;
  type: string;
  coverage: string;
  cost: number;
}

interface BenefitsOverviewProps {
  benefits?: Benefit[];
  className?: string;
}

const mockBenefits: Benefit[] = [
  { name: 'Health Insurance', type: 'Medical', coverage: 'Family', cost: 200 },
  { name: 'Dental Insurance', type: 'Dental', coverage: 'Individual', cost: 50 },
  { name: '401(k) Plan', type: 'Retirement', coverage: 'Company Match 5%', cost: 0 },
];

export const BenefitsOverview: React.FC<BenefitsOverviewProps> = ({
  benefits = mockBenefits,
  className = '',
}) => {
  const totalCost = benefits.reduce((sum, b) => sum + b.cost, 0);

  return (
    <Card title="Benefits Overview" className={className}>
      <div className="space-y-4">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">{benefit.name}</p>
              <p className="text-sm text-gray-600">{benefit.type} • {benefit.coverage}</p>
            </div>
            <span className="text-lg font-bold text-gray-900">
              {benefit.cost > 0 ? `$${benefit.cost}` : 'Free'}
            </span>
          </div>
        ))}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-700">Total Monthly Cost</span>
            <span className="text-xl font-bold text-gray-900">${totalCost}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};


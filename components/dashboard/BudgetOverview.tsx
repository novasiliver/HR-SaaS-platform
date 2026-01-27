/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo budget overview component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface BudgetCategory {
  name: string;
  allocated: number;
  spent: number;
  percentage: number;
}

interface BudgetOverviewProps {
  categories?: BudgetCategory[];
  totalBudget?: number;
  totalSpent?: number;
  className?: string;
}

const mockCategories: BudgetCategory[] = [
  { name: 'Salaries', allocated: 1500000, spent: 1450000, percentage: 97 },
  { name: 'Benefits', allocated: 300000, spent: 285000, percentage: 95 },
  { name: 'Training', allocated: 50000, spent: 32000, percentage: 64 },
  { name: 'Recruitment', allocated: 80000, spent: 45000, percentage: 56 },
];

export const BudgetOverview: React.FC<BudgetOverviewProps> = ({
  categories = mockCategories,
  totalBudget = 1930000,
  totalSpent = 1812000,
  className = '',
}) => {
  const remaining = totalBudget - totalSpent;
  const spentPercentage = (totalSpent / totalBudget) * 100;

  return (
    <Card title="Budget Overview" subtitle="2024 Q1" className={className}>
      <div className="space-y-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Total Budget</span>
            <span className="text-lg font-bold text-gray-900">
              ${(totalBudget / 1000).toFixed(0)}K
            </span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Spent</span>
            <span className="text-lg font-bold text-red-600">
              ${(totalSpent / 1000).toFixed(0)}K ({Math.round(spentPercentage)}%)
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Remaining</span>
            <span className="text-lg font-bold text-green-600">
              ${(remaining / 1000).toFixed(0)}K
            </span>
          </div>
        </div>
        <div className="space-y-4">
          {categories.map((category, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">{category.name}</span>
                <span className="text-sm text-gray-600">
                  ${(category.spent / 1000).toFixed(0)}K / ${(category.allocated / 1000).toFixed(0)}K
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    category.percentage > 90 ? 'bg-red-600' : 'bg-blue-600'
                  }`}
                  style={{ width: `${category.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};


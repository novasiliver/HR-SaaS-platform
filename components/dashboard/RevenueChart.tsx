/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo revenue chart component for demonstration purposes only.
 */

import React from 'react';
import { ChartCard } from './ChartCard';

interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
}

interface RevenueChartProps {
  data?: RevenueData[];
  className?: string;
}

const mockData: RevenueData[] = [
  { month: 'Jan', revenue: 45000, expenses: 32000 },
  { month: 'Feb', revenue: 52000, expenses: 35000 },
  { month: 'Mar', revenue: 48000, expenses: 33000 },
  { month: 'Apr', revenue: 61000, expenses: 38000 },
  { month: 'May', revenue: 55000, expenses: 36000 },
  { month: 'Jun', revenue: 67000, expenses: 40000 },
];

export const RevenueChart: React.FC<RevenueChartProps> = ({
  data = mockData,
  className = '',
}) => {
  const maxValue = Math.max(
    ...data.map((d) => Math.max(d.revenue, d.expenses))
  );

  return (
    <ChartCard
      title="Revenue & Expenses"
      subtitle="Last 6 months"
      className={className}
      legend={[
        { label: 'Revenue', color: '#10B981' },
        { label: 'Expenses', color: '#EF4444' },
      ]}
    >
      <div className="h-64 flex items-end justify-between space-x-2">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <div className="w-full flex flex-col justify-end h-full space-y-1">
              <div
                className="bg-green-500 rounded-t"
                style={{ height: `${(item.revenue / maxValue) * 100}%` }}
              />
              <div
                className="bg-red-500 rounded-t"
                style={{ height: `${(item.expenses / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-600 mt-2">{item.month}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
};

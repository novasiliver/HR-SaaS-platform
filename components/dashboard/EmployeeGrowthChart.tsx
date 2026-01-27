/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee growth chart component for demonstration purposes only.
 */

import React from 'react';
import { ChartCard } from './ChartCard';

interface GrowthData {
  month: string;
  employees: number;
}

interface EmployeeGrowthChartProps {
  data?: GrowthData[];
  className?: string;
}

const mockData: GrowthData[] = [
  { month: 'Jul', employees: 220 },
  { month: 'Aug', employees: 225 },
  { month: 'Sep', employees: 230 },
  { month: 'Oct', employees: 235 },
  { month: 'Nov', employees: 240 },
  { month: 'Dec', employees: 247 },
];

export const EmployeeGrowthChart: React.FC<EmployeeGrowthChartProps> = ({
  data = mockData,
  className = '',
}) => {
  const maxEmployees = Math.max(...data.map((d) => d.employees));
  const minEmployees = Math.min(...data.map((d) => d.employees));
  const range = maxEmployees - minEmployees;

  return (
    <ChartCard
      title="Employee Growth"
      subtitle="Last 6 months"
      className={className}
    >
      <div className="h-64 flex items-end justify-between space-x-2">
        {data.map((item, index) => {
          const height = ((item.employees - minEmployees) / range) * 100;
          return (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-blue-600 rounded-t"
                style={{ height: `${height}%` }}
              />
              <span className="text-xs text-gray-600 mt-2">{item.month}</span>
              <span className="text-xs font-medium text-gray-900 mt-1">
                {item.employees}
              </span>
            </div>
          );
        })}
      </div>
    </ChartCard>
  );
};


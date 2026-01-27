/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo department distribution chart component for demonstration purposes only.
 */

import React from 'react';
import { ChartCard } from './ChartCard';

interface DepartmentData {
  name: string;
  count: number;
  color: string;
}

interface DepartmentDistributionProps {
  data?: DepartmentData[];
  className?: string;
}

const mockData: DepartmentData[] = [
  { name: 'Engineering', count: 85, color: '#3B82F6' },
  { name: 'Sales', count: 42, color: '#10B981' },
  { name: 'Marketing', count: 28, color: '#F59E0B' },
  { name: 'HR', count: 15, color: '#EF4444' },
  { name: 'Design', count: 22, color: '#8B5CF6' },
];

export const DepartmentDistribution: React.FC<DepartmentDistributionProps> = ({
  data = mockData,
  className = '',
}) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <ChartCard
      title="Department Distribution"
      subtitle="Employee count by department"
      className={className}
      legend={data.map((item) => ({ label: item.name, color: item.color }))}
    >
      <div className="w-full h-full flex items-center justify-center">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            {data.reduce(
              (acc, item, index) => {
                const percentage = (item.count / total) * 100;
                const strokeDasharray = `${percentage} ${100 - percentage}`;
                const strokeDashoffset = acc.offset;
                const newOffset = acc.offset - percentage;

                return {
                  offset: newOffset,
                  elements: [
                    ...acc.elements,
                    <circle
                      key={index}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={item.color}
                      strokeWidth="20"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                    />,
                  ],
                };
              },
              { offset: 0, elements: [] as React.ReactElement[] }
            ).elements}
          </svg>
        </div>
      </div>
    </ChartCard>
  );
};


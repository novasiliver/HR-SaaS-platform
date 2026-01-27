/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo workload distribution component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface WorkloadData {
  department: string;
  employees: number;
  workload: number;
  capacity: number;
}

interface WorkloadDistributionProps {
  data?: WorkloadData[];
  className?: string;
}

const mockData: WorkloadData[] = [
  { department: 'Engineering', employees: 85, workload: 92, capacity: 100 },
  { department: 'Sales', employees: 42, workload: 78, capacity: 100 },
  { department: 'Marketing', employees: 28, workload: 65, capacity: 100 },
  { department: 'HR', employees: 15, workload: 88, capacity: 100 },
];

export const WorkloadDistribution: React.FC<WorkloadDistributionProps> = ({
  data = mockData,
  className = '',
}) => {
  return (
    <Card title="Workload Distribution" subtitle="By Department" className={className}>
      <div className="space-y-4">
        {data.map((item, index) => {
          const workloadPercentage = (item.workload / item.capacity) * 100;
          return (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="font-medium text-gray-900">{item.department}</p>
                  <p className="text-sm text-gray-500">{item.employees} employees</p>
                </div>
                <span
                  className={`text-sm font-medium ${
                    workloadPercentage > 90
                      ? 'text-red-600'
                      : workloadPercentage > 75
                      ? 'text-yellow-600'
                      : 'text-green-600'
                  }`}
                >
                  {item.workload}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    workloadPercentage > 90
                      ? 'bg-red-600'
                      : workloadPercentage > 75
                      ? 'bg-yellow-600'
                      : 'bg-green-600'
                  }`}
                  style={{ width: `${workloadPercentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};


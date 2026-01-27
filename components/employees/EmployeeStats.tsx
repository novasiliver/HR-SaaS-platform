/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee stats component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface EmployeeStatsProps {
  total?: number;
  active?: number;
  onLeave?: number;
  newThisMonth?: number;
  className?: string;
}

export const EmployeeStats: React.FC<EmployeeStatsProps> = ({
  total = 247,
  active = 195,
  onLeave = 32,
  newThisMonth = 12,
  className = '',
}) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${className}`}>
      <Card>
        <p className="text-sm text-gray-500 mb-1">Total Employees</p>
        <p className="text-3xl font-bold text-gray-900">{total}</p>
      </Card>
      <Card>
        <p className="text-sm text-gray-500 mb-1">Active</p>
        <p className="text-3xl font-bold text-green-600">{active}</p>
      </Card>
      <Card>
        <p className="text-sm text-gray-500 mb-1">On Leave</p>
        <p className="text-3xl font-bold text-yellow-600">{onLeave}</p>
      </Card>
      <Card>
        <p className="text-sm text-gray-500 mb-1">New This Month</p>
        <p className="text-3xl font-bold text-blue-600">{newThisMonth}</p>
      </Card>
    </div>
  );
};


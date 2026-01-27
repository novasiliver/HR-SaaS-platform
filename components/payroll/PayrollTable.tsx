/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll table component for demonstration purposes only.
 */

import React from 'react';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

interface PayrollEntry {
  id: string;
  employee: {
    name: string;
    avatar?: string;
  };
  grossPay: number;
  deductions: number;
  netPay: number;
  status: 'processed' | 'pending' | 'error';
}

interface PayrollTableProps {
  entries?: PayrollEntry[];
  className?: string;
}

const mockEntries: PayrollEntry[] = [
  {
    id: '1',
    employee: { name: 'Sarah Johnson' },
    grossPay: 8500,
    deductions: 2500,
    netPay: 6000,
    status: 'processed',
  },
  {
    id: '2',
    employee: { name: 'Michael Chen' },
    grossPay: 7200,
    deductions: 2100,
    netPay: 5100,
    status: 'processed',
  },
];

export const PayrollTable: React.FC<PayrollTableProps> = ({
  entries = mockEntries,
  className = '',
}) => {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gross Pay</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Deductions</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Pay</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <Avatar name={entry.employee.name} src={entry.employee.avatar} size="md" />
                  <span className="ml-3 text-sm font-medium text-gray-900">{entry.employee.name}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ${entry.grossPay.toLocaleString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                -${entry.deductions.toLocaleString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                ${entry.netPay.toLocaleString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Badge
                  variant={entry.status === 'processed' ? 'success' : entry.status === 'error' ? 'error' : 'warning'}
                  size="sm"
                >
                  {entry.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


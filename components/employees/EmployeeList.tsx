/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee list component for demonstration purposes only.
 */

import React from 'react';
import { EmployeeCard } from './EmployeeCard';

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  avatar?: string;
  status: 'active' | 'on-leave' | 'inactive';
}

interface EmployeeListProps {
  employees?: Employee[];
  className?: string;
}

const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Senior HR Manager',
    department: 'Human Resources',
    email: 'sarah.johnson@company.com',
    status: 'active',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Software Engineer',
    department: 'Engineering',
    email: 'michael.chen@company.com',
    status: 'active',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Product Designer',
    department: 'Design',
    email: 'emily.rodriguez@company.com',
    status: 'on-leave',
  },
];

export const EmployeeList: React.FC<EmployeeListProps> = ({
  employees = mockEmployees,
  className = '',
}) => {
  return (
    <div className={className}>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Employees</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Add Employee
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            role={employee.role}
            department={employee.department}
            email={employee.email}
            avatar={employee.avatar}
            status={employee.status}
          />
        ))}
      </div>
    </div>
  );
};


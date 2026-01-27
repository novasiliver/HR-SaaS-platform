/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee directory component for demonstration purposes only.
 */

import React, { useState } from 'react';
import { EmployeeCard } from './EmployeeCard';
import { Input } from '../forms/Input';
import { Select } from '../forms/Select';

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  avatar?: string;
  status: 'active' | 'on-leave' | 'inactive';
}

interface EmployeeDirectoryProps {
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

export const EmployeeDirectory: React.FC<EmployeeDirectoryProps> = ({
  employees = mockEmployees,
  className = '',
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === 'all' || emp.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  const departments = Array.from(new Set(employees.map((e) => e.department)));

  return (
    <div className={className}>
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="w-full sm:w-48">
            <Select
              options={[
                { value: 'all', label: 'All Departments' },
                ...departments.map((dept) => ({ value: dept, label: dept })),
              ]}
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <EmployeeCard key={employee.id} {...employee} />
        ))}
      </div>
    </div>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee profile component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface EmployeeProfileProps {
  employee: {
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    avatar?: string;
    phone?: string;
    startDate: string;
    status: 'active' | 'on-leave' | 'inactive';
  };
  className?: string;
}

export const EmployeeProfile: React.FC<EmployeeProfileProps> = ({
  employee,
  className = '',
}) => {
  return (
    <Card className={className}>
      <div className="flex items-start space-x-6">
        <Avatar src={employee.avatar} name={employee.name} size="xl" />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
              <p className="text-lg text-gray-600 mt-1">{employee.role}</p>
            </div>
            <Badge
              variant={
                employee.status === 'active'
                  ? 'success'
                  : employee.status === 'on-leave'
                  ? 'warning'
                  : 'neutral'
              }
            >
              {employee.status}
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-sm font-medium text-gray-900">{employee.email}</p>
            </div>
            {employee.phone && (
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-900">{employee.phone}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-500">Department</p>
              <p className="text-sm font-medium text-gray-900">{employee.department}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Start Date</p>
              <p className="text-sm font-medium text-gray-900">{employee.startDate}</p>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button variant="primary" size="md">Edit Profile</Button>
            <Button variant="outline" size="md">View Documents</Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

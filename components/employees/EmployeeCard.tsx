/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee card component for demonstration purposes only.
 */

import React from 'react';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

interface EmployeeCardProps {
  name: string;
  role: string;
  department: string;
  email: string;
  avatar?: string;
  status?: 'active' | 'on-leave' | 'inactive';
  className?: string;
}

export const EmployeeCard: React.FC<EmployeeCardProps> = ({
  name,
  role,
  department,
  email,
  avatar,
  status = 'active',
  className = '',
}) => {
  const statusConfig = {
    active: { variant: 'success' as const, label: 'Active' },
    'on-leave': { variant: 'warning' as const, label: 'On Leave' },
    inactive: { variant: 'neutral' as const, label: 'Inactive' },
  };

  const statusInfo = statusConfig[status];

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow ${className}`}>
      <div className="flex items-start space-x-4">
        <Avatar src={avatar} name={name} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
              <p className="text-sm text-gray-600 mt-1">{role}</p>
            </div>
            <Badge variant={statusInfo.variant} size="sm">
              {statusInfo.label}
            </Badge>
          </div>
          <div className="mt-3 space-y-1">
            <p className="text-sm text-gray-500">
              <span className="font-medium">Department:</span> {department}
            </p>
            <p className="text-sm text-gray-500">
              <span className="font-medium">Email:</span> {email}
            </p>
          </div>
          <div className="mt-4 flex space-x-2">
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View Profile
            </button>
            <button className="text-sm text-gray-600 hover:text-gray-700 font-medium">
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


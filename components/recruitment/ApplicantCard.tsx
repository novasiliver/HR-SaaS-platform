/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo applicant card component for demonstration purposes only.
 */

import React from 'react';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface ApplicantCardProps {
  name: string;
  email: string;
  position: string;
  avatar?: string;
  status: 'new' | 'reviewing' | 'interview' | 'offer' | 'rejected';
  appliedDate: string;
  className?: string;
}

export const ApplicantCard: React.FC<ApplicantCardProps> = ({
  name,
  email,
  position,
  avatar,
  status,
  appliedDate,
  className = '',
}) => {
  const statusConfig = {
    new: { variant: 'info' as const, label: 'New' },
    reviewing: { variant: 'warning' as const, label: 'Reviewing' },
    interview: { variant: 'info' as const, label: 'Interview' },
    offer: { variant: 'success' as const, label: 'Offer' },
    rejected: { variant: 'error' as const, label: 'Rejected' },
  };

  return (
    <div className={`p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow ${className}`}>
      <div className="flex items-start space-x-4">
        <Avatar name={name} src={avatar} size="lg" />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-semibold text-gray-900">{name}</h4>
              <p className="text-sm text-gray-600">{email}</p>
            </div>
            <Badge variant={statusConfig[status].variant} size="sm">
              {statusConfig[status].label}
            </Badge>
          </div>
          <p className="text-sm text-gray-700 mb-2">{position}</p>
          <p className="text-xs text-gray-500 mb-3">Applied: {appliedDate}</p>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">View Resume</Button>
            <Button variant="primary" size="sm">Schedule Interview</Button>
          </div>
        </div>
      </div>
    </div>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo job posting component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface JobPostingProps {
  title?: string;
  department?: string;
  location?: string;
  type?: string;
  applicants?: number;
  status?: 'open' | 'closed' | 'draft';
  className?: string;
}

export const JobPosting: React.FC<JobPostingProps> = ({
  title = 'Senior Software Engineer',
  department = 'Engineering',
  location = 'San Francisco, CA',
  type = 'Full-time',
  applicants = 24,
  status = 'open',
  className = '',
}) => {
  return (
    <Card className={className}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{department} • {location} • {type}</p>
        </div>
        <Badge variant={status === 'open' ? 'success' : 'neutral'} size="sm">
          {status}
        </Badge>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{applicants} applicants</span>
        <Button variant="primary" size="sm">View Details</Button>
      </div>
    </Card>
  );
};


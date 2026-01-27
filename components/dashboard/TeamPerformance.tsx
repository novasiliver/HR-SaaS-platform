/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo team performance component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Progress } from '../ui/Progress';
import { Badge } from '../ui/Badge';

interface TeamMember {
  name: string;
  role: string;
  performance: number;
  status: 'on-track' | 'at-risk' | 'exceeding';
}

interface TeamPerformanceProps {
  members?: TeamMember[];
  className?: string;
}

const mockMembers: TeamMember[] = [
  { name: 'Sarah Johnson', role: 'HR Manager', performance: 92, status: 'exceeding' },
  { name: 'Michael Chen', role: 'Engineer', performance: 85, status: 'on-track' },
  { name: 'Emily Rodriguez', role: 'Designer', performance: 78, status: 'on-track' },
  { name: 'David Kim', role: 'Manager', performance: 65, status: 'at-risk' },
];

export const TeamPerformance: React.FC<TeamPerformanceProps> = ({
  members = mockMembers,
  className = '',
}) => {
  const getStatusBadge = (status: TeamMember['status']) => {
    const config = {
      'on-track': { variant: 'success' as const, label: 'On Track' },
      'at-risk': { variant: 'warning' as const, label: 'At Risk' },
      exceeding: { variant: 'info' as const, label: 'Exceeding' },
    };
    return config[status];
  };

  return (
    <Card title="Team Performance" subtitle="Q4 2024" className={className}>
      <div className="space-y-6">
        {members.map((member, index) => {
          const statusConfig = getStatusBadge(member.status);
          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-gray-900">{member.name}</p>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
                <Badge variant={statusConfig.variant} size="sm">
                  {statusConfig.label}
                </Badge>
              </div>
              <Progress value={member.performance} showValue size="md" />
            </div>
          );
        })}
      </div>
    </Card>
  );
};


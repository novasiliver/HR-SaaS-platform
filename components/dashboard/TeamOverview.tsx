/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo team overview component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  status: 'online' | 'away' | 'offline';
  department: string;
}

interface TeamOverviewProps {
  members?: TeamMember[];
  className?: string;
}

const mockMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'HR Manager',
    department: 'Human Resources',
    status: 'online',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Software Engineer',
    department: 'Engineering',
    status: 'online',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Product Designer',
    department: 'Design',
    status: 'away',
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'Marketing Lead',
    department: 'Marketing',
    status: 'offline',
  },
];

export const TeamOverview: React.FC<TeamOverviewProps> = ({
  members = mockMembers,
  className = '',
}) => {
  const statusColors = {
    online: 'bg-green-500',
    away: 'bg-yellow-500',
    offline: 'bg-gray-400',
  };

  return (
    <Card title="Team Overview" className={className}>
      <div className="space-y-4">
        {members.map((member) => (
          <div key={member.id} className="flex items-center space-x-3">
            <div className="relative">
              <Avatar src={member.avatar} name={member.name} size="md" />
              <div
                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${statusColors[member.status]}`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{member.name}</p>
              <p className="text-xs text-gray-500">{member.role}</p>
            </div>
            <Badge variant="neutral" size="sm">
              {member.department}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
};


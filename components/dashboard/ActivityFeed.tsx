/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo activity feed component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';

interface ActivityItem {
  id: string;
  user: {
    name: string;
    avatar?: string;
  };
  action: string;
  target?: string;
  timestamp: string;
  type: 'employee' | 'timeoff' | 'payroll' | 'system';
}

interface ActivityFeedProps {
  activities?: ActivityItem[];
  limit?: number;
  className?: string;
}

const mockActivities: ActivityItem[] = [
  {
    id: '1',
    user: { name: 'Sarah Johnson' },
    action: 'submitted a time off request',
    target: 'Jan 15-20',
    timestamp: '2 hours ago',
    type: 'timeoff',
  },
  {
    id: '2',
    user: { name: 'Michael Chen' },
    action: 'updated their profile',
    timestamp: '4 hours ago',
    type: 'employee',
  },
  {
    id: '3',
    user: { name: 'System' },
    action: 'processed payroll',
    target: 'December 2024',
    timestamp: '1 day ago',
    type: 'payroll',
  },
];

export const ActivityFeed: React.FC<ActivityFeedProps> = ({
  activities = mockActivities,
  limit = 10,
  className = '',
}) => {
  return (
    <Card title="Recent Activity" className={className}>
      <div className="space-y-4">
        {activities.slice(0, limit).map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <Avatar name={activity.user.name} src={activity.user.avatar} size="md" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">
                <span className="font-medium">{activity.user.name}</span>{' '}
                {activity.action}
                {activity.target && (
                  <span className="text-gray-600"> for {activity.target}</span>
                )}
              </p>
              <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

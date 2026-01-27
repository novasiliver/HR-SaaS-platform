/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo top performers component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

interface Performer {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  score: number;
  change: number;
}

interface TopPerformersProps {
  performers?: Performer[];
  className?: string;
}

const mockPerformers: Performer[] = [
  { id: '1', name: 'Sarah Johnson', role: 'HR Manager', score: 98, change: 5 },
  { id: '2', name: 'Michael Chen', role: 'Engineer', score: 95, change: 3 },
  { id: '3', name: 'Emily Rodriguez', role: 'Designer', score: 92, change: 8 },
  { id: '4', name: 'David Kim', role: 'Manager', score: 89, change: -2 },
];

export const TopPerformers: React.FC<TopPerformersProps> = ({
  performers = mockPerformers,
  className = '',
}) => {
  return (
    <Card title="Top Performers" subtitle="This Quarter" className={className}>
      <div className="space-y-4">
        {performers.map((performer, index) => (
          <div key={performer.id} className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                {index + 1}
              </div>
            </div>
            <Avatar name={performer.name} src={performer.avatar} size="md" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900">{performer.name}</p>
              <p className="text-sm text-gray-500">{performer.role}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900">{performer.score}</p>
              <Badge
                variant={performer.change > 0 ? 'success' : 'error'}
                size="sm"
              >
                {performer.change > 0 ? '+' : ''}{performer.change}%
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};


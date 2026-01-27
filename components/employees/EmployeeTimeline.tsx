/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee timeline component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'hire' | 'promotion' | 'transfer' | 'review' | 'other';
}

interface EmployeeTimelineProps {
  events?: TimelineEvent[];
  className?: string;
}

const mockEvents: TimelineEvent[] = [
  {
    id: '1',
    date: '2024-01-15',
    title: 'Performance Review',
    description: 'Annual performance review completed',
    type: 'review',
  },
  {
    id: '2',
    date: '2023-09-01',
    title: 'Promotion',
    description: 'Promoted to Senior HR Manager',
    type: 'promotion',
  },
  {
    id: '3',
    date: '2022-06-15',
    title: 'Hired',
    description: 'Joined the company as HR Manager',
    type: 'hire',
  },
];

export const EmployeeTimeline: React.FC<EmployeeTimelineProps> = ({
  events = mockEvents,
  className = '',
}) => {
  const getTypeColor = (type: TimelineEvent['type']) => {
    const colors = {
      hire: 'bg-green-100 text-green-800',
      promotion: 'bg-blue-100 text-blue-800',
      transfer: 'bg-purple-100 text-purple-800',
      review: 'bg-yellow-100 text-yellow-800',
      other: 'bg-gray-100 text-gray-800',
    };
    return colors[type];
  };

  return (
    <Card title="Employee Timeline" className={className}>
      <div className="relative">
        {events.map((event, index) => (
          <div key={event.id} className="flex items-start space-x-4 pb-6 last:pb-0">
            <div className="flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-blue-600 mt-1.5" />
              {index < events.length - 1 && (
                <div className="w-px h-full bg-gray-300 ml-1.5 mt-1" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(event.type)}`}>
                  {event.type}
                </span>
                <span className="text-sm text-gray-500">{event.date}</span>
              </div>
              <h4 className="font-medium text-gray-900">{event.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};


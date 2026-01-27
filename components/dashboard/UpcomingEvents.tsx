/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo upcoming events component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'meeting' | 'holiday' | 'deadline' | 'event';
}

interface UpcomingEventsProps {
  events?: Event[];
  className?: string;
}

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Team Standup',
    date: '2024-01-15',
    time: '10:00 AM',
    type: 'meeting',
  },
  {
    id: '2',
    title: 'Performance Review Deadline',
    date: '2024-01-18',
    time: '5:00 PM',
    type: 'deadline',
  },
  {
    id: '3',
    title: 'Martin Luther King Jr. Day',
    date: '2024-01-20',
    time: 'All Day',
    type: 'holiday',
  },
];

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({
  events = mockEvents,
  className = '',
}) => {
  const getTypeColor = (type: Event['type']) => {
    const colors = {
      meeting: 'bg-blue-100 text-blue-800',
      holiday: 'bg-green-100 text-green-800',
      deadline: 'bg-red-100 text-red-800',
      event: 'bg-purple-100 text-purple-800',
    };
    return colors[type];
  };

  return (
    <Card title="Upcoming Events" className={className}>
      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="flex items-start space-x-3">
            <div className={`px-3 py-1 rounded text-xs font-medium ${getTypeColor(event.type)}`}>
              {event.type}
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{event.title}</p>
              <p className="text-sm text-gray-500 mt-1">
                {event.date} • {event.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

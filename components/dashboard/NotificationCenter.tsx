/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo notification center component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}

interface NotificationCenterProps {
  notifications?: Notification[];
  className?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Time Off Request',
    message: 'Sarah Johnson requested time off for Jan 15-20',
    type: 'info',
    timestamp: '5 minutes ago',
    read: false,
  },
  {
    id: '2',
    title: 'Payroll Processed',
    message: 'December 2024 payroll has been successfully processed',
    type: 'success',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: '3',
    title: 'Document Expiring Soon',
    message: '3 employee contracts are expiring in the next 30 days',
    type: 'warning',
    timestamp: '1 day ago',
    read: true,
  },
];

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  notifications = mockNotifications,
  className = '',
}) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Card
      title="Notifications"
      headerAction={
        unreadCount > 0 && (
          <Badge variant="error" size="sm">
            {unreadCount} new
          </Badge>
        )
      }
      className={className}
    >
      <div className="space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`p-3 rounded-lg border ${
              notification.read
                ? 'bg-gray-50 border-gray-200'
                : 'bg-blue-50 border-blue-200'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium text-gray-900">{notification.title}</p>
                <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-2">{notification.timestamp}</p>
              </div>
              {!notification.read && (
                <div className="w-2 h-2 bg-blue-600 rounded-full ml-2 mt-1" />
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

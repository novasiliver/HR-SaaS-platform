/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo task progress component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';

interface Task {
  id: string;
  title: string;
  progress: number;
  assignedTo?: string;
}

interface TaskProgressProps {
  tasks?: Task[];
  className?: string;
}

const mockTasks: Task[] = [
  { id: '1', title: 'Complete Q1 Performance Reviews', progress: 75, assignedTo: 'Sarah Johnson' },
  { id: '2', title: 'Update Employee Handbook', progress: 45, assignedTo: 'Emily Rodriguez' },
  { id: '3', title: 'Onboard New Hires', progress: 90, assignedTo: 'David Kim' },
  { id: '4', title: 'Prepare Budget Report', progress: 30, assignedTo: 'Michael Chen' },
];

export const TaskProgress: React.FC<TaskProgressProps> = ({
  tasks = mockTasks,
  className = '',
}) => {
  return (
    <Card title="Task Progress" className={className}>
      <div className="space-y-6">
        {tasks.map((task) => (
          <div key={task.id}>
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm font-medium text-gray-900">{task.title}</p>
                {task.assignedTo && (
                  <p className="text-xs text-gray-500 mt-1">Assigned to {task.assignedTo}</p>
                )}
              </div>
              <span className="text-sm font-medium text-gray-600">{task.progress}%</span>
            </div>
            <ProgressBar value={task.progress} variant="primary" />
          </div>
        ))}
      </div>
    </Card>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo task completion component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Progress } from '../ui/Progress';

interface Task {
  id: string;
  title: string;
  completed: number;
  total: number;
  assignee: string;
}

interface TaskCompletionProps {
  tasks?: Task[];
  className?: string;
}

const mockTasks: Task[] = [
  { id: '1', title: 'Q1 Performance Reviews', completed: 45, total: 50, assignee: 'HR Team' },
  { id: '2', title: 'Employee Onboarding', completed: 12, total: 15, assignee: 'HR Team' },
  { id: '3', title: 'Training Sessions', completed: 8, total: 10, assignee: 'Training Team' },
];

export const TaskCompletion: React.FC<TaskCompletionProps> = ({
  tasks = mockTasks,
  className = '',
}) => {
  return (
    <Card title="Task Completion" className={className}>
      <div className="space-y-6">
        {tasks.map((task) => {
          const percentage = (task.completed / task.total) * 100;
          return (
            <div key={task.id}>
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="font-medium text-gray-900">{task.title}</p>
                  <p className="text-sm text-gray-500">{task.assignee}</p>
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {task.completed}/{task.total}
                </span>
              </div>
              <Progress value={percentage} showValue color="blue" />
            </div>
          );
        })}
      </div>
    </Card>
  );
};


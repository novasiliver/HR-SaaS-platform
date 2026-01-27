/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee training component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Progress } from '../ui/Progress';

interface Training {
  id: string;
  title: string;
  category: string;
  progress: number;
  status: 'not-started' | 'in-progress' | 'completed' | 'overdue';
  dueDate?: string;
}

interface EmployeeTrainingProps {
  trainings?: Training[];
  className?: string;
}

const mockTrainings: Training[] = [
  {
    id: '1',
    title: 'Workplace Safety',
    category: 'Compliance',
    progress: 100,
    status: 'completed',
  },
  {
    id: '2',
    title: 'Diversity & Inclusion',
    category: 'HR',
    progress: 65,
    status: 'in-progress',
    dueDate: '2024-02-15',
  },
  {
    id: '3',
    title: 'Leadership Fundamentals',
    category: 'Development',
    progress: 0,
    status: 'not-started',
    dueDate: '2024-03-01',
  },
];

export const EmployeeTraining: React.FC<EmployeeTrainingProps> = ({
  trainings = mockTrainings,
  className = '',
}) => {
  return (
    <Card
      title="Training & Development"
      headerAction={
        <Button variant="primary" size="sm">
          Enroll in Course
        </Button>
      }
      className={className}
    >
      <div className="space-y-4">
        {trainings.map((training) => (
          <div key={training.id} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-medium text-gray-900">{training.title}</h4>
                <p className="text-sm text-gray-500 mt-1">{training.category}</p>
              </div>
              <Badge
                variant={
                  training.status === 'completed'
                    ? 'success'
                    : training.status === 'overdue'
                    ? 'error'
                    : training.status === 'in-progress'
                    ? 'info'
                    : 'neutral'
                }
                size="sm"
              >
                {training.status}
              </Badge>
            </div>
            {training.status !== 'not-started' && (
              <Progress value={training.progress} showValue color="blue" />
            )}
            {training.dueDate && (
              <p className="text-xs text-gray-500 mt-2">Due: {training.dueDate}</p>
            )}
            {training.status === 'in-progress' && (
              <Button variant="outline" size="sm" className="mt-3">
                Continue Training
              </Button>
            )}
            {training.status === 'not-started' && (
              <Button variant="primary" size="sm" className="mt-3">
                Start Training
              </Button>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};


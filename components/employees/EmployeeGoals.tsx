/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee goals component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Progress } from '../ui/Progress';
import { Button } from '../ui/Button';

interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  deadline: string;
  status: 'on-track' | 'at-risk' | 'completed';
}

interface EmployeeGoalsProps {
  goals?: Goal[];
  className?: string;
}

const mockGoals: Goal[] = [
  {
    id: '1',
    title: 'Complete HR Certification',
    description: 'Finish the SHRM certification course',
    progress: 75,
    target: 100,
    deadline: '2024-03-31',
    status: 'on-track',
  },
  {
    id: '2',
    title: 'Lead 3 Team Projects',
    description: 'Take leadership role in 3 major projects',
    progress: 2,
    target: 3,
    deadline: '2024-06-30',
    status: 'on-track',
  },
];

export const EmployeeGoals: React.FC<EmployeeGoalsProps> = ({
  goals = mockGoals,
  className = '',
}) => {
  return (
    <Card
      title="Goals & Objectives"
      headerAction={
        <Button variant="primary" size="sm">
          Add Goal
        </Button>
      }
      className={className}
    >
      <div className="space-y-6">
        {goals.map((goal) => {
          const percentage = (goal.progress / goal.target) * 100;
          return (
            <div key={goal.id} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-900">{goal.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{goal.description}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    goal.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : goal.status === 'at-risk'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {goal.status}
                </span>
              </div>
              <div className="mt-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">
                    Progress: {goal.progress} / {goal.target}
                  </span>
                  <span className="text-sm text-gray-500">Deadline: {goal.deadline}</span>
                </div>
                <Progress value={percentage} showValue color="blue" />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};


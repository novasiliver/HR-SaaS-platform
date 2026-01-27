/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo goal tracker component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Progress } from '../ui/Progress';

interface Goal {
  id: string;
  title: string;
  current: number;
  target: number;
  unit: string;
  deadline: string;
}

interface GoalTrackerProps {
  goals?: Goal[];
  className?: string;
}

const mockGoals: Goal[] = [
  {
    id: '1',
    title: 'Employee Satisfaction Score',
    current: 4.2,
    target: 4.5,
    unit: '/5.0',
    deadline: '2024-03-31',
  },
  {
    id: '2',
    title: 'Hiring Target',
    current: 18,
    target: 25,
    unit: 'employees',
    deadline: '2024-06-30',
  },
  {
    id: '3',
    title: 'Training Completion',
    current: 85,
    target: 100,
    unit: '%',
    deadline: '2024-02-28',
  },
];

export const GoalTracker: React.FC<GoalTrackerProps> = ({
  goals = mockGoals,
  className = '',
}) => {
  return (
    <Card title="Q1 Goals" className={className}>
      <div className="space-y-6">
        {goals.map((goal) => {
          const percentage = (goal.current / goal.target) * 100;
          return (
            <div key={goal.id}>
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="font-medium text-gray-900">{goal.title}</p>
                  <p className="text-sm text-gray-500">
                    Deadline: {goal.deadline}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    {goal.current} {goal.unit}
                  </p>
                  <p className="text-sm text-gray-500">of {goal.target}</p>
                </div>
              </div>
              <Progress value={percentage} showValue color="blue" />
            </div>
          );
        })}
      </div>
    </Card>
  );
};


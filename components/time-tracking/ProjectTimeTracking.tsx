/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo project time tracking component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Progress } from '../ui/Progress';

interface ProjectTime {
  project: string;
  logged: number;
  budgeted: number;
  remaining: number;
}

interface ProjectTimeTrackingProps {
  projects?: ProjectTime[];
  className?: string;
}

const mockProjects: ProjectTime[] = [
  { project: 'Project Alpha', logged: 450, budgeted: 500, remaining: 50 },
  { project: 'Project Beta', logged: 380, budgeted: 400, remaining: 20 },
  { project: 'Project Gamma', logged: 320, budgeted: 300, remaining: -20 },
];

export const ProjectTimeTracking: React.FC<ProjectTimeTrackingProps> = ({
  projects = mockProjects,
  className = '',
}) => {
  return (
    <Card title="Project Time Tracking" className={className}>
      <div className="space-y-4">
        {projects.map((project, index) => {
          const percentage = (project.logged / project.budgeted) * 100;
          return (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">{project.project}</span>
                <span className="text-sm text-gray-600">
                  {project.logged}h / {project.budgeted}h
                </span>
              </div>
              <Progress
                value={percentage}
                showValue
                color={percentage > 100 ? 'red' : percentage > 90 ? 'yellow' : 'green'}
              />
              <p className="text-xs text-gray-500 mt-1">
                {project.remaining > 0
                  ? `${project.remaining}h remaining`
                  : `${Math.abs(project.remaining)}h over budget`}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo time tracking summary component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';

interface TimeTrackingData {
  totalHours: number;
  averageHours: number;
  overtime: number;
  projects: {
    name: string;
    hours: number;
  }[];
}

interface TimeTrackingSummaryProps {
  data?: TimeTrackingData;
  period?: string;
  className?: string;
}

const mockData: TimeTrackingData = {
  totalHours: 1840,
  averageHours: 7.4,
  overtime: 120,
  projects: [
    { name: 'Project Alpha', hours: 450 },
    { name: 'Project Beta', hours: 380 },
    { name: 'Project Gamma', hours: 320 },
    { name: 'Internal Tasks', hours: 290 },
  ],
};

export const TimeTrackingSummary: React.FC<TimeTrackingSummaryProps> = ({
  data = mockData,
  period = 'This Week',
  className = '',
}) => {
  return (
    <Card title="Time Tracking" subtitle={period} className={className}>
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-500">Total Hours</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{data.totalHours}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Daily</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{data.averageHours}h</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Overtime</p>
            <p className="text-2xl font-bold text-red-600 mt-1">{data.overtime}h</p>
          </div>
        </div>
        <div className="pt-4 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-3">By Project</p>
          <div className="space-y-3">
            {data.projects.map((project, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-700">{project.name}</span>
                  <span className="text-sm font-medium text-gray-900">{project.hours}h</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{
                      width: `${(project.hours / data.totalHours) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};


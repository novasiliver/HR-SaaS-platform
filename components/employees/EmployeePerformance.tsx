/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee performance component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Progress } from '../ui/Progress';
import { Badge } from '../ui/Badge';

interface PerformanceMetric {
  category: string;
  score: number;
  target: number;
  trend: 'up' | 'down' | 'stable';
}

interface EmployeePerformanceProps {
  metrics?: PerformanceMetric[];
  overallScore?: number;
  period?: string;
  className?: string;
}

const mockMetrics: PerformanceMetric[] = [
  { category: 'Productivity', score: 92, target: 85, trend: 'up' },
  { category: 'Quality', score: 88, target: 90, trend: 'stable' },
  { category: 'Collaboration', score: 95, target: 85, trend: 'up' },
  { category: 'Innovation', score: 80, target: 85, trend: 'down' },
];

export const EmployeePerformance: React.FC<EmployeePerformanceProps> = ({
  metrics = mockMetrics,
  overallScore = 89,
  period = 'Q4 2024',
  className = '',
}) => {
  return (
    <Card title="Performance Review" subtitle={period} className={className}>
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Overall Score</p>
            <p className="text-3xl font-bold text-blue-600">{overallScore}</p>
          </div>
          <Badge variant="success" size="md">
            Exceeding Expectations
          </Badge>
        </div>
      </div>
      <div className="space-y-6">
        {metrics.map((metric, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{metric.category}</span>
                <span
                  className={`text-xs ${
                    metric.trend === 'up'
                      ? 'text-green-600'
                      : metric.trend === 'down'
                      ? 'text-red-600'
                      : 'text-gray-600'
                  }`}
                >
                  {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-700">
                {metric.score} / {metric.target}
              </span>
            </div>
            <Progress
              value={(metric.score / metric.target) * 100}
              showValue={false}
              color={metric.score >= metric.target ? 'green' : 'blue'}
            />
          </div>
        ))}
      </div>
    </Card>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee org chart component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';

interface OrgNode {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  reports?: OrgNode[];
}

interface EmployeeOrgChartProps {
  root?: OrgNode;
  className?: string;
}

const mockOrg: OrgNode = {
  id: '1',
  name: 'Sarah Johnson',
  role: 'VP of HR',
  reports: [
    {
      id: '2',
      name: 'Michael Chen',
      role: 'HR Manager',
      reports: [
        { id: '3', name: 'Emily Rodriguez', role: 'HR Specialist' },
        { id: '4', name: 'David Kim', role: 'HR Coordinator' },
      ],
    },
    {
      id: '5',
      name: 'Lisa Wang',
      role: 'Recruitment Manager',
      reports: [{ id: '6', name: 'James Brown', role: 'Recruiter' }],
    },
  ],
};

export const EmployeeOrgChart: React.FC<EmployeeOrgChartProps> = ({
  root = mockOrg,
  className = '',
}) => {
  const renderNode = (node: OrgNode, level: number = 0) => {
    return (
      <div key={node.id} className="flex flex-col items-center">
        <div className="mb-4">
          <div className="bg-white border-2 border-gray-300 rounded-lg p-4 shadow-sm min-w-[200px]">
            <div className="flex flex-col items-center">
              <Avatar name={node.name} src={node.avatar} size="lg" />
              <p className="font-medium text-gray-900 mt-2 text-center">{node.name}</p>
              <p className="text-sm text-gray-500 text-center">{node.role}</p>
            </div>
          </div>
        </div>
        {node.reports && node.reports.length > 0 && (
          <div className="flex space-x-4">
            {node.reports.map((report) => (
              <div key={report.id} className="flex flex-col items-center">
                <div className="w-px h-8 bg-gray-300" />
                {renderNode(report, level + 1)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <Card title="Organization Chart" className={className}>
      <div className="overflow-x-auto">
        <div className="flex justify-center min-w-max py-4">{renderNode(root)}</div>
      </div>
    </Card>
  );
};


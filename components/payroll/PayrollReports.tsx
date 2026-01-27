/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll reports component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface Report {
  id: string;
  name: string;
  type: string;
  period: string;
  generatedDate: string;
}

interface PayrollReportsProps {
  reports?: Report[];
  className?: string;
}

const mockReports: Report[] = [
  {
    id: '1',
    name: 'Monthly Payroll Summary',
    type: 'Summary',
    period: 'January 2024',
    generatedDate: '2024-01-31',
  },
  {
    id: '2',
    name: 'Tax Report',
    type: 'Tax',
    period: 'Q4 2023',
    generatedDate: '2024-01-15',
  },
];

export const PayrollReports: React.FC<PayrollReportsProps> = ({
  reports = mockReports,
  className = '',
}) => {
  return (
    <Card
      title="Payroll Reports"
      headerAction={
        <Button variant="primary" size="sm">
          Generate Report
        </Button>
      }
      className={className}
    >
      <div className="space-y-3">
        {reports.map((report) => (
          <div
            key={report.id}
            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <div>
              <p className="font-medium text-gray-900">{report.name}</p>
              <p className="text-sm text-gray-500">
                {report.type} • {report.period} • Generated {report.generatedDate}
              </p>
            </div>
            <Button variant="outline" size="sm">
              Download
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
};


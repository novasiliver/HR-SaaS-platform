/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo report generator component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Select } from '../forms/Select';
import { Input } from '../forms/Input';
import { Button } from '../ui/Button';

interface ReportGeneratorProps {
  className?: string;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({ className = '' }) => {
  return (
    <Card title="Generate Report" className={className}>
      <div className="space-y-4">
        <Select
          label="Report Type"
          options={[
            { value: '', label: 'Select Report Type' },
            { value: 'payroll', label: 'Payroll Report' },
            { value: 'attendance', label: 'Attendance Report' },
            { value: 'performance', label: 'Performance Report' },
          ]}
          required
        />
        <Input label="Start Date" type="date" required />
        <Input label="End Date" type="date" required />
        <Select
          label="Format"
          options={[
            { value: 'pdf', label: 'PDF' },
            { value: 'excel', label: 'Excel' },
            { value: 'csv', label: 'CSV' },
          ]}
          defaultValue="pdf"
        />
        <Button variant="primary" className="w-full">Generate Report</Button>
      </div>
    </Card>
  );
};


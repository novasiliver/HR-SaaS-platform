/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo time entry component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Input } from '../forms/Input';
import { Select } from '../forms/Select';
import { Button } from '../ui/Button';

interface TimeEntryProps {
  className?: string;
}

export const TimeEntry: React.FC<TimeEntryProps> = ({ className = '' }) => {
  return (
    <Card title="Log Time" className={className}>
      <div className="space-y-4">
        <Input label="Date" type="date" required />
        <Select
          label="Project"
          options={[
            { value: '', label: 'Select Project' },
            { value: 'project1', label: 'Project Alpha' },
            { value: 'project2', label: 'Project Beta' },
          ]}
          required
        />
        <Input label="Hours" type="number" step="0.25" min="0" max="24" required />
        <Input label="Description" placeholder="What did you work on?" />
        <Button variant="primary" className="w-full">
          Submit Time Entry
        </Button>
      </div>
    </Card>
  );
};


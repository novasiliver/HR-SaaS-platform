/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo interview scheduler component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Input } from '../forms/Input';
import { Select } from '../forms/Select';
import { Button } from '../ui/Button';

interface InterviewSchedulerProps {
  className?: string;
}

export const InterviewScheduler: React.FC<InterviewSchedulerProps> = ({ className = '' }) => {
  return (
    <Card title="Schedule Interview" className={className}>
      <div className="space-y-4">
        <Input label="Applicant Name" required />
        <Input label="Date" type="date" required />
        <Input label="Time" type="time" required />
        <Select
          label="Interview Type"
          options={[
            { value: '', label: 'Select Type' },
            { value: 'phone', label: 'Phone Screen' },
            { value: 'video', label: 'Video Interview' },
            { value: 'onsite', label: 'On-site Interview' },
          ]}
          required
        />
        <Input label="Interviewers" placeholder="Enter interviewer names" />
        <Button variant="primary" className="w-full">Schedule Interview</Button>
      </div>
    </Card>
  );
};


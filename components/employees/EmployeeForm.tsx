/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee form component for demonstration purposes only.
 */

import React from 'react';
import { FormCard } from '../forms/FormCard';
import { Input } from '../forms/Input';
import { Select } from '../forms/Select';
import { Textarea } from '../ui/Textarea';

interface EmployeeFormProps {
  onSubmit?: (data: any) => void;
  initialData?: any;
  className?: string;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  onSubmit,
  initialData,
  className = '',
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(initialData);
  };

  return (
    <FormCard
      title="Add Employee"
      subtitle="Fill in the employee information"
      onSubmit={handleSubmit}
      className={className}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="First Name" required defaultValue={initialData?.firstName} />
        <Input label="Last Name" required defaultValue={initialData?.lastName} />
        <Input label="Email" type="email" required defaultValue={initialData?.email} />
        <Input label="Phone" type="tel" defaultValue={initialData?.phone} />
        <Select
          label="Department"
          required
          options={[
            { value: '', label: 'Select Department' },
            { value: 'engineering', label: 'Engineering' },
            { value: 'sales', label: 'Sales' },
            { value: 'marketing', label: 'Marketing' },
            { value: 'hr', label: 'Human Resources' },
          ]}
          defaultValue={initialData?.department}
        />
        <Select
          label="Role"
          required
          options={[
            { value: '', label: 'Select Role' },
            { value: 'manager', label: 'Manager' },
            { value: 'engineer', label: 'Engineer' },
            { value: 'designer', label: 'Designer' },
          ]}
          defaultValue={initialData?.role}
        />
        <Input
          label="Start Date"
          type="date"
          required
          defaultValue={initialData?.startDate}
          className="md:col-span-2"
        />
        <Textarea
          label="Notes"
          rows={3}
          defaultValue={initialData?.notes}
          className="md:col-span-2"
        />
      </div>
    </FormCard>
  );
};


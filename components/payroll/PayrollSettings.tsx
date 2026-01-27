/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll settings component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Switch } from '../ui/Switch';
import { Select } from '../forms/Select';
import { Button } from '../ui/Button';

interface PayrollSettingsProps {
  className?: string;
}

export const PayrollSettings: React.FC<PayrollSettingsProps> = ({ className = '' }) => {
  return (
    <Card title="Payroll Settings" className={className}>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pay Frequency
          </label>
          <Select
            options={[
              { value: 'weekly', label: 'Weekly' },
              { value: 'biweekly', label: 'Bi-weekly' },
              { value: 'monthly', label: 'Monthly' },
            ]}
            defaultValue="biweekly"
          />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700">Auto-process Payroll</p>
            <p className="text-xs text-gray-500">Automatically process payroll on scheduled dates</p>
          </div>
          <Switch checked={true} onChange={() => {}} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700">Email Payslips</p>
            <p className="text-xs text-gray-500">Send payslips via email automatically</p>
          </div>
          <Switch checked={true} onChange={() => {}} />
        </div>
        <div className="pt-4 border-t border-gray-200">
          <Button variant="primary">Save Settings</Button>
        </div>
      </div>
    </Card>
  );
};


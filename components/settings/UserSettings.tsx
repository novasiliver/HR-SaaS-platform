/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo user settings component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Input } from '../forms/Input';
import { Switch } from '../ui/Switch';
import { Button } from '../ui/Button';

interface UserSettingsProps {
  className?: string;
}

export const UserSettings: React.FC<UserSettingsProps> = ({ className = '' }) => {
  return (
    <Card title="User Settings" className={className}>
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Profile Information</h4>
          <div className="space-y-4">
            <Input label="Full Name" defaultValue="John Doe" />
            <Input label="Email" type="email" defaultValue="john.doe@company.com" />
            <Input label="Phone" type="tel" defaultValue="+1 (555) 123-4567" />
          </div>
        </div>
        <div className="border-t border-gray-200 pt-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Notifications</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Email Notifications</p>
                <p className="text-xs text-gray-500">Receive email updates</p>
              </div>
              <Switch checked={true} onChange={() => {}} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Push Notifications</p>
                <p className="text-xs text-gray-500">Receive push notifications</p>
              </div>
              <Switch checked={false} onChange={() => {}} />
            </div>
          </div>
        </div>
        <div className="pt-4 border-t border-gray-200">
          <Button variant="primary">Save Changes</Button>
        </div>
      </div>
    </Card>
  );
};


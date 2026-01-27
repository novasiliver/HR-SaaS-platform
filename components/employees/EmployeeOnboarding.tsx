/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee onboarding component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Stepper } from '../ui/Stepper';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface OnboardingStep {
  id: string;
  label: string;
  description: string;
  status: 'completed' | 'current' | 'pending';
}

interface EmployeeOnboardingProps {
  steps?: OnboardingStep[];
  employeeName?: string;
  className?: string;
}

const mockSteps: OnboardingStep[] = [
  {
    id: '1',
    label: 'Welcome',
    description: 'Welcome email and introduction',
    status: 'completed',
  },
  {
    id: '2',
    label: 'Documentation',
    description: 'Complete required documents',
    status: 'completed',
  },
  {
    id: '3',
    label: 'Equipment Setup',
    description: 'Laptop and access setup',
    status: 'current',
  },
  {
    id: '4',
    label: 'Training',
    description: 'Complete onboarding training',
    status: 'pending',
  },
  {
    id: '5',
    label: 'First Day',
    description: 'First day orientation',
    status: 'pending',
  },
];

export const EmployeeOnboarding: React.FC<EmployeeOnboardingProps> = ({
  steps = mockSteps,
  employeeName = 'New Employee',
  className = '',
}) => {
  const currentStepIndex = steps.findIndex((s) => s.status === 'current');

  return (
    <Card title={`Onboarding: ${employeeName}`} className={className}>
      <div className="mb-6">
        <Stepper
          steps={steps.map((s) => ({ id: s.id, label: s.label, description: s.description }))}
          currentStep={currentStepIndex >= 0 ? currentStepIndex : 0}
        />
      </div>
      <div className="space-y-3">
        {steps.map((step) => (
          <div
            key={step.id}
            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
          >
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-900">{step.label}</span>
                <Badge
                  variant={
                    step.status === 'completed'
                      ? 'success'
                      : step.status === 'current'
                      ? 'info'
                      : 'neutral'
                  }
                  size="sm"
                >
                  {step.status}
                </Badge>
              </div>
              <p className="text-sm text-gray-500 mt-1">{step.description}</p>
            </div>
            {step.status === 'current' && (
              <Button variant="primary" size="sm">
                Continue
              </Button>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};


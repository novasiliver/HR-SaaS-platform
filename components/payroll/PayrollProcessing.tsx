/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo payroll processing component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Progress } from '../ui/Progress';
import { Badge } from '../ui/Badge';

interface PayrollProcessingProps {
  status?: 'pending' | 'processing' | 'completed' | 'error';
  progress?: number;
  totalEmployees?: number;
  processedEmployees?: number;
  className?: string;
}

export const PayrollProcessing: React.FC<PayrollProcessingProps> = ({
  status = 'processing',
  progress = 65,
  totalEmployees = 247,
  processedEmployees = 160,
  className = '',
}) => {
  return (
    <Card title="Payroll Processing" className={className}>
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Processing Status</span>
            <Badge
              variant={
                status === 'completed'
                  ? 'success'
                  : status === 'error'
                  ? 'error'
                  : status === 'processing'
                  ? 'info'
                  : 'warning'
              }
              size="sm"
            >
              {status}
            </Badge>
          </div>
          <Progress value={progress} showValue color="blue" />
          <p className="text-sm text-gray-500 mt-2">
            Processed {processedEmployees} of {totalEmployees} employees
          </p>
        </div>
        <div className="flex space-x-3">
          {status === 'pending' && (
            <Button variant="primary">Start Processing</Button>
          )}
          {status === 'processing' && (
            <Button variant="outline" disabled>
              Processing...
            </Button>
          )}
          {status === 'completed' && (
            <Button variant="primary">Download Report</Button>
          )}
        </div>
      </div>
    </Card>
  );
};


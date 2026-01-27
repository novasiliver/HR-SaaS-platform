/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo form card component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface FormCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
  className?: string;
}

export const FormCard: React.FC<FormCardProps> = ({
  title,
  subtitle,
  children,
  onSubmit,
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  onCancel,
  className = '',
}) => {
  return (
    <Card title={title} subtitle={subtitle} className={className}>
      <form onSubmit={onSubmit}>
        <div className="space-y-6">{children}</div>
        <div className="mt-6 flex justify-end space-x-3">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              {cancelLabel}
            </Button>
          )}
          <Button type="submit" variant="primary">
            {submitLabel}
          </Button>
        </div>
      </form>
    </Card>
  );
};


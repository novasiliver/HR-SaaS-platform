/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo expense reimbursement component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
}

interface ExpenseReimbursementProps {
  expenses?: Expense[];
  className?: string;
}

const mockExpenses: Expense[] = [
  {
    id: '1',
    description: 'Business Travel - Conference',
    amount: 1250,
    date: '2024-01-15',
    category: 'Travel',
    status: 'approved',
  },
  {
    id: '2',
    description: 'Office Supplies',
    amount: 150,
    date: '2024-01-20',
    category: 'Supplies',
    status: 'pending',
  },
];

export const ExpenseReimbursement: React.FC<ExpenseReimbursementProps> = ({
  expenses = mockExpenses,
  className = '',
}) => {
  return (
    <Card
      title="Expense Reimbursements"
      headerAction={
        <Button variant="primary" size="sm">
          Submit Expense
        </Button>
      }
      className={className}
    >
      <div className="space-y-3">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
          >
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-medium text-gray-900">{expense.description}</span>
                <Badge
                  variant={
                    expense.status === 'approved'
                      ? 'success'
                      : expense.status === 'rejected'
                      ? 'error'
                      : expense.status === 'paid'
                      ? 'info'
                      : 'warning'
                  }
                  size="sm"
                >
                  {expense.status}
                </Badge>
              </div>
              <p className="text-sm text-gray-500">
                {expense.category} • {expense.date}
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900">${expense.amount.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};


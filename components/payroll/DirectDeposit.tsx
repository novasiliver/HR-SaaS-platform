/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo direct deposit component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface BankAccount {
  id: string;
  bankName: string;
  accountType: 'checking' | 'savings';
  last4: string;
  isPrimary: boolean;
}

interface DirectDepositProps {
  accounts?: BankAccount[];
  className?: string;
}

const mockAccounts: BankAccount[] = [
  {
    id: '1',
    bankName: 'Chase Bank',
    accountType: 'checking',
    last4: '1234',
    isPrimary: true,
  },
  {
    id: '2',
    bankName: 'Savings Bank',
    accountType: 'savings',
    last4: '5678',
    isPrimary: false,
  },
];

export const DirectDeposit: React.FC<DirectDepositProps> = ({
  accounts = mockAccounts,
  className = '',
}) => {
  return (
    <Card
      title="Direct Deposit"
      headerAction={
        <Button variant="primary" size="sm">
          Add Account
        </Button>
      }
      className={className}
    >
      <div className="space-y-3">
        {accounts.map((account) => (
          <div
            key={account.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
          >
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-medium text-gray-900">{account.bankName}</span>
                {account.isPrimary && (
                  <Badge variant="success" size="sm">
                    Primary
                  </Badge>
                )}
              </div>
              <p className="text-sm text-gray-600">
                {account.accountType} • •••• {account.last4}
              </p>
            </div>
            <Button variant="outline" size="sm">
              Edit
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
};


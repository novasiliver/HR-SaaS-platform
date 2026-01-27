/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo bonus calculator component for demonstration purposes only.
 */

import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Input } from '../forms/Input';
import { Button } from '../ui/Button';

interface BonusCalculatorProps {
  className?: string;
}

export const BonusCalculator: React.FC<BonusCalculatorProps> = ({ className = '' }) => {
  const [baseSalary, setBaseSalary] = useState(80000);
  const [bonusPercentage, setBonusPercentage] = useState(10);
  const bonusAmount = (baseSalary * bonusPercentage) / 100;

  return (
    <Card title="Bonus Calculator" className={className}>
      <div className="space-y-4">
        <Input
          label="Base Salary"
          type="number"
          value={baseSalary.toString()}
          onChange={(e) => setBaseSalary(Number(e.target.value))}
        />
        <Input
          label="Bonus Percentage (%)"
          type="number"
          value={bonusPercentage.toString()}
          onChange={(e) => setBonusPercentage(Number(e.target.value))}
        />
        <div className="p-4 bg-green-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Bonus Amount</p>
          <p className="text-2xl font-bold text-green-600">${bonusAmount.toLocaleString()}</p>
        </div>
        <Button variant="primary" className="w-full">
          Calculate
        </Button>
      </div>
    </Card>
  );
};


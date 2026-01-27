/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee search component for demonstration purposes only.
 */

import React, { useState } from 'react';
import { Input } from '../forms/Input';
import { Button } from '../ui/Button';

interface EmployeeSearchProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const EmployeeSearch: React.FC<EmployeeSearchProps> = ({
  onSearch,
  placeholder = 'Search employees by name, email, or role...',
  className = '',
}) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <form onSubmit={handleSubmit} className={`flex space-x-2 ${className}`}>
      <div className="flex-1">
        <Input
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <Button type="submit" variant="primary">
        Search
      </Button>
    </form>
  );
};

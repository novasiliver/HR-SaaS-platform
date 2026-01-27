/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo sidebar component for demonstration purposes only.
 */

import React from 'react';

interface SidebarItem {
  label: string;
  icon?: React.ReactNode;
  href?: string;
  active?: boolean;
}

interface SidebarProps {
  items?: SidebarItem[];
  className?: string;
}

const defaultItems: SidebarItem[] = [
  { label: 'Dashboard', href: '#', active: true },
  { label: 'Employees', href: '#' },
  { label: 'Time Tracking', href: '#' },
  { label: 'Payroll', href: '#' },
  { label: 'Benefits', href: '#' },
  { label: 'Reports', href: '#' },
  { label: 'Settings', href: '#' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  items = defaultItems,
  className = '',
}) => {
  return (
    <nav className={`p-4 ${className}`}>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index}>
            <a
              href={item.href || '#'}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                item.active
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.icon && <span className="mr-3">{item.icon}</span>}
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};


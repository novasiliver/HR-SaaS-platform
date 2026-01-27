/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo chart card component for demonstration purposes only.
 */

import React from 'react';

interface LegendItem {
  label: string;
  color: string;
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  legend?: LegendItem[];
  className?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  children,
  legend,
  className = '',
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      <div className="mb-4">{children}</div>
      {legend && legend.length > 0 && (
        <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-gray-200">
          {legend.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

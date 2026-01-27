/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee skills component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Tag } from '../ui/Tag';
import { Progress } from '../ui/Progress';

interface Skill {
  name: string;
  level: number;
  category: string;
}

interface EmployeeSkillsProps {
  skills?: Skill[];
  className?: string;
}

const mockSkills: Skill[] = [
  { name: 'React', level: 90, category: 'Technical' },
  { name: 'TypeScript', level: 85, category: 'Technical' },
  { name: 'Project Management', level: 75, category: 'Soft Skills' },
  { name: 'Leadership', level: 80, category: 'Soft Skills' },
];

export const EmployeeSkills: React.FC<EmployeeSkillsProps> = ({
  skills = mockSkills,
  className = '',
}) => {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <Card title="Skills & Competencies" className={className}>
      <div className="space-y-6">
        {categories.map((category) => {
          const categorySkills = skills.filter((s) => s.category === category);
          return (
            <div key={category}>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">{category}</h4>
              <div className="space-y-4">
                {categorySkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-900">{skill.name}</span>
                      <Tag color="blue" size="sm">
                        {skill.level}%
                      </Tag>
                    </div>
                    <Progress value={skill.level} showValue={false} color="blue" />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};


/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo employee documents component for demonstration purposes only.
 */

import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
  status: 'active' | 'expired' | 'expiring-soon';
}

interface EmployeeDocumentsProps {
  documents?: Document[];
  className?: string;
}

const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Employment Contract.pdf',
    type: 'Contract',
    uploadDate: '2024-01-10',
    size: '2.4 MB',
    status: 'active',
  },
  {
    id: '2',
    name: 'NDA Agreement.pdf',
    type: 'Legal',
    uploadDate: '2023-12-15',
    size: '1.8 MB',
    status: 'expiring-soon',
  },
  {
    id: '3',
    name: 'ID Verification.pdf',
    type: 'Verification',
    uploadDate: '2023-11-20',
    size: '950 KB',
    status: 'active',
  },
];

export const EmployeeDocuments: React.FC<EmployeeDocumentsProps> = ({
  documents = mockDocuments,
  className = '',
}) => {
  return (
    <Card
      title="Documents"
      headerAction={
        <Button variant="primary" size="sm">
          Upload Document
        </Button>
      }
      className={className}
    >
      <div className="space-y-3">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                <p className="text-xs text-gray-500">
                  {doc.type} • {doc.size} • {doc.uploadDate}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 ml-4">
              <Badge
                variant={
                  doc.status === 'active'
                    ? 'success'
                    : doc.status === 'expiring-soon'
                    ? 'warning'
                    : 'error'
                }
                size="sm"
              >
                {doc.status}
              </Badge>
              <Button variant="ghost" size="sm">
                Download
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};


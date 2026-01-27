/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo time clock component for demonstration purposes only.
 */

import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface TimeClockProps {
  className?: string;
}

export const TimeClock: React.FC<TimeClockProps> = ({ className = '' }) => {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card title="Time Clock" className={className}>
      <div className="text-center space-y-6">
        <div>
          <p className="text-sm text-gray-600 mb-2">Current Time</p>
          <p className="text-4xl font-bold text-gray-900">{currentTime}</p>
        </div>
        <div>
          <Badge variant={isClockedIn ? 'success' : 'neutral'} size="lg">
            {isClockedIn ? 'Clocked In' : 'Clocked Out'}
          </Badge>
        </div>
        <Button
          variant={isClockedIn ? 'error' : 'primary'}
          size="lg"
          className="w-full"
          onClick={() => setIsClockedIn(!isClockedIn)}
        >
          {isClockedIn ? 'Clock Out' : 'Clock In'}
        </Button>
      </div>
    </Card>
  );
};


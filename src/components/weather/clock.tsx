'use client';

import React, { useState, useEffect } from 'react';

type ClockProps = {
  simple?: boolean;
};

const Clock: React.FC<ClockProps> = ({ simple = false }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  if (simple) {
    return <>{time.toLocaleTimeString()}</>;
  }

  return (
    <div className="text-center">
      <p className="text-2xl font-bold text-cyan-300">
        {time.toLocaleTimeString()}
      </p>
      <p className="text-base text-yellow-300">
        {time.toLocaleDateString(undefined, {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>
    </div>
  );
};

export default Clock;

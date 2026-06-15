'use client';

import { useEffect, useState } from 'react';

interface AgeDisplayProps {
  birthDate: Date;
}

export default function AgeDisplay({ birthDate }: AgeDisplayProps) {
  const [age, setAge] = useState({ years: 0, months: 0, days: 0 });
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const calculateAge = () => {
      const now = new Date();
      let y = now.getFullYear() - birthDate.getFullYear();
      let m = now.getMonth() - birthDate.getMonth();
      let d = now.getDate() - birthDate.getDate();

      if (d < 0) {
        m--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        d += prevMonth.getDate();
      }
      if (m < 0) {
        y--;
        m += 12;
      }

      setAge({ years: y, months: m, days: d });
      
      const diffMs = now.getTime() - birthDate.getTime();
      setSeconds(Math.floor(diffMs / 1000));
    };

    calculateAge();
    const interval = setInterval(calculateAge, 1000);
    return () => clearInterval(interval);
  }, [birthDate]);

  return (
    <div className="glass-panel animate-slide-up">
      <h2 className="text-2xl mb-6 text-gradient text-center">Your Precise Age</h2>
      
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="flex flex-col items-center p-4 rounded-xl" style={{background: 'rgba(255,255,255,0.05)'}}>
          <span className="text-4xl font-extrabold">{age.years}</span>
          <span className="text-muted mt-2">Years</span>
        </div>
        <div className="flex flex-col items-center p-4 rounded-xl" style={{background: 'rgba(255,255,255,0.05)'}}>
          <span className="text-4xl font-extrabold">{age.months}</span>
          <span className="text-muted mt-2">Months</span>
        </div>
        <div className="flex flex-col items-center p-4 rounded-xl" style={{background: 'rgba(255,255,255,0.05)'}}>
          <span className="text-4xl font-extrabold">{age.days}</span>
          <span className="text-muted mt-2">Days</span>
        </div>
      </div>

      <div className="text-center">
        <p className="text-muted mb-2">Total Time Alive</p>
        <p className="text-5xl font-extrabold text-gradient" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {seconds.toLocaleString()}
        </p>
        <p className="text-muted mt-2">Seconds</p>
      </div>
    </div>
  );
}

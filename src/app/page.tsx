'use client';

import { useState } from 'react';
import AgeDisplay from './components/AgeDisplay';
import PlanetaryAge from './components/PlanetaryAge';
import Milestones from './components/Milestones';

export default function Home() {
  const [birthDateStr, setBirthDateStr] = useState<string>('');
  const [birthDate, setBirthDate] = useState<Date | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (birthDateStr) {
      setBirthDate(new Date(birthDateStr));
    }
  };

  return (
    <main className="container animate-fade-in py-12">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-5xl font-extrabold mb-4 text-gradient">Age Calculator</h1>
        <p className="text-muted text-lg">Discover time like never before. Enter your date of birth to reveal your temporal journey across the cosmos.</p>
      </div>

      <div className="max-w-md mx-auto mb-12">
        <form onSubmit={handleSubmit} className="glass-panel flex flex-col gap-4">
          <div>
            <label htmlFor="dob" className="block text-sm text-muted mb-2 font-semibold">Date of Birth</label>
            <input 
              type="date" 
              id="dob" 
              className="input-field"
              value={birthDateStr}
              onChange={(e) => setBirthDateStr(e.target.value)}
              required
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
          <button type="submit" className="btn btn-primary w-full mt-2">
            Calculate My Age
          </button>
        </form>
      </div>

      {birthDate && (
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="md:col-span-2">
            <AgeDisplay birthDate={birthDate} />
          </div>
          <PlanetaryAge birthDate={birthDate} />
          <Milestones birthDate={birthDate} />
        </div>
      )}
    </main>
  );
}

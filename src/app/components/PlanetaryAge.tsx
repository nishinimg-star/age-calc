'use client';

interface PlanetaryAgeProps {
  birthDate: Date;
}

export default function PlanetaryAge({ birthDate }: PlanetaryAgeProps) {
  const earthYears = (new Date().getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  
  const planets = [
    { name: 'Mercury', ratio: 0.2408467, color: '#a8a29e' },
    { name: 'Venus', ratio: 0.61519726, color: '#fcd34d' },
    { name: 'Mars', ratio: 1.8808158, color: '#f87171' },
    { name: 'Jupiter', ratio: 11.862615, color: '#fdba74' },
  ];

  return (
    <div className="glass-panel animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <h2 className="text-2xl mb-6 text-gradient text-center">Planetary Age</h2>
      <div className="grid grid-cols-2 gap-4">
        {planets.map(p => {
          const age = (earthYears / p.ratio).toFixed(2);
          return (
            <div key={p.name} className="flex flex-col items-center p-4 rounded-xl border border-white/5" style={{background: 'rgba(255,255,255,0.03)'}}>
              <span className="text-sm text-muted mb-1">{p.name}</span>
              <span className="text-2xl font-bold" style={{ color: p.color }}>{age}</span>
              <span className="text-xs text-muted mt-1">Years</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

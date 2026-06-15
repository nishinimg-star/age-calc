'use client';

interface MilestonesProps {
  birthDate: Date;
}

export default function Milestones({ birthDate }: MilestonesProps) {
  const now = new Date();
  const msAlive = now.getTime() - birthDate.getTime();
  const daysAlive = msAlive / (1000 * 60 * 60 * 24);
  
  const nextThousandDay = Math.ceil(daysAlive / 1000) * 1000;
  
  const nextMilestoneDate = new Date(birthDate.getTime() + nextThousandDay * 24 * 60 * 60 * 1000);
  
  // Life progress based on 80 years
  const lifeExpectancyYears = 80;
  const yearsAlive = daysAlive / 365.25;
  const progressPercent = Math.min(100, Math.max(0, (yearsAlive / lifeExpectancyYears) * 100));

  return (
    <div className="glass-panel animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <h2 className="text-2xl mb-6 text-gradient text-center">Life Progress & Milestones</h2>
      
      <div className="mb-8">
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-muted">Life Progress (avg. 80 years)</span>
          <span className="font-bold">{progressPercent.toFixed(1)}%</span>
        </div>
        <div className="progress-bg">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      <div className="p-4 rounded-xl border border-white/5" style={{background: 'rgba(255,255,255,0.05)'}}>
        <p className="text-sm text-muted mb-1">Upcoming Milestone</p>
        <p className="text-xl font-bold text-accent-secondary mb-2">{nextThousandDay.toLocaleString()} Days Old</p>
        <p className="text-sm">
          Happening on: <span className="font-bold text-primary">{nextMilestoneDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </p>
      </div>
    </div>
  );
}

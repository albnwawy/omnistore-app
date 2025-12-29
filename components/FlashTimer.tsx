
import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface FlashTimerProps {
  lang: Language;
}

const FlashTimer: React.FC<FlashTimerProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 42,
    seconds: 18
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) hours--;
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">{t.endsIn}:</span>
      <div className="flex gap-1">
        {[
          { val: timeLeft.hours, label: t.hours },
          { val: timeLeft.minutes, label: t.minutes },
          { val: timeLeft.seconds, label: t.seconds }
        ].map((unit, i) => (
          <div key={i} className="flex items-baseline gap-0.5">
            <span className="bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2 py-1 rounded text-sm font-black text-indigo-600 dark:text-indigo-400 min-w-[32px] text-center">
              {unit.val.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] text-slate-400 font-bold">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlashTimer;

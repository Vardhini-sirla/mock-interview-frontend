'use client';

import { useEffect, useState } from 'react';
import { useAgent } from '@livekit/components-react';
import { cn } from '@/lib/shadcn/utils';

function useElapsedTime() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

const STATE_CONFIG: Record<string, { label: string; color: string; pulse: boolean }> = {
  listening: { label: 'Listening', color: 'bg-green-500', pulse: false },
  thinking: { label: 'Thinking…', color: 'bg-amber-500', pulse: false },
  speaking: { label: 'Speaking', color: 'bg-blue-500', pulse: true },
};

const DEFAULT_STATE = { label: 'Connecting…', color: 'bg-gray-400', pulse: false };

export function SessionStatus() {
  const { state } = useAgent();
  const elapsed = useElapsedTime();
  const config = STATE_CONFIG[state ?? ''] ?? DEFAULT_STATE;

  return (
    <div className="flex w-full justify-center">
      <div className="bg-background/70 inline-flex items-center gap-2 rounded-full px-3 py-1.5 backdrop-blur-sm">
        <span
          className={cn(
            'inline-block size-2 rounded-full',
            config.color,
            config.pulse && 'animate-pulse'
          )}
        />
        <span className="text-foreground text-xs font-medium">{config.label}</span>
        <span className="text-muted-foreground font-mono text-xs">{elapsed}</span>
      </div>
    </div>
  );
}

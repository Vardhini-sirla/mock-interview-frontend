'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RobotHeadset } from '@/components/brand/robot';
import { Button } from '@/components/ui/button';

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  const [micState, setMicState] = useState<'idle' | 'testing' | 'heard' | 'denied'>('idle');
  const [level, setLevel] = useState(0);
  const cleanupRef = useRef<(() => void) | null>(null);

  const stopMicTest = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
  }, []);

  const startMicTest = useCallback(async () => {
    stopMicTest();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      let raf = 0;
      let heardOnce = false;

      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length / 255;
        setLevel(avg);
        if (avg > 0.04 && !heardOnce) {
          heardOnce = true;
          setMicState('heard');
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      setMicState('testing');

      const cleanup = () => {
        cancelAnimationFrame(raf);
        stream.getTracks().forEach((t) => t.stop());
        audioCtx.close();
        setLevel(0);
      };
      cleanupRef.current = cleanup;
    } catch {
      setMicState('denied');
    }
  }, [stopMicTest]);

  useEffect(() => {
    return () => stopMicTest();
  }, [stopMicTest]);

  const handleStart = useCallback(() => {
    stopMicTest();
    onStartCall();
  }, [stopMicTest, onStartCall]);

  return (
    <div ref={ref} className="flex min-h-svh items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="flex justify-center">
          <RobotHeadset size={120} />
        </div>

        <div>
          <h1
            className="text-foreground text-2xl font-bold tracking-tight md:text-3xl"
            style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
          >
            AI Mock Interview
          </h1>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed md:text-base">
            A 10-minute practice interview with a real-time AI interviewer.
          </p>
        </div>

        <div className="text-left">
          <h2 className="text-foreground mb-2 text-sm font-semibold">How it works</h2>
          <ol className="text-muted-foreground space-y-1 text-sm leading-relaxed">
            <li>
              <span className="text-foreground font-medium">1.</span> Introduce yourself
            </li>
            <li>
              <span className="text-foreground font-medium">2.</span> Walk through a past project or
              experience
            </li>
            <li>
              <span className="text-foreground font-medium">3.</span> Speak naturally — pausing and
              interrupting are fine
            </li>
          </ol>
        </div>

        <p className="text-muted-foreground text-xs md:text-sm">
          Quiet spot &middot; headphones recommended &middot; allow microphone access
        </p>

        <div className="space-y-3">
          {micState === 'idle' && (
            <Button
              variant="outline"
              className="w-full border-[#D8CFB8] bg-white/60 hover:bg-white/80"
              onClick={startMicTest}
            >
              Test microphone
            </Button>
          )}

          {(micState === 'testing' || micState === 'heard') && (
            <div className="space-y-2">
              <div className="h-3 w-full overflow-hidden rounded-full bg-[#EAE2CC]">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-75"
                  style={{ width: `${Math.min(level * 100 * 3, 100)}%` }}
                />
              </div>
              {micState === 'heard' && (
                <p className="text-sm font-medium text-green-700">We can hear you &#10003;</p>
              )}
            </div>
          )}

          {micState === 'denied' && (
            <p className="text-sm text-red-700">
              Microphone access was denied. Please allow it in your browser settings and try again.
            </p>
          )}

          <Button size="lg" onClick={handleStart} className="w-full rounded-full font-semibold">
            {startButtonText}
          </Button>
        </div>

        <p className="text-muted-foreground pt-2 text-xs">
          Clark University &middot; MSCS Capstone
        </p>
      </div>
    </div>
  );
};

'use client';

import { CheckCircle, TrendUp } from '@phosphor-icons/react/dist/ssr';
import { useFeedback } from '@/components/app/feedback-context';
import { RobotHeadset } from '@/components/brand/robot';
import { downloadTranscript } from '@/lib/transcript';

export function FeedbackView() {
  const { result, transcript, reset } = useFeedback();

  if (!result) return null;

  return (
    <div className="flex min-h-svh items-center justify-center bg-[#F4EEDF] px-4 py-8">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="text-center">
          <RobotHeadset className="mx-auto mb-4" size={80} />
          <h1
            className="text-3xl font-bold tracking-tight text-[#1F3D2B]"
            style={{ fontFamily: 'var(--font-space-grotesk, Space Grotesk, sans-serif)' }}
          >
            Your interview feedback
          </h1>
        </div>

        {/* Score badge */}
        <div className="flex justify-center">
          <div className="flex size-28 flex-col items-center justify-center rounded-full bg-[#1F3D2B] text-[#F4EEDF]">
            <span className="text-4xl leading-none font-bold">{result.score}</span>
            <span className="text-sm opacity-80">/10</span>
          </div>
        </div>

        {/* Summary */}
        <p className="text-center text-lg leading-relaxed text-[#141414]">{result.summary}</p>

        {/* Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Strengths */}
          <div className="rounded-2xl border border-[#D8CFB8] bg-white/60 p-5">
            <h2
              className="mb-3 text-lg font-semibold text-[#1F3D2B]"
              style={{ fontFamily: 'var(--font-space-grotesk, Space Grotesk, sans-serif)' }}
            >
              Strengths
            </h2>
            <ul className="space-y-2">
              {result.strengths.slice(0, 3).map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#141414]">
                  <CheckCircle weight="fill" className="mt-0.5 size-5 shrink-0 text-[#9FD3A8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* To improve */}
          <div className="rounded-2xl border border-[#D8CFB8] bg-white/60 p-5">
            <h2
              className="mb-3 text-lg font-semibold text-[#1F3D2B]"
              style={{ fontFamily: 'var(--font-space-grotesk, Space Grotesk, sans-serif)' }}
            >
              To improve
            </h2>
            <ul className="space-y-2">
              {result.improvements.slice(0, 3).map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#141414]">
                  <TrendUp weight="bold" className="mt-0.5 size-5 shrink-0 text-[#E9B44C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => downloadTranscript(transcript, result)}
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#1F3D2B] px-6 text-sm font-medium text-[#F4EEDF] transition-colors hover:bg-[#1F3D2B]/90"
          >
            Download transcript
          </button>
          <button
            onClick={reset}
            className="inline-flex h-11 items-center justify-center rounded-full border-2 border-[#1F3D2B] bg-transparent px-6 text-sm font-medium text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B]/5"
          >
            Start new interview
          </button>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-[#141414]/60">
          AI-generated feedback for practice only.
        </p>
      </div>
    </div>
  );
}

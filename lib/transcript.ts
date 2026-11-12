import type { FeedbackResult, TranscriptEntry } from '@/components/app/feedback-context';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatTimestamp(offsetMs: number): string {
  const totalSeconds = Math.max(0, Math.floor(offsetMs / 1000));
  const mm = pad2(Math.floor(totalSeconds / 60));
  const ss = pad2(totalSeconds % 60);
  return `${mm}:${ss}`;
}

export function buildTranscriptText(
  entries: TranscriptEntry[],
  feedback?: FeedbackResult | null
): string {
  const now = new Date();
  const dateStr = now.toLocaleString();

  let text = `AI Mock Interview — transcript\nDate: ${dateStr}\n\n`;

  const firstTs = entries.length > 0 ? entries[0].timestamp : 0;

  for (const entry of entries) {
    const offset = entry.timestamp - firstTs;
    text += `[${formatTimestamp(offset)}] ${entry.who}: ${entry.text}\n`;
  }

  if (feedback) {
    text += `\n---\nFeedback\nScore: ${feedback.score}/10\n${feedback.summary}\n`;
    text += `Strengths: ${feedback.strengths.join('; ')}\n`;
    text += `To improve: ${feedback.improvements.join('; ')}\n`;
  }

  return text;
}

export function downloadTranscript(
  entries: TranscriptEntry[],
  feedback?: FeedbackResult | null
): void {
  const content = buildTranscriptText(entries, feedback);
  const now = new Date();
  const y = now.getFullYear();
  const mo = pad2(now.getMonth() + 1);
  const d = pad2(now.getDate());
  const h = pad2(now.getHours());
  const mi = pad2(now.getMinutes());
  const filename = `interview-transcript-${y}-${mo}-${d}-${h}${mi}.txt`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

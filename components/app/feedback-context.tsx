'use client';

import { type ReactNode, createContext, useCallback, useContext, useState } from 'react';

export interface TranscriptEntry {
  who: 'Interviewer' | 'You';
  text: string;
  timestamp: number;
}

export interface FeedbackResult {
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
}

export type FeedbackStatus = 'idle' | 'loading' | 'ready' | 'error';

interface FeedbackState {
  status: FeedbackStatus;
  result: FeedbackResult | null;
  transcript: TranscriptEntry[];
  errorMessage: string | null;
}

interface FeedbackContextValue extends FeedbackState {
  setStatus: (status: FeedbackStatus) => void;
  setResult: (result: FeedbackResult) => void;
  setTranscript: (transcript: TranscriptEntry[]) => void;
  setErrorMessage: (message: string | null) => void;
  reset: () => void;
}

const INITIAL_STATE: FeedbackState = {
  status: 'idle',
  result: null,
  transcript: [],
  errorMessage: null,
};

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FeedbackState>(INITIAL_STATE);

  const setStatus = useCallback(
    (status: FeedbackStatus) => setState((s) => ({ ...s, status })),
    []
  );
  const setResult = useCallback(
    (result: FeedbackResult) => setState((s) => ({ ...s, result })),
    []
  );
  const setTranscript = useCallback(
    (transcript: TranscriptEntry[]) => setState((s) => ({ ...s, transcript })),
    []
  );
  const setErrorMessage = useCallback(
    (errorMessage: string | null) => setState((s) => ({ ...s, errorMessage })),
    []
  );
  const reset = useCallback(() => setState(INITIAL_STATE), []);

  return (
    <FeedbackContext.Provider
      value={{ ...state, setStatus, setResult, setTranscript, setErrorMessage, reset }}
    >
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext);
  if (!ctx) throw new Error('useFeedback must be used within FeedbackProvider');
  return ctx;
}

'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, type MotionProps, motion } from 'motion/react';
import { useAgent, useSessionContext, useSessionMessages } from '@livekit/components-react';
import { AgentChatTranscript } from '@/components/agents-ui/agent-chat-transcript';
import {
  AgentControlBar,
  type AgentControlBarControls,
} from '@/components/agents-ui/agent-control-bar';
import {
  type FeedbackResult,
  type TranscriptEntry,
  useFeedback,
} from '@/components/app/feedback-context';
import { LiveCaptions } from '@/components/app/live-captions';
import { SessionStatus } from '@/components/app/session-status';
import { RobotHeadset } from '@/components/brand/robot';
import { cn } from '@/lib/shadcn/utils';
import { TileLayout } from './tile-view';

const BOTTOM_VIEW_MOTION_PROPS: MotionProps = {
  variants: {
    visible: {
      opacity: 1,
      translateY: '0%',
    },
    hidden: {
      opacity: 0,
      translateY: '100%',
    },
  },
  initial: 'hidden',
  animate: 'visible',
  exit: 'hidden',
  transition: {
    duration: 0.3,
    delay: 0.5,
    ease: 'easeOut',
  },
};

const CHAT_MOTION_PROPS: MotionProps = {
  variants: {
    hidden: {
      opacity: 0,
      transition: {
        ease: 'easeOut',
        duration: 0.3,
      },
    },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        ease: 'easeOut',
        duration: 0.3,
      },
    },
  },
  initial: 'hidden',
  animate: 'visible',
  exit: 'hidden',
};

const SHIMMER_MOTION_PROPS: MotionProps = {
  variants: {
    visible: {
      opacity: 1,
      transition: {
        ease: 'easeIn',
        duration: 0.5,
        delay: 0.8,
      },
    },
    hidden: {
      opacity: 0,
      transition: {
        ease: 'easeIn',
        duration: 0.5,
        delay: 0,
      },
    },
  },
  initial: 'hidden',
  animate: 'visible',
  exit: 'hidden',
};

interface FadeProps {
  top?: boolean;
  bottom?: boolean;
  className?: string;
}

export function Fade({ top = false, bottom = false, className }: FadeProps) {
  return (
    <div
      className={cn(
        'from-background pointer-events-none h-4 bg-linear-to-b to-transparent',
        top && 'bg-linear-to-b',
        bottom && 'bg-linear-to-t',
        className
      )}
    />
  );
}

export interface AgentSessionView_01Props {
  /**
   * Theme mode forwarded to the aura visualizer (`audioVisualizerType="aura"`) so
   * the shader's blend mode adapts to the theme mode.
   * Ignored by other visualizer types.
   */
  themeMode?: 'dark' | 'light';
  /**
   * Message shown above the controls before the first chat message is sent.
   *
   * @default 'Agent is listening, ask it a question'
   */
  preConnectMessage?: string;
  /**
   * Enables or disables the chat toggle and transcript input controls.
   *
   * @default true
   */
  supportsChatInput?: boolean;
  /**
   * Enables or disables camera controls in the bottom control bar.
   *
   * @default true
   */
  supportsVideoInput?: boolean;
  /**
   * Enables or disables screen sharing controls in the bottom control bar.
   *
   * @default true
   */
  supportsScreenShare?: boolean;
  /**
   * Shows a pre-connect buffer state with a shimmer message before messages appear.
   *
   * @default true
   */
  isPreConnectBufferEnabled?: boolean;

  /** Selects the visualizer style rendered in the main tile area. */
  audioVisualizerType?: 'bar' | 'wave' | 'grid' | 'radial' | 'aura';
  /** Primary hex color used by supported audio visualizer variants. */
  audioVisualizerColor?: `#${string}`;
  /** Hue shift intensity used by certain visualizers. */
  audioVisualizerColorShift?: number;
  /** Number of bars to render when `audioVisualizerType` is `bar`. */
  audioVisualizerBarCount?: number;
  /** Number of rows in the visualizer when `audioVisualizerType` is `grid`. */
  audioVisualizerGridRowCount?: number;
  /** Number of columns in the visualizer when `audioVisualizerType` is `grid`. */
  audioVisualizerGridColumnCount?: number;
  /** Number of radial bars when `audioVisualizerType` is `radial`. */
  audioVisualizerRadialBarCount?: number;
  /** Base radius of the radial visualizer when `audioVisualizerType` is `radial`. */
  audioVisualizerRadialRadius?: number;
  /** Stroke width of the wave path when `audioVisualizerType` is `wave`. */
  audioVisualizerWaveLineWidth?: number;
  /** Optional class name merged onto the outer `<section>` container. */
  className?: string;
}

export function AgentSessionView_01({
  preConnectMessage = 'Agent is listening, ask it a question',
  supportsChatInput = true,
  supportsVideoInput = true,
  supportsScreenShare = true,
  isPreConnectBufferEnabled = true,
  audioVisualizerType,
  audioVisualizerColor,
  audioVisualizerColorShift,
  audioVisualizerBarCount,
  audioVisualizerGridRowCount,
  audioVisualizerGridColumnCount,
  audioVisualizerRadialBarCount,
  audioVisualizerRadialRadius,
  audioVisualizerWaveLineWidth,
  themeMode,
  ref,
  className,
  ...props
}: React.ComponentProps<'section'> & AgentSessionView_01Props) {
  const session = useSessionContext();
  const { messages } = useSessionMessages(session);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const agent = useAgent();
  const agentState = agent.state;
  const feedback = useFeedback();

  const handleFinishAndGetFeedback = useCallback(async () => {
    if (!session.room) return;

    // Mute local microphone
    await session.room.localParticipant.setMicrophoneEnabled(false);

    // Set loading
    feedback.setStatus('loading');

    // Snapshot transcript
    const transcript: TranscriptEntry[] = messages.map((m) => ({
      who: m.from?.isLocal ? 'You' : 'Interviewer',
      text: m.message,
      timestamp: m.timestamp,
    }));
    feedback.setTranscript(transcript);

    // Find the agent worker identity (not the Tavus avatar)
    const workerIdentity = agent.internal.workerParticipant?.identity;
    if (!workerIdentity) {
      feedback.setErrorMessage('Agent worker not found. Please try again.');
      feedback.setStatus('error');
      return;
    }

    try {
      const response = await session.room.localParticipant.performRpc({
        destinationIdentity: workerIdentity,
        method: 'generate_summary',
        payload: '{}',
        responseTimeout: 45000,
      });

      const parsed = JSON.parse(response) as FeedbackResult & { error?: string };

      if (parsed.error) {
        feedback.setErrorMessage(parsed.error);
        feedback.setStatus('error');
        return;
      }

      feedback.setResult(parsed);
      feedback.setStatus('ready');
      session.end();
    } catch (err) {
      feedback.setErrorMessage(err instanceof Error ? err.message : 'Failed to generate feedback.');
      feedback.setStatus('error');
    }
  }, [session, messages, agent.internal.workerParticipant, feedback]);

  const handleBackToInterview = useCallback(async () => {
    if (session.room) {
      await session.room.localParticipant.setMicrophoneEnabled(true);
    }
    feedback.setStatus('idle');
    feedback.setErrorMessage(null);
  }, [session, feedback]);

  const handleEndWithoutFeedback = useCallback(() => {
    feedback.setStatus('idle');
    feedback.setErrorMessage(null);
    session.end();
  }, [session, feedback]);

  const controls: AgentControlBarControls = {
    leave: true,
    microphone: true,
    chat: supportsChatInput,
    camera: supportsVideoInput,
    screenShare: supportsScreenShare,
  };

  useEffect(() => {
    const lastMessage = messages.at(-1);
    const lastMessageIsLocal = lastMessage?.from?.isLocal === true;

    if (scrollAreaRef.current && lastMessageIsLocal) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <section
      ref={ref}
      className={cn('bg-background relative z-10 h-full w-full overflow-hidden', className)}
      {...props}
    >
      {!isChatOpen && (
        <div className="pointer-events-none absolute inset-x-0 top-4 z-50">
          <SessionStatus />
        </div>
      )}
      <Fade top className="absolute inset-x-4 top-0 z-10 h-40" />
      {/* transcript */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            {...CHAT_MOTION_PROPS}
            className="absolute inset-x-0 top-0 bottom-[135px] overflow-hidden md:bottom-[170px]"
          >
            <AgentChatTranscript
              agentState={agentState}
              messages={messages}
              className="mx-auto max-w-2xl **:data-[slot=message-scroller-content]:p-4 **:data-[slot=message-scroller-content]:pt-40! md:**:data-[slot=message-scroller-content]:p-6"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tile layout */}
      <TileLayout
        isChatOpen={isChatOpen}
        themeMode={themeMode}
        audioVisualizerType={audioVisualizerType}
        audioVisualizerColor={audioVisualizerColor}
        audioVisualizerColorShift={audioVisualizerColorShift}
        audioVisualizerBarCount={audioVisualizerBarCount}
        audioVisualizerRadialBarCount={audioVisualizerRadialBarCount}
        audioVisualizerRadialRadius={audioVisualizerRadialRadius}
        audioVisualizerGridRowCount={audioVisualizerGridRowCount}
        audioVisualizerGridColumnCount={audioVisualizerGridColumnCount}
        audioVisualizerWaveLineWidth={audioVisualizerWaveLineWidth}
      />
      {!isChatOpen && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[150px] z-50 md:bottom-[190px]">
          <LiveCaptions />
        </div>
      )}
      {/* Bottom */}
      <motion.div
        {...BOTTOM_VIEW_MOTION_PROPS}
        className="absolute inset-x-3 bottom-0 z-50 md:inset-x-12"
      >
        {/* Pre-connect message */}
        {isPreConnectBufferEnabled && (
          <AnimatePresence>
            {messages.length === 0 && (
              <motion.p
                key="pre-connect-message"
                aria-hidden={messages.length > 0}
                {...SHIMMER_MOTION_PROPS}
                className="shimmer shimmer-duration-2000 pointer-events-none mx-auto block w-full max-w-2xl pb-4 text-center text-sm font-semibold"
              >
                {preConnectMessage}
              </motion.p>
            )}
          </AnimatePresence>
        )}
        <div className="bg-background relative mx-auto max-w-2xl pb-3 md:pb-12">
          {/* Finish & get feedback button */}
          <div className="mb-2 flex justify-center">
            <button
              onClick={handleFinishAndGetFeedback}
              disabled={feedback.status === 'loading'}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#1F3D2B] px-5 text-sm font-medium text-[#F4EEDF] transition-colors hover:bg-[#1F3D2B]/90 disabled:opacity-50"
            >
              Finish &amp; get feedback
            </button>
          </div>
          <AgentControlBar
            variant="livekit"
            controls={controls}
            isChatOpen={isChatOpen}
            isConnected={session.isConnected}
            onDisconnect={session.end}
            onIsChatOpenChange={setIsChatOpen}
          />
        </div>
      </motion.div>

      {/* Feedback loading overlay */}
      <AnimatePresence>
        {feedback.status === 'loading' && (
          <motion.div
            key="feedback-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-[#F4EEDF]"
          >
            <RobotHeadset className="mb-6 animate-pulse" size={100} />
            <p
              className="text-xl font-semibold text-[#1F3D2B]"
              style={{ fontFamily: 'var(--font-space-grotesk, Space Grotesk, sans-serif)' }}
            >
              Preparing your feedback…
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feedback error overlay */}
      <AnimatePresence>
        {feedback.status === 'error' && (
          <motion.div
            key="feedback-error-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-[#F4EEDF] px-4"
          >
            <RobotHeadset className="mb-2" size={80} />
            <p className="max-w-md text-center text-lg font-semibold text-[#1F3D2B]">
              {feedback.errorMessage ?? 'Something went wrong.'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleBackToInterview}
                className="inline-flex h-10 items-center rounded-full bg-[#1F3D2B] px-5 text-sm font-medium text-[#F4EEDF] transition-colors hover:bg-[#1F3D2B]/90"
              >
                Back to interview
              </button>
              <button
                onClick={handleEndWithoutFeedback}
                className="inline-flex h-10 items-center rounded-full border-2 border-[#1F3D2B] bg-transparent px-5 text-sm font-medium text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B]/5"
              >
                End without feedback
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

'use client';

import { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useSessionContext, useSessionMessages } from '@livekit/components-react';

export function LiveCaptions() {
  const session = useSessionContext();
  const { messages } = useSessionMessages(session);

  const latestAgent = useMemo(
    () => [...messages].reverse().find((m) => m.from?.isLocal !== true),
    [messages]
  );
  const latestUser = useMemo(
    () => [...messages].reverse().find((m) => m.from?.isLocal === true),
    [messages]
  );

  if (!latestAgent && !latestUser) return null;

  return (
    <div className="flex w-full justify-center px-4">
      <div className="bg-background/70 w-full max-w-2xl rounded-lg p-3 backdrop-blur-sm">
        <AnimatePresence mode="popLayout">
          {latestAgent && (
            <motion.p
              key={latestAgent.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-foreground line-clamp-3 text-base md:text-lg"
            >
              {latestAgent.message}
            </motion.p>
          )}
        </AnimatePresence>
        <AnimatePresence mode="popLayout">
          {latestUser && (
            <motion.p
              key={latestUser.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-muted-foreground mt-1 line-clamp-3 text-sm"
            >
              You: {latestUser.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

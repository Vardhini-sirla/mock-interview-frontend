import Link from 'next/link';
import { LogoMark } from '@/components/brand/logo-mark';
import { RobotHeadset } from '@/components/brand/robot';

function SoundBars() {
  return (
    <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="inline-block">
      <rect x="2" y="8" width="4" height="8" rx="2" fill="#3A6B4C">
        <animate attributeName="height" values="8;16;8" dur="1s" repeatCount="indefinite" />
        <animate attributeName="y" values="8;4;8" dur="1s" repeatCount="indefinite" />
      </rect>
      <rect x="10" y="4" width="4" height="16" rx="2" fill="#3A6B4C">
        <animate attributeName="height" values="16;8;16" dur="1.2s" repeatCount="indefinite" />
        <animate attributeName="y" values="4;8;4" dur="1.2s" repeatCount="indefinite" />
      </rect>
      <rect x="18" y="6" width="4" height="12" rx="2" fill="#3A6B4C">
        <animate attributeName="height" values="12;18;12" dur="0.8s" repeatCount="indefinite" />
        <animate attributeName="y" values="6;3;6" dur="0.8s" repeatCount="indefinite" />
      </rect>
      <rect x="26" y="4" width="4" height="16" rx="2" fill="#3A6B4C">
        <animate attributeName="height" values="16;6;16" dur="1.1s" repeatCount="indefinite" />
        <animate attributeName="y" values="4;9;4" dur="1.1s" repeatCount="indefinite" />
      </rect>
      <rect x="34" y="7" width="4" height="10" rx="2" fill="#3A6B4C">
        <animate attributeName="height" values="10;16;10" dur="0.9s" repeatCount="indefinite" />
        <animate attributeName="y" values="7;4;7" dur="0.9s" repeatCount="indefinite" />
      </rect>
      <rect x="42" y="9" width="4" height="6" rx="2" fill="#3A6B4C">
        <animate attributeName="height" values="6;14;6" dur="1.3s" repeatCount="indefinite" />
        <animate attributeName="y" values="9;5;9" dur="1.3s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-svh bg-[#1F3D2B]" style={{ padding: '14px' }}>
      <div className="min-h-[calc(100svh-28px)] rounded-3xl bg-[#F4EEDF]">
        {/* Header */}
        <header className="flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
          <div className="flex items-center gap-3">
            <LogoMark size={32} />
            <span
              className="hidden text-lg font-bold text-[#1F3D2B] sm:inline"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              MockBot
            </span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="#how"
              className="text-sm font-medium text-[#1F3D2B]/70 transition-colors hover:text-[#1F3D2B]"
            >
              How it works
            </a>
            <a
              href="#roles"
              className="text-sm font-medium text-[#1F3D2B]/70 transition-colors hover:text-[#1F3D2B]"
            >
              Who it&apos;s for
            </a>
          </nav>
          <Link
            href="/login"
            className="rounded-lg bg-[#1F3D2B] px-4 py-2 text-sm font-semibold text-[#F4EEDF] transition-colors hover:bg-[#2A5038]"
          >
            Sign in
          </Link>
        </header>

        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-16 md:px-10 md:pt-16">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <span className="mb-4 inline-block rounded-full bg-[#1F3D2B]/10 px-3 py-1 text-xs font-semibold text-[#1F3D2B]">
                AI-Powered Interview Practice
              </span>
              <h1
                className="mt-2 text-4xl leading-tight font-bold text-[#141414] md:text-5xl lg:text-6xl"
                style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
              >
                Practice your next interview with AI
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#141414]/70 md:text-lg">
                Get real-time feedback from an AI interviewer that listens, responds, and helps you
                improve — all in a natural voice conversation.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link
                  href="/login"
                  className="rounded-lg bg-[#1F3D2B] px-6 py-3 text-center text-sm font-semibold text-[#F4EEDF] transition-colors hover:bg-[#2A5038]"
                >
                  Sign in to start
                </Link>
                <a
                  href="#how"
                  className="rounded-lg border border-[#1F3D2B]/20 px-6 py-3 text-center text-sm font-semibold text-[#1F3D2B] transition-colors hover:bg-[#1F3D2B]/5"
                >
                  Learn more
                </a>
              </div>
            </div>

            {/* Robot card */}
            <div className="w-full max-w-sm flex-shrink-0">
              <div className="relative overflow-hidden rounded-2xl bg-[#1F3D2B] p-6 pb-4">
                <div className="mb-3 flex items-center gap-2">
                  <span className="inline-block size-2 animate-pulse rounded-full bg-green-400" />
                  <span className="text-xs font-medium text-[#F4EEDF]/80">Listening</span>
                </div>
                <div className="flex justify-center">
                  <RobotHeadset size={160} />
                </div>
                <div className="mt-3 flex justify-center">
                  <SoundBars />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:px-10">
          <h2
            className="mb-10 text-center text-3xl font-bold text-[#141414] md:text-4xl"
            style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
          >
            How it works
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Introduce yourself',
                desc: 'Start with a brief introduction — the AI adapts to your background and goals.',
              },
              {
                step: '2',
                title: 'Walk through your experience',
                desc: 'Talk about a past project or role. The AI asks follow-up questions like a real interviewer.',
              },
              {
                step: '3',
                title: 'Get instant feedback',
                desc: 'Receive real-time responses and conversational feedback to improve your delivery.',
              },
            ].map((card) => (
              <div
                key={card.step}
                className="rounded-xl border border-[#D8CFB8] bg-white/60 p-6 backdrop-blur-sm"
              >
                <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#1F3D2B] text-sm font-bold text-[#F4EEDF]">
                  {card.step}
                </div>
                <h3 className="mb-1 text-lg font-semibold text-[#141414]">{card.title}</h3>
                <p className="text-sm leading-relaxed text-[#141414]/60">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Who it's for */}
        <section id="roles" className="mx-auto max-w-6xl px-5 py-16 md:px-10">
          <h2
            className="mb-10 text-center text-3xl font-bold text-[#141414] md:text-4xl"
            style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
          >
            Who it&apos;s for
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Candidates — featured green card */}
            <div className="rounded-xl bg-[#1F3D2B] p-6 text-[#F4EEDF]">
              <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#F4EEDF]/20 text-lg">
                🎯
              </div>
              <h3 className="mb-1 text-lg font-semibold">Candidates</h3>
              <p className="text-sm leading-relaxed text-[#F4EEDF]/70">
                Practice behavioral and technical interviews on your schedule. Build confidence
                before the real thing.
              </p>
            </div>
            {/* HR & recruiters */}
            <div className="rounded-xl border border-[#D8CFB8] bg-white/60 p-6 backdrop-blur-sm">
              <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#1F3D2B]/10 text-lg">
                👥
              </div>
              <h3 className="mb-1 text-lg font-semibold text-[#141414]">HR &amp; Recruiters</h3>
              <p className="text-sm leading-relaxed text-[#141414]/60">
                Send candidates a practice link before the real interview. Better-prepared
                candidates mean better hires.
              </p>
            </div>
            {/* Admins */}
            <div className="rounded-xl border border-[#D8CFB8] bg-white/60 p-6 backdrop-blur-sm">
              <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#1F3D2B]/10 text-lg">
                ⚙️
              </div>
              <h3 className="mb-1 text-lg font-semibold text-[#141414]">Admins</h3>
              <p className="text-sm leading-relaxed text-[#141414]/60">
                Manage interview configurations, review session data, and customize the AI
                interviewer for your organization.
              </p>
            </div>
          </div>
        </section>

        {/* Ready banner */}
        <section className="mx-5 mb-16 md:mx-10">
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-[#141414] px-6 py-12 text-center md:py-16">
            <h2
              className="text-2xl font-bold text-[#F4EEDF] md:text-3xl"
              style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
            >
              Ready when you are
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#F4EEDF]/60">
              No scheduling, no waiting. Start a mock interview in seconds and practice as many
              times as you need.
            </p>
            <Link
              href="/login"
              className="mt-2 rounded-lg bg-[#F4EEDF] px-6 py-3 text-sm font-semibold text-[#141414] transition-colors hover:bg-white"
            >
              Sign in to start
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#D8CFB8] px-5 py-6 md:px-10">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-[#141414]/50 md:flex-row">
            <div className="flex items-center gap-2">
              <LogoMark size={20} />
              <span>MockBot &middot; Clark University &middot; MSCS Capstone</span>
            </div>
            <span>&copy; {new Date().getFullYear()} All rights reserved</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

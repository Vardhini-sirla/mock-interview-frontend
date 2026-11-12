import Link from 'next/link';
import { LogoMark } from '@/components/brand/logo-mark';
import { RobotWaving } from '@/components/brand/robot';
import { LoginForm } from './login-form';

export default function LoginPage() {
  return (
    <div className="flex min-h-svh bg-[#F4EEDF]">
      {/* Left panel */}
      <div className="hidden flex-1 flex-col items-center justify-center gap-6 bg-[#1F3D2B] p-10 lg:flex">
        <Link href="/" className="absolute top-6 left-6">
          <LogoMark size={36} />
        </Link>
        <RobotWaving size={220} className="opacity-90" />
        <div className="max-w-sm text-center">
          <h1
            className="text-2xl font-bold text-[#F4EEDF]"
            style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
          >
            Welcome back
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#F4EEDF]/70">
            Sign in to start your AI-powered mock interview and sharpen your skills.
          </p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10">
        <div className="mb-8 lg:hidden">
          <Link href="/">
            <LogoMark size={36} />
          </Link>
        </div>
        <div className="w-full max-w-sm">
          <h2
            className="mb-1 text-xl font-bold text-[#141414]"
            style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
          >
            Sign in
          </h2>
          <p className="mb-6 text-sm text-[#6B6B6B]">Enter your credentials to continue</p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

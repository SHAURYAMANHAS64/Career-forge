import React from 'react';
import { Link, useNavigate } from 'react-router';
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const { loading, handleLogin } = useAuth();

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await handleLogin(email, password);
      navigate('/home');
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Unable to sign in. Please check your credentials.'
      );
    }
  };

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#08090d] text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="size-10 animate-spin rounded-full border-2 border-white/10 border-t-violet-400" />
          <p className="text-sm text-white/50">Signing you in...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08090d] px-4 py-12 font-sans text-white selection:bg-violet-500/30">

      {/* Ambient violet lighting */}
      <div className="pointer-events-none absolute -left-40 -top-40 size-[450px] rounded-full bg-violet-600/[0.13] blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 size-[450px] rounded-full bg-indigo-500/[0.12] blur-[140px]" />

      {/* Subtle background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse at center, black, transparent 75%)',
        }}
      />

      {/* Login card */}
      <section className="relative z-10 w-full max-w-md rounded-3xl border border-white/[0.12] bg-white/[0.045] p-7 shadow-[0_24px_100px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-10">

        {/* Brand */}
        <Link to="/" className="mb-10 inline-flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-500/15 text-violet-300 shadow-lg shadow-violet-950/20">
            <Sparkles size={21} />
          </span>

          <span className="text-lg font-semibold tracking-tight">
            CareerForge <span className="text-violet-400">AI</span>
          </span>
        </Link>

        {/* Heading */}
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-400/[0.08] px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-violet-200">
            <Sparkles size={12} />
            YOUR NEXT CHAPTER
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            Welcome back<span className="text-violet-400">.</span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/45">
            Sign in and continue building your path to the next opportunity.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-medium text-white/65"
            >
              Email address
            </label>

            <div className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-4 transition-all duration-300 focus-within:border-violet-400/60 focus-within:bg-white/[0.04] focus-within:ring-4 focus-within:ring-violet-500/10">
              <Mail
                size={17}
                className="shrink-0 text-white/35 transition-colors group-focus-within:text-violet-300"
              />

              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-white/25"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label
                htmlFor="password"
                className="block text-xs font-medium text-white/65"
              >
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-xs text-violet-300 transition-colors hover:text-violet-200"
              >
                Forgot password?
              </Link>
            </div>

            <div className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-4 transition-all duration-300 focus-within:border-violet-400/60 focus-within:bg-white/[0.04] focus-within:ring-4 focus-within:ring-violet-500/10">
              <LockKeyhole
                size={17}
                className="shrink-0 text-white/35 transition-colors group-focus-within:text-violet-300"
              />

              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-white/25"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="shrink-0 text-white/35 transition-colors hover:text-white/80"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* API error */}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/20 bg-red-400/[0.08] px-4 py-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-400 hover:shadow-violet-500/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Sign in
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </form>

        {/* Register */}
        <p className="mt-8 text-center text-sm text-white/45">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-violet-300 transition-colors hover:text-violet-200"
          >
            Create account
          </Link>
        </p>

        {/* Footer */}
        <div className="mt-8 border-t border-white/[0.08] pt-5 text-center">
          <p className="text-xs text-white/30">
            Your next opportunity starts here.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;
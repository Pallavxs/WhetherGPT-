import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import WeatherGPTLogo from '../../components/common/WeatherGPTLogo.jsx';
import {
  clearAuthError,
  loginUser,
  selectAuthError,
  selectAuthLoading,
} from '../../features/auth/authSlice.js';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const loading = useSelector(selectAuthLoading);
  const apiError = useSelector(selectAuthError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  async function handleSubmit(e) {
    e.preventDefault();
    setValidationError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setValidationError('Please enter your password.');
      return;
    }

    const result = await dispatch(loginUser({ email: trimmedEmail, password }));
    if (loginUser.fulfilled.match(result)) {
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    }
  }

  const errorMessage = validationError || apiError;

  return (
    <AuthLayout>
      <div className="mb-6">
        <WeatherGPTLogo size="sm" className="mb-5" />
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#17212B] sm:text-[28px]">
          Welcome back.
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[#66717D]">
          Your weather intelligence, all in one place.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium text-[#17212B]">
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-[#E5E8EC] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#17212B] placeholder:text-[#66717D]/60 transition focus:border-[#0EA5E9] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#0EA5E9]/15 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-xs font-medium text-[#17212B]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[#E5E8EC] bg-[#F7F8FA] py-2.5 pr-10 pl-3.5 text-sm text-[#17212B] placeholder:text-[#66717D]/60 transition focus:border-[#0EA5E9] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#0EA5E9]/15 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#66717D] transition hover:text-[#17212B] focus:ring-2 focus:ring-[#0EA5E9]/25 focus:outline-none"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#17212B] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition hover:bg-[#243240] focus:ring-2 focus:ring-[#0EA5E9]/35 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <div className="mt-6 border-t border-[#E5E8EC] pt-5 text-center text-sm text-[#66717D]">
        New to WeatherGPT?{' '}
        <Link
          to="/register"
          className="font-medium text-[#0EA5E9] transition hover:text-[#0284C7] focus:underline focus:outline-none"
        >
          Create account
        </Link>
      </div>
    </AuthLayout>
  );
}

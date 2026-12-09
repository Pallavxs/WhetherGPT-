import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout.jsx';
import WeatherGPTLogo from '../../components/common/WeatherGPTLogo.jsx';
import {
  clearAuthError,
  registerUser,
  selectAuthError,
  selectAuthLoading,
} from '../../features/auth/authSlice.js';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector(selectAuthLoading);
  const apiError = useSelector(selectAuthError);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setValidationError('Name must be at least 2 characters.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setValidationError('Password must be at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    const result = await dispatch(
      registerUser({ name: trimmedName, email: trimmedEmail, password })
    );
    if (registerUser.fulfilled.match(result)) {
      navigate('/', { replace: true });
    }
  }

  const errorMessage = validationError || apiError;

  return (
    <AuthLayout>
      <div className="mb-6">
        <WeatherGPTLogo size="sm" className="mb-4" />
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#17212B] sm:text-[28px]">
          Explore weather differently.
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[#66717D]">
          Create your account and discover a smarter way to understand the weather.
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

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div>
          <label
            htmlFor="register-name"
            className="mb-1.5 block text-xs font-medium text-[#17212B]"
          >
            Full name
          </label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-lg border border-[#E5E8EC] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#17212B] placeholder:text-[#66717D]/60 transition focus:border-[#0EA5E9] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#0EA5E9]/15 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-1.5 block text-xs font-medium text-[#17212B]"
          >
            Email address
          </label>
          <input
            id="register-email"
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
            htmlFor="register-password"
            className="mb-1.5 block text-xs font-medium text-[#17212B]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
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

        <div>
          <label
            htmlFor="register-confirm-password"
            className="mb-1.5 block text-xs font-medium text-[#17212B]"
          >
            Confirm password
          </label>
          <input
            id="register-confirm-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter your password"
            className="w-full rounded-lg border border-[#E5E8EC] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#17212B] placeholder:text-[#66717D]/60 transition focus:border-[#0EA5E9] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#0EA5E9]/15 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#17212B] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition hover:bg-[#243240] focus:ring-2 focus:ring-[#0EA5E9]/35 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <div className="mt-6 border-t border-[#E5E8EC] pt-5 text-center text-sm text-[#66717D]">
        Existing account?{' '}
        <Link
          to="/login"
          className="font-medium text-[#0EA5E9] transition hover:text-[#0284C7] focus:underline focus:outline-none"
        >
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
}

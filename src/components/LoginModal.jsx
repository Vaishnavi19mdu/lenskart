import { useState, useEffect } from 'react';
import { X, ArrowRight, MessageCircle, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';
import { EDITORIAL_IMAGES } from '../data/editorial.js';

export default function LoginModal() {
  const { isAuthOpen, setIsAuthOpen, authInitialMode, loginDemo, signupDemo } = useStore();
  const [mode, setMode] = useState(authInitialMode);
  const [error, setError] = useState('');

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState(true);

  useEffect(() => {
    setMode(authInitialMode);
    setError('');
  }, [authInitialMode, isAuthOpen]);

  useEffect(() => {
    if (isAuthOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [isAuthOpen]);

  if (!isAuthOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim()) {
      setError('Please enter your email address or mobile number.');
      return;
    }
    const res = loginDemo({ identifier, password });
    if (!res.ok) setError(res.error);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError('');
    if (!firstName.trim()) return setError('First name is required.');
    if (!/^\d{10}$/.test(mobile.trim())) return setError('Enter a valid 10-digit mobile number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Enter a valid email address.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');

    const res = signupDemo({ firstName, lastName, mobile, email, password, whatsappUpdates: whatsapp });
    if (!res.ok) setError(res.error);
  };

  const fillDemoCredentials = () => {
    setIdentifier('member@lenskart.in');
    setPassword('password123');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] animate-fade-in"
        onClick={() => setIsAuthOpen(false)}
        aria-hidden="true"
      />
      <div
        className="relative z-10 w-full max-w-[440px] bg-white shadow-2xl max-h-[92vh] overflow-y-auto animate-modal-in"
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'login' ? 'Sign In' : 'Create Account'}
      >
        {/* Top Lifestyle Banner */}
        <div className="relative h-32 w-full overflow-hidden bg-black">
          <img
            src={EDITORIAL_IMAGES.weSeeYouEyeglasses}
            alt="Eyewear Campaign"
            className="h-full w-full object-cover object-center opacity-85"
          />
          <button
            type="button"
            onClick={() => setIsAuthOpen(false)}
            aria-label="Close modal"
            className="absolute top-3 right-3 h-8 w-8 bg-white/95 text-black flex items-center justify-center hover:bg-white"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 left-4 bg-black/75 text-white px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]">
            Member Access
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <h2 className="font-editorial text-3xl text-[#111111]">
            {mode === 'login' ? 'Sign In' : 'Create an Account'}
          </h2>

          <div className="mt-3 flex items-start gap-2 bg-[#EEF4FF] border border-blue-100 p-3 text-[11.5px] text-[#1E3A5F]">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Your session is saved locally in your browser.
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="ml-1 font-semibold underline underline-offset-2"
                >
                  Auto-fill sample account
                </button>
              )}
            </span>
          </div>

          {error && (
            <div className="mt-3 border border-red-200 bg-red-50 px-3 py-2.5 text-[12.5px] text-red-700">
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1.5">
                  Mobile / Email
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="member@lenskart.in"
                  className="w-full border border-[#DCDCDC] px-3.5 py-3 text-[14px] outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1.5">
                  Password (optional)
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="password123"
                  className="w-full border border-[#DCDCDC] px-3.5 py-3 text-[14px] outline-none focus:border-black transition-colors"
                />
              </div>

              <label className="flex items-center gap-2.5 text-[12.5px] text-[#333333] cursor-pointer">
                <input
                  type="checkbox"
                  checked={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.checked)}
                  className="h-4 w-4 accent-black"
                />
                <span>Get updates on WhatsApp</span>
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]/15" />
              </label>

              <button
                type="submit"
                className="w-full bg-black text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800 transition-colors"
              >
                Sign In
              </button>

              <p className="pt-2 text-center text-[13px] text-[#666666]">
                New member?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-black uppercase tracking-wider text-[12px] underline underline-offset-4"
                >
                  Create an account <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1">
                    First Name*
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Rohan"
                    className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Mehta"
                    className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1">
                  +91 Mobile*
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9876543210"
                  className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1">
                  Email*
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1">
                  Password* (min 6 chars)
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  className="w-full border border-[#DCDCDC] px-3 py-2.5 text-[13.5px] outline-none focus:border-black"
                />
              </div>

              <label className="flex items-center gap-2 text-[12px] text-[#333333] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.checked)}
                  className="h-4 w-4 accent-black"
                />
                <span>Get updates on WhatsApp</span>
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
              </label>

              <button
                type="submit"
                className="w-full bg-black text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-neutral-800 transition-colors"
              >
                Create an Account
              </button>

              <p className="pt-1 text-center text-[13px] text-[#666666]">
                Have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className="font-semibold text-black underline underline-offset-4"
                >
                  Sign In
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

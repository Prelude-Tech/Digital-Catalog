import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import SeoHead from '../components/seo/SeoHead';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username.trim() || !form.password) {
      toast.error('Please enter both username and password');
      return;
    }
    setLoading(true);
    try {
      const user = await login(form.username, form.password);
      toast.success(`Welcome back, ${user.username}`);
      if (user.role === 'master_admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/admin/secondary');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Sign in failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F3F6FA]">
      <SeoHead
        title="Admin Sign In — Dress Catalog"
        description="Restricted Dress Catalog inventory and archive administration."
        path="/admin/login"
        noIndex
      />

      <liquid-glass
        backdrop="/assets/images/dc-hero-editorial.jpg"
        dim=".72"
        style={{ display: 'block', minHeight: '100vh' }}
      >
        <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative w-full max-w-[440px] z-10"
          >
            <div
              glass=""
              className="rounded-2xl p-7 sm:p-10 space-y-6 text-[#F3F6FA]"
              style={{
                '--glass-tint': 'rgba(255, 255, 255, 0.05)',
                '--glass-ior': 1.5,
                '--glass-frost': 0.14,
                '--glass-chroma': 0.008,
              }}
            >
              <div className="text-center space-y-3">
                <Link to="/" className="inline-flex items-center gap-2.5 group">
                  <span className="w-9 h-9 rounded-xl border border-white/20 bg-white/10 inline-flex items-center justify-center ld-mono text-sm font-semibold text-[#F3F6FA]">
                    D
                  </span>
                  <span className="ld-display text-2xl tracking-tight text-[#F3F6FA]">
                    Dress Catalog
                  </span>
                </Link>

                <div>
                  <span className="inline-block ld-mono text-[11px] px-3 py-1 rounded-full border border-white/15 bg-white/5 text-[#A9B7FF]">
                    Archive Administration
                  </span>
                  <h1 className="ld-display text-3xl text-[#F3F6FA] mt-3">
                    Catalog Admin Sign In
                  </h1>
                  <p className="text-xs text-[#AAB4C4] mt-1">
                    Manage garments, collections, and inventory records.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="staff-username"
                    className="block text-xs font-medium text-[#F3F6FA] mb-1.5"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#A9B7FF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="staff-username"
                      type="text"
                      value={form.username}
                      onChange={(e) => setForm({ ...form, username: e.target.value })}
                      placeholder="Enter admin username"
                      autoComplete="username"
                      required
                      className="w-full min-h-[44px] pl-11 pr-4 rounded-xl bg-[#080B12]/60 border border-white/25 text-sm text-[#F3F6FA] placeholder:text-[#C5CEDE] focus:outline-none focus:border-[#A9B7FF]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="staff-password"
                    className="block text-xs font-medium text-[#F3F6FA] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#A9B7FF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="staff-password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Enter password"
                      autoComplete="current-password"
                      required
                      className="w-full min-h-[44px] pl-11 pr-11 rounded-xl bg-[#080B12]/60 border border-white/25 text-sm text-[#F3F6FA] placeholder:text-[#C5CEDE] focus:outline-none focus:border-[#A9B7FF]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#AAB4C4] hover:text-[#F3F6FA] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  glass=""
                  className="w-full min-h-[44px] mt-2 rounded-full text-sm font-medium text-[#F3F6FA] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  style={{
                    '--glass-tint': 'rgba(255, 255, 255, 0.08)',
                    '--glass-depth': 1.25,
                    '--glass-ior': 1.5,
                    '--glass-frost': 0.08,
                    '--glass-pull': 14,
                    '--glass-chroma': 0.008,
                  }}
                >
                  <span>{loading ? 'Signing in...' : 'Sign In to Archive'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-[#AAB4C4]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#A9B7FF]" /> HttpOnly JWT Session
                </span>
                <Link to="/" className="ld-mono text-[#A9B7FF] hover:underline">
                  Storefront &rarr;
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </liquid-glass>
    </div>
  );
}

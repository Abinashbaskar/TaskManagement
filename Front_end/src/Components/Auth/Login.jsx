import React, { useState } from 'react';
import './Auth.css';
import myLogo from '../../assets/pulse_logo.png';
import authImage from '../../assets/Authimage.png';
import { FiMail, FiLock } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useNavigate, Link } from 'react-router-dom';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login and navigate to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="auth-container">
      {/* Left Form Side */}
      <div className="auth-form-side">
        <div className="auth-card">
          {/* Logo Header */}
          <div className="w-12 h-12 bg-[#1c1d22] border border-[#27282e] rounded-xl flex items-center justify-center p-2 shadow-inner">
            <img src={myLogo} alt="Pulse Logo" className="w-full h-full object-contain" />
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Welcome back</h1>
            <p className="text-xs text-gray-400 mt-1">Sign in to your Pulse workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            {/* Email Field */}
            <div className="auth-input-group">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">EMAIL ADDRESS</label>
              <div className="auth-input-wrapper">
                <FiMail className="auth-input-icon" size={15} />
                <input 
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="auth-input"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="auth-input-group">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">PASSWORD</label>
              <div className="auth-input-wrapper">
                <FiLock className="auth-input-icon" size={15} />
                <input 
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="auth-input"
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs mt-1">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#2c2d36] bg-[#111215] text-[#20dbab] focus:ring-0 cursor-pointer w-3.5 h-3.5"
                />
                Remember me
              </label>
              <a href="#" className="text-[#20dbab] hover:underline font-medium">Forgot password?</a>
            </div>

            {/* Submit Button */}
            <button type="submit" className="auth-btn-primary mt-2">
              SIGN IN
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <div className="auth-divider-line"></div>
            <span className="auth-divider-text">OR</span>
            <div className="auth-divider-line"></div>
          </div>

          {/* Google Sign In Button */}
          <button 
            type="button" 
            onClick={() => navigate('/dashboard')}
            className="auth-btn-google"
          >
            <FcGoogle size={18} />
            SIGN IN WITH GOOGLE
          </button>

          {/* Footer Navigation Link */}
          <div className="text-xs text-gray-400 text-center mt-2">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#20dbab] hover:underline font-semibold">
              Sign Up
            </Link>
          </div>
        </div>
      </div>

      {/* Right Image Side */}
      <div className="auth-image-side hidden lg:flex">
        <div className="relative w-full h-full max-w-[680px] max-h-[800px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          <img src={authImage} alt="Pulse Workspace Auth Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1013]/60 via-transparent to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

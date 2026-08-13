import React, { useState } from 'react';
import './Auth.css';
import myLogo from '../../assets/pulse_logo.png';
import authImage from '../../assets/Authimage.png';
import { FiUser, FiMail, FiLock, FiShield, FiArrowRight } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useNavigate, Link } from 'react-router-dom';

export const SignUp = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Simulate sign up and navigate to dashboard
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
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Create an account</h1>
            <p className="text-xs text-gray-400 mt-1">Start managing your workflow with Pulse</p>
          </div>

          {/* Top Google Button */}
          <button 
            type="button" 
            onClick={() => navigate('/dashboard')}
            className="auth-btn-google"
          >
            <FcGoogle size={18} />
            Sign up with Google
          </button>

          {/* Divider */}
          <div className="auth-divider">
            <div className="auth-divider-line"></div>
            <span className="auth-divider-text">OR CONTINUE WITH EMAIL</span>
            <div className="auth-divider-line"></div>
          </div>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3.5">
            {/* Full Name */}
            <div className="auth-input-group">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
              <div className="auth-input-wrapper">
                <FiUser className="auth-input-icon" size={15} />
                <input 
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="auth-input"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="auth-input-group">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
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

            {/* Password & Confirm Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="auth-input-group">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Password</label>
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

              <div className="auth-input-group">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Confirm</label>
                <div className="auth-input-wrapper">
                  <FiShield className="auth-input-icon" size={15} />
                  <input 
                    type="password"
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="auth-input"
                  />
                </div>
              </div>
            </div>

            {/* Terms & Conditions Checkbox */}
            <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
              <input 
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="rounded border-[#2c2d36] bg-[#111215] text-[#20dbab] focus:ring-0 cursor-pointer w-3.5 h-3.5"
              />
              <span>
                I agree to the <a href="#" className="text-[#20dbab] hover:underline font-medium">Terms of Service</a> and <a href="#" className="text-[#20dbab] hover:underline font-medium">Privacy Policy</a>.
              </span>
            </div>

            {/* Submit Button */}
            <button type="submit" className="auth-btn-primary mt-2">
              Create Account <FiArrowRight size={16} />
            </button>
          </form>

          {/* Footer Navigation Link */}
          <div className="text-xs text-gray-400 text-center mt-1">
            Already have an account?{' '}
            <Link to="/login" className="text-[#20dbab] hover:underline font-semibold">
              Log in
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

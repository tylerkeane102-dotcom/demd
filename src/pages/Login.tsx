import React, { useState } from 'react';
import { Bot, Linkedin } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    // TODO: Implement real JWT authentication with backend
    // TODO: Add proper error handling for network requests
    // TODO: Store JWT token securely
    // TODO: Add password strength validation
    
    setError('');
    setIsLoading(true);

    // Validate fields not empty
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password');
      setIsLoading(false);
      return;
    }

    try {
      // Try to connect to backend first
      const response = await fetch('/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        // Backend authentication successful
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('role', data.role);
        localStorage.setItem('token', data.token);
        console.log('Backend login successful:', { role: data.role, token: data.token });
        onLogin();
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (fetchError) {
      // Backend not available, use localStorage fallback simulation
      console.log('Backend not available, using simulation:', fetchError);
      
      // Simulate authentication logic
      const role = email.includes('admin') ? 'admin' : 'user';
      const token = `${role}-jwt-${Date.now()}`;
      
      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('role', role);
      localStorage.setItem('token', token);
      
      console.log('Simulated login successful:', { email, role, token });
      onLogin();
    }

    setIsLoading(false);
  };

  const handleContactAdmin = () => {
    // TODO: Implement admin contact functionality
    // TODO: Add email form or redirect to contact page
    console.log('Contact admin clicked');
  };

  const handleLinkedInLogin = () => {
    // TODO: Implement LinkedIn OAuth integration
    // TODO: Add LinkedIn OAuth SDK
    // TODO: Handle OAuth callback and token exchange
    console.log('LinkedIn login clicked');
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      <div className="bg-[#1E1E1E] rounded-lg shadow-2xl p-8 w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center mr-3">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xl font-medium">RecruitAI</span>
        </div>

        {/* Title */}
        <h1 className="text-white text-2xl font-bold text-center mb-8">
          Login to Recruitment Dashboard
        </h1>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {/* Email Input */}
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-transparent border border-[#4D4D4D] rounded text-white placeholder-gray-400 focus:border-red-500 focus:outline-none transition-colors duration-200 disabled:opacity-50"
          />
        </div>

        {/* Password Input */}
        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-transparent border border-[#4D4D4D] rounded text-white placeholder-gray-400 focus:border-red-500 focus:outline-none transition-colors duration-200 disabled:opacity-50"
          />
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={isLoading}
          className="w-full bg-red-500 text-white py-3 rounded font-medium hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/25 transition-all duration-200 mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        {/* LinkedIn OAuth Button */}
        <button
          onClick={handleLinkedInLogin}
          disabled={isLoading}
          className="w-full border border-red-500 text-red-500 py-3 rounded font-medium hover:bg-red-500/10 transition-all duration-200 mb-4 flex items-center justify-center disabled:opacity-50"
        >
          <Linkedin className="w-5 h-5 mr-2" />
          Login with LinkedIn
        </button>

        {/* Contact Admin Link */}
        <div className="text-center">
          <button
            onClick={handleContactAdmin}
            disabled={isLoading}
            className="text-gray-400 text-sm hover:text-white transition-colors duration-200 disabled:opacity-50"
          >
            Contact admin for sign up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
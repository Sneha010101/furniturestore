import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, User, Mail, Lock, Facebook, Twitter, LogOut } from 'lucide-react';

// Add types for user and errors
interface User {
  name: string;
  email: string;
}
interface Errors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

// Move Order type and orders state to the top level
interface Order {
  id: string;
  items: any[];
  total: number;
  date: string;
  address: any;
  paymentMethod: string;
}

export default function AuthPages() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);

  // Check if user is logged in on component mount
  useEffect(() => {
    const loggedInFlag = localStorage.getItem('isLoggedIn');
    const userData = localStorage.getItem('currentUser');
    
    if (loggedInFlag === 'true' && userData) {
      setIsLoggedIn(true);
      setCurrentUser(JSON.parse(userData));
    }
  }, []);

  useEffect(() => {
    const userData = localStorage.getItem('currentUser');
    if (!userData) {
      setOrders([]);
      return;
    }
    const user = JSON.parse(userData);
    const allOrders = JSON.parse(localStorage.getItem('orders') || '{}');
    const userOrders = allOrders[user.email] || [];
    setOrders(userOrders);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name as keyof Errors]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors: Errors = {};

    if (!isLogin && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (!validateForm()) return;

    if (isLogin) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.email === formData.email && u.password === formData.password);
      
      if (user) {
        const userData = { name: user.name, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        
        setCurrentUser(userData);
        setIsLoggedIn(true);
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
        setMessage('Login successful! Redirecting to home...');
        
        // Redirect to home page after 1 second
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        setMessage('Invalid email or password');
      }
    } else {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (users.find((u: any) => u.email === formData.email)) {
        setMessage('User already exists with this email');
        return;
      }

      const newUser = {
        name: formData.name,
        email: formData.email,
        password: formData.password
      };
      
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      const userData = { name: newUser.name, email: newUser.email };
      localStorage.setItem('currentUser', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');
      
      setCurrentUser(userData);
      setIsLoggedIn(true);
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      setMessage('Registration successful! Redirecting to home...');
      
      // Redirect to home page after 1 second
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setMessage('Logged out successfully!');
  };

  // If user is logged in, show profile page
  if (isLoggedIn && currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Profile Content */}
        <div className="flex-1 px-4 py-8 sm:py-12 bg-white flex items-center justify-center">
          <div className="max-w-2xl w-full">
            {/* Welcome Banner */}
            <div className="border-2 border-gray-200 bg-white p-8 sm:p-12">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 sm:w-32 sm:h-32 border-2 border-gray-900 flex items-center justify-center text-gray-900 text-3xl sm:text-4xl font-bold mb-6">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <h1 className="text-3xl sm:text-4xl font-serif text-gray-900 mb-4 tracking-tight">
                  {currentUser.name}
                </h1>
                <p className="text-base sm:text-lg text-gray-600 mb-8 tracking-wide">{currentUser.email}</p>
                <div className="w-24 h-0.5 bg-gray-900 mb-10"></div>
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                  <button
                    onClick={() => window.location.href = '/'}
                    className="flex-1 px-6 py-3.5 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-all text-sm uppercase tracking-wider"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-gray-900 text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-all text-sm uppercase tracking-wider"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            </div>
            {/* Orders Section */}
            <div className="mt-10">
              <h2 className="text-xl font-semibold mb-4">My Orders</h2>
              {orders.length === 0 ? (
                <div className="text-gray-600">You have not placed any orders yet.</div>
              ) : (
                <div className="space-y-6">
                  {orders && orders.map(order => (
                    <div key={order.id} className="border rounded-lg p-4 bg-white shadow">
                      <div className="flex justify-between mb-2">
                        <div className="font-bold">Order #{order.id}</div>
                        <div className="text-gray-500 text-sm">{order.date}</div>
                      </div>
                      <div className="mb-2 text-sm text-gray-700">
                        <b>Ship to:</b> {order.address.name}, {order.address.address}, {order.address.city}, {order.address.state} - {order.address.pincode} <br/>
                        Phone: {order.address.phone}
                      </div>
                      <div className="mb-2 text-sm text-gray-700">
                        <b>Payment:</b> {order.paymentMethod}
                      </div>
                      <div className="max-h-24 overflow-y-auto border rounded mb-2 bg-gray-50">
                        {order.items.map(item => (
                          <div key={item.id+'-'+item.color} className="flex items-center gap-2 px-2 py-1 border-b last:border-b-0">
                            <img src={item.pictureUrl} alt={item.name} className="w-8 h-8 object-cover rounded" />
                            <div className="flex-1 text-xs">{item.name} <span className="text-gray-500">x{item.quantity}</span></div>
                            <div className="text-xs font-bold">₹{(item.price*item.quantity).toLocaleString()}</div>
                          </div>
                        ))}
                      </div>
                      <div className="text-right font-bold text-lg">Total: ₹{order.total.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* Success Message */}
            {message && (
              <div className="mt-6 p-4 border-2 border-gray-900 bg-white text-gray-900 text-center text-sm sm:text-base">
                {message}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // If not logged in, show login/register form
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
     

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 w-full max-w-md">
          {/* Toggle Tabs */}
          <div className="flex border-b border-gray-200 mb-6 sm:mb-8">
            <button
              onClick={() => {
                setIsLogin(true);
                setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                setErrors({});
                setMessage('');
              }}
              className={`flex-1 pb-3 sm:pb-4 text-center text-sm sm:text-base font-medium transition-colors ${
                isLogin
                  ? 'border-b-2 border-gray-900 text-gray-900'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                setErrors({});
                setMessage('');
              }}
              className={`flex-1 pb-3 sm:pb-4 text-center text-sm sm:text-base font-medium transition-colors ${
                !isLogin
                  ? 'border-b-2 border-gray-900 text-gray-900'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>

          {/* Message */}
          {message && (
            <div className={`mb-4 p-3 rounded-lg text-sm ${
              message.includes('successful') 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {message}
            </div>
          )}

          {/* Form */}
          <div className="space-y-4">
            {/* Name Field (Register Only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent`}
                    placeholder="Enter your name"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.name}</p>}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-12 py-2.5 sm:py-3 text-sm sm:text-base border ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.password}</p>}
            </div>

            {/* Confirm Password Field (Register Only) */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border ${
                      errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent`}
                    placeholder="Confirm your password"
                  />
                </div>
                {errors.confirmPassword && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.confirmPassword}</p>}
              </div>
            )}

            {/* Forgot Password (Login Only) */}
            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-xs sm:text-sm text-gray-600 hover:text-gray-900">
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gray-900 text-white py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-medium hover:bg-gray-800 transition-colors mt-6"
            >
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-xs sm:text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <button className="flex items-center justify-center px-3 sm:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </button>
            <button className="flex items-center justify-center px-3 sm:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            </button>
            <button className="flex items-center justify-center px-3 sm:px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
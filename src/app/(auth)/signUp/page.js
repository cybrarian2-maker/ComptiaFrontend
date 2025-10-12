"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    areaCode: '',
    mobileNumber: '',
    phoneNumber: '',
    address: '',
    password: '',
    confirmPassword: '',
    image: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    // Email validation
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    // Area Code validation
    if (formData.areaCode && !/^\+?\d{1,4}$/.test(formData.areaCode)) {
      newErrors.areaCode = 'Area code should be 1-4 digits (e.g., +1, +92)';
    }

    // Mobile Number validation
    if (formData.mobileNumber && !/^\d{10,15}$/.test(formData.mobileNumber)) {
      newErrors.mobileNumber = 'Mobile number should be 10-15 digits';
    }

    // Phone Number validation
    if (formData.phoneNumber && !/^\d{10,15}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number should be 10-15 digits';
    }

    // Address validation
    if (formData.address && formData.address.trim().length < 10) {
      newErrors.address = 'Address should be at least 10 characters long';
    }

    // Password validation
    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Terms agreement validation
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsLoading(true);
      
      try {
        // Simulate API call
        console.log('Form submitted:', formData);
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Store user data (in real app, this would be handled by backend)
        const userData = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          username: formData.username,
          email: formData.email,
          areaCode: formData.areaCode,
          mobileNumber: formData.mobileNumber,
          phoneNumber: formData.phoneNumber,
          address: formData.address,
          image: formData.image
        };
        
        localStorage.setItem('userData', JSON.stringify(userData));
        setShowSuccessModal(true);
        
        // Auto redirect to login after 3 seconds
        setTimeout(() => {
          setShowSuccessModal(false);
          router.push('/login');
        }, 3000);
      } catch (error) {
        console.error('Signup error:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleClear = () => {
    setFormData({
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      areaCode: '',
      mobileNumber: '',
      phoneNumber: '',
      address: '',
      password: '',
      confirmPassword: '',
      image: '',
      agreeToTerms: false
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 py-8">
      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-4 transform transition-all">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Account Created Successfully!</h2>
              <p className="text-gray-600 mb-4">Welcome to CompTIA community. Redirecting to login...</p>
              <div className="w-16 h-1 bg-[#C8272E] rounded-full mx-auto"></div>
            </div>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <section className="inline-block px-6 py-4 rounded-full shadow-md" style={{ backgroundColor: '#C8272E' }}>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white text-center">
              Create Your CompTIA Account
            </h1>
            <p className="text-white/90 text-xs sm:text-sm text-center mt-2">
              Join the world's leading IT certification community
            </p>
          </section>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <form className="p-6 lg:p-10" onSubmit={handleSubmit}>
            
            {/* Personal Info + Profile Picture Row */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 mb-8">
              
              {/* Personal Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-3 border-b-2" style={{ borderColor: '#C8272E' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#C8272E' }}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none text-gray-900 transition-colors ${
                        errors.firstName ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter first name"
                      disabled={isLoading}
                    />
                    {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none text-gray-900 transition-colors ${
                        errors.lastName ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter last name"
                      disabled={isLoading}
                    />
                    {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
                  </div>
                </div>
              </div>

              {/* Profile Picture */}
              <div className="flex flex-col items-center justify-center">
                <label className="text-sm font-semibold text-gray-700 mb-3">Profile Picture</label>
                <div className="relative group">
                  <div className="w-32 h-32 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all duration-300 shadow-lg group-hover:shadow-xl" 
                       style={{ borderColor: '#C8272E', backgroundColor: formData.image ? 'transparent' : 'rgba(200, 39, 46, 0.1)' }}>
                    {formData.image ? (
                      <img src={formData.image} alt="Profile" className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <svg className="w-16 h-16 text-[#C8272E]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => setFormData(prev => ({ ...prev, image: e.target.result }));
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    disabled={isLoading}
                  />
                  
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#C8272E] rounded-full flex items-center justify-center border-4 border-white shadow-lg cursor-pointer">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">Click to upload</p>
              </div>
            </div>

            {/* Account & Contact Info Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              
              {/* Account Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-3 border-b-2 border-[#C8272E]">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#C8272E]">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Account Information</h2>
                </div>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Username <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none text-gray-900 ${
                        errors.username ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Choose unique username"
                      disabled={isLoading}
                    />
                    {errors.username && <p className="text-xs text-red-500 mt-1">{errors.username}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none text-gray-900 ${
                        errors.email ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="your.email@example.com"
                      disabled={isLoading}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-3 border-b-2 border-[#C8272E]">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#C8272E]">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Contact Details</h2>
                </div>
                
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Area Code</label>
                      <input
                        type="text"
                        name="areaCode"
                        value={formData.areaCode}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-3 border-2 rounded-lg focus:outline-none text-gray-900 ${
                          errors.areaCode ? 'border-red-500' : 'border-gray-200'
                        }`}
                        placeholder="+1"
                        maxLength="5"
                        disabled={isLoading}
                      />
                      {errors.areaCode && <p className="text-xs text-red-500 mt-1">{errors.areaCode}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile</label>
                      <input
                        type="tel"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-3 border-2 rounded-lg focus:outline-none text-gray-900 ${
                          errors.mobileNumber ? 'border-red-500' : 'border-gray-200'
                        }`}
                        placeholder="Mobile"
                        maxLength="15"
                        disabled={isLoading}
                      />
                      {errors.mobileNumber && <p className="text-xs text-red-500 mt-1">{errors.mobileNumber}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        className={`w-full px-3 py-3 border-2 rounded-lg focus:outline-none text-gray-900 ${
                          errors.phoneNumber ? 'border-red-500' : 'border-gray-200'
                        }`}
                        placeholder="Phone"
                        maxLength="15"
                        disabled={isLoading}
                      />
                      {errors.phoneNumber && <p className="text-xs text-red-500 mt-1">{errors.phoneNumber}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows="3"
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none text-gray-900 resize-none ${
                        errors.address ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Enter your full address (min 10 characters)"
                      disabled={isLoading}
                    />
                    {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Security Section */}
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-[#C8272E]">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#C8272E]">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-800">Security</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none text-gray-900 ${
                      errors.password ? 'border-red-500' : 'border-gray-200'
                    }`}
                    placeholder="Create password"
                    disabled={isLoading}
                  />
                  {errors.password ? (
                    <p className="text-xs text-red-500 mt-2">{errors.password}</p>
                  ) : (
                    <p className="text-xs text-gray-500 mt-2">Minimum 8 characters</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none text-gray-900 ${
                      errors.confirmPassword ? 'border-red-500' : 'border-gray-200'
                    }`}
                    placeholder="Confirm password"
                    disabled={isLoading}
                  />
                  {errors.confirmPassword && <p className="text-xs text-red-500 mt-2">{errors.confirmPassword}</p>}
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <input
                  id="terms"
                  name="agreeToTerms"
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  required
                  className="mt-1 h-5 w-5 border-gray-300 rounded focus:ring-2 accent-[#C8272E]"
                  disabled={isLoading}
                />
                <div>
                  <label htmlFor="terms" className="text-sm text-gray-700">
                    I agree to the <a href="#" className="font-semibold hover:underline text-[#C8272E]">Terms of Service</a> and <a href="#" className="font-semibold hover:underline text-[#C8272E]">Privacy Policy</a> <span className="text-red-500">*</span>
                  </label>
                  {errors.agreeToTerms && <p className="text-xs text-red-500 mt-1">{errors.agreeToTerms}</p>}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-4 px-6 bg-[#C8272E] rounded-lg text-white font-semibold text-lg transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5 hover:bg-[#a01f25] disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>
              
              <button
                type="button"
                onClick={handleClear}
                disabled={isLoading}
                className="flex-1 py-4 px-6 bg-gray-100 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold text-lg hover:bg-gray-200 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed"
              >
                Clear Form
              </button>
              
              <button
                type="button"
                onClick={() => router.push('/login')}
                disabled={isLoading}
                className="flex-1 py-4 px-6 bg-gray-600 text-white rounded-lg font-semibold text-lg hover:bg-gray-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Back to Login
              </button>
            </div>
          </form>
          
          {/* Footer */}
          <div className="px-6 lg:px-10 pb-8 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button 
                onClick={() => router.push('/login')}
                className="font-bold hover:underline text-[#C8272E]"
                disabled={isLoading}
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
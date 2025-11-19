import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { UserDetails } from '../types';

interface LoginPageProps {
  onLogin: (details: UserDetails) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [details, setDetails] = useState<UserDetails>({
    parentName: '',
    childName: '',
    email: '',
    phone: '',
    admissionNumber: '',
  });
  const [errors, setErrors] = useState<Partial<UserDetails>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<UserDetails> = {};
    if (!details.parentName.trim()) newErrors.parentName = "Parent's name is required";
    if (!details.childName.trim()) newErrors.childName = "Child's name is required";
    if (!details.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(details.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!details.phone.trim()) {
        newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(details.phone)) {
        newErrors.phone = "Phone number must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onLogin(details);
    }
  };

  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-950 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto bg-gray-950/60 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-gray-800"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white">Parent Information</h2>
          <p className="text-gray-400">Please provide your details to begin.</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-6">
            <InputField label="Parent's Name" name="parentName" value={details.parentName} onChange={handleChange} error={errors.parentName} />
            <InputField label="Child's Name" name="childName" value={details.childName} onChange={handleChange} error={errors.childName} />
            <InputField label="Email Address" name="email" type="email" value={details.email} onChange={handleChange} error={errors.email} />
            <InputField label="Phone Number" name="phone" type="tel" value={details.phone} onChange={handleChange} error={errors.phone} />
            <InputField label="Admission Number (Optional)" name="admissionNumber" value={details.admissionNumber} onChange={handleChange} error={errors.admissionNumber} />
          </div>
          <button
            type="submit"
            onMouseMove={handleButtonMouseMove}
            className="btn-liquid w-full mt-8 py-3 bg-purple-500 text-slate-900 font-bold rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75"
          >
            Start Chat
          </button>
        </form>
      </motion.div>
    </div>
  );
};

interface InputFieldProps {
  label: string;
  name: keyof UserDetails;
  type?: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, type = 'text', value, onChange, error }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      className={`input-glow w-full px-4 py-2 bg-gray-900 border ${error ? 'border-red-500' : 'border-gray-700'} rounded-md text-white transition-all duration-300`}
      autoComplete="off"
    />
    {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
  </div>
);

export default LoginPage;
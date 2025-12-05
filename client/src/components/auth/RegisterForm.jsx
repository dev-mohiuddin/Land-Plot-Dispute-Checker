'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useRegisterMutation } from '@/redux/services/authApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AlertCircle, Loader2, Eye, EyeOff } from 'lucide-react';

// Validation schema matching backend
const registerSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  phone: z.string()
    .regex(/^01[3-9]\d{8}$/, 'Invalid Bangladesh phone number (format: 01xxxxxxxxx)'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password must be less than 100 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export function RegisterForm() {
  const router = useRouter();
  const [register, { isLoading }] = useRegisterMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await register({
        name: data.name,
        phone: data.phone,
        password: data.password,
      }).unwrap();

      // Store token in localStorage
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
      }

      // Redirect to login after successful registration
      router.push('/login?registered=true');
    } catch (error) {
      const errorMessage = error?.data?.message || 'Registration failed. Please try again.';
      setError('root', { message: errorMessage });
    }
  };

  const hasError = errors.root || Object.keys(errors).length > 0;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Error Alert */}
      {errors.root && (
        <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-300 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-200">{errors.root.message}</p>
          </div>
        </div>
      )}

      {/* Name Field */}
      <div className="space-y-2">
        <label htmlFor="name" className="text-white/90 text-sm font-medium">
          Full Name
        </label>
        <Input
          id="name"
          placeholder="Your full name"
          {...registerField('name')}
          disabled={isLoading}
          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-300 focus:ring-blue-300/20 backdrop-blur-sm"
        />
        {errors.name && (
          <p className="text-xs text-red-300">{errors.name.message}</p>
        )}
      </div>

      {/* Phone Field */}
      <div className="space-y-2">
        <label htmlFor="phone" className="text-white/90 text-sm font-medium">
          Phone Number
        </label>
        <Input
          id="phone"
          placeholder="01XXXXXXXXX"
          {...registerField('phone')}
          disabled={isLoading}
          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-300 focus:ring-blue-300/20 backdrop-blur-sm"
        />
        <p className="text-xs text-white/50">Bangladesh phone number format</p>
        {errors.phone && (
          <p className="text-xs text-red-300">{errors.phone.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <label htmlFor="password" className="text-white/90 text-sm font-medium">
          Password
        </label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="At least 6 characters"
            {...registerField('password')}
            disabled={isLoading}
            className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-300 focus:ring-blue-300/20 backdrop-blur-sm pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white/80"
            disabled={isLoading}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-red-300">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password Field */}
      <div className="space-y-2">
        <label htmlFor="confirmPassword" className="text-white/90 text-sm font-medium">
          Confirm Password
        </label>
        <div className="relative">
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            {...registerField('confirmPassword')}
            disabled={isLoading}
            className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-300 focus:ring-blue-300/20 backdrop-blur-sm pr-10"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white/80"
            disabled={isLoading}
          >
            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-xs text-red-300">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600/80 hover:bg-blue-500/80 text-white font-medium py-3 px-4 rounded-lg backdrop-blur-sm border border-blue-500/30 transition-all duration-200 disabled:opacity-50 mt-6"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            Creating account...
          </span>
        ) : (
          'Create Account'
        )}
      </Button>

    </form>
  );
}

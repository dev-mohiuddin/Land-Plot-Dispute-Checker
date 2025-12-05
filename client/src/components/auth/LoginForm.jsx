"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const loginSchema = z.object({
  phone: z.string().min(10, 'Phone is required'),
  password: z.string().min(6, 'Password is required'),
});

export default function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });
  const [formError, setFormError] = useState(null);

  const onSubmit = async (data) => {
    setFormError(null);
    setIsLoading(true);
    try {
      const result = await signIn('credentials', {
        phone: data.phone,
        password: data.password,
        redirect: false,
      });
      if (result?.error) {
        setFormError('Invalid phone or password');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      setFormError('Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-white/90 text-sm font-medium">
          Phone Number
        </Label>
        <Input
          id="phone"
          type="text"
          placeholder="01XXXXXXXXX"
          autoComplete="phone"
          {...register('phone')}
          disabled={isLoading}
          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-300 focus:ring-blue-300/20 backdrop-blur-sm"
        />
        {errors.phone && (
          <p className="text-sm text-red-300 mt-1">{errors.phone.message}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="password" className="text-white/90 text-sm font-medium">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          {...register('password')}
          disabled={isLoading}
          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-300 focus:ring-blue-300/20 backdrop-blur-sm"
        />
        {errors.password && (
          <p className="text-sm text-red-300 mt-1">{errors.password.message}</p>
        )}
      </div>

      {formError && (
        <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-3">
          <p className="text-sm text-red-200 text-center">{formError}</p>
        </div>
      )}

      <Button 
        type="submit" 
        className="w-full bg-blue-600/80 hover:bg-blue-500/80 text-white font-medium py-3 px-4 rounded-lg backdrop-blur-sm border border-blue-500/30 transition-all duration-200 disabled:opacity-50" 
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" fill="none" />
            </svg>
            Logging in...
          </span>
        ) : (
          'Login to LandCheck'
        )}
      </Button>
    </form>
  );
}

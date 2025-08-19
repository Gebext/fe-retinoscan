'use client';

import { useState } from 'react';

import { yupResolver } from '@hookform/resolvers/yup';
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { useAuth } from './hooks/use-auth';
import { Checkbox } from './ui/checkbox';

// Yup schema
const loginSchema = yup.object({
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  rememberMe: yup.boolean().required('Remember Me is required')
});

type LoginFormValues = yup.InferType<typeof loginSchema>;

export function LoginForm() {
  const navigate = useNavigate();
  const { login, loading, error } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: { rememberMe: false }
  });

  const onSubmit = async (data: LoginFormValues) => {
    const userData = await login(data);
    if (userData?.token) {
      console.log('Logged in as:', userData.role);
      navigate('/');
    }
  };

  return (
    <Card className='w-full max-w-md border-0 shadow-lg dark:bg-gray-900'>
      <CardHeader className='space-y-1 pb-6'>
        <CardTitle className='text-center text-2xl font-bold text-gray-900 dark:text-gray-100'>
          Welcome Back
        </CardTitle>
        <p className='text-center text-sm text-gray-600 dark:text-gray-400'>
          Sign in to your RetinoScan account
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          {/* Email */}
          <div className='space-y-2'>
            <Label htmlFor='email'>Email Address</Label>
            <div className='relative'>
              <Mail className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <Input
                id='email'
                type='email'
                placeholder='doctor@hospital.com'
                {...register('email')}
                className='pl-10'
                disabled={loading}
              />
            </div>
            {errors.email && <p className='text-sm text-red-500'>{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className='space-y-2'>
            <Label htmlFor='password'>Password</Label>
            <div className='relative'>
              <Lock className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400' />
              <Input
                id='password'
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter your password'
                {...register('password')}
                className='pr-10 pl-10'
                disabled={loading}
              />
              <button
                type='button'
                onClick={() => {
                  setShowPassword(!showPassword);
                }}
                className='absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600'
              >
                {showPassword ? <EyeOff className='h-4 w-4' /> : <Eye className='h-4 w-4' />}
              </button>
            </div>
            {errors.password && <p className='text-sm text-red-500'>{errors.password.message}</p>}
          </div>

          {/* Remember Me */}
          <div className='flex items-center space-x-2'>
            <Checkbox id='remember' {...register('rememberMe')} disabled={loading} />
            <Label htmlFor='remember'>Remember me</Label>
          </div>

          {/* Error */}
          {error && (
            <div className='flex items-center space-x-2 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-800 dark:bg-red-900/30'>
              <AlertCircle className='h-4 w-4 text-red-500' />
              <span className='text-sm text-red-700 dark:text-red-400'>
                {error || 'Login failed. Please try again.'}
              </span>
            </div>
          )}

          {/* Submit */}
          <Button
            type='submit'
            className='w-full bg-blue-600 text-white hover:bg-blue-700'
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

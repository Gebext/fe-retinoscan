'use client';

import { Activity, Database, Eye, Stethoscope } from 'lucide-react';

import { LoginForm } from '../login-form';

export function LoginPage() {
  const features = [
    {
      icon: Eye,
      title: 'AI-Powered Analysis (Research)',
      description:
        'Experimental diabetic retinopathy detection using machine learning models for research purposes only'
    },
    {
      icon: Database,
      title: 'Research Data Management',
      description:
        'Store and organize patient image data for controlled research and evaluation purposes'
    },
    {
      icon: Activity,
      title: 'Near Real-time Processing',
      description:
        'Generates analysis results with confidence scores to support academic and experimental studies'
    },
    {
      icon: Stethoscope,
      title: 'Doctor-Centric Workflow',
      description:
        'Designed for simple collaboration between doctors and admins in a research environment'
    }
  ];

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-black'>
      <div className='flex min-h-screen'>
        {/* Left Side - Branding & Features */}
        <div className='relative hidden overflow-hidden bg-gradient-to-br from-blue-600 to-purple-700 p-12 text-white lg:flex lg:w-1/2 xl:w-3/5'>
          {/* Background Pattern */}
          <div className='absolute inset-0 opacity-10'>
            <div className='absolute top-20 left-20 h-32 w-32 rounded-full bg-white'></div>
            <div className='absolute top-40 right-32 h-24 w-24 rounded-full bg-white'></div>
            <div className='absolute bottom-32 left-32 h-40 w-40 rounded-full bg-white'></div>
            <div className='absolute right-20 bottom-20 h-28 w-28 rounded-full bg-white'></div>
          </div>

          <div className='relative z-10 flex max-w-lg flex-col justify-center'>
            {/* Logo & Title */}
            <div className='mb-12'>
              <div className='mb-6 flex items-center space-x-3'>
                <div className='bg-opacity-20 flex h-12 w-12 items-center justify-center rounded-xl bg-white'>
                  <Eye className='h-7 w-7 text-purple-500' />
                </div>
                <div>
                  <h1 className='text-3xl font-bold'>RetinoScan </h1>
                  <p className='text-sm text-blue-100'>Advanced AI Retinal Analysis</p>
                </div>
              </div>
              <p className='text-xl leading-relaxed text-blue-100'>
                Revolutionizing diabetic retinopathy detection with cutting-edge artificial
                intelligence technology.
              </p>
            </div>

            {/* Features */}
            <div className='space-y-6'>
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className='flex items-start space-x-4'>
                    <div className='bg-opacity-20 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white'>
                      <Icon className='h-5 w-5 text-purple-500' />
                    </div>
                    <div>
                      <h3 className='mb-1 font-semibold text-white'>{feature.title}</h3>
                      <p className='text-sm leading-relaxed text-blue-100'>{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div className='mt-12 grid grid-cols-3 gap-6'>
              <div className='text-center'>
                <div className='text-2xl font-bold text-white'>99.2%</div>
                <div className='text-xs text-blue-200'>Accuracy Rate</div>
              </div>
              <div className='text-center'>
                <div className='text-2xl font-bold text-white'>50K+</div>
                <div className='text-xs text-blue-200'>Scans Analyzed</div>
              </div>
              <div className='text-center'>
                <div className='text-2xl font-bold text-white'>200+</div>
                <div className='text-xs text-blue-200'>Healthcare Partners</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className='flex flex-1 items-center justify-center p-8 lg:p-12'>
          <div className='w-full max-w-md'>
            {/* Mobile Logo */}
            <div className='mb-8 text-center lg:hidden'>
              <div className='mb-4 flex items-center justify-center space-x-3'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600'>
                  <Eye className='h-6 w-6 text-white' />
                </div>
                <div>
                  <h1 className='text-2xl font-bold text-gray-900 dark:text-gray-100'>
                    RetinoScan
                  </h1>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>
                    Advanced AI Retinal Analysis
                  </p>
                </div>
              </div>
            </div>

            <LoginForm />

            {/* Footer */}
            <div className='mt-8 text-center'>
              <p className='text-xs text-gray-500'>© 2025 RetinoScan. All rights reserved.</p>
              <div className='mt-2 flex justify-center space-x-4'>
                <button className='text-xs text-gray-500 hover:text-gray-700'>
                  Privacy Policy
                </button>
                <button className='text-xs text-gray-500 hover:text-gray-700'>
                  Terms of Service
                </button>
                <button className='text-xs text-gray-500 hover:text-gray-700'>Support</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import * as React from 'react';

import clsx from 'clsx';
import { Eye, EyeOff } from 'lucide-react';

import { Input } from '@/components/ui/input';

import { Label } from './ui/label';

interface InputFieldProperties extends React.InputHTMLAttributes<HTMLInputElement> {
  readonly label: string;
  readonly icon?: React.ReactNode;
  readonly className?: string;
}

export function InputField({
  label,
  icon,
  type = 'text',
  className,
  ...properties
}: InputFieldProperties) {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === 'password';

  return (
    <div className={clsx('w-full space-y-2', className)}>
      <Label>{label}</Label>

      <div className='relative'>
        {icon && (
          <div className='absolute top-1/2 left-3 -translate-y-1/2 text-gray-400'>{icon}</div>
        )}

        <Input
          type={isPassword && showPassword ? 'text' : type}
          {...properties}
          className={clsx(icon ? 'pl-10' : '', isPassword ? 'pr-10' : '')}
        />

        {isPassword && (
          <button
            type='button'
            onClick={() => {
              setShowPassword(!showPassword);
            }}
            className='absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600'
          >
            {showPassword ? <EyeOff className='h-5 w-5' /> : <Eye className='h-5 w-5' />}
          </button>
        )}
      </div>
    </div>
  );
}

'use client';

import { useEffect } from 'react';

import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as yup from 'yup';
import { type ObjectSchema } from 'yup';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

import { type User } from '../hooks/use-users';

// --- TYPE DEFINITIONS & SCHEMA ---

type UserFormData = Omit<User, 'id' | 'profile_picture'> & {
  password?: string;
};

// FIX: Ensure all props are marked as readonly
interface UserFormProperties {
  readonly user?: User;
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onSave: (data: UserFormData, userId?: number) => Promise<void>;
}

const createUserSchema = (isEditMode: boolean): ObjectSchema<UserFormData> =>
  yup.object({
    name: yup.string().required('Name is required').min(3, 'Name must be at least 3 characters'),
    email: yup.string().required('Email is required').email('Invalid email format'),
    role: yup
      .string()
      .oneOf(['admin', 'dokter', 'perawat'])
      .required('Role is required') as yup.StringSchema<'admin' | 'dokter' | 'perawat'>,
    password: yup.string().when([], {
      is: () => !isEditMode,
      // eslint-disable-next-line unicorn/no-thenable
      then: (schema) =>
        schema.required('Password is required').min(8, 'Password must be at least 8 characters'),
      otherwise: (schema) =>
        schema
          // FIX: Use an explicit ternary to be clear and satisfy all linting rules
          .transform((value: string) => (value === '' ? undefined : value))
          .optional()
          .min(8, 'New password must be at least 8 characters')
    })
  });

const defaultFormValues: UserFormData = {
  name: '',
  email: '',
  role: 'perawat',
  password: ''
};

// --- MAIN COMPONENT ---

export function UserForm({ user, open, onClose, onSave }: UserFormProperties) {
  const isEditMode = !!user;
  const schema = createUserSchema(isEditMode);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<UserFormData>({
    resolver: yupResolver(schema),
    defaultValues: defaultFormValues
  });

  useEffect(() => {
    if (open) {
      if (user) {
        reset({ name: user.name, email: user.email, role: user.role, password: '' });
      } else {
        reset(defaultFormValues);
      }
    }
  }, [user, open, reset]);

  const processForm = async (data: UserFormData) => {
    try {
      await onSave(data, user?.id);
      toast.success(isEditMode ? 'User updated successfully!' : 'User created successfully!');
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save user.');
    }
  };

  const buttonLabel = isEditMode ? 'Update' : 'Create';

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-md dark:bg-gray-800'>
        <DialogHeader>
          <DialogTitle className='dark:text-gray-100'>
            {isEditMode ? 'Edit User' : 'Add New User'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(processForm)} className='space-y-4'>
          {/* Name Field */}
          <div className='space-y-1'>
            <Label htmlFor='name' className='dark:text-gray-200'>
              Full Name
            </Label>
            <Input id='name' {...register('name')} />
            {errors.name && <p className='text-sm text-red-500'>{errors.name.message}</p>}
          </div>

          {/* Email Field */}
          <div className='space-y-1'>
            <Label htmlFor='email' className='dark:text-gray-200'>
              Email
            </Label>
            <Input id='email' type='email' {...register('email')} />
            {errors.email && <p className='text-sm text-red-500'>{errors.email.message}</p>}
          </div>

          {/* Password Field */}
          <div className='space-y-1'>
            <Label htmlFor='password' className='dark:text-gray-200'>
              {isEditMode ? 'New Password (optional)' : 'Password'}
            </Label>
            <Input id='password' type='password' {...register('password')} />
            {errors.password && <p className='text-sm text-red-500'>{errors.password.message}</p>}
          </div>

          {/* Role Field */}
          <div className='space-y-1'>
            <Label htmlFor='role' className='dark:text-gray-200'>
              Role
            </Label>
            <Controller
              name='role'
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger id='role'>
                    <SelectValue placeholder='Select a role' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='admin'>Admin</SelectItem>
                    <SelectItem value='dokter'>Doctor</SelectItem>
                    <SelectItem value='perawat'>Nurse</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.role && <p className='text-sm text-red-500'>{errors.role.message}</p>}
          </div>

          <DialogFooter className='pt-4'>
            <Button type='button' variant='outline' onClick={onClose}>
              Cancel
            </Button>
            <Button type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : `${buttonLabel} User`}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

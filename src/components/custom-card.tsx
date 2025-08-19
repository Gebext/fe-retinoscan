// components/ui/custom-card.tsx
'use client';

import * as React from 'react';

import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface StatsCardProperties {
  type: 'stats';
  title: string;
  value: number;
  icon: LucideIcon;
  gradient: string; // e.g. "bg-gradient-to-r from-blue-500 to-indigo-500"
  growth?: number;
  delay?: number;
}

export interface DefaultCardProperties {
  type?: 'default';
  className?: string;
  children?: React.ReactNode;
}

export type CustomCardProperties = StatsCardProperties | DefaultCardProperties;

export function CustomCard(properties: CustomCardProperties) {
  if (properties.type === 'stats') {
    const { title, value, icon: Icon, gradient, growth, delay = 0 } = properties;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        className='card-modern relative overflow-hidden rounded-2xl border border-white/20 bg-white/90 p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-800'
      >
        {/* background circle */}
        <div
          className={`absolute top-0 right-0 h-32 w-32 ${gradient} translate-x-16 -translate-y-16 rounded-full opacity-10`}
        />

        <div className='relative z-10'>
          <div className='mb-4 flex items-center justify-between'>
            <div className={`rounded-xl p-3 ${gradient} shadow-lg`}>
              <Icon className='h-6 w-6 text-white' />
            </div>
            {(growth ?? 0) > 0 && (
              <div className='text-right'>
                <span className='text-sm font-semibold text-green-600'>+{growth}%</span>
                <p className='text-xs text-slate-500'>vs last month</p>
              </div>
            )}
          </div>

          <div>
            <h3 className='mb-1 text-2xl font-bold text-slate-800 dark:text-gray-100'>
              {value.toLocaleString()}
            </h3>
            <p className='text-sm font-medium text-slate-600 dark:text-gray-400'>{title}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  // default card mode
  return (
    <Card className={cn('p-6', properties.className)}>
      <CardContent>{properties.children}</CardContent>
    </Card>
  );
}

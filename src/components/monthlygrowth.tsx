'use client';

import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

interface MonthlyGrowthProperties {
  data: { month: string; examinations: number }[];
}

export default function MonthlyGrowth({ data }: Readonly<MonthlyGrowthProperties>) {
  const lastMonth = data.at(-2);
  const thisMonth = data.at(-1);

  if (!lastMonth || !thisMonth) {
    return <span className='text-sm text-gray-500'>Not enough data</span>;
  }

  const growth =
    lastMonth.examinations === 0
      ? thisMonth.examinations > 0
        ? 100
        : 0
      : ((thisMonth.examinations - lastMonth.examinations) / lastMonth.examinations) * 100;

  const isPositive = growth >= 0;

  return (
    <div
      className={`flex items-center space-x-1 rounded-md px-2 py-1 text-sm font-medium ${
        isPositive
          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
          : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
      }`}
    >
      {isPositive ? <ArrowUpRight className='h-4 w-4' /> : <ArrowDownRight className='h-4 w-4' />}
      <span>{`${isPositive ? '+' : ''}${growth.toFixed(1)}%`}</span>
    </div>
  );
}

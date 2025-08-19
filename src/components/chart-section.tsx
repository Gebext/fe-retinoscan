import { Activity, TrendingUp } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

const drDistribution = [
  { label: 'No DR', value: 145, color: 'bg-emerald-500', percentage: 52 },
  { label: 'Mild', value: 89, color: 'bg-yellow-500', percentage: 32 },
  { label: 'Moderate', value: 34, color: 'bg-orange-500', percentage: 12 },
  { label: 'Severe', value: 15, color: 'bg-red-500', percentage: 4 }
];

export function ChartsSection() {
  return (
    <div className='grid grid-cols-1 gap-6 xl:grid-cols-3'>
      {/* Monthly Analytics */}
      <Card className='border-0 shadow-sm xl:col-span-2'>
        <CardHeader className='pb-4'>
          <div className='flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0'>
            <div>
              <CardTitle className='text-base font-semibold sm:text-lg'>
                Monthly Analytics
              </CardTitle>
              <CardDescription className='text-sm'>Examination trends over time</CardDescription>
            </div>
            <Badge
              variant='secondary'
              className='self-start bg-green-100 text-green-800 sm:self-auto'
            >
              <TrendingUp className='mr-1 h-3 w-3' />
              +12%
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className='flex h-48 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 sm:h-64'>
            <div className='text-center'>
              <Activity className='mx-auto mb-2 h-8 w-8 text-blue-500 sm:h-12 sm:w-12' />
              <p className='text-sm text-gray-600 sm:text-base'>Interactive chart visualization</p>
              <p className='text-xs text-gray-500 sm:text-sm'>Showing examination trends</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* DR Distribution */}
      <Card className='border-0 shadow-sm'>
        <CardHeader className='pb-4'>
          <CardTitle className='text-base font-semibold sm:text-lg'>DR Distribution</CardTitle>
          <CardDescription className='text-sm'>
            Diabetic retinopathy severity levels
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          {drDistribution.map((item, index) => (
            <div key={index} className='space-y-2'>
              <div className='flex items-center justify-between text-sm'>
                <div className='flex items-center space-x-2'>
                  <div className={`h-3 w-3 rounded-full ${item.color} flex-shrink-0`} />
                  <span className='font-medium text-gray-700'>{item.label}</span>
                </div>
                <span className='font-semibold text-gray-900'>{item.value}</span>
              </div>
              <Progress value={item.percentage} className='h-2' />
            </div>
          ))}

          <div className='border-t border-gray-100 pt-4'>
            <div className='text-center'>
              <p className='text-xl font-bold text-gray-900 sm:text-2xl'>283</p>
              <p className='text-sm text-gray-600'>Total Cases</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { useEffect, useState } from 'react';

import { Activity, Heart, UserCheck, Users } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import config from '@/config/config';

import { CustomCard } from '../custom-card';
import MonthlyGrowth from '../monthlygrowth';
import { Progress } from '../ui/progress';

interface DrDistributionItem {
  label: string;
  value: number;
  color: string;
  percentage: number;
}

interface DashboardData {
  status: string;
  message: string;
  stats: {
    total_users: number;
    total_doctors: number;
    total_patients: number;
    total_examinations: number;
  };
  dr_distribution: {
    'No DR': number;
    Mild: number;
    'Moderate DR': number;
    Severe: number;
    'Proliferative DR': number;
  };
  monthly_examinations: {
    month: string;
    examinations: number;
  }[];
}

export const Dashboard = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${config.API_BASE_URL}/dashboard`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const typedJson = json as DashboardData;
        if (typedJson.status !== 'success')
          throw new Error(typedJson.message || 'Failed to load data');
        setData(typedJson);
        setData(json as DashboardData);
        setLoading(false);
      })
      .catch((error_) => {
        setError(error_ instanceof Error ? error_.message : 'An unknown error occurred');
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading dashboard data...</p>;
  if (error) return <p className='text-red-600'>Error: {error}</p>;
  if (!data) return null;

  const drDistribution: DrDistributionItem[] = [
    {
      label: 'No DR',
      value: data.dr_distribution['No DR'] || 0,
      color: 'bg-emerald-500',
      percentage: calculatePercentage(data.dr_distribution['No DR'], data.stats.total_examinations)
    },
    {
      label: 'Mild',
      value: data.dr_distribution.Mild || 0,
      color: 'bg-yellow-500',
      percentage: calculatePercentage(data.dr_distribution.Mild, data.stats.total_examinations)
    },
    {
      label: 'Moderate',
      value: data.dr_distribution['Moderate DR'] || 0,
      color: 'bg-orange-500',
      percentage: calculatePercentage(
        data.dr_distribution['Moderate DR'],
        data.stats.total_examinations
      )
    },
    {
      label: 'Severe',
      value: data.dr_distribution.Severe || 0,
      color: 'bg-red-500',
      percentage: calculatePercentage(data.dr_distribution.Severe, data.stats.total_examinations)
    },
    {
      label: 'Proliferative DR',
      value: data.dr_distribution['Proliferative DR'] || 0,
      color: 'bg-red-700',
      percentage: calculatePercentage(
        data.dr_distribution['Proliferative DR'],
        data.stats.total_examinations
      )
    }
  ];

  console.log(data);

  return (
    <div className='space-y-8'>
      {/* header */}
      <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
        <CustomCard
          type='stats'
          title='Total Users'
          value={data.stats.total_users}
          icon={Users}
          gradient='bg-gradient-to-r from-blue-500 to-blue-600'
          growth={0}
          delay={0.1}
        />
        <CustomCard
          type='stats'
          title='Active Doctors'
          value={data.stats.total_doctors}
          icon={UserCheck}
          gradient='bg-gradient-to-r from-emerald-500 to-emerald-600'
          growth={0}
          delay={0.2}
        />
        <CustomCard
          type='stats'
          title='Patients'
          value={data.stats.total_patients}
          icon={Heart}
          gradient='bg-gradient-to-r from-purple-500 to-purple-600'
          growth={0}
          delay={0.3}
        />
        <CustomCard
          type='stats'
          title='Examinations'
          value={data.stats.total_examinations}
          icon={Activity}
          gradient='bg-gradient-to-r from-orange-500 to-orange-600'
          growth={0}
          delay={0.4}
        />
      </div>

      <ChartsSection
        drDistribution={drDistribution}
        totalCases={data.stats.total_examinations}
        monthlyExaminations={data.monthly_examinations}
      />
    </div>
  );
};

// Helper to calculate percentage for progress bars (avoid divide by zero)
function calculatePercentage(value: number | undefined, total: number): number {
  if (!value || total === 0) return 0;
  return Math.round((value / total) * 100);
}

interface ChartsSectionProperties {
  drDistribution: DrDistributionItem[];
  totalCases: number;
  monthlyExaminations: { month: string; examinations: number }[];
}

export function ChartsSection({
  drDistribution,
  totalCases,
  monthlyExaminations
}: ChartsSectionProperties) {
  return (
    <div className='grid grid-cols-1 gap-6 xl:grid-cols-3'>
      {/* Monthly Analytics */}
      <Card className='border-0 shadow-sm xl:col-span-2 dark:bg-gray-800'>
        <CardHeader className='pb-4'>
          <div className='flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0'>
            <div>
              <CardTitle className='text-base font-semibold text-gray-900 sm:text-lg dark:text-gray-100'>
                Monthly Analytics
              </CardTitle>
              <CardDescription className='text-sm text-gray-600 dark:text-gray-400'>
                Examination trends over time
              </CardDescription>
            </div>
            <MonthlyGrowth data={monthlyExaminations} />
          </div>
        </CardHeader>

        <CardContent>
          <div className='h-64 sm:h-72'>
            <ResponsiveContainer width='100%' height='100%'>
              <LineChart
                data={monthlyExaminations || []}
                margin={{ top: 20, right: 20, left: -10, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray='3 3'
                  className='stroke-gray-200 dark:stroke-gray-700'
                />
                <XAxis dataKey='month' className='text-xs' />
                <YAxis className='text-xs' />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgb(31, 41, 55)', // dark:gray-800
                    border: 'none',
                    borderRadius: '0.5rem',
                    color: '#fff'
                  }}
                  labelStyle={{ color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line
                  type='monotone'
                  dataKey='examinations'
                  stroke='#3b82f6'
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#3b82f6' }}
                  activeDot={{ r: 6, fill: '#2563eb' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* DR Distribution */}
      <Card className='border-0 bg-white shadow-sm dark:bg-gray-800'>
        <CardHeader className='pb-4'>
          <CardTitle className='text-base font-semibold text-gray-900 sm:text-lg dark:text-gray-100'>
            DR Distribution
          </CardTitle>
          <CardDescription className='text-sm text-gray-600 dark:text-gray-400'>
            Diabetic retinopathy severity levels
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          {drDistribution.map((item, index) => (
            <div key={index} className='space-y-2'>
              <div className='flex items-center justify-between text-sm'>
                <div className='flex items-center space-x-2'>
                  <div className={`h-3 w-3 rounded-full ${item.color} flex-shrink-0`} />
                  <span className='font-medium text-gray-700 dark:text-gray-300'>{item.label}</span>
                </div>
                <span className='font-semibold text-gray-900 dark:text-gray-100'>{item.value}</span>
              </div>
              <Progress value={item.percentage} className='h-2' />
            </div>
          ))}

          <div className='border-t border-gray-100 pt-4 dark:border-gray-700'>
            <div className='text-center'>
              <p className='text-xl font-bold text-gray-900 sm:text-2xl dark:text-gray-100'>
                {totalCases}
              </p>
              <p className='text-sm text-gray-600 dark:text-gray-400'>Total Cases</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

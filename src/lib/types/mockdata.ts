// src/data/mockdata.ts
export interface ChartDataItem {
  month: string;
  examinations: number;
  patients: number;
}

export interface SeverityDataItem {
  name: string;
  value: number;
  color: string;
}

export interface Stats {
  totalUsers: number;
  totalDoctors: number;
  totalPatients: number;
  totalExaminations: number;
  monthlyGrowth: number;
}

export const mockStats: Stats = {
  totalUsers: 1280,
  totalDoctors: 245,
  totalPatients: 920,
  totalExaminations: 3420,
  monthlyGrowth: 12
};

export const chartData: ChartDataItem[] = [
  { month: 'Jan', examinations: 45, patients: 32 },
  { month: 'Feb', examinations: 52, patients: 41 },
  { month: 'Mar', examinations: 48, patients: 38 },
  { month: 'Apr', examinations: 61, patients: 47 },
  { month: 'May', examinations: 55, patients: 43 },
  { month: 'Jun', examinations: 67, patients: 52 }
];

export const severityData: SeverityDataItem[] = [
  { name: 'No DR', value: 145, color: '#10b981' },
  { name: 'Mild', value: 89, color: '#f59e0b' },
  { name: 'Moderate', value: 34, color: '#ef4444' },
  { name: 'Severe', value: 15, color: '#dc2626' }
];

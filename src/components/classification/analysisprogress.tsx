import { Loader2 } from 'lucide-react';

import { Progress } from '@/components/ui/progress';

interface AnalysisProgressProperties {
  progress: number;
  model: string;
}

export default function AnalysisProgress({
  progress,
  model
}: Readonly<AnalysisProgressProperties>) {
  return (
    <div className='space-y-4 rounded border p-4'>
      <div className='flex items-center gap-2 text-lg font-semibold'>
        <Loader2 className='animate-spin' /> Analyzing Image
      </div>
      <div className='flex justify-between text-sm'>
        <span>Progress</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className='h-2' />
      <div className='text-sm text-gray-600'>Processing with {model} model...</div>
    </div>
  );
}

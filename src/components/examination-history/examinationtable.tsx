'use client';

import { Eye } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import { ExaminationRecord } from '../pages/history';

interface ExaminationTableProperties {
  readonly data: readonly ExaminationRecord[];
  readonly startIndex: number;
  readonly getSeverityColor: (severity: string) => string;
  readonly onViewDetails: (exam: ExaminationRecord) => void;
}

export function ExaminationTable({
  data,
  startIndex,
  getSeverityColor,
  onViewDetails
}: ExaminationTableProperties) {
  return (
    <div className='hidden overflow-x-auto lg:block'>
      <table className='w-full'>
        <thead>
          <tr className='border-b border-gray-200 bg-gray-800 text-white'>
            <th className='px-6 py-4 text-left font-medium'>#</th>
            <th className='px-6 py-4 text-left font-medium'>Doctor</th>
            <th className='px-6 py-4 text-left font-medium'>Patient</th>
            <th className='px-6 py-4 text-left font-medium'>Nurse</th>
            <th className='px-6 py-4 text-left font-medium'>Result</th>
            <th className='px-6 py-4 text-left font-medium'>Date</th>
            <th className='px-6 py-4 text-left font-medium'>Details</th>
          </tr>
        </thead>
        <tbody>
          {data.map((exam, index) => {
            const recordNumber = startIndex + index + 1;
            const { id, doctor_name, patient_name, user_name, result, created_at } = exam;

            return (
              <tr key={id} className='border-b border-gray-100 transition-colors hover:bg-gray-50'>
                <td className='px-6 py-4 text-sm font-medium'>{recordNumber}</td>
                <td className='px-6 py-4 text-sm font-medium text-gray-900'>{doctor_name}</td>
                <td className='px-6 py-4 text-sm text-gray-700'>{patient_name}</td>
                <td className='px-6 py-4 text-sm text-gray-700'>{user_name}</td>
                <td className='px-6 py-4'>
                  <Badge className={getSeverityColor(result)}>{result}</Badge>
                </td>
                <td className='px-6 py-4 text-sm text-gray-700'>{created_at}</td>
                <td className='px-6 py-4'>
                  <Button
                    size='sm'
                    onClick={() => {
                      onViewDetails(exam);
                    }}
                    className='bg-cyan-500 text-white hover:bg-cyan-600'
                  >
                    <Eye className='mr-1 h-4 w-4' />
                    View Details
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

import { Eye } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

import { type ExaminationRecord } from '../pages/history';

interface ExaminationMobileCardsProperties {
  readonly data: readonly ExaminationRecord[];
  readonly startIndex: number;
  readonly getSeverityColor: (severity: string) => string;
  readonly onViewDetails: (exam: ExaminationRecord) => void;
}

export function ExaminationMobileCards({
  data,
  startIndex,
  getSeverityColor,
  onViewDetails
}: ExaminationMobileCardsProperties) {
  return (
    <div className='space-y-4 p-4 lg:hidden'>
      {data.map((exam, index) => {
        const recordNumber = startIndex + index + 1;
        return (
          <Card key={exam.id} className='border border-gray-200'>
            <CardContent className='p-4'>
              <div className='space-y-3'>
                <div className='flex items-start justify-between'>
                  <div>
                    <p className='text-sm font-medium text-gray-900'>#{recordNumber}</p>
                    <p className='text-sm font-medium text-gray-700'>{exam.doctor_name}</p>
                  </div>
                  <Badge className={getSeverityColor(exam.result)}>{exam.result}</Badge>
                </div>

                <div className='grid grid-cols-2 gap-2 text-sm'>
                  <div>
                    <span className='text-gray-500'>Patient:</span>
                    <p className='font-medium text-gray-900'>{exam.patient_name}</p>
                  </div>
                  <div>
                    <span className='text-gray-500'>Nurse:</span>
                    <p className='font-medium text-gray-900'>{exam.user_name}</p>
                  </div>
                </div>

                <div className='flex items-center justify-between border-t pt-2'>
                  <span className='text-xs text-gray-500'>{exam.created_at}</span>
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
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

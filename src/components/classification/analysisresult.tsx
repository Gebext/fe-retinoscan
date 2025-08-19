import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';

const severityColorMap: Record<string, string> = {
  'No DR': 'bg-green-100 text-green-800',
  Mild: 'bg-yellow-100 text-yellow-800',
  Moderate: 'bg-orange-100 text-orange-800',
  Severe: 'bg-red-100 text-red-800'
};

const getSeverityColor = (severity: string): string =>
  severityColorMap[severity] ?? 'bg-gray-100 text-gray-800';

export interface AnalysisResult {
  readonly prediction: string;
  readonly confidence: number;
  readonly severity: string;
  readonly recommendations: readonly string[];
}

interface AnalysisResultsProperties {
  readonly result?: AnalysisResult;
  readonly isAnalyzing: boolean;
  readonly analysisProgress?: number;
  readonly selectedModel?: string;
}

export default function AnalysisResults({
  result,
  isAnalyzing,
  analysisProgress = 0,
  selectedModel = 'default'
}: AnalysisResultsProperties) {
  if (isAnalyzing) {
    return (
      <div className='space-y-6'>
        <Card className='border-0 shadow-sm'>
          <CardHeader>
            <CardTitle className='flex items-center text-lg'>
              <Loader2 className='mr-2 h-5 w-5 animate-spin' />
              Analyzing Image
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='space-y-2'>
              <div className='flex justify-between text-sm'>
                <span>Progress</span>
                <span>{Math.round(analysisProgress)}%</span>
              </div>
              <Progress value={analysisProgress} className='h-2' />
            </div>
            <div className='text-sm text-gray-600'>Processing with {selectedModel} model...</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (result) {
    return (
      <div className='space-y-6'>
        <Card className='border-0 shadow-sm'>
          <CardHeader>
            <CardTitle className='flex items-center text-lg'>
              <CheckCircle className='mr-2 h-5 w-5 text-green-600' />
              Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            {/* Prediction */}
            <div className='space-y-2'>
              <Label>Prediction</Label>
              <div className='rounded-lg bg-gray-50 p-3'>
                <p className='font-medium'>{result.prediction}</p>
              </div>
            </div>

            {/* Confidence & Severity */}
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label>Confidence</Label>
                <div className='text-2xl font-bold text-blue-600'>{result.confidence}%</div>
              </div>
              <div className='space-y-2'>
                <Label>Severity</Label>
                <Badge className={getSeverityColor(result.severity)}>{result.severity}</Badge>
              </div>
            </div>

            {/* Recommendations */}
            <div className='space-y-2'>
              <Label>Recommendations</Label>
              <div className='space-y-2'>
                {result.recommendations.map((rec) => (
                  <div key={rec} className='flex items-start space-x-2 text-sm'>
                    <AlertCircle className='mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500' />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className='flex flex-col space-y-2 border-t pt-4'>
              <Button variant='outline' size='sm'>
                Save Results
              </Button>
              <Button variant='outline' size='sm'>
                Generate Report
              </Button>
              <Button variant='outline' size='sm'>
                Schedule Follow-up
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <Card className='border-0 shadow-sm'>
        <CardHeader>
          <CardTitle className='text-lg'>Analysis Information</CardTitle>
        </CardHeader>
        <CardContent className='space-y-3 text-sm text-gray-600'>
          {[
            'Upload a retinal image to begin diabetic retinopathy detection',
            'Supported formats: JPG, PNG, TIFF',
            'Maximum file size: 10MB',
            'Analysis typically takes 2-5 seconds'
          ].map((info) => (
            <div key={info} className='flex items-start space-x-2'>
              <div className='mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500' />
              <p>{info}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

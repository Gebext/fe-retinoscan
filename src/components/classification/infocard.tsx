import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export default function InfoCard() {
  return (
    <Card className='border-0 shadow-sm'>
      <CardHeader>
        <CardTitle className='text-lg'>Analysis Information</CardTitle>
      </CardHeader>
      <CardContent className='space-y-3 text-sm text-gray-600'>
        <div className='flex items-start space-x-2'>
          <div className='mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500'></div>
          <p>Upload a retinal image to begin diabetic retinopathy detection</p>
        </div>
        <div className='flex items-start space-x-2'>
          <div className='mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500'></div>
          <p>Supported formats: JPG, PNG, TIFF</p>
        </div>
        <div className='flex items-start space-x-2'>
          <div className='mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500'></div>
          <p>Maximum file size: 10MB</p>
        </div>
        <div className='flex items-start space-x-2'>
          <div className='mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500'></div>
          <p>Analysis typically takes 2-5 seconds</p>
        </div>
      </CardContent>
    </Card>
  );
}

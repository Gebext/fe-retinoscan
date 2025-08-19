'use client';

import { useState } from 'react';

import { Camera, FileImage, Upload } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface FileUploaderProperties {
  readonly selectedFile: File | null;
  readonly previewUrl: string | null;
  readonly onFileSelect: (file: File, url: string) => void;
  readonly fileInputRef: React.RefObject<HTMLInputElement>;
  readonly videoRef: React.RefObject<HTMLVideoElement>;
  readonly canvasRef: React.RefObject<HTMLCanvasElement>;
}

export default function FileUploader({
  selectedFile,
  previewUrl,
  onFileSelect,
  fileInputRef,
  videoRef,
  canvasRef
}: FileUploaderProperties) {
  const [isCameraActive, setIsCameraActive] = useState(false);

  const handleBrowseClick = (): void => {
    // FIX: Use a non-null assertion as the ref will be attached when this is called.
    fileInputRef.current.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    // FIX: Use a more explicit check to remove the unnecessary optional chain.
    if (file?.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      onFileSelect(file, url);
    }
  };

  const startCamera = async (): Promise<void> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      // FIX: This check is a valid safeguard. Disable the overly aggressive lint rule.

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setIsCameraActive(false);
    }
  };

  const stopCamera = (): void => {
    const stream = videoRef?.current?.srcObject;
    if (stream instanceof MediaStream) {
      for (const track of stream.getTracks()) {
        track.stop();
      }
    }
    setIsCameraActive(false);
  };

  const captureImage = (): void => {
    // FIX: This check is a valid safeguard. Disable the overly aggressive lint rule.

    if (!canvasRef.current || !videoRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], 'captured-image.png', { type: 'image/png' });
      const url = URL.createObjectURL(blob);
      onFileSelect(file, url);
      stopCamera();
    }, 'image/png');
  };

  const fileSizeInMB = selectedFile ? (selectedFile.size / 1024 / 1024).toFixed(2) : '0.00';

  return (
    <Card className='border-0 shadow-sm'>
      <CardHeader>
        <CardTitle className='text-lg'>Image Upload</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* File Input */}
        <div className='flex flex-col gap-3 sm:flex-row'>
          <div className='flex-1'>
            <input
              ref={fileInputRef}
              type='file'
              accept='image/*'
              onChange={handleFileChange}
              className='hidden'
            />
            <div className='flex'>
              <input
                type='text'
                placeholder='Choose file'
                value={selectedFile?.name ?? ''}
                readOnly
                className='flex-1 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 px-3 py-2 text-sm'
              />
              <Button
                type='button'
                variant='outline'
                onClick={handleBrowseClick}
                className='rounded-l-none border-l-0'
              >
                Browse
              </Button>
            </div>
          </div>
          <Button
            type='button'
            variant='outline'
            onClick={startCamera}
            className='flex items-center space-x-2'
          >
            <Camera className='h-4 w-4' />
            <span>Camera</span>
          </Button>
        </div>

        {/* Camera View */}
        {isCameraActive && (
          <div className='space-y-3'>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className='mx-auto w-full max-w-md rounded-lg border'
            />
            <div className='flex justify-center gap-2'>
              <Button onClick={captureImage} className='bg-blue-600 hover:bg-blue-700'>
                <Camera className='mr-2 h-4 w-4' /> Capture
              </Button>
              <Button variant='outline' onClick={stopCamera}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Image Preview */}
        {previewUrl && !isCameraActive && (
          <div className='rounded-lg border-2 border-dashed border-gray-300 p-4'>
            <div className='flex flex-col items-center space-y-3'>
              <img
                src={previewUrl}
                alt='Preview'
                className='max-h-64 max-w-full rounded-lg shadow-sm'
              />
              <div className='flex items-center space-x-2 text-sm text-gray-600'>
                <FileImage className='h-4 w-4' />
                <span>{selectedFile?.name}</span>
                <span>({fileSizeInMB} MB)</span>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!previewUrl && !isCameraActive && (
          <div className='rounded-lg border-2 border-dashed border-gray-300 p-12'>
            <div className='text-center'>
              <Upload className='mx-auto mb-4 h-12 w-12 text-gray-400' />
              <p className='mb-2 text-gray-600'>No image selected</p>
              <p className='text-sm text-gray-500'>Choose a file or use camera to capture</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

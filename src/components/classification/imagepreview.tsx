import { FileImage } from 'lucide-react';

interface ImagePreviewProperties {
  readonly file: File | null;
  readonly previewUrl: string;
}

export default function ImagePreview({ file, previewUrl }: ImagePreviewProperties) {
  if (!previewUrl) return null;

  const fileName = file?.name ?? 'Unknown file';
  const fileSizeMB = ((file?.size ?? 0) / (1024 * 1024)).toFixed(2);

  return (
    <div className='rounded-lg border-2 border-dashed p-4'>
      <div className='flex flex-col items-center space-y-3'>
        <img src={previewUrl} alt={fileName} className='max-h-64 rounded-lg shadow-sm' />
        <div className='flex items-center gap-2 text-sm text-gray-600'>
          <FileImage className='h-4 w-4' />
          <span>{fileName}</span>
          <span>({fileSizeMB} MB)</span>
        </div>
      </div>
    </div>
  );
}

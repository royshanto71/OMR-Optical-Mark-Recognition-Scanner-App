'use client';
import { useRef, useState, type ChangeEvent } from 'react';
import { UploadCloud, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UploadStepProps {
  onUpload: (file: File) => void;
}

export function UploadStep({ onUpload }: UploadStepProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (['image/jpeg', 'image/png'].includes(file.type)) {
        setError(null);
        onUpload(file);
      } else {
        setError('Only image files (JPEG, PNG) are accepted.');
      }
    }
  };
  
  const handleLabelClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 sm:p-8 space-y-6 min-h-[400px]">
      <div
        onClick={handleLabelClick}
        onDrop={(e) => {
          e.preventDefault();
          const file = e.dataTransfer.files?.[0];
          if(file) onUpload(file);
        }}
        onDragOver={(e) => e.preventDefault()}
        className="w-full max-w-lg cursor-pointer rounded-lg border-2 border-dashed border-border p-12 transition-colors hover:border-primary/50 hover:bg-muted/50 flex flex-col items-center justify-center"
      >
        <UploadCloud className="h-16 w-16 text-muted-foreground" />
        <p className="mt-4 text-lg font-medium text-foreground">
          Click to upload or drag & drop
        </p>
        <p className="mt-1 text-sm text-muted-foreground">PNG or JPG supported</p>
      </div>
      <input
        ref={inputRef}
        id="file-upload"
        type="file"
        className="hidden"
        accept="image/png, image/jpeg"
        onChange={handleFileChange}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex items-center text-muted-foreground w-full max-w-lg">
        <div className="flex-grow border-t border-border"></div>
        <span className="flex-shrink mx-4 text-sm">OR</span>
        <div className="flex-grow border-t border-border"></div>
      </div>
      <Button size="lg" variant="outline">
        <Camera className="mr-2 h-5 w-5" />
        Use Camera
      </Button>
      <p className="text-xs text-muted-foreground max-w-sm pt-4">For best results, ensure good lighting and a flat surface. This feature is for demonstration.</p>
    </div>
  );
}

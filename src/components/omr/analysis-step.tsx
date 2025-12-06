'use client';

import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Loader2 } from 'lucide-react';

interface AnalysisStepProps {
  onComplete: () => void;
}

export function AnalysisStep({ onComplete }: AnalysisStepProps) {
  const [progress, setProgress] = useState(10);
  const analysisSteps = [
    "Uploading sheet...",
    "Detecting sheet boundaries...",
    "Deskewing and aligning image...",
    "Locating response bubbles...",
    "Analyzing filled marks...",
    "Comparing with answer key...",
    "Finalizing results...",
  ];
  const [currentStep, setCurrentStep] = useState(analysisSteps[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const newProgress = prev + Math.random() * 15;
        const stepIndex = Math.min(Math.floor(newProgress / (100 / analysisSteps.length)), analysisSteps.length - 1);
        setCurrentStep(analysisSteps[stepIndex]);
        return Math.min(newProgress, 100);
      });
    }, 400);

    return () => clearInterval(timer);
  }, [analysisSteps]);

  useEffect(() => {
    if (progress >= 100) {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 750);
      return () => clearTimeout(completeTimer);
    }
  }, [progress, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 space-y-6 min-h-[400px] max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold tracking-tight">Analyzing Your OMR Sheet</h2>
      <p className="text-muted-foreground">
        Our AI is processing the image. Please wait a moment.
      </p>
      <div className="w-full space-y-4">
        <Progress value={progress} className="w-full" />
        <div className="flex items-center justify-center text-sm text-muted-foreground min-h-[20px]">
            {progress < 100 && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <span>{currentStep}</span>
        </div>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { Check, X } from 'lucide-react';
import { type OMRSheetLayout, type Bubble as BubbleType } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type OmrSheetDisplayProps = {
  imageUrl: string;
  layout: OMRSheetLayout;
  detectedAnswers: Record<number, string>;
  answerKey: Record<number, string>;
};

type BubbleStatus = 'correct' | 'incorrect' | 'missed-correct-answer' | 'other';

function getBubbleStatus(bubble: BubbleType, detectedAnswers: Record<number, string>, answerKey: Record<number, string>): BubbleStatus {
  const questionNum = bubble.question;
  const studentAnswer = detectedAnswers[questionNum];
  const correctAnswer = answerKey[questionNum];

  const isSelected = studentAnswer === bubble.option;
  const isCorrectAnswer = correctAnswer === bubble.option;

  if (isSelected && isCorrectAnswer) {
    return 'correct';
  }
  if (isSelected && !isCorrectAnswer) {
    return 'incorrect';
  }
  if (!isSelected && isCorrectAnswer) {
    return 'missed-correct-answer';
  }
  return 'other';
}

export function OmrSheetDisplay({ imageUrl, layout, detectedAnswers, answerKey }: OmrSheetDisplayProps) {
  const imageWidth = layout.image.width;
  const imageHeight = layout.image.height;
  
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-2 sm:p-4">
        <div className="relative w-full mx-auto" style={{ maxWidth: imageWidth, aspectRatio: `${imageWidth}/${imageHeight}` }}>
          <Image
            src={imageUrl}
            alt="Scanned OMR Sheet"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain rounded-md select-none"
            data-ai-hint="omr sheet"
            priority
          />
          <div className="absolute top-0 left-0 w-full h-full">
            {layout.bubbles.map((bubble, index) => {
              const status = getBubbleStatus(bubble, detectedAnswers, answerKey);
              if (status === 'other') return null;

              const style: React.CSSProperties = {
                left: `${bubble.x}%`,
                top: `${bubble.y}%`,
                transform: 'translate(-50%, -50%)',
              };
              
              const bubbleSize = 'w-[2.2%] h-[1.6%]';

              return (
                <div key={index} className={cn("absolute flex items-center justify-center rounded-full", bubbleSize)} style={style}>
                  {status === 'correct' && (
                     <div className="w-full h-full rounded-full bg-green-500/30 border-2 border-green-600 flex items-center justify-center">
                        <Check className="w-2/3 h-2/3 text-white" strokeWidth={4} />
                     </div>
                  )}
                  {status === 'incorrect' && (
                     <div className="w-full h-full rounded-full bg-red-500/40 border-2 border-red-600 flex items-center justify-center">
                        <X className="w-2/3 h-2/3 text-white" strokeWidth={4} />
                     </div>
                  )}
                   {status === 'missed-correct-answer' && (
                     <div className="w-full h-full rounded-full border-2 border-dashed border-accent" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm">
            <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500/80 border border-green-700 flex items-center justify-center"><Check className="w-2.5 h-2.5 text-white" strokeWidth={3}/></div>
                <span>Correct</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500/80 border border-red-700 flex items-center justify-center"><X className="w-2.5 h-2.5 text-white" strokeWidth={3}/></div>
                <span>Incorrect</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-dashed border-accent"></div>
                <span>Correct Answer (Missed)</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

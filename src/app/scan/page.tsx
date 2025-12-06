'use client';

import { useState } from 'react';
import { UploadStep } from '@/components/omr/upload-step';
import { AnalysisStep } from '@/components/omr/analysis-step';
import { ResultsCard } from '@/components/omr/results-card';
import { OmrSheetDisplay } from '@/components/omr/omr-sheet-display';
import { FeedbackModal } from '@/components/omr/feedback-modal';
import { answerKey, detectedAnswers, omrLayout } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type ScanStep = 'upload' | 'analyzing' | 'results';

// Mock analysis results
const totalQuestions = Object.keys(answerKey).length;
let correctCount = 0;
let incorrectCount = 0;

// Re-calculate scores based on detected answers vs answer key
Object.keys(answerKey).forEach(qStr => {
    const questionNum = parseInt(qStr);
    if (detectedAnswers.hasOwnProperty(questionNum)) {
        if (answerKey[questionNum] === detectedAnswers[questionNum]) {
            correctCount++;
        } else {
            incorrectCount++;
        }
    }
});
const attemptedCount = Object.keys(detectedAnswers).length;
// This calculation of incorrectCount is more accurate: total attempted minus correct
incorrectCount = attemptedCount - correctCount;
const unattemptedCount = totalQuestions - attemptedCount;


export default function ScanPage() {
    const [step, setStep] = useState<ScanStep>('upload');
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);

    const handleUpload = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            if (typeof e.target?.result === 'string') {
                setUploadedImage(e.target.result);
                setStep('analyzing');
            }
        };
        reader.readAsDataURL(file);
    };

    const handleAnalysisComplete = () => {
        setStep('results');
    };

    const handleStartOver = () => {
        setUploadedImage(null);
        setStep('upload');
    };
    
    const allBubblesForFeedback = omrLayout.bubbles.map(bubble => {
        const isFilled = detectedAnswers[bubble.question] === bubble.option;
        return {
            x: bubble.x,
            y: bubble.y,
            radius: 5, // Mock radius for feedback data
            isFilled: isFilled
        };
    });

    return (
        <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
            {step !== 'upload' && (
                <div className="mb-6 flex justify-between items-center">
                    <Button variant="outline" onClick={handleStartOver}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Scan Another
                    </Button>
                     <Button variant="ghost" asChild>
                        <Link href="/">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Dashboard
                        </Link>
                    </Button>
                </div>
            )}
            
            {step === 'upload' && (
                 <>
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold tracking-tight">Scan New OMR Sheet</h1>
                        <p className="text-muted-foreground mt-2">Upload an image of the sheet to begin analysis.</p>
                    </div>
                    <UploadStep onUpload={handleUpload} />
                </>
            )}

            {step === 'analyzing' && <AnalysisStep onComplete={handleAnalysisComplete} />}

            {step === 'results' && uploadedImage && (
                <>
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold tracking-tight">Analysis Complete</h1>
                        <p className="text-muted-foreground mt-2">Here are the results of the OMR sheet scan.</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2">
                            <OmrSheetDisplay
                                imageUrl={uploadedImage}
                                layout={omrLayout}
                                detectedAnswers={detectedAnswers}
                                answerKey={answerKey}
                            />
                        </div>
                        <div className="lg:col-span-1">
                            <ResultsCard
                                score={correctCount}
                                correct={correctCount}
                                incorrect={incorrectCount}
                                unattempted={unattemptedCount}
                                total={totalQuestions}
                                onImproveAccuracy={() => setFeedbackModalOpen(true)}
                            />
                        </div>
                    </div>
                    {feedbackModalOpen && (
                        <FeedbackModal
                            open={feedbackModalOpen}
                            onOpenChange={setFeedbackModalOpen}
                            omrSheetImage={uploadedImage}
                            bubbleCoordinates={allBubblesForFeedback}
                        />
                    )}
                </>
            )}

            {step === 'upload' && (
                 <div className="text-center mt-8">
                    <Button variant="ghost" asChild>
                        <Link href="/">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Dashboard
                        </Link>
                    </Button>
                </div>
            )}
        </div>
    );
}

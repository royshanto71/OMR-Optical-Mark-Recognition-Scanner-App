import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, XCircle, AlertCircle, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

type ResultsCardProps = {
    score: number;
    correct: number;
    incorrect: number;
    unattempted: number;
    total: number;
    onImproveAccuracy: () => void;
};

export function ResultsCard({ score, correct, incorrect, unattempted, total, onImproveAccuracy }: ResultsCardProps) {
    const scorePercentage = total > 0 ? Math.round((score / total) * 100) : 0;
    
    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Scan Results</CardTitle>
                <CardDescription>A detailed breakdown of the OMR sheet analysis.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="flex items-center justify-center space-x-4 rounded-md border p-4">
                    <div className="flex-shrink-0">
                        <TrendingUp className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">Total Score</p>
                        <p className="text-sm text-muted-foreground">
                            You scored {score} out of {total}.
                        </p>
                    </div>
                    <div className="text-3xl font-bold">{scorePercentage}%</div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-green-100/50 dark:bg-green-900/30 rounded-lg">
                        <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
                        <p className="text-2xl font-bold">{correct}</p>
                        <p className="text-xs text-muted-foreground">Correct</p>
                    </div>
                     <div className="p-3 bg-red-100/50 dark:bg-red-900/30 rounded-lg">
                        <XCircle className="h-6 w-6 text-destructive mx-auto mb-2" />
                        <p className="text-2xl font-bold">{incorrect}</p>
                        <p className="text-xs text-muted-foreground">Incorrect</p>
                    </div>
                     <div className="p-3 bg-gray-100 dark:bg-gray-800/50 rounded-lg">
                        <AlertCircle className="h-6 w-6 text-muted-foreground mx-auto mb-2" />
                        <p className="text-2xl font-bold">{unattempted}</p>
                        <p className="text-xs text-muted-foreground">Unattempted</p>
                    </div>
                </div>

                <div className="p-4 bg-muted/50 rounded-lg text-center">
                    <h4 className="font-semibold text-sm mb-2">Improve bubble detection</h4>
                    <p className="text-xs text-muted-foreground mb-3">Is something wrong? Help our AI get smarter by providing feedback on the scan accuracy.</p>
                    <Button onClick={onImproveAccuracy} size="sm" variant="secondary">Give Feedback</Button>
                </div>
            </CardContent>
        </Card>
    );
}

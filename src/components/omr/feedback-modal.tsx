"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitFeedback, type FormState } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, CheckCircle } from "lucide-react";

type FeedbackModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  omrSheetImage: string;
  bubbleCoordinates: { x: number; y: number; radius: number; isFilled: boolean; }[];
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit Feedback"}
    </Button>
  );
}

export function FeedbackModal({ open, onOpenChange, omrSheetImage, bubbleCoordinates }: FeedbackModalProps) {
  const { toast } = useToast();
  
  const initialState: FormState = { message: "" };
  const [state, formAction] = useFormState(submitFeedback, initialState);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (state.message && !state.issues) {
      setShowSuccess(true);
      toast({
        title: "AI Feedback Received!",
        description: (
          <div>
            <p className="font-bold">Thank you for your feedback! Here are the AI's suggestions:</p>
            <p className="mt-2 text-sm">{state.message}</p>
          </div>
        ),
        duration: 8000,
      });
      // Close modal after a short delay to allow user to see success state
      const timer = setTimeout(() => {
        onOpenChange(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
    if (state.message && state.issues) {
      toast({
        variant: 'destructive',
        title: 'Error Submitting Feedback',
        description: state.issues.join(' '),
      });
    }
  }, [state, onOpenChange, toast]);
  
  // Reset success state when modal is closed
  useEffect(() => {
    if (!open) {
      // Use timeout to prevent flicker when closing
      setTimeout(() => setShowSuccess(false), 300);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {showSuccess ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold">Feedback Submitted!</h3>
            <p className="text-muted-foreground mt-2 text-sm">Thank you for helping us improve. The AI's suggestions have been logged.</p>
             <Button variant="outline" className="mt-6" onClick={() => onOpenChange(false)}>Close</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Improve Detection Accuracy</DialogTitle>
              <DialogDescription>
                Provide feedback on what was not detected correctly. This will help train our AI model.
              </DialogDescription>
            </DialogHeader>
            <form action={formAction} className="grid gap-4 pt-4">
              <div className="grid w-full gap-2">
                <Label htmlFor="userFeedback">Your Feedback</Label>
                <Textarea
                  id="userFeedback"
                  name="userFeedback"
                  placeholder="e.g., 'Question 5 was marked as unfilled but it was filled.' 'The sheet edges were not detected correctly.'"
                  required
                  minLength={10}
                />
                {state.issues && state.issues.length > 0 && (
                    <p className="text-sm text-destructive">{state.issues[0]}</p>
                )}
              </div>
              <input type="hidden" name="omrSheetImage" value={omrSheetImage} />
              <input type="hidden" name="bubbleCoordinates" value={JSON.stringify(bubbleCoordinates)} />
              
              <DialogFooter>
                <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>Cancel</Button>
                <SubmitButton />
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

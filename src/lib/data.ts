export type Bubble = {
  question: number;
  option: 'A' | 'B' | 'C' | 'D';
  // Coordinates as percentages of image width/height
  x: number;
  y: number;
};

export type OMRSheetLayout = {
  id: string;
  name: string;
  bubbles: Bubble[];
  image: {
    id: string;
    width: number;
    height: number;
  };
};

// This represents the ground truth
export const answerKey: Record<number, string> = {
  1: 'A', 2: 'C', 3: 'D', 4: 'B', 5: 'A',
  6: 'C', 7: 'B', 8: 'D', 9: 'A', 10: 'B',
};

// This represents a student's filled answers, as detected by the "scan"
export const detectedAnswers: Record<number, string> = {
  1: 'A',  // Correct
  2: 'B',  // Incorrect
  3: 'D',  // Correct
  4: 'B',  // Correct
  5: 'A',  // Correct
  // 6 is unattempted
  7: 'C',  // Incorrect
  8: 'D',  // Correct
  9: 'B',  // Incorrect
  10: 'B', // Correct
};

// For simplicity, we'll define a single OMR sheet layout with 10 questions.
export const omrLayout: OMRSheetLayout = {
  id: 'basic-10-questions',
  name: 'Basic 10-Question OMR Sheet',
  image: {
    id: 'omr-sheet-1',
    width: 800,
    height: 1100,
  },
  bubbles: [
    { question: 1, option: 'A', x: 20, y: 15 }, { question: 1, option: 'B', x: 25, y: 15 }, { question: 1, option: 'C', x: 30, y: 15 }, { question: 1, option: 'D', x: 35, y: 15 },
    { question: 2, option: 'A', x: 20, y: 20 }, { question: 2, option: 'B', x: 25, y: 20 }, { question: 2, option: 'C', x: 30, y: 20 }, { question: 2, option: 'D', x: 35, y: 20 },
    { question: 3, option: 'A', x: 20, y: 25 }, { question: 3, option: 'B', x: 25, y: 25 }, { question: 3, option: 'C', x: 30, y: 25 }, { question: 3, option: 'D', x: 35, y: 25 },
    { question: 4, option: 'A', x: 20, y: 30 }, { question: 4, option: 'B', x: 25, y: 30 }, { question: 4, option: 'C', x: 30, y: 30 }, { question: 4, option: 'D', x: 35, y: 30 },
    { question: 5, option: 'A', x: 20, y: 35 }, { question: 5, option: 'B', x: 25, y: 35 }, { question: 5, option: 'C', x: 30, y: 35 }, { question: 5, option: 'D', x: 35, y: 35 },
    { question: 6, option: 'A', x: 60, y: 15 }, { question: 6, option: 'B', x: 65, y: 15 }, { question: 6, option: 'C', x: 70, y: 15 }, { question: 6, option: 'D', x: 75, y: 15 },
    { question: 7, option: 'A', x: 60, y: 20 }, { question: 7, option: 'B', x: 65, y: 20 }, { question: 7, option: 'C', x: 70, y: 20 }, { question: 7, option: 'D', x: 75, y: 20 },
    { question: 8, option: 'A', x: 60, y: 25 }, { question: 8, option: 'B', x: 65, y: 25 }, { question: 8, option: 'C', x: 70, y: 25 }, { question: 8, option: 'D', x: 75, y: 25 },
    { question: 9, option: 'A', x: 60, y: 30 }, { question: 9, option: 'B', x: 65, y: 30 }, { question: 9, option: 'C', x: 70, y: 30 }, { question: 9, option: 'D', x: 75, y: 30 },
    { question: 10, option: 'A', x: 60, y: 35 }, { question: 10, option: 'B', x: 65, y: 35 }, { question: 10, option: 'C', x: 70, y: 35 }, { question: 10, option: 'D', x: 75, y: 35 },
  ],
};

export type RecentScan = {
    id: string;
    studentName: string;
    testName: string;
    score: string;
    date: string;
    status: 'Graded' | 'Pending';
}

export const recentScans: RecentScan[] = [
    { id: '1', studentName: 'Alex Johnson', testName: 'Biology Midterm', score: '8/10', date: '2024-07-28', status: 'Graded' },
    { id: '2', studentName: 'Maria Garcia', testName: 'Physics Quiz 3', score: '9/10', date: '2024-07-27', status: 'Graded' },
    { id: '3', studentName: 'James Smith', testName: 'Chemistry Final', score: '6/10', date: '2024-07-26', status: 'Graded' },
    { id: '4', studentName: 'Patricia Williams', testName: 'Algebra I Test', score: '10/10', date: '2024-07-25', status: 'Graded' },
];

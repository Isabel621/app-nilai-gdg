import type { Student, Subject, Grade } from './types';

const students: Student[] = [
  { id: 's1', name: 'Alice Johnson' },
  { id: 's2', name: 'Bob Williams' },
  { id: 's3', name: 'Charlie Brown' },
  { id: 's4', name: 'Diana Miller' },
];

const subjects: Subject[] = [
  { id: 'subj1', name: 'Mathematics' },
  { id: 'subj2', name: 'History' },
  { id: 'subj3', name: 'Science' },
];

const grades: Grade[] = [
  // Math grades
  { id: 'g1', studentId: 's1', subjectId: 'subj1', grade: 85 },
  { id: 'g2', studentId: 's2', subjectId: 'subj1', grade: 92 },
  { id: 'g3', studentId: 's3', subjectId: 'subj1', grade: 78 },
  { id: 'g4', studentId: 's4', subjectId: 'subj1', grade: 88 },
  // History grades
  { id: 'g5', studentId: 's1', subjectId: 'subj2', grade: 90 },
  { id: 'g6', studentId: 's2', subjectId: 'subj2', grade: 81 },
  { id: 'g7', studentId: 's3', subjectId: 'subj2', grade: 95 },
  // Science grades for s1 and s4
  { id: 'g8', studentId: 's1', subjectId: 'subj3', grade: 76 },
  { id: 'g9', studentId: 's4', subjectId: 'subj3', grade: 91 },
];

export const initialData = {
  students,
  subjects,
  grades,
};

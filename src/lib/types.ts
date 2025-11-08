export interface Student {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  name: string;
}

export interface Grade {
  id: string;
  studentId: string;
  subjectId: string;
  grade: number | null;
}

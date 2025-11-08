"use client";

import React, { createContext, useContext, ReactNode } from 'react';
import type { Student, Subject, Grade } from './types';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { initialData } from './data';

interface GradeCentralContextType {
  students: Student[];
  subjects: Subject[];
  grades: Grade[];
  setStudents: (students: Student[] | ((s: Student[]) => Student[])) => void;
  setSubjects: (subjects: Subject[] | ((s: Subject[]) => Subject[])) => void;
  setGrades: (grades: Grade[] | ((g: Grade[]) => Grade[])) => void;
  loading: boolean;
  addStudent: (name: string) => void;
  updateStudent: (id: string, name: string) => void;
  deleteStudent: (id: string) => void;
  addSubject: (name: string) => void;
  updateSubject: (id: string, name: string) => void;
  deleteSubject: (id:string) => void;
  updateGrade: (studentId: string, subjectId: string, grade: number | null) => void;
}

const GradeCentralContext = createContext<GradeCentralContextType | undefined>(undefined);

export const GradeCentralProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents, studentsLoading] = useLocalStorage<Student[]>('gradecentral-students', initialData.students);
  const [subjects, setSubjects, subjectsLoading] = useLocalStorage<Subject[]>('gradecentral-subjects', initialData.subjects);
  const [grades, setGrades, gradesLoading] = useLocalStorage<Grade[]>('gradecentral-grades', initialData.grades);
  
  const loading = studentsLoading || subjectsLoading || gradesLoading;

  const addStudent = (name: string) => {
    const newStudent: Student = { id: crypto.randomUUID(), name };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id: string, name: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, name } : s));
  };
  
  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    setGrades(prev => prev.filter(g => g.studentId !== id));
  };

  const addSubject = (name: string) => {
    const newSubject: Subject = { id: crypto.randomUUID(), name };
    setSubjects(prev => [...prev, newSubject]);
  };

  const updateSubject = (id: string, name: string) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, name } : s));
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    setGrades(prev => prev.filter(g => g.subjectId !== id));
  };
  
  const updateGrade = (studentId: string, subjectId: string, grade: number | null) => {
    setGrades(prev => {
        const existingGrade = prev.find(g => g.studentId === studentId && g.subjectId === subjectId);
        if (existingGrade) {
            return prev.map(g => g.id === existingGrade.id ? { ...g, grade } : g);
        } else {
            const newGrade: Grade = { id: crypto.randomUUID(), studentId, subjectId, grade };
            return [...prev, newGrade];
        }
    });
  };

  return (
    <GradeCentralContext.Provider value={{ 
        students, setStudents,
        subjects, setSubjects,
        grades, setGrades,
        loading,
        addStudent, updateStudent, deleteStudent,
        addSubject, updateSubject, deleteSubject,
        updateGrade
    }}>
      {children}
    </GradeCentralContext.Provider>
  );
};

export const useGradeCentral = () => {
  const context = useContext(GradeCentralContext);
  if (context === undefined) {
    throw new Error('useGradeCentral must be used within a GradeCentralProvider');
  }
  return context;
};

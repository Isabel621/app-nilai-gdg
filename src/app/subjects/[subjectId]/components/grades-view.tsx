"use client";

import React from 'react';
import { useGradeCentral } from '@/lib/store';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Users, ClipboardList } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface GradesViewProps {
  subjectId: string;
}

export function GradesView({ subjectId }: GradesViewProps) {
  const { subjects, students, grades, updateGrade, loading } = useGradeCentral();

  const subject = React.useMemo(() => subjects.find(s => s.id === subjectId), [subjects, subjectId]);

  const subjectGrades = React.useMemo(() => {
    const validGrades = grades.filter(g => g.subjectId === subjectId && g.grade !== null && g.grade >= 0);
    const total = validGrades.reduce((acc, curr) => acc + (curr.grade ?? 0), 0);
    return {
      average: validGrades.length > 0 ? (total / validGrades.length) : null,
      count: validGrades.length,
    };
  }, [grades, subjectId]);
  
  const handleGradeChange = (studentId: string, value: string) => {
    const grade = value === '' ? null : parseInt(value, 10);
    if (value === '' || (!isNaN(grade) && grade >= 0 && grade <= 100)) {
        updateGrade(studentId, subjectId, grade);
    }
  };

  if (loading) {
    return <GradesSkeleton />;
  }

  if (!subject) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Subject Not Found</CardTitle>
            </CardHeader>
            <CardContent>
                <p>The subject you are looking for does not exist.</p>
                <Button variant="link" asChild className="p-0 mt-4">
                    <Link href="/subjects">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Go back to subjects
                    </Link>
                </Button>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <Button variant="ghost" size="sm" asChild className="-ml-3 mb-2">
                    <Link href="/subjects">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Subjects
                    </Link>
                </Button>
                <CardTitle>{subject.name} - Grades</CardTitle>
                <CardDescription>Enter and view grades for each student in this subject.</CardDescription>
            </div>
            {subjectGrades.average !== null && (
                <div className="text-right">
                    <p className="text-sm text-muted-foreground">Subject Average</p>
                    <p className="text-3xl font-bold text-primary">{subjectGrades.average.toFixed(2)}</p>
                </div>
            )}
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student Name</TableHead>
              <TableHead className="w-[120px] text-right">Grade (%)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.length > 0 ? (
                students.map(student => {
                    const grade = grades.find(g => g.studentId === student.id && g.subjectId === subjectId);
                    return (
                        <TableRow key={student.id}>
                            <TableCell className="font-medium">{student.name}</TableCell>
                            <TableCell>
                                <Input
                                    type="number"
                                    min="0"
                                    max="100"
                                    placeholder="N/A"
                                    defaultValue={grade?.grade ?? ''}
                                    onBlur={(e) => handleGradeChange(student.id, e.target.value)}
                                    className="text-right"
                                />
                            </TableCell>
                        </TableRow>
                    );
                })
            ) : (
                <TableRow>
                  <TableCell colSpan={2} className="h-24 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                        <Users className="h-8 w-8" />
                        <p>No students found.</p>
                        <p className="text-xs">Add students in the 'Students' section to assign grades.</p>
                    </div>
                  </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        <ClipboardList className="mr-2 h-4 w-4" />
        {subjectGrades.count} out of {students.length} students have been graded.
      </CardFooter>
    </Card>
  );
}

function GradesSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-4 w-32 mb-2" />
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-3/4 mt-2" />
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
            <CardFooter>
                <Skeleton className="h-4 w-48" />
            </CardFooter>
        </Card>
    )
}

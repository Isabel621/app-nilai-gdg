"use client";

import React from 'react';
import { useGradeCentral } from '@/lib/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Users } from 'lucide-react';

export function DashboardView() {
  const { students, grades, loading } = useGradeCentral();

  const summaryData = React.useMemo(() => {
    return students.map(student => {
      const studentGrades = grades.filter(g => g.studentId === student.id && g.grade !== null);
      const total = studentGrades.reduce((acc, curr) => acc + (curr.grade ?? 0), 0);
      const average = studentGrades.length > 0 ? (total / studentGrades.length) : null;
      return {
        studentId: student.id,
        studentName: student.name,
        averageGrade: average,
        subjectsGraded: studentGrades.length,
      };
    });
  }, [students, grades]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Overall Averages</CardTitle>
        <CardDescription>A summary of each student's average grade across all subjects.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student Name</TableHead>
              <TableHead className="text-right">Average Grade</TableHead>
              <TableHead className="text-right">Subjects Graded</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {summaryData.length > 0 ? (
                summaryData.map(data => (
                <TableRow key={data.studentId}>
                  <TableCell className="font-medium">{data.studentName}</TableCell>
                  <TableCell className="text-right">
                    {data.averageGrade !== null ? data.averageGrade.toFixed(2) : 'N/A'}
                  </TableCell>
                  <TableCell className="text-right">{data.subjectsGraded}</TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center">
                        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                            <Users className="h-8 w-8" />
                            <p>No students found.</p>
                            <p className="text-xs">Add students in the 'Students' section to see their averages here.</p>
                        </div>
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}


function DashboardSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </CardContent>
        </Card>
    )
}

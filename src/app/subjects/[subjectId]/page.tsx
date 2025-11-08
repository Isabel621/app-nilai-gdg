import { GradesView } from './components/grades-view';

export default function SubjectGradesPage({ params }: { params: { subjectId: string } }) {
  return <GradesView subjectId={params.subjectId} />;
}

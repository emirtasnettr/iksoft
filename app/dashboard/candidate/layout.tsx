import CandidateEvaluationGate from '@/components/candidate-evaluation-gate';

export default function CandidateDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CandidateEvaluationGate>{children}</CandidateEvaluationGate>;
}


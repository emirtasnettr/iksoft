import React from 'react';

export type ApplicationStatus =
  | 'NEW_APPLICATION'
  | 'EVALUATION'
  | 'APPROVED'
  | 'REJECTED'
  | 'UPDATE_REQUIRED'
  | string;

const labelMap: Record<string, string> = {
  NEW_APPLICATION: 'Yeni Başvuru',
  EVALUATION: 'Değerlendirme',
  APPROVED: 'Onaylandı',
  REJECTED: 'Reddedildi',
  UPDATE_REQUIRED: 'Güncelleme Gerekli',
};

function getStyles(status: string) {
  switch (status) {
    case 'NEW_APPLICATION':
      return {
        dot: 'bg-brand',
        cls: 'border-brand/25 bg-brand/10 text-brand',
      };
    case 'EVALUATION':
      return {
        dot: 'bg-amber-500',
        cls: 'border-amber-200 bg-amber-50 text-amber-800',
      };
    case 'APPROVED':
      return {
        dot: 'bg-emerald-600',
        cls: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      };
    case 'REJECTED':
      return {
        dot: 'bg-rose-600',
        cls: 'border-rose-200 bg-rose-50 text-rose-800',
      };
    case 'UPDATE_REQUIRED':
      return {
        dot: 'bg-orange-600',
        cls: 'border-orange-200 bg-orange-50 text-orange-800',
      };
    default:
      return {
        dot: 'bg-gray-400',
        cls: 'border-gray-200 bg-gray-50 text-gray-700',
      };
  }
}

export default function StatusBadge({ status }: { status: ApplicationStatus | null | undefined }) {
  const s = status || 'NEW_APPLICATION';
  const { dot, cls } = getStyles(s);
  const label = labelMap[s] || s;

  return (
    <span
      className={[
        'inline-flex items-center gap-2',
        'min-w-0 max-w-full',
        'px-3 py-1.5',
        'rounded-full border',
        'text-xs font-semibold',
        'whitespace-nowrap',
        'leading-none',
        cls,
      ].join(' ')}
      title={label}
    >
      <span className={['h-2 w-2 rounded-full', dot].join(' ')} aria-hidden="true" />
      <span className="min-w-0 truncate">{label}</span>
    </span>
  );
}


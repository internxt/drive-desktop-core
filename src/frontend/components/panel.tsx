import type { ReactNode } from 'react';

type Props = {
  variant?: 'neutral' | 'highlighted';
  className?: string;
  children: ReactNode;
};

const variants = {
  neutral: 'border-gray-20 bg-gray-5',
  highlighted: 'border-primary/50 bg-primary/10',
};

export function Panel({ variant = 'neutral', className = '', children }: Readonly<Props>) {
  return <div className={`rounded-2xl border ${variants[variant]} ${className}`}>{children}</div>;
}

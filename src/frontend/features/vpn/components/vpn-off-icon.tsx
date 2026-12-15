import { Globe } from '@phosphor-icons/react';

type Props = {
  size: number;
};

export function VpnOffIcon({ size }: Readonly<Props>) {
  return (
    <span className="relative inline-flex">
      <Globe size={size} />
      <svg className="absolute inset-0" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

import { Circle } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  trailing?: ReactNode;
};

export function ActiveStatusTitle({ title, trailing }: Readonly<Props>) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="text-green shrink-0">
        <Circle size={14} weight="fill" />
      </span>
      <h1 className="whitespace-nowrap font-semibold text-gray-100">{title}</h1>
      {trailing}
    </div>
  );
}

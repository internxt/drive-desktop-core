import type { ReactNode } from 'react';

type Props = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
};

export function IconHeader({ icon, title, children }: Readonly<Props>) {
  return (
    <div className="flex items-start gap-4">
      <div className="border-gray-20 bg-gray-5 text-gray-70 grid h-14 w-14 shrink-0 place-items-center rounded-xl border">{icon}</div>
      <div>
        <h1 className="text-xl font-semibold text-gray-100">{title}</h1>
        <p className="text-gray-70 mt-2 max-w-[700px] text-[15px] leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

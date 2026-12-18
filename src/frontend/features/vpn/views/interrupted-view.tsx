import { Warning } from '@phosphor-icons/react';

import { Button } from '@/frontend/components/button';
import { IconHeader } from '@/frontend/components/icon-header';
import type { LocalContextProps } from '@/frontend/frontend.types';

type Props = {
  translate: LocalContextProps['translate'];
  onRetry: () => void;
  onViewIssues: () => void;
  onContactSupport: () => void;
};

export function InterruptedView({ translate, onRetry, onViewIssues, onContactSupport }: Readonly<Props>) {
  return (
    <section className="flex h-full w-full flex-col overflow-auto px-5 py-9" role="alert">
      <IconHeader icon={<Warning size={24} className="text-red" />} title={translate('vpn.interruptedView.title')}>
        {translate('vpn.interruptedView.description')}
      </IconHeader>
      <div className="mt-6 flex justify-end">
        <Button size="xl" onClick={onRetry} className="hover:cursor-pointer">
          {translate('vpn.interruptedView.retry')}
        </Button>
      </div>
      <div className="mt-5 flex items-center gap-5 text-sm font-semibold">
        <button type="button" onClick={onViewIssues} className="text-primary hover:cursor-pointer">
          {translate('vpn.interruptedView.viewIssues')}
        </button>
        <button type="button" onClick={onContactSupport} className="text-primary hover:cursor-pointer">
          {translate('vpn.interruptedView.contactSupport')}
        </button>
      </div>
    </section>
  );
}

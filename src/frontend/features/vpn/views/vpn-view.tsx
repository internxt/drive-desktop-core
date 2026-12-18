import type { UserAvailableProducts } from '@/backend/features/payments/payments.types';
import { SectionSpinner } from '@/frontend/components/section-spinner';
import type { LocalContextProps } from '@/frontend/frontend.types';

import type { UseVpnResult } from '../vpn.types';
import { LockedView } from './locked-view';

type Props = {
  vpn: UseVpnResult;
  availableProducts?: UserAvailableProducts;
  useTranslationContext: () => LocalContextProps;
  onUpgradePlan: () => void;
  onComparePlans: () => void;
};

export function VpnView({ vpn, availableProducts, useTranslationContext, onUpgradePlan, onComparePlans }: Readonly<Props>) {
  const { translate } = useTranslationContext();

  if (!availableProducts?.vpn) {
    return <LockedView translate={translate} onUpgradePlan={onUpgradePlan} onComparePlans={onComparePlans} />;
  }

  if (vpn.isLoadingInitialStatus) return <SectionSpinner />;

  return null;
}

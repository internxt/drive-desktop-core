import type { UserAvailableProducts } from '@/backend/features/payments/payments.types';
import { SectionSpinner } from '@/frontend/components/section-spinner';
import type { LocalContextProps } from '@/frontend/frontend.types';

import type { UseVpnResult } from '../vpn.types';
import { ConnectedView } from './connected-view';
import { DisconnectedView } from './disconnected-view';
import { InterruptedView } from './interrupted-view';
import { LockedView } from './locked-view';

type Props = {
  vpn: UseVpnResult;
  availableProducts?: UserAvailableProducts;
  useTranslationContext: () => LocalContextProps;
  onUpgradePlan: () => void;
  onComparePlans: () => void;
  onViewIssues: () => void;
  onContactSupport: () => void;
};

export function VpnView({
  vpn,
  availableProducts,
  useTranslationContext,
  onUpgradePlan,
  onComparePlans,
  onViewIssues,
  onContactSupport,
}: Readonly<Props>) {
  const { translate, language } = useTranslationContext();

  if (!availableProducts?.vpn) {
    return <LockedView translate={translate} onUpgradePlan={onUpgradePlan} onComparePlans={onComparePlans} />;
  }

  if (vpn.isLoadingInitialStatus) return <SectionSpinner />;

  const { status } = vpn;
  if (status.status === 'interrupted') {
    return (
      <InterruptedView
        translate={translate}
        onRetry={() => void vpn.connect()}
        onViewIssues={onViewIssues}
        onContactSupport={onContactSupport}
      />
    );
  }

  if (status.status === 'connected') {
    return (
      <ConnectedView
        status={status}
        locations={vpn.locations}
        switchingLocation={vpn.switchingLocation}
        translate={translate}
        language={language}
        onSelectLocation={(location) => void vpn.selectLocation(location)}
        onDisconnect={() => void vpn.disconnect()}
      />
    );
  }

  return (
    <DisconnectedView
      locations={vpn.locations}
      selectedLocation={vpn.selectedLocation}
      isConnecting={status.status === 'connecting'}
      translate={translate}
      language={language}
      onSelectLocation={(location) => void vpn.selectLocation(location)}
      onConnect={() => void vpn.connect()}
    />
  );
}

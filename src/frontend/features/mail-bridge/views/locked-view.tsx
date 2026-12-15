import { LockedFeatureView } from '@/frontend/components/locked-feature-view';
import type { LocalContextProps } from '@/frontend/frontend.types';

import { CloudIcon } from '../icons/cloud-icon';
import { EnvelopeSimpleIcon } from '../icons/envelope-simple-icon';
import { LockIcon } from '../icons/lock-icon';
import { LockedKeyIcon } from '../icons/locked-key-icon';

type Props = {
  useTranslationContext: () => LocalContextProps;
  onUpgradePlan: () => void;
  onComparePlans: () => void;
};

export function LockedView({ useTranslationContext, onUpgradePlan, onComparePlans }: Readonly<Props>) {
  const { translate } = useTranslationContext();
  const iconsSize = 18;
  return (
    <LockedFeatureView
      icon={<LockedKeyIcon size={22} />}
      title={translate('mailBridge.lockedView.title')}
      description={translate('mailBridge.lockedView.description')}
      features={[
        {
          icon: <EnvelopeSimpleIcon size={iconsSize} />,
          title: translate('mailBridge.lockedView.features.anyClient.title'),
          description: translate('mailBridge.lockedView.features.anyClient.description'),
        },
        {
          icon: <LockIcon size={iconsSize} />,
          title: translate('mailBridge.lockedView.features.localDecryption.title'),
          description: translate('mailBridge.lockedView.features.localDecryption.description'),
        },
        {
          icon: <CloudIcon size={iconsSize} />,
          title: translate('mailBridge.lockedView.features.sameAccount.title'),
          description: translate('mailBridge.lockedView.features.sameAccount.description'),
        },
      ]}
      upgradePlanLabel={translate('mailBridge.lockedView.upgradePlan')}
      comparePlansLabel={translate('mailBridge.lockedView.comparePlans')}
      onUpgradePlan={onUpgradePlan}
      onComparePlans={onComparePlans}
    />
  );
}

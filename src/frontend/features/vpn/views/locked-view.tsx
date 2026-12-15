import { Desktop, EyeSlash, Globe, MapPin } from '@phosphor-icons/react';

import { LockedFeatureView } from '@/frontend/components/locked-feature-view';
import type { LocalContextProps } from '@/frontend/frontend.types';

type Props = {
  translate: LocalContextProps['translate'];
  onUpgradePlan: () => void;
  onComparePlans: () => void;
};

export function LockedView({ translate, onUpgradePlan, onComparePlans }: Readonly<Props>) {
  const iconsSize = 18;
  return (
    <LockedFeatureView
      icon={<Globe size={22} />}
      title={translate('vpn.lockedView.title')}
      description={translate('vpn.lockedView.description')}
      features={[
        {
          icon: <EyeSlash size={iconsSize} />,
          title: translate('vpn.lockedView.features.hideIp.title'),
          description: translate('vpn.lockedView.features.hideIp.description'),
        },
        {
          icon: <MapPin size={iconsSize} />,
          title: translate('vpn.lockedView.features.chooseCountry.title'),
          description: translate('vpn.lockedView.features.chooseCountry.description'),
        },
        {
          icon: <Desktop size={iconsSize} />,
          title: translate('vpn.lockedView.features.noExtraApp.title'),
          description: translate('vpn.lockedView.features.noExtraApp.description'),
        },
      ]}
      upgradePlanLabel={translate('vpn.lockedView.upgradePlan')}
      comparePlansLabel={translate('vpn.lockedView.comparePlans')}
      onUpgradePlan={onUpgradePlan}
      onComparePlans={onComparePlans}
    />
  );
}

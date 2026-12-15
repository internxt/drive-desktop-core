import { ActiveStatusTitle } from '@/frontend/components/active-status-title';
import { Button } from '@/frontend/components/button';
import { Panel } from '@/frontend/components/panel';
import type { LocalContextProps } from '@/frontend/frontend.types';

import type { VpnLocation, VpnStatus } from '../../../../backend/features/vpn';
import { CountryFlag } from '../components/country-flag';
import { LocationPicker } from '../components/location-picker';
import { useElapsedTime } from '../hooks/use-elapsed-time';
import { getCountryName } from '../services/get-country-name';

type Props = LocalContextProps & {
  status: Extract<VpnStatus, { status: 'connected' }>;
  locations: VpnLocation[];
  switchingLocation?: VpnLocation;
  onSelectLocation: (location: VpnLocation) => void;
  onDisconnect: () => void;
};

export function ConnectedView({
  status,
  locations,
  switchingLocation,
  translate,
  language,
  onSelectLocation,
  onDisconnect,
}: Readonly<Props>) {
  const { countryCode } = status.location;
  const countryName = getCountryName({ countryCode, language });

  return (
    <section className="h-full min-h-0 w-full overflow-y-auto overscroll-contain px-5 py-6">
      <Panel variant="highlighted" className="p-5">
        <div className="flex items-center justify-between gap-4">
          <ActiveStatusTitle
            title={translate('vpn.connectedView.title', { country: countryName })}
            trailing={<CountryFlag countryCode={countryCode} countryName={countryName} />}
          />
          <Button
            variant="secondary"
            size="xl"
            disabled={Boolean(switchingLocation)}
            onClick={onDisconnect}
            className="hover:cursor-pointer">
            {translate('vpn.connectedView.disconnect')}
          </Button>
        </div>
        <dl className="border-primary/30 mt-4 grid grid-cols-2 gap-4 border-t pt-4">
          <ConnectionDetail label={translate('vpn.connectedView.ipAddress')} value={status.ipAddress ?? '—'} />
          <ConnectionDetail label={translate('vpn.connectedView.timeConnected')} value={<ElapsedTime since={status.connectedAt} />} />
        </dl>
      </Panel>
      <div className="mt-7">
        <LocationPicker
          title={translate('vpn.locationPicker.title')}
          locations={locations}
          selectedLocation={switchingLocation ?? status.location}
          pendingLocation={switchingLocation}
          language={language}
          disabled={Boolean(switchingLocation)}
          onSelect={onSelectLocation}
        />
      </div>
    </section>
  );
}

function ConnectionDetail({ label, value }: Readonly<{ label: string; value: React.ReactNode }>) {
  return (
    <div>
      <dt className="text-gray-60">{label}</dt>
      <dd className="mt-1 font-mono text-gray-100">{value}</dd>
    </div>
  );
}

function ElapsedTime({ since }: Readonly<{ since: number }>) {
  return <>{useElapsedTime(since)}</>;
}

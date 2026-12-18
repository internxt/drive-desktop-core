import { Button } from '@/frontend/components/button';
import { IconHeader } from '@/frontend/components/icon-header';
import { Panel } from '@/frontend/components/panel';
import { Spinner } from '@/frontend/components/spinner';
import type { LocalContextProps } from '@/frontend/frontend.types';

import type { VpnLocation } from '../../../../backend/features/vpn';
import { LocationPicker } from '../components/location-picker';
import { VpnOffIcon } from '../components/vpn-off-icon';

type Props = LocalContextProps & {
  locations: VpnLocation[];
  selectedLocation: VpnLocation | undefined;
  isConnecting: boolean;
  onSelectLocation: (location: VpnLocation) => void;
  onConnect: () => void;
};

export function DisconnectedView({
  locations,
  selectedLocation,
  isConnecting,
  translate,
  language,
  onSelectLocation,
  onConnect,
}: Readonly<Props>) {
  return (
    <section className="flex h-full w-full flex-col overflow-auto px-5 py-9">
      <IconHeader icon={<VpnOffIcon size={24} />} title={translate('vpn.disconnectedView.title')}>
        {translate('vpn.disconnectedView.description')}
      </IconHeader>
      <Panel className="mt-7 p-6">
        <LocationPicker
          title={translate('vpn.locationPicker.title')}
          locations={locations}
          selectedLocation={selectedLocation}
          language={language}
          disabled={isConnecting}
          onSelect={onSelectLocation}
        />
        <div className="mt-6 flex justify-end">
          <Button
            size="2xl"
            disabled={isConnecting || !selectedLocation}
            onClick={onConnect}
            className="flex items-center gap-2 hover:cursor-pointer">
            {isConnecting && <Spinner className="h-5 w-5 animate-spin" />}
            {translate(isConnecting ? 'vpn.disconnectedView.connecting' : 'vpn.disconnectedView.connect')}
          </Button>
        </div>
      </Panel>
    </section>
  );
}

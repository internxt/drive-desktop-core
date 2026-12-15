import type { VpnLocation, VpnStatus } from '../../../backend/features/vpn';

export type UseVpnResult = {
  status: VpnStatus;
  locations: VpnLocation[];
  selectedLocation: VpnLocation | undefined;
  isLoadingInitialStatus: boolean;
  /** The location being switched to while connected; the connected view stays up until the switch settles. */
  switchingLocation: VpnLocation | undefined;
  selectLocation: (location: VpnLocation) => Promise<void>;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
};

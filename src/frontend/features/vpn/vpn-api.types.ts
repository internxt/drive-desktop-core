import type { VpnLocation, VpnStatus } from '../../../backend/features/vpn';
import type { Result } from '../../../common/result';

/** The host app supplies its IPC adapter so the hook never accesses Electron directly. */
export type VpnApi = {
  getLocations: () => Promise<Result<VpnLocation[], Error>>;
  getStatus: () => Promise<Result<VpnStatus, Error>>;
  connect: (props: { location: VpnLocation }) => Promise<Result<VpnStatus, Error>>;
  disconnect: () => Promise<Result<VpnStatus, Error>>;
  onStatusChanged: (callback: (status: VpnStatus) => void) => () => void;
};

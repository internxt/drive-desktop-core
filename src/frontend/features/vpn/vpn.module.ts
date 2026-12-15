import { useVpn } from './hooks/use-vpn';
import { VpnView } from './views/vpn-view';

export const VpnModule = {
  useVpn,
  VpnView,
};

export type { VpnApi } from './vpn-api.types';
export type { UseVpnResult } from './vpn.types';

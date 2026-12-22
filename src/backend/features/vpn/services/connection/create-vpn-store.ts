import type { VpnState } from '../../vpn.types';

/** Holds the service state as an immutable snapshot so every change replaces it instead of mutating it. */
export function createVpnStore(): { get: () => VpnState; update: (patch: Partial<VpnState>) => void } {
  let state: VpnState = { status: { status: 'disconnected' } };
  return {
    get: () => state,
    update: (patch) => {
      state = { ...state, ...patch };
    },
  };
}

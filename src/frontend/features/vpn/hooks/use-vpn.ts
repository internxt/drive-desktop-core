import { useEffect, useRef, useState } from 'react';

import type { VpnLocation, VpnStatus } from '../../../../backend/features/vpn';
import { Result } from '../../../../common/result';
import type { VpnApi } from '../vpn-api.types';
import type { UseVpnResult } from '../vpn.types';

const unexpectedVpnError = 'unexpected-vpn-error';

/**
 * Coordinates the VPN settings view through an injected host API.
 * Loads the locations and the current status, follows live status changes,
 * and connects, switches location or disconnects on request.
 *
 * @param api - A stable adapter implementing the host application's VPN IPC calls.
 */
export function useVpn(api: VpnApi): UseVpnResult {
  const [status, setStatus] = useState<VpnStatus>({ status: 'disconnected' });
  const [locations, setLocations] = useState<VpnLocation[]>([]);
  const [chosenLocation, setChosenLocation] = useState<VpnLocation | undefined>();
  const [isLoadingInitialStatus, setIsLoadingInitialStatus] = useState(true);
  const [switchingLocation, setSwitchingLocation] = useState<VpnLocation | undefined>();
  const statusRevision = useRef(0);
  const isSwitching = useRef(false);

  function applyStatus(next: VpnStatus) {
    setStatus(next);
    if (next.status === 'connected' || next.status === 'connecting') setChosenLocation(next.location);
  }

  function applyLiveStatus(next: VpnStatus) {
    // While switching, the connected view stays up until the switch settles, so the host's intermediate
    // connecting event must not replace the connected status.
    if (isSwitching.current && next.status === 'connecting') return;
    statusRevision.current += 1;
    applyStatus(next);
  }

  useEffect(() => {
    const unsubscribe = api.onStatusChanged(applyLiveStatus);
    void loadInitialState();
    return unsubscribe;
  }, [api]);

  async function loadInitialState() {
    const initialStatusRevision = statusRevision.current;
    const [initialStatus, initialLocations] = await Promise.all([
      Result.tryAsync(api.getStatus, () => new Error(unexpectedVpnError)),
      Result.tryAsync(api.getLocations, () => new Error(unexpectedVpnError)),
    ]);
    // Live events can arrive while the initial IPC requests are pending.
    if (!Result.isError(initialStatus) && initialStatusRevision === statusRevision.current) {
      applyStatus(initialStatus.data);
    }
    if (!Result.isError(initialLocations)) setLocations(initialLocations.data);
    setIsLoadingInitialStatus(false);
  }

  // Failed requests are not shown here: the host records them in the issues window.
  async function connectTo(location: VpnLocation) {
    applyLiveStatus({ status: 'connecting', location });
    const result = await Result.tryAsync(
      () => api.connect({ location }),
      () => new Error(unexpectedVpnError),
    );
    applyLiveStatus(Result.getOrElse(result, () => ({ status: 'disconnected' })));
  }

  async function switchTo(location: VpnLocation) {
    isSwitching.current = true;
    setSwitchingLocation(location);
    const result = await Result.tryAsync(
      () => api.connect({ location }),
      () => new Error(unexpectedVpnError),
    );
    isSwitching.current = false;
    setSwitchingLocation(undefined);
    // On failure the host reports any change to the existing connection through onStatusChanged.
    if (!Result.isError(result)) applyLiveStatus(result.data);
  }

  async function connect() {
    const location = chosenLocation ?? locations[0];
    if (location) await connectTo(location);
  }

  async function disconnect() {
    const result = await Result.tryAsync(api.disconnect, () => new Error(unexpectedVpnError));
    if (!Result.isError(result)) applyLiveStatus(result.data);
  }

  async function selectLocation(location: VpnLocation) {
    setChosenLocation(location);
    if (status.status === 'connected' && status.location.zone !== location.zone) await switchTo(location);
  }

  return {
    status,
    locations,
    selectedLocation: chosenLocation ?? locations[0],
    isLoadingInitialStatus,
    switchingLocation,
    selectLocation,
    connect,
    disconnect,
  };
}

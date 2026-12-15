export type VpnLocation = {
  /** Zone the proxy routes through, sent as the user part of the proxy credentials. */
  zone: string;
  /** ISO 3166-1 alpha-2 code of the country the zone exits from, e.g. `FR`. */
  countryCode: string;
};

export type VpnStatus =
  | { status: 'disconnected' }
  | { status: 'connecting'; location: VpnLocation }
  | { status: 'connected'; location: VpnLocation; connectedAt: number; ipAddress?: string }
  /** The connection dropped without the user disconnecting; the host records the cause as an issue. */
  | { status: 'interrupted'; location: VpnLocation };

export type VpnErrorCode = 'unauthorized' | 'connection-failed' | 'system-proxy-failed';

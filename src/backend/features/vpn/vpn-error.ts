import type { VpnErrorCode } from './vpn.types';

export class VpnError extends Error {
  constructor(
    public readonly code: VpnErrorCode,
    message: string,
  ) {
    super(message);
    Object.setPrototypeOf(this, VpnError.prototype);
  }
}

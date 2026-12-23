import { Result } from '../../../../../common/result';
import { VpnError } from '../../vpn-error';
import type { VpnLocation, VpnSession } from '../../vpn.types';
import { shutdown } from './shutdown';
import { verifyConnection } from './verify-connection';
import { getSession, reportError, setStatus, type VpnContext } from './vpn-context';

type CheckHealthProps = { ctx: VpnContext; session: VpnSession; location: VpnLocation };

/** Verifies the connection again and marks it as interrupted when it no longer works. */
export async function checkHealth({ ctx, session, location }: CheckHealthProps): Promise<void> {
  const ip = await verifyConnection({ ctx, session });
  // The user may have disconnected or switched session while the check was running.
  const isSameSession = getSession(ctx) === session;
  if (Result.isError(ip) && isSameSession) {
    await interrupt({ ctx, location, error: ip.error });
  }
}

async function interrupt({ ctx, location, error }: { ctx: VpnContext; location: VpnLocation; error: VpnError }): Promise<void> {
  await shutdown(ctx);
  reportError({ ctx, msg: 'The VPN connection dropped', error: new VpnError(error.code, `The VPN connection dropped: ${error.message}`) });
  setStatus({ ctx, status: { status: 'interrupted', location } });
}

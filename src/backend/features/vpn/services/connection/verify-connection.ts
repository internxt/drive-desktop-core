import { Result } from '../../../../../common/result';
import type { VpnError } from '../../vpn-error';
import type { VpnSession } from '../../vpn.types';
import { checkPublicIp } from './check-public-ip';
import type { VpnContext } from './vpn-context';

/** Returns the public IP seen through the session's forwarder, or the forwarder's own error when it knows the real cause. */
export async function verifyConnection({ ctx, session }: { ctx: VpnContext; session: VpnSession }): Promise<Result<string, VpnError>> {
  ctx.store.update({ forwarderError: undefined });
  const ip = await checkPublicIp({ forwarderPort: session.forwarder.port, ipCheckUrl: ctx.props.ipCheckUrl });
  return Result.mapError(ip, (error) => ctx.store.get().forwarderError ?? error);
}

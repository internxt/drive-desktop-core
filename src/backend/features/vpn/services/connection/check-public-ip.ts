import { Result } from '../../../../../common/result';
import { IP_CHECK_TIMEOUT_MS } from '../../constants';
import { getThroughForwarder } from '../../infra/get-through-forwarder';
import { readPublicIp } from '../../mappers/read-public-ip';
import type { VpnError } from '../../vpn-error';

/** Requests the IP check through the forwarder, so success proves the whole path to the VPN exit works. */
export async function checkPublicIp({
  forwarderPort,
  ipCheckUrl,
  timeoutMs = IP_CHECK_TIMEOUT_MS,
}: {
  forwarderPort: number;
  ipCheckUrl: string;
  timeoutMs?: number;
}): Promise<Result<string, VpnError>> {
  const body = await getThroughForwarder({ forwarderPort, url: ipCheckUrl, timeoutMs });
  return Result.flatMap(body, readPublicIp);
}

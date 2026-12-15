import { HTTP_STATUS } from '../../../../common/http-status';
import { VpnError } from '../vpn-error';

export function mapProxyStatus(statusCode: number | undefined): VpnError | undefined {
  if (statusCode === HTTP_STATUS.OK) return undefined;
  if (statusCode === HTTP_STATUS.PROXY_AUTHENTICATION_REQUIRED) {
    return new VpnError('unauthorized', 'The VPN proxy rejected the session token');
  }
  return new VpnError('connection-failed', `The VPN proxy answered with status ${statusCode ?? 'none'}`);
}

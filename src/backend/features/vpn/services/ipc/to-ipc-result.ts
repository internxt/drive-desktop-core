import { Result } from '../../../../../common/result';
import type { VpnError } from '../../vpn-error';
import type { VpnIpcError } from '../../vpn.types';

/** Electron IPC drops an Error's custom fields, so the error travels as a plain object that keeps its code. */
export function toIpcResult<T>(result: Result<T, VpnError>): Result<T, VpnIpcError> {
  return Result.mapError(result, ({ code, name, message }) => ({ code, name, message }));
}

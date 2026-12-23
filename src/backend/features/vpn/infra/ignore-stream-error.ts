/**
 * Callback for `stream.pipeline`, which Node requires. Apps close connections mid-transfer all the time, so a broken
 * stream is normal browsing, not a VPN failure: pipeline already destroys both ends, and nothing else is needed.
 */
export function ignoreStreamError(): void {}

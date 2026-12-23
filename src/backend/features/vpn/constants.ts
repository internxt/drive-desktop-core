/** The VPN API names some zones differently from their ISO country code, which the flags need (e.g. zone `UK` is country `GB`). */
export const ZONE_COUNTRY_CODES: Readonly<Record<string, string>> = { UK: 'GB' };

export const DEFAULT_PROXY_PORTS = { 'http:': 80, 'https:': 443 } as const;

export const CONNECTION_ESTABLISHED_RESPONSE = 'HTTP/1.1 200 Connection Established\r\n\r\n';
export const BAD_GATEWAY_RESPONSE = 'HTTP/1.1 502 Bad Gateway\r\n\r\n';

/** How long the VPN proxy has to answer a request before it is treated as down. */
export const UPSTREAM_RESPONSE_TIMEOUT_MS: number = 10_000;

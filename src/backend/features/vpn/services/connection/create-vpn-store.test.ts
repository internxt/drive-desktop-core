import { createVpnStore } from './create-vpn-store';

describe('create-vpn-store', () => {
  it('replaces the state instead of mutating it', () => {
    // Given
    const store = createVpnStore();
    const before = store.get();
    // When
    store.update({ status: { status: 'connecting', location: { zone: 'FR', countryCode: 'FR' } } });
    // Then
    expect(before).toStrictEqual({ status: { status: 'disconnected' } });
    expect(store.get().status.status).toBe('connecting');
  });
});

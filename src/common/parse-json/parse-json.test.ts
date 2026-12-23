import { parseJson } from './parse-json';

describe('parse-json', () => {
  it('returns the parsed value', () => {
    // When
    const result = parseJson('{"ip":"203.0.113.9"}');
    // Then
    expect(result.data).toStrictEqual({ ip: '203.0.113.9' });
  });

  it('returns an error for invalid json', () => {
    // When
    const result = parseJson('not json');
    // Then
    expect(result.error).toBeInstanceOf(SyntaxError);
  });
});

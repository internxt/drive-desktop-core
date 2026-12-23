import { Result } from '../result';

export function parseJson(text: string): Result<unknown, Error> {
  try {
    const value: unknown = JSON.parse(text);
    return Result.ok(value);
  } catch (error) {
    return Result.err(error instanceof Error ? error : new Error(String(error)));
  }
}

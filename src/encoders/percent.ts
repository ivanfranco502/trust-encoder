export type DecodeResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function encode(input: string): string {
  return encodeURIComponent(input);
}

export function decode(input: string): DecodeResult {
  try {
    return { ok: true, value: decodeURIComponent(input) };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid percent-encoded input';
    return { ok: false, error: message };
  }
}

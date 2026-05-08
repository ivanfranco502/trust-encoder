import { describe, expect, it } from 'vitest';
import { decode, encode } from './percent';

describe('percent encoder — encode', () => {
  it('leaves unreserved ASCII unchanged', () => {
    expect(encode('AZaz09-_.~')).toBe('AZaz09-_.~');
  });

  it('encodes spaces as %20', () => {
    expect(encode('hello world')).toBe('hello%20world');
  });

  it('encodes reserved characters', () => {
    expect(encode('a&b=c?d#e')).toBe('a%26b%3Dc%3Fd%23e');
  });

  it('encodes non-ASCII characters as UTF-8 percent escapes', () => {
    expect(encode('café')).toBe('caf%C3%A9');
  });

  it('encodes emoji as multi-byte UTF-8', () => {
    expect(encode('🚀')).toBe('%F0%9F%9A%80');
  });

  it('returns empty string for empty input', () => {
    expect(encode('')).toBe('');
  });
});

describe('percent encoder — decode', () => {
  it('decodes a well-formed percent-encoded string', () => {
    const result = decode('hello%20world');
    expect(result).toEqual({ ok: true, value: 'hello world' });
  });

  it('decodes UTF-8 multi-byte sequences', () => {
    const result = decode('caf%C3%A9');
    expect(result).toEqual({ ok: true, value: 'café' });
  });

  it('returns ok:false for malformed percent escapes', () => {
    const result = decode('%E0%A4%A');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBeTruthy();
    }
  });

  it('returns ok:false for a lone percent sign', () => {
    const result = decode('100%');
    expect(result.ok).toBe(false);
  });
});

describe('percent encoder — round trip', () => {
  it.each([
    'hello world',
    'a&b=c?d#e',
    'café',
    '🚀 to the moon',
    '',
    'plain',
  ])('decode(encode(%s)) === original', (input) => {
    const encoded = encode(input);
    const decoded = decode(encoded);
    expect(decoded).toEqual({ ok: true, value: input });
  });
});

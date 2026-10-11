import { describe, it, expect } from 'vitest';
import { formatPKR, formatFileSize, formatPakistaniPhone } from '../utils/formatters';

describe('Formatters Utility', () => {
  it('formats Pakistani Rupee numbers properly', () => {
    expect(formatPKR(1500)).toContain('Rs.');
    expect(formatPKR(1500)).toContain('1,500');
    expect(formatPKR(0)).toBe('Rs. 0');
  });

  it('formats file sizes accurately', () => {
    expect(formatFileSize(0)).toBe('0 B');
    expect(formatFileSize(1024)).toBe('1 KB');
    expect(formatFileSize(1048576 * 2.5)).toBe('2.5 MB');
  });

  it('formats Pakistani phone numbers', () => {
    expect(formatPakistaniPhone('03001234567')).toBe('0300 1234567');
    expect(formatPakistaniPhone('923001234567')).toBe('+92 300 1234567');
  });
});

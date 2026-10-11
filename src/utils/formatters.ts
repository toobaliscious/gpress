/**
 * Formats a number to Pakistani Rupee string (e.g., Rs. 1,250)
 */
export function formatPKR(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  const formattedNumber = new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(rounded);

  return `Rs. ${formattedNumber}`;
}

/**
 * Formats file size in bytes to human-readable string (KB, MB)
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

/**
 * Formats Pakistani mobile numbers to readable pattern: 0300 1234567
 */
export function formatPakistaniPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('92') && cleaned.length >= 12) {
    return `+92 ${cleaned.slice(2, 5)} ${cleaned.slice(5)}`;
  }
  if (cleaned.startsWith('03') && cleaned.length >= 11) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4)}`;
  }
  return phone;
}

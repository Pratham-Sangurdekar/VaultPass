// Password utility functions for encryption, generation, and strength calculation

/**
 * Generate a secure random password
 */
export const generateSecurePassword = (length: number = 16): string => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  const allChars = lowercase + uppercase + numbers + symbols;
  
  // Ensure at least one character from each type
  let password = '';
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  // Fill the rest randomly
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
};

/**
 * Calculate password strength score (0-100)
 */
export const calculatePasswordStrength = (password: string): number => {
  if (!password) return 0;
  
  let score = 0;
  const length = password.length;
  
  // Length scoring
  if (length >= 8) score += 25;
  if (length >= 12) score += 25;
  if (length >= 16) score += 10;
  
  // Character variety
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSymbols = /[^a-zA-Z0-9]/.test(password);
  
  if (hasLowercase) score += 10;
  if (hasUppercase) score += 10;
  if (hasNumbers) score += 10;
  if (hasSymbols) score += 10;
  
  // Bonus for all character types
  if (hasLowercase && hasUppercase && hasNumbers && hasSymbols) {
    score += 10;
  }
  
  // Penalty for common patterns
  if (/(.)\1{2,}/.test(password)) score -= 10; // Repeated characters
  if (/123|abc|qwe/i.test(password)) score -= 10; // Sequential patterns
  
  return Math.min(100, Math.max(0, score));
};

/**
 * Simple client-side encryption for demo purposes
 * In production, use proper encryption libraries and server-side encryption
 */
export const encryptPassword = async (password: string): Promise<string> => {
  // For demo purposes, we'll use base64 encoding
  // In production, use proper encryption with user's master password
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    return btoa(String.fromCharCode(...data));
  } catch (error) {
    console.error('Encryption error:', error);
    return password; // Fallback for demo
  }
};

/**
 * Simple client-side decryption for demo purposes
 */
export const decryptPassword = async (encryptedPassword: string): Promise<string> => {
  // For demo purposes, we'll use base64 decoding
  // In production, use proper decryption with user's master password
  try {
    const decoded = atob(encryptedPassword);
    const bytes = new Uint8Array(decoded.length);
    for (let i = 0; i < decoded.length; i++) {
      bytes[i] = decoded.charCodeAt(i);
    }
    const decoder = new TextDecoder();
    return decoder.decode(bytes);
  } catch (error) {
    console.error('Decryption error:', error);
    return encryptedPassword; // Fallback for demo
  }
};

/**
 * Check if password appears in common breach databases
 * This is a mock function - in production, integrate with HaveIBeenPwned API
 */
export const checkPasswordBreach = async (password: string): Promise<boolean> => {
  // Mock implementation - always returns false for demo
  // In production, hash the password and check against breach databases
  const commonPasswords = [
    'password', '123456', 'password123', 'admin', 'qwerty',
    'letmein', 'welcome', 'monkey', 'dragon', 'master'
  ];
  
  return commonPasswords.includes(password.toLowerCase());
};

/**
 * Generate password with custom criteria
 */
export interface PasswordCriteria {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  excludeSimilar: boolean;
  excludeAmbiguous: boolean;
}

export const generateCustomPassword = (criteria: PasswordCriteria): string => {
  let chars = '';
  
  if (criteria.includeLowercase) {
    chars += criteria.excludeSimilar ? 'abcdefghijkmnpqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz';
  }
  
  if (criteria.includeUppercase) {
    chars += criteria.excludeSimilar ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  }
  
  if (criteria.includeNumbers) {
    chars += criteria.excludeSimilar ? '23456789' : '0123456789';
  }
  
  if (criteria.includeSymbols) {
    chars += criteria.excludeAmbiguous ? '!@#$%^&*()_+-=[]{}|;:,.<>?' : '!@#$%^&*()_+-=[]{}|;:,.<>?`~"\'\\';
  }
  
  if (!chars) return '';
  
  let password = '';
  for (let i = 0; i < criteria.length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  
  return password;
};

/**
 * Format last used time in a human-readable format
 */
export const formatLastUsed = (date: string | Date): string => {
  const now = new Date();
  const lastUsed = new Date(date);
  const diffInMs = now.getTime() - lastUsed.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  if (diffInDays < 30) return `${diffInDays} days ago`;
  
  return lastUsed.toLocaleDateString();
};
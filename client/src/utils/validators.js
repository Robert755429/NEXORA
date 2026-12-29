export function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function isStrongEnoughPassword(password = '') {
  return String(password).length >= 6;
}

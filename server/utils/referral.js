import crypto from 'crypto';

export function generateReferralCode(prefix = 'DK') {
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `${prefix}-${random}`;
}

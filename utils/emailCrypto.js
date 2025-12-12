const crypto = require('crypto');

// AES-256-GCM email encrypt/decrypt helpers.
// Requires environment variable `EMAIL_ENC_KEY` containing a 32-byte secret.
// If not set, a fallback key will be used (not recommended for production).

const ALGO = 'aes-256-gcm';
const IV_LENGTH = 12; // recommended for GCM
const TAG_LENGTH = 16;

function getKey() {
  const keyEnv = process.env.EMAIL_ENC_KEY || '';
  if (Buffer.from(keyEnv, 'utf8').length >= 32) {
    return Buffer.from(keyEnv, 'utf8').slice(0, 32);
  }
  // Fallback key (only for local/dev). Please set EMAIL_ENC_KEY in production.
  const fallback = 'dev_key_please_change_to_env_var_1234';
  return Buffer.from(fallback, 'utf8').slice(0, 32);
}

function encryptEmail(plain) {
  if (!plain) return plain;
  const key = getKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGO, key, iv, { authTagLength: TAG_LENGTH });
  const encrypted = Buffer.concat([cipher.update(String(plain), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  // Return base64 of iv + tag + ciphertext
  return Buffer.concat([iv, tag, encrypted]).toString('base64');
}

function decryptEmail(ciphertext) {
  if (!ciphertext) return ciphertext;
  const data = Buffer.from(ciphertext, 'base64');
  const iv = data.slice(0, IV_LENGTH);
  const tag = data.slice(IV_LENGTH, IV_LENGTH + TAG_LENGTH);
  const encrypted = data.slice(IV_LENGTH + TAG_LENGTH);
  const key = getKey();
  const decipher = crypto.createDecipheriv(ALGO, key, iv, { authTagLength: TAG_LENGTH });
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return decrypted.toString('utf8');
}

module.exports = { encryptEmail, decryptEmail };

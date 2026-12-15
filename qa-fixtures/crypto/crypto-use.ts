import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'

export function strong(key: Buffer, iv: Buffer) {
  return crypto.createCipheriv('aes-256-gcm', key, iv) // @cbom AES-256-GCM
}

export function weak(key: Buffer, iv: Buffer, data: string) {
  crypto.createCipheriv('des-ede3-cbc', key, iv) // @cbom 3DES-CBC
  crypto.createCipheriv('aes-128-ecb', key, null) // @cbom AES-128-ECB
  crypto.createHash('md5').update(data) // @cbom MD5
  crypto.createHash('sha1').update(data) // @cbom SHA-1
  crypto.generateKeyPairSync('rsa', { modulusLength: 1024 }) // @cbom RSA-1024
}

export function other(secret: string, data: string) {
  crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }) // @cbom EC-P-256
  crypto.createHmac('sha256', secret).update(data) // @cbom HMAC-SHA-256
  crypto.pbkdf2Sync(secret, 'salt', 1000, 32, 'sha256') // @cbom PBKDF2-SHA-256
  crypto.createSign('RSA-SHA256') // @cbom RSA-PKCS1v1.5-SHA-256
  return jwt.sign({}, secret, { algorithm: 'HS512' }) // @cbom HMAC-SHA-512
}

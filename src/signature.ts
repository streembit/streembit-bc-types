/*
    To avoid import from 'streembit-bc-crypto' in this file, we define the signature scheme names as constants and use them in the types below. 
    That allows type safety in SignerPublicKey
*/

import { CHAIN_VERSION } from './chain';

// secp256k1 signature scheme
export const SCHEME_SECP256K1 = 'secp256k1';
export const SCHEME_SECP256R1 = 'secp256r1';                    // ECDSA on NIST P-256
export const SCHEME_ED25519 = 'ed25519';                        // EdDSA on Curve25519
export const SCHEME_SECP256K1_SCHNORR = 'secp256k1-schnorr';    // Schnorr on secp256k1

// ML-DSA (FIPS 204)
export const SCHEME_MLDSA65 = 'ml-dsa-65';
export const SCHEME_MLDSA87 = 'ml-dsa-87';

// The signature scheme of every signer: an ECDSA secp256k1 signature and an ML-DSA hybrids
export const SCHEME_SECP256K1_MLDSA65 = 'secp256k1+ml-dsa-65';
export const SCHEME_SECP256K1_MLDSA87 = 'secp256k1+ml-dsa-87';
export const SCHEME_SECP256R1_MLDSA65 = 'secp256r1+ml-dsa-65';
export const SCHEME_SECP256R1_MLDSA87 = 'secp256r1+ml-dsa-87';
export const SCHEME_ED25519_MLDSA65 = 'ed25519+ml-dsa-65';
export const SCHEME_ED25519_MLDSA87 = 'ed25519+ml-dsa-87';
export const SCHEME_SECP256K1_SCHNORR_MLDSA65 = 'secp256k1-schnorr+ml-dsa-65';
export const SCHEME_SECP256K1_SCHNORR_MLDSA87 = 'secp256k1-schnorr+ml-dsa-87';

// Stateless hash-based (SLH-DSA, FIPS 205) — SHA-2 family
export const SCHEME_SECP256K1_SLHDSA_SHA2_128S = 'secp256k1+slh-dsa-sha2-128s';
export const SCHEME_SECP256K1_SLHDSA_SHA2_128F = 'secp256k1+slh-dsa-sha2-128f';
export const SCHEME_SECP256K1_SLHDSA_SHA2_192S = 'secp256k1+slh-dsa-sha2-192s';
export const SCHEME_SECP256K1_SLHDSA_SHA2_192F = 'secp256k1+slh-dsa-sha2-192f';
export const SCHEME_SECP256K1_SLHDSA_SHA2_256S = 'secp256k1+slh-dsa-sha2-256s';
export const SCHEME_SECP256K1_SLHDSA_SHA2_256F = 'secp256k1+slh-dsa-sha2-256f';

// SHAKE family
export const SCHEME_SECP256K1_SLHDSA_SHAKE_128S = 'secp256k1+slh-dsa-shake-128s';
export const SCHEME_SECP256K1_SLHDSA_SHAKE_128F = 'secp256k1+slh-dsa-shake-128f';
export const SCHEME_SECP256K1_SLHDSA_SHAKE_192S = 'secp256k1+slh-dsa-shake-192s';
export const SCHEME_SECP256K1_SLHDSA_SHAKE_192F = 'secp256k1+slh-dsa-shake-192f';
export const SCHEME_SECP256K1_SLHDSA_SHAKE_256S = 'secp256k1+slh-dsa-shake-256s';
export const SCHEME_SECP256K1_SLHDSA_SHAKE_256F = 'secp256k1+slh-dsa-shake-256f';

// SLH-DSA (FIPS 205), stateless — SHA-2 family
export const SCHEME_SLHDSA_SHA2_128S = 'slh-dsa-sha2-128s';
export const SCHEME_SLHDSA_SHA2_128F = 'slh-dsa-sha2-128f';
export const SCHEME_SLHDSA_SHA2_192S = 'slh-dsa-sha2-192s';
export const SCHEME_SLHDSA_SHA2_192F = 'slh-dsa-sha2-192f';
export const SCHEME_SLHDSA_SHA2_256S = 'slh-dsa-sha2-256s';
export const SCHEME_SLHDSA_SHA2_256F = 'slh-dsa-sha2-256f';

// SLH-DSA — SHAKE family
export const SCHEME_SLHDSA_SHAKE_128S = 'slh-dsa-shake-128s';
export const SCHEME_SLHDSA_SHAKE_128F = 'slh-dsa-shake-128f';
export const SCHEME_SLHDSA_SHAKE_192S = 'slh-dsa-shake-192s';
export const SCHEME_SLHDSA_SHAKE_192F = 'slh-dsa-shake-192f';
export const SCHEME_SLHDSA_SHAKE_256S = 'slh-dsa-shake-256s';
export const SCHEME_SLHDSA_SHAKE_256F = 'slh-dsa-shake-256f';

// Stateful (SP 800-208) — tree height sets the max signature count (2^h)
export const SCHEME_LMS_SHA256_M32_H10_W1 = 'lms-sha256-m32-h10-w1';
export const SCHEME_LMS_SHA256_M32_H10_W2 = 'lms-sha256-m32-h10-w2';
export const SCHEME_LMS_SHA256_M32_H10_W4 = 'lms-sha256-m32-h10-w4';
export const SCHEME_LMS_SHA256_M32_H10_W8 = 'lms-sha256-m32-h10-w8';
export const SCHEME_LMS_SHA256_M32_H15_W1 = 'lms-sha256-m32-h15-w1';
export const SCHEME_LMS_SHA256_M32_H15_W2 = 'lms-sha256-m32-h15-w2';
export const SCHEME_LMS_SHA256_M32_H15_W4 = 'lms-sha256-m32-h15-w4';
export const SCHEME_LMS_SHA256_M32_H15_W8 = 'lms-sha256-m32-h15-w8';
export const SCHEME_LMS_SHA256_M32_H20_W1 = 'lms-sha256-m32-h20-w1';
export const SCHEME_LMS_SHA256_M32_H20_W2 = 'lms-sha256-m32-h20-w2';
export const SCHEME_LMS_SHA256_M32_H20_W4 = 'lms-sha256-m32-h20-w4';
export const SCHEME_LMS_SHA256_M32_H20_W8 = 'lms-sha256-m32-h20-w8';

export const SCHEME_XMSS_SHA2_10_256 = 'xmss-sha2-10-256';
export const SCHEME_XMSS_SHA2_16_256 = 'xmss-sha2-16-256';
export const SCHEME_XMSS_SHA2_20_256 = 'xmss-sha2-20-256';

/** Context string for ML-DSA and SLH-DSA: a signature made without it, or with another context, does not verify. */
export const SIGNATURE_CONTEXT_TEXT = "streembit";

// Every scheme name of this file
export const SIGNATURE_SCHEMES = [
    SCHEME_SECP256K1,
    SCHEME_SECP256R1,
    SCHEME_ED25519,
    SCHEME_SECP256K1_SCHNORR,
    SCHEME_MLDSA65,
    SCHEME_MLDSA87,
    SCHEME_SECP256K1_MLDSA65,
    SCHEME_SECP256K1_MLDSA87,
    SCHEME_SECP256R1_MLDSA65,
    SCHEME_SECP256R1_MLDSA87,
    SCHEME_ED25519_MLDSA65,
    SCHEME_ED25519_MLDSA87,
    SCHEME_SECP256K1_SCHNORR_MLDSA65,
    SCHEME_SECP256K1_SCHNORR_MLDSA87,
    SCHEME_SECP256K1_SLHDSA_SHA2_128S,
    SCHEME_SECP256K1_SLHDSA_SHA2_128F,
    SCHEME_SECP256K1_SLHDSA_SHA2_192S,
    SCHEME_SECP256K1_SLHDSA_SHA2_192F,
    SCHEME_SECP256K1_SLHDSA_SHA2_256S,
    SCHEME_SECP256K1_SLHDSA_SHA2_256F,
    SCHEME_SECP256K1_SLHDSA_SHAKE_128S,
    SCHEME_SECP256K1_SLHDSA_SHAKE_128F,
    SCHEME_SECP256K1_SLHDSA_SHAKE_192S,
    SCHEME_SECP256K1_SLHDSA_SHAKE_192F,
    SCHEME_SECP256K1_SLHDSA_SHAKE_256S,
    SCHEME_SECP256K1_SLHDSA_SHAKE_256F,
    SCHEME_SLHDSA_SHA2_128S,
    SCHEME_SLHDSA_SHA2_128F,
    SCHEME_SLHDSA_SHA2_192S,
    SCHEME_SLHDSA_SHA2_192F,
    SCHEME_SLHDSA_SHA2_256S,
    SCHEME_SLHDSA_SHA2_256F,
    SCHEME_SLHDSA_SHAKE_128S,
    SCHEME_SLHDSA_SHAKE_128F,
    SCHEME_SLHDSA_SHAKE_192S,
    SCHEME_SLHDSA_SHAKE_192F,
    SCHEME_SLHDSA_SHAKE_256S,
    SCHEME_SLHDSA_SHAKE_256F,
    SCHEME_LMS_SHA256_M32_H10_W1,
    SCHEME_LMS_SHA256_M32_H10_W2,
    SCHEME_LMS_SHA256_M32_H10_W4,
    SCHEME_LMS_SHA256_M32_H10_W8,
    SCHEME_LMS_SHA256_M32_H15_W1,
    SCHEME_LMS_SHA256_M32_H15_W2,
    SCHEME_LMS_SHA256_M32_H15_W4,
    SCHEME_LMS_SHA256_M32_H15_W8,
    SCHEME_LMS_SHA256_M32_H20_W1,
    SCHEME_LMS_SHA256_M32_H20_W2,
    SCHEME_LMS_SHA256_M32_H20_W4,
    SCHEME_LMS_SHA256_M32_H20_W8,
    SCHEME_XMSS_SHA2_10_256,
    SCHEME_XMSS_SHA2_16_256,
    SCHEME_XMSS_SHA2_20_256,
] as const;

// One of the listed scheme names
export type SignatureScheme = typeof SIGNATURE_SCHEMES[number];

// The signature schemes each protocol version accepts
export const CHAIN_SCHEMES: Readonly<Record<number, readonly SignatureScheme[]>> = {
    [CHAIN_VERSION.V1]: [SCHEME_ED25519_MLDSA65]
};


// What the entries of publickey hold: the keys themselves, or the location of the keys
export type PublicKeySource = 'key' | 'location';

// What the entries of signature hold: the signatures themselves, or the hash of them
export type SignatureSource = 'signature' | 'hash';

// A signer's public key as a transaction, a block or the state carries it: the scheme and one entry for each of
// its components. keysource says what the entries are: the public keys themselves, or where they are kept.
// A key itself is written in Base32: the standard alphabet in upper case, without padding.
// With keysource 'location', publickey has one entry: the signer's address.
export interface SignerPublicKey {
    keysource: PublicKeySource;
    publickey: string[];
    scheme: SignatureScheme;
}

// A signature with its signer, as a transaction or a block carries it. signaturesource says what the entries of
// signature are: the signatures themselves, or one entry, the hash of them.
// A signature itself is written in Base32: the standard alphabet in upper case, without padding.
// The compact form, which a transaction and a block header carry: keysource 'location' with the signer's address,
// and signaturesource 'hash' with the signature hash.
export interface SignatureEnvelope extends SignerPublicKey {
    signature: string[];
    signaturesource: SignatureSource;
}

// The public keys and signatures that compact envelopes stand for, carried beside a transaction, a set or a block:
// one collection for all of its signers.
export interface DetachedSignatures {
    publicKeys: Record<string, SignerPublicKey>;    // by signer address: the key itself, keysource 'key'
    signatures: Record<string, string[]>;           // by signature hash: the signature entries, in the scheme's order
}

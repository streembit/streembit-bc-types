import { test } from 'node:test';
import assert from 'node:assert';
import {
  POC_CONSTANTS,
  ADDRESS_PREFIX_USER,
  ADDRESS_PREFIX_CONTRACT,
  SALE_ACCEPTANCE_KIND,
  CHAIN_VERSION,
  CHAIN_SCHEMES,
  SCHEME_ED25519_MLDSA65
} from '../src/index';

test('POC_CONSTANTS.MIN_VALIDATORS has correct value', () => {
  assert.strictEqual(POC_CONSTANTS.MIN_VALIDATORS, 2);
});

test('POC_CONSTANTS.DEPOSIT_MULTIPLIER has correct value', () => {
  assert.strictEqual(POC_CONSTANTS.DEPOSIT_MULTIPLIER, 2);
});

test('POC_CONSTANTS.MIN_ASSETS_USD has correct value per whitepaper', () => {
  assert.strictEqual(POC_CONSTANTS.MIN_ASSETS_USD, 5_000_000);
});

test('POC_CONSTANTS.BLOCK_FINALIZE_WINDOW has correct value', () => {
  assert.strictEqual(POC_CONSTANTS.BLOCK_FINALIZE_WINDOW, 60);
});

test('POC_CONSTANTS.APPROVED_JURISDICTIONS contains expected countries', () => {
  assert.ok(POC_CONSTANTS.APPROVED_JURISDICTIONS.includes('US'));
  assert.ok(POC_CONSTANTS.APPROVED_JURISDICTIONS.includes('UK'));
  assert.ok(POC_CONSTANTS.APPROVED_JURISDICTIONS.includes('EU'));
  assert.ok(POC_CONSTANTS.APPROVED_JURISDICTIONS.includes('JP'));
  assert.ok(POC_CONSTANTS.APPROVED_JURISDICTIONS.includes('AU'));
  assert.ok(POC_CONSTANTS.APPROVED_JURISDICTIONS.includes('CH'));
});

test('POC_CONSTANTS.APPROVED_JURISDICTIONS has correct length', () => {
  assert.strictEqual(POC_CONSTANTS.APPROVED_JURISDICTIONS.length, 6);
});

test('POC_CONSTANTS topic constants are defined', () => {
  assert.strictEqual(POC_CONSTANTS.TOPIC_POC_PROPOSAL, 'poc/proposal');
  assert.strictEqual(POC_CONSTANTS.TOPIC_POC_APPROVAL, 'poc/approval');
  assert.strictEqual(POC_CONSTANTS.TOPIC_POC_COMMIT, 'poc/commit');
  assert.strictEqual(POC_CONSTANTS.TOPIC_TX, 'mempool/tx');
});

test('POC_CONSTANTS.DEFAULT_ACTIVE_SET_SIZE has correct value', () => {
  assert.strictEqual(POC_CONSTANTS.DEFAULT_ACTIVE_SET_SIZE, 7);
});

test('POC_CONSTANTS.DEFAULT_QUORUM_THRESHOLD has correct value', () => {
  assert.strictEqual(POC_CONSTANTS.DEFAULT_QUORUM_THRESHOLD, 0.67);
});

test('ADDRESS_PREFIX_USER has correct value for SB prefix', () => {
  assert.strictEqual(ADDRESS_PREFIX_USER, 0xAA2B);
});

test('ADDRESS_PREFIX_CONTRACT has correct value for CB prefix', () => {
  assert.strictEqual(ADDRESS_PREFIX_CONTRACT, 0x4B87);
});

test('SALE_ACCEPTANCE_KIND is the kind of the external payment contract buyer acceptance', () => {
  assert.strictEqual(SALE_ACCEPTANCE_KIND, 'SBRIT-EXTERNAL-PAYMENT-ACCEPT');
  assert.ok(!SALE_ACCEPTANCE_KIND.includes('|'));
});

test('CHAIN_SCHEMES: protocol version 1 accepts exactly ed25519+ml-dsa-65', () => {
  assert.strictEqual(CHAIN_VERSION.V1, 1);
  assert.deepStrictEqual(Object.keys(CHAIN_SCHEMES), [String(CHAIN_VERSION.V1)]);
  assert.deepStrictEqual(CHAIN_SCHEMES[CHAIN_VERSION.V1], [SCHEME_ED25519_MLDSA65]);
  assert.strictEqual(SCHEME_ED25519_MLDSA65, 'ed25519+ml-dsa-65');
});

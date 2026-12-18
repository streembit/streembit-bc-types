import { test } from 'node:test';
import assert from 'node:assert';
import {
  ADDRESS_PREFIX_USER,
  ADDRESS_PREFIX_CONTRACT,
  SALE_ACCEPTANCE_KIND,
  CHAIN_VERSION,
  CHAIN_SCHEMES,
  NETWORKS,
  NETWORK_VERSION,
  CHAIN_ID,
  NETWORK_CHAIN_IDS,
  SCHEME_ED25519_MLDSA65
} from '../src/index';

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

test('NETWORK_VERSION: every network runs protocol version 1, which has accepted schemes', () => {
  assert.deepStrictEqual([...NETWORKS], ['mainnet', 'testnet', 'devnet']);
  assert.deepStrictEqual(Object.keys(NETWORK_VERSION), [...NETWORKS]);
  for (const network of NETWORKS) {
    assert.strictEqual(NETWORK_VERSION[network], CHAIN_VERSION.V1);
    assert.deepStrictEqual(CHAIN_SCHEMES[NETWORK_VERSION[network]], [SCHEME_ED25519_MLDSA65]);
  }
});

test('NETWORK_CHAIN_IDS: mainnet has chain id 1, testnet 2 and 3, devnet 4 and 5, and no id is used twice', () => {
  assert.deepStrictEqual({ ...CHAIN_ID }, { MAINNET: 1, TESTNET_1: 2, TESTNET_2: 3, DEVNET_1: 4, DEVNET_2: 5 });
  assert.deepStrictEqual(Object.keys(NETWORK_CHAIN_IDS), [...NETWORKS]);
  assert.deepStrictEqual(NETWORK_CHAIN_IDS.mainnet, [CHAIN_ID.MAINNET]);
  assert.deepStrictEqual(NETWORK_CHAIN_IDS.testnet, [CHAIN_ID.TESTNET_1, CHAIN_ID.TESTNET_2]);
  assert.deepStrictEqual(NETWORK_CHAIN_IDS.devnet, [CHAIN_ID.DEVNET_1, CHAIN_ID.DEVNET_2]);
  const all = NETWORKS.flatMap(network => NETWORK_CHAIN_IDS[network]);
  assert.strictEqual(new Set(all).size, all.length);
  assert.deepStrictEqual([...all].sort(), Object.values(CHAIN_ID).sort());
});

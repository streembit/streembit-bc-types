/**
 * Chain-level constants of the Streembit blockchain
 */

// The protocol versions of the chain. A transaction and a block header carry the version.
export const CHAIN_VERSION = {
    V1: 1
} as const;

// The networks of the chain
export const NETWORKS = ['mainnet', 'testnet', 'devnet'] as const;
export type NetworkName = typeof NETWORKS[number];

// The protocol version each network runs
export const NETWORK_VERSION: Readonly<Record<NetworkName, number>> = {
    mainnet: CHAIN_VERSION.V1,
    testnet: CHAIN_VERSION.V1,
    devnet: CHAIN_VERSION.V1
};

// The chain ids of the chain's networks
export const CHAIN_ID = {
    MAINNET: 1,
    TESTNET_1: 2,
    TESTNET_2: 3,
    DEVNET_1: 4,
    DEVNET_2: 5
} as const;

// The chain ids of each network; the first is the one a client uses when it names none
export const NETWORK_CHAIN_IDS: Readonly<Record<NetworkName, readonly number[]>> = {
    mainnet: [CHAIN_ID.MAINNET],
    testnet: [CHAIN_ID.TESTNET_1, CHAIN_ID.TESTNET_2],
    devnet: [CHAIN_ID.DEVNET_1, CHAIN_ID.DEVNET_2]
};

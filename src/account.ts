/**
 * Account types for Streembit blockchain
 * Account-based model as per white paper section "Streembit Account-Based Transaction Model"
 * Single address for both users and contracts
 */

// The two version bytes of an address, first byte high; the payload is 32 bytes
export const ADDRESS_PREFIX_USER = 0xAA2B;      // 0xAA 0x2B: 'SB' prefix for user accounts
export const ADDRESS_PREFIX_CONTRACT = 0x4B87;  // 0x4B 0x87: 'CB' prefix for contract addresses


// Account types
export enum AccountType {
    USER = 'user',
    CONTRACT = 'contract'
}

// Account metadata stored at acct/<address>/meta
export interface AccountMeta {
    // Account classification
    type: AccountType;

    // Contract-specific fields (only for contract accounts)
    cid?: string;                // 32-byte Contract ID (hex) if contract
    codeHash?: string;           // Code hash (hex) if contract
    deployedAt?: number;         // Block index when deployed if contract

    // Versioning
    version: number;             // Currently 1
}

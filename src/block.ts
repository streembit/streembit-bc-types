/**
 * Block types for Streembit blockchain
 * As defined in white paper section "Block production" and master spec section 4.1
 */

import type { Transaction, TransactionSignature } from './transaction';
import type { AssetId } from './asset';


// The creator's signature envelope (publickey, scheme, signature) with the creator's id
export interface CreatorApproval extends TransactionSignature {
    creatorId: string;              // address or 32B id
}

/** One verdict of the set attestation: the transaction id and whether the validator found it valid. */
export interface SetVerdict {
    txid: string;
    valid: boolean;
}

/**
 * The attestation of the set the block was built from. The validator signs once per set, over the
 * deterministic JSON of { setNumber, parentHash, verdicts }. A transaction is attested when its txid is
 * marked valid here. The fee of every included transaction goes to the attester's address.
 */
export interface SetAttestation {
    setNumber: number;              // The creator's set counter, for the logs
    parentHash: string;             // Hash of the block the set was checked on; equals BlockHeader.parentHash
    validatorId: string;            // Node id of the attesting validator
    publickey: string[];            // Attester's public key, as in the signature envelope
    scheme: string;                 // Signature scheme of the attester's key
    verdicts: SetVerdict[];         // One per transaction of the set, in set order
    signature: string[];            // Over the attestation preimage, see above; one per component of the scheme
}

export interface BlockHeader {
    // Network identifier for replay protection
    chainId: number;                        // u32 as per white paper

    // Protocol version
    version: number;                        // Currently 1

    // Merkle roots
    txRoot: string;                         // rename merkleRoot -> txRoot
    timestamp: number;                      // Unix timestamp
    parentHash: string;                     // Hash of the previous block; GENESIS_PARENT_HASH for the first block
    attestation: SetAttestation;            // The set attestation the block carries
    creatorApproval: CreatorApproval;
}

export interface Block {
    header: BlockHeader;
    transactions: Transaction[];  
}

// The parent of the first block: an empty chain has this value as its tip
export const GENESIS_PARENT_HASH: string = '0'.repeat(64);

// For storage: bidx/<blockHash> -> BlockIndex
export interface BlockIndex {
    hash: string;                   // Block hash (hex)
    blockCount: number;             // Sequential block number (1, 2, 3, ...)
    timestamp: number;              // Unix timestamp
    txCount: number;                // Number of transactions
    totalValue: string;             // Total transaction value
    creatorId: string;              // Creator ID
    stateHash?: string;             // Hash (hex) over the ordered state writes of the block's pass
}

// For storage: statediff/<height> -> StateDiff, written in the block's batch for the read mirror
export type StateDiffRole = 'sent' | 'received' | 'contract' | 'fee';

export interface StateDiffTxEntry {
    txid: string;                   // Transaction in the block that touched the account
    role: StateDiffRole;            // The account's role in that transaction
    change: string;                 // Signed decimal change to the balance, e.g. "-5.01" or "0.01"
}

export interface StateDiffAccount {
    address: string;
    asset: AssetId;
    balance: string;                // Balance after the block; "0" when the key was deleted
    sequence?: number;              // Sequence after the block, present only when the block wrote it
    transactions: StateDiffTxEntry[];
}

/**
 * A state cell the block wrote: one entry per key, the key's value after the block's last transaction,
 * the stored bytes decoded as UTF-8 text, null for a deletion. Only keys under sc/ (contract cells), identity/
 * (identity attestations), lookup/request/ (lookup requests), validator/ (validator records, deposit owners and
 * the validator list), acnode/ (Accountable Node records, events and the node list), contract/name/ (the address
 * of a contract by its name) and governance/ (the governance and mint rules), and the key acct/<address>/meta
 * (an account's metadata; for a contract its code versions and location); nothing else.
 */
export interface StateDiffCell {
    key: string;
    value: string | null;
}

export interface StateDiff {
    height: number;
    hash: string;                   // Hash of the block the diff belongs to
    accounts: StateDiffAccount[];
    cells: StateDiffCell[];         // Required, possibly empty, sorted by key; the mirror refuses a diff without it
}

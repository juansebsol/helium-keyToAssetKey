# Helium Key-to-Asset PDA Derivation

Derives the `key_to_asset` Program Derived Address (PDA) for a Helium entity key on Solana.

## How It Works

1. The entity key string is decoded from **base58** (default) or **UTF-8** into a byte buffer.
2. The buffer is **SHA-256 hashed**.
3. The hash is used as a seed alongside the HNT DAO to derive the PDA via `PublicKey.findProgramAddressSync` with seeds `["key_to_asset", dao, hashed_entity_key]` against the Helium Entity Manager program (`hemjuPXBpNvggtaUnN1MwT3wrdhttKEfosTcc2P9Pg8`).

The DAO key is automatically derived from the HNT mint (`hntyVP6YFm1Hg25TN9WGLqM12b8TQmcknKrdu1oxWux`) using the Helium Sub-DAOs program (`hdaoVTCqhfHHo75XdAMxBKdUqvq1i5bF23sisBqVgGR`).

## Setup

```bash
npm install
```

## Usage

```bash
npx ts-node key_to_asset.ts <entity_key_str> [b58|utf8]
```

| Argument         | Required | Description                                      |
|------------------|----------|--------------------------------------------------|
| `entity_key_str` | Yes      | The entity key string to convert                 |
| `encoding`       | No       | `b58` (default) or `utf8` — how to decode the key |

### Base58 entity key (default)

```bash
npx ts-node key_to_asset.ts "1trSusewsW2pCm9EP8mcoQsKLCeQMhpd4CEU9..."
```

### UTF-8 entity key

```bash
npx ts-node key_to_asset.ts "my-entity-key" utf8
```

### Example output

```
DAO:              BQ3MCuTT5zVBhNfQ4SjMh3NPVhFy73MPV8rjfq5d1zie
Encoding:         b58
Entity key:       1trSusewsW2pCm9EP8mcoQsKLCeQMhpd4CEU9...
key_to_asset PDA: J91bfLt3LXeTS38pRHZavV8k3KEzRaUPANiH1RFg8ziv
```

## Dependencies

- `@solana/web3.js` — Solana PDA derivation
- `js-sha256` — SHA-256 hashing
- `bs58` — Base58 encoding/decoding
- `ts-node` / `typescript` — TypeScript execution

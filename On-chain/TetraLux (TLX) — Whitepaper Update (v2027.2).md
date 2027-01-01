# TetraLux ($TLX) — Whitepaper & On-Chain Specification (v2027.2)

**Release Date:** December 25, 2026 (CET)  
**Version:** `v2027.2` (supersedes `v2027.1`)  
**Network:** Solana (Native SPL Token Program)  
**Contract Address (Mint):** `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`

---

## 1. Abstract & Vision

**TetraLux (TLX)** is a community-oriented Solana SPL token built around verifiable on-chain transparency, decentralized liquidity infrastructure, and long-term structural stability. Every core metric—supply distribution, liquidity pool balances, contract authorities, and time-locked reserves—is published with direct on-chain verification links.

---

## 2. Technical Architecture & Smart Contract Parameters

| Parameter | Verified On-Chain Value (Dec 25, 2026) |
| :--- | :--- |
| **Token Name / Symbol** | TetraLux (`TLX`) |
| **Blockchain / Standard** | Solana · Native SPL Token Program (`TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA`) |
| **Mint Address** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` |
| **Decimals** | `9` |
| **Current Supply** | `99,999,978.824748471 TLX` (`99,999,978.82 TLX` as of 1 Jan 2027; initial `100,000,000 TLX`; 9 decimals) |
| **Burned** | `21.175251529 TLX` (`21.18 TLX` as of 1 Jan 2027). The project runs no automatic or scheduled burns; holders can burn their own TLX. |
| **Program Upgradeable** | `No` (Standard non-upgradeable SPL Token Program; no Token-2022 transfer fee) |
| **Mint Authority** | `Revoked` (`null` / `NO`) |
| **Freeze Authority** | `Revoked` (`NO`) |
| **Metadata Mutability** | `Mutable` (`isMutable: 1`) |
| **Update Authority** | `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z` |
| **Metadata URI** | `https://ipfs.io/ipfs/bafkreihlom2ssvzwyfz6ylk73wbdu4ycwjaxypcilcekqmy3e6fkkje3sq` |
| **Seller Fee Basis Points** | `0` (`0%` royalty) |

---

## 3. Tokenomics & Verified On-Chain Allocation

Based on the full Solscan holder export (`33` unique wallets / `34` token accounts; `34` holders on the 08:19 CET Solscan counter):

### Core Pillars
- **Strategic Reserve:** `50,001,245.00 TLX` (`50.00%`)
- **Liquidity & DEX Infrastructure** *(LP wallets + Jupiter addresses + active Raydium pools)*: `40,893,636.41 TLX` (`40.89%`)
- **Community & Individual Holdings** *(VeresB + 24 User wallets)*: `7,145,098.65 TLX` (`7.15%` — `4.55%` excluding the `2.60%` Update Authority wallet)
- **StakePoint 1-Year Time Locks** *(through Dec 20, 2027)*: `1,960,000.00 TLX` (`1.96%`)

### Detailed Allocation Table

| Category | Wallet / Identifier | Wallets / TA | Amount (TLX) | Share |
| :--- | :--- | :---: | ---: | ---: |
| **Strategic Reserve** | `FZuCYECtrcKCMq62dmeN9hX4yYnYQ9P6bnM27sCBpzyC` | 1 / 1 | `50,001,245.00` | `50.00%` |
| **WSOL-TLX LP Wallet (Dev)** | `AgwAVqtaxGy2B2PbGnPSKtjLYQecV5hEfMMcC4ditv77` | 1 / 1 | `35,000,000.00` | `35.00%` |
| **TLX-USDC LP Wallet** | `8BoMXwdVRLszBQgT3st2y1M87Mr4peXArSPVa9yzEj2F` | 1 / 1 | `2,679,866.97` | `2.68%` |
| **VeresB (Update Authority)** | `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z` | 1 / 1 | `2,600,000.00` | `2.60%` |
| **Major Users (> 550k TLX)** | `1.User`, `4.User` | 2 / 2 | `3,003,727.02` | `3.00%` |
| **Jupiter Aggregator Addresses** | `EWoC8e...`, `2Sc1gW...` | 2 / 2 | `2,000,000.00` | `2.00%` |
| **StakePoint Locks (until Dec 20, 2027)** | `DcsH9a...`, `GPD9Xs...` | 2 / 2 | `1,960,000.00` | `1.96%` |
| **Active Raydium CPMM Pools** | `GpMZbS...` (WSOL-TLX + TLX-USDC) | 1 / 2 | `1,213,769.44` | `1.21%` |
| **User Category (≤ 550k TLX)** | 9 labeled + 13 other wallets | 22 / 22 | `1,541,371.62` | `1.54%` |
| **Total (Dec 25, 2026 holder export)** | **Full Coverage** | **33 / 34** | **`99,999,980.06`** | **`100.00%`** |

On-chain supply as of 1 Jan 2027 is `99,999,978.82 TLX` (`99,999,978.824748471`); `21.18 TLX` (`21.175251529`) have been burned in total. The allocation rows above remain the Dec 25, 2026 holder export. The project runs no automatic or scheduled burns; holders can burn their own TLX.

---

## 4. Decentralized Liquidity & Time-Lock Infrastructure

### Active Raydium CPMM Pools (Dec 25, 2026 · 08:30–08:32 CET)

| Pair | Pool Address | TLX Balance | Counterparty | TVL (USD) | 24h Vol. |
| :--- | :--- | ---: | ---: | ---: | ---: |
| **TLX-USDC** | `5aP8Cr13pjASoCN5YnwoJotWanNd55DNeZZ8vNGpJoae` | `604,578.47` (`$119.77`) | `119.88 USDC` (`$119.88`) | `$239.66` | `$2.71` |
| **WSOL-TLX** | `FRcF71hAoizin9dsUmZEN3UEzKMJqB3FcwYTkP52hcxZ` | `609,190.96` (`$120.69`) | `1.96 WSOL` (`$120.82`) | `$241.51` | `$2.51` |
| **Total** | — | **`1,213,769.43`** (`$240.46`) | **`$240.70`** | **`$481.17`** | **`$5.22`** |

### Active StakePoint Token Locks (365 Days · Until Dec 20, 2027)

| Lock ID / Pool ID | Nominal | Net Locked (`−2%` fee) | Creator Wallet | PDA Holding Address |
| :--- | ---: | ---: | :--- | :--- |
| **`#1002`** (`lock 767844`) | `1,500,000 TLX` | **`1,470,000 TLX`** | `6HXGpuDN...91eC4jZJ` (`1.User`) | `DcsH9aiMsXx3...tbkXrZyB1EvK` |
| **`#1004`** (`lock 742337`) | `500,000 TLX` | **`490,000 TLX`** | `AgwAVqta...C4ditv77` (`Dev/LP`) | `GPD9XsNyem8N...ZKB16BvGrhcE` |

*(The exact `2%` difference reflects StakePoint's standard token-locker lock/unlock fee.)*

---

## 5. Risk Disclosures & Transparency Roadmap

1. **Concentration Risk:** The Strategic Reserve (`50.00%`) and the WSOL-TLX LP/Dev wallet (`35.00%`) hold `85.00%` of total supply. Introducing multisig custody or a public release schedule is a key trust-building priority.
2. **Liquidity Depth & Slippage:** Active Raydium CPMM TVL stands at `$481.17` (`~$240.70` in USDC/WSOL quote reserves), meaning small sells can cause significant price slippage.
3. **LP Lock Verification:** While GeckoTerminal displays a lock indicator, RugCheck flags `99.76%` unlocked LP. Verifying the Genesis LP lock transactions remains an active checklist item.
4. **Metadata Finalization:** Metadata is currently mutable (`isMutable: 1`). Finalizing `isMutable: 0` may be considered once official project links are updated.

---

## 6. Official Links & Verification Directory

### Official Ecosystem & Community
- **Portal:** https://veresbarnabas97-ui.github.io/TetraLux-Portal/
- **X (Twitter):** https://x.com/TetraL4212
- **Telegram Group:** https://t.me/TetraLuxGroup
- **TetraLuxBot:** https://t.me/TetraLuxBot

### On-Chain Proof & Security
- **StakePoint Lock (1):** https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9?t=1797789826
- **StakePoint Lock (2):** https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq?t=1797866400
- **RugCheck:** https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3

### Trade & Liquidity
- **Jupiter Swap:** https://jup.ag/swap
- **Solana Compass:** https://solanacompass.com/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3
- **Raydium Pools:** https://raydium.io/liquidity-pools/?token=5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3
- **Jupiter Swap Guide:** https://docs.jup.ag/user-docs/guides/swap/swap-on-jupiter

### Charts, Trackers & Voting
- **DEX Screener (TLX/SOL):** https://dexscreener.com/solana/frcf71haoizin9dsumzen3uezkmjqb3fcwytkp52hcxz
- **Live Coin Watch:** https://www.livecoinwatch.com/price/TetraLux-_TLX
- **Blockspot:** https://blockspot.io/coin/tetralux-tlx/
- **Top100Token:** https://top100token.com/solana/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3
- **CoinCatapult:** https://www.coincatapult.com/coin/tetralux-tlx-5vxfqn

---
*Always verify the contract & do your own research. (NFA / DYOR)*
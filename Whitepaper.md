# 📄 TetraLux (`$TLX`) — Official Technical Whitepaper (2027 Edition)
### Zero-Inflation Solana DeFi Liquidity Architecture, 90-Day NFT Yield Vault & Token-Gated Web3 Lore
### Zéró Inflációs Solana DeFi Likviditási Architektúra, 90 Napos NFT Hozam Vault és Web3 Ökoszisztéma

---

- **Document Version / Verzió:** `v2027.0-FINAL`
- **Network / Hálózat:** Solana Mainnet-Beta (`65,000+ TPS`, `~$0.0001` avg. fee)
- **Token Contract Address (`$TLX` CA):** `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` - **Treasury & Liquidity Wallet:** `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z` - **Anchor Vault Program ID:** `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` - **Metaplex Core Collection Mint:** `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` - **Official Web3 Portal:** https://veresbarnabas97-ui.github.io/TetraLux-Portal/ - **Official TetraComics Reader:** https://tetracomics.veres-barnabas97.workers.dev/ - **24/7 Web3 Telegram Assistant:** https://t.me/TetraLuxBot  ---  ## 🇬🇧 PART I — TECHNICAL WHITEPAPER (ENGLISH)  ### 1. Executive Summary **TetraLux (`$TLX`) 2027** is a verifiable, fixed-supply Web3 ecosystem engineered on the Solana blockchain. Rather than relying on inflationary emissions or speculative mechanics, TetraLux anchors its value proposition on four transparent, on-chain pillars:

1. **Immutable Fixed Supply (`100,000,000 TLX`):** Deployed as a standard Solana SPL Token with its `Mint Authority` permanently revoked on-chain—guaranteeing `0%` future token inflation.
2. **Dual-Pool Raydium Liquidity & Verifiable Locks:** Active `SOL/TLX` and `USDC/TLX` automated market maker (AMM) pools backed by three on-chain StakePoint lock certificates and transitioning into the **2027 4,000,000 TLX Symmetrical Lock Architecture**.
3. **100x TetraDiamond NFTs (`#001 – #100`) & 90-Day Anchor Vault:** A strictly capped 100-piece Metaplex Core collection paired with a custom Rust Anchor smart contract (`tetradiamond_nft_vault`) offering a deterministic `+10%` (`$1.00 USD` in `$TLX`) holding reward after 90 consecutive days (`7,776,000` seconds) without secondary listing or transfer.
4. **Live Token-Gated Digital Lore (`TetraComics`):** A 4-part, 29-page sci-fi comic series deployed on Cloudflare Workers where Part 1 (`pages 1–11`) is freely readable and Chapters 2–4 (`pages 12–29` + HD PDF) unlock via on-chain `$5.00 USD` `$TLX` verification.  ---  ### 2. Tokenomics & Supply Integrity  \vert{} Parameter \vert{} Specification \vert{} On-Chain Verification \vert{} \vert{} :--- \vert{} :--- \vert{} :--- \vert{} \vert{} **Token Name & Ticker** \vert{} TetraLux (`$TLX`) | Solana SPL Token Standard |
| **Contract Address (CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` | [Solscan Explorer](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Maximum Total Supply** | `100,000,000 TLX` (Fixed) | Hard-capped on Solana Mainnet |
| **Mint Authority** | **Revoked / Disabled (`null`)** | Zero new tokens can ever be minted |
| **DEX Routing** | Raydium AMM & Jupiter v3 Aggregator | Direct `SOL/TLX` & `USDC/TLX` pairs |
| **Primary Utility** | TetraComics Unlock (`$5` in `$TLX`), 90d NFT Yield Rewards, LP Provisioning | Verified on-chain via `@TetraLuxBot` & Web3 UI |

#### Supply Design Principles
- **Zero Inflation Guarantee:** With `Mint Authority` permanently disabled, dilution risk is mathematically eliminated.
- **Direct Utility Demand:** Real ecosystem utility—such as unlocking the full 29-page `TetraComics` edition (`$5.00 USD` in `$TLX`) and distributing 90-day `TetraDiamond` yield rewards (`$1.00 USD` in `$TLX` per NFT)—creates continuous organic token velocity across Solana DEXs.

---

### 3. Liquidity & On-Chain Lock Architecture

#### 3.1 Active Genesis StakePoint Locks (Verified On-Chain)
TetraLux maintains three publicly auditable time-lock contracts on StakePoint covering both liquidity pool (LP) tokens and strategic token reserves:

1. **Lock #1 — `USDC / TLX` Liquidity Pool (`112.29 TLX-USDC LP`):**  
   https://stakepoint.app/locks/cmw62o5iy0000l608kgfr77xs?t=1794058570
2. **Lock #2 — `SOL / TLX` Liquidity Pool (`750.00 TLX-WSOL LP`):**  
   https://stakepoint.app/locks/cmw6g1zur0000lf08y2zt7tdr
3. **Lock #3 — Strategic Token Reserve (`2,000,000 TLX`):**  
   https://stakepoint.app/locks/cmw6gvtej0000jx08bpj4h9pw

#### 3.2 2027 Symmetrical Liquidity & Lock Structure (`4,000,000 TLX`)
For the 2027 operational cycle (stable production freeze through `2027-04-20`), liquidity provisioning and reserve locking follow a balanced three-tier allocation totaling **4,000,000 TLX**:

| Tier / Pool | Token & Quote Allocation | Lock Duration | Purpose |
| :--- | :--- | :--- | :--- |
| **Pillar 1: `SOL / TLX` Pool** | `1,000,000 TLX - 200 USDC in SOL` | **Lock 1 month** | Deep SOL-pair trading liquidity on Raydium |
| **Pillar 2: `USDC / TLX` Pool** | `1,000,000 TLX - 200 USDC` | **Lock 1 month** | Stablecoin price parity & low-slippage routing |
| **Pillar 3: Strategic Reserve** | `2,000,000 TLX` | **Lock 3 months** | Long-term ecosystem & treasury stability lock |

---

### 4. TetraDiamond NFT Protocol & 90-Day Yield Vault

The **TetraDiamond NFT Collection (`#001 – #100`)** bridges digital collectibles with deterministic DeFi yield through a dual-layer Solana architecture:

- **Asset Layer (Metaplex Core `mpl-core`):**  
  Collection Mint `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` hosts 100 uniquely numbered cards (`001.json` – `100.json`) with verified on-chain metadata and artwork.
- **Vault & Escrow Layer (Anchor Smart Contract):**  
  Program ID `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` (`tetradiamond_nft_vault`) manages collection state (`CollectionConfig` PDA) and individual holder certificates (`DiamondCertificate` PDA).

#### Mathematical & Programmatic Mechanics
1. **Entry Cost:** Fixed at `$10.00 USD` payable in `SOL` (dynamically converted via live DEX oracle rates at mint time).
2. **Certificate Initialization (`mint_diamond_nft`):** Upon minting serial `#001–#100`, the contract initializes a `DiamondCertificate` PDA recording:
   - `serial_number` (`1..100`)
   - `nft_mint` (Metaplex Core Asset Pubkey)
   - `initial_holder` (Buyer's Solana wallet)
   - `mint_timestamp` ($t_0$) and `unlock_timestamp` ($t_0 + 7,776,000\text{ s}$)
3. **Holding Condition (`90 Days`):** The holder must keep the NFT continuously in their original minting wallet without listing or transferring it for `90 days` (`7,776,000` seconds).
4. **Reward Claim (`claim_90d_tlx_reward`):** Once `clock.unix_timestamp >= unlock_timestamp`, the smart contract verifies Metaplex Core ownership directly from account bytes (`MPL_CORE_PROGRAM_ID`) and transfers `+10%` (`$1.00 USD` equivalent in `$TLX`) from the `reward_vault` SPL token account to the holder.  ---  ### 5. TetraComics — Token-Gated Web3 Lore (`LIVE`)  **TetraComics** (`https://tetracomics.veres-barnabas97.workers.dev/`) demonstrates practical consumer Web3 utility for `$TLX`:

- **Format:** 4 complete chapters (`29` full-color illustrated pages) in Hungarian and English (`story.json`).
- **Freemium Access Model:**
  - **Part 1 (`Pages 1–11`):** Free public preview (*The Light of the Stars & Defense of Budapest*).
  - **Parts 2–4 (`Pages 12–29` + Downloadable HD PDF):** Unlocked by sending `$5.00 USD` worth of `$TLX` to the Treasury wallet (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) and verifying the transaction signature (`TX_HASH`) directly on-chain in the browser or via `@TetraLuxBot` (`/verify_comic`).  ---  ### 6. System Architecture & Cross-Platform Synchronization  All four TetraLux repositories operate as a unified, fault-tolerant stack:  - **`TetraLux-Portal` (GitHub Pages):** Frontend Web3 portal featuring Phantom/Solflare wallet connection, live RPC balance queries, Raydium Swap & Liquidity calculators, embedded Jupiter Terminal v3, and interactive `#001–#100` NFT selector. - **`TetraLux-Telegram` (Railway Worker):** Python `asyncio` microservice (`bot.py`) performing real-time Solana RPC transaction parsing (`getTransaction`), Metaplex Core auto-minting, persistent state tracking, and 6-hour automated market reports to `@TetraLux00`. - **`TetraDiamond-NFT` (Anchor & Metaplex Core):** Rust smart contract (`anchor-lang 0.30.1`) and Umi deployment scripts. - **`TetraComics` (Cloudflare Workers):** Edge-cached comic reader with client-side Solana JSON-RPC token transfer verification.  --- ---  ## 🇭🇺 II. RÉSZ — TECHNIKAI FEHÉR KÖNYV (MAGYAR)  ### 1. Vezetői Összefoglaló A **TetraLux (`$TLX`) 2027** egy transzparens, fix kínálatú Web3 ökoszisztéma a Solana blokkláncon. Inflációs kibocsátás vagy spekulatív mechanizmusok helyett négy, blokkláncon ellenőrizhető pillérre épít:

1. **Változtathatatlan Fix Kínálat (`100 000 000 TLX`):** Standard Solana SPL tokenként működik, amelynek `Mint Authority` jogosultsága véglegesen vissza lett vonva — így a jövőbeli infláció garantáltan `0%`.
2. **Kettős Raydium Likviditás és Igazolt Zárolások:** Élő `SOL/TLX` és `USDC/TLX` poolok három blokkláncon ellenőrizhető StakePoint zárolással, valamint a **2027-es 4 000 000 TLX-es szimmetrikus likviditási és zárolási struktúrával**.
3. **100 db TetraDiamond NFT (`#001 – #100`) és 90 Napos Anchor Vault:** Szigorúan 100 darabra limitált Metaplex Core kollekció egyedi Rust Anchor okosszerződéssel (`tetradiamond_nft_vault`), amely 90 nap (`7 776 000` mp) listázásmentes tartás után garantált **+10% (`$1.00 USD` értékű `$TLX`)** hozamot fizet ki.
4. **Élő Token-Gated Digitális Képregény (`TetraComics`):** A Cloudflare Workers felületén futó 4 részes, 29 oldalas sci-fi képregény, amelynek 1. része (`1–11. oldal`) ingyenesen olvasható, a 2–4. rész (`12–29. oldal` + letölthető HD PDF) pedig `$5.00 USD` értékű `$TLX` tokennel oldható fel.  ---  ### 2. Tokenomika és Kínálati Biztonság  \vert{} Paraméter \vert{} Specifikáció \vert{} Blokklánc Igazolás \vert{} \vert{} :--- \vert{} :--- \vert{} :--- \vert{} \vert{} **Token Név és Ticker** \vert{} TetraLux (`$TLX`) | Solana SPL Token Standard |
| **Szerződéscím (CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` | [Solscan Explorer](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Maximális Kínálat** | `100 000 000 TLX` (Fix) | Solana Mainneten rögzítve |
| **Mint Authority** | **Visszavonva (`null`)** | Új token soha nem verhető |
| **DEX Elérhetőség** | Raydium AMM és Jupiter v3 Aggregátor | Közvetlen `SOL/TLX` és `USDC/TLX` párok |
| **Valós Hasznosság** | TetraComics feloldás (`$5` TLX-ben), 90 napos NFT hozam, LP | On-chain ellenőrizve (`@TetraLuxBot` & Portál) |

---

### 3. Likviditási és Zárolási Architektúra

#### 3.1 Aktív Genesis StakePoint Zárolások (Blokkláncon Igazolva)
1. **Lock #1 — `USDC / TLX` Likviditási Pool (`112.29 TLX-USDC LP`):**  
   https://stakepoint.app/locks/cmw62o5iy0000l608kgfr77xs?t=1794058570
2. **Lock #2 — `SOL / TLX` Likviditási Pool (`750.00 TLX-WSOL LP`):**  
   https://stakepoint.app/locks/cmw6g1zur0000lf08y2zt7tdr
3. **Lock #3 — Stratégiai Token Tartalék (`2 000 000 TLX`):**  
   https://stakepoint.app/locks/cmw6gvtej0000jx08bpj4h9pw

#### 3.2 2027 Szimmetrikus Likviditási és Zárolási Struktúra (`4 000 000 TLX`)
A 2027-es ciklusban (stabil rögzítés `2027.04.20`-ig) a likviditási poolok és a tartalék zárolása három átlátható pillérre oszlik, összesen **4 000 000 TLX** értékben:

| Pillér / Pool | Token és Ellenérték Allokáció | Zárolási Időtartam | Funkció |
| :--- | :--- | :--- | :--- |
| **1. Pillér: `SOL / TLX` Pool** | `1,000,000 TLX - 200 USDC in SOL` | **Lock 1 month** | Mély SOL-pár kereskedési likviditás a Raydiumon |
| **2. Pillér: `USDC / TLX` Pool** | `1,000,000 TLX - 200 USDC` | **Lock 1 month** | Stabilcoin árparitás és alacsony slippage |
| **3. Pillér: Stratégiai Tartalék** | `2,000,000 TLX` | **Lock 3 months** | Hosszú távú ökoszisztéma- és kincstári stabilitás |

---

### 4. TetraDiamond NFT Protokoll és 90 Napos Hozam Vault

A **TetraDiamond NFT Kollekció (`#001 – #100`)** a Metaplex Core (`4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw`) szabványt és a `tetradiamond_nft_vault` (`8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB`) Anchor okosszerződést ötvözi:

1. **Belépési Ár:** Fix `$10.00 USD` értékű `SOL` (valós idejű DEX árfolyam alapján számítva).
2. **Blokklánc Tanúsítvány (`DiamondCertificate` PDA):** Minteléskor a szerződés rögzíti a sorszámot (`#001–#100`), az NFT címét, az eredeti vásárló tárcáját, valamint a `90 napos` (`7 776 000` másodperces) lejárati időbélyeget.
3. **Hozam Lehívása (`claim_90d_tlx_reward`):** Amennyiben a tulajdonos 90 napon át listázás és átruházás nélkül tartja az NFT-t a tárcájában, az okosszerződés ellenőrzi a Metaplex Core tulajdonjogot, és kiutalja a garantált **+10% (`$1.00 USD` értékű `$TLX`)** jutalmat.  ---  ### 5. Jogi Nyilatkozat / Disclaimer *A TetraLux (`$TLX`) és a TetraDiamond NFT digitális kriptoeszközök a Solana blokkláncon. A jelen dokumentum technikai és tájékoztató célokat szolgál, és nem minősül befektetési tanácsadásnak. Mindig ellenőrizd a hivatalos szerződéscímet (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`).*

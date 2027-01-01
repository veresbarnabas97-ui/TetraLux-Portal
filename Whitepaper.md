# 📄 TetraLux (`$TLX`) — Official Technical Whitepaper (2027 Edition)

> **Document version / Verzió:** `v2027.2` · **Updated / Frissítve:** `2026-12-31` · **Instagram:** [@tetralux1](https://www.instagram.com/tetralux1) · **Address registry / Címregiszter:** [ADDRESS-REGISTRY.md](./ADDRESS-REGISTRY.md)
### Zero-Inflation Solana DeFi Liquidity Architecture, 90-Day NFT Holding Reward & Token-Gated Web3 Ecosystem
### Zéró Inflációs Solana DeFi Likviditási Architektúra, 90 Napos NFT Hozam Vault és Web3 Ökoszisztéma

> **🌐 Language / Nyelv:** [🇬🇧 English Version](#english) • [🇭🇺 Magyar Verzió](#magyar)
>
> **📌 Status / Állapot:** Public feature development is in a **Stability Freeze through April 20, 2027 (`2027-04-20`)**. This edition consolidates verified on-chain milestones, the active 365-day StakePoint reserve lock (`2,000,000 $TLX nominal / 1,960,000 $TLX net locked`), and official ecosystem documentation.
>
> **📌 Státusz:** A nyilvános funkciófejlesztések **`2027.04.20`-ig stabilitási rögzítés (freeze)** alatt állnak. Jelen kiadás az igazolt on-chain mérföldköveket, az aktív 365 napos StakePoint zárolást (`2 000 000 $TLX nominális / 1 960 000 $TLX nettó zárolva`) és a hivatalos ökoszisztéma-dokumentációt foglalja össze.

---

### 🏛️ Official Protocol Registry / Hivatalos Protokoll Nyilvántartás

| Field / Mező | Official Value / Hivatalos Adat |
| :--- | :--- |
| **Document Version / Verzió** | `v2027.2` (Updated: December 31, 2026) |
| **Network / Hálózat** | Solana Mainnet-Beta (`~65,000+` theoretical TPS, `~$0.0001` avg. fee) |
| **Launch / Indulás** | November 2026 (Early-Stage Micro-Cap Phase: `~$15K–$19K` tracker snapshot) |
| **Token Contract Address (`$TLX` CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` *(Verify: `5vxfq...EqA3`)* |
| **Cold Treasury & Liquidity Wallet** | `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z` |
| **Anchor Vault Program ID** | `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` |
| **Metaplex Core Collection Mint** | `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` |
| **Official Web3 Portal** | https://veresbarnabas97-ui.github.io/TetraLux-Portal/ |
| **Official TetraComics Reader** | https://tetracomics.veres-barnabas97.workers.dev/ |
| **24/7 Web3 Telegram Assistant** | https://t.me/TetraLuxBot (`@TetraLuxBot`) |
| **Community Group / Csoport** | https://t.me/TetraLuxGroup (`@TetraLuxGroup`) |
| **Announcement Channel / Csatorna** | https://t.me/TetraLux00 (`@TetraLux00`) |
| **Official X (Twitter)** | https://x.com/TetraL4212 (`@TetraL4212`) |

---

<a id="english"></a>

## 🇬🇧 PART I — TECHNICAL WHITEPAPER (ENGLISH)

### 1. Executive Summary

**TetraLux (`$TLX`) 2027** is an early-stage, fixed-supply Web3 ecosystem built natively on Solana (launched November 2026, operating in a micro-cap phase of approximately `$15K–$19K` across public trackers as of December 2026). Rather than relying on inflationary token emissions or opaque mechanics, TetraLux anchors its framework on four verifiable, on-chain pillars:

1. **Immutable Fixed Supply (`100,000,000 TLX`):** Deployed as a standard Solana SPL Token with its `Mint Authority` permanently revoked (`null`) on-chain—disabling further token minting under the SPL Token program (`0%` inflation).
2. **Dual-Pool Raydium Liquidity & Active 365-Day StakePoint Lock:** Active `WSOL/TLX` and `TLX/USDC` automated market maker (AMM) pools paired with **`2,000,000 $TLX nominal / 1,960,000 $TLX net locked` (`2%` nominal / `1.96%` net of max supply) currently locked on StakePoint for 365 days** (`Lock #1002` + `Lock #1004`, unlocking **December 20, 2027**), plus a pre-funded `$0.0003` (`$30K mcap`) pool top-up milestone.
3. **100× TetraDiamond NFTs (`#001 – #100`) & 90-Day Anchor Vault:** A strictly capped 100-piece Metaplex Core collection paired with a custom Rust Anchor smart contract (`tetradiamond_nft_vault`) offering a deterministic `nem garantált közösségi jutalom` (`$1.00 USD` in `$TLX`) holding reward after 90 consecutive days (`7,776,000` seconds) without secondary listing or transfer.
4. **Live Token-Gated Digital Lore (`TetraComics`):** A complete **10-chapter, 109-page** sci-fi comic series (with a downloadable HD PDF) deployed on Cloudflare Workers. Chapters 1–4 (`Pages 1–49`) are freely readable, Parts 5–10 unlock individually via on-chain `$TLX` verification (`$1.00 USD each` in `$TLX`), and `TetraDiamond NFT` holders receive automatic **no NFT-based access yet** to the current Chapters 1–10 and the PDF.

---

### 2. Tokenomics & Supply Integrity

| Parameter | Specification | On-Chain Verification |
| :--- | :--- | :--- |
| **Token Name & Ticker** | TetraLux (`$TLX`) | Solana SPL Token Standard |
| **Contract Address (CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` | [Solscan Explorer](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) • [RugCheck](https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Maximum Total Supply** | `100,000,000 TLX` (Fixed) | Hard-capped on Solana Mainnet |
| **Current Supply** | `99,999,978.82 TLX` (`99,999,978.824748471`, as of 1 Jan 2027) | 9 decimals; mint and freeze authority revoked |
| **Burned** | `21.18 TLX` (`21.175251529`, as of 1 Jan 2027) | The project runs no automatic or scheduled burns; holders can burn their own TLX. |
| **Mint Authority** | **Revoked / Disabled (`null`)** | New token minting disabled on-chain |
| **Active Locked Reserve** | **`2,000,000 TLX nominal / 1,960,000 TLX net locked` (`2.0%` nominal / `1.96%` net of supply)** | StakePoint Locks `#1002` & `#1004` (`Dec 20, 2027`) |
| **DEX Routing** | Raydium Pools & Jupiter Swap (Ultra Mode) | Direct `WSOL/TLX` & `TLX/USDC` pairs |
| **Primary Utility** | TetraComics unlock (`$1 each` in `$TLX` + NFT), 90-day NFT holding rewards, LP provisioning | Verified on-chain via `@TetraLuxBot` & Web3 Portal |

#### Supply Design Principles
- **Zero-Inflation Policy:** Because the SPL token's `Mint Authority` is permanently disabled (`null`), dilution from arbitrary new token creation is structurally prevented.
- **Direct Utility Velocity:** Consumer and DeFi utility—unlocking the full **10-chapter, 109-page `TetraComics`** edition (`$6.00 USD` total across Chapters 5–10 in `$TLX`) and distributing 90-day `TetraDiamond` holding rewards (`$1.00 USD` in `$TLX` per eligible NFT)—generates organic on-chain activity across Raydium and Jupiter routes.
- **Pre-Funded Liquidity Commitment:** Planned pool top-ups under the `$0.0003` (`$30K mcap`) milestone are pre-funded, with no team token selling required.

---

### 3. Liquidity & On-Chain Lock Architecture

#### 3.1 Currently Active StakePoint Lock (`2,000,000 $TLX nominal / 1,960,000 $TLX net locked` Total)
A total of **`2,000,000 $TLX nominal / 1,960,000 $TLX net locked`** is currently locked on-chain via StakePoint across two active 365-day time-lock contracts. Both expire and unlock on **December 20, 2027**.

| Lock ID | Status | Locked Amount | Duration | Unlock Date | Verification Link |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **StakePoint Lock `#1002`** | **ACTIVE** | `1,500,000 TLX nominal / 1,470,000 TLX net` | `365 days` | `Dec 20, 2027` | [View Lock #1002](https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9?t=1797789826) |
| **StakePoint Lock `#1004`** | **ACTIVE** | `500,000 TLX nominal / 490,000 TLX net` | `365 days` | `Dec 20, 2027` | [View Lock #1004](https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq?t=1797866400) |
| **Total Active Lock** | **ACTIVE** | **`2,000,000 TLX nominal / 1,960,000 TLX net locked`** | **`365 days`** | **`Dec 20, 2027`** | Publicly auditable on StakePoint |

> **Transparency Note:** The active total locked on StakePoint is **`2,000,000 $TLX nominal / 1,960,000 $TLX net locked`** (not `4,000,000 TLX`). The earlier Genesis reserve lock listed in Section 3.2 has expired and was superseded by Locks `#1002` and `#1004`.

#### 3.2 Historical Genesis Lock Archive (Superseded / Expired Records)
Retained strictly for on-chain audit continuity from the initial November 2026 Genesis cycle:

1. **Superseded Reserve Lock (`EXPIRED` — `2,000,000 TLX`):** Replaced by active 365-day Locks `#1002` (`1.5M TLX nominal / 1.47M TLX net`) & `#1004` (`500K TLX nominal / 490K TLX net`).  
   https://stakepoint.app/locks/cmw6gvtej0000jx08bpj4h9pw
2. **Genesis LP Record #1 — `USDC / TLX` (`112.29 TLX-USDC LP`):** Historical Genesis LP certificate (verify current status directly on StakePoint).  
   https://stakepoint.app/locks/cmw62o5iy0000l608kgfr77xs?t=1794058570
3. **Genesis LP Record #2 — `SOL / TLX` (`750.00 TLX-WSOL LP`):** Historical Genesis LP certificate (verify current status directly on StakePoint).  
   https://stakepoint.app/locks/cmw6g1zur0000lf08y2zt7tdr

#### 3.3 2027 Market Cap Liquidity Milestone (`$0.0003` / `$30K mcap`)
Liquidity expansion during the 2027 cycle is tied to a transparent market-cap trigger rather than arbitrary emissions:

- **Trigger Condition:** Hold **`$0.0003` (`$30K mcap`)**.
- **Action:** Both active Raydium pools (`WSOL/TLX` & `TLX/USDC`) are topped up to **`1,000,000 TLX` + `1,000,000 TLX`** (`pre-funded`, no team token selling).

| Allocation Tier / Pool | Target Allocation | Status / Condition | Strategic Purpose |
| :--- | :--- | :--- | :--- |
| **Pillar 1: `WSOL / TLX` Pool** | `1,000,000 TLX` *(initial ref: `200 USDC` eq. in SOL)* | Triggered at `$0.0003` (`$30K mcap`); planned `1-month` lock | Deeper SOL-pair trading liquidity on Raydium |
| **Pillar 2: `TLX / USDC` Pool** | `1,000,000 TLX` *(initial ref: `200 USDC`)* | Triggered at `$0.0003` (`$30K mcap`); planned `1-month` lock | Stablecoin price parity & reduced slippage |
| **Pillar 3: Strategic Reserve** | `2,000,000 TLX nominal / 1,960,000 TLX net locked` (`#1002` + `#1004`) | **ACTIVE — Locked `365 days`** *(Unlock: `Dec 20, 2027`)* | Long-term ecosystem & treasury stability |

---

### 4. TetraDiamond NFT Protocol & 90-Day Holding Reward

The **TetraDiamond NFT Collection (`#001 – #100`, Ticker: `TDMD`)** pairs strictly capped digital collectibles with contract-defined on-chain holding rewards:

- **Asset Layer (Metaplex Core `mpl-core`):**  
  Collection Mint `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` hosts 100 uniquely numbered digital cards (`001.json` – `100.json`, `5.0%` / `500 bps` creator royalty) with metadata and artwork served via redundant GitHub Pages endpoints.
- **Vault & Escrow Layer (Anchor Smart Contract):**  
  Program ID `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` (`tetradiamond_nft_vault`, `anchor-lang 0.30.1`) manages collection parameters (`CollectionConfig` PDA) and individual holder certificates (`DiamondCertificate` PDA) through five deterministic instructions: `initialize_collection`, `set_collection_active`, `update_oracle_rates`, `mint_diamond_nft`, and `claim_90d_tlx_reward`.

#### Mathematical & Programmatic Mechanics
1. **Entry Cost:** Fixed at `$10.00 USD` payable in `SOL` (dynamically converted at mint time using live DEX oracle rates).
2. **Certificate Initialization (`mint_diamond_nft`):** Minting serial `#001–#100` creates a `DiamondCertificate` PDA recording `serial_number` (`1..100`), `nft_mint` (Metaplex Core Asset Pubkey), `initial_holder` (buyer's Solana wallet), `mint_timestamp` ($t_0$), and `unlock_timestamp` ($t_0 + 7,776,000\text{ s}$).
3. **Holding Requirement (`90 Days`):** The NFT must remain continuously in the original minting wallet without secondary listing or transfer for `90 consecutive days` (`7,776,000` seconds).
4. **Reward Claim (`claim_90d_tlx_reward`):** Once `clock.unix_timestamp >= unlock_timestamp`, the smart contract verifies Metaplex Core ownership directly from raw account bytes (`MPL_CORE_PROGRAM_ID`) and transfers `nem garantált közösségi jutalom` (`$1.00 USD` equivalent in `$TLX`) from the `reward_vault` SPL token account to the eligible holder.

---

### 5. TetraComics — Token-Gated Web3 Lore (`LIVE`)

**TetraComics** (`https://tetracomics.veres-barnabas97.workers.dev/`) demonstrates live consumer Web3 utility for `$TLX` and `TetraDiamond` NFTs:

- **Complete 10-Chapter Edition (`109 Pages`):** Full-color sci-fi comic series (`page-001` – `page-109`) with synchronized Hungarian and English narration (`story.json`), and a downloadable HD PDF edition (`TetraLux_Kepregeny.pdf`).
- **Verification & Access:** Token-gated chapters unlock via `$TLX` transfer to the Cold Treasury wallet (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) verified on-chain through Cloudflare Workers (`tc_session` HttpOnly session cookie) or `@TetraLuxBot`. Verified **`TetraDiamond NFT` holders receive automatic No NFT access yet access** to the current Chapters 1–10, the downloadable PDF.

| Chapter | Page Range | `$TLX` Unlock Price | NFT Holder Access | Notable Extras |
| :--- | :--- | :--- | :--- | :--- |
| **Part 1** | `Pages 1–11` | **Free** | Free | Public introduction |
| **Part 2** | `Pages 12–23` | **Free** | Free | Digital chapter access |
| **Part 3** | `Pages 24–39` | **Free** | Free | Digital chapter access |
| **Part 4** | `Pages 40–49` | **Free** | Free | Digital chapter access |
| **Part 5** | `Pages 50–59` | `$1.00 USD` in `$TLX` | **No NFT access yet** | Digital chapter access |
| **Part 6** | `Pages 60–69` | `$1.00 USD` in `$TLX` | **No NFT access yet** | Digital chapter access |
| **Part 7** | `Pages 70–79` | `$1.00 USD` in `$TLX` | **No NFT access yet** | Digital chapter access |
| **Part 8** | `Pages 80–89` | `$1.00 USD` in `$TLX` | **No NFT access yet** | Digital chapter access |
| **Part 9** | `Pages 90–99` | `$1.00 USD` in `$TLX` | **No NFT access yet** | Digital chapter access |
| **Part 10** | `Pages 100–109` | `$1.00 USD` in `$TLX` | **No NFT access yet** | Digital chapter access |
| **Full Series / Total** | **`109 Pages`** | **`$6.00 USD` in `$TLX`** *(Ch. 5–10, unlocked individually)* | **No NFT access yet (`$0.00`) for current Chapters 1–10** | HD PDF (`TetraLux_Kepregeny.pdf`) |

---

### 6. System Architecture, Security & Automation

The core TetraLux stack operates across four coordinated repositories:

- **`TetraLux-Portal` (Public · GitHub Pages):** Official frontend Web3 portal featuring Phantom/Solflare wallet connection, live RPC balance queries, Raydium Swap & Liquidity calculators, embedded Jupiter Terminal v3, and `#001–#100` NFT previewer (`ecosystem.json` single source of truth).
- **`TetraDiamond-NFT` (Anchor & Metaplex Core):** Rust smart contract (`anchor-lang 0.30.1`), PDA vault initialization scripts, metadata/artwork assets, and Umi minting tooling.
- **`TetraLux-Telegram` (Railway Worker):** Automated microservice (`bot.py` + `auto_mint.mjs`) performing real-time Solana RPC transaction parsing (`getTransaction`), automated Metaplex Core NFT minting/delivery, persistent `/data` state tracking, and 6-hour scheduled market reports to `@TetraLux00`.
- **`TetraComics` (Cloudflare Workers):** Edge-cached comic reader (`worker.js` + `wrangler.toml`) providing server-side Solana SPL token transfer verification, KV anti-replay protection, Ed25519 wallet authentication, and automatic `TetraDiamond NFT` NFT gating.

#### Operational Security Model
- **Cold-Treasury & Hot-Wallet Separation:** Incoming `$10.00 USD` (`SOL`) NFT payments and `$TLX` comic unlock fees settle directly into the **Cold Treasury** (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`). Automated on-chain NFT minting runs through an isolated **Minter Hot-Wallet** funded only with minimal network gas (`~0.15–0.20 SOL`).

---

### 7. How to Buy `$TLX`, Trackers & Official Directory

#### Step-by-Step Guide (6 Steps)
1. **Set up a Solana wallet:** Install Phantom, Solflare, or MetaMask (with Solana support) and store your recovery phrase offline.
2. **Fund with native `SOL`:** Keep at least `~0.01 SOL` extra (`~0.0015 SOL` refundable token-account rent plus minor network fees).
3. **Open a trusted DEX:** Visit [Jupiter Swap](https://jup.ag/swap), [Solana Compass](https://solanacompass.com/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3), or [Raydium Pools](https://raydium.io/liquidity-pools/?token=5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3).
4. **Paste & verify the CA:** Enter `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` and verify start/end characters (`5vxfq...EqA3`).
5. **Enable Ultra Mode & preview impact:** Jupiter Ultra Mode manages slippage, priority fees, and MEV protection. Because `$TLX` is an early-stage, low-liquidity token, start with sensible test amounts and preview price impact before swapping.
6. **Confirm in your wallet:** Approve the transaction—`$TLX` appears in your wallet shortly after confirmation.

#### Verified Directory & Monitoring Links

| Category | Resource | Official URL |
| :--- | :--- | :--- |
| **Security & Audit** | Solscan Token Page | https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3 |
| **Security & Audit** | RugCheck Report | https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3 |
| **Active Lock (`365d`)** | StakePoint `#1002` (`1.5M TLX nominal / 1.47M TLX net`) | https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9?t=1797789826 |
| **Active Lock (`365d`)** | StakePoint `#1004` (`500K TLX nominal / 490K TLX net`) | https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq?t=1797866400 |
| **Trade & Liquidity** | Jupiter Swap / Guide | [Jupiter Swap](https://jup.ag/swap) • [Swap Guide](https://docs.jup.ag/user-docs/guides/swap/swap-on-jupiter) |
| **Trade & Liquidity** | Solana Compass / Raydium | [Solana Compass](https://solanacompass.com/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) • [Raydium Pools](https://raydium.io/liquidity-pools/?token=5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Charts & Trackers** | DEX Screener (`TLX/SOL`) | https://dexscreener.com/solana/frcf71haoizin9dsumzen3uezkmjqb3fcwytkp52hcxz |
| **Charts & Trackers** | Live Coin Watch | https://www.livecoinwatch.com/price/TetraLux-_TLX |
| **Charts & Trackers** | Blockspot / Top100Token | [Blockspot](https://blockspot.io/coin/tetralux-tlx/) • [Top100Token](https://top100token.com/solana/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Community Voting** | CoinCatapult | https://www.coincatapult.com/coin/tetralux-tlx-5vxfqn |
| **Official Community** | X / Group / Channel / Bot | [Instagram (`@tetralux1`)](https://www.instagram.com/tetralux1) • [X (`@TetraL4212`)](https://x.com/TetraL4212) • [TG Group](https://t.me/TetraLuxGroup) • [TG Channel (`@TetraLux00`)](https://t.me/TetraLux00) • [Bot (`@TetraLuxBot`)](https://t.me/TetraLuxBot) |

---

### 8. 2027 Cycle Roadmap & Key Milestones

- **Through April 20, 2027 (`Stability Freeze`):** Core smart contracts, tokenomics, and official documentation remain in a stable production state. Focus remains on community transparency, ongoing `#001–#100` NFT minting, and monitoring the **`$0.0003` (`$30K mcap`) → `1M + 1M TLX` pre-funded pool top-up** milestone.
- **April 20, 2027 (`2027-04-20`) Milestone:**
  - **90-Day NFT Holding-Reward Claims Window:** Eligible `TetraDiamond` holders unlock their `nem garantált közösségi jutalom` (`$1.00 USD` in `$TLX`) on-chain rewards per certificate schedule (`mint_timestamp + 7,776,000 s`).
  - **FIAT On-Ramp Integration (Planned):** Planned rollout of card, Apple Pay, and Google Pay purchasing (`EUR`, `USD`, `HUF`) on `TetraLux-Portal` via compatible Web3 fiat gateways (e.g., MoonPay / Ramp / Transak or Helio / Sphere), routing purchases through Raydium liquidity pools.
- **December 20, 2027 (`2027-12-20`):** Scheduled unlock date of the active 365-day **`2,000,000 $TLX nominal / 1,960,000 $TLX net locked`** StakePoint reserve locks (`#1002` & `#1004`).
- **Q2–Q4 2027 Expansion:** Planned rollout of **TetraLux Holder DAO Governance** (weighted by `$TLX` balance & `TetraDiamond` NFTs) and **TetraComics Season 2**.

---

### 9. Disclaimer

*TetraLux (`$TLX`) and TetraDiamond NFTs are early-stage cryptographic digital assets operating on the Solana blockchain. This whitepaper is provided strictly for technical and informational purposes and does not constitute financial, legal, or investment advice. Always verify the official Contract Address (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`) and conduct your own research before interacting with any decentralized exchange or smart contract (NFA / DYOR).*

---
---

<a id="magyar"></a>

## 🇭🇺 II. RÉSZ — TECHNIKAI FEHÉR KÖNYV (MAGYAR)

### 1. Vezetői Összefoglaló

A **TetraLux (`$TLX`) 2027** egy korai fázisú, fix kínálatú Web3 ökoszisztéma a Solana blokkláncon (indulás: 2026. november; micro-cap fázis: körülbelül `$15K–$19K` piaci kapitalizáció a nyilvános trackereken, 2026. decemberi pillanatkép alapján). Inflációs tokenkibocsátás helyett négy, blokkláncon ellenőrizhető pillérre épít:

1. **Változtathatatlan Fix Kínálat (`100 000 000 TLX`):** Standard Solana SPL token, amelynek `Mint Authority` jogosultsága véglegesen vissza lett vonva (`null`) — így az SPL Token program szintjén további tokenkibocsátás nem lehetséges (`0%` infláció).
2. **Kettős Raydium Likviditás és Aktív 365 Napos StakePoint Zárolás:** Élő `WSOL/TLX` és `TLX/USDC` likviditási poolok, mellettük jelenleg **`2 000 000 $TLX nominális / 1 960 000 $TLX nettó zárolva` (a teljes kínálat `2%`-a nominálisan / `1,96%`-a nettó) aktívan zárolva 365 napra a StakePointon** (`#1002` és `#1004` lock, feloldás: **2027. december 20.**), valamint előre finanszírozott **`$0.0003` (`$30K mcap`)** poolbővítési mérföldkő.
3. **100 db TetraDiamond NFT (`#001 – #100`) és 90 Napos Anchor Vault:** Szigorúan 100 darabra limitált Metaplex Core kollekció egyedi Rust Anchor okosszerződéssel (`tetradiamond_nft_vault`), amely 90 egymást követő nap (`7 776 000` mp) listázás- és átruházásmentes tartás után **nem garantált közösségi jutalom (`$1.00 USD` értékű `$TLX`)** jutalmat biztosít.
4. **Élő Token-Gated Digitális Képregény (`TetraComics`):** Teljes **10 fejezetes, 109 oldalas** sci-fi képregény-sorozat (letölthető HD PDF-fel) a Cloudflare Workers hálózaton. Az 1–4. rész (`1–49. oldal`) ingyenesen olvasható, az 5–10. rész egyenként `$1.00 USD` értékű `$TLX` tokennel oldható fel, a `TetraDiamond NFT` tulajdonosok számára pedig a jelenlegi 1–10. fejezet és a PDF **nincs NFT-hozzáférés** hozzáféréssel érhető el.

---

### 2. Tokenomika és Kínálati Biztonság

| Paraméter | Specifikáció | Blokklánc Igazolás |
| :--- | :--- | :--- |
| **Token Név és Ticker** | TetraLux (`$TLX`) | Solana SPL Token Standard |
| **Szerződéscím (CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` | [Solscan Explorer](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) • [RugCheck](https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Maximális Kínálat** | `100 000 000 TLX` (Fix) | Solana Mainneten rögzítve |
| **Aktuális Kínálat** | `99 999 978,82 TLX` (`99 999 978,824748471`, 2027. jan. 1-i állapot) | 9 tizedesjegy; a mint és a freeze authority vissza van vonva |
| **Elégetve** | `21,18 TLX` (`21,175251529`, 2027. jan. 1-i állapot) | A projekt nem végez automatikus vagy ütemezett égetést; a tulajdonosok a saját TLX-üket elégethetik. |
| **Mint Authority** | **Visszavonva / Kikapcsolva (`null`)** | Új token nem verhető on-chain |
| **Aktív Zárolt Tartalék** | **`2 000 000 TLX nominális / 1 960 000 TLX nettó zárolva` (`2.0%` nominálisan / `1.96%` nettó a kínálatból)** | StakePoint `#1002` & `#1004` (`2027. dec. 20.`) |
| **DEX Elérhetőség** | Raydium Poolok és Jupiter Swap (Ultra Mode) | Közvetlen `WSOL/TLX` és `TLX/USDC` párok |
| **Valós Hasznosság** | TetraComics feloldás (`$1 each` TLX-ben + NFT), 90 napos NFT tartási jutalom, LP | On-chain ellenőrizve (`@TetraLuxBot` & Portál) |

#### Kínálat-tervezési Alapelvek
- **Zéró Inflációs Politika:** Mivel az SPL token `Mint Authority` jogosultsága véglegesen kikapcsolt (`null`) állapotban van, az önkényes új tokenkibocsátásból származó hígulás strukturálisan kizárt.
- **Közvetlen Hasznossági Kereslet:** A valós ökoszisztéma-funkciók — a teljes **10 fejezetes, 109 oldalas `TetraComics`** feloldása (5–10. rész összesen `$6.00 USD` értékű `$TLX`) és a 90 napos `TetraDiamond` jutalmak (`$1.00 USD` értékű `$TLX` jogosult NFT-nként) — organikus aktivitást teremtenek a Raydium és Jupiter útvonalakon.
- **Előre Finanszírozott Likviditási Vállalás:** A `$0.0003` (`$30K mcap`) mérföldkőhöz kötött poolbővítés előre finanszírozott (*pre-funded*), csapat oldali tokeneladás nélkül.

---

### 3. Likviditási és On-Chain Zárolási Architektúra

#### 3.1 Jelenleg Aktív StakePoint Zárolás (`2 000 000 $TLX nominális / 1 960 000 $TLX nettó zárolva` összesen)
Összesen **`2 000 000 $TLX nominális / 1 960 000 $TLX nettó zárolva`** van jelenleg on-chain zárolva a StakePointon két élő, 365 napos időzáras szerződésben. Mindkét zárolás feloldási dátuma **2027. december 20.**

| Lock Azonosító | Állapot | Zárolt Mennyiség | Időtartam | Feloldási Dátum | Ellenőrzési Link |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **StakePoint Lock `#1002`** | **AKTÍV** | `1 500 000 TLX nominális / 1 470 000 TLX nettó` | `365 nap` | `2027. dec. 20.` | [Lock #1002 megtekintése](https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9?t=1797789826) |
| **StakePoint Lock `#1004`** | **AKTÍV** | `500 000 TLX nominális / 490 000 TLX nettó` | `365 nap` | `2027. dec. 20.` | [Lock #1004 megtekintése](https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq?t=1797866400) |
| **Összes Aktív Lock** | **AKTÍV** | **`2 000 000 TLX nominális / 1 960 000 TLX nettó zárolva`** | **`365 nap`** | **`2027. dec. 20.`** | Nyilvánosan auditálható a StakePointon |

> **Átláthatósági megjegyzés:** A StakePointon jelenleg aktívan zárolt teljes mennyiség **`2 000 000 $TLX nominális / 1 960 000 $TLX nettó zárolva`** (nem `4 000 000 TLX`). A `3.2` pontban archivált korábbi Genesis tartalék-lock lejárt, és azt az aktív `#1002` és `#1004` zárolások váltották fel.

#### 3.2 Archív Genesis Zárolási Napló (Lejárt / Kiváltott Rekordok)
Kizárólag az átlátható on-chain előzmények és a 2026. novemberi induló ciklus nyomon követhetősége érdekében szerepelnek:

1. **Kiváltott Tartalék Lock (`LEJÁRT` — `2 000 000 TLX`):** Helyébe az aktív 365 napos `#1002` (`1,5M TLX nominális / 1,47M TLX nettó`) és `#1004` (`500K TLX nominal / 490K TLX net`) zárolások léptek.  
   https://stakepoint.app/locks/cmw6gvtej0000jx08bpj4h9pw
2. **Genesis LP Rekord #1 — `USDC / TLX` (`112.29 TLX-USDC LP`):** Korábbi Genesis LP tanúsítvány (aktuális státusza közvetlenül a StakePointon ellenőrizhető).  
   https://stakepoint.app/locks/cmw62o5iy0000l608kgfr77xs?t=1794058570
3. **Genesis LP Rekord #2 — `SOL / TLX` (`750.00 TLX-WSOL LP`):** Korábbi Genesis LP tanúsítvány (aktuális státusza közvetlenül a StakePointon ellenőrizhető).  
   https://stakepoint.app/locks/cmw6g1zur0000lf08y2zt7tdr

#### 3.3 2027 Piaci Kapitalizációs Likviditási Mérföldkő (`$0.0003` / `$30K mcap`)
A 2027-es ciklusban a likviditás bővítése átlátható árszinthez és piaci kapitalizációhoz kötött:

- **Aktiválási Feltétel:** A **`$0.0003` (`$30K mcap`)** szint tartása.
- **Lépés:** Mindkét aktív Raydium pool (`WSOL/TLX` és `TLX/USDC`) feltöltése **`1 000 000 TLX` + `1 000 000 TLX`** szintre (**előre finanszírozva, csapat oldali tokeneladás nélkül**).

| Pillér / Pool | Cél Allokáció | Állapot / Feltétel | Stratégiai Funkció |
| :--- | :--- | :--- | :--- |
| **1. Pillér: `WSOL / TLX` Pool** | `1 000 000 TLX` *(induló ref.: `200 USDC` SOL-ban)* | `$0.0003` (`$30K mcap`) esetén; tervezett `1 hónap` lock | Mélyebb SOL-pár likviditás a Raydiumon |
| **2. Pillér: `TLX / USDC` Pool** | `1 000 000 TLX` *(induló ref.: `200 USDC`)* | `$0.0003` (`$30K mcap`) esetén; tervezett `1 hónap` lock | Stabilcoin paritás és alacsonyabb slippage |
| **3. Pillér: Stratégiai Tartalék** | `2 000 000 TLX nominális / 1 960 000 TLX nettó zárolva` (`#1002` + `#1004`) | **AKTÍV — `365 nap` lock** *(Feloldás: `2027. dec. 20.`)* | Hosszú távú ökoszisztéma- és kincstári stabilitás |

---

### 4. TetraDiamond NFT Protokoll és 90 Napos Hozam Vault

A **TetraDiamond NFT Kollekció (`#001 – #100`, Ticker: `TDMD`)** a Metaplex Core (`4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw`) szabványt és a `tetradiamond_nft_vault` (`8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB`) Anchor okosszerződést ötvözi:

- **Eszközréteg (Metaplex Core `mpl-core`):** 100 egyedi sorszámozott digitális kártya (`001.json` – `100.json`, `5.0%` / `500 bps` alkotói jogdíj), redundáns GitHub Pages végpontokon tárolt metaadatokkal és grafikákkal.
- **Vault és Letéti Réteg (Anchor Okosszerződés):** A `tetradiamond_nft_vault` (`anchor-lang 0.30.1`) kezeli a `CollectionConfig` és `DiamondCertificate` PDA fiókokat öt determinisztikus utasításon keresztül: `initialize_collection`, `set_collection_active`, `update_oracle_rates`, `mint_diamond_nft` és `claim_90d_tlx_reward`.

#### Matematikai és Programozási Mechanizmusok
1. **Belépési Ár:** Fix `$10.00 USD` értékű `SOL` (valós idejű DEX árfolyammal számítva a minteléskor).
2. **Tanúsítvány Inicializálása (`mint_diamond_nft`):** `#001–#100` minteléskor létrejön a `DiamondCertificate` PDA (`serial_number`, `nft_mint`, `initial_holder`, `mint_timestamp` $t_0$ és `unlock_timestamp` $t_0 + 7\,776\,000\text{ mp}$).
3. **Tartási Feltétel (`90 Nap`):** Folyamatos tartás az eredeti mintelő tárcában, másodpiaci listázás és átruházás nélkül `90 egymást követő napon` (`7 776 000` mp) keresztül.
4. **Hozam Lehívása (`claim_90d_tlx_reward`):** A `clock.unix_timestamp >= unlock_timestamp` teljesülése után a szerződés közvetlenül a `MPL_CORE_PROGRAM_ID` bájtjaiból ellenőrzi a tulajdonjogot, majd kiutalja a **nem garantált közösségi jutalom (`$1.00 USD` értékű `$TLX`)** jutalmat a `reward_vault` számláról.

---

### 5. TetraComics — Token-Gated Web3 Képregény (`ÉLES`)

A **TetraComics** (`https://tetracomics.veres-barnabas97.workers.dev/`) a `$TLX` és a `TetraDiamond` NFT gyakorlati hasznosságát mutatja be:

- **Teljes 10 Fejezetes Kiadás (`109 oldal`):** Színes, illusztrált sci-fi képregény (`page-001` – `page-109`) szinkronizált magyar és angol szövegezéssel (`story.json`) és letölthető HD PDF kiadással (`TetraLux_Kepregeny.pdf`).
- **Ellenőrzés és Hozzáférés:** A fizetős fejezetek a Cold Treasury tárcára (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) küldött `$TLX` utalás Cloudflare Workers alapú on-chain ellenőrzésével (`tc_session` HttpOnly munkamenet-süti) vagy a `@TetraLuxBot` segítségével oldhatók fel. Az igazolt **`TetraDiamond NFT` tulajdonosok automatikusan nincs NFT-hozzáférés hozzáférést** kapnak a jelenlegi 1–10. fejezethez, a letölthető PDF-hez.

| Fejezet | Oldalszám | `$TLX` Feloldási Díj | NFT Tulajdonosok | Kiemelt Extrák |
| :--- | :--- | :--- | :--- | :--- |
| **1. Rész (`Part 1`)** | `1–11. oldal` | **Ingyenes** | Ingyenes | Nyilvános bevezető |
| **2. Rész (`Part 2`)** | `12–23. oldal` | **Ingyenes** | Ingyenes | Digitális fejezet-hozzáférés |
| **3. Rész (`Part 3`)** | `24–39. oldal` | **Ingyenes** | Ingyenes | Digitális fejezet-hozzáférés |
| **4. Rész (`Part 4`)** | `40–49. oldal` | **Ingyenes** | Ingyenes | Digitális fejezet-hozzáférés |
| **5. Rész (`Part 5`)** | `50–59. oldal` | `$1.00 USD` értékű `$TLX` | **Nincs NFT-hozzáférés** | Digitális fejezet-hozzáférés |
| **6. Rész (`Part 6`)** | `60–69. oldal` | `$1.00 USD` értékű `$TLX` | **Nincs NFT-hozzáférés** | Digitális fejezet-hozzáférés |
| **7. Rész (`Part 7`)** | `70–79. oldal` | `$1.00 USD` értékű `$TLX` | **Nincs NFT-hozzáférés** | Digitális fejezet-hozzáférés |
| **8. Rész (`Part 8`)** | `80–89. oldal` | `$1.00 USD` értékű `$TLX` | **Nincs NFT-hozzáférés** | Digitális fejezet-hozzáférés |
| **9. Rész (`Part 9`)** | `90–99. oldal` | `$1.00 USD` értékű `$TLX` | **Nincs NFT-hozzáférés** | Digitális fejezet-hozzáférés |
| **10. Rész (`Part 10`)** | `100–109. oldal` | `$1.00 USD` értékű `$TLX` | **Nincs NFT-hozzáférés** | Digitális fejezet-hozzáférés |
| **Teljes Sorozat / Összesen** | **`109 oldal`** | **`$6.00 USD` értékű `$TLX`** *(5–10. rész, részenként feloldható)* | **Nincs NFT-hozzáférés (`$0.00`) a jelenlegi 1–10. fejezetre** | HD PDF (`TetraLux_Kepregeny.pdf`) |

---

### 6. Rendszerarchitektúra, Biztonság és Automatizáció

A TetraLux magrendszere négy összehangolt repositoryban működik:

- **`TetraLux-Portal` (Nyilvános · GitHub Pages):** Központi Web3 portál Phantom/Solflare tárcacsatlakozással, élő RPC lekérdezésekkel, Raydium Swap és Likviditás kalkulátorral, beágyazott Jupiter v3 Terminállal és `#001–#100` NFT előnézettel (`ecosystem.json` központi konfigurációval).
- **`TetraDiamond-NFT` (Anchor & Metaplex Core):** Rust okosszerződés (`anchor-lang 0.30.1`), PDA vault inicializáló scriptek, metaadat-/képfájlok és Umi mintelő eszközök.
- **`TetraLux-Telegram` (Railway Worker):** Automatizált mikroszolgáltatás (`bot.py` + `auto_mint.mjs`) valós idejű Solana RPC tranzakció-elemzéshez (`getTransaction`), automatikus Metaplex Core NFT kézbesítéshez, `/data` állapotmentéshez és 6 órás ütemezett piaci jelentésekhez (`@TetraLux00`).
- **`TetraComics` (Cloudflare Workers):** Edge-gyorsítótárazott képregényolvasó (`worker.js` + `wrangler.toml`) szerveroldali SPL ellenőrzéssel, KV anti-replay védelemmel, Ed25519 tárca-hitelesítéssel és automatikus `TetraDiamond NFT` NFT kapuval.

#### Üzemeltetési Biztonsági Modell
- **Cold-Treasury és Hot-Wallet Szétválasztás:** A `$10.00 USD` (`SOL`) NFT befizetések és a `$TLX` képregény-feloldási bevételek közvetlenül a **Cold Treasury** tárcába (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) érkeznek; az automatikus NFT mintelés egy elkülönített, csak minimális gas-szel (`~0.15–0.20 SOL`) töltött **Minter Hot-Wallet** fiókról fut.

---

### 7. `$TLX` Vásárlási Útmutató, Trackerek és Hivatalos Linkek

#### Lépésről Lépésre Útmutató (6 lépés)
1. **Solana tárca létrehozása:** Phantom, Solflare vagy MetaMask (Solana támogatással) — a recovery phrase-t offline tárold.
2. **Natív `SOL` fedezet:** Tarts legalább `~0.01 SOL` tartalékot (`~0.0015 SOL` visszatérülő token-account rent + minimális hálózati díjak).
3. **Megbízható DEX megnyitása:** [Jupiter Swap](https://jup.ag/swap), [Solana Compass](https://solanacompass.com/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) vagy [Raydium Poolok](https://raydium.io/liquidity-pools/?token=5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3).
4. **CA beillesztése és ellenőrzése:** Illeszd be a `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` címet, és ellenőrizd az elejét/végét (`5vxfq...EqA3`).
5. **Ultra Mode & Price Impact:** A Jupiter Ultra Mode automatikusan kezeli a slippage-et, a priority díjat és a MEV-védelmet. Korai, alacsony likviditású tokenként érdemes kis tesztösszeggel indulni és előre ellenőrizni az árhatást.
6. **Jóváhagyás:** A tárcás jóváhagyás után a `$TLX` hamarosan megjelenik az egyenlegedben.

#### Ellenőrzési és Közösségi Hivatkozások

| Kategória | Platform | Hivatalos Link |
| :--- | :--- | :--- |
| **Biztonság & Audit** | Solscan Token Oldal | https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3 |
| **Biztonság & Audit** | RugCheck Elemzés | https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3 |
| **Aktív Lock (`365 nap`)** | StakePoint `#1002` (`1.5M TLX nominal / 1.47M TLX net`) | https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9?t=1797789826 |
| **Aktív Lock (`365 nap`)** | StakePoint `#1004` (`500K TLX nominal / 490K TLX net`) | https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq?t=1797866400 |
| **Kereskedés & LP** | Jupiter Swap / Útmutató | [Jupiter Swap](https://jup.ag/swap) • [Swap Útmutató](https://docs.jup.ag/user-docs/guides/swap/swap-on-jupiter) |
| **Kereskedés & LP** | Solana Compass / Raydium | [Solana Compass](https://solanacompass.com/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) • [Raydium Poolok](https://raydium.io/liquidity-pools/?token=5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Grafikonok & Trackerek** | DEX Screener (`TLX/SOL`) | https://dexscreener.com/solana/frcf71haoizin9dsumzen3uezkmjqb3fcwytkp52hcxz |
| **Grafikonok & Trackerek** | Live Coin Watch | https://www.livecoinwatch.com/price/TetraLux-_TLX |
| **Grafikonok & Trackerek** | Blockspot / Top100Token | [Blockspot](https://blockspot.io/coin/tetralux-tlx/) • [Top100Token](https://top100token.com/solana/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Közösségi Szavazás** | CoinCatapult | https://www.coincatapult.com/coin/tetralux-tlx-5vxfqn |
| **Hivatalos Közösség** | X / Csoport / Csatorna / Bot | [Instagram (`@tetralux1`)](https://www.instagram.com/tetralux1) • [X (`@TetraL4212`)](https://x.com/TetraL4212) • [TG Csoport](https://t.me/TetraLuxGroup) • [TG Csatorna (`@TetraLux00`)](https://t.me/TetraLux00) • [Bot (`@TetraLuxBot`)](https://t.me/TetraLuxBot) |

---

### 8. 2027-es Ütemterv és Főbb Mérföldkövek

- **2027. április 20-ig (`Stabilitási Rögzítés`):** Az okosszerződések, a tokenomika és a hivatalos dokumentáció stabil, törésmentes állapotban marad. A fókusz a transzparens tájékoztatáson, a `#001–#100` NFT mintelésen és a **`$0.0003` (`$30K mcap`) → `1M + 1M TLX` előre finanszírozott poolbővítési** mérföldkövön van.
- **2027. április 20. (`2027-04-20`) Mérföldkő:**
  - **90 Napos NFT Hozamkifizetések Időablaka:** A jogosult `TetraDiamond` tulajdonosok a tanúsítványonkénti ütemterv (`mint_timestamp + 7 776 000 mp`) szerint lehívhatják a **nem garantált közösségi jutalom (`$1.00 USD` értékű `$TLX`)** jutalmat.
  - **FIAT On-Ramp Integráció (Tervezett):** Bankkártyás, Apple Pay és Google Pay vásárlási modul (`EUR`, `USD`, `HUF`) tervezett indulása a `TetraLux-Portal` felületén kompatibilis Web3 szolgáltatón keresztül (pl. MoonPay / Ramp / Transak vagy Helio / Sphere), Raydium likviditási útvonalon.
- **2027. december 20. (`2027-12-20`):** Az aktív 365 napos **`2 000 000 $TLX nominális / 1 960 000 $TLX nettó zárolva`** StakePoint tartalék zárolások (`#1002` és `#1004`) tervezett feloldási dátuma.
- **2027. Q2–Q4 Bővítés:** **TetraLux Holder DAO Governance** (`$TLX` és `TetraDiamond` NFT súlyozott szavazás) és **TetraComics 2. Évad** tervezett elindítása.

---

### 9. Jogi Nyilatkozat

*A TetraLux (`$TLX`) és a TetraDiamond NFT korai fázisú kriptográfiai digitális eszközök a Solana blokkláncon. Jelen Fehér Könyv kizárólag technikai és tájékoztató célokat szolgál, és nem minősül pénzügyi, jogi vagy befektetési tanácsadásnak. Minden decentralizált tőzsdei vagy okosszerződéses művelet előtt ellenőrizd a hivatalos szerződéscímet (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`), és végezz saját kutatást (NFA / DYOR).*

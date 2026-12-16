# 🗺️ TetraLux ($TLX) — Hivatalos 2027 Ütemterv / Official 2027 Roadmap

> **🌐 Nyelv / Language:** [🇭🇺 Magyar](#-magyar-verzió) • [🇬🇧 English](#-english-version)

- **Token Contract Address (CA):** `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`
- **Total Supply / Teljes Kínálat:** `100,000,000 TLX` (Fixed / Mint Authority Revoked)
- **Cold Treasury Wallet:** `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`
- **NFT Vault Program ID:** `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB`
- **Metaplex Core Collection:** `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw`

---

## 🇭🇺 MAGYAR VERZIÓ

### ✅ 1–2. Fázis (2026) — Alapinfrastruktúra & Ökoszisztéma Élesítés [TELJESÍTVE]
- **$TLX Token & Raydium DEX:** A `100,000,000 TLX` kibocsátása, a Mint jogosultság végleges visszavonása és a Raydium likviditási poolok elindítása.
- **On-Chain StakePoint Zárolások:** Az alap likviditási (`USDC–TLX LP`, `SOL–TLX LP`) és stratégiai tartalék (`2,000,000 TLX`) tanúsítványok rögzítése.
- **Web3 Portál (`TetraLux-Portal`):** Kétnyelvű (HU/EN) felület élő DexScreener árfolyam-szinkronnal, beépített Swap kalkulátorral és Jupiter Terminállal.
- **TetraDiamond NFT Kollekció (`#001–#100`):** 100 darabos egyedi sorszámozott Metaplex Core kollekció és 90 napos (`7,776,000 mp`) +10% hozamú okosszerződés élesítése.
- **TetraComics Web3 Olvasó:** Mind a 4 fejezet (49 oldal + 10 mp HD animáció + letölthető HD PDF) élesítése (`1–11. oldal` ingyenes előnézet, `2–4. rész` `$5 / $3 / $3` értékű `$TLX` feloldással, valamint **ingyenes VIP hozzáférés** a `TetraDiamond NFT` tulajdonosoknak).
- **`@TetraLuxBot` Telegram Asszisztens:** Élő árfolyamfigyelő, on-chain tranzakció-ellenőrző és automatikus csatornajelentő indítása.

### 🔒 3. Fázis (2026. december – 2027. április 20.) — Stabil Ciklus & Teljes Automatizáció [AKTÍV]

#### A) 2027 Szimmetrikus Likviditási és Zárolási Struktúra (`4,000,000 TLX`)
- **SOL / TLX Pool:** `1,000,000 TLX – 200 USDC in SOL` **[Lock 1 month]**
- **USDC / TLX Pool:** `1,000,000 TLX – 200 USDC` **[Lock 1 month]**
- **Stratégiai Tartalék:** `2,000,000 TLX` **[Lock 3 months]**
- **Stabilitási Rögzítés (`frozen_until: 2027-04-20`):** A teljes ökoszisztéma törésmentes, rögzített paraméterekkel üzemel, miközben folyamatosan zajlik a `#001–#100` TetraDiamond NFT-k mintelése.

#### B) Következő Generációs Automatizációs & UX Fejlesztések (`v2027.1`)
1. **Dedikált Solana RPC & Webhook-Alapú Azonnali Mintelés:**
   - Dedikált **Helius / QuickNode** RPC végpont bekötése a nyilvános RPC korlátok (`429`) kiküszöbölésére.
   - Eseményvezérelt **Webhook** automatizmus: a Treasury tárcára érkező `$10 SOL` befizetés azonnal, manuális parancs beírása nélkül elindítja a Metaplex Core NFT kiküldését.
2. **1-Kattintásos Phantom / Solflare Fizetés & Solana Pay QR:**
   - Közvetlen tárcacsatlakozásos fizetési gombok és dinamikus **Solana Pay QR-kódok** (előre kitöltött összeggel, címzettel és egyedi `Memo` azonosítóval) a `TetraLux-Portal` NFT moduljában és a `TetraComics` feloldó ablakában.
3. **Alacsony Memóriaigényű Python Minter & Automata Biztonsági Mentés:**
   - A Node.js alfolyamat kiváltása tisztán Python (`solders`) alapú on-chain tranzakció-beküldéssel (< 60 MB RAM-használat a Railway szerveren).
   - Heti automatikus `/data/bot_state.json` biztonsági mentés küldése az adminisztrátori Telegram fiókba.
4. **Szigorú Hot-Wallet & Cold-Treasury Szétválasztás:**
   - Elkülönített **Minter Hot-Wallet** üzemeltetése kizárólag a hálózati tranzakciós díjak (`0.15–0.2 SOL`) fedezésére, miközben minden `$10 SOL` és `$5 / $3 TLX` bevétel közvetlenül az érintetlen **Cold Treasury** tárcára (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) érkezik.

### 🚀 4. Fázis (2027. április 20.) — Ciklusnyitás, NFT Hozamok & FIAT On-Ramp
- **Stabilitási Ciklus Lezárása (`2027.04.20`):** Megnyílik az ökoszisztéma következő fejlesztési és bővítési szakasza.
- **90 Napos TetraDiamond NFT Hozamkifizetések:** A 90 napon (`7,776,000 mp`) keresztül listázás és átruházás nélkül tartott NFT-k tulajdonosai számára megnyílik a **+10% (`$1.00 USD` értékű `$TLX`)** hozam lehívása (`claim_90d_tlx_reward`).
- **Közvetlen FIAT (Bankkártyás) `$TLX` Vásárlás a Weboldalon:**
  - Engedélymentes **FIAT on-ramp** modul (Jupiter Terminal natív MoonPay / Ramp / Transak vagy Helio / Sphere integráció) élesítése a `TetraLux-Portal` felületén.
  - Bankkártyás, Apple Pay és Google Pay vásárlási lehetőség (`EUR`, `USD`, `HUF`), amely a háttérben közvetlenül a Raydium likviditási poolokból vásárol `$TLX`-et a felhasználó tárcájába.

### 🌐 5. Fázis (2027. Q2–Q4) — TetraLux Holder DAO & TetraComics 2. Évad
- **TetraLux Holder DAO Governance:** A `$TLX` egyenleg és a `TetraDiamond` NFT tulajdonjog (`#001–#100`) alapján súlyozott közösségi szavazások indítása a következő ciklus paramétereiről és az LP hozamkezelésről.
- **TetraComics 2. Évad:** Új történetívek és exkluzív NFT-tulajdonosi fejezetek megjelenése.

---

## 🇬🇧 ENGLISH VERSION

### ✅ Phase 1–2 (2026) — Core Infrastructure & Ecosystem Launch [COMPLETED]
- **$TLX Token & Raydium DEX:** Issuance of `100,000,000 TLX`, permanent revocation of Mint Authority, and launch of Raydium liquidity pools.
- **On-Chain StakePoint Locks:** Locking of initial liquidity (`USDC–TLX LP`, `SOL–TLX LP`) and strategic reserve (`2,000,000 TLX`) certificates.
- **Web3 Portal (`TetraLux-Portal`):** Bilingual (HU/EN) interface featuring live DexScreener price sync, a built-in Swap calculator, and Jupiter Terminal.
- **TetraDiamond NFT Collection (`#001–#100`):** Launch of 100 uniquely numbered Metaplex Core NFTs backed by the 90-day (`7,776,000s`) +10% yield smart contract.
- **TetraComics Web3 Reader:** Full release of all 4 parts (49 pages + 10s HD animation + downloadable HD PDF) with free preview (`Pages 1–11`), per-chapter `$TLX` unlocks (`$5 / $3 / $3` in `$TLX`), and **free VIP access** for `TetraDiamond NFT` holders.
- **`@TetraLuxBot` Telegram Assistant:** Live market tracker, on-chain payment verifier, and automated channel broadcaster.

### 🔒 Phase 3 (December 2026 – April 20, 2027) — Stability Cycle & Full Automation [ACTIVE]

#### A) 2027 Symmetrical Liquidity & Lock Architecture (`4,000,000 TLX`)
- **SOL / TLX Pool:** `1,000,000 TLX – 200 USDC in SOL` **[Lock 1 month]**
- **USDC / TLX Pool:** `1,000,000 TLX – 200 USDC` **[Lock 1 month]**
- **Strategic Reserve:** `2,000,000 TLX` **[Lock 3 months]**
- **Stability Lock (`frozen_until: 2027-04-20`):** The ecosystem operates with fixed, uninterrupted parameters while `#001–#100` TetraDiamond NFT minting continues.

#### B) Next-Gen Automation & UX Upgrades (`v2027.1`)
1. **Dedicated Solana RPC & Webhook-Driven Instant Minting:**
   - Dedicated **Helius / QuickNode** RPC endpoint integration to eliminate public RPC rate limits (`429`).
   - Event-driven **Webhook** automation: incoming `$10 SOL` payments to the Treasury wallet immediately trigger Metaplex Core NFT delivery without requiring manual verification commands.
2. **1-Click Phantom / Solflare Checkout & Solana Pay QR:**
   - Direct wallet-connect payment buttons and dynamic **Solana Pay QR codes** (pre-filled amount, recipient, and unique `Memo` ID) inside the `TetraLux-Portal` NFT module and `TetraComics` unlock modal.
3. **Low-Memory Python Minter & Automated Backups:**
   - Replacing the Node.js subprocess with pure Python (`solders`) on-chain transaction submission (< 60 MB RAM footprint on Railway).
   - Weekly automated `/data/bot_state.json` state backups sent directly to the admin Telegram account.
4. **Strict Hot-Wallet & Cold-Treasury Separation:**
   - Dedicated **Minter Hot-Wallet** holding only network gas fees (`0.15–0.2 SOL`), while all `$10 SOL` and `$5 / $3 TLX` revenues route directly to the untouched **Cold Treasury** wallet (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`).

### 🚀 Phase 4 (April 20, 2027) — Cycle Unlock, NFT Yields & FIAT On-Ramp
- **Stability Cycle Completion (`2027-04-20`):** Opens the next expansion and feature rollout window of the ecosystem.
- **90-Day TetraDiamond NFT Yield Payouts:** Holders who kept their NFTs unlisted and untransferred for 90 days (`7,776,000s`) can claim their **+10% (`$1.00 USD` in `$TLX`)** reward (`claim_90d_tlx_reward`).
- **Direct FIAT (Credit/Debit Card) `$TLX` Purchase on Website:**
  - Permissionless **FIAT on-ramp** module (Jupiter Terminal native MoonPay / Ramp / Transak or Helio / Sphere widget) activated on `TetraLux-Portal`.
  - Card, Apple Pay, and Google Pay purchases (`EUR`, `USD`, `HUF`) routing directly through Raydium pools into the buyer's Solana wallet.

### 🌐 Phase 5 (Q2–Q4 2027) — TetraLux Holder DAO & TetraComics Season 2
- **TetraLux Holder DAO Governance:** Community voting weighted by `$TLX` balance and `TetraDiamond` NFT ownership (`#001–#100`) on next-cycle parameters and LP yield management.
- **TetraComics Season 2:** New story arcs and exclusive holder-gated chapters.

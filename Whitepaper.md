# 📄 TetraLux (`$TLX`) — Official Technical Whitepaper (2027 Edition)
### Zero-Inflation Solana DeFi Liquidity Architecture, 90-Day NFT Yield Vault & Token-Gated Web3 Lore
### Zéró Inflációs Solana DeFi Likviditási Architektúra, 90 Napos NFT Hozam Vault és Web3 Ökoszisztéma

> **🌐 Language / Nyelv:** [🇬🇧 English Version](#-part-i--technical-whitepaper-english) • [🇭🇺 Magyar Verzió](#-ii-rész--technikai-fehér-könyv-magyar)

---

- **Document Version / Verzió:** `v2027.0-FINAL`
- **Network / Hálózat:** Solana Mainnet-Beta (`65,000+ TPS`, `~$0.0001` avg. fee)
- **Token Contract Address (`$TLX` CA):** `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`
- **Cold Treasury & Liquidity Wallet:** `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`
- **Anchor Vault Program ID:** `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB`
- **Metaplex Core Collection Mint:** `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw`
- **Official Web3 Portal:** https://veresbarnabas97-ui.github.io/TetraLux-Portal/
- **Official TetraComics Reader:** https://tetracomics.veres-barnabas97.workers.dev/
- **24/7 Web3 Telegram Assistant:** https://t.me/TetraLuxBot
- **Official Community Channel:** https://t.me/TetraLux00

---

## 🇬🇧 PART I — TECHNICAL WHITEPAPER (ENGLISH)

### 1. Executive Summary

**TetraLux (`$TLX`) 2027** is a verifiable, fixed-supply Web3 ecosystem engineered on the Solana blockchain. Rather than relying on inflationary token emissions or speculative mechanics, TetraLux anchors its value proposition on four transparent, on-chain pillars:

1. **Immutable Fixed Supply (`100,000,000 TLX`):** Deployed as a standard Solana SPL Token with its `Mint Authority` permanently revoked on-chain—mathematically preventing any future token inflation (`0%`).
2. **Dual-Pool Raydium Liquidity & Verifiable Locks:** Active `SOL/TLX` and `USDC/TLX` automated market maker (AMM) pools backed by three public StakePoint lock certificates and the **2027 4,000,000 TLX Symmetrical Lock Architecture**.
3. **100x TetraDiamond NFTs (`#001 – #100`) & 90-Day Anchor Vault:** A strictly capped 100-piece Metaplex Core collection paired with a custom Rust Anchor smart contract (`tetradiamond_nft_vault`) offering a deterministic `+10%` (`$1.00 USD` in `$TLX`) holding reward after 90 consecutive days (`7,776,000` seconds) without secondary listing or transfer.
4. **Live Token-Gated Digital Lore (`TetraComics`):** A 4-part, 49-page sci-fi comic series (with a 10-second HD animation in Part 3) deployed on Cloudflare Workers where Part 1 (`Pages 1–11`) is freely readable, Chapters 2–4 unlock individually via on-chain `$TLX` verification (`$5.00` / `$3.00` / `$3.00 USD` in `$TLX`), and `TetraDiamond NFT` holders receive instant **free VIP access** to all chapters, the animation, and the downloadable HD PDF.

---

### 2. Tokenomics & Supply Integrity

| Parameter | Specification | On-Chain Verification |
| :--- | :--- | :--- |
| **Token Name & Ticker** | TetraLux (`$TLX`) | Solana SPL Token Standard |
| **Contract Address (CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` | [Solscan Explorer](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Maximum Total Supply** | `100,000,000 TLX` (Fixed) | Hard-capped on Solana Mainnet |
| **Mint Authority** | **Revoked / Disabled (`null`)** | Zero new tokens can ever be minted |
| **DEX Routing** | Raydium AMM & Jupiter v3 Aggregator | Direct `SOL/TLX` & `USDC/TLX` pairs |
| **Primary Utility** | TetraComics Unlock (`$5 / $3 / $3` in `$TLX` + NFT VIP), 90d NFT Yield Rewards, LP Provisioning | Verified on-chain via `@TetraLuxBot` & Web3 UI |

#### Supply Design Principles
- **Zero Inflation Policy:** Because the SPL token's `Mint Authority` is permanently disabled (`null`), dilution risk from arbitrary token creation is eliminated.
- **Direct Utility Velocity:** Real consumer and DeFi utility—unlocking the full 49-page `TetraComics` edition (`$5.00 / $3.00 / $3.00 USD` in `$TLX`) and distributing 90-day `TetraDiamond` yield rewards (`$1.00 USD` in `$TLX` per NFT)—generates organic on-chain demand across Raydium and Jupiter liquidity routes.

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

| Tier / Pool | Token & Quote Allocation | Lock Duration | Strategic Purpose |
| :--- | :--- | :--- | :--- |
| **Pillar 1: `SOL / TLX` Pool** | `1,000,000 TLX - 200 USDC in SOL` | **Lock 1 month** | Deep SOL-pair trading liquidity on Raydium |
| **Pillar 2: `USDC / TLX` Pool** | `1,000,000 TLX - 200 USDC` | **Lock 1 month** | Stablecoin price parity & low-slippage routing |
| **Pillar 3: Strategic Reserve** | `2,000,000 TLX` | **Lock 3 months** | Long-term ecosystem & treasury stability lock |

---

### 4. TetraDiamond NFT Protocol & 90-Day Yield Vault

The **TetraDiamond NFT Collection (`#001 – #100`, Ticker: `TDMD`)** bridges digital collectibles with deterministic DeFi yield through a dual-layer Solana architecture:

- **Asset Layer (Metaplex Core `mpl-core`):**  
  Collection Mint `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` hosts 100 uniquely numbered digital cards (`001.json` – `100.json`, `5.0%` / `500 bps` creator royalty) with verified on-chain metadata and artwork hosted across redundant GitHub Pages endpoints.
- **Vault & Escrow Layer (Anchor Smart Contract):**  
  Program ID `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` (`tetradiamond_nft_vault`, `anchor-lang 0.30.1`) governs collection parameters (`CollectionConfig` PDA) and individual holder certificates (`DiamondCertificate` PDA) via five deterministic instructions: `initialize_collection`, `set_collection_active`, `update_oracle_rates`, `mint_diamond_nft`, and `claim_90d_tlx_reward`.

#### Mathematical & Programmatic Mechanics
1. **Entry Cost:** Fixed at `$10.00 USD` payable in `SOL` (dynamically converted via live DEX oracle rates at mint time).
2. **Certificate Initialization (`mint_diamond_nft`):** Upon minting serial `#001–#100`, the contract initializes a `DiamondCertificate` PDA recording:
   - `serial_number` (`1..100`)
   - `nft_mint` (Metaplex Core Asset Pubkey)
   - `initial_holder` (Buyer's Solana wallet)
   - `mint_timestamp` ($t_0$) and `unlock_timestamp` ($t_0 + 7,776,000\text{ s}$)
3. **Holding Condition (`90 Days`):** The holder must keep the NFT continuously in their original minting wallet without listing or transferring it for `90 consecutive days` (`7,776,000` seconds).
4. **Reward Claim (`claim_90d_tlx_reward`):** Once `clock.unix_timestamp >= unlock_timestamp`, the smart contract verifies Metaplex Core ownership directly from raw account bytes (`MPL_CORE_PROGRAM_ID`) and transfers `+10%` (`$1.00 USD` equivalent in `$TLX`) from the `reward_vault` SPL token account to the holder.

---

### 5. TetraComics — Token-Gated Web3 Lore (`LIVE`)

**TetraComics** (`https://tetracomics.veres-barnabas97.workers.dev/`) demonstrates real-world consumer Web3 utility for `$TLX`:

- **Format:** 4 complete chapters (`49` full-color illustrated pages, `page-001.png` – `page-049.jpg`) with synchronized Hungarian and English narration (`story.json`), a 10-second HD animation (`Part3_animation.mp4`), and a downloadable high-definition PDF edition (`TetraLux_Kepregeny.pdf`).
- **Freemium & NFT VIP Access Model:**
  - **Part 1 (`Pages 1–11`):** Free public preview (*The Light of the Stars & Defense of Budapest*).
  - **Parts 2–4 (`Pages 12–49` + 10s HD Animation + Downloadable HD PDF):** Unlocked per chapter (`Part 2: $5.00 USD`, `Part 3: $3.00 USD`, `Part 4: $3.00 USD` worth of `$TLX`) by sending `$TLX` to the Cold Treasury wallet (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) and verifying the transaction signature (`TX_HASH`) on-chain via Cloudflare Workers (`tc_session` HttpOnly session cookie) or `@TetraLuxBot` — or unlocked automatically at **zero cost (FREE VIP)** for verified `TetraDiamond NFT` holders.

---

### 6. System Architecture, Security & Automation

All four TetraLux repositories operate as a unified, fault-tolerant, cost-optimized stack:

- **`TetraLux-Portal` (GitHub Pages):** Frontend Web3 portal featuring Phantom/Solflare wallet connection, live RPC balance queries, Raydium Swap & Liquidity calculators, embedded Jupiter Terminal v3, and interactive `#001–#100` NFT previewer (`ecosystem.json` single source of truth).
- **`TetraLux-Telegram` (Railway Worker):** Automated microservice (`bot.py` + `auto_mint.mjs`) performing real-time Solana RPC transaction parsing (`getTransaction`), automated Metaplex Core NFT minting and delivery, persistent `/data` state tracking, and 6-hour automated market reports to `@TetraLux00`.
- **`TetraDiamond-NFT` (Anchor & Metaplex Core):** Rust smart contract (`anchor-lang 0.30.1`), PDA vault initialization scripts, and Umi minting tooling.
- **`TetraComics` (Cloudflare Workers):** Edge-cached comic reader (`worker.js`) with server-side Solana SPL token transfer verification, KV anti-replay protection, Ed25519 wallet authentication, and automatic `TetraDiamond NFT` VIP gating.

#### Operational Security Model
- **Cold-Treasury & Hot-Wallet Separation:** All `$10.00 USD` (`SOL`) NFT payments and `$5.00 / $3.00 USD` (`$TLX`) comic payments settle directly into the untouched **Cold Treasury** (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`), while automated on-chain NFT minting runs through an isolated **Minter Hot-Wallet** funded strictly with minimal network gas (`0.15–0.20 SOL`).

---

### 7. 2027 Cycle Roadmap & FIAT On-Ramp (`2027-04-20`)

- **Stability Freeze (`Through April 20, 2027`):** Core smart contracts, tokenomics, and liquidity locks remain locked in a deterministic production state while `#001–#100` NFT minting and automated webhook/RPC upgrades (`v2027.1` Solana Pay QR & 1-click wallet checkout) roll out.
- **April 20, 2027 (`2027.04.20`) Milestone:**
  - **90-Day NFT Yield Claims Open:** Eligible holders unlock their `+10%` (`$1.00 USD` in `$TLX`) rewards on-chain.
  - **Direct FIAT On-Ramp Integration:** Permissionless credit/debit card, Apple Pay, and Google Pay purchasing (`EUR`, `USD`, `HUF`) launches on `TetraLux-Portal` (via Jupiter Terminal native MoonPay / Ramp / Transak or Helio / Sphere integration), routing fiat purchases directly through Raydium liquidity pools into users' Solana wallets.
- **Q2–Q4 2027 Expansion:** Launch of **TetraLux Holder DAO Governance** (weighted by `$TLX` holdings and `TetraDiamond` NFTs) and **TetraComics Season 2**.

---

### 8. Disclaimer

*TetraLux (`$TLX`) and TetraDiamond NFTs are cryptographic digital assets operating on the Solana blockchain. This whitepaper is provided strictly for technical and informational purposes and does not constitute financial, legal, or investment advice. Always verify the official Contract Address (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`) before interacting with any decentralized exchange or smart contract.*

---
---

## 🇭🇺 II. RÉSZ — TECHNIKAI FEHÉR KÖNYV (MAGYAR)

### 1. Vezetői Összefoglaló

A **TetraLux (`$TLX`) 2027** egy transzparens, fix kínálatú Web3 ökoszisztéma a Solana blokkláncon. Inflációs tokenkibocsátás vagy spekulatív mechanizmusok helyett négy, blokkláncon ellenőrizhető pillérre épít:

1. **Változtathatatlan Fix Kínálat (`100 000 000 TLX`):** Standard Solana SPL tokenként működik, amelynek `Mint Authority` jogosultsága véglegesen vissza lett vonva — így a jövőbeli infláció matematikailag `0%`.
2. **Kettős Raydium Likviditás és Igazolt Zárolások:** Élő `SOL/TLX` és `USDC/TLX` likviditási poolok három publikus StakePoint zárolási tanúsítvánnyal, valamint a **2027-es 4 000 000 TLX-es szimmetrikus likviditási és zárolási struktúrával**.
3. **100 db TetraDiamond NFT (`#001 – #100`) és 90 Napos Anchor Vault:** Szigorúan 100 darabra limitált Metaplex Core kollekció egyedi Rust Anchor okosszerződéssel (`tetradiamond_nft_vault`), amely 90 egymást követő nap (`7 776 000` mp) listázás- és átruházásmentes tartás után **+10% (`$1.00 USD` értékű `$TLX`)** hozamot fizet ki.
4. **Élő Token-Gated Digitális Képregény (`TetraComics`):** A Cloudflare Workers felületén futó 4 részes, 49 oldalas sci-fi képregény (3. részében 10 másodperces HD animációval), amelynek 1. része (`1–11. oldal`) ingyenesen olvasható, a 2–4. rész egyenként `$5.00 / $3.00 / $3.00 USD` értékű `$TLX` tokennel oldható fel, a `TetraDiamond NFT` tulajdonosok számára pedig az összes fejezet, az animáció és a letölthető HD PDF **ingyenes VIP** hozzáféréssel érhető el.

---

### 2. Tokenomika és Kínálati Biztonság

| Paraméter | Specifikáció | Blokklánc Igazolás |
| :--- | :--- | :--- |
| **Token Név és Ticker** | TetraLux (`$TLX`) | Solana SPL Token Standard |
| **Szerződéscím (CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` | [Solscan Explorer](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Maximális Kínálat** | `100 000 000 TLX` (Fix) | Solana Mainneten rögzítve |
| **Mint Authority** | **Visszavonva / Kikapcsolva (`null`)** | Új token soha nem verhető |
| **DEX Elérhetőség** | Raydium AMM és Jupiter v3 Aggregátor | Közvetlen `SOL/TLX` és `USDC/TLX` párok |
| **Valós Hasznosság** | TetraComics feloldás (`$5 / $3 / $3` TLX-ben + NFT VIP), 90 napos NFT hozam, LP | On-chain ellenőrizve (`@TetraLuxBot` & Portál) |

#### Kínálat-tervezési Alapelvek
- **Zéró Inflációs Politika:** Mivel az SPL token `Mint Authority` jogosultsága véglegesen kikapcsolt (`null`) állapotban van, az önkényes tokenkibocsátásból eredő hígulási kockázat megszűnt.
- **Közvetlen Hasznossági Kereslet:** A valós ökoszisztéma-funkciók — a teljes 49 oldalas `TetraComics` kiadás feloldása (`$5.00 / $3.00 / $3.00 USD` értékű `$TLX`) és a 90 napos `TetraDiamond` hozamkifizetések (`$1.00 USD` értékű `$TLX` NFT-nként) — organikus forgalmat generálnak a Raydium és Jupiter likviditási útvonalakon.

---

### 3. Likviditási és Zárolási Architektúra

#### 3.1 Aktív Genesis StakePoint Zárolások (Blokkláncon Igazolva)
A TetraLux három nyilvánosan auditálható időzáras szerződést tart fenn a StakePoint platformon a likviditási pool (LP) tokenekre és a stratégiai tartalékra:

1. **Lock #1 — `USDC / TLX` Likviditási Pool (`112.29 TLX-USDC LP`):**  
   https://stakepoint.app/locks/cmw62o5iy0000l608kgfr77xs?t=1794058570
2. **Lock #2 — `SOL / TLX` Likviditási Pool (`750.00 TLX-WSOL LP`):**  
   https://stakepoint.app/locks/cmw6g1zur0000lf08y2zt7tdr
3. **Lock #3 — Stratégiai Token Tartalék (`2 000 000 TLX`):**  
   https://stakepoint.app/locks/cmw6gvtej0000jx08bpj4h9pw

#### 3.2 2027 Szimmetrikus Likviditási és Zárolási Struktúra (`4 000 000 TLX`)
A 2027-es ciklusban (stabil működési rögzítés `2027.04.20`-ig) a likviditási poolok és a tartalék zárolása három átlátható pillérre oszlik, összesen **4 000 000 TLX** értékben:

| Pillér / Pool | Token és Ellenérték Allokáció | Zárolási Időtartam | Stratégiai Funkció |
| :--- | :--- | :--- | :--- |
| **1. Pillér: `SOL / TLX` Pool** | `1,000,000 TLX - 200 USDC in SOL` | **Lock 1 month** | Mély SOL-pár kereskedési likviditás a Raydiumon |
| **2. Pillér: `USDC / TLX` Pool** | `1,000,000 TLX - 200 USDC` | **Lock 1 month** | Stabilcoin árparitás és alacsony slippage |
| **3. Pillér: Stratégiai Tartalék** | `2,000,000 TLX` | **Lock 3 months** | Hosszú távú ökoszisztéma- és kincstári stabilitás |

---

### 4. TetraDiamond NFT Protokoll és 90 Napos Hozam Vault

A **TetraDiamond NFT Kollekció (`#001 – #100`, Ticker: `TDMD`)** a Metaplex Core (`4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw`) szabványt és a `tetradiamond_nft_vault` (`8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB`) Anchor okosszerződést ötvözi:

- **Eszközréteg (Metaplex Core `mpl-core`):**  
  A `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` kollekció 100 egyedi sorszámozott digitális kártyát (`001.json` – `100.json`, `5.0%` / `500 bps` alkotói jogdíj) tartalmaz, redundáns GitHub Pages végpontokon tárolt metaadatokkal és grafikákkal.
- **Vault és Letéti Réteg (Anchor Okosszerződés):**  
  A `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` (`tetradiamond_nft_vault`, `anchor-lang 0.30.1`) program kezeli a kollekció állapotát (`CollectionConfig` PDA) és az egyedi tulajdonosi tanúsítványokat (`DiamondCertificate` PDA) öt determinisztikus utasításon keresztül: `initialize_collection`, `set_collection_active`, `update_oracle_rates`, `mint_diamond_nft` és `claim_90d_tlx_reward`.

#### Matematikai és Programozási Mechanizmusok
1. **Belépési Ár:** Fix `$10.00 USD` értékű `SOL` (valós idejű DEX árfolyam alapján számítva a mintelés pillanatában).
2. **Tanúsítvány Inicializálása (`mint_diamond_nft`):** A `#001–#100` sorszámok mintelésekor a szerződés létrehoz egy `DiamondCertificate` PDA fiókot, amely rögzíti:
   - `serial_number` (`1..100`)
   - `nft_mint` (Metaplex Core Asset publikus kulcs)
   - `initial_holder` (A vásárló Solana tárcacíme)
   - `mint_timestamp` ($t_0$) és `unlock_timestamp` ($t_0 + 7\,776\,000\text{ mp}$)
3. **Tartási Feltétel (`90 Nap`):** A tulajdonosnak az NFT-t folyamatosan az eredeti mintelő tárcájában kell tartania másodpiaci listázás és átruházás nélkül `90 egymást követő napon` (`7 776 000` másodpercen) keresztül.
4. **Hozam Lehívása (`claim_90d_tlx_reward`):** Amint teljesül a `clock.unix_timestamp >= unlock_timestamp` feltétel, az okosszerződés közvetlenül a Metaplex Core fiók bájtjaiból (`MPL_CORE_PROGRAM_ID`) ellenőrzi a tulajdonjogot, és kiutalja a **+10% (`$1.00 USD` értékű `$TLX`)** jutalmat a `reward_vault` SPL token számláról a tulajdonosnak.

---

### 5. TetraComics — Token-Gated Web3 Képregény (`ÉLES`)

A **TetraComics** (`https://tetracomics.veres-barnabas97.workers.dev/`) a `$TLX` token gyakorlati fogyasztói hasznosságát mutatja be:

- **Formátum:** 4 teljes fejezet (`49` színes, illusztrált oldal, `page-001.png` – `page-049.jpg`) szinkronizált magyar és angol szövegezéssel (`story.json`), 10 másodperces HD animációval (`Part3_animation.mp4`), valamint letölthető HD PDF kiadással (`TetraLux_Kepregeny.pdf`).
- **Freemium és NFT VIP Hozzáférési Modell:**
  - **1. Rész (`1–11. oldal`):** Ingyenes nyilvános előnézet (*A csillagok fénye és Budapest védelme*).
  - **2–4. Rész (`12–49. oldal` + 10 mp HD Animáció + Letölthető HD PDF):** Fejezetenként feloldható (`2. rész: $5.00 USD`, `3. rész: $3.00 USD`, `4. rész: $3.00 USD` értékű `$TLX`) a Cold Treasury tárcára (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) küldött utalás és a tranzakciós azonosító (`TX_HASH`) Cloudflare Workers alapú on-chain ellenőrzésével (`tc_session` HttpOnly munkamenet-süti) vagy a `@TetraLuxBot` segítségével — illetve **ingyenes VIP** hozzáféréssel érhető el minden igazolt `TetraDiamond NFT` tulajdonos számára.

---

### 6. Rendszerarchitektúra, Biztonság és Automatizáció

Mind a négy TetraLux repository egységes, hibatűrő és költséghatékony infrastruktúrán üzemel:

- **`TetraLux-Portal` (GitHub Pages):** Frontend Web3 portál Phantom/Solflare tárcacsatlakozással, élő RPC egyenleglekérdezéssel, Raydium Swap és Likviditás kalkulátorral, beágyazott Jupiter v3 Terminállal és interaktív `#001–#100` NFT előnézettel (`ecosystem.json` központi konfigurációval).
- **`TetraLux-Telegram` (Railway Worker):** Automatizált mikroszolgáltatás (`bot.py` + `auto_mint.mjs`), amely valós időben elemzi a Solana RPC tranzakciókat (`getTransaction`), automatikusan leminteli és kézbesíti a Metaplex Core NFT-ket, kezeli a `/data` állapotmentést, és 6 óránként automatikus piaci jelentést küld a `@TetraLux00` csatornába.
- **`TetraDiamond-NFT` (Anchor & Metaplex Core):** Rust okosszerződés (`anchor-lang 0.30.1`), PDA vault inicializáló és Umi mintelő scriptek.
- **`TetraComics` (Cloudflare Workers):** Edge-gyorsítótárazott képregényolvasó (`worker.js`) szerveroldali Solana SPL token utalás-ellenőrzéssel, KV anti-replay védelemmel, Ed25519 tárca-hitelesítéssel és automatikus `TetraDiamond NFT` VIP kapuval.

#### Üzemeltetési Biztonsági Modell
- **Cold-Treasury és Hot-Wallet Szétválasztás:** Minden `$10.00 USD` (`SOL`) NFT befizetés és `$5.00 / $3.00 USD` (`$TLX`) képregény-feloldási bevétel közvetlenül az érintetlen **Cold Treasury** tárcára (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) érkezik, míg az automatikus on-chain NFT kézbesítés egy elkülönített, kizárólag minimális hálózati díjjal (`0.15–0.20 SOL`) feltöltött **Minter Hot-Wallet** fiókon keresztül fut.

---

### 7. 2027-es Ütemterv és FIAT On-Ramp (`2027.04.20`)

- **Stabilitási Rögzítés (`2027. április 20-ig`):** Az okosszerződések, a tokenomika és a likviditási zárolások rögzített, törésmentes állapotban futnak, miközben folyamatosan zajlik a `#001–#100` NFT-k mintelése és az automatizációs fejlesztések (`v2027.1` Solana Pay QR és 1-kattintásos tárcás fizetés) bevezetése.
- **2027. április 20. (`2027.04.20`) Mérföldkő:**
  - **90 Napos NFT Hozamkifizetések Megnyitása:** A jogosult tulajdonosok lehívhatják a **+10% (`$1.00 USD` értékű `$TLX`)** jutalmat.
  - **Közvetlen FIAT On-Ramp Integráció:** Engedélymentes bankkártyás, Apple Pay és Google Pay vásárlási modul (`EUR`, `USD`, `HUF`) indul a `TetraLux-Portal` felületén (Jupiter Terminal natív MoonPay / Ramp / Transak vagy Helio / Sphere integrációval), amely a háttérben közvetlenül a Raydium likviditási poolokból vásárol `$TLX`-et a felhasználók tárcájába.
- **2027. Q2–Q4 Bővítés:** A **TetraLux Holder DAO Governance** (`$TLX` egyenleg és `TetraDiamond` NFT tulajdonjog alapján súlyozott szavazás) és a **TetraComics 2. Évad** elindítása.

---

### 8. Jogi Nyilatkozat

*A TetraLux (`$TLX`) és a TetraDiamond NFT kriptográfiai digitális eszközök a Solana blokkláncon. A jelen Fehér Könyv kizárólag technikai és tájékoztató célokat szolgál, és nem minősül pénzügyi, jogi vagy befektetési tanácsadásnak. Minden decentralizált tőzsdei vagy okosszerződéses művelet előtt ellenőrizd a hivatalos szerződéscímet (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`).*

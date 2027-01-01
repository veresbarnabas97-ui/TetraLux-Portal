# 🗺️ TetraLux (`$TLX`) — Official 2027 Roadmap & Execution Plan ### Stability Freeze, 365-Day StakePoint Locks, Liquidity Milestones & Post-Freeze Expansion ### Stabilitási Rögzítés, 365 Napos StakePoint Zárolások, Likviditási Mérföldkövek és 2027-es Bővítés  > **🌐 Language / Nyelv:** [🇬🇧 English Version](#english) • [🇭🇺 Magyar Verzió](#magyar) > > **📌 Status / Állapot:** Public feature development is in a **Stability Freeze through April 20, 2027 (`2027-04-20`)**. This roadmap reflects verified status as of **December 31, 2026 (`v2027.2`)**. > > **📌 Státusz:** A nyilvános funkciófejlesztések **`2027.04.20`-ig stabilitási rögzítés (freeze)** alatt állnak. Jelen ütemterv a **`2026. december 31.`** szerinti igazolt állapotot tükrözi (`v2027.2`).  ---  ### 🏛️ Official Protocol Registry / Hivatalos Protokoll Nyilvántartás  \vert{} Field / Mező \vert{} Official Value / Hivatalos Adat \vert{} \vert{} :--- \vert{} :--- \vert{} \vert{} **Document Version / Verzió** \vert{} `v2027.2` (Updated: December 31, 2026) \vert{} \vert{} **Network / Hálózat** \vert{} Solana Mainnet-Beta · SPL Token Standard \vert{} \vert{} **Token Contract Address (`$TLX` CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` *(Verify: `5vxfq...EqA3`)* |

> **Document version / Verzió:** `v2027.2` · **Updated / Frissítve:** `2026-12-31` · **Instagram:** [@tetralux1](https://www.instagram.com/tetralux1) · **Address registry / Címregiszter:** [ADDRESS-REGISTRY.md](./ADDRESS-REGISTRY.md)
| **Maximum Supply / Maximális Kínálat** | `100,000,000.00 TLX` (Fixed · `Mint Authority` revoked / `null`) |
| **Active Locked Reserve (`365d` StakePoint)** | **`2,000,000 TLX nominal / 1,960,000 TLX net locked`** (`#1002` + `#1004` · Unlock: **`2027-12-20`**) |
| **Cold Treasury & Liquidity Wallet** | `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z` |
| **Anchor Vault Program ID** | `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` |
| **Metaplex Core Collection Mint** | `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` |
| **Official Web3 Portal / TetraComics** | [Portal](https://veresbarnabas97-ui.github.io/TetraLux-Portal/) • [TetraComics Reader](https://tetracomics.veres-barnabas97.workers.dev/) |
| **Community & Support** | [Instagram (`@tetralux1`)](https://www.instagram.com/tetralux1) • [X (`@TetraL4212`)](https://x.com/TetraL4212) • [TG Group](https://t.me/TetraLuxGroup) • [TG Channel (`@TetraLux00`)](https://t.me/TetraLux00) • [Bot (`@TetraLuxBot`)](https://t.me/TetraLuxBot) |

---

<a id="english"></a>

## 🇬🇧 PART I — OFFICIAL 2027 ROADMAP (ENGLISH)

### Timeline Overview

| Phase | Period | Status | Core Focus |
| :--- | :--- | :--- | :--- |
| **Phase 1–2** | Nov – Dec 2026 | **COMPLETED** | Token launch, Raydium pools, 365d `2M TLX nominal / 1.96M TLX net` StakePoint lock, Portal, NFTs, 109p TetraComics, Bot & trackers |
| **Phase 3** | Dec 2026 – `2027-04-20` | **ACTIVE (FREEZE)** | Stability freeze (`stability_freeze_until: 2027-04-20`), `#001–#100` NFT minting, `$30K mcap` pool milestone |
| **Phase 4** | Starting `2027-04-20` | **PLANNED** | Post-freeze window, 90-day NFT holding-reward claim window, `v2027.2` automation queue & FIAT on-ramp |
| **Phase 5** | Q2 – Q4 2027 (`2027-12-20`) | **PLANNED** | TetraLux Holder DAO, TetraComics Season 2 & `2M TLX nominal / 1.96M TLX net` StakePoint lock maturity (`2027-12-20`) |

---

### ✅ Phase 1–2 (November – December 2026) — Core Infrastructure & Ecosystem Launch `[COMPLETED]`

- **`$TLX` Token & Raydium DEX:** Launch of the fixed-supply `100,000,000 TLX` SPL token (`99,999,980.06 TLX` current supply as of `2026-12-20`, `19.94 TLX` burned), permanent revocation of `Mint Authority` (`null`), and live `WSOL/TLX` & `TLX/USDC` pools on Raydium with Jupiter Swap routing.
- **On-Chain 365-Day StakePoint Reserve Lock (`2,000,000 TLX nominal / 1,960,000 TLX net locked`):** Active irrevocable Standard Lock PDA vaults locked on `2026-12-20` through **`2027-12-20`** — [`Lock #1002` (`1,500,000 TLX nominal / 1,470,000 TLX net`)](https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9) and [`Lock #1004` (`500,000 TLX nominal / 490,000 TLX net`)](https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq). *(Earlier Genesis reserve lock [`cmw6gvtej...`](https://stakepoint.app/locks/cmw6gvtej0000jx08bpj4h9pw) expired and was superseded; historical Genesis LP records remain archived in [`TOKENOMICS.md`](./TOKENOMICS.md).)*
- **Web3 Portal (`TetraLux-Portal`):** Bilingual (EN/HU) GitHub Pages portal featuring live price/data integration, Swap & Liquidity calculators, embedded Jupiter Terminal v3, and `#001–#100` NFT preview (`ecosystem.json`).
- **TetraDiamond NFT Collection (`#001 – #100`):** 100 uniquely numbered Metaplex Core (`mpl-core`) NFTs paired with the `tetradiamond_nft_vault` Anchor smart contract (`$10.00 USD` in `SOL` entry → 90-day continuous hold / `7,776,000 s` without listing or transfer → `nem garantált közösségi jutalom` / `$1.00 USD` in `$TLX` reward). - **TetraComics Web3 Reader (`10 Chapters · 109 Pages`):** Live Cloudflare Workers reader featuring Chapters 1–4 (`Pages 1–49`) free, Parts 5–10 (`Pages 50–109`) unlocked via `$TLX` (`$1.00 USD each`, `$6.00 USD` total), downloadable HD PDF, and **no NFT-based access yet** for verified `TetraDiamond NFT` holders.
- **`@TetraLuxBot` Telegram Assistant & Community:** Active 24/7 bot (`Railway` worker) with RPC verification, automated NFT delivery, and scheduled reporting across [`@TetraLux00`](https://t.me/TetraLux00) (channel), [`@TetraLuxGroup`](https://t.me/TetraLuxGroup) (community group), and [`@TetraL4212`](https://x.com/TetraL4212) (X).
- **Public Trackers & Security Visibility:** Listed and verifiable on [Solscan](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3), [RugCheck](https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3), [DEX Screener](https://dexscreener.com/solana/frcf71haoizin9dsumzen3uezkmjqb3fcwytkp52hcxz), [Live Coin Watch](https://www.livecoinwatch.com/price/TetraLux-_TLX), [Blockspot](https://blockspot.io/coin/tetralux-tlx/), [Top100Token](https://top100token.com/solana/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3), and [CoinCatapult](https://www.coincatapult.com/coin/tetralux-tlx-5vxfqn).

---

### 🔒 Phase 3 (December 2026 – April 20, 2027) — Stability Cycle & Liquidity Milestone `[ACTIVE]`

#### A) Stability Freeze (`stability_freeze_until: 2027-04-20`)
- All public feature development, smart contract parameters, and tokenomics rules remain **frozen** through **April 20, 2027** to preserve predictable, uninterrupted operation.
- Official documentation across `TetraLux-Portal` and supporting repositories is unified under **`v2027.2`** (EN/HU).
- Ongoing operational activities during the freeze:
  - Continuous `#001–#100` `TetraDiamond NFT` minting and delivery.
  - Community support, tracker maintenance, and automated `@TetraLuxBot` monitoring.

#### B) Active Lock & Next Market-Cap Liquidity Milestone
- **Current On-Chain Lock:** **`2,000,000 TLX nominal / 1,960,000 TLX net locked`** (`#1002`: `1,500,000 TLX nominal / 1,470,000 TLX net` + `#1004`: `500,000 TLX nominal / 490,000 TLX net`) — **Standard Lock, `365 days` (`2026-12-20` → `2027-12-20`)**.
- **Next Liquidity Milestone (`$0.0003` / `$30K mcap`):**
  - **Trigger Condition:** Hold **`$0.0003` (`$30K mcap`)**.
  - **Planned Action:** Top up both active Raydium pools (**`WSOL/TLX`** & **`TLX/USDC`**) to **`1,000,000 TLX` + `1,000,000 TLX`** (**pre-funded**, no team token selling), with planned `1-month` LP locks where applicable.

---

### 🚀 Phase 4 (Starting April 20, 2027) — Post-Freeze Window, NFT Holding Rewards, `v2027.2` Upgrades & FIAT On-Ramp `[PLANNED]`

#### A) Cycle Unlock & 90-Day NFT Holding-Reward Claim Window
- **Stability Freeze Completion (`2027-04-20`):** Opens the next public feature development and ecosystem expansion cycle.
- **90-Day TetraDiamond NFT Holding-Reward Claims:** Eligible holders who hold their NFT continuously in the original minting wallet for `90 days` (`7,776,000 s`) without listing or transferring may claim their `nem garantált közösségi jutalom` (`$1.00 USD` equivalent in `$TLX`) reward (`claim_90d_tlx_reward`) per each certificate's individual unlock schedule.

#### B) Queued `v2027.2` Automation & UX Upgrades *(Queued for post-freeze rollout / internal reliability maintenance)*
1. **Dedicated Solana RPC & Webhook-Driven Instant Minting:**
   - Integration of a dedicated **Helius / QuickNode** RPC endpoint to mitigate public RPC rate limits (`429`).
   - Event-driven **Webhook** automation: incoming `$10.00 USD` (`SOL`) payments to the Cold Treasury wallet trigger automated Metaplex Core NFT delivery without manual verification commands.
2. **1-Click Phantom / Solflare Checkout & Solana Pay QR:**
   - Direct wallet-connect payment buttons and dynamic **Solana Pay QR codes** (pre-filled amount, recipient, and unique `Memo` ID) in the `TetraLux-Portal` NFT module and `TetraComics` unlock modal.
3. **Low-Memory Python Minter & Automated State Backups:**
   - Transitioning away from the Node.js subprocess toward pure Python (`solders`) on-chain transaction submission (targeted `~<60 MB` RAM footprint on Railway).
   - Scheduled weekly `/data/bot_state.json` backups delivered directly to the admin Telegram account.
4. **Ongoing Hot-Wallet & Cold-Treasury Separation:**
   - Maintaining an isolated **Minter Hot-Wallet** funded solely with minimal network gas (`~0.15–0.20 SOL`), while `$10.00 USD` (`SOL`) NFT payments and `$TLX` comic unlocks (`$1.00 USD` each across Chapters 5–10) route directly to the published **Cold Treasury** (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`).  #### C) Direct FIAT On-Ramp Integration (Planned) - Planned integration of a card, Apple Pay, and Google Pay **FIAT on-ramp** module (`EUR`, `USD`, `HUF`) on `TetraLux-Portal` via compatible Web3 providers (e.g., MoonPay / Ramp / Transak or Helio / Sphere), routing purchases through Raydium liquidity pools into users' Solana wallets (subject to provider availability and regional eligibility).  ---  ### 🌐 Phase 5 (Q2 – Q4 2027) — Holder DAO, TetraComics Season 2 & Lock Maturity `[PLANNED]`  - **TetraLux Holder DAO Governance:** Planned community voting weighted by `$TLX` balance and `TetraDiamond` NFT ownership (`#001–#100`) covering next-cycle parameters and ecosystem priorities.
- **TetraComics Season 2:** Planned new story arcs and holder-gated digital chapters extending the 109-page inaugural edition.
- **December 20, 2027 (`2027-12-20`) — 365-Day Lock Maturity:** Scheduled expiration of active StakePoint Locks **`#1002` (`1,500,000 TLX nominal / 1,470,000 TLX net`)** and **`#1004` (`500,000 TLX nominal / 490,000 TLX net`)**; renewal, extension, or treasury allocation decisions are expected to be announced transparently in advance.

---

### 📖 Related Documentation & Disclaimer

[Whitepaper.md](./Whitepaper.md) • [Readme.md](./Readme.md) • [TOKENOMICS.md](./TOKENOMICS.md) • [SECURITY.md](./SECURITY.md) • [BRAND_KIT.md](./BRAND_KIT.md) • [TERMS_AND_PRIVACY.md](./TERMS_AND_PRIVACY.md)

*Roadmap targets and planned features—especially post-freeze integrations, FIAT on-ramps, DAO governance, and Season 2—may adjust based on technical readiness, provider availability, and ecosystem conditions. This document is informational only and does not constitute financial, legal, or investment advice. Always verify the official Contract Address (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`). (NFA / DYOR)*

---
---

<a id="magyar"></a>

## 🇭🇺 II. RÉSZ — HIVATALOS 2027 ÜTEMTERV (MAGYAR)

### Idővonal Összefoglaló

| Fázis | Időszak | Állapot | Fő Fókusz |
| :--- | :--- | :--- | :--- |
| **1–2. Fázis** | 2026. nov. – dec. | **TELJESÍTVE** | Token-indulás, Raydium poolok, 365 napos `2M TLX nominal / 1.96M TLX net` lock, Portál, NFT-k, 109 oldalas TetraComics, Bot és trackerek |
| **3. Fázis** | 2026. dec. – `2027.04.20.` | **AKTÍV (FREEZE)** | Stabilitási rögzítés (`stability_freeze_until: 2027-04-20`), `#001–#100` NFT mintelés, `$30K mcap` pool mérföldkő |
| **4. Fázis** | `2027.04.20.`-tól | **TERVEZETT** | Freeze utáni fejlesztési ciklus, 90 napos NFT tartásijutalom-időablak, `v2027.2` automatizáció és FIAT on-ramp |
| **5. Fázis** | 2027. Q2 – Q4 (`2027.12.20.`) | **TERVEZETT** | TetraLux Holder DAO, TetraComics 2. Évad és a 365 napos `2M TLX nominal / 1.96M TLX net` StakePoint lock lejárata |

---

### ✅ 1–2. Fázis (2026. november – december) — Alapinfrastruktúra és Ökoszisztéma Élesítés `[TELJESÍTVE]`

- **`$TLX` Token és Raydium DEX:** A fix kínálatú `100 000 000 TLX` SPL token kibocsátása (`99 999 980,06 TLX` aktuális kínálat a `2026.12.20.` pillanatképben, `19,94 TLX` elégetve), a `Mint Authority` végleges visszavonása (`null`), valamint a `WSOL/TLX` és `TLX/USDC` Raydium poolok elindítása Jupiter Swap támogatással.
- **On-Chain 365 Napos StakePoint Zárolás (`2 000 000 TLX nominális / 1 960 000 TLX nettó zárolva`):** Aktív, visszavonhatatlan Standard Lock PDA vaultok (`2026.12.20.` → **`2027.12.20.`**) — [`Lock #1002` (`1 500 000 TLX nominális / 1 470 000 TLX nettó`)](https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9) és [`Lock #1004` (`500 000 TLX nominális / 490 000 TLX nettó`)](https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq). *(A korábbi [`cmw6gvtej...`](https://stakepoint.app/locks/cmw6gvtej0000jx08bpj4h9pw) tartalék-lock lejárt és kiváltásra került; a régi Genesis LP rekordok archiváltak a [`TOKENOMICS.md`](./TOKENOMICS.md) fájlban.)*
- **Web3 Portál (`TetraLux-Portal`):** Kétnyelvű (EN/HU) GitHub Pages felület élő piaci szinkronnal, Swap és Likviditás kalkulátorokkal, beágyazott Jupiter v3 Terminállal és `#001–#100` NFT előnézettel (`ecosystem.json`).
- **TetraDiamond NFT Kollekció (`#001 – #100`):** 100 egyedi sorszámozott Metaplex Core (`mpl-core`) NFT a `tetradiamond_nft_vault` Anchor okosszerződéssel (`$10.00 USD` értékű `SOL` belépő → 90 napos / `7 776 000 mp` folyamatos, listázás- és átruházásmentes tartás → `nem garantált közösségi jutalom` / `$1.00 USD` értékű `$TLX` jutalom). - **TetraComics Web3 Olvasó (`10 Fejezet · 109 Oldal`):** Élő Cloudflare Workers olvasó — 1–4. rész (`1–49. oldal`) ingyenes, 5–10. rész (`50–109. oldal`) `$TLX` feloldással (`$1.00 USD` / rész, összesen `$6.00 USD`), letölthető HD PDF, valamint **nincs NFT-hozzáférés hozzáférés** az igazolt `TetraDiamond NFT` tulajdonosoknak.
- **`@TetraLuxBot` Telegram Asszisztens és Közösség:** 0–24 órás Railway worker RPC ellenőrzéssel, automatikus NFT kézbesítéssel és időzített jelentésekkel a [`@TetraLux00`](https://t.me/TetraLux00) csatornán, a [`@TetraLuxGroup`](https://t.me/TetraLuxGroup) csoportban és az [`@TetraL4212`](https://x.com/TetraL4212) X-fiókon.
- **Publikus Trackerek és Biztonsági Láthatóság:** Elérhető és ellenőrizhető a következő oldalakon: [Solscan](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3), [RugCheck](https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3), [DEX Screener](https://dexscreener.com/solana/frcf71haoizin9dsumzen3uezkmjqb3fcwytkp52hcxz), [Live Coin Watch](https://www.livecoinwatch.com/price/TetraLux-_TLX), [Blockspot](https://blockspot.io/coin/tetralux-tlx/), [Top100Token](https://top100token.com/solana/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) és [CoinCatapult](https://www.coincatapult.com/coin/tetralux-tlx-5vxfqn).

---

### 🔒 3. Fázis (2026. december – 2027. április 20.) — Stabilitási Ciklus és Likviditási Mérföldkő `[AKTÍV]`

#### A) Stabilitási Rögzítés (`stability_freeze_until: 2027-04-20`)
- Minden nyilvános funkciófejlesztés, okosszerződés-paraméter és tokenomikai szabály **rögzített állapotban** marad **2027. április 20-ig** a kiszámítható, törésmentes üzemelés érdekében.
- A hivatalos dokumentáció a `TetraLux-Portal` és a kapcsolódó repositoryk között egységes **`v2027.2`** (EN/HU) kiadásra került.
- A freeze alatti folyamatos működés:
  - `#001–#100` `TetraDiamond NFT` mintelés és kézbesítés.
  - Közösségi támogatás, tracker adatok frissen tartása és automatikus `@TetraLuxBot` figyelés.

#### B) Aktív Zárolás és Következő Likviditási Mérföldkő
- **Aktív On-Chain Lock:** **`2 000 000 TLX nominális / 1 960 000 TLX nettó zárolva`** (`#1002`: `1 500 000 TLX nominális / 1 470 000 TLX nettó` + `#1004`: `500 000 TLX nominális / 490 000 TLX nettó`) — **Standard Lock, `365 nap` (`2026.12.20.` → `2027.12.20.`)**.
- **Következő Likviditási Mérföldkő (`$0.0003` / `$30K mcap`):**
  - **Aktiválási Feltétel:** A **`$0.0003` (`$30K mcap`)** szint tartása.
  - **Tervezett Lépés:** Mindkét aktív Raydium pool (**`WSOL/TLX`** és **`TLX/USDC`**) feltöltése **`1 000 000 TLX` + `1 000 000 TLX`** szintre (**előre finanszírozva, csapat oldali tokeneladás nélkül**), ahol alkalmazható, tervezett `1 hónapos` LP zárolással.

---

### 🚀 4. Fázis (2027. április 20-tól) — Freeze Utáni Nyitás, NFT Hozamok, `v2027.2` Fejlesztések és FIAT On-Ramp `[TERVEZETT]`

#### A) Ciklusnyitás és 90 Napos NFT Hozam-időablak
- **Stabilitási Ciklus Lezárása (`2027.04.20.`):** Megnyílik a következő nyilvános fejlesztési és bővítési időszak.
- **90 Napos TetraDiamond NFT Hozamkifizetések:** A jogosult tulajdonosok, akik NFT-jüket `90 napon` (`7 776 000 mp`) keresztül listázás és átruházás nélkül az eredeti mintelő tárcában tartják, az egyes tanúsítványok saját ütemterve szerint igényelhetik a `nem garantált közösségi jutalom` (`$1.00 USD` értékű `$TLX`) jutalmat (`claim_90d_tlx_reward`).

#### B) Sorban álló `v2027.2` Automatizációs és UX Fejlesztések *(A freeze utánra / belső üzembiztonsági karbantartásra ütemezve)*
1. **Dedikált Solana RPC és Webhook-Alapú Azonnali Mintelés:**
   - Dedikált **Helius / QuickNode** RPC végpont bekötése a nyilvános RPC korlátok (`429`) mérséklésére.
   - Eseményvezérelt **Webhook** automatizmus: a Cold Treasury tárcára érkező `$10.00 USD` (`SOL`) befizetés manuális parancs nélkül elindítja a Metaplex Core NFT kézbesítését.
2. **1-Kattintásos Phantom / Solflare Fizetés és Solana Pay QR:**
   - Közvetlen tárcacsatlakozásos fizetési gombok és dinamikus **Solana Pay QR-kódok** (előre kitöltött összeg, címzett és egyedi `Memo` azonosító) a `TetraLux-Portal` NFT moduljában és a `TetraComics` feloldó ablakában.
3. **Alacsony Memóriaigényű Python Minter és Automata Biztonsági Mentés:**
   - A Node.js alfolyamat kiváltása tisztán Python (`solders`) alapú on-chain tranzakció-beküldéssel (célzott `~<60 MB` RAM-igény a Railway szerveren).
   - Heti automatikus `/data/bot_state.json` biztonsági mentés küldése az adminisztrátori Telegram fiókba.
4. **Folyamatos Hot-Wallet és Cold-Treasury Szétválasztás:**
   - Elkülönített **Minter Hot-Wallet** kizárólag minimális gas díjak (`~0.15–0.20 SOL`) fedezésére, miközben minden `$10.00 USD` (`SOL`) NFT és `$TLX` képregény-bevétel (`$1.00 USD` / rész az 5–10. fejezetekben) közvetlenül a publikált **Cold Treasury** tárcára (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) érkezik.  #### C) Közvetlen FIAT On-Ramp Integráció (Tervezett) - Bankkártyás, Apple Pay és Google Pay **FIAT on-ramp** modul (`EUR`, `USD`, `HUF`) tervezett integrálása a `TetraLux-Portal` felületén kompatibilis Web3 szolgáltatókon keresztül (pl. MoonPay / Ramp / Transak vagy Helio / Sphere), Raydium likviditási útvonalon (a szolgáltatói és regionális elérhetőség függvényében).  ---  ### 🌐 5. Fázis (2027. Q2 – Q4) — Holder DAO, TetraComics 2. Évad és Zárolás-lejárat `[TERVEZETT]`  - **TetraLux Holder DAO Governance:** Tervezett közösségi szavazás `$TLX` egyenleg és `TetraDiamond` NFT tulajdonjog (`#001–#100`) alapján súlyozva a következő ciklus paramétereiről és az ökoszisztéma-prioritásokról.
- **TetraComics 2. Évad:** Tervezett új történetívek és NFT-tulajdonosi fejezetek a 109 oldalas első sorozat folytatásaként.
- **2027. december 20. (`2027-12-20`) — 365 Napos Zárolások Lejárata:** Az aktív StakePoint **`#1002` (`1 500 000 TLX nominális / 1 470 000 TLX nettó`)** és **`#1004` (`500 000 TLX nominális / 490 000 TLX nettó`)** zárolások ütemezett lejárata; a meghosszabbításról, újrazárolásról vagy kincstári felhasználásról a tervek szerint előzetesen, átláthatóan születik tájékoztatás.

---

### 📖 Kapcsolódó Dokumentáció és Jogi Nyilatkozat

[Whitepaper.md](./Whitepaper.md) • [Readme.md](./Readme.md) • [TOKENOMICS.md](./TOKENOMICS.md) • [SECURITY.md](./SECURITY.md) • [BRAND_KIT.md](./BRAND_KIT.md) • [TERMS_AND_PRIVACY.md](./TERMS_AND_PRIVACY.md)

*Az ütemtervben szereplő tervezett fejlesztések — különösen a freeze utáni integrációk, a FIAT on-ramp, a DAO governance és a 2. évad — a technikai készültség, a szolgáltatói elérhetőség és az ökoszisztéma-feltételek függvényében változhatnak. Jelen dokumentum kizárólag tájékoztató célú, nem minősül pénzügyi, jogi vagy befektetési tanácsadásnak. Minden művelet előtt ellenőrizd a hivatalos szerződéscímet (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`). (NFA / DYOR)*

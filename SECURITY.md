# 🛡️ TetraLux (`$TLX`) — Official Security Policy & Vulnerability Disclosure (2027 Edition) ### Responsible Disclosure Guidelines, Scope, Operational Architecture & User Safety Checklist ### Felelősségteljes Hibabejelentési Irányelvek, Hatály, Biztonsági Architektúra és Felhasználói Védelem  > **🌐 Language / Nyelv:** [🇬🇧 English Version](#english) • [🇭🇺 Magyar Verzió](#magyar) > > **📌 Status / Állapot:** Public feature development is in a **Stability Freeze through April 20, 2027 (`2027-04-20`)**. Security monitoring, vulnerability intake, and critical security patches remain **active** throughout the freeze (`v2027.2`). > > **📌 Státusz:** A nyilvános funkciófejlesztések **`2027.04.20`-ig stabilitási rögzítés (freeze)** alatt állnak. A biztonsági figyelés, a hibabejelentések fogadása és a kritikus biztonsági javítások a freeze ideje alatt is **aktívak** (`v2027.2`).  ---  ### 🏛️ Official Security & Protocol Registry / Hivatalos Biztonsági és Protokoll Nyilvántartás  \vert{} Field / Mező \vert{} Official Value / Hivatalos Adat \vert{} \vert{} :--- \vert{} :--- \vert{} \vert{} **Document Version / Verzió** \vert{} `v2027.2` (Updated: December 31, 2026) \vert{} \vert{} **Official Security Contact** \vert{} `tetra.lux0@gmail.com` \vert{} \vert{} **Response Target / Válaszidő-cél** \vert{} Within `72 hours` of receipt / `72 órán` belül \vert{} \vert{} **Token Contract Address (`$TLX` CA)** | `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` *(Verify: `5vxfq...EqA3`)* |

> **Document version / Verzió:** `v2027.2` · **Updated / Frissítve:** `2026-12-31` · **Instagram:** [@tetralux1](https://www.instagram.com/tetralux1) · **Address registry / Címregiszter:** [ADDRESS-REGISTRY.md](./ADDRESS-REGISTRY.md)
| **Cold Treasury & Liquidity Wallet** | `4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z` |
| **Anchor Vault Program ID** | `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` (`anchor-lang 0.30.1`) |
| **Metaplex Core Collection Mint** | `4d7R6FU4E7rrjU8Yfj24ffTNAEBgEVBBCNCdB3BihEKw` (`mpl-core`) |
| **Active 365-Day StakePoint Locks** | [`#1002` (`1.5M TLX nominal / 1.47M TLX net`)](https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9) • [`#1004` (`500K TLX nominal / 490K TLX net`)](https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq) *(Total: `2M TLX nominal / 1.96M TLX net locked`; Unlock: `2027-12-20`)* |
| **On-Chain Audit & Explorer Links** | [Solscan](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) • [RugCheck](https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) |
| **Official Portal / Reader** | [TetraLux Portal](https://veresbarnabas97-ui.github.io/TetraLux-Portal/) • [TetraComics Reader](https://tetracomics.veres-barnabas97.workers.dev/) |
| **Official Channels & Bot** | [Instagram (`@tetralux1`)](https://www.instagram.com/tetralux1) • [X (`@TetraL4212`)](https://x.com/TetraL4212) • [TG Group](https://t.me/TetraLuxGroup) • [TG Channel (`@TetraLux00`)](https://t.me/TetraLux00) • [Bot (`@TetraLuxBot`)](https://t.me/TetraLuxBot) |

---

<a id="english"></a>

## 🇬🇧 PART I — SECURITY POLICY & VDP (ENGLISH)

### 1. Reporting a Vulnerability

TetraLux (`$TLX`) is an independent, non-commercial Web3 hobby project. We value the integrity of our smart contracts, Cloudflare edge verification, Telegram automation, and frontend interfaces. If you identify a potential security vulnerability, please report it privately before disclosing it publicly.

- **Official Security Contact:** `tetra.lux0@gmail.com`
- **Email Subject Line:** `[SECURITY] TetraLux Vulnerability Report — <Brief Description>`
- **Response Target:** Within `72 hours` of receipt (best-effort; critical reports are prioritized).
- **Recommended Report Contents:**
  - Clear description of the vulnerability and potential impact.
  - Affected component, repository, endpoint, or smart contract instruction.
  - Reproducible Proof of Concept (PoC) executed strictly on **Solana Devnet** or a local validator (`solana-test-validator`).
  - Optional: suggested remediation or patch notes.

Please do not publish exploit code, unpatched vulnerabilities, or sensitive user/session data publicly while a report is under review.

---

### 2. Program Scope

#### ✅ In-Scope Assets
- **Anchor Smart Contract (`tetradiamond_nft_vault`):** Program ID `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` (`anchor-lang 0.30.1` — `initialize_collection`, `set_collection_active`, `update_oracle_rates`, `mint_diamond_nft`, `claim_90d_tlx_reward`).
- **TetraLux Web3 Portal (`TetraLux-Portal`):** `https://veresbarnabas97-ui.github.io/TetraLux-Portal/` (frontend UI, wallet-connect flows, `ecosystem.json` sync, and calculator logic).
- **TetraComics Token-Gated Reader (`TetraComics`):** `https://tetracomics.veres-barnabas97.workers.dev/` (`worker.js` SPL verification, KV anti-replay logic, Ed25519 wallet authentication, `tc_session` HttpOnly cookie handling, and `TetraDiamond NFT` VIP gating across Chapters 1–10 / 109 pages).
- **Telegram Verification & Auto-Mint Worker (`TetraLux-Telegram`):** `@TetraLuxBot` (`bot.py` & `auto_mint.mjs` transaction verification and delivery workflows).

#### ❌ Out-of-Scope & Prohibited Actions
- **No Mainnet Exploitation:** Active attack testing against Solana Mainnet contracts, live liquidity pools, the Cold Treasury wallet, or real user wallets is strictly prohibited. Perform smart-contract testing only on **Solana Devnet** or a local fork (`solana-test-validator`).
- **Third-Party Infrastructure:** Solana core protocol, Metaplex Core (`mpl-core`), Jupiter Swap / Terminal v3, Raydium Pools, StakePoint (`stakepoint.app`), GitHub Pages, Cloudflare Workers / KV, and Railway hosting infrastructure. *(Report third-party issues directly to the respective vendor.)*
- **Disruptive or Malicious Testing:** DDoS / DoS attacks, automated spam flooding of `@TetraLuxBot`, brute-forcing live endpoints, accessing other users' data, social engineering, or phishing.

---

### 3. Compensation & Bounty Policy (Non-Monetary VDP)

- **No Cash / USDC / SOL Bug Bounties:** As an independent, self-funded hobby project, TetraLux does **not** offer monetary, fiat, `USDC`, or `SOL` bug bounty payouts.
- **Recognition & Discretionary `$TLX` Grants:** Valid, previously unknown vulnerabilities reported responsibly may receive public recognition (with the reporter's permission) and a discretionary `$TLX` token grant from the earmarked **`50,000 TLX` Community & Bounty Pool** (`0.05\%` of max supply, allocated within existing operational/developer reserves—not additive to `100,000,000 TLX`), subject to availability and severity assessment. - **No Extortion / Ransom:** Demanding payment to withhold vulnerability details or threatening public disclosure/exploitation violates this policy and may be reported to relevant platform authorities.  ---  ### 4. Operational Security Architecture  - **Fixed-Supply SPL Configuration:** `$TLX` (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`) has its `Mint Authority` permanently revoked (`null`), disabling arbitrary new token minting at the SPL Token program level.
- **Cold-Treasury & Hot-Wallet Separation:** Incoming `$10.00 USD` (`SOL`) `TetraDiamond NFT` payments and `$TLX` `TetraComics` unlocks settle directly to the published **Cold Treasury** (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`). Automated NFT minting executes from an isolated **Minter Hot-Wallet** funded solely with minimal gas (`~0.15–0.20 SOL`).
- **Long-Term Reserve Locks (`2,000,000 TLX nominal / 1,960,000 TLX net locked`):** Active `365-day` irrevocable Standard Lock PDA vaults on StakePoint (`#1002`: `1,500,000 TLX nominal / 1,470,000 TLX net` + `#1004`: `500,000 TLX nominal / 490,000 TLX net`; locked `2026-12-20`, unlocking **`2027-12-20`**).
- **Edge Verification Controls (`TetraComics`):** Server-side Solana SPL transfer verification, Cloudflare KV anti-replay tracking, Ed25519 signature authentication, and `HttpOnly` session cookies (`tc_session`).

---

### 5. User Safety & Anti-Phishing Checklist

Before swapping, minting, or connecting a Solana wallet:

1. **Verify the exact Contract Address:** Confirm `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` (start & end: **`5vxfq...EqA3`**) on [Solscan](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) and [RugCheck](https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3).
2. **Use official URLs only:** Access the project strictly through [`TetraLux-Portal`](https://veresbarnabas97-ui.github.io/TetraLux-Portal/), [`TetraComics`](https://tetracomics.veres-barnabas97.workers.dev/), [`@TetraLuxBot`](https://t.me/TetraLuxBot), [`@TetraLuxGroup`](https://t.me/TetraLuxGroup), [`@TetraLux00`](https://t.me/TetraLux00), and [`@TetraL4212`](https://x.com/TetraL4212).
3. **Protect wallet secrets:** TetraLux admins and `@TetraLuxBot` will **not** DM you first asking for seed phrases, recovery words, private keys, or wallet approvals for "airdrop claims" or "wallet verification".
4. **Confirm on-chain locks directly:** Check active `365-day` locks on StakePoint ([`#1002`](https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9) & [`#1004`](https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq))—the active total locked is **`2,000,000 TLX nominal / 1,960,000 TLX net locked`** (earlier Genesis reserve locks are expired/superseded).
5. **Check swap impact:** `$TLX` is an early-stage, low-liquidity token; review slippage and price impact (e.g., via Jupiter Ultra Mode) and start with modest test amounts.  ---  ### 6. Related Documentation & Disclaimer  [Whitepaper.md](./Whitepaper.md) • [Readme.md](./Readme.md) • [TOKENOMICS.md](./TOKENOMICS.md) • [Roadmap.md](./Roadmap.md) • [BRAND_KIT.md](./BRAND_KIT.md) • [TERMS_AND_PRIVACY.md](./TERMS_AND_PRIVACY.md)  *Smart contracts and Web3 applications carry inherent technical and market risks; no third-party formal audit is represented unless explicitly published. This policy is provided for security coordination and informational purposes only. (NFA / DYOR)*  --- ---  <a id="magyar"></a>  ## 🇭🇺 II. RÉSZ — BIZTONSÁGI IRÁNYELVEK ÉS VDP (MAGYAR)  ### 1. Sérülékenység Bejelentése  A **TetraLux (`$TLX`)** egy független, nem kereskedelmi célú Web3 hobbi projekt. Kiemelten fontos számunkra az okosszerződéseink, a Cloudflare edge-ellenőrzés, a Telegram automatizáció és a webes felületeink integritása. Ha biztonsági rést észlelsz, kérjük, privát módon jelentsd, mielőtt nyilvánosságra hoznád.

- **Hivatalos Biztonsági Kapcsolat:** `tetra.lux0@gmail.com`
- **E-mail Tárgy:** `[SECURITY] TetraLux Hibabejelentés — <Rövid leírás>`
- **Válaszidő-cél:** A beérkezéstől számított `72 órán` belül (a kritikus bejelentések elsőbbséget élveznek).
- **Javasolt tartalmi elemek:**
  - A hiba világos leírása és lehetséges hatása.
  - Az érintett komponens, repository, végpont vagy okosszerződés-utasítás.
  - Reprodukálási lépések (Proof of Concept kizárólag **Solana Devneten** vagy lokális validátoron: `solana-test-validator`).
  - Opcionális: javított kód vagy javasolt elhárítási irány.

Kérjük, hogy a kivizsgálás ideje alatt ne tegyél közzé nyilvánosan exploit-kódot, javítatlan hibákat vagy érzékeny felhasználói/munkamenet-adatokat.

---

### 2. A Program Hatálya (Scope)

#### ✅ Vizsgálható Komponensek (In-Scope)
- **Anchor Okosszerződés (`tetradiamond_nft_vault`):** Program ID `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB` (`anchor-lang 0.30.1` — `initialize_collection`, `set_collection_active`, `update_oracle_rates`, `mint_diamond_nft`, `claim_90d_tlx_reward`).
- **TetraLux Web3 Portál (`TetraLux-Portal`):** `https://veresbarnabas97-ui.github.io/TetraLux-Portal/` (frontend felület, tárcacsatlakozási folyamatok, `ecosystem.json` szinkron és kalkulátorok).
- **TetraComics Token-Gated Olvasó (`TetraComics`):** `https://tetracomics.veres-barnabas97.workers.dev/` (`worker.js` SPL ellenőrzés, KV anti-replay védelem, Ed25519 tárca-hitelesítés, `tc_session` HttpOnly munkamenet-süti és `TetraDiamond NFT` VIP kapu az 1–10. fejezeteknél / 109 oldal).
- **Telegram Ellenőrző és Auto-Mint Worker (`TetraLux-Telegram`):** `@TetraLuxBot` (`bot.py` és `auto_mint.mjs` tranzakció-ellenőrzési és kézbesítési folyamatok).

#### ❌ Tiltott Tevékenységek és Kizárt Rendszerek (Out-of-Scope)
- **Mainnet Tesztelés Tilalma:** Szigorúan tilos támadó teszteket végezni éles (Mainnet) szerződéseken, aktív likviditási poolokon, a Cold Treasury tárcán vagy valódi felhasználói tárcákon. Okosszerződés-tesztelés kizárólag **Solana Devneten** vagy lokális forkban (`solana-test-validator`) végezhető.
- **Harmadik Fél Infrastruktúrája:** Maga a Solana hálózat, Metaplex Core (`mpl-core`), Jupiter Swap / Terminal v3, Raydium Poolok, StakePoint (`stakepoint.app`), GitHub Pages, Cloudflare Workers / KV és Railway infrastruktúra. *(Az ezeket érintő hibákat közvetlenül az adott szolgáltatónál érdemes jelenteni.)*
- **Romboló vagy Rosszindulatú Tevékenységek:** DDoS / DoS terheléses támadások, a `@TetraLuxBot` spammelése, élő végpontok brute-force tesztelése, más felhasználók adatainak elérése, social engineering és adathalászat (phishing).

---

### 3. Jutalmazási Irányelvek (Nem Pénzbeli VDP)

- **Nincs Pénzbeli / `USDC` / `SOL` Kifizetés:** Mivel a TetraLux egy független, önerős hobbi projekt, **nem** fizet pénzbeli, fiat, `USDC` vagy `SOL` bug bounty jutalmakat.
- **Elismerés és Önkéntes `$TLX` Jutalom:** A valós, korábban ismeretlen, felelősségteljesen bejelentett hibákat nyilvános elismeréssel (a bejelentő hozzájárulásával) és a meglévő operatív/fejlesztői kereteken belül elkülönített **`50 000 TLX` Közösségi és Bounty Alapból** (`0,05%` a max. kínálatból — nem adódik hozzá a `100 000 000 TLX` kínálathoz) önkéntes `$TLX` tokenjutalommal honorálhatjuk, a rendelkezésre állás és a súlyosság függvényében. - **Zsarolás Tilalma:** A hibák visszatartásáért vagy nyilvánosságra hozatalának fenyegetésével történő pénzkövetelés sérti ezen irányelveket, és az illetékes platformok felé jelentésre kerülhet.  ---  ### 4. Üzemeltetési Biztonsági Architektúra  - **Fix Kínálatú SPL Konfiguráció:** A `$TLX` (`5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`) `Mint Authority` jogosultsága véglegesen vissza lett vonva (`null`), így az SPL Token program szintjén új token verése tiltott.
- **Cold-Treasury és Hot-Wallet Szétválasztás:** A `$10.00 USD` (`SOL`) `TetraDiamond NFT` befizetések és a `$TLX` `TetraComics` feloldási díjak közvetlenül a publikált **Cold Treasury** tárcára (`4iubzdpP14Mo32iRseD7nZEhP1RVLWjjwbsh228uBk3z`) érkeznek. Az automatikus NFT mintelést egy elkülönített, csak minimális gas díjjal (`~0.15–0.20 SOL`) töltött **Minter Hot-Wallet** végzi. - **Hosszú Távú Tartalék Zárolások (`2 000 000 TLX nominális / 1 960 000 TLX nettó zárolva`):** Aktív `365 napos`, visszavonhatatlan Standard Lock PDA vaultok a StakePointon (`#1002`: `1 500 000 TLX nominális / 1 470 000 TLX nettó` + `#1004`: `500 000 TLX nominális / 490 000 TLX nettó`; zárolva: `2026.12.20.`, feloldás: **`2027.12.20.`**). - **Edge Ellenőrzés (`TetraComics`):** Szerveroldali Solana SPL utalás-ellenőrzés, Cloudflare KV anti-replay védelem, Ed25519 aláírás-hitelesítés és `HttpOnly` munkamenet-sütik (`tc_session`).  ---  ### 5. Felhasználói Biztonsági és Adathalászat-Ellenes Ellenőrzőlista  Swap, mintelés vagy Solana tárcacsatlakozás előtt:  1. **Ellenőrizd a pontos szerződéscímet:** Vesd össze a `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3` címet (eleje és vége: **`5vxfq...EqA3`**) a [Solscan](https://solscan.io/token/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) és a [RugCheck](https://rugcheck.xyz/tokens/5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3) oldalán. 2. **Csak hivatalos linkeket használj:** [`TetraLux-Portal`](https://veresbarnabas97-ui.github.io/TetraLux-Portal/), [`TetraComics`](https://tetracomics.veres-barnabas97.workers.dev/), [`@TetraLuxBot`](https://t.me/TetraLuxBot), [`@TetraLuxGroup`](https://t.me/TetraLuxGroup), [`@TetraLux00`](https://t.me/TetraLux00) és [`@TetraL4212`](https://x.com/TetraL4212). 3. **Védd a tárcaadataidat:** A TetraLux adminjai és a `@TetraLuxBot` **nem** írnak rád elsőként privátban seed phrase-t, helyreállító szavakat, privát kulcsot vagy tárcajóváhagyást kérve „airdrop claim” vagy „hitelesítés” ürügyén. 4. **Ellenőrizd a zárolásokat közvetlenül on-chain:** Aktív `365 napos` StakePoint zárolások: [`#1002`](https://stakepoint.app/locks/cmxw5m7930003jy08e9q058m9) és [`#1004`](https://stakepoint.app/locks/cmxw66v8s0004ii086kotbukq) — az aktív zárolt összeg **`2 000 000 TLX nominális / 1 960 000 TLX nettó zárolva`** (a korábbi Genesis tartalék-lock lejárt/kiváltva). 5. **Nézd meg az árhatást swap előtt:** A `$TLX` korai fázisú, alacsony likviditású token; érdemes ellenőrizni a slippage-et és a price impactot (pl. Jupiter Ultra Mode használatával), és kis tesztösszeggel indulni.

---

### 6. Kapcsolódó Dokumentáció és Jogi Nyilatkozat

[Whitepaper.md](./Whitepaper.md) • [Readme.md](./Readme.md) • [TOKENOMICS.md](./TOKENOMICS.md) • [Roadmap.md](./Roadmap.md) • [BRAND_KIT.md](./BRAND_KIT.md) • [TERMS_AND_PRIVACY.md](./TERMS_AND_PRIVACY.md)

*Az okosszerződések és Web3 alkalmazások technikai és piaci kockázatokkal járnak; külön közzétett jelentés hiányában külső, formális biztonsági audit nem áll rendelkezésre. Jelen szabályzat biztonsági együttműködési és tájékoztatási célt szolgál. (NFA / DYOR)*

# 🛡️ Security Policy & Vulnerability Disclosure (VDP)
### Responsible Disclosure Guidelines & Scope for the TetraLux Ecosystem
### Felelősségteljes Hibabejelentési Irányelvek és Hatály a TetraLux Ökoszisztémához

> **🌐 Language / Nyelv:** [🇬🇧 English Version](#-part-i--security-policy-english) • [🇭🇺 Magyar Verzió](#-ii-rész--biztonsági-irányelvek-magyar)

---

## 🇬🇧 PART I — SECURITY POLICY (ENGLISH)

### 1. Reporting a Vulnerability
TetraLux (`$TLX`) is an independent, non-commercial Web3 hobby project. We value the security of our smart contracts, Telegram automation, and web interfaces. If you discover a security vulnerability, please report it privately before disclosing it publicly.

- **Official Security Contact:** `tetra.lux0@gmail.com`
- **Subject Line:** `[SECURITY] TetraLux Vulnerability Report — <Brief Description>`
- **Response Target:** Within `72 hours` of receipt.

Please include a clear description of the vulnerability, affected component/contract, and reproducible steps (Proof of Concept on Solana Devnet or local validator).

### 2. Program Scope

#### ✅ In-Scope Assets
- **Anchor Smart Contract (`tetradiamond_nft_vault`):** Program ID `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB`
- **TetraLux Web3 Portal:** `https://veresbarnabas97-ui.github.io/TetraLux-Portal/`
- **TetraComics Token-Gated Reader:** `https://tetracomics.veres-barnabas97.workers.dev/`
- **Telegram Verification & Auto-Mint Worker:** `@TetraLuxBot` (`bot.py`)

#### ❌ Out-of-Scope & Prohibited Actions
- **No Mainnet Exploitation:** Testing must **never** be performed against Solana Mainnet contracts or live user wallets. Use Solana Devnet or a local fork (`solana-test-validator`).
- **Third-Party Infrastructure:** Solana core protocol, Metaplex Core (`mpl-core`), Jupiter v3 Aggregator, Raydium AMM, GitHub Pages, Cloudflare Workers, and Railway infrastructure.
- **Disruptive Testing:** DDoS/DoS attacks, spam flooding `@TetraLuxBot`, social engineering, or phishing.

### 3. Compensation & Bounty Policy (Non-Monetary VDP)
- **No Financial / Cash Bug Bounties:** As an independent hobby project, TetraLux does **not** offer monetary, USDC, or SOL bug bounty payouts.
- **Community Recognition & `$TLX` Rewards:** Valid, previously unknown vulnerabilities reported responsibly may be recognized in our Hall of Fame and rewarded with a discretionary token grant from the `50,000 TLX` Community & Bounty Pool, subject to availability.
- **No Extortion / Ransom:** Demanding payment in exchange for withholding vulnerability details or threatening public disclosure/exploitation violates this policy and will be reported to relevant platform authorities.

---

## 🇭🇺 II. RÉSZ — BIZTONSÁGI IRÁNYELVEK (MAGYAR)

### 1. Sérülékenység Bejelentése
A TetraLux (`$TLX`) egy független, nem kereskedelmi célú Web3 hobbi projekt. Kiemelten fontos számunkra az okosszerződéseink, a Telegram automatizáció és a webes felületeink biztonsága. Ha biztonsági rést találsz, kérjük, privát módon jelentsd, mielőtt nyilvánosságra hoznád.

- **Hivatalos Biztonsági Kapcsolat:** `tetra.lux0@gmail.com`
- **E-mail Tárgy:** `[SECURITY] TetraLux Hibabejelentés — <Rövid leírás>`
- **Válaszidő:** A beérkezéstől számított `72 órán` belül.

Kérjük, mellékeld a hiba részletes leírását, az érintett komponenst, valamint a reprodukálási lépéseket (Proof of Concept kizárólag Solana Devneten vagy lokális tesztkörnyezetben).

### 2. A Program Hatálya (Scope)

#### ✅ Vizsgálható Komponensek (In-Scope)
- **Anchor Okosszerződés (`tetradiamond_nft_vault`):** Program ID `8t4FXwfejW9wypeyUEtTYwq6dqCnk5oEVNcss9cWrtAB`
- **TetraLux Web3 Portál:** `https://veresbarnabas97-ui.github.io/TetraLux-Portal/`
- **TetraComics Token-Gated Olvasó:** `https://tetracomics.veres-barnabas97.workers.dev/`
- **Telegram Ellenőrző és Auto-Mint Worker:** `@TetraLuxBot` (`bot.py`)

#### ❌ Tiltott Tevékenységek (Out-of-Scope)
- **Mainnet Tesztelés Tilalma:** Soha ne végezz támadó teszteket éles (Mainnet) szerződéseken vagy valódi felhasználói tárcákon! Kizárólag Solana Devnetet vagy lokális forkot használj.
- **Harmadik Fél Infrastruktúrája:** Maga a Solana hálózat, Metaplex Core, Jupiter v3, Raydium, GitHub Pages, Cloudflare és Railway rendszerek.
- **Romboló Támadások:** DDoS/DoS terheléses támadások, a `@TetraLuxBot` spammelése, adathalászat (phishing).

### 3. Jutalmazási Irányelvek (Nem Pénzbeli VDP)
- **Nincs Pénzbeli / Kriptovaluta Kifizetés:** Mivel a TetraLux egy független hobbi projekt, **nem** fizetünk USDC, SOL vagy pénzbeli bug bounty jutalmakat.
- **Elismerés és `$TLX` Jutalom:** A valós, felelősségteljesen bejelentett hibákat nyilvános elismeréssel és a `50 000 TLX` keret erejéig önkéntes `$TLX` tokenjutalommal honorálhatjuk.
- **Zsarolás Tilalma:** A hibák visszatartásáért vagy nyilvánosságra hozatalának fenyegetésével történő pénzkövetelés szigorúan tilos.

# TetraLux — Üzemeltetési runbook / Operations runbook

Érvényes: 2026-12-31 · Portal v2027.2 · Secret érték ebben a fájlban soha nem szerepelhet.

## Rendszerek

| Rendszer | Hol fut | Ellenőrzés |
|---|---|---|
| TetraLux Portal | GitHub Pages | https://veresbarnabas97-ui.github.io/TetraLux-Portal/ |
| TetraComics reader + worker | Cloudflare Workers | https://tetracomics.veres-barnabas97.workers.dev/api/health → `{"ok":true}` |
| TetraLuxBot | Railway | Telegram válasz, Railway deploy státusz és log |
| Solana RPC | PublicNode / mainnet-beta | wallet balance, tx lekérdezés |
| DexScreener | külső API | TLX pár ár/TVL |

Automatikus uptime ellenőrzés 5 percenként GitHub Actionsben (`.github/workflows/uptime.yml`): portál, reader, health, DexScreener. Hibánál a workflow fail állapotba kerül; riasztás a GitHub értesítési beállításoktól függ. Privát Telegram admin riasztás külön bot-oldali funkció, itt nincs bekötve.

## Deploy ellenőrzőlista (Portal)

1. CI zöld (`.github/workflows/ci.yml`): HTML, inline JS, JSON, konzisztencia, secret scan.
2. Lokálisan: `node scripts/check-consistency.mjs`.
3. Commit `main` ágra, GitHub Pages deploy kész.
4. Kézi ellenőrzés: főoldal, `ecosystem.json`, swap tab, wallet connect, TetraComics és Telegram linkek.
5. Árjelölés: friss adat `LIVE · idő`, 2 percnél régebbi `STALE`, induláskor `SNAPSHOT 2026-12-25`.
6. Rögzítsd a deploy commit SHA-t és időt (release tag vagy changelog).
7. Kritikus hiba esetén visszaállítás előző jó commitra (revert commit, nem force push).

## Env és secret leltár (értékek nélkül)

| Változó | Hol | Kötelező | Rotáció hatása |
|---|---|---|---|
| `SESSION_SECRET` | Cloudflare Worker | igen | minden session/magic/claim token érvénytelen |
| `BOT_API_SECRET` | Cloudflare Worker + Railway bot | igen | együtt kell rotálni, különben claim 401 |
| `BOT_TOKEN` | Railway | igen | bot újraindítás |
| `MINTER_PRIVATE_KEY` | Railway | NFT minthez | minter tárca cseréje, collection authority ellenőrzés |
| `SOLANA_RPC_URL` | Worker + bot | opcionális | szolgáltatói limit, fallback RPC |
| `STATE_FILE` | Railway | igen | botállapot helye, backup útvonal egyeztetése |
| Backup kulcs | bot host | külső backup esetén | régi backup olvashatósága |

A Portal statikus oldal: **nincs build-time secret és nincs `.env` igény**. Secret kiszivárgás gyanújakor rotálni kell, nem elég a fájlt törölni.

## Incidensek

### 1. Reader nem elérhető
- Ellenőrzés: `/api/health`, Cloudflare deployment státusz, legutóbbi build log.
- Gyakori ok: `_headers` szabálylimit (max 100), Durable Object migráció, secret hiány.
- Javítás: hiba javítása commitban, új deploy, health újraellenőrzése.

### 2. Fizetés nem old fel
- Ellenőrzés: payer wallet signer-e, tx 24 órán belül van-e, ár friss-e, claim link nem járt-e le (15 perc).
- Worker logban hibakód keresése; secret és teljes token nem logolható.
- Dupla beváltás gyanújakor fizetési végpont ideiglenes leállítása és tx rekordok egyeztetése.

### 3. Bot nem válaszol
- Ellenőrzés: Railway deploy/log, `BOT_TOKEN`, állapotfájl épsége.
- Sérült állapotnál backupból visszaállítás; alapállapotra csendes visszaállás tilos.

### 4. RPC / DexScreener hiba
- Portal `STALE` jelölést mutat, utolsó jó adat marad, nem nullázódik.
- Fizetési döntés stale árral nem történhet (worker/bot 60 mp szabály).
- Tartós hiba esetén fallback RPC ellenőrzése.

### 5. Sérült botállapot
- Bot korlátozott mód, admin riasztás, legutóbbi jó backup betöltése.
- Visszaállítás után used tx és NFT nyilvántartás on-chain egyeztetése.

### 6. Secret kiszivárgás gyanúja
- Érintett secret azonnali rotációja mindenhol, ahol használják.
- `BOT_API_SECRET`: Worker + Railway együtt. `SESSION_SECRET`: sessionök érvénytelenek lesznek.
- Git historyból törlés önmagában nem elég.

### 7. Rossz deploy
- Revert commit az előző jó állapotra, CI zöld, deploy, health + főoldal ellenőrzés.
- Force push `main` ágra tilos.

## Branch védelem és release rend (manuális GitHub beállítás)

Repository Settings → Branches → `main`:
- Require status checks to pass (CI workflow).
- Block force pushes.
- Nagyobb változtatás PR-ben, ha a workflow engedi.

Release: nagyobb csomag után tag, például `v2027.2.1`, rövid changeloggal.
Commit üzenet rend: `security:`, `fix:`, `docs:`, `test:`, `ops:`.

Dependabot heti GitHub Actions frissítés beállítva (`.github/dependabot.yml`).
GitHub secret scanning: Settings → Code security alatt kapcsolható be, ahol elérhető.

## Adatmegőrzés (bot)

Javasolt alapok a 3. csomag listája szerint: claim rekord 90 nap, buy alert 90 nap/1000 elem,
felhasználói rekord törlési kérésre eltávolítható. A megvalósítás a Telegram repository feladata.

# TetraLux ($TLX) — Portal

Official Solana Web3 portal for TetraLux, built and maintained by Barnabás.
Statikus oldal GitHub Pagesen: https://veresbarnabas97-ui.github.io/TetraLux-Portal/

- Token (TLX mint): `5vxfqnLVETP6xqZAjebckEbRCkwyzHFoDUoBjXhxEqA3`
- TetraComics: 10 fejezet / 109 oldal, 1–4 ingyenes, 5–10 egyenként $1 TLX-ben
- Reader: https://tetracomics.veres-barnabas97.workers.dev/
- Instagram: https://www.instagram.com/tetralux1 · X: https://x.com/TetraL4212
- Telegram: https://t.me/TetraLuxGroup · https://t.me/TetraLux00 · https://t.me/TetraLuxBot

## Fejlesztés és ellenőrzés

Nincs build lépés és **nincs build-time secret**; `.env` fájl nem szükséges.

```bash
node scripts/check-consistency.mjs
```

CI minden push/PR esetén fut: HTML, inline JS szintaxis, JSON validálás,
konzisztencia-ellenőrzés és secret scan. Uptime ellenőrzés 5 percenként,
külső linkellenőrzés hetente ütemezve fut.

Üzemeltetés, deploy és incidens lépések: [RUNBOOK.md](./RUNBOOK.md) ·
Biztonsági bejelentés: [SECURITY.md](./SECURITY.md) ·
Címregiszter: [ADDRESS-REGISTRY.md](./ADDRESS-REGISTRY.md)

Licenc: döntés függőben, külön fájlban kerül rögzítésre.

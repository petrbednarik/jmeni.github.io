# Jmění — přehled investic (PWA)

Soukromá mobilní aplikace pro sledování investic napříč platformami: ETF, akcie, spořicí účty, dluhopisy, DIP, termínované vklady i hotovost. Všechno v Kč, s automatickým stahováním cen a kurzů.

**Data neopouští tvoje zařízení** — ukládají se do localStorage prohlížeče. Jediné síťové dotazy jsou stahování cen (Yahoo Finance) a kurzů (api.frankfurter.dev, data ECB).

## Co appka umí

- **Přehled** — celková hodnota, zisk/ztráta vůči vloženému, sparkline vývoje, rozložení podle typu aktiva a podle platformy; přepínač základní měny **Kč / € / $** (přepočet kurzem ECB — jen zobrazovací, snímky historie se ukládají vždy v Kč)
- **Pozice** — dva druhy záznamů:
  - *kusové* (ETF, akcie, krypto): počet kusů × cena; s vyplněným Yahoo tickerem (např. `IWDA.AS`, `CEZ.PR`, `BTC-USD`) se cena i měna aktualizují samy
  - *hodnotové* (spořicí účet, dluhopis, DIP, termíňák, hotovost): aktuální zůstatek, volitelně úrok a splatnost
- **Historie** — denní snímky celkové hodnoty s grafem; ukládají se tlačítkem nebo automaticky po aktualizaci cen
- **Záloha** — export/import JSON (důležité, localStorage může prohlížeč smazat)
- **Offline** — po instalaci funguje bez připojení (kromě aktualizace cen)

## Nasazení (GitHub Pages, ~5 minut)

1. Vytvoř nový **veřejný** repozitář, např. `jmeni`. (GitHub Pages u free účtu funguje jen u veřejných repozitářů — nevadí to, appka neobsahuje žádná tvoje data, ta žijí jen v prohlížeči.)
2. Nahraj do něj celý obsah této složky (`index.html`, `manifest.json`, `sw.js`, `icons/`).
3. V repozitáři: **Settings → Pages → Source: Deploy from a branch → main → / (root) → Save**.
4. Za ~1 minutu poběží na `https://<tvuj-ucet>.github.io/jmeni/`.
5. Otevři URL v Chromu na Androidu → menu ⋮ → **Přidat na plochu / Nainstalovat aplikaci**. Od té chvíle se chová jako nativní appka (vlastní ikona, celoobrazovkový režim, offline).

Alternativy: Netlify Drop (přetáhneš složku do prohlížeče), Cloudflare Pages, nebo vlastní VPS (Hetzner + libovolný statický server).

### Lokální test na PC

```powershell
cd jmeni
python -m http.server 8080
# http://localhost:8080
```

Service worker a instalace vyžadují HTTPS nebo localhost — otevření přes `file://` funguje jen jako obyčejná stránka bez offline režimu.

## Poznámky k datům

- **Kurzy měn**: `api.frankfurter.dev` (ECB, bez klíče, podporuje CORS). Pozice v cizí měně bez staženého kurzu se do součtu nepočítají a jsou označené — stačí jednou klepnout na „Aktualizovat ceny“.
- **Ceny tickerů**: Yahoo Finance nemá CORS, proto jdou dotazy přes veřejnou proxy (výchozí `corsproxy.io`, změnitelná v Nastavení; alternativa `https://api.allorigins.win/raw?url=`). Veřejné proxy občas vypadávají — cena jde vždy zadat i ručně.
- **Pražská burza**: Yahoo tickery s příponou `.PR` (`CEZ.PR`, `KOMB.PR`, `MONET.PR`).
- **LSE v pencích (GBp)**: appka automaticky převádí na GBP.

## Struktura

```
jmeni/
├── index.html   # celá aplikace (HTML + CSS + JS, bez závislostí)
├── manifest.json
├── sw.js        # service worker (offline app shell)
└── icons/
```

Kód je vanilla JS bez frameworku a bez build kroku — úpravy stačí uložit a nahrát znovu.

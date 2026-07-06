# Jmění — přehled investic (PWA)

Soukromá mobilní aplikace pro sledování investic napříč platformami: ETF, akcie, spořicí účty, dluhopisy, DIP, termínované vklady i hotovost. Všechno v Kč, s automatickým stahováním cen a kurzů.

**Data neopouští tvoje zařízení** — ukládají se do localStorage prohlížeče. Jediné síťové dotazy jsou stahování cen (Yahoo Finance) a kurzů (api.frankfurter.dev, data ECB).

## Co appka umí

- **Přehled** — celková hodnota, zisk/ztráta vůči vloženému, **výnos p.a. (XIRR)**, sparkline vývoje, rozložení podle typu aktiva a podle platformy; přepínač základní měny **Kč / € / $** (přepočet kurzem ECB — jen zobrazovací, interně vše v Kč)
- **Pozice** — dva druhy záznamů:
  - *kusové* (ETF, akcie, krypto): počet kusů × cena; s vyplněným Yahoo tickerem (např. `IWDA.AS`, `CEZ.PR`, `BTC-USD`) se cena i měna aktualizují samy
  - *hodnotové* (spořicí účet, dluhopis, DIP, termíňák, hotovost): aktuální zůstatek, volitelně úrok a splatnost
- **Transakce** — každá pozice má vlastní ledger vkladů/výběrů (částka v Kč, datum, volitelně kusy). Z transakcí se počítá „vloženo“, zisk i XIRR. Rychlý zápis přes „Zapsat transakci“ (3 klepnutí). Nová transakce upraví zůstatek/kusy pozice; úprava historie už ne.
- **Pravidelné vklady** — u pozice nastavíš měsíční pravidlo (částka, den, „platí od“). Vklady se dopisují při každém otevření appky i zpětně (catch-up); „platí od“ v minulosti doplní rovnou i historii. Smazaný vygenerovaný vklad se nevrací.
- **Výnos p.a. (XIRR)** — pro portfolio i jednotlivé pozice, srovnatelný mezi spořákem a ETF. Počítá se z datovaných peněžních toků + aktuální hodnoty (bisekce, báze 365,25 dne); zobrazuje se až od 30 dnů historie.
- **Daňový časový test** — u kusových nákupů badge „po testu“ / „test do…“ (3 roky, od 2025 platí i pro krypto). Vidět v historii transakcí pozice.
- **Historie** — graf **hodnota vs. vloženo** (dvě čáry — zlatá hodnota, čárkovaná vklady) odděluje zhodnocení od nových vkladů; denní snímky se ukládají tlačítkem nebo automaticky po aktualizaci cen
- **Záloha** — export/import JSON včetně transakcí a pravidel (důležité, localStorage může prohlížeč smazat)
- **Offline** — po instalaci funguje bez připojení (kromě aktualizace cen)

## Migrace ze starší verze

Starší zálohy (bez transakcí) se převedou automaticky: pole „vloženo“ se změní na počáteční transakci s dnešním datem označenou *„uprav datum“*. XIRR se zapne, jakmile u těchto transakcí nastavíš skutečné datum vkladu (klepni na transakci → uprav datum).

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

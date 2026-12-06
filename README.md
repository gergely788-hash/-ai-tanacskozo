# AI Tanácskozó — API-s webapp kezdőcsomag

Ez a projekt egy kérdést párhuzamosan elküld a Gemini, Grok, Perplexity és OpenAI API-jának, majd külön panelen jeleníti meg a válaszokat.

## Fontos
- Ez nem egy hosztolt, interneten bárki által elérhető kész szolgáltatás: a saját gépeden vagy saját szerveren kell futtatni.
- Mind a négy szolgáltatónál külön API-hozzáférés és kulcs szükséges. A ChatGPT/Gemini/Grok/Perplexity fogyasztói előfizetése nem feltétlenül tartalmaz API-keretet; az API-k használata külön díjas lehet.
- API-kulcsot ne küldj el nekem és ne írj be a böngésző HTML fájljába. A kulcsokat a `.env` fájlban, a szerveren tartsd.
- A modellnevek és hozzáférések fiókonként változhatnak. Ha egy modell nincs engedélyezve, a `.env`-ben állítsd át a modell nevét az adott szolgáltató aktuálisan elérhető modelljére.

## Telepítés Windows 11-en
1. Telepítsd a Node.js LTS-t: https://nodejs.org/
2. Csomagold ki a ZIP-et egy mappába.
3. A mappában nyiss terminált / PowerShellt.
4. Futtasd: `npm install`
5. Másold az `.env.example` fájlt `.env` néven.
6. Szerezz API-kulcsot az alábbi szolgáltatók fejlesztői oldalán, és töltsd ki a `.env` fájl megfelelő sorait:
   - Gemini: https://ai.google.dev/
   - xAI / Grok: https://console.x.ai/
   - Perplexity: https://docs.perplexity.ai/
   - OpenAI: https://platform.openai.com/api-keys
7. Indítás: `npm start`
8. Böngészőben nyisd meg: http://localhost:3000

## Mit csinál?
- A kérdés a saját Node szerverre érkezik.
- A szerver egyszerre hívja a négy API-t.
- A válaszok külön kártyákon jelennek meg.
- Egyik szolgáltató hibája nem akadályozza a többi válasz megjelenését.

## Biztonság és későbbi publikálás
Ha nyilvános weboldalra teszed, előtte adj hozzá felhasználói belépést, kéréslimitet, költségkorlátot és HTTPS-t. Különben mások is használhatják a kulcsaidat és költséget generálhatnak.

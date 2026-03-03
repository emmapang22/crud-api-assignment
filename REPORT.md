# 📌 Rättningsrapport – fed25s-the-crud-api-emmapang22

## 🎯 Uppgiftens Krav:
# Inlämningsuppgift CRUD-api

I denna uppgift skall ni skapa ett api som tillhandahåller CRUD-operationer för en webshop.

## API:t

Api:t skall skapas med node.js och använda express. Routes och controllers skall finnas enligt god standard.
Varje route behöver returnera korrekt status och data.

## Client

För att kunna se någonting är det bra om ni skapar ett mycket enkelt frontend-projekt med syfte att kunna använda ert api. Ni får välja teknik helt själva här. Men en rekommendation är att använda vad ni har med för kunskaper och inte hoppa på någonting nytt. 

## Betyg G

- Ett api med node.js och express
- Routes och controllers är på plats
- Koppling med mongodb fungerar
- Endpoints för alla CRUD-operationer
- En modell för att hantera produkter. Som minst behöver en produkt ha egenskaperna:
  - Id
  - Namn
  - Pris

## Betyg VG

- Samtliga punkter för G
- Sortering på serversidan, både av produkter och ordrar
- Sökning på serversidan, både av produkter och ordrar
- En modell för ordrar:
  - En order innehåller information om en order (såsom kundinformation, datum, et.c.)
  - En order innehåller en lista med objekt. Dessa objekt beskriver vilken produkt som finns i varukorgen och hur många av den det finns
- Mycket liten frontend som gör anrop

## 🔍 ESLint-varningar:
- /app/repos/fed25s-the-crud-api-emmapang22/frontend/src/main.ts - no-console - Unexpected console statement.,no-console - Unexpected console statement.
- /app/repos/fed25s-the-crud-api-emmapang22/frontend/src/services/productService.ts - no-unused-vars - 'error' is defined but never used.,@typescript-eslint/no-unused-vars - 'error' is defined but never used.,no-console - Unexpected console statement.,no-console - Unexpected console statement.,no-console - Unexpected console statement.,no-unused-vars - 'error' is defined but never used.,@typescript-eslint/no-unused-vars - 'error' is defined but never used.
- /app/repos/fed25s-the-crud-api-emmapang22/frontend/src/utils/createProductHtml.ts - no-console - Unexpected console statement.

## 🏆 **Betyg: G**
📌 **Motivering:** Projektet uppfyller G-kraven: du har ett Node.js/Express-API med tydlig uppdelning i routes och controllers, en fungerande MongoDB-koppling via mongoose, samt CRUD-endpoints för produkter. Det finns också en produktmodell som minst hanterar id, namn och pris. För VG finns dessutom server-side sökning och sortering implementerat för både produkter och ordrar, en ordermodell med kundinfo/datum och en lista av orderrader, samt en mycket liten frontend som gör anrop. Däremot finns flera brister i API-beteende (framförallt felaktiga statuskoder/”not found”-hantering, svag validering och uppdateringsflöden som kan rapportera 200 trots att inget uppdaterats). Dessa kvalitetsproblem gör att helheten inte når VG-nivå som en robust och korrekt API-implementation, även om funktionerna formellt finns på plats.

💡 **Förbättringsförslag:**  
1) Korrigera statuskoder och kontrollflöden: returnera 404 när resurser saknas och se till att du alltid `return` efter att du skickat en felrespons (flera GET-by-id-flöden riskerar annars att fortsätta och svara 200).

2) Fixa logiska fel i controllers/routes: t.ex. kontrollera `foundCustomer` (inte bara att `customerId` finns) innan du svarar 200, annars kan du returnera null som “lyckat” resultat.

3) Inför riktig inputvalidering: kontrollera att obligatoriska fält finns och har rätt typ (t.ex. `name` som sträng, `price` som number). Just nu kontrolleras ofta bara att `req.body` finns, vilket inte stoppar `{}`. Lägg även parsing/validering i backend (frontend skickar t.ex. pris som sträng).

4) Förbättra update-endpoints: använd `findOneAndUpdate(..., { new: true })` och kontrollera om resultatet är `null` för att kunna svara 404 när inget hittas. Returnera inte bara input-objektet som “uppdaterat”.

5) Flytta sökning/sortering till databasen: istället för att hämta allt och filtrera/sortera i minnet, använd MongoDB-query med filter + `sort()` för bättre prestanda och skalbarhet.

6) Datamodellering av order/order items: att spara hela Customer/Product-dokument inbäddat (och som arrayer) ger duplicerad data och inkonsistensrisk. Överväg att lagra referenser (customerId/productId) och ett tydligare schema (t.ex. en kund per order som objekt, inte array).

7) Förbättra API-design för order items: undvik att lägga data i URL-parametrar för POST/PUT (t.ex. quantity/product). Lägg detta i request body för ett mer standardiserat och lättanvänt API.

8) Felhantering: skicka inte hela Error-objekt i JSON-svar. Svara med `error.message` och logga resten server-side.

9) Konsekvent responsformat: vissa endpoints mappar till DTO medan andra returnerar råa dokument. Välj en konsekvent strategi för ett stabilt API-kontrakt.

Du har en bra grund och en tydlig struktur i projektet—fortsätt så. Om du åtgärdar statuskoder/validering och gör uppdateringsflödena mer korrekta kommer din backend kännas betydligt mer "production-ready" och ligga väldigt nära VG-kvalitet.
# Slutreflektion - Grid-Bot Navigator

**Datum:** \***\*\_\_\_\*\***  
**Total tid:** \***\*\_\_\_\*\*** (ca 4-6 timmar)  
**Nivåer slutförda:** Nivå 1 ☐ | Nivå 2 ☐ | Nivå 3 ☐

---

## 🎯 Vad har du lärt dig?

### **Om state management:**
Jag har lärt mig att "state" beskriver tillståndet för roboten — var den befinner sig (x, y) och åt vilket håll den är vänd (direction). All logik utgår från detta state, och UI:t ska bara spegla det.

### **Om separation av logik och UI:**
Jag insåg hur mycket enklare koden blir när man håller logik (robotens rörelser) separat från UI. När något inte fungerade i gränssnittet var det nästan alltid för att logiken och presentationen låg för tätt ihop.

### **Om asynkron programmering:**
Jag lärde mig hur async/await används för att vänta mellan kommandon, och hur man kan avbryta en loop mitt i en körning med en flagga (isExecuting). Jag fick också förståelse för varför fetch() behöver en lokal server (annars blockeras JSON-filerna).

---

## 🧠 Hjärna vs. Kropp

### **Förklara konceptet "UI är en spegel av state" med egna ord:**
UI:t visar bara vad som redan finns i programmets state — det är inte UI:t som bestämmer vad som händer, utan det följer logiken. Om robotens x, y eller direction ändras, så ska UI:t uppdateras för att visa den nya positionen, inte tvärtom.

### **Konkret exempel:**
När jag fick felet “robot is not defined” insåg jag att UI:t försökte visa roboten innan den faktiskt fanns i state. Genom att se till att robot.js laddades korrekt och att updateUI() bara läste från robot-objektet, löste jag problemet. Det visade tydligt att UI:t bara ska spegla det aktuella tillståndet.

---

## ✅ Vad känner du dig trygg i nu?

Kryssa för vad du känner dig bekväm med:

**JavaScript/Logik:**

- [x] Skapa objekt med egenskaper (state)
- [ ] Skapa metoder i objekt (actions)
- [x] Använda `this` korrekt
- [x] If/else eller switch-satser för logik
- [ ] Manipulera objekts egenskaper

**DOM-manipulation:**

- [x] querySelector / getElementById
- [x] createElement och appendChild
- [x] Ändra CSS-klasser dynamiskt
- [x] CSS Grid för positionering
- [x] CSS transform (rotation)
- [x] Event listeners

**Async/Await (Nivå 3):**

- [x] Använda fetch för att hämta JSON
- [x] async/await syntax
- [hälften] Hantera errors med try/catch
- [ x] Arbeta med loopar och await

**Process:**

- [ häflten] Testa logik isolerat (utan UI först)
- [ häflten] Använda console.log för debugging
- [ hälften] Läsa och förstå felmeddelanden
- [x] Bryta ner problem i mindre steg
- [x] Strukturera kod i funktioner

**Beskriv det du känner dig MEST trygg i:**

---

## 📊 Nivå-för-nivå utvärdering

Rangordna nivåerna (1-3, där 1 = mest värdefull):

- [ 3] Nivå 1: Kärnlogiken (ren JavaScript) - **\_**
- [ 1] Nivå 2: Visualisering (koppla till UI) - **\_**
- [ 2] Nivå 3: API-fjärrstyrning (async/await) - **\_**

**Vilken nivå gav mest aha-upplevelse? Varför?**
Nivå 2 gav störst aha-upplevelse eftersom jag verkligen såg hur logiken och UI hängde ihop. När jag väl kopplade robotens state till grid-visualiseringen föll allt på plats.

**Vilken nivå var svårast? Varför?**
Nivå 3 var svårast, mest för att async/await och stop-logiken krävde att jag tänkte på flödet över tid. Att hantera stopp mitt i en asynkron loop var en utmaning.

---

## 🎯 Aha-moment

**De 3 viktigaste insikterna från övningen:**

### **1.** 

### **2.** 

### **3.**

---

## 📝 Från Robot till Riktiga Appar

**Roboten hade:**

- State: `x`, `y`, `direction`
- Actions: `moveForward()`, `turnRight()`, `turnLeft()`
- UI: Visuellt rutnät som speglar state

**En Todo-app har:**

- State: \***\*\_\_\_\*\***
- Actions: \***\*\_\_\_\*\***
- UI: \***\*\_\_\_\*\***

**Kan du se mönstret?**

---Ja jag kan se ett mönster

## 💪 Självkänsla-skala

**FÖRE övningen:**  
_"Jag förstår separation mellan logik och UI"_  
1 - 2 - 3 - 4 - (5) - 6 - 7 - 8 - 9 - 10

**EFTER övningen:**  
_"Jag förstår separation mellan logik och UI"_  
1 - 2 - 3 - 4 - 5 - 6 - 7 - (8) - 9 - 10

**FÖRE övningen:**  
_"Jag kan strukturera JavaScript-kod logiskt"_  
1 - 2 - 3 - 4 - (5) - 6 - 7 - 8 - 9 - 10

**EFTER övningen:**  
_"Jag kan strukturera JavaScript-kod logiskt"_  
1 - 2 - 3 - 4 - 5 - 6 - (7) - 8 - 9 - 10

**Vad förändrade din självkänsla mest?**
Att jag faktiskt kunde felsöka och fixa problemet med stopp-knappen själv när jag förstod hur flaggor, async och UI-uppdateringar hängde ihop.
---

## ✅ Slutsats

**I en mening - vad är den viktigaste lärdomen från Grid-Bot Navigator?**
Att tydlig separation mellan logik, state och UI gör koden både enklare att förstå, testa och bygga vidare på.
---

**Färdigställd:** \***\*\_\_\_\*\***

**Bra jobbat! Du behärskar nu grunderna i state management! 🎉**
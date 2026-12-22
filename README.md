# Examinerande projektarbete grupp-5

### En kort beskrivning av appen och vilket API ni använder

Vi har utvecklat en webbapp där användare kan utforska, söka efter och läsa information om TV-serier. Det går även att spara favoritserier i en egen samling och lägga till anteckningar. Appen sparar data som favoritserier och valt tema i localstorage.

Appen är byggd med React, Vite och React Router och hämtar serieinformation från TVMaze API, som är gratis och inte kräver någon API-nyckel.

## Hur man startar projektet lokalt
 
Du behöver Node.js installerat.
 
```bash
# 1. Klona repot
git clone <repo-url>
cd <projektmapp>
 
# 2. Installera beroenden
npm install
 
# 3. Starta utvecklingsservern
npm run dev
```
 
Öppna sedan adressen som visas i terminalen (oftast http://localhost:5173).

### Vem som har vilken roll

### Kontraktet för Card och favoriter
Card komponenten ska ta in följande props:
- Namm
- ID
- Bild-url
- Betyg
- Status(om den fortfarnade sänds)
- Genre

### Vilka krav (G och VG) varje person har uppfyllt.

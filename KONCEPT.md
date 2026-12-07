# Skissbordet — koncept

**Mål (en sak):** eleven ska kunna läsa en teknisk skiss: förstå vilka mått som syns i vilken vy, vad en streckad linje och en måttlinje betyder, och varför man dokumenterar en lösning med skiss, modell och ord.

**Målgrupp:** åk 4–6, teknik. 15 uppgifter i tre nivåer, ca 5 minuter.

**Kärnmekanik (touch först):** tre svarskort under en ritad skiss på rutat papper. Ett tryck = ett svar. Rätt svar → stjärna och en förklaring som skrivs och läses upp. Fel → ledtråd, ny chans, efter två fel lyser rätt kort.

**Nivåer**
1. *Vyerna* – framifrån, ovanifrån, från sidan; vilka två mått varje vy visar; dold kant som streckad linje; höjden måste stämma mellan två vyer.
2. *Måtten* – mm/cm/m, 1200 mm = 1,2 m, 60 cm = 600 mm, vilka tre mått som krävs för att kunna bygga, måttlinjens pilar, varför man läser måtten i stället för att mäta på en förminskad skiss.
3. *Modellerna* – skiss vs fysisk modell vs digital modell vs ord: visa en idé, testa hållfasthet, granska från alla håll, lämna över, och varför dokumentation behövs.

**Belöning barnet kan berätta om:** "Jag klarade Skissbordet – jag vet att ovanifrån ser man bredd och djup, och att streckade linjer är kanter man inte ser."

**Lgr22, teknik åk 4–6 (TK.4-6.3.4), ordagrant:** ”Dokumentation av tekniska lösningar: skisser med vyer och måttangivelser, ord samt fysiska och digitala modeller.”

**Varför iPad:** allt ritas i canvas, inga bildfiler, inga externa resurser utom kotten.js; tre stora svarskort, ingen scroll, förinspelad röst (omni) med synlig text så att appen fungerar med ljudet avstängt.

## Testplan (mätbara krav)
- Spelbar med bara fingrar: varje svarskort ≥ 44 px i båda riktningar vid 1024×768, 768×1024, 390×844.
- `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` i alla fyra viewports (1440×900).
- Svensk text i barnets nivå, "du" inte "ni", decimaler med komma (1,2 meter).
- Återkoppling på varje svar + nytt försök; ingen nivå kan förloras.
- Ingen inloggning, ingen reklam, inga länkar ut, ingen analytics utöver kodsnutten.
- Sakkorrekt: vyer och mått enligt teknisk ritningsstandard; enhetsomvandling kontrollerad i `verify.cjs`.
- Röst: mp3 för varje mening, `grep -c speechSynthesis` = 0.
- Kottens hörn (80×80 px) tomt på start-, spel- och klarskärm.

## Validering (annan agent)
Go: mekaniken är beprövad i Teknikvalet, kunskapskravet är verkligt och citerat ordagrant, och den enda tekniska risken (canvas-text vid 390×844) hanteras genom att all text också finns i DOM:en.

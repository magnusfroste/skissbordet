/* Skissbordet – data och ALL text appen säger, inklusive ihopsatta meningar.
   mp3.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 TK.4-6.3.4. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Vyerna',
      scen: 'vyer',
      intro: 'Nivå 1. Vyerna. En skiss kan visa samma sak framifrån, ovanifrån och från sidan. Varje vy visar två av måtten, och tillsammans visar de hela föremålet.',
      fel1: 'Inte riktigt. Tänk efter vilket håll du tittar från: framifrån ser du bredd och höjd, ovanifrån ser du bredd och djup, från sidan ser du djup och höjd.',
      uppgifter: [
        { q: 'Du tittar på en låda ovanifrån. Vilka mått kan du läsa av i den vyn?',
          svar: ['Bredd och djup', 'Bredd och höjd', 'Höjd och djup'],
          ratt: 0,
          bra: 'Rätt! Ovanifrån ser du hur bred och hur djup lådan är. Höjden syns inte alls uppifrån, för då tittar du rakt ner på locket.',
          fel2: 'Bredd och djup. Ovanifrån ser du lådans lock, och där syns bara bredden och djupet.' },
        { q: 'Du behöver veta hur hög en hylla är. Vilken vy visar höjden?',
          svar: ['Framifrån eller från sidan', 'Bara ovanifrån', 'Ingen av vyerna'],
          ratt: 0,
          bra: 'Rätt! Höjden är lodrät, och den syns i varje vy där du tittar rakt mot föremålet: framifrån och från sidan. Ovanifrån syns den inte.',
          fel2: 'Framifrån eller från sidan. Höjden är lodrät och syns i de vyer där du tittar rakt mot föremålet.' },
        { q: 'I skissen finns en streckad linje inne i föremålet. Vad betyder den?',
          svar: ['En kant som finns men är dold bakom materialet', 'En kant som ska sågas bort', 'Att föremålet är genomskinligt'],
          ratt: 0,
          bra: 'Rätt! Streckade linjer ritar man för kanter som finns inne i föremålet men inte syns utifrån, till exempel ett hål som går rakt igenom.',
          fel2: 'En kant som finns men är dold. Streckad linje betyder alltid dold kant.' },
        { q: 'Framifrån-vyn och sidovyn står bredvid varandra. Vad måste stämma mellan dem?',
          svar: ['Höjden, för båda visar samma föremål', 'Bredden, för vyerna är lika breda', 'Ingenting, vyerna är oberoende av varandra'],
          ratt: 0,
          bra: 'Rätt! Vyerna är samma föremål sett från olika håll. Höjden är därför lika hög i framifrån-vyn och sidovyn, och det är så man kontrollerar att skissen stämmer.',
          fel2: 'Höjden. Samma föremål kan inte vara olika högt i två vyer.' },
        { q: 'Du ska visa var ett hål sitter i en platta. Vilken vy visar det tydligast?',
          svar: ['Ovanifrån', 'Framifrån', 'Från sidan'],
          ratt: 0,
          bra: 'Rätt! Hålets placering på plattan syns bäst när du tittar rakt ner på den. Framifrån och från sidan ser du bara hålets höjd, inte var det sitter.',
          fel2: 'Ovanifrån. Då ser du hela plattan och var hålet sitter.' }
      ]
    },
    {
      namn: 'Måtten',
      scen: 'matt',
      intro: 'Nivå 2. Måtten. En skiss utan mått går inte att bygga efter. Måtten skrivs vid en linje med pilar, och på en teknisk skiss räknar man i millimeter.',
      fel1: 'Inte riktigt. Läs måtten som står vid linjerna i stället för att mäta på bilden, och kom ihåg att 1000 millimeter är en meter.',
      uppgifter: [
        { q: 'Skissen anger måttet 1200 mm. Hur många meter är det?',
          svar: ['1,2 meter', '12 meter', '0,12 meter'],
          ratt: 0,
          bra: 'Rätt! 1000 millimeter är en meter, så 1200 millimeter är 1,2 meter.',
          fel2: '1,2 meter. Tusen millimeter går på en meter, och de sista tvåhundra blir två decimeter.' },
        { q: 'En hylla har måtten bredd 80 och djup 30. Vad saknas för att den ska gå att bygga?',
          svar: ['Höjden', 'Bredden', 'Ingenting, det räcker'],
          ratt: 0,
          bra: 'Rätt! Bredd och djup räcker inte. Utan höjden vet man inte hur stor hyllan ska bli, och då kan den inte byggas.',
          fel2: 'Höjden. Alla tre måtten behövs: bredd, djup och höjd.' },
        { q: 'Du ska beställa en platta som är 60 cm bred. Hur skriver du det i millimeter?',
          svar: ['600 mm', '60 mm', '6000 mm'],
          ratt: 0,
          bra: 'Rätt! En centimeter är tio millimeter, så 60 centimeter är 600 millimeter.',
          fel2: '600 millimeter. Varje centimeter är tio millimeter, alltså sextio gånger tio.' },
        { q: 'Vad visar pilarna på en måttlinje?',
          svar: ['Från vilken kant till vilken kant måttet gäller', 'Åt vilket håll man ska såga', 'Hur tung delen är'],
          ratt: 0,
          bra: 'Rätt! Måttlinjen ligger mellan två kanter och pilarna pekar på dem. Siffran mitt på linjen säger hur långt det är mellan just de kanterna.',
          fel2: 'Från vilken kant till vilken kant måttet gäller. Pilarna pekar på de två kanterna.' },
        { q: 'Varför ska du läsa måtten i stället för att mäta på skissen med linjal?',
          svar: ['Skissen är ritad i förminskad skala', 'Linjalen passar inte på papper', 'Måtten är bara en gissning'],
          ratt: 0,
          bra: 'Rätt! En skiss är oftast förminskad, till exempel en tiondel av det verkliga föremålet. Bara siffrorna vid måttlinjerna säger den riktiga längden.',
          fel2: 'Skissen är förminskad. Bara måtten som står skrivna gäller.' }
      ]
    },
    {
      namn: 'Modellerna',
      scen: 'modell',
      intro: 'Nivå 3. Modellerna. En teknisk lösning kan dokumenteras på flera sätt: en skiss, en fysisk modell, en digital modell och ord. Vilket sätt passar bäst?',
      fel1: 'Inte riktigt. Fråga dig vad du ska göra med dokumentationen: visa en idé, testa något på riktigt, se den från alla håll, eller förklara för någon annan.',
      uppgifter: [
        { q: 'Du vill snabbt visa din idé för en kompis innan ni bygger. Vad räcker?',
          svar: ['En skiss på ett papper', 'En färdig fysisk modell i skala 1:10', 'En digital 3D-modell med alla mått'],
          ratt: 0,
          bra: 'Rätt! En skiss går snabbt och kostar ingenting. Den visar idén medan den fortfarande kan ändras, och det är därför man börjar med den.',
          fel2: 'En skiss. Den är snabbast och räcker för att visa idén.' },
        { q: 'Du ska testa om en bro håller för en leksaksbil. Vad bygger du?',
          svar: ['En fysisk modell som du kan belasta', 'En skiss med mått', 'En text som beskriver bron'],
          ratt: 0,
          bra: 'Rätt! Hållfasthet går inte att se på en skiss. Du måste bygga en fysisk modell och prova med en verklig vikt.',
          fel2: 'En fysisk modell. Bara en modell som finns på riktigt kan bära en vikt.' },
        { q: 'Du vill se hur en stol ser ut från alla håll utan att bygga den. Vad använder du?',
          svar: ['En digital tredimensionell modell', 'En skiss framifrån', 'En fysisk modell i skala 1:1'],
          ratt: 0,
          bra: 'Rätt! En digital modell kan vridas och ses från alla håll, och du kan ändra måtten utan att såga i något material.',
          fel2: 'En digital tredimensionell modell. Den kan vridas och granskas från alla håll.' },
        { q: 'Du lämnar över ditt bygge till en klasskamrat som ska fortsätta. Vad behövs förutom skissen?',
          svar: ['Ord som förklarar hur den fungerar och varför du valde så', 'Bara skissen, den säger allt', 'En bild på dig själv med bygget'],
          ratt: 0,
          bra: 'Rätt! Skissen visar formen, men inte varför du valde lösningen eller vad som är kvar att göra. Det måste stå i ord, annars får kamraten gissa.',
          fel2: 'Ord som förklarar hur den fungerar och varför. Skissen visar formen, orden förklarar tanken.' },
        { q: 'Varför dokumenterar man sitt tekniska arbete?',
          svar: ['Så att någon annan kan förstå och bygga samma sak', 'För att arbetet ska ta längre tid', 'För att slippa prova om lösningen fungerar'],
          ratt: 0,
          bra: 'Rätt! Dokumentationen gör att lösningen kan byggas igen, lagas och förbättras av någon annan – och att du själv kommer ihåg vad du tänkte.',
          fel2: 'Så att någon annan kan förstå och bygga samma sak. Det är hela poängen med att dokumentera.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Välkommen till Skissbordet! Här lär du dig läsa en teknisk skiss: vyer, mått och modeller. Tryck på Spela när du är redo.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu kan du läsa en skiss och veta hur man dokumenterar en lösning.'
  };

  var ANTAL = 0;
  nivaer.forEach(function (n) { ANTAL += n.uppgifter.length; });

  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: ANTAL };
})();

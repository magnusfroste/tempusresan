# Tempusresan

Engelsk grammatik för åk 7–9: tempus på engelska och oregelbundna verb. Instruktionerna är på
svenska, uppgifterna på engelska (brittisk stavning). Ren HTML, CSS och JavaScript utan byggsteg,
byggd på Skolappars startmall med stationer (`core.js` är mallens motor, innehållet ligger i `app.js`).

## Stationerna
1. **Tidslinjen** – utforska först i Tidsmaskinen, en levande modell: flytta händelsen (förr, förr → nu,
   nu, sen) och välj hur den sker (en gång, pågår, vana) – meningen, tidslinjen och regeln ändras direkt.
   Tre uppdrag: gissa först, ställ sedan in maskinen så att den visar samma tempus som en given mening.
   Sedan utmaningen: dra sex meningar till rätt tidslinje.
2. **Signalorden** – tryck på ordet som visar när det händer (yesterday, since, at the moment …) och
   välj sedan verbformen.
3. **Verbbygget** – bygg verbet av ett hjälpverb (eller inget) och en verbform: plays, is playing,
   has played, will play … Ett fel förklaras utifrån just det misstaget (glömt -s, fel hjälpverb,
   fel form efter have/will, fel tempus för signalordet). Ett exempel steg för steg och en ledtråd i tre
   steg (signalord → tempus → hjälpverb); en uppgift som löstes med ledtråd kommer tillbaka att göra själv.
4. **Verbstegen** – oregelbundna verb i tre steg: grundform, past simple, past participle, och
   mönstret (A–B–C, A–B–B, A–B–A, A–A–A). 60 verb.
5. **Rätta texten** – korta texter ur en tonårings vardag (chatt, dagbok, skolbloggen). Ett verb står i
   fel tempus: hitta det och rätta det. Ett fel svar förklaras: vilken form eleven valde och vilket tempus
   som behövs.
6. **Slutprovet** – åtta blandade frågor ur en bank med 26, med förklaring efter varje svar.

Varje omgång har ett slut, ett resultat, en rad "Det här kan du nu" och en fråga "Prata om det" för ett
kort klassamtal. En station är **klar** när en omgång har minst 80 % rätt på första försöket (5 av 6,
7 av 8, 4 av 5); startsidan visar hur många som är klara. Under en omgång syns hur många rätt i rad. Uppgifter som blev fel kommer
tillbaka en gång senare i omgången. Uppgifterna dras ur banker som är minst tre gånger så stora som
omgången (36 meningar med sex olika subjekt, 60 verb, 17 texter, 26 frågor).

## Lgr22 (centralt innehåll, engelska 7–9)
- **EN.7-9.2.7** Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad, ord med
  olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter.
- **EN.7-9.3.3** Språkliga företeelser, däribland uttal, ord och fasta språkliga uttryck, grammatiska
  strukturer och satsbyggnad samt stavning i elevernas egen produktion och interaktion.
- **EN.7-9.3.4** Bearbetning av egna muntliga och skriftliga framställningar för att förtydliga, variera,
  precisera och anpassa kommunikationen efter syfte, mottagare och sammanhang.
- **EN.7-9.1.2** Vardagliga situationer, intressen, aktiviteter och händelseförlopp.

Samma id:n står i `curriculum.json` och i appens vy "Till läraren".

## Integritet
Ingen inloggning, ingen reklam, ingen talsyntes. Stjärnor och ljudval sparas bara på enheten.
Skolappars kodsnutt (`kotten.js`) räknar anonymt `round_start`, `level`, `hint`, `round_done` och
`sound_off`.

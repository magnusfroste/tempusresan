# Tempusresan

Tempus på engelska för åk 7–9: present simple, past simple, present perfect och future på en tidslinje. Bygg verbformer och öva oregelbundna verb.

![Tempusresan](https://www.skolappar.org/images/bb84e98ce9d3afbd49884a30d0ee4355.png)

**Spela:** https://tempusresan.skolappar.org · **På Skolappar:** [skolappar.org/app/tempusresan](https://www.skolappar.org/app/tempusresan) · öppen källkod (MIT)

## Om appen

Tempusresan tränar engelsk grammatik i åk 7–9: tempus och oregelbundna verb. Eleven ser först varje tempus som en bild på en tidslinje (förr – nu – sen): present simple, present continuous, past simple, past continuous, present perfect och future med will och going to. Sedan drar eleven meningar till rätt tidslinje och hittar signalorden som yesterday, since och at the moment. Eleven bygger också verbet av hjälpverb och verbform (plays, is playing, has played), böjer oregelbundna verb som go – went – gone och rättar fel tempus i korta texter ur vardagen. Efter ett fel svar förklarar appen just det misstaget, och uppgiften kommer tillbaka senare i omgången. Instruktionerna är på svenska och uppgifterna på engelska.

## Läroplanen

Tempusresan följer Lgr22 och tränar det här centrala innehållet:

- **Engelska, åk 7–9 – Kommunikationens innehåll:** Vardagliga situationer, intressen, aktiviteter och händelseförlopp. (EN.7-9.1.2)
- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad, ord med olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter. (EN.7-9.2.7)
- **Engelska, åk 7–9 – Tala, skriva och samtala – produktion och interaktion:** Språkliga företeelser, däribland uttal, ord och fasta språkliga uttryck, grammatiska strukturer och satsbyggnad samt stavning i elevernas egen produktion och interaktion. (EN.7-9.3.3)
- **Engelska, åk 7–9 – Tala, skriva och samtala – produktion och interaktion:** Bearbetning av egna muntliga och skriftliga framställningar för att förtydliga, variera, precisera och anpassa kommunikationen efter syfte, mottagare och sammanhang. (EN.7-9.3.4)

## Om Skolappar

Tempusresan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Tempusresan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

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

## Integritet

Ingen inloggning, ingen reklam, ingen talsyntes. Stjärnor och ljudval sparas bara på enheten.
Skolappars kodsnutt (`kotten.js`) räknar anonymt `round_start`, `level`, `hint`, `round_done` och
`sound_off`.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

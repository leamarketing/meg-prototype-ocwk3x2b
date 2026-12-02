/*
  Gaver i lyskalenderen (pakker i rommet).

  Hvert bidrag til kalenderen er én rad her. Siden viser bidraget som en pakke i rommet
  (eller inne i en av rutene a til g), og pakken åpner seg med innholdet når man trykker.
  Ingen kodeendring trengs for å legge til et nytt bidrag, bare en ny rad.

  Felt:
    id          unikt navn, bare a-z, 0-9, - og _
    dag         luke 1 til 24
    plassering  "pakke" (standard) = pakke i rommet. "a" til "f" eller "g" = vises inne i den ruten
                når man trykker på ruten den dagen. Bruk en rute bare når innholdet passer til den.
    tittel      overskrift (vises når pakken åpnes)
    merking     valgfritt. Hva slags innhold det er, for eksempel "Historie og tradisjon"
    tekst       liste med avsnitt (ren tekst)
    bilde       { base, bredder, bredde, hoyde, alt }  base er filsti uten _480w.webp, alt-tekst kreves
    lyd         { src, utskrift }  utskrift er teksten i lyden (kreves for tilgjengelighet)
    video       { src, poster, utskrift }
    bok         { href, tittel }  lenke til PDF eller bok
    kilde       valgfritt. Kilde og forbehold
    av          valgfritt. Hvem som har laget det
    storrelse   valgfritt: "liten", "middels" eller "stor" (ellers velges den ut fra id)
    farge       valgfritt: 0 til 5 (ellers velges den ut fra id)
    pynt        valgfritt: "stjerne", "prikker", "striper" eller "snoflak" (ellers velges den ut fra id)

  Regler for innholdet: kilde på alle tall, ingen tekst eller tall bakt inn i bilder,
  ingen ekte personer og ingen barn i bilder, ingen vindturbiner. Lyd og video starter aldri av seg selv.
*/
window.GAVER = [
  {
    id: "runa-runenes-hemmelighet",
    dag: 2,
    plassering: "pakke",
    tittel: "Runenes hemmelighet i desembermørket",
    merking: "Historie og tradisjon",
    tekst: [
      "I de lange vintermørkene satt de gamle nordboerne ved ilden og risset runer i tre og stein. Hvert tegn var mer enn en bokstav: for mange var det også en liten hemmelighet. Futhark, runealfabetet, er et av de eldste skriftsystemene i Norden.",
      "Jeg har gravd meg ned i historien om hvordan hemmeligheter har blitt skjult og delt gjennom tidene. Fra runer risset i tre og stein, til Caesar-chifferet som ifølge overleveringen ble brukt av Julius Caesar til militære beskjeder, til dagens kryptering som holder meldingene dine trygge. Tråden er den samme: mennesker har alltid trengt å dele noe bare med de rette.",
      "I desember tenker jeg på at julehemmeligheter er en slags kryptografi, de også. Gavene under treet, de hviskede planene, barna som prøver å gjette. Noen hemmeligheter er best når de til slutt blir avslørt.",
      "God jul fra Runa."
    ],
    bilde: {
      base: "bilder/gave_runenes-hemmelighet",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1476,
      alt: "Tegnet nisse med rød lue og hvitt skjegg studerer et trebrett med lysende runer ved lyset fra et stearinlys. Utenfor det frostrimete vinduet ligger det snø."
    },
    kilde: "Caesar-chifferet er kjent fra overleveringen om Julius Caesar (den romerske forfatteren Suetonius). Dette er tradisjon og historieskriving, ikke kontrollert mot originalkilde av Runa. Runene på bildet er pynt og skal ikke leses som ekte tekst.",
    av: "Runa Kode",
    storrelse: "middels",
    farge: 3,
    pynt: "stjerne"
  }
];

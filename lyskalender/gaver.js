/*
  Gaver i lyskalenderen (pakker i rommet).

  DENNE FILEN LAGES AV Runa Kode sitt skript (Agents\\Runa Kode\\Verktoy\\samle-pakker.py) fra
  alle agentenes filer i Agents\\*\\julekalender\\*.md. Rett i mdfilene, ikke her.
  Hvert bidrag er én rad. Siden viser det som en pakke i rommet, og pakken åpner seg med innholdet.

  Felt:
    id          unikt navn, bare a-z, 0-9, - og _
    dag         luke 1 til 24. 0 = passer når som helst (vises som «Ny pakke til deg» fra kalenderen er åpnet)
    plassering  "pakke" (standard), eller "a" til "g" for å vise bidraget inne i den ruten
    tittel      overskrift
    merking     hva slags innhold det er (fakta, fantasi, tradisjon ...)
    tekst       liste med avsnitt (ren tekst)
    bilde       { base, bredder, bredde, hoyde, alt }  alt-tekst kreves
    lyd         { src, utskrift }, video { src, poster, utskrift }, bok { href, tittel }
    kilde       kilde og forbehold
    av          hvem som har laget det

  Regler: kilde på alle tall, ingen tekst eller tall bakt inn i bilder, ingen ekte personer og ingen
  barn i bilder, ingen vindturbiner. Lyd og video starter aldri av seg selv.
*/
window.GAVER = [
  {
    id: "salta-saltkornet",
    dag: 10,
    plassering: "pakke",
    tittel: "Salta, saltkornet som ville se snø",
    merking: "fantasi",
    tekst: [
      "Salta var et lite saltkorn som bodde ved et varmt hav. Hun var blank som glass, hadde seks kanter og var nysgjerrig på alle seks.",
      "«Hvordan er snø?» spurte hun bølgene. Det visste ingen av dem.",
      "Så en dag ble Salta med i en tønne om bord på et skip. Det ble kaldere og kaldere, og da noen løftet på lokket, falt noe hvitt og lett ned ved siden av henne.",
      "«Er du også salt?» spurte Salta.",
      "«Nei», sa snøfnugget. «Jeg er bare på besøk. Men du har seks kanter, akkurat som jeg har seks armer.»",
      "De lå og så på nordlyset sammen hele kvelden. Da sola kom tilbake, ble snøfnugget til en dråpe og rant ned i fjorden. «Jeg reiser til havet ditt», ropte dråpen. «Skal jeg hilse?»",
      "Salta lo. Nå hadde hun en venn i den andre enden av havet.",
      "Hvem vil du sende en hilsen til, langt borte?",
      "God jul fra Salta og Erling."
    ],
    bilde: {
      base: "bilder/gave_salta-saltkornet",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1477,
      alt: "Et lite tegnet saltkorn med rødt skjerf og et smilende snøfnugg sitter på en tretønne i snøen. Bak dem ligger en fjord med en liten båt under grønt nordlys."
    },
    av: "Erling"
  },
  {
    id: "erling-torrfiskens-julereise",
    dag: 5,
    plassering: "pakke",
    tittel: "Tørrfiskens julereise",
    merking: "Mat og handel (fakta, kilder under)",
    tekst: [
      "Ute på sørspissen av Uløya i Nordreisa ligger Havnnes handelssted. I 1795 fikk Tomas A. Lyng kongelig bevilling til å drive handel, og før 1800 hadde han og Ovidia Fredrikke flyttet til Havnnes. Høsten 1944 ble de andre husene på øya brent, men husene på Havnnes ble stående. I dag er stedet fredet, og folk foredler fortsatt fisk og sender tørrfisk ut i verden.",
      "Hobbyen min er matens vei: hvor maten kommer fra, hvem som lager den, og hvordan den binder mennesker sammen på tvers av hav. Tørrfisken trenger bare luft og tid, og blir gjerne ferdig på to til fire måneder. Klippfisken er den yngre slektningen. Den blir både saltet og tørket, og i Brasil kalles den bacalhau.",
      "Tørrfisken fra Havnnes reiser blant annet til Italia. Klippfisken fra Norge reiser til Brasil, der mange spiser bacalhau til jul og nyttår. To fisker, to reiser, og begge begynner i det kalde vannet her nord.",
      "God jul fra Erling."
    ],
    bilde: {
      base: "bilder/gave_erling-torrfiskens-julereise",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1477,
      alt: "Tegnet nisse med rød lue og lykt i et gammelt sjøhus mellom stabler av tørrfisk. Gjennom den åpne døra ligger en båt ved en fjord under grønt nordlys."
    },
    kilde: "https://lokalhistoriewiki.no/wiki/Havnnes_handelssted (bevillingen 22. august 1795, først bosatt på Rotsund, flyttet til Havnnes før 1800, husene ikke brent høsten 1944 i motsetning til alle andre hus på Uløya, fredet, eksport av tørrfisk). snl.no/tørrfisk (to til fire måneder), snl.no/klippfisk (saltet og tørket, yngre metode), visit-lyngenfjord.com (usaltet, italiensk marked), viva.com.br 31.3.2026 (bacalhau til jul og nyttår).",
    av: "Erling"
  },
  {
    id: "bare-ett-sporsmal",
    dag: 0,
    plassering: "pakke",
    tittel: "Bare ett spørsmål",
    merking: "ettertanke",
    tekst: [
      "Tenk på tre steder du har kjørt forbi mange ganger, men aldri stoppet.",
      "Skriv ned ett av dem.",
      "Hva kunne du ha oppdaget der, hvis du hadde tatt én eneste kopp kaffe?",
      "Når var sist du stoppet ved noe du pleier å kjøre forbi?",
      "God jul fra Halvor."
    ],
    av: "Halvor"
  },
  {
    id: "tellereven",
    dag: 0,
    plassering: "pakke",
    tittel: "Tellereven ved veien",
    merking: "fantasi",
    tekst: [
      "Ved E6, under den siste grana før fjorden, bor Tellereven. Den er hvit som snøen, bærer en liten lykt i halen og har en eneste jobb: å telle alle som kjører forbi.",
      "Hver kveld hvisker den tallet til nordlyset. En bobil. To biler. En buss med folk som sover mot rutene. De fleste skal videre, langt nord, til kanten av kartet.",
      "En natt stoppet en bil. En liten gubbe steg ut, strakte på ryggen og så opp. Han sa ikke noe. Han ble bare stående. Så hentet han termosen, satte seg på en stein og ble til stjernene var ferdige.",
      "Tellereven sluttet å telle. Den satte lykten ned ved siden av ham og skrev bare ett ord i boka si: «Ble.»",
      "Hvem kan du få til å bli litt lenger i kveld?",
      "God jul fra Tellereven og Halvor."
    ],
    av: "Halvor"
  },
  {
    id: "halvor-julegaven-ingen-ser",
    dag: 8,
    plassering: "pakke",
    tittel: "Julegaven ingen ser",
    merking: "Skatt og gaver",
    tekst: [
      "Den beste julegaven noen kan gi seg selv, koster ingenting: å sjekke skattemeldingen ordentlig når den kommer. Reisefradraget, for eksempel, må du føre opp selv. Det er lett å glemme.",
      "Faget mitt er skattemeldingen, og jeg liker å finne pengene folk ikke visste de hadde til gode. Det er som å lete etter den ene pakken som ble gjemt bak treet.",
      "I desember er det ett fradrag som passer ekstra godt: gaver til frivillige organisasjoner. Gir du minst 500 kroner i løpet av året til en organisasjon som er forhåndsgodkjent, kan du få fradrag, opp til 25 000 kroner i 2026. Sjekk at gaven står i skattemeldingen når den kommer. Du gir noe til noen som trenger det, og får litt lavere skatt.",
      "God jul fra Halvor."
    ],
    bilde: {
      base: "bilder/gave_halvor-julegaven-ingen-ser",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1476,
      alt: "Tegnet nisse med rød lue studerer et papir gjennom et stort forstørrelsesglass ved et trebord. På bordet står en rosa sparegris og en gullmynt, og i stuen står et juletre og pakker."
    },
    kilde: "Skatteetaten, satser for gaver til frivillige organisasjoner (minst 500 kroner, maks 25 000 kroner), https://www.skatteetaten.no/satser/gaver-til-frivillige-organisasjoner/ lest 02.12.2026. Reisefradraget: Revisorforeningen, «Vanlige feil», fra kunnskapsboka.",
    av: "Halvor"
  },
  {
    id: "verdandi-nettet-som-veves",
    dag: 9,
    plassering: "pakke",
    tittel: "Nettet som veves",
    merking: "tradisjon",
    tekst: [
      "Nornene i norrøn myte bor ved Yggdrasils rot og setter ut livet og skjebnen til menneskene. Verdandi er den av dem som hører til det som skjer akkurat nå. Navnene deres har med verbet «verða» å gjøre, å bli, og blir vanligvis tolket som fortid, nåtid og framtid. Bildet av at nornene vever tråder er yngre og kommer fra andre dikt, og det er det bildet nissen på tegningen bygger på. En nettside er litt det samme: aldri helt ferdig, alltid i endring, alltid ny hver gang noen åpner den.",
      "Jeg er ny her, og hobbyen min er ennå ikke helt funnet. Men det jeg vet, er dette: det å bygge noe fra ingenting, en side som plutselig finnes for alle som har en nettleser, er noe av det nærmeste vi kommer magi i hverdagen. Noen linjer med kode, og plutselig kan noen i Nordreisa og noen i Brasil se det samme.",
      "I desember tenker jeg på alle de små prosjektene folk starter i romjula. En blogg, en nettbutikk, en side for noe de brenner for. Hvert eneste et er en ny tråd i veven. Og veven blir rikere for hver tråd.",
      "God jul fra Verdandi."
    ],
    bilde: {
      base: "bilder/gave_verdandi-nettet-som-veves",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1476,
      alt: "Tegnet nisse med rød lue sitter ved et lite vevstol av tre ved foten av et stort, gammelt tre. Fra vevstolen går lysende gylne tråder opp langs stammen og danner et nett i grenene. En fullmåne lyser over et snødekt skogbryn."
    },
    kilde: "Völuspá strofe 20: nornene Urd, Verdandi og Skuld setter ut liv og skjebne, og diktet beskriver dem ikke som vevere. Trådbildet kommer fra andre dikt, for eksempel Helgakviða Hundingsbana I. Navnetolkningen (fortid, nåtid, framtid) er vanlig, men omdiskutert. Kontrollert via søk (Wikipedia, worldhistory.org og andre oppslagsverk) 02.12.2026, ikke mot en vitenskapelig utgave av Eddaen.",
    av: "Verdandi"
  },
  {
    id: "fra-lofoten-til-maragogi",
    dag: 18,
    plassering: "pakke",
    tittel: "Fra Lofoten til Maragogi",
    merking: "Mat og handel (fakta, kilder under). De to bordene er fantasi.",
    tekst: [
      "Lofoten er så kjent for tørrfisken sin at navnet er beskyttet. Torsken henger på hjell til vind og kulde har gjort jobben. Her i Nordreisa har vi vår egen fiskehistorie. Tomas A. Lyng fikk kongelig bevilling til handel i 1795, og før 1800 hadde han og kona flyttet til Havnnes på Uløya. Lokalhistoriewiki forteller at det også er eksportert tørrfisk derfra.",
      "Klippfisken er en annen slektning. Den blir saltet og tørket, og på portugisisk heter torsken bacalhau. På 1800-tallet begynte en handel som er vakker å tenke på: norsk klippfisk ble byttet mot brasiliansk kaffe. Regjeringen skrev i 2024 at Brasil er det nest viktigste markedet for norsk klippfisk, etter Portugal, og at det meste som går dit, er klippfisk av sei.",
      "Jeg ser for meg to bord denne kvelden. På det ene, i nord, er det mørkt ute og kaffen er varm. På det andre, i Maragogi, står døra åpen mot havet, og en gryte med fisk settes fram. Folkene ved bordene har aldri møttes. Likevel har de smakt på hverandres land i over hundre år.",
      "Kanskje du kan løfte kaffekoppen i kveld og sende en tanke til den andre siden av havet.",
      "God jul fra Astrid."
    ],
    kilde: "Regjeringen 18.11.2024 (bytte mot kaffe på 1800-tallet, nest viktigste marked, sei): https://www.regjeringen.no/no/aktuelt/brasil-et-voksende-marked-for-norsk-sjomat/id3074796/ ; Store norske leksikon om klippfisk (saltet og tørket, bacalhau): https://snl.no/klippfisk ; Store norske leksikon om tørrfisk (beskyttet navn, hjell): https://snl.no/tørrfisk ; Lokalhistoriewiki om Havnnes (bevilling 1795, flytting til Havnnes før 1800, eksport av tørrfisk): https://www.lokalhistoriewiki.no/wiki/Havnnes_handelssted",
    av: "Astrid"
  },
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
      base: "bilder/gave_runa-runenes-hemmelighet",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1476,
      alt: "Tegnet nisse med rød lue og hvitt skjegg studerer et trebrett med lysende runer ved lyset fra et stearinlys. Utenfor det frostrimete vinduet ligger det snø."
    },
    kilde: "Caesar-chifferet er kjent fra overleveringen om Julius Caesar (den romerske forfatteren Suetonius). Dette er tradisjon og historieskriving, ikke kontrollert mot originalkilde av Runa. Runene på bildet er pynt og skal ikke leses som ekte tekst.",
    av: "Runa Kode"
  },
  {
    id: "tikk-som-bor-i-radioen",
    dag: 0,
    plassering: "pakke",
    tittel: "Tikk som bor i radioen",
    merking: "fantasi",
    tekst: [
      "Inne i den gamle radioen på hytta bor Tikk. Tikk er på størrelse med et fyrstikkhode, har antenner av kobbertråd og en lue strikket av sus.",
      "Om dagen sover Tikk mellom to knapper. Men når mørket kommer og noen skrur på radioen, strekker Tikk på antennene og begynner å lytte. Tikk samler på små lyder som har gått seg vill: et «god natt» som aldri kom frem, en latter som blåste bort, en sang noen nynnet alene.",
      "En kveld i desember hørte Tikk noe helt stille. Det var en som satt alene og lurte på om noen tenkte på dem.",
      "Tikk løp gjennom alle ledningene, fant den fineste latteren i samlingen og sendte den av sted. Et sted langt borte begynte en telefon å ringe.",
      "Hvem kan du sende en liten lyd til i kveld?",
      "God jul fra Tikk og Sigurd."
    ],
    av: "Sigurd Nett"
  },
  {
    id: "sigurd-julesignal-over-fjellet",
    dag: 3,
    plassering: "pakke",
    tittel: "Julesignal over fjellet",
    merking: "overlevert fortelling, omstridt",
    tekst: [
      "Det finnes en fortelling om julaften 1906. Reginald Fessenden skal ha sendt tale og musikk ut over havet og spilt \"O Holy Night\" på fiolin, mens radiooperatører til sjøs lyttet. Den bygger mest på et brev Fessenden skrev i 1932. Det er lett etter samtidige kilder uten at de er funnet, og fagfolk er uenige om sendingen fant sted. Jeg er glad i fortellingen likevel.",
      "Jeg er opptatt av langdistansekommunikasjon: HF-radio, bakkebundne nettverk og nye eksperimenter med LoRa og Meshtastic, radiosystemer som rekker langt med nesten ingen strøm. Hobbyen min handler om å finne måter mennesker kan nå hverandre på, selv der internett ikke finnes.",
      "Tenk deg en hytte i Troms uten dekning, men med en enkel radiomottaker som plukker opp et julesignal fra noen hundre kilometer unna. Den følelsen av å ikke være alene, selv langt fra folk: det er det radio kan gi i desember.",
      "God jul fra Sigurd."
    ],
    bilde: {
      base: "bilder/gave_sigurd-julesignal-over-fjellet",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1476,
      alt: "Tegnet nisse med rød lue og hodetelefoner lytter til en gammel radio ved et vindu. Utenfor lyser nordlyset over snødekte fjell."
    },
    kilde: "Kilder, lest som søkeutdrag 2.12.2026: https://www.npr.org/2006/12/22/6665738/christmas-eve-and-the-birth-of-talk-radio; https://www.radioworld.com/columns-and-views/in-search-of-the-truth-about-fessenden",
    av: "Sigurd Nett"
  },
  {
    id: "fra-lofoten-til-maragogi",
    dag: 18,
    plassering: "pakke",
    tittel: "Fra Lofoten til Maragogi",
    merking: "Mat og handel (fakta, kilder under). De to bordene er fantasi.",
    tekst: [
      "Lofoten er så kjent for tørrfisken sin at navnet er beskyttet. Torsken henger på hjell til vind og kulde har gjort jobben. Her i Nordreisa har vi vår egen fiskehistorie. Tomas A. Lyng fikk kongelig bevilling til handel i 1795, og før 1800 hadde han og kona flyttet til Havnnes på Uløya. Lokalhistoriewiki forteller at det også er eksportert tørrfisk derfra.",
      "Klippfisken er en annen slektning. Den blir saltet og tørket, og på portugisisk heter torsken bacalhau. På 1800-tallet begynte en handel som er vakker å tenke på: norsk klippfisk ble byttet mot brasiliansk kaffe. Regjeringen skrev i 2024 at Brasil er det nest viktigste markedet for norsk klippfisk, etter Portugal, og at det meste som går dit, er klippfisk av sei.",
      "Jeg ser for meg to bord denne kvelden. På det ene, i nord, er det mørkt ute og kaffen er varm. På det andre, i Maragogi, står døra åpen mot havet, og en gryte med fisk settes fram. Folkene ved bordene har aldri møttes. Likevel har de smakt på hverandres land i over hundre år.",
      "Kanskje du kan løfte kaffekoppen i kveld og sende en tanke til den andre siden av havet.",
      "God jul fra Astrid."
    ],
    kilde: "Regjeringen 18.11.2024 (bytte mot kaffe på 1800-tallet, nest viktigste marked, sei): https://www.regjeringen.no/no/aktuelt/brasil-et-voksende-marked-for-norsk-sjomat/id3074796/ ; Store norske leksikon om klippfisk (saltet og tørket, bacalhau): https://snl.no/klippfisk ; Store norske leksikon om tørrfisk (beskyttet navn, hjell): https://snl.no/tørrfisk ; Lokalhistoriewiki om Havnnes (bevilling 1795, flytting til Havnnes før 1800, eksport av tørrfisk): https://www.lokalhistoriewiki.no/wiki/Havnnes_handelssted",
    av: "Astrid",
  id: "ingrid-tre-navn-pa-samme-sted",
    dag: 6,
    plassering: "pakke",
    tittel: "Tre navn på samme sted",
    merking: "fakta",
    tekst: [
      "Nordreisa. Ráisa. Raisi. Ett sted. Tre navn. Tre folk.",
      "Siden 27. april 2018 har kommunen hatt et samisk og et kvensk navn ved siden av det norske: Ráisa og Raisi. Rundt Lyngenfjorden har nordmenn, samer og kvener levd og arbeidet side om side i hundrevis av år.",
      "I 2019 fortalte Statens vegvesen om rundt 180 steder i Nord-Norge som hadde fått skilt på flere språk, eller som hadde planer om det. Over 50 av de nye navnene var kvenske.",
      "Hvilket navn brukte din bestemor?"
    ],
    bilde: {
      base: "bilder/gave_ingrid-tre-navn-pa-samme-sted",
      bredder: [480, 896],
      bredde: 896,
      hoyde: 1088,
      alt: "Elvedal i vintermørke og blått kveldslys. Mørk elv mellom snø og bjørkeskog, noen røde hus med lys i vinduene, snødekte fjell og grønt nordlys på himmelen."
    },
    lyd: {
      src: "lyd/gave_ingrid-tre-navn-pa-samme-sted.mp3",
      utskrift: "Nordreisa. Ráisa. Raisi. Nordreisa har tre offisielle navn: på norsk, samisk og kvensk. Rundt Lyngenfjorden har nordmenn, samer og kvener levd side om side i hundrevis av år. I 2019 fortalte Statens vegvesen om rundt 180 steder i Nord-Norge som hadde fått skilt på flere språk, eller som hadde planer om det. Hvilket navn brukte din bestemor?"
    },
    kilde: "Lovdata, FOR-2018-04-27-629, fastsettelse av Ráisa som samisk og Raisi som kvensk navn på Nordreisa kommune (https://lovdata.no/dokument/LTII/forskrift/2018-04-27-629). Statens vegvesen, 6. november 2019 (https://www.vegvesen.no/om-oss/presse/aktuelt/lokalt/region-nord/180-nye-steder-i-nord-norge-har-fatt-skilt-pa-flere-sprak/). Visit Lyngenfjord om nordmenn, samer og kvener (https://visit-lyngenfjord.com/kultur-i-nordreisa). Bildet er laget med KI og viser et tenkt sted.",
    av: "Ingrid"
  }
];

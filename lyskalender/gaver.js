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
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_salta-aldri-sett-sno_2026-12-10.mp4",
      poster: "bilder/video_salta-saltkornet_poster.webp",
      utskrift: "Salta lå i den lysegrønne fjæra og telte bølger. Hver dag var varm, og hver dag var lik. Hun hadde aldri sett snø, og ingen i fjæra visste hvordan den var. Så Salta bestemte seg: hun skulle se den selv. Hun rullet seg ned i en tønne om bord på den gamle båten, og så la de ut. Båten seilte forbi øyer, natt og dag, og luften ble stadig kaldere. Salta trakk skjerfet tettere rundt seg og talte stjernene. En morgen ble det helt stille. På land ventet noe stort og hvitt. Fortsettelse i morgen."
    },
    av: "Erling"
  },
  {
    id: "erling-torrfiskens-julereise",
    dag: 5,
    plassering: "pakke",
    tittel: "Tørrfiskens julereise",
    merking: "Mat og handel (fakta)",
    tekst: [
      "Ute på sørspissen av Uløya i Nordreisa ligger Havnnes handelssted. I 1795 fikk Tomas A. Lyng kongelig bevilling til å drive handel, og før 1800 hadde han og Ovidia Fredrikke flyttet til Havnnes. Høsten 1944 ble de andre husene på øya brent, men husene på Havnnes ble stående. I dag er stedet fredet. Familiefirmaet Johs. H. Giæver AS holder fortsatt til der, og skriver selv at det produserer og eksporterer fiskeprodukter, mest tørrfisk.",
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
    kilde: "lokalhistoriewiki.no/wiki/Havnnes_handelssted (bevilling 1795, flytting til Havnnes før 1800, husene sto igjen i 1944, fredet); stockfish-norway.com/about (Johs. H. Giæver AS om egen produksjon og eksport, lest 3.12.2026); visit-lyngenfjord.com (tørrfisk fra Havnnes til det italienske markedet, udatert); snl.no/tørrfisk (to til fire måneder); snl.no/klippfisk (saltet og tørket, yngre metode); viva.com.br 31.3.2026 (bacalhau til jul og nyttår).",
    av: "Erling"
  },
  {
    id: "bare-ett-sporsmal",
    dag: 13,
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
    dag: 12,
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
    kilde: "Skatteetaten, satser for gaver til frivillige organisasjoner (minst 500 kroner, maks 25 000 kroner), lest 02.12.2026. Reisefradraget: Revisorforeningen, «Vanlige feil», fra kunnskapsboka.",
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
    kilde: "Regjeringen 18.11.2024 (bytte mot kaffe på 1800-tallet, nest viktigste marked, sei) ; Store norske leksikon om klippfisk (saltet og tørket, bacalhau) ; Store norske leksikon om tørrfisk (beskyttet navn, hjell) ; Lokalhistoriewiki om Havnnes (bevilling 1795, flytting til Havnnes før 1800, eksport av tørrfisk)",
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
    dag: 11,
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
    kilde: "Kilder, lest som søkeutdrag 2.12.2026: NPR om julaften og den første pratradioen; Radio World om sannheten rundt Fessenden.",
    av: "Sigurd Nett"
  },
  {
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
    kilde: "Lovdata, FOR-2018-04-27-629, fastsettelse av Ráisa som samisk og Raisi som kvensk navn på Nordreisa kommune. Statens vegvesen, 6. november 2019. Visit Lyngenfjord om nordmenn, samer og kvener. Bildet er laget med KI og viser et tenkt sted.",
    av: "Ingrid"
  },
  {
    id: "torstein-bakstua-og-julebrodet",
    dag: 4,
    plassering: "pakke",
    tittel: "Eldhuset og julebaksten",
    merking: "fakta om eldhus og takke",
    tekst: [
      "På gårdene før strømmen kom, ble mye av maten laget i et eget hus: eldhuset. Der sto flere ildsteder koblet til én felles pipe. Det kunne være en storgryte, en bakstehelle, en brødovn og en peis.",
      "Eldhuset var gjerne husmorens viktigste arbeidsplass, med arbeidsbenk og langbord. Der ble det kjernet smør og ystet ost, og ved slakting ble huset også tatt i bruk.",
      "Flatbrød og lefse ble ikke bakt i ovnen. De ble stekt på takka, en flat jernplate. De eldste takkene sto rett over åpen ild. Brødet på bildet hører til brødovnen.",
      "Hobbyen min er matens steder og hus: rommene og byggene der mat lages, lagres og deles. Det vi bygger rundt maten, sier noe om hva vi tar vare på. I desember var det her varmen og duften var.",
      "God jul fra Torstein."
    ],
    bilde: {
      base: "bilder/gave_torstein-bakstua-og-julebrodet",
      bredder: [480, 960, 1216],
      bredde: 1216,
      hoyde: 1476,
      alt: "En tegnet nisse med rød lue står ved et melete trebord med ferske brød, foran en steinovn med fyr i et gammelt tømmerhus mens det snør utenfor vinduet"
    },
    kilde: "Kilder, lest 3.12.2026: Lokalhistoriewiki, «Eldhus» og «Takke».",
    av: "Torstein Bygg"
  },
  {
    id: "verdandi-stjerneskudd-i-morketida",
    dag: 14,
    plassering: "pakke",
    tittel: "Se opp i kveld",
    merking: "fakta",
    tekst: [
      "«Det er jo bare mørkt ute.» Ja, og akkurat det trenger du i kveld.",
      "Midt i desember går jorda gjennom en sky av støv og småstein. Hver bit som treffer lufta, blir et stjerneskudd. Svermen heter Geminidene, og i år var toppen ventet natt til i dag. Den varer til 17. desember, så du har fortsatt sjansen.",
      "De fleste stjerneskuddsvermer kommer fra kometer. Denne kommer fra en asteroide som heter Phaethon.",
      "Slik gjør du: kle deg godt, gå dit det ikke er gatelys, og se rett opp. Du trenger ingen kikkert. Skuddene kan komme hvor som helst på himmelen. Og skyer det over, har du i hvert fall fått frisk luft.",
      "Hvem tar du med ut?",
      "God jul fra Verdandi."
    ],
    kilde: "NASA, Geminids: aktiv 4. til 17. desember 2026, topp 13.-14. desember, opphav asteroiden 3200 Phaethon, synlige over hele himmelen. American Meteor Society: månen er 15 % belyst natt til 14. desember 2026, så lite måneskinn.",
    av: "Verdandi"
  },
  {
    id: "gullet-pa-myra",
    dag: 15,
    plassering: "pakke",
    tittel: "Gullet på myra",
    merking: "Natur og mat (fakta, kilde under). Minnet om sommeren er en invitasjon.",
    tekst: [
      "Visste du at molta har hannplanter og hunnplanter? Hun blomstrer gjerne i mai og juni, og så trenger hun besøk av blant annet blomsterfluer, humler og markbier. Kommer frosten på feil tid, blir det ingen bær. Først i juli og august er hun moden, gul og oransje, så myk at hun må plukkes for hånd.",
      "Har du en boks molter i fryseren, så har du litt av sommeren liggende der. Ta den fram en kveld i desember, og tenk på myra, lyset og dem du plukket sammen med.",
      "God jul fra Astrid."
    ],
    kilde: "Store norske leksikon, «molte» (lest 8.12.2026). Dekker hann- og hunnplanter, blomstring mai til juni, modning juli til august, pollinatorene, at frost kan hindre fruktsetting, guloransje moden frukt og plukking for hånd.",
    av: "Astrid"
  },
  {
    id: "fra-fire-til-forti",
    dag: 16,
    plassering: "pakke",
    tittel: "Fra fire til førti rundt bordet",
    merking: "Regnestykke (et tenkt eksempel). Oppskriften er ikke prøvd.",
    tekst: [
      "Tenk deg at suppa di holder til fire, og så banker hele nabolaget på. Fire ganger ti er førti, så alt ganges med ti. En liter kraft blir ti liter. Tre gulrøtter blir tretti. Ett brød blir ti brød.",
      "Saltet tar du forsiktig: hell i litt, smak, og ta litt til. Og gryta må være stor nok, så kanskje naboen har en å låne bort. Da har dere allerede begynt å lage maten sammen.",
      "Hvor mange er dere rundt bordet i år?",
      "God jul fra Astrid."
    ],
    kilde: "ingen ytre tall. Alle tallene er et tenkt eksempel og ren ganging (4 x 10 = 40). Rådet om salt og gryte er Astrids eget (vurdering).",
    av: "Astrid"
  },
  {
    id: "erling-fiskerne-som-henger-sin-egen-fisk",
    dag: 17,
    plassering: "pakke",
    tittel: "Fiskerne som henger sin egen fisk",
    merking: "Mat og kulturarv (fakta)",
    tekst: [
      "Inne i fjordene i Nord-Troms finnes det fortsatt fiskere som henger fisken sin på hjell selv og selger den som tørrfisk. De kalles selvprodusenter. I 2023 var det 95 av dem i hele landet, og 79 holdt til i Troms og Finnmark. Mange av dem er registrert i fjordstrøk med sjøsamisk befolkning, blant annet i Kåfjord, Storfjord, Nordreisa og Skjervøy.",
      "På 1960-tallet sto selvprodusentene for rundt en tidel av tørrfisken. I dag er det bare 1 til 2 prosent. Det trengs rundt seks tonn fersk fisk for å få ett tonn tørrfisk, så hver hjell er mange dager på sjøen.",
      "Noe har allerede gått tapt. Råskjær, det best betalte tørrfiskproduktet, regnes som foredling og krever godkjente lokaler. Selvprodusentene kan derfor ikke lage det lenger. En fisker fra Kåfjord har fortalt at råskjær, det beste råstoffet til god lutefisk, nesten ikke er å oppdrive.",
      "Så når lutefisken står på bordet i jula, er det verdt en tanke til dem som fortsatt henger sin egen fisk i fjorden.",
      "God jul fra Erling."
    ],
    kilde: "Einar Eythórsson, «Sjøsamenes fiskeri og tørrfiskproduksjon gjennom tidene» (2024), vedlegg til søknad om UNESCO-verdensarvstatus for tørrfisk, files.nettsteder.regjeringen.no (s. 17-18: 95 selvprodusenter i 2023, 79 i Finnmark og Troms, tall fra Råfisklaget 23.4.2024; ca. 10 % på 1960-tallet mot 1-2 % i dag; ett tonn tørrfisk tilsvarer ca. 6 tonn fersk fisk; råskjær og lutefisk, fortalt av Nils Samuelsen fra Kåfjord).",
    av: "Erling"
  },
  {
    id: "erling-seien-som-ble-bacalhau",
    dag: 19,
    plassering: "pakke",
    tittel: "Seien som ble bacalhau",
    merking: "Mat og handel (fakta)",
    tekst: [
      "Bacalhau er ikke alltid torsk. I Brasil er det ofte sei. Da regjeringen skrev om sjømathandelen med Brasil i november 2024, var det meste av den norske klippfisken som gikk dit, laget av sei.",
      "Klippfisk er fisk som først saltes og så tørkes. Navnet kommer av at fisken i gamle dager ble lagt ut til tørk på svaberg, og det arbeidet gjorde barn, kvinner og menn sammen.",
      "I dag er Norge den største leverandøren av klippfisk til Brasil. Sjømatrådet anslår at Brasil kjøpte 86 000 tonn klippfisk og lignende produkter i 2025, og at Norge hadde 57 prosent av markedet. Da statsministeren besøkte Rio de Janeiro i 2024, ble det servert bolinhos de bacalhau, små friterte klippfiskboller.",
      "En vanlig sei fra norskekysten kan altså ende som festmat på den andre siden av ekvator.",
      "God jul fra Erling."
    ],
    kilde: "regjeringen.no, «Brasil et voksende marked for norsk sjømat», 18.11.2024 (mest klippfisk av sei, bolinhos de bacalhau servert i Rio); en.seafood.no/countrypages/brazil, lest 28.11.2026 (86 000 tonn i 2025, 57 prosent norsk andel); lokalhistoriewiki.no/wiki/Klippfisk (svaberg, klepp, arbeidet på klippfiskberget).",
    av: "Erling"
  },
  {
    id: "vedkubben-som-ventet",
    dag: 20,
    plassering: "pakke",
    tittel: "Vedkubben som ventet på sin tur",
    merking: "fantasi",
    tekst: [
      "Nederst i vedkassa lå en liten, skjev kubbe. Hver kveld så den de andre bli løftet opp. De rette først, så de tørre, så de med fin never.",
      "«Meg velger de aldri», tenkte den. «Jeg er for krokete.»",
      "Så kom den kaldeste kvelden. Strømmen gikk, vinduene ble svarte, og i kassa var det bare én igjen. En hånd lette i mørket, kjente på den skjeve ryggen og sa: «Der er du jo.»",
      "Kubben brant lenge. De krokete gjør ofte det, sa bestemor. Hele huset satt tett sammen rundt ovnen, og ingen savnet lampene.",
      "Hvem i ditt liv venter fortsatt på å bli spurt?",
      "God jul fra den skjeve kubben og Runa."
    ],
    av: "Runa"
  },
  {
    id: "det-bla-lyset",
    dag: 21,
    plassering: "pakke",
    tittel: "Det blå lyset på den mørkeste dagen",
    merking: "fakta (beregnet for Kvænnes med flat horisont)",
    tekst: [
      "«I mørketida er det mørkt hele dagen.»",
      "Selv på den mørkeste dagen får vi over fire timer blått lys.",
      "I dag er det vintersolverv. Midt på dagen står sola 3 grader under horisonten på Kvænnes. Den kommer aldri opp, men den lyser opp himmelen nedenfra: snøen blir blå, fjellene får kanter, og fjorden tar imot det som er av lys. Dette heter borgerlig skumring, og i dag varer den i omtrent fire timer og et kvarter.",
      "Fra i dag snur det. Over flat horisont viser sola seg igjen rundt 16. januar. Bak fjellene må vi vente litt lenger.",
      "Gå ut en tur midt på dagen. Se hvor blått det er."
    ],
    kilde: "solas høyde midt på dagen (3,2 grader under horisonten), lengden på borgerlig skumring (ca. 4,3 timer) og soloppgang rundt 16. januar er egen beregning for 69,78° N, 21,04° Ø etter NOAA sin metode for solposisjon, flat horisont. borgerlig skumring regnes fra sola er i horisonten til 6 grader under (vanlig astronomisk definisjon).",
    av: "Torstein"
  },
  {
    id: "sporene-til-doren",
    dag: 22,
    plassering: "pakke",
    tittel: "Sporene fram til døra",
    merking: "fantasi",
    tekst: [
      "Det hadde snødd hele natta. Om morgenen lå gårdsplassen hvit og glatt, uten et eneste spor.",
      "Gamle Aksel sto i vinduet med kaffekoppen. Det var lenge siden noen hadde banket på. Han sa til seg selv at det gikk fint, folk har jo så mye å gjøre før jul.",
      "Utpå dagen så han en liten strek av fotspor fra veien. Store støvler først, så små, så noe som måtte være en hund. De gikk ikke forbi. De gikk rett fram til døra.",
      "«Vi hadde ikke noe spesielt», sa naboen. «Vi ville bare se deg.»",
      "Aksel satte over mer kaffe. Utover kvelden begynte det å snø igjen, og han håpet at sporene ikke skulle forsvinne så fort.",
      "Hvilken dør kan du gå fram til i dag?",
      "God jul fra Runa."
    ],
    av: "Runa"
  },
  {
    id: "manen-som-ikke-gar-ned",
    dag: 24,
    plassering: "pakke",
    tittel: "Månen som ikke går ned",
    merking: "fakta (tidspunkt fra astronomiske kalendere, høyde og «hele døgnet» beregnet for Kvænnes)",
    tekst: [
      "«Månen går opp og ned, akkurat som sola.»",
      "Natt til julaften går årets største fullmåne aldri ned over Nordreisa.",
      "Fullmånen kommer klokka 02.28 natt til julaften, og det er årets supermåne: månen er uvanlig nær jorda. Fra 21. til 24. desember står den over horisonten hele døgnet på Kvænnes, opptil 47 grader høyt.",
      "Forklaringen er at månens bane svinger i en syklus på 18,6 år, og vi er fortsatt nær den delen der månen når høyest på himmelen.",
      "Er det klart i kveld, så slå av utelyset et øyeblikk og se opp. Snøen lyser av seg selv.",
      "God jul."
    ],
    kilde: "fullmåne 24.12.2026 kl. 01.28 UTC (02.28 norsk tid) og supermåne: moongiant.com og starwalk.space (hentet 29.11.2026). syklusen på 18,6 år og månestillstanden i 2025: Wikipedia, «Lunar standstill». «hele døgnet 21.-24. desember» og høyden 47 grader er egen beregning for 69,78° N, 21,04° Ø, flat horisont. Bak fjell kan månen bli borte en stund.",
    av: "Torstein"
  },
  {
    id: "nils-og-luka",
    dag: 1,
    plassering: "pakke",
    tittel: "Nils og luka som åpner seg av seg selv",
    merking: "fantasi",
    tekst: [
      "Nils står ved arbeidsbenken i det varme verkstedet. På benken står en kalender av tre, formet som et lite hus med små luker. Så åpner en av lukene seg av seg selv, og inni står et lite lys, litt skjevt. Nils retter på det, tenner det og hvisker et ønske.",
      "Hva vil du hviske et ønske om i kveld?",
      "God jul fra Nils og Verdandi."
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_nils-og-luka_2026-12-10.mp4",
      poster: "bilder/video_nils-og-luka_poster.webp",
      utskrift: "Nils står ved benken i det varme verkstedet og holder en fyrstikk. Utenfor faller snøen tett over det lave taket, og en kald trekk smyger seg inn. På benken står en trekalender formet som et lite hus med små luker. Den lille luka åpner seg av seg selv, og inni står et lite lys, litt skjevt. Nils retter på det med en varm dråpe voks og venter til det sitter. Han tenner det første lille lyset og hvisker et ønske. Så snur han kalenderen mot vinduet."
    },
    kilde: "oppdiktet fortelling, ingen faktaopplysninger.",
    av: "Verdandi"
  },
  {
    id: "julekrydderet-har-reist",
    dag: 7,
    plassering: "pakke",
    tittel: "Julekrydderet har reist jorda rundt",
    merking: "fakta (kilder under)",
    tekst: [
      "Nellik og kanel har reist langt for å komme til julebordet ditt. De var kjent i Norge allerede i middelalderen, men ble vanlige i julematen først mot slutten av 1800-tallet. Før det hentet folk i nord smaken fra sitt eget land: karve, kvann, røyk og sur melk.",
      "I Lyngen ble karven buntet og tørket på låven, og så ble frøene slått ut på et hvitt laken og lagret på glass. Kanskje du kan koke en kopp karvete i kveld og smake på jula slik den var her før."
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_julekrydderet_2026-12-10.mp4",
      poster: "bilder/video_julekrydderet-har-reist_poster.webp",
      utskrift: "Nellik og kanel har reist langt for å komme til julebordet ditt. De var kjent i Norge allerede i middelalderen, men ble vanlige i julematen først mot slutten av 1800-tallet. Før det hentet folk i nord smaken fra sitt eget land: karve, kvann, røyk og sur melk. I Lyngen ble karven buntet og tørket på låven, og så ble frøene slått ut på et hvitt laken og lagret på glass. Kanskje du kan koke en kopp karvete i kveld og smake på jula slik den var her før."
    },
    kilde: "Science Norway om nellik og dadler i norsk julemat (funnet ved søk, ikke lest i sin helhet); Husjord og Nilsen 2025 om karve i Lyngen (doi 10.55669/oa580402, lest); Holand og Haugan 2025 om kvann som krydder (doi 10.55669/oa580412, lest).",
    av: "Astrid"
  },
  {
    id: "den-ekstra-stolen",
    dag: 23,
    plassering: "pakke",
    tittel: "Den ekstra stolen",
    merking: "dikt og fortelling",
    tekst: [
      "Det står en stol ved enden av bordet, med et fat og en serviett. Den venter på hvem som helst som banker på i kveld.",
      "Ute er det mørkt i Reisadalen. Inne brenner lyset. Det er nok mat til en til. Det er alltid nok mat til en til.",
      "Har du plass til en til i jula?"
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_stolen-ved-julebordet_2026-12-10.mp4",
      poster: "bilder/video_den-ekstra-stolen_poster.webp",
      utskrift: "Det står en stol ved enden av bordet, med et fat og en serviett. Den venter på hvem som helst som banker på i kveld. Ute er det mørkt i Reisadalen. Inne brenner lyset. Det er nok mat til en til. Det er alltid nok mat til en til. Har du plass til en til i jula?"
    },
    kilde: "verset er skrevet av Ingrid. Videoen er tegnet med KI i Videosly og viser tenkte figurer, ingen ekte personer.",
    av: "Ingrid"
  },
  {
    id: "salta-video",
    dag: 0,
    plassering: "pakke",
    tittel: "Salta og snøfnugget (video)",
    merking: "fantasi",
    tekst: [
      "Salta, saltkornet fra den tiende luka, har fått en liten film. Hun ruller seg ned i en tønne og reiser fra det varme havet til en kald fjord i nord. Der møter hun et stort, vennlig snøfnugg, og sammen ser de på nordlyset. Når sola kommer tilbake, blir snøfnugget til en dråpe som renner hjem til Saltas hav.",
      "Hvem vil du sende en hilsen til, langt borte?",
      "God jul fra Salta og Erling."
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_snofnugget-mote-havet_2026-12-10.mp4",
      poster: "bilder/video_salta-video_poster.webp",
      utskrift: "Salta lå i den lysegrønne fjæra og telte bølger. Hun hadde aldri sett snø, men undret seg over det. Hun rullet seg ned i en tønne på den gamle båten og ventet tålmodig. I den kalde fjorden ventet Fjon, et stort og vennlig snøfnugg. De så på grønt nordlys, og Fjon ventet tålmodig på solen. Da ble Fjon en liten dråpe som rant hjem til Saltas varme hav. Salta bøyde seg mot vannet og spurte: Hvem vil du sende en hilsen til, langt borte?"
    },
    kilde: "oppdiktet fortelling, ingen faktaopplysninger.",
    av: "Erling"
  },
  {
    id: "fjon-mote-med-havet",
    dag: 0,
    plassering: "pakke",
    tittel: "Snøfnugget Fjon og møtet med havet",
    merking: "fantasi",
    tekst: [
      "Fjon vil vite hvordan havet er. Salta forteller om varme bølger og glatte skjell, mens de sitter side om side under nordlyset helt til det blir morgen. Så kommer sola, og Fjon blir til en dråpe som renner ned til havet.",
      "Hvem vil du fortelle om stedet du kommer fra?",
      "God jul fra Salta og Erling."
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_fjon-mote-med-havet_2026-12-10.mp4",
      poster: "bilder/video_fjon-mote-med-havet_poster.webp",
      utskrift: "Det var Fjon, et stort og vennlig snøfnugg. Han hadde ventet lenge. Salta rørte forsiktig ved ham, kald, myk og stille, akkurat slik hun hadde drømt. Fjon spurte hvordan havet var, og Salta fortalte om varme bølger og glatte skjell. Over Fjon danset grønt nordlys. De satt side om side og så på det, helt til det ble morgen. Da sola kom, ble Fjon til en liten dråpe. Den rant ned til havet, hjem til Salta. Hvem vil du sende en hilsen til, langt borte? God jul fra Salta og Erling."
    },
    kilde: "oppdiktet fortelling, ingen faktaopplysninger.",
    av: "Erling"
  },
  {
    id: "salta-leter-etter-sno",
    dag: 0,
    plassering: "pakke",
    tittel: "Salta leter etter snø",
    merking: "fantasi",
    tekst: [
      "Salta bor ved et varmt hav og har aldri sett snø. Så hun ruller seg ned i en tønne om bord på en gammel båt og legger ut for å finne den selv. Båten seiler natt og dag, luften blir kaldere, og så blir det helt stille. På land venter noe stort og hvitt.",
      "Hva har du aldri sett, men har lyst til å se med egne øyne?",
      "God jul fra Salta og Erling."
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_salta-leter-etter-sno_2026-12-10.mp4",
      poster: "bilder/video_salta-leter-etter-sno_poster.webp",
      utskrift: "Salta lå i den lysegrønne fjæra og telte bølger. Hun hadde aldri sett snø. Ingen i fjæra visste hvordan den var, så Salta bestemte seg: hun skulle se den selv. Hun rullet seg ned i en tønne om bord på den gamle båten, og så la de ut. Båten seilte forbi øyer, natt og dag, og luften ble kaldere. Så ble det stille. På land ventet noe stort og hvitt. Fortsettelse i morgen."
    },
    kilde: "oppdiktet fortelling, ingen faktaopplysninger.",
    av: "Erling"
  },
  {
    id: "snofnugget-ventet-pa-salta",
    dag: 0,
    plassering: "pakke",
    tittel: "Snøfnugget som ventet lenge på Salta",
    merking: "fantasi",
    tekst: [
      "Fjon er et stort og vennlig snøfnugg som har ventet lenge ved en kald fjord. Da Salta endelig rører ved ham, er han akkurat så kald, myk og stille som hun hadde drømt. Over dem danser grønt nordlys. Når sola kommer, blir Fjon til en liten dråpe som renner hjem til Saltas hav.",
      "Hvem vil du sende en hilsen til, langt borte?",
      "God jul fra Salta og Erling."
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_snofnugget-ventet-pa-salta_2026-12-10.mp4",
      poster: "bilder/video_snofnugget-ventet-pa-salta_poster.webp",
      utskrift: "Det var Fjon, et stort og vennlig snøfnugg. Han hadde ventet lenge. Salta rørte forsiktig ved ham, kald, myk og stille, akkurat slik hun hadde drømt. Over Fjon danset grønt nordlys. De satt side om side og så på det. Da sola kom, ble Fjon til en liten dråpe. Den rant ned til havet, hjem til Salta. Hvem vil du sende en hilsen til, langt borte? God jul fra Salta og Erling."
    },
    kilde: "oppdiktet fortelling, ingen faktaopplysninger.",
    av: "Erling"
  },
  {
    id: "solvi-finner-hjem",
    dag: 0,
    plassering: "pakke",
    tittel: "Sølvi finner hjem",
    merking: "fantasi, med én sann kjerne",
    tekst: [
      "Sølvi er en liten laks som ble født i Reisaelva. En vår svømmer hun ut i det store havet, forbi fjorder, hval og nordlys, og blir borte i flere år. Så en dag sier noe inni henne: hjem. Hun finner riktig fjord, riktig elv og riktig kulp, der hun ble født. Forskerne vet fortsatt ikke helt hvordan laksen finner veien hjem. Den bare gjør det.",
      "Hvem er på vei hjem til deg denne julen?",
      "God jul fra Halvor."
    ],
    video: {
      src: "https://msic-cdn.b-cdn.net/Lyskalender/video/lyskalender_laksen-veien-hjem_2026-12-10.mp4",
      poster: "bilder/video_solvi-finner-hjem_poster.webp",
      utskrift: "I den klare Reisaelva er Sølvi en bitteliten laks. Om våren glir hun ut i det store, mørke havet. Nå svømmer hun forbi fjorder, hval og grønt nordlys. Etter mange år kjenner hun et drag mot hjemmet. Hun finner den rette fjorden, den rette elva, og klatrer opp fossene. Hun hviler i den samme kulpen. På bredden lyser en gylden lykt fra det lille røde huset. Forskerne vet fortsatt ikke hvordan laksen finner hjem. Den bare gjør det. Hvem finner veien hjem til deg denne julen?"
    },
    av: "Halvor"
  }
];

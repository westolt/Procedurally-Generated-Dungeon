## Viikkoraportti 6

Käytetty tuntimäärä: 18h

## Mitä olen tehnyt tällä viikolla?

Korjasin koodia vertaisarvioinnista saamani palautteen perusteella. Muutin hieman A*-algoritmia, jotta sitä voidaan käyttää myös pelaajan liikkumiseen. Tein lisäksi visuaalisia parannuksia, joiden avulla A* -algoritmin toimintaa on helpompi havainnoida. Lisäsin myös testejä.

Tehty sunnuntaina (6.12): Lisäsin oktiilietäisyyden heuristiikaksi pelaajan kulkemiseen.

## Miten ohjelma on edistynyt?

Sain vertaisarvioinnissani palautetta, että huoneiden sijoittelu voi jäädä ikuiseen silmukkaan, jos kartalla ei ole tilaa kaikille huoneille. Lisäsin huoneiden asetteluun maxAttempts muuttujan. Jos huonetta ei saada sijoitettua sallittujen yritysten aikana, koko kartta generoidaan uudelleen.

Palautteessa huomattiin myös, että Bowyer-Watson algoritmi voi palauttaa tyhjän triangulaation, mutta ohjelma jatkaa silti toimintaansa. Tällöin kartalle muodostuu huoneita ilman niitä yhdistäviä polkuja. Korjasin ehtolauseita niin, että kartan generointi aloitetaan alusta, jos Bowyer-Watson- tai Primin algoritmi epäonnistuu.

Muutin myös pelaajan liikkumista niin, että se käyttää nyt A*-algoritmia. Kun kartasta klikataan jotakin kohtaa, pelaaja liikkuu automaattisesti kohti klikattua sijaintia. Mielestäni tämä on hyvä lisäys, sillä nyt A*-algoritmin toimivuutta voi tarkastella käytännössä myös silloin, kun kartalla on esteitä, joiden läpi ei voi kulkea.

Viikolla kolme kerroit, että jos ruudukkokartalla voidaan liikkua kahdeksaan suuntaan, sopiva heuristiikka A*-algoritmille olisi oktaalietäisyys. Yritin ottaa tämän käyttöön heti, kun sain pelaajan liikkumisen toteutettua A*-algoritmilla, mutta en saanut sitä toimimaan, koska pelihahmo alkoi oikaista reittejä kulmien läpi. Ajattelin silloin, ettei muutos ole kovin suuri, varsinkaan kun huoneet ovat melko pieniä, joten pidin pelaajan liikkumisen vain vaaka- ja pystysuuntaisena.

Sunnuntaiaamuna peliä testaillessani tajusin, että kulmien läpi oikaisun voi estää tarkistamalla diagonaalisen naapuriruudun vain silloin, kun myös molemmat sen viereiset vaaka- ja pystysuuntaiset ruudut ovat kuljettavissa. Tämä ratkaisu toimi hyvin, mutta se ei vielä ratkaissut kaikkea. Huomasin, että pelihahmo saattoi joskus ottaa huoneessa ylimääräisen sivuaskeleen, vaikka suora diagonaalinen reitti olisi ollut loogisempi. Tajusin, että käytin diagonaaliselle liikkumiselle samaa kustannusta kuin vaaka- ja pystysuuntaiselle liikkumiselle. Korjasin tämän antamalla diagonaaliselle askeleelle kustannukseksi √2 ja muille askeleille kustannukseksi 1. Tämän jälkeen pelaajan liikkuminen toteutui haluamallani tavalla, ja otin samalla käyttöön oktaalietäisyyden heuristiikkana.

Lisäsin myös pari visuaalista ominaisuutta:

- Ruutu, jonka päällä hiiri on, muuttuu hieman haaleammaksi.
- Klikattu maaliruutu muuttuu vihreäksi.

Mielestäni nämä ovat perusteltuja lisäyksiä, sillä ne helpottavat liikkumisen seuraamista. Käyttäjä näkee, mitä ruutua on klikkaamassa, ja tietää myös, mikä on valittu maaliruutu. Vihreä väri auttaa tunnistamaan maaliruudun myös silloin, kun se poistuu hetkellisesti näkyvistä reitin kiertäessä esteitä.

Lisäsin myös generateDungeonMap funktiolle parametrin testRooms, jonka avulla luolaston voi luoda manuaalisesti määritellyillä huoneiden koordinaateilla. Tämä helpottaa testaamista. Lisäsin muun muassa seuraavia testejä:

- Kartan generointi aloitetaan uudelleen, jos huoneita ei saada sijoitettua sallittujen yritysten aikana (dungeon.test.ts).
- Testataan, etteivät huoneet mene päällekkäin (dugenon.test.ts).
- Testataan kahdeksalla huoneella, että Bowyer-Watson algoritmi noudattaa Delaunay triangulaation ehtoa: kolmioiden ympärysympyröiden sisällä ei ole muita huoneiden keskipisteitä (bowyerWatson.test.ts).
- A* löytää reitin pelaajan liikkumista varten ja palauttaa undefined, jos maali ei ole kuljettavalla alueella (aStar.test.ts).
- Lisäsin integraatiotestin, jossa generateDungeonMap() funktiolle annetaan manuaalisesti huoneiden koordinaatit. Testissä luodaan kartta Bowyer-Watson-, Prim- ja A*-algoritmien avulla. Lisäksi tarkistetaan, että kahden huoneen väliltä löydetty reitti on kuljettavissa (integrationTest.test.ts).

## Mitä opin tällä viikolla?

Eniten opin tällä viikolla testaamisesta. Mielestäni mahdollisuus käyttää manuaalisia koordinaatteja oli tarpeellinen lisäys testaamisen kannalta, varsinkin kun päätin, etten ota kurssin aikana projektiin mukaan siemenlukua.

Opin myös, miten konsolin lokituksia voi hyödyntää testeissä esimerkiksi näin:

```
vi.spyOn(console, "log")
```

Käyn tässä samalla Johdatus tekoälyyn kurssia ja olen tenttiä varten kertaillut A*-algoritmia enemmän. Tämän projektin kautta olen saanut havainnollistettua algoritmin toimintaa itselleni entistä paremmin. Kun kävin nyt samalla myös omaa algoritmitoteutustani tarkemmin läpi, sain mielestäni paranneltua sen toimintaa jonkin verran.

Tein manuaalisesti erilaisia luolastoja ja kokeilin huvikseni, miten liikkuminen toteutuu eri heuristiikoilla. Rehellisesti sanottuna en kuitenkaan huomannut omissa kokeiluissani Manhattan- ja oktaalietäisyyden välillä eroa lopullisissa reiteissä. Ymmärrän kuitenkin, että A*-algoritmin optimaalisen toiminnan kannalta heuristiikka ei saa yliarvioida jäljellä olevan reitin kustannusta. Tiedostan siis, ettei Manhattan-etäisyys ole pelaajan liikkumiseen sopiva heuristiikka.

## Mikä jäi epäselväksi tai tuottanut vaikeuksia?

Ei epäselvyyksiä.

## Mitä teen seuraavaksi?

Minun piti tehdä O-analyysi jo tällä viikolla, mutta en ehtinyt. Se jää siis ensi viikkoon. Onneksi loppupalautukseen on vielä pari viikkoa aikaa.

Korjaan, jos toisessa vertaisarvioinnissa ilmenee jotain korjattavaa, mutta muuten keskityn vain O-analyysiin ja dokumentaation viimeistelyyn.

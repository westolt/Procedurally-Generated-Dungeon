## Viikkoraportti 6

Käytetty tuntimäärä: 15h

## Mitä olen tehnyt tällä viikolla?

Korjasin koodia vertaisarvioinnista saamani palautteen perusteella. Muutin hieman A*-algoritmia, jotta sitä voidaan käyttää myös pelaajan liikkumiseen. Tein lisäksi visuaalisia parannuksia, joiden avulla A* -algoritmin toimintaa on helpompi havainnoida. Lisäsin myös testejä.

## Miten ohjelma on edistynyt?

Sain vertaisarvioinnissani palautetta, että huoneiden sijoittelu voi jäädä ikuiseen silmukkaan, jos kartalla ei ole tilaa kaikille huoneille. Lisäsin huoneiden asetteluun maxAttempts muuttujan. Jos huonetta ei saada sijoitettua sallittujen yritysten aikana, koko kartta generoidaan uudelleen.

Palautteessa huomattiin myös, että Bowyer-Watson algoritmi voi palauttaa tyhjän triangulaation, mutta ohjelma jatkaa silti toimintaansa. Tällöin kartalle muodostuu huoneita ilman niitä yhdistäviä polkuja. Korjasin ehtolauseita niin, että kartan generointi aloitetaan alusta, jos Bowyer-Watson- tai Primin algoritmi epäonnistuu.

Muutin myös pelaajan liikkumista niin, että se käyttää nyt A*-algoritmia. Kun kartasta klikataan jotakin kohtaa, pelaaja liikkuu automaattisesti kohti klikattua sijaintia. Mielestäni tämä on hyvä lisäys, sillä nyt A*-algoritmin toimivuutta voi tarkastella käytännössä myös silloin, kun kartalla on esteitä, joiden läpi ei voi kulkea.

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

## Mikä jäi epäselväksi tai tuottanut vaikeuksia?

Ei epäselvyyksiä.

## Mitä teen seuraavaksi?

Minun piti tehdä O-analyysi jo tällä viikolla, mutta en ehtinyt. Se jää siis ensi viikkoon. Onneksi loppupalautukseen on vielä pari viikkoa aikaa.

Korjaan, jos toisessa vertaisarvioinnissa ilmenee jotain korjattavaa, mutta muuten keskityn vain O-analyysiin ja dokumentaation viimeistelyyn.

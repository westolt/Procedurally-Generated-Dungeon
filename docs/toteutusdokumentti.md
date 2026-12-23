## Ohjelman yleisrakenne

Ohjelma käynnistyy index.html tiedostosta, joka lataa index.ts tiedoston. Index.ts tiedostossa alustetaan PixiJS-sovellus, jossa tapahtuu varsinainen grafiikan piirtäminen. Index.ts tiedostosta kutsutaan generateDungeonMap funktiota, joka hoitaa luolaston generoinnin. GenerateDungeonMap sijaitsee dungeon.ts tiedostossa algorithms kansiossa, jossa sijaitsevat myös muut algoritmit.

Käytännössä dungeon.ts toimii luolaston generoinnin pääohjaajana. Se kutsuu muita algoritmeja oikeassa järjestyksessä, kerää niiltä tarvittavan datan ja säilyttää varsinaisen luolaston kartan. Lopuksi se palauttaa valmiin kartan index.ts tiedostolle, joka piirtää sen pelaajalle graafiseksi näkymäksi.

Algoritmeilla on omia apufunktioita, joita ne tarvitsevat toimiakseen. Mielestäni on selkeämpää, että tarvittavat apufunktiot ovat algoritmin kanssa samassa tiedostossa, jotta projektin rakennetta on helpompi tutkia. Tästä poikkeuksena on helpers kansiossa oleva minHeap-tietorakenne, jota käytetään sekä Primin että A*-algoritmissa lyhyimpien reittien löytämiseen.

Ensiksi generateDungeonMap luo 20x20-kokoisen kartan, joka koostuu pelkistä nollista. Tämän jälkeen se lisää kartalle satunnaisiin paikkoihin 3x3-kokoisia huoneita, jotka koostuvat ykkösistä. Huom! 0 = pelaaja ei voi liikkua kyseisellä alueella ja 1 = pelaaja voi liikkua kyseisellä alueella. Huoneiden keskipisteiden koordinaatit tallennetaan pointList-nimiseen Map-tietorakenteeseen, josta muut algoritmit saavat tarvitsemansa koordinaatit.

Kun kartta on alustettu ja huoneet lisätty, siirrytään tekemään Delaunay-triangulaatiota huoneiden keskipisteitä käyttäen ja Bowyer-Watson algoritmia hyödyntäen. Triangulaatio muodostaa kolmioverkon huoneiden keskipisteistä ja määrittelee, mitkä huoneet ovat yhteydessä toisiinsa mahdollisina naapureina. Tätä verkkoa käytetään pohjana huoneiden välisten yhteyksien luomisessa.

Pelkästään triangulaation avulla voisimme jo tehdä toimivan kartan. Jotta kartasta tulisi mielenkiintoisempi, muodostan triangulaation verkosta vielä virittävän puun Primin algoritmilla. Tämä tarkoittaa, että kaikki huoneet yhdistetään toisiinsa ilman, että yhteyksistä muodostuu syklejä. Näin kartan yhteyksistä tulee puumaiset, jolloin osa käytävistä voi päättyä umpikujaan.

Nyt kun huoneiden väliset yhteydet on määritelty halutulla tavalla, voidaan siirtyä varsinaiseen polkujen luomiseen A*-algoritmilla. Algoritmin tehtävänä on löytää lyhin mahdollinen reitti kahden huoneen välillä ja muuttaa tämä reitti kartalla nollista ykkösiksi, jotta pelaaja voi kulkea sitä pitkin.

Lopputuloksena on valmis luolaston kartta, joka palautetaan index.ts tiedostolle piirrettäväksi. Tämän jälkeen index.ts huolehtii myös pelaajan luomisesta ja liikuttamisesta kartalla.

Olen lähinnä keskittynyt projektin ydinalgoritmien testaamiseen: Bowyer-Watson, Primin ja A*-algoritmiin. Bowyer-Watson algoritmissa oli useampia eri kaavoja testattavana, joten tein niille oman testitiedoston.

## Saavutetut aika- ja tilavaativuudet

Seuraavat aikavaativuudet kuvaavat algoritmien toteutuksia pahimman tapauksen näkökulmasta. Map- ja Set-tietorakenteiden operaatiot oletetaan keskimäärin vakioaikaisiksi.

### Bowyer-Watson:

Merkitään n:llä triangulaatioon lisättävien pisteiden määrää.

Bowyer-Watson-algoritmi käy pisteet läpi yksi kerrallaan ja etsii jokaisen pisteen lisäyksen yhteydessä triangulaatiosta huonot kolmiot. Kolmioiden määrä kasvaa lineaarisesti pisteiden määrän mukaan, joten yhden pisteen lisäyksen yhteydessä triangulaation läpikäynti vaatii O(n) aikaa.

Huonojen kolmioiden reunojen muodostamisessa vertaillaan kolmioiden sivuja sisäkkäisillä silmukoilla. Pahimmassa tapauksessa tämä vaatii O(n²) aikaa yhtä lisättävää pistettä kohden.

Koska pisteitä lisätään n kappaletta, algoritmin kokonaisaikavaativuus on O(n³).

Algoritmin tilavaativuus on O(n), sillä pisteiden, kolmioiden ja väliaikaisten tietorakenteiden määrä kasvaa lineaarisesti pisteiden määrän mukaan.

### Primin algoritmi

Merkitään n:llä huoneiden keskipisteiden määrää ja t:llä triangulaation kolmioiden määrää.

Primin toteutuksessa naapurit etsitään käymällä kaikki triangulaation kolmiot läpi jokaisen käsiteltävän pisteen kohdalla. Tämän vaiheen aikavaativuus on O(nt). Triangulaation kolmioiden määrä on O(n), joten naapureiden etsimiseen kuluu yhteensä O(n²) aikaa.

Särmien käsittelyssä käytetään MinHeap-kekoa, jonka lisäys- ja poistotoiminnot vaativat O(log n) aikaa. Koska särmien määrä on lineaarinen pisteiden määrään nähden, keon operaatioiden kokonaisaikavaativuus on O(n log n).

Näin ollen algoritmin kokonaisaikavaativuus on O(n²).

Tilavaativuus on O(n), sillä triangulaation, keon, vierailtujen pisteiden ja muodostettavan virittävän puun tallentamiseen tarvitaan lineaarisesti tilaa pisteiden määrän mukaan.

### A*

A*-algoritmin toteutuksessa käytetään MinHeap-keon lisäksi Map- ja Array-tietorakenteita. Merkitään n:llä käsiteltävien ruutujen määrää.

Algoritmin heuristiikkafunktiot Manhattan- ja oktaalietäisyys sekä naapureiden etsiminen ovat vakioaikaisia, sillä jokaisella ruudulla on enintään kahdeksan naapuria.

A*-algoritmi käsittelee ruutuja pienimmän arvioidun kustannuksen mukaisessa järjestyksessä. Jos ruudulle löydetään aiempaa lyhyempi reitti, sen tiedot päivitetään ja ruutu lisätään uudelleen kekoon. Tällöin keossa mahdollisesti oleva vanha tieto ohitetaan, kun sitä käsitellään. Koska keon operaatiot vaativat O(log n) aikaa ja jokaisella ruudulla on enintään kahdeksan naapuria, algoritmin kokonaisaikavaativuus on O(n log n).

Löydetyn reitin muodostaminen vaatii enintään O(n) aikaa.

Tilavaativuus on O(n), sillä algoritmin käyttämät tietorakenteet ja muodostettava reitti kasvavat käsiteltävien ruutujen määrän mukaan.

## Suorituskyky- ja O-analyysivertailu

Algoritmien suorituskykyä mitattiin Vitestillä. Jokainen testi suoritettiin 100 kertaa samoilla syötteillä, minkä jälkeen suoritusaikojen keskiarvot laskettiin.

| Algoritmi                    | Keskimääräinen suoritusaika |
| ---------------------------- | --------------------------- |
| Bowyer-Watson (10 pistettä)  | 0.15042 ms                  |
| Prim (10 pistettä)           | 0.03245 ms                  |
| Bowyer-Watson (100 pistettä) | 1.56455 ms                  |
| Prim (100 pistettä)          | 0.53389 ms                  |
| A* (Manhattan)               | 0.07991 ms                  |
| A* (Octile)                  | 0.19187 ms                  |

Bowyer-Watson- ja Prim-algoritmien suoritusaika kasvoi pisteiden määrän kasvaessa. Pisteiden määrän kasvaessa kymmenestä sataan Bowyer-Watsonin suoritusaika kasvoi noin 10-kertaiseksi ja Primin noin 16-kertaiseksi.

Tulokset eivät suoraan vastaa algoritmien teoreettisia pahimman tapauksen aikavaativuuksia, sillä mittaukset perustuvat rajallisiin syötekokoihin.

A*-algoritmin mittauksissa oktaalietäisyyttä käyttävä toteutus oli Manhattan-etäisyyttä käyttävää toteutusta hitaampi. Toteutukset käyttävät kuitenkin erilaista liikkumisympäristöä: Manhattan-versio sallii vain pysty- ja vaakasuuntaisen liikkumisen, kun taas oktaaliversio sallii myös diagonaalisen liikkumisen. Tämän vuoksi suoritusaikoja ei voida pitää täysin vertailukelpoisina.

Kaikkien algoritmien mittaustulokset osoittavat, että niiden suorituskyky on riittävä projektissa käytetyillä ruudukon ja huoneiden määrillä.

## Työn mahdolliset puutteet ja parannusehdotukset

Projektissa voisi hyödyntää siemenlukua satunnaislukujen generoinnissa. Tällöin samaa siemenlukua käyttämällä voitaisiin toistaa sama luolaston generointi. Tämä helpottaisi erityisesti algoritmien testaamista ja mahdollisten virheiden löytämistä.

## Laajojen kielimallien käyttö

Käytin ChatGPT:tä yhden Bowyer-Watson algoritmiin liittyvän bugin löytämiseen. Tästä kerron tarkemmin viikkoraportissa 3. Olen myös pyytänyt ChatGPT:tä arvioimaan joitakin testejäni ja tehnyt korjauksia, jos olen kokenut ne tarpeellisiksi.

Lisäksi olen käyttänyt ChatGPT:tä dokumentaation oikeinkirjoituksen ja kapulakielisyyden tarkistamiseen. Jos en ole keksinyt riittävän kuvaavaa nimeä funktiolle tai parametrille, olen kysynyt ChatGPT:ltä ehdotuksia. Joskus olen unohtanut TypeScriptin syntaksia tai jonkin toiminnallisuuden toteutustavan, olen virkistänyt muistiani googlettamalla. Usein selaimen oma tekoäly on antanut tarpeeksi hyvät ohjeet, jotta olen osannut jatkaa koodaamista.

Muuten olen suunnitellut projektin, kirjoittanut koodin ja ratkaissut ongelmat itse.

## Lähteet

- [Delaunay triangulaatio](https://en.wikipedia.org/wiki/Delaunay_triangulation)
- [Bowyer-Watson](https://en.wikipedia.org/wiki/Bowyer%E2%80%93Watson_algorithm)
- [Primin algoritmi](https://en.wikipedia.org/wiki/Prim's_algorithm)
- [Primin algoritmi Youtube video](https://www.youtube.com/watch?v=cplfcGZmX7I)
- [A*](https://en.wikipedia.org/wiki/A*_search_algorithm)
- [A* Youtube video](https://www.youtube.com/watch?v=-L-WgKMFuhE)
- [Ristitulon kaava (pisteen sijainnin määrittäminen suoran suhteen)](https://math.stackexchange.com/questions/274712/calculate-on-which-side-of-a-straight-line-is-a-given-point-located)

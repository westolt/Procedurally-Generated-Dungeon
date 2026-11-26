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

Teen myöhemmin

## Suorituskyky- ja O-analyysivertailu (mikäli sopii työn aiheeseen)

Teen myöhemmin

## Työn mahdolliset puutteet ja parannusehdotukset

Tutkin kurssin loppupuolella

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

## Viikkoraportti 3

Käytetty tuntimäärä: 36h

## Mitä olen tehnyt tällä viikolla?

Alkuviikosta korjasin Bowyer-Watson algoritmia ja tein sille sekä sen apufunktioille testejä. Opiskelin A*-algoritmia ja Primin algoritmia lukemalla niiden Wikipedia artikkeleita sekä katsomalla niihin liittyviä YouTube viedoita.

Sain valmiiksi sekä A*-algoritmin että Primin algoritmin. En ole kuitenkaan vielä ehtinyt tehdä niille testejä tai dokumentoida niitä.

## Miten ohjelma on edistynyt?

Viime viikolla Bowyer-Watson algoritmi ei toiminut aivan odotetusti kaikissa tilanteissa. Mainitsin viime viikon raportissa näin: "Joskus yksi piste jää jostain syystä kokonaan huomioimatta, ja joskus kolmiot leikkaavat toisiaan." Kokeilin algoritmia useita kertoja, enkä enää huomannut, että kolmiot olisivat leikanneet toisiaan. Jos näin kävi, se johtui omasta virheestäni, joten en ole vielä tehnyt tätä varten testejä. Ajattelin kuitenkin tehdä niitäkin myöhemmin.

Pidin tärkeimpänä ongelmana sitä, että jokin piste jäi kokonaan huomioimatta triangulaatiossa, joten käytin tämän ongelman selvittämiseen enemmän aikaa. Ongelma ilmeni erityisesti tilanteessa, jossa huoneita oli neljä ja niiden keskipisteet olivat asettuneet niin, että kolme pistettä muodostivat kolmion ja neljäs piste sijaitsi tämän kolmion sisällä. Tällöin triangulaatio muodostui virheellisesti niin, että yksi piste jäi kokonaan ulkopuolelle.

Bowyer–Watson algoritmissa uuden pisteen lisääminen perustuu siihen, että etsitään kolmiot, joiden ympärysympyrän sisällä uusi piste sijaitsee. Tämän perusteella epäilin, että ongelma liittyi ympärysympyröiden muodostumiseen ja superkolmion kokoon. Ratkaisin ongelman kasvattamalla superkolmion kokoa kaksinkertaiseksi. Tämän muutoksen jälkeen algoritmi on toiminut odotetusti myös aiemmin ongelmallisissa tapauksissa.

Huomasin testatessani uuden ongelman. Delaunay-triangulaatiossa sääntönä on, että kolmion ympärysympyrän sisällä ei saa olla muita pisteitä kuin kolmion omat kärkipisteet. Algoritmini ei läpäissyt kaikkia tekemiäni testejä, joten tätäkin piti tutkia tarkemmin. En kuitenkaan onnistunut itse löytämään ongelman syytä, joten kysyin ChatGPTä, mikä koodissa oli vikana. Ongelma liittyi ilmeisesti liukulukujen tarkkuuteen, sillä tietokone ei pysty aina esittämään desimaalilukuja tarkasti. Tämän vuoksi isInsideCircumcircle funktioon piti lisätä epsilon arvo, jotta rajatapauksia ei tulkittaisi virheellisesti. Tämän jälkeen testit menivät läpi.

Kun Bowyer Watson algoritmi alkoi toimia, aloin tekemään A*-algoritmia. Aiheen ymmärtämiseksi [tämä video](https://www.youtube.com/watch?v=-L-WgKMFuhE) oli hyödyllisin. Algoritmin toteuttaminen oli melko suoraviivaista, kun sain min-heap tietorakenteen tehtyä. Käytin jälleen mallina A*-algoritmin Wikipedia sivun pseudokoodia, ja koodini onkin rakenteeltaan melko samanlainen sen kanssa. Merkittävin ero on se, että tentativeGCost-arvoon lisäsin tarkasteltavan pisteen naapurin g-kustannuksen lisäksi vain +1 eli siirtymisestä pisteestä naapuriin aiheutuvan kustannuksen. En koe, että algoritmini tarvitsee tähän mitään erikoisempaa siirtymäkustannusta.

Lisäksi, kun algoritmi tarkastelee nykyisen pisteen seuraavia mahdollisia siirtymäkohtia eli naapureita, se tutkii vain pisteen ylä-, ala-, vasemmalla ja oikealla puolella olevat ruudut. En halua, että algoritmi luo diagonaalisia reittejä, sillä tällöin reitti voisi kulkea sellaisten ruutujen välillä, jotka yhdistyvät toisiinsa vain kulmista. Pelaaja ei tällöin pystyisi kulkemaan reittiä pitkin.

Katsoin tämän lyhyen videon [Primin algoritmista](https://www.youtube.com/watch?v=cplfcGZmX7I), ja se kuulosti sen verran selkeältä, etten tukeutunut juurikaan Wikipediaan tällä kertaa. Refaktoroin koodia siten, että siirsin min-heap tietorakenteen ja pisteiden välisen etäisyyden laskevan funktion erikseen helper-kansioon, koska käytän niitä sekä A*- että Primin algoritmissa.

Lisäsin myös sen, että pelaaja luodaan nyt satunnaisesti jonkin huoneen keskelle. Olen kokeillut ohjelmaa useasti, ja ainakin normaalissa käytössä se toimii odotetulla tavalla. Omasta mielestäni ohjelman päätoiminnot ovat nyt valmiita ja sitä pystyy hyvin kokeilemaan.

## Mitä opin tällä viikolla?

Opin, miten A* ja Primin algoritmit käytännössä toimivat.

## Mikä jäi epäselväksi tai tuottanut vaikeuksia?

Ei suurempia haasteita.

## Mitä teen seuraavaksi?

Dokumentoin koodin ja teen kaikista algoritmeista perusteellisempia testejä. Korjaan myös mahdolliset testauksessa löytyvät virheet. Lisäksi teen testausdokumentin.

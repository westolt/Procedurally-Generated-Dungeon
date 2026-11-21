## Testatut algoritmit ja niiden toiminta

Toteutettu Vitestin avulla. Testeissä on testattu proseduraalisen luolaston luonnissa käytettävien algoritmien toimintaa erilaisilla ennalta määritellyillä syötteillä. Testit tarkistavat algoritmien palauttamia arvoja ja algoritmien toimintaa poikkeustilanteissa.

### Bowyer-Watson algoritmi (Delaunay triangulaatio)

- Pistejoukkojen triangulaatio 4 ja 8 pisteen syötteillä.
- Tilanne, jossa yksi piste sijaitsee muiden muodostaman kolmion sisällä.
- Lähes suoralla linjalla sijaitsevien pisteiden triangulaatio.
- Tilanne, jossa kaikki pisteet sijaitsevat samalla suoralla, jolloin algoritmin odotetaan palauttavan tyhjä triangulaatio.
- Kolmioita ympäröivät ympyrät sisältävät omat kärkipisteensä mutta eivät muita pisteitä.

### Bowyer-Watson algoritmin apufunktiot

- Super kolmion muodostaminen 20x20 kokoiselle luolastolle.
- Super kolmio sisältää kaikkien huoneiden keskipisteiden koordinaatit.
- Kolmion ympäryskeskipisteen ja säteiden laskeminen erilaisilla koordinaateilla.
- Kollineaaristen pisteiden käsittely.
- Testattu pisteen sijainnin tarkistaminen ympyrän sisäpuolella, reunalla, keskipisteessä ja ulkopuolella.

### Primin algoritmi (pienimmän virittävän puun muodostaminen)

- Pienimmän virittävän puun muodostaminen 3, 4 ja 10 pisteen syötteillä.
- Nljän pisteen tapauksessa muodostuu kolme ja kymmenen pisteen tapauksessa yhdeksän särmää.
- Tarkistettu, että kaikki pisteet yhdistyvät samaan verkkoon.
- Tarkistettu muodostuneen puun kokonaispainon vastaavan odotettua pienintä kokonaispainoa.
- Jos kolmiointi ei ole yhtenäinen -> algoritmi palauttaa undefined.

### A* algoritmi

- Manhattan-etäisyyden laskeminen eri koordinaattipareilla.
- Polun muodostaminen vaakasuunnassa sijaitsevien huoneiden välille.
- Polun muodostaminen pystysuunnassa sijaitsevien huoneiden välille.
- Polun muodostaminen vinottain sijaitsevien huoneiden välille.
- Tarkistettu, että algoritmi muuttaa reitin kohdalla olevat ruudut käytäviksi ja että alkuperäinen kartta säilyy muuttumattomana erillisessä vertailukartassa.

## Testien suorittaminen

```
npm run test
```

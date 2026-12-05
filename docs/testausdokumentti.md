## Testatut algoritmit ja niiden toiminta

Toteutettu Vitestin avulla. Testeissä on testattu proseduraalisen luolaston luonnissa käytettävien algoritmien toimintaa erilaisilla ennalta määritellyillä syötteillä. Testit tarkistavat algoritmien palauttamia arvoja ja algoritmien toimintaa poikkeustilanteissa.

### Bowyer-Watson algoritmi (Delaunay triangulaatio)

- Pistejoukkojen triangulaatio 4 ja 8 pisteen syötteillä.
- Tilanne, jossa yksi piste sijaitsee muiden muodostaman kolmion sisällä.
- Lähes suoralla linjalla sijaitsevien pisteiden triangulaatio.
- Tilanne, jossa kaikki pisteet sijaitsevat samalla suoralla, jolloin algoritmin odotetaan palauttavan tyhjä triangulaatio.
- Kolmioita ympäröivät ympyrät sisältävät omat kärkipisteensä mutta eivät muita pisteitä.

### Bowyer-Watson algoritmin apufunktiot

- Superkolmion muodostaminen 20x20 kokoiselle luolastolle.
- Superkolmio sisältää kaikkien huoneiden keskipisteiden koordinaatit.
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
- Pelaajan reitin etsiminen valmiiksi generoidussa kartassa.
- Tarkistettu, että pelaajan reitti kulkee ainoastaan kuljettavien ruutujen kautta.
- Testattu tilanne, jossa reittiä ei voida muodostaa.

## Luolaston generointi

- Tarkistettu, että luolaston kartan koko on 20x20 ja että kartalle muodostuu asetuksissa määritelty määrä huoneita.
- Tarkistettu, että huoneet eivät mene päällekkäin ja että niiden väliin jää vähintään yksi tyhjä ruutu.
- Testattu tilanne, jossa kaikkia huoneita ei saada sijoitettua kartalle, jolloin kartan generointi aloitetaan uudelleen.

## Integraatiotestaus

- Generoitu luolasto ennalta määritellyillä huoneiden sijainneilla.
- Tarkistettu, että A* algoritmi löytää reitin kahden huoneen välille generoidussa kartassa.
- Tarkistettu, että löydetty reitti alkaa ja päättyy oikeisiin koordinaatteihin ja kulkee vain kuljettavien ruutujen kautta.

## Testien suorittaminen

```
npm run test:coverage
```

### Yksikkötestauksen kattavuusraportti

Testitiedostoja: 6/6 läpäisty

Testejä: 46/46 läpäisty

| File            | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s |
| --------------- | ------- | -------- | ------- | ------- | ----------------- |
| All files       | 95.63   | 88.52    | 100     | 97.82   |
| aStar.ts        | 95.45   | 88.46    | 100     | 97.67   | 107               |
| bowyerWatson.ts | 95.12   | 88.88    | 100     | 98.68   | 136               |
| dungeon.ts      | 94.31   | 88.63    | 100     | 96.05   | 158,165,176       |
| prim.ts         | 100     | 87.5     | 100     | 100     | 66,99             |

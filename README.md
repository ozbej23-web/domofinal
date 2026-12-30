# DOMOFINAL spletna stran

Statična stran: HTML, Tailwind CSS in malo JavaScripta. Objavljena na https://ozbej23-web.github.io/domofinal/

## Urejanje in objava

1. Besedilo je v `src/index.template.html`, nastavitve so v `site.config.json`. Datoteke `index.html` ne urejajte ročno, ker jo sestavi skripta.
2. `npm install` (samo prvič), nato `npm run build`.
3. Potisnite na `main`. GitHub Pages stran objavi sam.

## Še za izpolniti

| Oznaka | Kje | Opomba |
|---|---|---|
| PHONE | `site.config.json` → `phone` | npr. `"041 123 456"`. Dokler je prazno, piše `0XX XXX XXX` in gumb vodi na kontakt. |
| YEARS | `site.config.json` → `years` | npr. `"15"`. Dokler je prazno, se izkušnje ne omenjajo. |
| FORM_ENDPOINT | `site.config.json` → `formEndpoint` | naslov obrazca Formspree. Dokler je prazno, obrazec odpre e-poštni program. Prenos fotografij zahteva plačljiv paket Formspree. |
| REVIEWS_URL | `site.config.json` → `reviewsUrl` | povezava do ocen. Dokler je prazno, gumb odpre iskanje podjetja v Google Zemljevidih. |
| Mnenja | `reviews.txt` | samo prave ocene, dobesedno. |
| Azbest | `site.config.json` → `asbestosPermitConfirmed` | `true` šele, ko je dovoljenje potrjeno. Do takrat je vsebina v HTML-komentarju in ni vidna. |
| Brezplačen ogled | besedilo strani | potrditi z lastnikom. |
| Fotografije | `images/original/` | glej spodaj. |
| Vidnost v Googlu | `site.config.json` → `visibleToGoogle` | `true` ob uradnem zagonu. |

## Fotografije izvedenih del

Dodajte jih v `images/original/` z imenom, ki se začne s kategorijo: `ostresje-`, `kritina-`, `ravna-`, `nadstresek-` ali `fasada-` (npr. `ostresje-1.jpg`).
Takoj ko je tam vsaj ena, galerija pokaže samo prave fotografije in simbolične izgine.
Za drsnik prej/potem dodajte par `pred-ime.jpg` in `po-ime.jpg`. Izvirniki se ne spreminjajo.

## Viri simboličnih fotografij

Vse so z Unsplash, [Unsplash License](https://unsplash.com/license) (brezplačna komercialna raba). Niso projekti podjetja DOMOFINAL.

| Datoteka v `images/stock/` | Vir (avtor je naveden na strani) |
|---|---|
| `krovca-kritina.jpg` | https://unsplash.com/photos/workers-installing-roof-tiles-on-a-new-building-OnwxQNEbPco |
| `ostresje-skelet.jpg` | https://unsplash.com/photos/a-house-under-construction-with-wooden-framing-kkdfOe0iRu8 |
| `ostresje-spirovci.jpg` | https://unsplash.com/photos/a-wooden-structure-with-a-sky-background-w6g9DqZUNkI |
| `ostresje-notranjost.jpg` | https://unsplash.com/photos/a-wooden-structure-under-construction-under-a-blue-sky-QtF2v8BP46I |
| `mansarda-tramovi.jpg` | https://unsplash.com/photos/an-attic-with-wooden-floors-and-wooden-beams-aEDu04_dlW8 |
| `tesar-pri-delu.jpg` | https://unsplash.com/photos/man-in-blue-t-shirt-and-black-shorts-climbing-on-brown-wooden-bridge-O3Iq3-T-CuM |
| `glinena-kritina.jpg` | https://unsplash.com/photos/brown-roof-tiles-in-close-up-photography-QxFmvKlsxas |
| `glinena-streha.jpg` | https://unsplash.com/photos/brown-roof-tiles-near-green-trees-during-daytime-aJJEZ98RnpQ |
| `opecna-streha.jpg` | https://unsplash.com/photos/brown-roof-tiles-in-close-up-photography-Jii1bSg3Q_I |
| `betonska-kritina.jpg` | https://unsplash.com/photos/dark-grey-roof-tiles-pattern-m_vEaZizd2s |
| `kovinska-streha.jpg` | https://unsplash.com/photos/grey-metal-roof-white-siding-and-a-dormer-window-YldJ2NIz1Yo |
| `stresna-okna.jpg` | https://unsplash.com/photos/red-brick-roof-0AadJgqvLw8 |
| `strehe-frcade.jpg` | https://unsplash.com/photos/brown-concrete-house-roof-Dg_vH-Biy9w |
| `zelena-streha.jpg` | https://unsplash.com/photos/a-house-with-a-green-roof-and-a-green-roof-gYMMwQ_q6XU |
| `zelena-streha-2.jpg` | https://unsplash.com/photos/green-rooftop-garden-with-modern-architecture-and-stairs-8iRxwdcHA78 |
| `ravna-streha.jpg` | https://unsplash.com/photos/modern-house-with-large-windows-and-a-green-lawn-d2hYqpR0YS0 |
| `ravna-streha-2.jpg` | https://unsplash.com/photos/modern-white-house-with-large-windows-and-a-concrete-driveway-W7XqqixNnII |
| `panelna-fasada.jpg` | https://unsplash.com/photos/white-concrete-building-during-daytime-RlFLtdjoCXI |
| `panelna-fasada-2.jpg` | https://unsplash.com/photos/white-concrete-building-during-daytime-k7DrfFvUEqU |
| `pergola-tramovi.jpg` | https://unsplash.com/photos/wooden-pergola-beams-against-blue-sky-Gkll_GArmUY |
| `pergola-vrt.jpg` | https://unsplash.com/photos/a-gazebo-in-a-garden-K1CLxEC8lXY |
| `pergola-lok.jpg` | https://unsplash.com/photos/wooden-pergola-and-fountain-in-garden-Yh3hnl9GhcU |
| `avtonadstresek.jpg` | https://unsplash.com/photos/a-building-with-a-covered-entrance-in-the-middle-of-a-dirt-field-dB0SmME0nZU |
| `vhodni-nadstresek.jpg` | https://unsplash.com/photos/wooden-entrance-to-a-rustic-house-with-stone-chimney-NDqsENhPuoY |
| `paviljon.jpg` | https://unsplash.com/photos/wooden-lounge-chairs-by-rustic-gazebo-cwL7afYCV7Y |
| `zleb-celo.jpg` | https://unsplash.com/photos/brown-wooden-roof-under-white-sky-during-daytime-V25B29tzuO8 |
| `mesto-strehe.jpg` | https://unsplash.com/photos/brown-houses-uuzpgsXnXFc |

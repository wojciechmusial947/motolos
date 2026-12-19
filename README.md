# MotoLos

Lokalny prototyp aplikacji do losowania celu podróży motocyklowej. Korzysta z Next.js, React i TypeScript.

## Uruchomienie na tym Macu

1. W Finderze otwórz plik `Start.command` dwukrotnym kliknięciem.
2. Zostaw okno Terminala otwarte i wejdź na [stronę aplikacji](http://127.0.0.1:3000).
3. Aby zatrzymać serwer, w oknie Terminala naciśnij **Control + C**.

Jeśli strona już działa, wystarczy otworzyć link. Serwer nasłuchuje tylko na tym komputerze.

## Jak działa prototyp

- **Losowanie** wybiera jeden cel z dostępnych miejsc. Można ograniczyć wybór do kilku rodzajów miejsc. Jeśli dostępne są co najmniej dwa cele, kolejne losowanie pomija ostatni wynik.
- **Baza miejsc** korzysta z tej samej listy. Obsługuje wyszukiwanie po nazwie i kraju, także bez polskich znaków.
- **Zapisane** przechowuje zakładki w pamięci lokalnej przeglądarki. Używaj tego samego adresu i profilu przeglądarki.
- **Zobacz na mapie** otwiera cel w Mapach Google. Dla odcinka A-397 otwiera trasę z San Pedro de Alcántara przez Puerto del Madroño do Rondy.

## Gdzie wprowadzać zmiany

- [Lista miejsc](data/places.ts) zasila oba tryby. Pierwsze cztery miejsca widać na ekranie startowym. Każdy wpis ma unikalne, stałe `id`, po którym aplikacja rozpoznaje zapisane miejsce.
- [Interfejs i obsługa akcji](app/motolos.tsx) oraz [style](app/globals.css) określają wygląd ekranów.
- [Grafiki](public/images) są lokalnymi ilustracjami wygenerowanymi do makiety. Mogą różnić się od rzeczywistych widoków. [Opisy użyte do wygenerowania obrazów](docs/grafiki.md).

## Uruchomienie w środowisku programistycznym

Z zainstalowanymi Node.js 24 i pnpm 11 otwórz terminal w folderze projektu i wykonaj kolejno

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Polecenie `pnpm typecheck` sprawdza typy, a `pnpm build` tworzy lokalną wersję produkcyjną. Żadne z tych poleceń nie publikuje aplikacji.

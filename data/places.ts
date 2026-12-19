export type Place = {
  id: string;
  name: string;
  country: string;
  type: string;
  description: string;
  mapQuery: string;
  image: string;
};

// Dane demonstracyjne. Ta lista zasila zarówno losowanie, jak i katalog.
export const places: Place[] = [
  {
    id: "stelvio",
    name: "Passo dello Stelvio",
    country: "Włochy",
    type: "Przełęcze",
    description: "Ciasne serpentyny prowadzą wysoko ponad linię lasu. Zaplanuj wjazd od strony Prato allo Stelvio, a po przerwie na przełęczy rusz w stronę Bormio.",
    mapQuery: "Passo dello Stelvio, Italia",
    image: "/images/stelvio.webp",
  },
  {
    id: "bled",
    name: "Jezioro Bled",
    country: "Słowenia",
    type: "Jeziora",
    description: "Z brzegu zobaczysz wyspę z kościołem i zamek na skale. Zostaw sobie czas na spacer nad wodą, a do planu podróży dopisz pobliskie jezioro Bohinj.",
    mapQuery: "Blejsko jezero, Bled, Slovenija",
    image: "/images/bled.webp",
  },
  {
    id: "niedzica",
    name: "Zamek w Niedzicy",
    country: "Polska",
    type: "Zabytki",
    description: "Zamek Dunajec góruje nad Jeziorem Czorsztyńskim. Dojedź od strony Łapsz Niżnych, a po zwiedzaniu zatrzymaj się na spacer po zaporze.",
    mapQuery: "Zamek Dunajec w Niedzicy, Polska",
    image: "/images/niedzica.webp",
  },
  {
    id: "dubrownik",
    name: "Dubrownik",
    country: "Chorwacja",
    type: "Miasta",
    description: "Zaplanuj dojazd wzdłuż Adriatyku, drogą z widokiem na zatoki i wyspy. Ostatni odcinek pokonaj pieszo, wśród kamiennych uliczek starego miasta.",
    mapQuery: "Dubrovnik, Hrvatska",
    image: "/images/dubrownik.webp",
  },
  {
    id: "balea",
    name: "Jezioro Bâlea",
    country: "Rumunia",
    type: "Jeziora",
    description: "Za kolejnymi zakrętami Trasy Transfogaraskiej czeka polodowcowe jezioro. Zaplanuj tu dłuższy postój i zobacz z góry serpentyny, którymi prowadził podjazd.",
    mapQuery: "Lacul Bâlea, România",
    image: "/images/balea.webp",
  },
  {
    id: "hallstatt",
    name: "Hallstatt",
    country: "Austria",
    type: "Miasta",
    description: "Między górami a taflą jeziora ciągną się rzędy drewnianych domów. Dojedź tu przez krainę jezior Salzkammergut i zakończ dzień spacerem po nabrzeżu.",
    mapQuery: "Hallstatt, Österreich",
    image: "/images/hallstatt.webp",
  },
];

export const placeTypes = [...new Set(places.map((place) => place.type))];

export function drawPlace(pool: Place[], previousId?: string) {
  const choices = pool.length > 1 ? pool.filter((p) => p.id !== previousId) : pool;
  return choices[Math.floor(Math.random() * choices.length)];
}

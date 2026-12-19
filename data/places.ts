export type Place = {
  id: string;
  name: string;
  country: string;
  type: string;
  description: string;
  mapQuery: string | { origin: string; waypoints: string; destination: string };
  image: string;
};

// Wspólna lista dla losowania i katalogu.
export const places: Place[] = [
  {
    id: "storseisundbrua",
    name: "Most Storseisundbrua",
    country: "Norwegia",
    type: "Mosty",
    description: "Na norweskiej Drodze Atlantyckiej jezdnia wznosi się nad wodą i skręca tuż przy szczycie mostu. Po przejeździe zatrzymaj się na wyspie Eldhusøya i przejdź ścieżką wzdłuż skalistego brzegu.",
    mapQuery: "63.01674,7.35431",
    image: "/images/storseisundbrua.webp",
  },
  {
    id: "velefique",
    name: "Alto de Velefique",
    country: "Hiszpania",
    type: "Przełęcze",
    description: "Z wioski Velefique rusz drogą AL-3102 na przełęcz w górach Sierra de los Filabres. Na podjeździe jeden ciasny nawrót goni drugi. Z góry zobaczysz, jak droga wije się po zboczu.",
    mapQuery: "37.225716,-2.411247",
    image: "/images/velefique.webp",
  },
  {
    id: "a-397",
    name: "A-397 · Marbella – Ronda",
    country: "Hiszpania",
    type: "Trasy",
    description: "W San Pedro de Alcántara na zachodzie Marbelli skręć z wybrzeża na A-397 w stronę Rondy. Szerokie zakręty prowadzą przez sosnowe lasy na przełęcz Puerto del Madroño.",
    mapQuery: {
      origin: "San Pedro de Alcántara, Marbella, España",
      waypoints: "36.611944,-5.073889",
      destination: "Ronda, Málaga, España",
    },
    image: "/images/a-397.webp",
  },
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

export function mapUrl(query: Place["mapQuery"]) {
  if (typeof query === "string") {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
  const params = new URLSearchParams({ api: "1", travelmode: "driving", ...query });
  return `https://www.google.com/maps/dir/?${params}`;
}

export function drawPlace(pool: Place[], previousId?: string) {
  const choices = pool.length > 1 ? pool.filter((p) => p.id !== previousId) : pool;
  return choices[Math.floor(Math.random() * choices.length)];
}

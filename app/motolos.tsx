"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Bookmark, Check, Dices, Map as MapIcon,
  MapPin, Search, Shuffle, SlidersHorizontal, X,
} from "lucide-react";
import posthog from "posthog-js";
import { drawPlace, mapUrl, places, placeTypes, type Place } from "../data/places";

const storageKey = "motolos:saved";
type Favorites = { ids: string[]; toggle: (id: string) => void };
const SavedContext = createContext<Favorites>({ ids: [], toggle: () => {} });

function Logo() {
  return (
    <Link href="/" className="logo" aria-label="MotoLos – strona główna">
      <svg viewBox="0 0 66 44" fill="currentColor" aria-hidden="true">
        <path d="M13 21C16 9 25 2 39 2c12 0 22 7 24 17H41l-6 7 11 3h15l-3 12H21l-9-9h18l-3-3H9l-4-5h18l-3-3H13Z" />
        <path d="m41 25 3-3h19l-1 4H46Z" />
        <path d="M1 16h14l-2 5H5Z" />
      </svg>
      <span>MOTO<span>LOS</span></span>
    </Link>
  );
}

function Header() {
  const path = usePathname();
  const { ids } = useContext(SavedContext);
  return (
    <header>
      <div className="container header-content">
        <Logo />
        <nav aria-label="Tryby aplikacji">
          <Link href="/" aria-current={path === "/" ? "page" : undefined}>
            <Shuffle size={19} /> Losowanie
          </Link>
          <Link href="/miejsca" aria-current={path === "/miejsca" ? "page" : undefined}>
            <MapIcon size={19} /> Baza miejsc
          </Link>
        </nav>
        <Link href="/zapisane" className="saved-link" aria-current={path === "/zapisane" ? "page" : undefined}>
          <Bookmark size={18} />
          Zapisane
          {ids.length > 0 && <span>{ids.length}</span>}
        </Link>
      </div>
    </header>
  );
}

export function MotoLos({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [temporary, setTemporary] = useState(false);

  useEffect(() => {
    function refresh() {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
        if (Array.isArray(saved)) setIds(places.map((p) => p.id).filter((id) => saved.includes(id)));
      } catch {
        setTemporary(true);
      }
    }
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    setIds(next);
    const place = places.find((p) => p.id === id);
    posthog.capture(ids.includes(id) ? "place_unsaved" : "place_saved", {
      place_id: id,
      place_type: place?.type,
      place_country: place?.country,
      saved_count: next.length,
    });
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }

  return (
    <SavedContext.Provider value={{ ids, toggle }}>
      <Header />
      {temporary && <p className="notice" role="status">Przeglądarka blokuje zapis. Lista zniknie po odświeżeniu strony.</p>}
      <main>{children}</main>
    </SavedContext.Provider>
  );
}

function SaveButton({ place }: { place: Place }) {
  const { ids, toggle } = useContext(SavedContext);
  const saved = ids.includes(place.id);
  return (
    <button
      className="icon-btn save"
      aria-label={`${saved ? "Usuń z zapisanych" : "Zapisz"} – ${place.name}`}
      aria-pressed={saved}
      onClick={() => toggle(place.id)}
    >
      <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

function Modal({ onClose, children, className }: { onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby="modal-heading"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button className="icon-btn close" onClick={onClose} aria-label="Zamknij"><X size={21} /></button>
        {children}
      </div>
    </dialog>
  );
}

function PlaceDetails({ place, onClose, drawAgain, changeFilters }: {
  place: Place;
  onClose: () => void;
  drawAgain?: () => void;
  changeFilters?: () => void;
}) {
  return (
    <Modal onClose={onClose}>
      <div className="detail-photo">
        <Image src={place.image} alt="" fill unoptimized loading="eager" />
        <SaveButton place={place} />
      </div>
      <div className="modal-body">
        <div aria-live="polite" aria-atomic="true">
          <div key={place.id} className="reveal">
            {(drawAgain || changeFilters) && <p className="label"><i className="stripes" /> Twój cel podróży</p>}
            <h2 id="modal-heading">{place.name}</h2>
            <p className="location"><MapPin size={16} /> {place.country} · {place.type}</p>
            <p className="description">{place.description}</p>
          </div>
        </div>
        <div className="actions">
          <a
            className="primary"
            href={mapUrl(place.mapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => posthog.capture("place_map_opened", { place_id: place.id, place_type: place.type, place_country: place.country })}
          >
            Zobacz na mapie <ArrowUpRight size={19} />
          </a>
          {drawAgain && <button className="secondary" onClick={drawAgain}><Shuffle size={18} /> Losuj ponownie</button>}
          {changeFilters && <button className="secondary" onClick={changeFilters}><SlidersHorizontal size={18} /> Zmień filtry</button>}
        </div>
      </div>
    </Modal>
  );
}

function Cards({ items }: { items: Place[] }) {
  const [selected, setSelected] = useState<Place | null>(null);
  return (
    <>
      <div className="cards">
        {items.map((place, index) => (
          <article className="place" key={place.id}>
            <button className="open-place" onClick={() => {
                setSelected(place);
                posthog.capture("place_opened", { place_id: place.id, place_type: place.type, place_country: place.country });
              }}
              aria-haspopup="dialog"
            >
              <Image src={place.image} alt="" fill unoptimized loading={index < 4 ? "eager" : "lazy"} />
              <span className="place-info">
                <strong>{place.name}</strong>
                <span className="location"><MapPin size={15} />{place.country}</span>
              </span>
            </button>
            <SaveButton place={place} />
          </article>
        ))}
      </div>
      {selected && <PlaceDetails place={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

function Filters({ active, apply, onClose }: {
  active: string[];
  apply: (types: string[]) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState(active);
  const matches = eligiblePlaces(draft);
  return (
    <Modal onClose={onClose}>
      <div className="modal-body filters">
        <h2 id="modal-heading">Filtry losowania</h2>
        <p className="description">Jakie miejsca chcesz wziąć pod uwagę?</p>
        <div className="options">
          {placeTypes.map((type) => (
            <button
              key={type}
              aria-pressed={draft.includes(type)}
              onClick={() => setDraft(draft.includes(type) ? draft.filter((item) => item !== type) : [...draft, type])}
            >
              {type} {draft.includes(type) && <Check size={18} />}
            </button>
          ))}
        </div>
        <p className="summary">Liczba miejsc do losowania <strong>{matches.length}</strong></p>
        <div className="actions">
          <button className="primary" onClick={() => {
            const types = draft.length === placeTypes.length ? [] : draft;
            posthog.capture("draw_filters_applied", { place_types: types, filter_count: types.length, eligible_places: matches.length });
            apply(types);
          }}>Zastosuj</button>
          <button className="secondary" onClick={() => setDraft([])}>Wyczyść filtry</button>
        </div>
      </div>
    </Modal>
  );
}

function eligiblePlaces(filters: string[]) {
  return filters.length ? places.filter((p) => filters.includes(p.type)) : places;
}

const drawDuration = 3000;
const drawSteps = 12;

function DrawAnimation({ pool, winner, onClose }: { pool: Place[]; winner: Place; onClose: () => void }) {
  // Keep two extra cards on each side so the edges stay filled throughout the spin.
  const finish = drawSteps + 2;
  const winnerIndex = pool.indexOf(winner);
  const cards = Array.from({ length: finish + 3 }, (_, index) => {
    const offset = (index - finish) % pool.length;
    return pool[(winnerIndex + offset + pool.length) % pool.length];
  });

  return (
    <Modal className="draw-animation" onClose={onClose}>
      <div className="draw-stage" style={{
        "--draw-duration": `${drawDuration}ms`,
        "--draw-travel": `${-drawSteps * 100}%`,
      } as CSSProperties}>
        <h2 id="modal-heading">Losuję <span>miejsce…</span></h2>
        <div className="draw-reel" aria-hidden="true">
          <div className="draw-track">
            {cards.map((place, index) => (
              <div className="draw-card" key={index}>
                {pool.length === 1 && index !== finish ? <Dices size={54} /> : (
                  <Image src={place.image} alt="" fill unoptimized loading="eager" />
                )}
              </div>
            ))}
          </div>
          <div className="draw-frame"><MapPin size={42} fill="currentColor" /></div>
        </div>
        <div className="draw-progress" aria-hidden="true" />
      </div>
    </Modal>
  );
}

export function DrawView() {
  const [filters, setFilters] = useState<string[]>([]);
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState<Place | null>(null);
  const [result, setResult] = useState<Place | null>(null);
  const previous = useRef<string | undefined>(undefined);
  const pool = eligiblePlaces(filters);

  function draw() {
    if (pending) return;
    setResult(null);
    setPending(drawPlace(pool, previous.current));
  }

  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => {
      previous.current = pending.id;
      setPending(null);
      setResult(pending);
      posthog.capture("place_drawn", {
        place_id: pending.id,
        place_type: pending.type,
        place_country: pending.country,
        filter_count: filters.length,
        pool_size: pool.length,
      });
    }, drawDuration);
    return () => window.clearTimeout(timer);
  }, [pending, filters.length, pool.length]);

  return (
    <>
      <section className="hero">
        <Image className="hero-photo" src="/images/motocykl.webp" alt="" fill preload unoptimized />
        <div className="container hero-inner">
          <h1>Dokąd <span>jedziemy?</span></h1>
          <p>Nie wiesz, gdzie pojechać motocyklem? <br />Wylosuj cel i&nbsp;zaplanuj wokół niego swoją podróż.</p>
          <div className="actions">
            <button className="primary draw" onClick={draw} aria-haspopup="dialog"><Dices size={26} /> Wylosuj miejsce</button>
            <button className="secondary" onClick={() => setEditing(true)} aria-haspopup="dialog">
              <SlidersHorizontal size={19} /> Filtry {filters.length > 0 && <span className="badge">{filters.length}</span>}
            </button>
          </div>
        </div>
      </section>
      <section className="container featured">
        <div className="section-title">
          <h2><i className="stripes" />Wybrane miejsca</h2>
          <Link href="/miejsca">Zobacz wszystkie <ArrowRight size={18} /></Link>
        </div>
        <Cards items={places.slice(0, 4)} />
      </section>
      {editing && (
        <Filters active={filters} onClose={() => setEditing(false)} apply={(types) => {
          setFilters(types);
          setEditing(false);
        }} />
      )}
      {pending && <DrawAnimation pool={pool} winner={pending} onClose={() => setPending(null)} />}
      {result && (
        <PlaceDetails
          place={result}
          onClose={() => setResult(null)}
          drawAgain={pool.length > 1 ? draw : undefined}
          changeFilters={pool.length > 1 ? undefined : () => {
            setResult(null);
            setEditing(true);
          }}
        />
      )}
    </>
  );
}

function normalized(input: string) {
  return input.trim().toLocaleLowerCase("pl").normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ł", "l");
}

export function Catalog({ savedOnly = false }: { savedOnly?: boolean }) {
  const { ids } = useContext(SavedContext);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const source = savedOnly ? places.filter((p) => ids.includes(p.id)) : places;
  const items = source.filter((p) =>
    (!type || type === p.type) && normalized(`${p.name} ${p.country}`).includes(normalized(search))
  );

  return (
    <section className="container catalog">
      <h1>{savedOnly ? "Zapisane miejsca" : "Baza miejsc"}</h1>
      {source.length === 0 ? (
        <div className="empty">
          <Bookmark size={36} />
          <h2>Tu znajdziesz zapisane miejsca</h2>
          <p>Kliknij zakładkę na zdjęciu miejsca, do którego chcesz wrócić.</p>
          <Link className="primary" href="/miejsca">Przeglądaj miejsca <ArrowRight size={19} /></Link>
        </div>
      ) : (
        <>
          <div className="tools">
            <label>
              <Search size={20} />
              <input aria-label="Szukaj miejsca lub kraju" placeholder="Szukaj miejsca lub kraju" value={search} onChange={(e) => setSearch(e.target.value)} type="search" />
            </label>
            <div className="types">
              {["", ...placeTypes].map((item) => (
                <button key={item} aria-pressed={item === type} onClick={() => {
                  setType(item);
                  if (item) posthog.capture("catalog_type_filtered", { place_type: item, saved_only: savedOnly });
                }}>
                  {item || "Wszystkie"}
                </button>
              ))}
            </div>
          </div>
          {items.length > 0 ? <Cards items={items} /> : (
            <div className="empty">
              <h2>Brak pasujących miejsc</h2>
              <button className="secondary" onClick={() => { setType(""); setSearch(""); }}>Wyczyść wyszukiwanie i filtry</button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

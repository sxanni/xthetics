import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Menu,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { artists, asset, exhibitions, moods } from "./data";
import type { Mood } from "./data";
import TvVisualStage from "./TvVisualStage";

function usePlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [mood, setMood] = useState(moods[0]);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [error, setError] = useState("");
  function play(next = mood) {
    const audio = audioRef.current;
    if (!audio) return;
    setError("");
    const source = new URL(asset(`audio/${next.id}.wav`), window.location.href)
      .href;
    if (audio.src !== source) audio.src = source;
    setMood(next);
    audio.volume = volume;
    audio.muted = muted;
    void audio.play().catch(() => {
      setPlaying(false);
      setError("Playback unavailable. Please try again.");
    });
  }
  function toggle() {
    if (audioRef.current?.paused) play();
    else audioRef.current?.pause();
  }
  function mute() {
    setMuted(!muted);
    if (audioRef.current) audioRef.current.muted = !muted;
  }
  function changeVolume(value: number) {
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
  }
  function toggleMood(next: Mood) {
    if (next.id === mood.id) toggle();
    else play(next);
  }
  return {
    audioRef,
    mood,
    playing,
    muted,
    volume,
    error,
    play,
    toggle,
    mute,
    changeVolume,
    setPlaying,
    toggleMood,
  };
}
type Player = ReturnType<typeof usePlayer>;
const links = [
  ["/", "Explore"],
  ["/moods", "Moods"],
  ["/artists", "Artists"],
  ["/gallery", "Gallery"],
  ["/tv", "TV"],
  ["/contact", "Contact"],
];

function Header({ player }: { player: Player }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="XTHETIC home">
        <img src={asset("brand-mark.webp")} alt="" width="52" height="52" />
        <span>[ X T H E T I C ]</span>
      </Link>
      <nav
        aria-label="Main navigation"
        className={open ? "nav-links open" : "nav-links"}
      >
        {links.map(([href, label]) => (
          <NavLink key={href} to={href} end={href === "/"}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="header-controls">
        <button
          className="icon-button audio-toggle"
          onClick={player.mute}
          aria-label={player.muted ? "Unmute sound" : "Mute sound"}
        >
          {player.muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
        </button>
        <button
          className="icon-button mobile-menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
function MoodGrid({ heading = "Find your mood" }: { heading?: string }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  function surprise() {
    const choices = moods.filter((mood) => pathname !== `/moods/${mood.id}`);
    navigate(
      `/moods/${choices[Math.floor(Math.random() * choices.length)].id}`,
    );
  }
  return (
    <section
      id="moods"
      className="content-section mood-section"
      aria-labelledby="mood-heading"
    >
      <div className="section-heading">
        <h2 id="mood-heading">{heading}</h2>
        <button className="outline-button" onClick={surprise}>
          <Shuffle size={17} /> Surprise me
        </button>
      </div>
      <div className="mood-grid">
        {moods.map((mood) => (
          <Link
            className={`mood-card image-card ${mood.id}`}
            key={mood.id}
            to={`/moods/${mood.id}`}
          >
            <img src={asset(mood.cover)} alt="" loading="lazy" />
            <span className="card-copy">
              <strong>{mood.name}</strong>
              <span>{mood.tone}</span>
            </span>
            <ArrowUpRight className="card-arrow" size={19} />
          </Link>
        ))}
      </div>
    </section>
  );
}
function ExhibitionGrid() {
  return (
    <section
      id="exhibitions"
      className="content-section"
      aria-labelledby="exhibition-heading"
    >
      <div className="section-heading">
        <h2 id="exhibition-heading">Featured exhibitions</h2>
        <Link className="text-link" to="/gallery">
          View gallery <ArrowRight size={17} />
        </Link>
      </div>
      <div className="exhibition-grid">
        {exhibitions.map((item) => (
          <Link
            key={item.id}
            to={`/gallery/${item.id}`}
            className="image-card exhibition-card"
          >
            <img src={asset(item.image)} alt="" loading="lazy" />
            <span className="card-copy">
              <span>{item.category}</span>
              <strong>{item.title}</strong>
            </span>
            <ArrowRight className="card-arrow" size={22} />
          </Link>
        ))}
      </div>
    </section>
  );
}
function ArtistGrid() {
  return (
    <section
      className="content-section artist-strip"
      aria-labelledby="artist-heading"
    >
      <div className="artist-intro">
        <h2 id="artist-heading">
          Artists to
          <br /> discover
        </h2>
        <p>Voices in sound and vision.</p>
        <Link to="/artists" className="outline-button">
          View all <ArrowRight size={17} />
        </Link>
      </div>
      <div className="artist-grid">
        {artists.map((item) => (
          <Link
            key={item.id}
            to={`/artists/${item.id}`}
            className="image-card artist-card"
          >
            <img src={asset(item.image)} alt="" loading="lazy" />
            <span className="card-copy">
              <span>{item.category}</span>
              <strong>{item.title}</strong>
            </span>
            <ArrowUpRight className="card-arrow" size={19} />
          </Link>
        ))}
      </div>
    </section>
  );
}
function Home() {
  function explore() {
    document.getElementById("moods")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <img
          className="hero-image"
          src={asset("hero.webp")}
          alt="A luminous crystalline figure suspended in a surreal digital art gallery"
          fetchPriority="high"
        />
        <div className="hero-content">
          <h1 id="hero-heading">
            Discover
            <br /> what
            <br /> moves you<span>.</span>
          </h1>
          <p>
            Explore the intersection of sound,
            <br className="desktop-break" /> visual art and feeling.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={explore}>
              Explore XTHETIC <ArrowDown size={18} />
            </button>
            <Link to="/artists" className="text-link">
              Browse artists <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <MoodGrid />
      <ExhibitionGrid />
      <ArtistGrid />
      <section className="content-section experience-note">
        <div>
          <Headphones size={26} />
          <h2>Make room for a feeling.</h2>
          <p>
            Choose an atmosphere, put on your headphones and take a moment for
            yourself.
          </p>
        </div>
        <Link className="outline-button" to="/tv">
          Open XTHETIC TV <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>
        {title}
        <span>.</span>
      </h1>
      <p>{description}</p>
    </div>
  );
}
function MoodsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Mood experiences"
        title="Feel something"
        description="Explore five different audiovisual worlds, each with its own atmosphere, imagery and sound."
      />
      <MoodGrid heading="Choose your mood" />
      <section className="content-section relax">
        <h2>How to relax</h2>
        <details>
          <summary>Take a moment</summary>
          <p>
            Find a comfortable place. Let your breathing slow naturally and pay
            attention to a detail in the sound or image. You can pause the
            experience whenever you like.
          </p>
        </details>
      </section>
    </>
  );
}
function MoodPage({ player }: { player: Player }) {
  const { id } = useParams();
  const mood = moods.find((item) => item.id === id);
  if (!mood) return <NotFound />;
  const active = player.mood.id === mood.id && player.playing;
  return (
    <>
      <section className="detail-hero mood-detail">
        <img src={asset(mood.cover)} alt="" />
        <div>
          <Link to="/moods" className="back-link">
            <ArrowLeft size={17} /> All moods
          </Link>
          <p className="eyebrow">{mood.tone}</p>
          <h1>
            {mood.name}
            <span>.</span>
          </h1>
          <p>{mood.description}</p>
          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() => player.toggleMood(mood)}
            >
              {active ? <Pause size={19} /> : <Play size={19} />}{" "}
              {active ? "Pause sound" : "Play sound"}
            </button>
            <Link className="outline-button" to={`/tv/${mood.id}`}>
              Enter TV mode <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="section-heading">
          <h2>Visual atmosphere</h2>
          <Link className="text-link" to={`/tv/${mood.id}`}>
            Watch animated visuals <ArrowRight size={17} />
          </Link>
        </div>
        <div className="visual-grid">
          {mood.visuals.map((visual) => (
            <img
              key={visual.source}
              src={asset(visual.poster)}
              alt={`${mood.name}: ${visual.title}`}
              loading="lazy"
            />
          ))}
        </div>
      </section>
      <MoodGrid heading="Explore another mood" />
    </>
  );
}
function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="XTHETIC Gallery"
        title="Art in feeling"
        description="A curated collection of visual worlds drawn from the original archive and new concept studies."
      />
      <ExhibitionGrid />
    </>
  );
}
function ExhibitionPage() {
  const { id } = useParams();
  const item = exhibitions.find((entry) => entry.id === id);
  if (!item) return <NotFound />;
  return (
    <>
      <section className="editorial-detail">
        <Link to="/gallery" className="back-link">
          <ArrowLeft size={17} /> Back to gallery
        </Link>
        <p className="eyebrow">{item.category}</p>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <img src={asset(item.image)} alt={item.title} />
        <p className="editorial-description">{item.long}</p>
      </section>
      <ExhibitionGrid />
    </>
  );
}
function ArtistsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Artist discovery"
        title="Voices in sound and vision"
        description="Discover visual studies, emerging ideas and the art that shapes XTHETIC. Creator credits will be added once verified."
      />
      <ArtistGrid />
    </>
  );
}
function ArtistPage() {
  const { id } = useParams();
  const item = artists.find((entry) => entry.id === id);
  if (!item) return <NotFound />;
  return (
    <>
      <section className="editorial-detail">
        <Link to="/artists" className="back-link">
          <ArrowLeft size={17} /> All artists
        </Link>
        <p className="eyebrow">{item.category}</p>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <img src={asset(item.image)} alt={item.title} />
      </section>
      <ArtistGrid />
    </>
  );
}
function TvPage({ player }: { player: Player }) {
  const { id } = useParams();
  const mood = id ? moods.find((item) => item.id === id) : player.mood;
  return mood ? (
    <TvExperience mood={mood} player={player} key={mood.id} />
  ) : (
    <NotFound />
  );
}
function TvExperience({ mood, player }: { mood: Mood; player: Player }) {
  const [frame, setFrame] = useState(0);
  const [animate, setAnimate] = useState(false);
  const navigate = useNavigate();
  const visual = mood.visuals[frame];
  const curated = mood.tv !== undefined;
  const loopCount = mood.visuals.filter(
    (item) => item.origin === "New loop",
  ).length;
  const archiveCount = mood.visuals.length - loopCount;
  function step(amount: number) {
    setFrame(
      (current) =>
        (current + amount + mood.visuals.length) % mood.visuals.length,
    );
  }
  useEffect(() => {
    if (!animate) return;
    const timer = window.setTimeout(
      () => setFrame((current) => (current + 1) % mood.visuals.length),
      visual.dwellMs,
    );
    return () => window.clearTimeout(timer);
  }, [animate, frame, mood.visuals.length, visual.dwellMs]);
  const active = player.mood.id === mood.id && player.playing;
  return (
    <section className={`tv-page tv-page-${mood.id}`}>
      <div className="tv-heading">
        <div>
          <p className="eyebrow">XTHETIC TV</p>
          <h1>
            {mood.name} TV<span>.</span>
          </h1>
        </div>
        <label className="tv-select">
          Switch mood{" "}
          <select
            value={mood.id}
            onChange={(event) => navigate(`/tv/${event.target.value}`)}
          >
            {moods.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className={`tv-screen${curated ? ` tv-screen-${mood.id}` : ""}`}>
        <TvVisualStage
          visual={visual}
          playing={animate}
          transitionMs={mood.tv?.transitionMs ?? 450}
        />
        {curated && (
          <div className="tv-scene-label">
            <span>{visual.origin}</span>
            <strong>{visual.title}</strong>
          </div>
        )}
        <span className="tv-count">
          {String(frame + 1).padStart(2, "0")} /{" "}
          {String(mood.visuals.length).padStart(2, "0")}
        </span>
      </div>
      <div className="tv-controls">
        <button
          className="icon-button"
          onClick={() => step(-1)}
          aria-label="Previous visual"
        >
          <SkipBack />
        </button>
        <button className="outline-button" onClick={() => setAnimate(!animate)}>
          {animate ? <Pause size={18} /> : <Play size={18} />}{" "}
          {animate ? "Pause visuals" : "Play visuals"}
        </button>
        <button
          className="icon-button"
          onClick={() => step(1)}
          aria-label="Next visual"
        >
          <SkipForward />
        </button>
        <button
          className="primary-button"
          onClick={() => player.toggleMood(mood)}
        >
          {active ? <Pause size={18} /> : <Headphones size={18} />}{" "}
          {active ? "Pause sound" : "Play sound"}
        </button>
      </div>
      <p className="tv-note">
        {mood.tv?.note ??
          "The visual library contains animated imagery. Start playback when you are comfortable."}
      </p>
      {curated && (
        <section
          className="tv-sequence"
          aria-label={`${mood.name} visual sequence`}
        >
          <div className="tv-sequence-heading">
            <h2>{mood.name} collection</h2>
            <p>
              {archiveCount} archive studies · {loopCount} new loops
            </p>
          </div>
          <div className="tv-sequence-list">
            {mood.visuals.map((item, index) => (
              <button
                key={item.source}
                className="tv-sequence-item"
                aria-pressed={frame === index}
                onClick={() => setFrame(index)}
              >
                <img src={asset(item.poster)} alt="" loading="lazy" />
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}
      <Link className="text-link" to={`/moods/${mood.id}`}>
        <ArrowLeft size={17} /> Back to {mood.name}
      </Link>
    </section>
  );
}
function Contact() {
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [name, setName] = useState("");
  const mail = "mailto:opeyemisanni65@gmail.com";
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Let's connect"
        description="Share your ideas, art, sound or feedback with XTHETIC."
      />
      <section className="content-section contact-panel">
        <div>
          <h2>Get in touch</h2>
          <p>Have a creative idea, an exhibition suggestion or a question?</p>
          <a className="text-link" href={mail}>
            Email XTHETIC <ArrowUpRight size={17} />
          </a>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            window.location.href = `${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From ${name}\n\n${message}`)}`;
          }}
        >
          <label>
            Your name
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label>
            Subject
            <input
              required
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
            />
          </label>
          <label>
            Message
            <textarea
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          <button className="primary-button" type="submit">
            Open email draft <ArrowUpRight size={18} />
          </button>
          <p className="form-note">
            Opens your email app with your message ready to send.
          </p>
        </form>
      </section>
    </>
  );
}
function NotFound() {
  return (
    <section className="page-intro">
      <h1>
        Lost in the signal<span>.</span>
      </h1>
      <p>That page could not be found.</p>
      <Link to="/" className="primary-button">
        <ArrowLeft size={18} /> Back to Explore
      </Link>
    </section>
  );
}
const waveform = [
  10, 14, 23, 34, 18, 9, 12, 25, 41, 33, 17, 28, 45, 58, 29, 19, 10, 27, 47, 64,
  37, 25, 14, 20, 38, 24, 13, 32, 54, 42, 23, 11, 19, 36, 24, 12, 15, 23, 35,
  19, 8, 12, 18, 10, 8,
];
function PlayerBar({ player }: { player: Player }) {
  return (
    <aside className="player-bar" aria-label="XTHETIC TV audio player">
      <div className="player-controls">
        <button
          className="play-button"
          aria-label={player.playing ? "Pause audio" : "Play audio"}
          onClick={player.toggle}
        >
          {player.playing ? (
            <Pause fill="currentColor" size={23} />
          ) : (
            <Play fill="currentColor" size={23} />
          )}
        </button>
        <div className="player-label">
          <Link to={`/tv/${player.mood.id}`}>
            <strong>XTHETIC TV</strong>
          </Link>
          <span>{player.playing ? player.mood.track : "Tune in."}</span>
        </div>
      </div>
      <div
        className={`waveform${player.playing ? " playing" : ""}`}
        aria-hidden="true"
      >
        {waveform.map((height, index) => (
          <span
            key={index}
            style={{
              height: `${height}%`,
              animationDelay: `${index * -0.061}s`,
            }}
          />
        ))}
      </div>
      <div className="player-volume">
        <button
          className="icon-button"
          aria-label={player.muted ? "Unmute audio" : "Mute audio"}
          onClick={player.mute}
        >
          {player.muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <input
          aria-label="Volume"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={player.volume}
          onChange={(event) => player.changeVolume(Number(event.target.value))}
        />
      </div>
      {player.error && (
        <span className="audio-error" role="status">
          {player.error}
        </span>
      )}
    </aside>
  );
}
export default function App() {
  const player = usePlayer();
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header player={player} />
      <ScrollReset />
      <main id="main-content" tabIndex={-1} className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/moods" element={<MoodsPage />} />
          <Route path="/moods/:id" element={<MoodPage player={player} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/gallery/:id" element={<ExhibitionPage />} />
          <Route path="/artists" element={<ArtistsPage />} />
          <Route path="/artists/:id" element={<ArtistPage />} />
          <Route path="/tv" element={<TvPage player={player} />} />
          <Route path="/tv/:id" element={<TvPage player={player} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <footer className="footer">
          <Link to="/" className="footer-brand">
            [ X T H E T I C ]
          </Link>
          <span>Art. Sound. Feeling.</span>
          <a
            href="https://github.com/sxanni/xthetics/tree/archive/v1"
            target="_blank"
            rel="noreferrer"
          >
            Original project ↗
          </a>
        </footer>
      </main>
      <audio
        ref={player.audioRef}
        loop
        preload="none"
        onPlay={() => player.setPlaying(true)}
        onPause={() => player.setPlaying(false)}
      />
      <PlayerBar player={player} />
    </>
  );
}

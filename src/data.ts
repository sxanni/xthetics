export const asset = (name: string) =>
  `${import.meta.env.BASE_URL}media/${name}`;
export type Visual = {
  source: string;
  poster: string;
  title: string;
  kind: "image" | "gif" | "video";
  origin: "Archive" | "New loop";
  dwellMs: number;
};

function archiveVisual(source: string, title?: string, dwellMs = 5000): Visual {
  const animated = source.endsWith(".gif");
  return {
    source,
    poster: animated
      ? `stills/${source.replace(/\//g, "-").replace(".gif", ".webp")}`
      : source,
    title:
      title ??
      source
        .split("/")
        .pop()!
        .replace(/\.[^.]+$/, ""),
    kind: animated ? "gif" : "image",
    origin: "Archive",
    dwellMs,
  };
}

function motionLoop(
  mood: string,
  slug: string,
  title: string,
  dwellMs = 12000,
): Visual {
  return {
    source: `${mood}-loops/${slug}.mp4`,
    poster: `${mood}-loops/${slug}.webp`,
    title,
    kind: "video",
    origin: "New loop",
    dwellMs,
  };
}
export type Mood = {
  id: string;
  name: string;
  description: string;
  tone: string;
  cover: string;
  track: string;
  visuals: Visual[];
  tv?: { transitionMs: number; note: string };
};
export const moods: Mood[] = [
  {
    id: "default",
    name: "Default",
    description:
      "A moment of stillness. Return to yourself, slow down and let your thoughts settle.",
    tone: "Calm · ambient",
    cover: "mood-default.webp",
    track: "Soft Focus",
    tv: {
      transitionMs: 1400,
      note: "A slow sequence of nine visual studies. Select any scene or let the experience unfold.",
    },
    visuals: [
      archiveVisual("meditate.gif", "Original meditation", 9000),
      motionLoop("default", "still-water", "Still Water"),
      archiveVisual("rainpud2.gif", "Quiet reflection", 9000),
      motionLoop("default", "prism-within", "Prism Within"),
      archiveVisual("cystaline.gif", "Crystal study", 8500),
      archiveVisual("crystalmove.gif", "Silver terrain", 8500),
      motionLoop("default", "cloud-passage", "Cloud Passage"),
      archiveVisual("microjellyfish.gif", "Drifting forms", 9000),
      motionLoop("default", "quiet-orbit", "Quiet Orbit"),
    ],
  },
  {
    id: "attack",
    name: "Attack",
    description:
      "A world of tension, intensity and kinetic energy. Make space for the fire within.",
    tone: "Intense · cinematic",
    cover: "mood-attack.webp",
    track: "Red Signal",
    tv: {
      transitionMs: 650,
      note: "Nine kinetic visual studies. Alternate between the original energy and new cinematic loops.",
    },
    visuals: [
      archiveVisual("laser.gif", "Original Attack signal", 6500),
      motionLoop("attack", "redline", "Redline", 10000),
      archiveVisual("blackops.gif", "Shadow operative", 5500),
      motionLoop("attack", "black-signal", "Black Signal", 10000),
      archiveVisual("tokyobite.gif", "After dark", 6500),
      motionLoop("attack", "afterburn", "Afterburn", 10000),
      archiveVisual("dreamhunt.gif", "Crimson pursuit", 5500),
      archiveVisual("firefx.gif", "Ember field", 5500),
      motionLoop("attack", "neural-breach", "Neural Breach", 10000),
    ],
  },
  {
    id: "airplane",
    name: "Airplane",
    description:
      "Leave the ground behind. Drift through open skies, other worlds and distant frequencies.",
    tone: "Expansive · atmospheric",
    cover: "mood-airplane.webp",
    track: "Altitude",
    visuals: [
      "air.jpg",
      "ufo.gif",
      "moons.gif",
      "spacegreen.jpg",
      "sattelite.jpg",
    ].map((source) => archiveVisual(source)),
  },
  {
    id: "drive",
    name: "Drive",
    description:
      "Late-night motion, empty roads and the strange freedom of moving without a destination.",
    tone: "Nocturnal · rhythmic",
    cover: "mood-drive.webp",
    track: "Night Transit",
    visuals: ["carburn.jpg", "driveby.gif", "purpdrive.gif", "carpark.jpg"].map(
      (source) => archiveVisual(source),
    ),
  },
  {
    id: "sensual",
    name: "Sensual",
    description:
      "A slower frequency. Explore warmth, connection and intimacy through abstract imagery.",
    tone: "Warm · downtempo",
    cover: "mood-sensual.webp",
    track: "Afterglow",
    visuals: [
      "redback.jpg",
      "heart.gif",
      "djboo.gif",
      "sensual/rollingdust.gif",
      "sensual/lockhands.gif",
    ].map((source) => archiveVisual(source)),
  },
];
export const exhibitions = [
  {
    id: "bionic-mechanic",
    title: "The Bionic Mechanic",
    category: "Human & machine",
    image: "roboarm.jpg",
    description:
      "An imagined encounter between human ingenuity and mechanical enhancement. From the original XTHETIC archive.",
    long: "The boundary between body and mechanism becomes porous. Wires, tools and improvised hardware form a visual study of adaptation, craft and our relationship with technology.",
  },
  {
    id: "signal-from-above",
    title: "Signal from Above",
    category: "Beyond the atmosphere",
    image: "sattelite.jpg",
    description:
      "A quiet meditation on distance, technology and the vastness beyond our world.",
    long: "An orbital structure hangs over the Earth, a solitary signal in an immense field of silence. The image invites us to consider what we leave behind when we look outward.",
  },
  {
    id: "after-hours",
    title: "After Hours",
    category: "Night & motion",
    image: "exhibition-after-hours.webp",
    description:
      "The city at its most intimate, where light and darkness meet.",
    long: "Night transforms familiar spaces into a different landscape. Streetlights, reflections and motion create a feeling of anonymity and possibility.",
  },
];
// Archive and concept image credits remain to be verified before public release.
export const artists = [
  {
    id: "portrait-light",
    title: "Form & Light",
    category: "Portraiture study",
    image: "melanin.jpg",
    description:
      "A visual study of light, form and presence. Artist attribution to be confirmed.",
  },
  {
    id: "ethereal-forms",
    title: "Ethereal Forms",
    category: "Digital art study",
    image: "artist-ethereal.webp",
    description:
      "An exploration of surreal sculptural forms and atmosphere, created for the XTHETIC 2.0 concept.",
  },
];

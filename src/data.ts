export const asset = (name: string) =>
  `${import.meta.env.BASE_URL}media/${name}`;
export type Mood = {
  id: string;
  name: string;
  description: string;
  tone: string;
  cover: string;
  track: string;
  visuals: string[];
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
    visuals: ["meditate.gif", "crystalmove.gif", "noise.gif"],
  },
  {
    id: "attack",
    name: "Attack",
    description:
      "A world of tension, intensity and kinetic energy. Make space for the fire within.",
    tone: "Intense · cinematic",
    cover: "mood-attack.webp",
    track: "Red Signal",
    visuals: ["laser.gif", "blackops.gif", "firefx.gif", "dreamhunt.gif"],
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
    ],
  },
  {
    id: "drive",
    name: "Drive",
    description:
      "Late-night motion, empty roads and the strange freedom of moving without a destination.",
    tone: "Nocturnal · rhythmic",
    cover: "mood-drive.webp",
    track: "Night Transit",
    visuals: ["carburn.jpg", "driveby.gif", "purpdrive.gif", "carpark.jpg"],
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
    ],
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
export const still = (filename: string) =>
  filename.endsWith(".gif")
    ? `stills/${filename.replace(/\//g, "-").replace(".gif", ".webp")}`
    : filename;

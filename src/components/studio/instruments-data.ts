export const guitars = [
  {
    id: "standard",
    label: "Standard",
    nutX: 339.68,
    nutY: 356.21,
    bridgeX: 1434.52,
  },
  { id: "surf", label: "Surf", nutX: 356.29, nutY: 357.11, bridgeX: 1414.64 },
  {
    id: "midnight",
    label: "Midnight",
    nutX: 356.29,
    nutY: 357.11,
    bridgeX: 1414.64,
  },
  { id: "honey", label: "Honey", nutX: 356.08, nutY: 356.84, bridgeX: 1414.59 },
  {
    id: "striped",
    label: "Striped",
    nutX: 357.74,
    nutY: 358.5,
    bridgeX: 1416.48,
  },
  { id: "frost", label: "Frost", nutX: 383.09, nutY: 348.26, bridgeX: 1408.91 },
  {
    id: "ember-v",
    label: "Ember V",
    nutX: 371.13,
    nutY: 348.4,
    bridgeX: 1403.63,
  },
  {
    id: "page-double",
    label: "Double neck",
    nutX: 425.3,
    nutY: 257.81,
    bridgeX: 1442.85,
  },
] as const;

export type Guitar = (typeof guitars)[number];

export const palettes = [
  { name: "Ember", hex: "#ff6522" },
  { name: "Red", hex: "#ff5e63" },
  { name: "Sunset", hex: "#ffa768" },
  { name: "Rose", hex: "#ff90ba" },
  { name: "Orchid", hex: "#d39eff" },
  { name: "Purple", hex: "#9572ff" },
  { name: "Synthwave", hex: "#f663c1" },
  { name: "Cobalt", hex: "#549aff" },
  { name: "Glacier", hex: "#c8edff" },
  { name: "Lagoon", hex: "#55daff" },
  { name: "Teal", hex: "#25dacd" },
  { name: "Aurora", hex: "#90f2bc" },
  { name: "Emerald", hex: "#39cf91" },
  { name: "Gold", hex: "#ffc04d" },
  { name: "Graphite", hex: "#abb1c1" },
] as const;

export const shots = ["Wide", "Frets"] as const;

// Configuration « Égypte pharaonique » (-3100 à -30) : 39 étapes composées (scripts/empires/fromCarto.ts)
// d'après overrides/egypte/_carto.json : pays Natural Earth 1:50m (Égypte, Soudan, Libye, Levant, Chypre, Turquie)
// découpés par des régions nommées (overrides/egypte/_regions.geojson) qui suivent la vallée du Nil et le Delta.
// Entité « Empire égyptien » (core), royaumes rivaux en période de division, Nubie et Levant tributaires.
import { cartoEmpire } from './fromCarto.ts';

export const egypte = cartoEmpire('egypte');

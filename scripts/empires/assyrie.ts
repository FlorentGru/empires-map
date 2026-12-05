// Configuration « Empire néo-assyrien » (-911 à -609) : 22 étapes composées (scripts/empires/fromCarto.ts)
// d'après overrides/assyrie/_carto.json : pays Natural Earth 1:50m (Irak, Syrie, Turquie, Iran, Levant, Chypre, Égypte)
// découpés par des régions nommées (overrides/assyrie/_regions.geojson) qui suivent le Tigre, l'Euphrate et la côte.
// Entité « Empire assyrien » (core), royaumes tributaires (Juda, Tyr, Babylonie, Égypte vassale) en vassaux.
import { cartoEmpire } from './fromCarto.ts';

export const assyrie = cartoEmpire('assyrie');

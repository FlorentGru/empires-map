// Configuration « Empire khmer » (802 à 1431) : 25 étapes composées (scripts/empires/fromCarto.ts)
// d'après overrides/khmer/_carto.json : pays Natural Earth 1:50m (Cambodge, Thaïlande, Laos, Vietnam)
// découpés par des régions nommées (overrides/khmer/_regions.geojson) qui suivent le Mékong, le Tonlé Sap,
// la Mun, les Dangrek, le Ménam et la côte de l'Annam. Entité « Empire khmer » (core), Champa et principautés en vassaux.
import { cartoEmpire } from './fromCarto.ts';

export const khmer = cartoEmpire('khmer');

import { mammalSets } from './mammals.js';
import { herpetofaunaSet } from './herpetofauna.js';
import { fishSet } from './fish.js';
import { mushroomSet } from './mushrooms.js';
import { additionalMushroomSets } from './mushrooms-extra.js';
import { treeSet } from './trees.js';
import { additionalTreeSets } from './trees-extra.js';
import { plantSet } from './plants.js';
import { plantSet2 } from './plants-2.js';
import { plantSet3 } from './plants-3.js';
import { plantSet4 } from './plants-4.js';
import { plantSet5 } from './plants-5.js';

const mammals3WithFish = {
  ...mammalSets[2],
  name: 'Zoogdieren 3 & vissen 1',
  species: [...mammalSets[2].species, ...fishSet.species]
};
const treeSets = [treeSet, ...additionalTreeSets];
const mushroomSets = [mushroomSet, ...additionalMushroomSets].map(set => ({
  ...set,
  species: set.species.map(item => ({ ...item, isMushroom: true }))
}));

export const speciesSets = [...mammalSets.slice(0, 2), mammals3WithFish, herpetofaunaSet, ...mushroomSets, ...treeSets, plantSet, plantSet2, plantSet3, plantSet4, plantSet5];

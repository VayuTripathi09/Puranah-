import { CHARACTERS, getCharacterById } from '@/data/characters';
import type { CharacterGroup, CharacterProfile } from '@/types/models';

export { CHARACTERS, getCharacterById };

export function filterCharactersByGroup(group: 'All' | CharacterGroup): CharacterProfile[] {
  if (group === 'All') return CHARACTERS;
  return CHARACTERS.filter((character) => character.group === group);
}

export function getRelatedCharacters(characterId: string): CharacterProfile[] {
  const target = getCharacterById(characterId);
  if (!target) return [];
  return target.relatedCharacterIds
    .map((id) => getCharacterById(id))
    .filter((entry): entry is CharacterProfile => Boolean(entry));
}

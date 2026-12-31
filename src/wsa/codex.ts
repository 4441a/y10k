// B1 ships the first two codex entries. Later briefs add the rest.
// Source links are kept from docs/stealth/CODEX.md.

export type CodexEntry = {
  id: string;
  title: string;
  year: string;
  text: string;
  source: string;
  unlock: string;
};

export const CODEX: CodexEntry[] = [
  {
    id: "05",
    title: "Friend or Foe",
    year: "1939–1940",
    text: "IFF was developed alongside Chain Home to tell whether a detected aircraft was friendly. Early equipment reflected the radar signal back with a characteristic modulation; later a transponder received the pulse and replied with an encoded signal. As more radar frequencies came into use, IFF moved to its own band near 150 MHz. Identity depended on a cooperative reply.",
    source: "https://crows.org/stem-blog/identification-friend-or-foe-iff/",
    unlock: "Unlocked when a contact shows a readable beacon.",
  },
  {
    id: "26",
    title: "OXCART",
    year: "1959–1968",
    text: "The CIA's A-12 OXCART was America's first stealth plane, though never completely stealth: the fuel it had to carry forced airframe changes that made it easier to track. Its shaping and radar-absorbing structures laid foundations for later stealth aircraft.",
    source: "https://www.cia.gov/stories/story/oxcart-vs-blackbird-do-you-know-the-difference/",
    unlock: "Unlocked by researching Fuel or fitting Glare Screen.",
  },
];

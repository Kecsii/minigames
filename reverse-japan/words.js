/*
  Word list for the "Reverse Japan" game.

  How to edit:
  - Each key is a difficulty level (1 = easiest). Round 1 uses level 1,
    round 2 uses level 2, and so on. If a round has no level of its own,
    the highest level is used.
  - Add, remove or rewrite words freely; keep each word in quotes and
    separate them with commas.
  - You can add a new level (e.g. 5: [...]) at any time.
  - Words are never repeated within one game; when a level runs out,
    the game borrows from the nearest level.
*/
window.WORDS = {
  // Level 1 – short, well-known words
  1: [
    "Sushi", "Ramen", "Tofu", "Miso", "Wasabi", "Matcha", "Szaké", "Udon",
    "Gyoza", "Tokió", "Kimonó", "Bonsai", "Manga", "Anime", "Karate", "Szumó",
    "Nindzsa", "Pálcika", "Gésa", "Jen"
  ],

  // Level 2 – two-word phrases
  2: [
    "Shoyu Ramen", "Miso leves", "Fuji hegy", "Zöld tea", "Kobe marha",
    "Sushi tekercs", "Rizsecet", "Szójaszósz", "Teriyaki csirke", "Japán kert",
    "Lazac nigiri", "Tempura rák", "Szaké pohár", "Bento doboz", "Tokió torony"
  ],

  // Level 3 – longer Japanese words
  3: [
    "Konnichiwa", "Sayonara", "Arigato", "Takoyaki", "Onigiri", "Edamame",
    "Harajuku", "Shinkansen", "Karaoke", "Tamagotchi", "Katsu curry",
    "Yakitori", "Kawaii", "Cseresznyevirág", "Szamurájkard"
  ],

  // Level 4 – the hardest phrases
  4: [
    "Itadakimasu", "Okonomiyaki", "Arigatou gozaimasu", "Tonkotsu ramen",
    "Gochisousama deshita", "Matcha tiramisu", "Wasabis szójaszósz",
    "Japán szakácskés", "Yakitori nyárs", "Tamagoyaki omlett",
    "Shinkansen gyorsvasút", "Cseresznyevirág-fesztivál"
  ]
};

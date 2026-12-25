// Edit this file to change the game.
// Each category needs five clues, easiest first. They are worth 100 to 500 gp.
const CATEGORIES = [
  {
    name: "Monster Manual",
    clues: [
      { clue: "It looks like a treasure chest, right up until it bites you.", answer: "What is a mimic?" },
      { clue: "This floating orb has one big central eye, ten eyestalks and no friends.", answer: "What is a beholder?" },
      { clue: "Part bear and part bird, this monster was inspired by a cheap plastic toy.", answer: "What is an owlbear?" },
      { clue: "This see-through ooze is just the right shape to fill a dungeon corridor.", answer: "What is a gelatinous cube?" },
      { clue: "This colossal, city-wrecking monster shares its name with a beast from French legend.", answer: "What is the tarrasque?" },
    ],
  },
  {
    name: "Choose Your Class",
    clues: [
      { clue: "Sneak Attack is this class's signature move.", answer: "What is a rogue?" },
      { clue: "This class fights best when furious.", answer: "What is a barbarian?" },
      { clue: "This spellcaster gets magic by making a pact with an otherworldly patron.", answer: "What is a warlock?" },
      { clue: "Wild Shape lets this class spend the afternoon as a bear.", answer: "What is a druid?" },
      { clue: "Closely tied to the Eberron setting, this class of magical inventors was missing from the 2014 Player's Handbook.", answer: "What is an artificer?" },
    ],
  },
  {
    name: "Roll for It",
    clues: [
      { clue: "You roll this die to see whether your attack hits.", answer: "What is a d20?" },
      { clue: "Strength, Dexterity, Constitution, Intelligence, Wisdom and this make up the six abilities.", answer: "What is Charisma?" },
      { clue: "Roll two of these dice together to get a number from 1 to 100.", answer: "What is a d10?" },
      { clue: "In fifth edition, an ability score of 18 gives you this modifier.", answer: "What is +4?" },
      { clue: "In fifth edition, a natural 20 on a death saving throw brings you back with this many hit points.", answer: "What is one?" },
    ],
  },
  {
    name: "The Spellbook",
    clues: [
      { clue: "This 1st-level spell fires glowing darts that never miss.", answer: "What is Magic Missile?" },
      { clue: "Bat guano and sulfur are the ingredients for this wizard favorite.", answer: "What is Fireball?" },
      { clue: "This 2nd-level spell teleports you up to 30 feet in a puff of silver.", answer: "What is Misty Step?" },
      { clue: "Revivify only works on a creature that died within this length of time.", answer: "What is one minute?" },
      { clue: "This wizard's name is attached to a magnificent mansion, a faithful hound and a private sanctum.", answer: "Who is Mordenkainen?" },
    ],
  },
  {
    name: "New Year's Quest",
    clues: [
      { clue: "Robert Burns wrote down the words to this midnight singalong.", answer: "What is \"Auld Lang Syne\"?" },
      { clue: "In Spain, people eat twelve of these as the clock strikes midnight.", answer: "What are grapes?" },
      { clue: "January is commonly said to be named for this two-faced Roman god.", answer: "Who is Janus?" },
      { clue: "This is the Scottish name for New Year's Eve.", answer: "What is Hogmanay?" },
      { clue: "The first Times Square ball drop welcomed in this year.", answer: "What is 1908?" },
    ],
  },
  {
    name: "Beyond the Table",
    clues: [
      { clue: "In this Netflix series, kids from Hawkins name monsters after ones from their D&D game.", answer: "What is Stranger Things?" },
      { clue: "Chris Pine plays a bard in this 2023 D&D movie. Name its subtitle.", answer: "What is Honor Among Thieves?" },
      { clue: "This D&D video game from Larian Studios swept the 2023 Game of the Year awards.", answer: "What is Baldur's Gate 3?" },
      { clue: "He created D&D with Dave Arneson.", answer: "Who is Gary Gygax?" },
      { clue: "D&D was first published in this year.", answer: "What is 1974?" },
    ],
  },
];

const FINAL = {
  category: "Origin Stories",
  clue: "Gen Con, the giant tabletop gaming convention, takes its name from this Wisconsin town.",
  answer: "What is Lake Geneva?",
};

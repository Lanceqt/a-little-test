// Question bank for the New Year's Eve D&D Jeopardy game.
// Format: const CATEGORIES = [{ name, group: "dnd" | "newyear" | "fantasy",
//   clues: { 100: [{ clue, answer }, ...], 200: [...], 300: [...], 400: [...], 500: [...] } }].
// The game draws one clue at random per value, so each value needs at least 2 clues.
// Difficulty rises with the value, inside every category:
//   100 - nearly everyone gets it, even someone who has never played (strong hint in the clue).
//   200 - most casual fans get it.
//   300 - a regular player or a real fan of the subject gets it.
//   400 - needs solid knowledge; a regular player has to think.
//   500 - expert level, but fair and well known to experts, never random trivia.
// FINALS are hard but guessable by reasoning in about 60 seconds; each clue carries a second hint.
// After editing, run `node tools/check-questions.js` - it checks the format, lengths,
// answer phrasing, clues that give away their answer, and duplicate answers.

const CATEGORIES = [
  {
    name: "Monster Manual",
    group: "dnd",
    clues: {
      100: [
        { clue: "It looks like a treasure chest, right up until it bites you.", answer: "What is a mimic?" },
        { clue: "This undead menace is nothing but rattling bones with a grudge.", answer: "What is a skeleton?" },
      ],
      200: [
        { clue: "This floating orb has one big central eye, ten eyestalks and no friends.", answer: "What is a beholder?" },
        { clue: "Cut this gangly green giant apart and it grows back, unless you brought fire.", answer: "What is a troll?" },
      ],
      300: [
        { clue: "This see-through ooze is just the right shape to fill a dungeon corridor.", answer: "What is a gelatinous cube?" },
        { clue: "Part bear and part bird, this monster was inspired by a cheap plastic toy.", answer: "What is an owlbear?" },
      ],
      400: [
        { clue: "This colossal, city-wrecking monster shares its name with a beast from French legend.", answer: "What is the tarrasque?" },
        { clue: "Its waving antennae turn swords and armor into corroded junk. Adventurers feed it old nails.", answer: "What is a rust monster?" },
      ],
      500: [
        { clue: "Frog-faced embodiments of chaos, these monsters spawn endlessly in the plane of Limbo.", answer: "What is a slaad?" },
        { clue: "Mind flayers answer to this other eight-letter name.", answer: "What is illithid?" },
      ],
    },
  },
  {
    name: "Choose Your Class",
    group: "dnd",
    clues: {
      100: [
        { clue: "Sneak Attack is this class's signature move.", answer: "What is a rogue?" },
        { clue: "The party's medic, this class patches wounds with magic channeled straight from a god.", answer: "What is a cleric?" },
      ],
      200: [
        { clue: "This class fights best when furious.", answer: "What is a barbarian?" },
        { clue: "This musical class fights with a lute, a cutting insult and the occasional sword.", answer: "What is a bard?" },
        { clue: "Armed with a spellbook and years of study, this class earns its magic the hard way.", answer: "What is a wizard?" },
      ],
      300: [
        { clue: "This spellcaster gets magic by making a pact with an otherworldly patron.", answer: "What is a warlock?" },
        { clue: "Wild Shape lets this class spend the afternoon as a bear.", answer: "What is a druid?" },
        { clue: "No spellbook needed: magic simply runs in this spellcaster's blood. The class debuted in the 2000 Player's Handbook.", answer: "What is a sorcerer?" },
      ],
      400: [
        { clue: "Flurry of Blows and Stunning Strike are signature moves of this bare-fisted class.", answer: "What is a monk?" },
        { clue: "Divine Smite and Find Steed are the calling cards of this oath-bound class.", answer: "What is a paladin?" },
      ],
      500: [
        { clue: "In 1975 a supplement added the game's fourth class, this sneaky one, under a name it has since retired.", answer: "What is a thief?" },
        { clue: "Closely tied to the Eberron setting, this class of magical inventors was missing from the 2014 Player's Handbook.", answer: "What is an artificer?" },
      ],
    },
  },
  {
    name: "Roll for It",
    group: "dnd",
    clues: {
      100: [
        { clue: "You roll this die to see whether your attack hits.", answer: "What is a d20?" },
        { clue: "Rolling the highest face on a d20 is always worth cheering. Players call it a crit.", answer: "What is a natural 20?" },
      ],
      200: [
        { clue: "Strength, Dexterity, Constitution, Intelligence, Wisdom and this make up the six abilities.", answer: "What is Charisma?" },
        { clue: "Roll two d20s and keep the higher one. Fifth edition gave this helpful rule a one-word name.", answer: "What is advantage?" },
      ],
      300: [
        { clue: "Roll two of these dice together to get a number from 1 to 100.", answer: "What is a d10?" },
        { clue: "In fifth edition, an ability score of 18 gives you this modifier.", answer: "What is +4?" },
      ],
      400: [
        { clue: "In the 2014 rules, a natural 20 on a death saving throw brings you back with this many hit points.", answer: "What is one?" },
        { clue: "Every character adds this bonus to rolls they are trained in. It starts at +2 and tops out at +6.", answer: "What is the proficiency bonus?" },
      ],
      500: [
        { clue: "Lou Zocchi, game-shop legend, invented this hundred-sided die that rolls like a wayward golf ball.", answer: "What is a Zocchihedron?" },
        { clue: "Mathematicians give the d20's twenty-faced shape this fancy name.", answer: "What is an icosahedron?" },
      ],
    },
  },
  {
    name: "The Spellbook",
    group: "dnd",
    clues: {
      100: [
        { clue: "This 1st-level spell fires glowing darts that never miss.", answer: "What is Magic Missile?" },
        { clue: "Cast this classic spell and your enemies cannot see you at all. The name states it plainly.", answer: "What is Invisibility?" },
      ],
      200: [
        { clue: "Bat guano and sulfur are the ingredients for this wizard favorite.", answer: "What is Fireball?" },
        { clue: "The most basic healing spell is refreshingly direct. Its name says exactly what it does.", answer: "What is Cure Wounds?" },
      ],
      300: [
        { clue: "This 2nd-level spell teleports you up to 30 feet in a puff of silver.", answer: "What is Misty Step?" },
        { clue: "Warlocks fire this crackling cantrip so often it practically defines the class.", answer: "What is Eldritch Blast?" },
      ],
      400: [
        { clue: "Revivify only works on a creature that died within this length of time.", answer: "What is one minute?" },
        { clue: "A grasping hand, a clenched fist, an interposing palm: this wizard's name goes on all of them.", answer: "Who is Bigby?" },
      ],
      500: [
        { clue: "This wizard's name is attached to a magnificent mansion, a faithful hound and a private sanctum.", answer: "Who is Mordenkainen?" },
        { clue: "A hideous laughter spell and a 2020 'Cauldron of Everything' both carry this wizard's name.", answer: "Who is Tasha?" },
      ],
    },
  },
  {
    name: "Beyond the Table",
    group: "dnd",
    clues: {
      100: [
        { clue: "In this Netflix series, kids from Hawkins name monsters after ones from their D&D game.", answer: "What is Stranger Things?" },
        { clue: "Sheldon and his scientist pals trade physics equations for D&D night on this long-running sitcom.", answer: "What is The Big Bang Theory?" },
      ],
      200: [
        { clue: "Chris Pine plays a bard in this 2023 D&D movie. Name its subtitle.", answer: "What is Honor Among Thieves?" },
        { clue: "This D&D video game from Larian Studios swept the 2023 Game of the Year awards.", answer: "What is Baldur's Gate 3?" },
      ],
      300: [
        { clue: "He created D&D with Dave Arneson.", answer: "Who is Gary Gygax?" },
        { clue: "On this hit web series, a table of professional voice actors streams their D&D campaign.", answer: "What is Critical Role?" },
      ],
      400: [
        { clue: "D&D was first published in this year.", answer: "What is 1974?" },
        { clue: "This baby unicorn tagged along with the lost kids in the 1983 D&D cartoon.", answer: "Who is Uni?" },
      ],
      500: [
        { clue: "A single horn, a nightmare mount and a villain's cackle: this menace chased the kids of the 1983 D&D cartoon.", answer: "Who is Venger?" },
        { clue: "D&D's struggling publisher TSR was bought by Magic maker Wizards of the Coast in this year.", answer: "What is 1997?" },
      ],
    },
  },
  {
    name: "Species & Kin",
    group: "dnd",
    clues: {
      100: [
        { clue: "Short, stout and partial to ale, this bearded species digs deep for gold.", answer: "What is a dwarf?" },
        { clue: "Pointy ears, centuries of life and a mean bow hand: that is this woodland species.", answer: "What is an elf?" },
      ],
      200: [
        { clue: "Cheerful little farmers with furry feet, they got their start as Tolkien's hobbits under this other name.", answer: "What is a halfling?" },
        { clue: "Garden statues show this small species fishing. In D&D they are curious tinkerers and pranksters.", answer: "What is a gnome?" },
      ],
      300: [
        { clue: "Horns, a tail and a devil in the family tree: this species wears its infernal heritage on the outside.", answer: "What is a tiefling?" },
        { clue: "This dark branch of elfkind dwells in the Underdark and serves the spider goddess Lolth.", answer: "What is a drow?" },
      ],
      400: [
        { clue: "Eberron's Last War mass-produced this species of living constructs, soldiers of wood, steel and magic.", answer: "What is a warforged?" },
        { clue: "Insatiable curiosity drives this feline species to wander far from its jungle home, chasing every rumor.", answer: "What is a tabaxi?" },
      ],
      500: [
        { clue: "Fearless, talkative and forever 'borrowing' trinkets, this small Dragonlance species pockets anything loose.", answer: "What is a kender?" },
        { clue: "The heavenly opposite of the devil-blooded, this species carries a hint of angel in its blood.", answer: "What is an aasimar?" },
      ],
    },
  },
  {
    name: "Dragon Lore",
    group: "dnd",
    clues: {
      100: [
        { clue: "This chromatic dragon breathes fire and sleeps on gold, and its scales match its temper.", answer: "What is a red dragon?" },
        { clue: "Old stories call dragons 'wyrms', so a newly hatched one goes by this name.", answer: "What is a wyrmling?" },
      ],
      200: [
        { clue: "This desert-dwelling chromatic dragon breathes a line of crackling lightning.", answer: "What is a blue dragon?" },
        { clue: "The smallest and least clever chromatic dragon makes up for it with a breath of killing frost.", answer: "What is a white dragon?" },
      ],
      300: [
        { clue: "Red, blue, green, black and white: the five evil dragon breeds answer to this colorful collective name.", answer: "What are chromatic dragons?" },
        { clue: "Gold, silver, copper and their kin: the good dragon breeds share this shiny collective name.", answer: "What are metallic dragons?" },
        { clue: "One good dragon shares its name with this alloy, famous for statues, bells and third place.", answer: "What is bronze?" },
      ],
      400: [
        { clue: "Slay a dragon and an evil cult may raise it again as this bone-and-shadow undead horror.", answer: "What is a dracolich?" },
        { clue: "Known as the Platinum Dragon, this noble ruler leads all good dragonkind.", answer: "Who is Bahamut?" },
      ],
      500: [
        { clue: "The dragons of amethyst, topaz and sapphire answer to this ruby-red sovereign, whose scales match July's birthstone.", answer: "Who is Sardior?" },
        { clue: "Neutral and psionically gifted, these dragons come in amethyst, crystal, emerald, sapphire and topaz varieties.", answer: "What are gem dragons?" },
      ],
    },
  },
  {
    name: "Magic Items",
    group: "dnd",
    clues: {
      100: [
        { clue: "Adventurers chug this famous red drink to patch their wounds. Every video game has one.", answer: "What is a potion of healing?" },
        { clue: "Wear this legendary ring and speak your wishes: its very name tells you exactly how many you get.", answer: "What is a ring of three wishes?" },
      ],
      200: [
        { clue: "This famous satchel carries a whole wagonload inside without ever getting heavier.", answer: "What is a bag of holding?" },
        { clue: "Unroll this black cloth circle on the floor and climb into a genuine hole.", answer: "What is a portable hole?" },
      ],
      300: [
        { clue: "Sit on this cleaning tool, speak the command word, and soar.", answer: "What is a broom of flying?" },
        { clue: "Click this metal rod in midair and it stays put, ignoring gravity, until you click it again.", answer: "What is an immovable rod?" },
      ],
      400: [
        { clue: "Draw from this infamous card deck and you might win a small castle, or simply blink out of existence.", answer: "What is the deck of many things?" },
        { clue: "Anything this floating black orb touches is erased from existence, a classic dungeon peril.", answer: "What is a sphere of annihilation?" },
      ],
      500: [
        { clue: "It looks like a big sealed barrel, but pull the levers and it sprouts claws and walks the sea floor like a lobster.", answer: "What is the Apparatus of Kwalish?" },
        { clue: "Borrowed from Jack Vance's fiction, these magic crystals orbit their owner's head and grant lasting powers.", answer: "What are Ioun stones?" },
      ],
    },
  },
  {
    name: "Gods & Powers",
    group: "dnd",
    clues: {
      100: [
        { clue: "Clerics get their spells by praying to one of these higher powers.", answer: "What is a deity?" },
        { clue: "Clerics channel divine magic through this handheld emblem of their faith.", answer: "What is a holy symbol?" },
      ],
      200: [
        { clue: "Drow priestesses serve this Demon Queen of Spiders, whose realm is a web-filled layer of the Abyss.", answer: "Who is Lolth?" },
        { clue: "Five heads, five colors and one terrible temper: this queen rules the evil dragons.", answer: "Who is Tiamat?" },
      ],
      300: [
        { clue: "The Weave, the source of all magic in the Realms, belongs to this goddess.", answer: "Who is Mystra?" },
        { clue: "Dwarves honor this creator god of the forge, known as the Soul Forger.", answer: "Who is Moradin?" },
      ],
      400: [
        { clue: "Adventurers in the Realms whisper a prayer to this goddess of luck before every risky roll.", answer: "Who is Tymora?" },
        { clue: "The one-eyed orc god Gruumsh is the sworn enemy of this creator of the elves.", answer: "Who is Corellon?" },
      ],
      500: [
        { clue: "Above every god of the Realms sits this overlord, whose name is only two letters long.", answer: "Who is Ao?" },
        { clue: "In this cataclysm the gods of the Realms were cast down to walk as mortals, sparking a trilogy of novels.", answer: "What is the Time of Troubles?" },
        { clue: "This stern god of the dead judges each soul in the City of Judgment, a strange career for a former mercenary.", answer: "Who is Kelemvor?" },
        { clue: "Storms obey this destructive god, leader of the Realms' Deities of Fury alongside Umberlee and Auril.", answer: "Who is Talos?" },
      ],
    },
  },
  {
    name: "The Forgotten Realms",
    group: "dnd",
    clues: {
      100: [
        { clue: "The City of Splendors, grand port of the Realms, wraps up its name with the word 'deep'.", answer: "What is Waterdeep?" },
        { clue: "This walled river city shares its name with Larian's blockbuster game.", answer: "What is Baldur's Gate?" },
      ],
      200: [
        { clue: "Most fifth-edition adventures unfold along this appropriately named stretch of Faerun's western shore.", answer: "What is the Sword Coast?" },
        { clue: "This frozen northern region, home to Ten Towns, gave its name to a classic video game from 2000.", answer: "What is Icewind Dale?" },
      ],
      300: [
        { clue: "This famous tavern keeps a well in its floor, one that drops adventurers straight into Undermountain.", answer: "What is the Yawning Portal?" },
        { clue: "Drizzt was born in this underground city of the drow, where noble houses scheme in the dark. Its name is a mouthful.", answer: "What is Menzoberranzan?" },
      ],
      400: [
        { clue: "Players say 'the Forgotten Realms', but the world itself is called this. Faerun is just its best-known continent.", answer: "What is Toril?" },
        { clue: "A silver harp pins the members of this secret network of spies, bards and meddlers for good.", answer: "What are the Harpers?" },
      ],
      500: [
        { clue: "This Netherese archmage tried to seize a goddess's power and broke magic itself. The day is remembered as his Folly.", answer: "Who is Karsus?" },
        { clue: "Once the crown jewel of elven civilization, this ruined city now draws adventurers into its shattered towers.", answer: "What is Myth Drannor?" },
      ],
    },
  },
  {
    name: "Heroes & Villains",
    group: "dnd",
    clues: {
      100: [
        { clue: "Stranger Things gave its season four villain the name of this legendary D&D lich, who lost a hand and an eye.", answer: "Who is Vecna?" },
        { clue: "Stranger Things named its first monster for this two-headed prince of demons from D&D lore.", answer: "Who is Demogorgon?" },
      ],
      200: [
        { clue: "A drow ranger with a scimitar in each hand and a panther named Guenhwyvar, he walked out of the Underdark and into bestseller lists.", answer: "Who is Drizzt?" },
        { clue: "This vampire mastermind has ruled the gloomy valley of Barovia from Castle Ravenloft since 1983.", answer: "Who is Strahd?" },
      ],
      300: [
        { clue: "The Realms' most self-promoting loremaster puts his name on guidebooks and turns up in Baldur's Gate 3.", answer: "Who is Volo?" },
        { clue: "The Realms' own Merlin, a crotchety old wizard of Shadowdale with a pipe and a long grey beard.", answer: "Who is Elminster?" },
      ],
      400: [
        { clue: "This archlich's tomb designs have been killing characters since 1978, and his second one sits in the jungles of Chult.", answer: "Who is Acererak?" },
        { clue: "An assassin with a jeweled dagger and no friends, this killer is the great rival of a certain drow ranger.", answer: "Who is Artemis Entreri?" },
      ],
      500: [
        { clue: "A death knight of Dragonlance fallen from grace, he later ruled a haunted domain in Ravenloft's mists.", answer: "Who is Lord Soth?" },
        { clue: "The shape-shifting Witch-Queen of Aglarond, a Chosen of Mystra who rules her realm by raw magical power.", answer: "Who is the Simbul?" },
      ],
    },
  },
  {
    name: "Famous Adventures",
    group: "dnd",
    clues: {
      100: [
        { clue: "One long adventure story told over months of game sessions. Armies march to the same word.", answer: "What is a campaign?" },
        { clue: "Kick in the door, slay the monster, loot the chest, repeat: this nickname describes that classic style of adventure.", answer: "What is a dungeon crawl?" },
      ],
      200: [
        { clue: "This 2016 gothic hit brought Ravenloft's vampire master back for a whole new generation.", answer: "What is Curse of Strahd?" },
        { clue: "The 2014 Starter Set sent brand-new players to the frontier town of Phandalin in this adventure.", answer: "What is the Lost Mine of Phandelver?" },
      ],
      300: [
        { clue: "Acererak waits in the jungle peninsula of Chult in this 2017 deathtrap whose title promises total destruction.", answer: "What is Tomb of Annihilation?" },
        { clue: "Published in 1978, this deadly Gygax dungeon was made to humble players who thought their characters could not die.", answer: "What is the Tomb of Horrors?" },
      ],
      400: [
        { clue: "Recover three stolen swords, Blackrazor, Wave and Whelm, in this quirky 1979 dungeon run by a mad wizard.", answer: "What is White Plume Mountain?" },
        { clue: "Demon lords rampage through the Underdark in this 2015 adventure. The title suggests how deep the trouble runs.", answer: "What is Out of the Abyss?" },
      ],
      500: [
        { clue: "Halaster Blackcloak's twenty-plus-level dungeon beneath Waterdeep fills this 2018 megadungeon adventure.", answer: "What is Dungeon of the Mad Mage?" },
        { clue: "The classic 1980 module sends adventurers marching into Lolth's web-strewn home plane.", answer: "What is Queen of the Demonweb Pits?" },
      ],
    },
  },
  {
    name: "Conditions",
    group: "dnd",
    clues: {
      100: [
        { clue: "Drink from the wrong flask and this condition's name is exactly what the flask contained.", answer: "What is poisoned?" },
        { clue: "Down at zero hit points you are not dead yet, but under this condition you cannot see, move or hear the cleric panic.", answer: "What is unconscious?" },
      ],
      200: [
        { clue: "Meet a basilisk's gaze without a mirror and you will end up in this condition, literally stone cold.", answer: "What is petrified?" },
        { clue: "A blinding flash or a fistful of sand leaves you in this condition: you cannot see, and enemies swing at you freely.", answer: "What is blinded?" },
      ],
      300: [
        { clue: "The vampire's gaze leaves you in this condition, and suddenly they seem like a dear friend you would never attack.", answer: "What is charmed?" },
        { clue: "Under this condition you cannot willingly get closer to whatever scared you. Running away is encouraged.", answer: "What is frightened?" },
      ],
      400: [
        { clue: "This long-winded condition is the rules' polite way of benching you: no actions, no reactions.", answer: "What is incapacitated?" },
        { clue: "Hunger, forced marches and sleepless watches stack up this condition, one of the few that comes in levels.", answer: "What is exhaustion?" },
      ],
      500: [
        { clue: "Caught in a net, your speed drops to zero and enemies hit you more easily, but you can still act. Name the condition.", answer: "What is restrained?" },
        { clue: "In the 2014 rules, any attack that lands on a paralyzed creature from five feet away is automatically this.", answer: "What is a critical hit?" },
      ],
    },
  },
  {
    name: "Adventuring Gear",
    group: "dnd",
    clues: {
      100: [
        { clue: "One copper piece buys some light: this flaming stick is the dungeon crawler's trusty nightlight.", answer: "What is a torch?" },
        { clue: "No adventurer leaves home without fifty feet of this, knotted, tied, climbed and occasionally tripped over.", answer: "What is rope?" },
      ],
      200: [
        { clue: "Cheaper than a rogue's fingers, this famously long stick pokes every flagstone, statue and suspicious chest first.", answer: "What is a ten-foot pole?" },
        { clue: "Toss it over the wall, tug until it bites, then climb the line tied to this clawed metal tool.", answer: "What is a grappling hook?" },
      ],
      300: [
        { clue: "Locks, traps and hinges all fear this slim kit of picks and files, the rogue's best friend.", answer: "What are thieves' tools?" },
        { clue: "Scatter these spiked jacks behind you and pursuers become an orchestra of hopping and howling.", answer: "What are caltrops?" },
      ],
      400: [
        { clue: "This sticky, jelly-like brew ignites on contact, fantasy's answer to napalm, sold in flasks.", answer: "What is alchemist's fire?" },
        { clue: "No spells needed: this kit of bandages and splints stabilizes a dying friend.", answer: "What is a healer's kit?" },
      ],
      500: [
        { clue: "White Plume Mountain's deadliest prize, this soul-hungry sword has a blade like a starry night sky.", answer: "What is Blackrazor?" },
        { clue: "This artifact struck down Miska the Wolf-Spider, then broke and scattered across the planes.", answer: "What is the Rod of Seven Parts?" },
      ],
    },
  },
  {
    name: "D&D History",
    group: "dnd",
    clues: {
      100: [
        { clue: "D&D turned fifty in 2024, so it was born in this disco-filled decade.", answer: "What is the 1970s?" },
        { clue: "Every D&D table needs one of these to run the world and play all the monsters. Players shorten it to DM.", answer: "What is a Dungeon Master?" },
      ],
      200: [
        { clue: "Before Wizards took over, this company published D&D. Its three initials stood for Tactical Studies Rules.", answer: "What is TSR?" },
        { clue: "Today's publisher of D&D also gave the world Magic: The Gathering.", answer: "What is Wizards of the Coast?" },
      ],
      300: [
        { clue: "D&D's other co-creator, he ran the home campaign that showed Gygax what a roleplaying game could be.", answer: "Who is Dave Arneson?" },
        { clue: "Before there was a roleplaying game, Gygax co-wrote this medieval miniatures wargame, named for what knights wear.", answer: "What is Chainmail?" },
        { clue: "In the 1980s this nationwide fear branded D&D a corrupter of youth, and even 60 Minutes covered it.", answer: "What is the satanic panic?" },
      ],
      400: [
        { clue: "Gygax's home campaign grew into this classic setting, named for the castle and city where his players adventured.", answer: "What is Greyhawk?" },
        { clue: "For more than thirty years this was D&D's official magazine, delivering new monsters, spells and lore.", answer: "What is Dragon magazine?" },
      ],
      500: [
        { clue: "In 2000 this openly licensed rules engine let any publisher make D&D-compatible games, borrowing the twenty-sider's name.", answer: "What is the d20 System?" },
        { clue: "Arneson's home campaign setting, published in 1975 as the game's second supplement, was this land.", answer: "What is Blackmoor?" },
      ],
    },
  },
  {
    name: "The Planes",
    group: "dnd",
    clues: {
      100: [
        { clue: "Devils by the legion call this nine-layered lower plane home, and its name starts with a number.", answer: "What are the Nine Hells?" },
        { clue: "This bottomless lower plane breeds demons without number, and its name is a common word for the fathomless deep.", answer: "What is the Abyss?" },
      ],
      200: [
        { clue: "This bright, dreamlike mirror of the mortal world is home to pixies, satyrs and scheming faerie courts.", answer: "What is the Feywild?" },
        { clue: "This cold plane is the mortal world's gloomy twin, where color and hope both drain away.", answer: "What is the Shadowfell?" },
      ],
      300: [
        { clue: "Flame, sea, stone and sky: the four great inner planes of the cosmos are collectively named for these building blocks.", answer: "What are the Elemental planes?" },
        { clue: "Lawful good souls climb this seven-layered holy mountain toward perfect peace.", answer: "What is Mount Celestia?" },
      ],
      400: [
        { clue: "Planar scholars have this other name for the devils' home plane. It rhymes with 'gator'.", answer: "What is Baator?" },
        { clue: "This ring-shaped city of doors connects every plane, floating above the Spire at the multiverse's heart.", answer: "What is Sigil?" },
      ],
      500: [
        { clue: "The City of Doors has this silent, floating ruler, whose shadow alone can shred anyone who crosses her.", answer: "Who is the Lady of Pain?" },
        { clue: "This plane forms the great ring's hub, holding the portal-towns beneath the endlessly tall Spire.", answer: "What are the Outlands?" },
      ],
    },
  },
  {
    name: "Weapons & Armor",
    group: "dnd",
    clues: {
      100: [
        { clue: "The knight's classic: a long metal blade on a grip, with a crossguard to protect your hand.", answer: "What is a sword?" },
        { clue: "Strap this to your forearm and incoming blows become someone else's problem.", answer: "What is a shield?" },
      ],
      200: [
        { clue: "Thin, pointy and quick, this sword is the duelist's and the swashbuckler's favorite.", answer: "What is a rapier?" },
        { clue: "Two hands, one huge crescent blade: this oversized axe is the barbarian's favorite skull-splitter.", answer: "What is a greataxe?" },
      ],
      300: [
        { clue: "Curved like a crescent moon, this slashing blade is Drizzt's weapon of choice. He carries two.", answer: "What is a scimitar?" },
        { clue: "Rivets and spikes turn a leather jacket into this rogue-favorite light armor.", answer: "What is studded leather?" },
      ],
      400: [
        { clue: "One 'snicker-snack' and off comes the head: on a perfect roll, this Jabberwocky poem blade does exactly that.", answer: "What is a vorpal sword?" },
        { clue: "Armor forged from this miracle metal is so light and quiet that even a sneaking rogue stays silent.", answer: "What is mithral?" },
      ],
      500: [
        { clue: "This legendary paladin's blade carries a +3 and an aura that shields the allies fighting at your side.", answer: "What is a Holy Avenger?" },
        { clue: "In fifth edition, armor of this near-unbreakable mythic metal turns every critical hit against the wearer into a normal one.", answer: "What is adamantine?" },
      ],
    },
  },
  {
    name: "Other Worlds",
    group: "dnd",
    clues: {
      100: [
        { clue: "The Dragonlance setting takes its name from these long pole weapons, leveled from dragonback.", answer: "What is a lance?" },
        { clue: "D&D's Theros setting has meddling gods, hydras and heroic quests, all inspired by the myths of this country.", answer: "What is Greece?" },
      ],
      200: [
        { clue: "In this wild setting, spell-casting galleons sail between crystal spheres through the void.", answer: "What is Spelljammer?" },
        { clue: "This gothic-horror setting of castles, vampires and mists takes its name from a bird's roost.", answer: "What is Ravenloft?" },
      ],
      300: [
        { clue: "Strahd rules this mist-locked land of dread, where every exit is an illusion.", answer: "What is Barovia?" },
        { clue: "Airships, lightning rails and wide-open magic define this pulp-noir setting created by Keith Baker.", answer: "What is Eberron?" },
      ],
      400: [
        { clue: "No gods, scarce metal and mind powers everywhere: this scorched desert setting makes survival the whole game.", answer: "What is Dark Sun?" },
        { clue: "The Dragonlance saga unfolds on this world, whose name rhymes with 'sin'.", answer: "What is Krynn?" },
      ],
      500: [
        { clue: "Sorcerer-kings rule the city-states of this burned-out desert world, which has a five-letter name.", answer: "What is Athas?" },
        { clue: "Greyhawk's planet is called this: Earth with a fancier first letter.", answer: "What is Oerth?" },
        { clue: "In D&D's spacefaring setting, this is the name for the airless void around a world and its sun.", answer: "What is wildspace?" },
      ],
    },
  },
  {
    name: "New Year's Quest",
    group: "newyear",
    clues: {
      100: [
        { clue: "Robert Burns wrote down the words to this midnight singalong.", answer: "What is Auld Lang Syne?" },
        { clue: "Toast midnight with this bubbly named for the French region where it is made.", answer: "What is champagne?" },
      ],
      200: [
        { clue: "In Spain, people eat twelve of these as the clock strikes midnight.", answer: "What are grapes?" },
        { clue: "Gunpowder came from this country, and its Lunar New Year fireworks shows are legendary.", answer: "What is China?" },
      ],
      300: [
        { clue: "January is commonly said to be named for this two-faced Roman god.", answer: "Who is Janus?" },
        { clue: "At midnight, people in Denmark climb onto these pieces of furniture and leap into the new year.", answer: "What are chairs?" },
      ],
      400: [
        { clue: "In Scotland, luck follows the first person to cross your threshold after midnight, ideally a tall dark-haired visitor, called this.", answer: "What is the first-foot?" },
        { clue: "This is the Scottish name for New Year's Eve.", answer: "What is Hogmanay?" },
        { clue: "Some Orthodox churches mark the New Year on January 14, since they never left this Caesar-era calendar.", answer: "What is the Julian calendar?" },
      ],
      500: [
        { clue: "Ancient Babylon welcomed spring with this twelve-day New Year festival honoring Marduk.", answer: "What is Akitu?" },
        { clue: "The first Times Square ball drop welcomed in this year.", answer: "What is 1908?" },
      ],
    },
  },
  {
    name: "Around the World",
    group: "newyear",
    clues: {
      100: [
        { clue: "In the Philippines, New Year outfits favor this round print, because circles look like coins and coins mean luck.", answer: "What are polka dots?" },
        { clue: "Italian shops stock it every December: lucky New Year's underwear in this fiery color, traditionally given as a gift.", answer: "What is red?" },
      ],
      200: [
        { clue: "Southern New Year tables serve these pale beans beside greens, superstition's coins and cash on a plate.", answer: "What are black-eyed peas?" },
        { clue: "At Lunar New Year, elders slip money to children inside these bright paper packets.", answer: "What are red envelopes?" },
      ],
      300: [
        { clue: "In Japan, long noodles mean a long life, so New Year's Eve ends with a slurp of this buckwheat pasta.", answer: "What is soba?" },
        { clue: "Italians ring in the year eating this coin-shaped legume, prosperity you can chew.", answer: "What are lentils?" },
      ],
      400: [
        { clue: "The Persian New Year falls on the spring equinox, and its name means 'new day'.", answer: "What is Nowruz?" },
        { clue: "In this Nordic country, people smash old plates against their friends' front doors for luck on New Year's Eve.", answer: "What is Denmark?" },
      ],
      500: [
        { clue: "Thailand's traditional mid-April New Year doubles as a nationwide water fight. The festival is called this.", answer: "What is Songkran?" },
        { clue: "Japanese temples ring in the year with this many bell tolls, one for each worldly attachment.", answer: "What is 108?" },
      ],
    },
  },
  {
    name: "Time & Calendars",
    group: "newyear",
    clues: {
      100: [
        { clue: "February gets an extra day in this kind of year. 2024 was one, and 2028 will be too.", answer: "What is a leap year?" },
        { clue: "Ten! Nine! Eight! The crowd chants this word for the last stretch before midnight, and rockets do it at launch.", answer: "What is a countdown?" },
      ],
      200: [
        { clue: "Most of the world uses this calendar, named for the pope who fixed Caesar's drifting one.", answer: "What is the Gregorian calendar?" },
        { clue: "When midnight strikes in New York, Big Ben is already chiming five in the morning in this capital.", answer: "What is London?" },
      ],
      300: [
        { clue: "This zigzag line down the middle of the Pacific decides which country greets the new year first.", answer: "What is the International Date Line?" },
        { clue: "The Northern Hemisphere's shortest day of the year lands around December 21, and it is called this.", answer: "What is the winter solstice?" },
      ],
      400: [
        { clue: "Century years skip leap day unless 400 divides them evenly. This was the most recent year to skip one.", answer: "What is 1900?" },
        { clue: "September literally means 'seventh month', a leftover from a Roman year that once began in this war-god month.", answer: "What is March?" },
      ],
      500: [
        { clue: "Now and then the world's clocks pause for one extra beat before June 30 or December 31 turns. The added beat is called this.", answer: "What is a leap second?" },
        { clue: "In this year Italy and Spain went to sleep on October 4 and woke up on October 15, papal calendar surgery at work.", answer: "What is 1582?" },
      ],
    },
  },
  {
    name: "New Year in History",
    group: "newyear",
    clues: {
      100: [
        { clue: "Planes were supposed to fall from the sky when 1999 became 2000. This computer bug scare got the blame.", answer: "What is Y2K?" },
        { clue: "This Roman leader reformed the calendar, and July is named for him.", answer: "Who is Julius Caesar?" },
      ],
      200: [
        { clue: "College football's famous January first bowl game shares its name with a flower and a parade.", answer: "What is the Rose Bowl?" },
        { clue: "Crowds cram into this Manhattan crossroads every December 31 to watch a ball come down.", answer: "What is Times Square?" },
      ],
      300: [
        { clue: "On January 1 of this Civil War year, Lincoln's Emancipation Proclamation took effect.", answer: "What is 1863?" },
        { clue: "On New Year's Eve 1879, crowds flocked to Menlo Park to marvel at Thomas Edison's newest invention.", answer: "What is the light bulb?" },
        { clue: "This island gateway for immigrants opened its doors on New Year's Day 1892.", answer: "What is Ellis Island?" },
      ],
      400: [
        { clue: "Comics, costumes and string bands strut through Philadelphia every New Year's Day in this parade.", answer: "What is the Mummers Parade?" },
        { clue: "This Russian president stunned the world by resigning on New Year's Eve 1999, handing power to a young Putin.", answer: "Who is Boris Yeltsin?" },
      ],
      500: [
        { clue: "The euro finally hit pockets as real coins and notes on January 1 of this year.", answer: "What is 2002?" },
        { clue: "On January 1, 1660, this London navy official began the diary that later described the Great Fire.", answer: "Who is Samuel Pepys?" },
      ],
    },
  },
  {
    name: "Songs & Toasts",
    group: "newyear",
    clues: {
      100: [
        { clue: "ABBA's New Year anthem is titled with this three-word greeting, the very one you will shout at midnight.", answer: "What is Happy New Year?" },
        { clue: "Nearly every year since 1907, this object has slid down a pole above Times Square at midnight.", answer: "What is the ball?" },
      ],
      200: [
        { clue: "Raise your glass, clink and wish the room good health. This ritual shares its name with burnt bread.", answer: "What is a toast?" },
        { clue: "U2 sings 'New Year's Day', and the band's frontman goes by this one-word stage name.", answer: "Who is Bono?" },
      ],
      300: [
        { clue: "For decades this host's Rockin' Eve owned Times Square on New Year's, and folks called him America's oldest teenager.", answer: "Who is Dick Clark?" },
        { clue: "As the party sings Auld Lang Syne, George Bailey learns he is the richest man in town in this 1946 classic.", answer: "What is It's a Wonderful Life?" },
        { clue: "Across Japan, December brings orchestra after orchestra performing this composer's Ninth, whose 'Ode to Joy' rings in the year.", answer: "Who is Beethoven?" },
      ],
      400: [
        { clue: "Each January first, the Philharmonic of this city waltzes the world into the new year, heavy on the Strauss family.", answer: "What is Vienna?" },
        { clue: "Dan Fogelberg's 1980 hit about old flames meeting in a grocery store riffs on the traditional New Year song's title.", answer: "What is Same Old Lang Syne?" },
      ],
      500: [
        { clue: "This bandleader's Royal Canadians played in midnight for decades. They called him Mr. New Year's Eve.", answer: "Who is Guy Lombardo?" },
        { clue: "This Guys and Dolls songwriter also wrote 'What Are You Doing New Year's Eve?'", answer: "Who is Frank Loesser?" },
      ],
    },
  },
  {
    name: "Middle-earth",
    group: "fantasy",
    clues: {
      100: [
        { clue: "This grey wizard sends thirteen dwarves and one hobbit off toward a dragon.", answer: "Who is Gandalf?" },
        { clue: "Forged in Mount Doom, this little gold band corrupts its bearer and must be destroyed.", answer: "What is the One Ring?" },
      ],
      200: [
        { clue: "Once a river creature named Smeagol, this wretch lost his 'precious' to a burgling hobbit.", answer: "Who is Gollum?" },
        { clue: "Hobbits farm, feast and ignore the outside world in this gentle green homeland.", answer: "What is the Shire?" },
      ],
      300: [
        { clue: "The horse-lords of this kingdom ride to Gondor's rescue.", answer: "What is Rohan?" },
        { clue: "In Moria, Gandalf stands on the bridge and refuses passage to this demon of shadow and flame.", answer: "What is a Balrog?" },
      ],
      400: [
        { clue: "Tolkien's son Christopher assembled this 1977 book of Middle-earth's ancient myths.", answer: "What is The Silmarillion?" },
        { clue: "This merry fellow in yellow boots sings in the Old Forest, but Peter Jackson's films left him out.", answer: "Who is Tom Bombadil?" },
      ],
      500: [
        { clue: "Called Melkor once, this first Dark Lord taught Sauron everything evil.", answer: "Who is Morgoth?" },
        { clue: "A mariner and Elrond's father, he sails the sky as a star with a silmaril on his brow.", answer: "Who is Earendil?" },
      ],
    },
  },
  {
    name: "Harry Potter",
    group: "fantasy",
    clues: {
      100: [
        { clue: "Young witches and wizards learn their craft at this school of witchcraft and wizardry.", answer: "What is Hogwarts?" },
        { clue: "He Who Must Not Be Named, this dark wizard killed Harry's parents.", answer: "Who is Voldemort?" },
      ],
      200: [
        { clue: "The brightest witch of her age, she is Harry's book-loving friend with a cat named Crookshanks.", answer: "Who is Hermione?" },
        { clue: "Harry's snowy messenger bird goes by this name.", answer: "Who is Hedwig?" },
      ],
      300: [
        { clue: "Cedric Diggory's house at Hogwarts has this name and a badger for a symbol.", answer: "What is Hufflepuff?" },
        { clue: "This magical parchment shows everyone's whereabouts inside the castle. Mischief managed.", answer: "What is the Marauder's Map?" },
        { clue: "Read the Mirror of Erised's name backwards and you get exactly what it shows you: this.", answer: "What is desire?" },
      ],
      400: [
        { clue: "This alchemist was a real historical figure, and in the books he made the Philosopher's Stone.", answer: "Who is Nicolas Flamel?" },
        { clue: "Three brothers cheated Death, who gifted the Elder Wand, the Resurrection Stone and this third Hallow.", answer: "What is the Cloak of Invisibility?" },
      ],
      500: [
        { clue: "The dark wizard Grindelwald built a prison for his opponents and later occupied it himself. It goes by this name.", answer: "What is Nurmengard?" },
        { clue: "Viktor Krum's wand came from this European wandmaker, who once owned the Elder Wand.", answer: "Who is Gregorovitch?" },
      ],
    },
  },
  {
    name: "Greek Myths",
    group: "fantasy",
    clues: {
      100: [
        { clue: "This king of the Greek gods hurls thunderbolts from Olympus.", answer: "Who is Zeus?" },
        { clue: "Her hair is full of snakes, and one look at her turns you to stone.", answer: "Who is Medusa?" },
      ],
      200: [
        { clue: "The Greeks 'gifted' this hollow wooden thing to Troy, and soldiers poured out of it at night.", answer: "What is the Trojan Horse?" },
        { clue: "Flying too close to the sun, this waxen-winged youth took an unplanned swim.", answer: "Who is Icarus?" },
        { clue: "She opened the jar that loosed every evil on the world, leaving only hope inside.", answer: "Who is Pandora?" },
      ],
      300: [
        { clue: "Half man and half bull, this monster prowls the labyrinth that Daedalus built.", answer: "What is the Minotaur?" },
        { clue: "Dipped in the Styx by the heel, this hero's weak spot gave us a body-part term.", answer: "Who is Achilles?" },
        { clue: "Jason and the Argonauts sailed this ship, named for its builder Argus.", answer: "What is the Argo?" },
      ],
      400: [
        { clue: "His music charmed Hades himself, until he looked back and lost Eurydice forever.", answer: "Who is Orpheus?" },
        { clue: "She gave Theseus a ball of thread so he could find his way back out of the labyrinth.", answer: "Who is Ariadne?" },
      ],
      500: [
        { clue: "This goddess of discord tossed the golden apple that started the Trojan War.", answer: "Who is Eris?" },
        { clue: "Forever reaching for fruit and water he can never touch, this king gave us a verb for teasing.", answer: "Who is Tantalus?" },
      ],
    },
  },
  {
    name: "Norse Myths",
    group: "fantasy",
    clues: {
      100: [
        { clue: "This thunder god rides a goat-drawn chariot and throws a hammer that always comes back.", answer: "Who is Thor?" },
        { clue: "This one-eyed Allfather traded an eye for wisdom and rides an eight-legged horse.", answer: "Who is Odin?" },
      ],
      200: [
        { clue: "This shape-shifting trickster keeps causing problems for the gods, and Marvel cast Tom Hiddleston.", answer: "Who is Loki?" },
        { clue: "The gods meet their doom in this final battle that burns the nine worlds.", answer: "What is Ragnarok?" },
        { clue: "Fallen warriors chosen by valkyries feast forever in Odin's golden hall.", answer: "What is Valhalla?" },
      ],
      300: [
        { clue: "The nine worlds hang from this immense ash tree, squirrel included.", answer: "What is Yggdrasil?" },
        { clue: "Thor's hammer goes by this name, and it returns to his hand when thrown.", answer: "What is Mjolnir?" },
      ],
      400: [
        { clue: "This watchman of the gods can hear grass grow and guards the rainbow bridge.", answer: "Who is Heimdall?" },
        { clue: "This monstrous wolf bit off the god Tyr's hand when the gods tricked him into a magic ribbon.", answer: "Who is Fenrir?" },
      ],
      500: [
        { clue: "This collection of Old Norse poems survives thanks to a 13th-century Icelandic manuscript.", answer: "What is the Poetic Edda?" },
        { clue: "This serpent is so vast it encircles Midgard, biting its own tail, and it is destined to face Thor.", answer: "What is Jormungandr?" },
      ],
    },
  },
  {
    name: "Fairy Tales",
    group: "fantasy",
    clues: {
      100: [
        { clue: "She loses a glass slipper on the palace steps at midnight.", answer: "Who is Cinderella?" },
        { clue: "He huffs, he puffs, and he blows down two substandard pig houses.", answer: "Who is the Big Bad Wolf?" },
      ],
      200: [
        { clue: "She lets down her long, long hair from a tower with no stairs.", answer: "Who is Rapunzel?" },
        { clue: "This brother-and-sister pair follows a breadcrumb trail to a candy house.", answer: "Who are Hansel and Gretel?" },
      ],
      300: [
        { clue: "This imp spins straw into gold and demands a firstborn as payment, unless you can guess his name.", answer: "Who is Rumpelstiltskin?" },
        { clue: "This colorful musician first lured rats and then children out of a German town.", answer: "Who is the Pied Piper?" },
        { clue: "This Danish author wrote 'The Little Mermaid' and 'The Ugly Duckling'.", answer: "Who is Hans Christian Andersen?" },
      ],
      400: [
        { clue: "This grim nobleman gave his bride every key to the house but forbade her to open one door.", answer: "Who is Bluebeard?" },
        { clue: "In Slavic tales, this witch lives in a hut that walks around on chicken legs.", answer: "Who is Baba Yaga?" },
      ],
      500: [
        { clue: "This French author's 1697 fairy tale collection gave us Cinderella's glass slipper and the sleeping beauty herself.", answer: "Who is Charles Perrault?" },
        { clue: "Every night these princesses sneak off to dance, wearing out twelve pairs of shoes in the process.", answer: "What are the Twelve Dancing Princesses?" },
      ],
    },
  },
  {
    name: "Fantasy Films",
    group: "fantasy",
    clues: {
      100: [
        { clue: "Follow the yellow brick road to meet a certain wizard in this 1939 classic.", answer: "What is The Wizard of Oz?" },
        { clue: "In this 1987 fairy tale, 'as you wish' secretly means 'I love you'.", answer: "What is The Princess Bride?" },
      ],
      200: [
        { clue: "This trilogy's 2003 finale, Return of the King, won eleven Oscars.", answer: "What is The Lord of the Rings?" },
        { clue: "This grumpy green ogre just wants his swamp back.", answer: "What is Shrek?" },
      ],
      300: [
        { clue: "A bullied boy gets pulled into the book he is reading, luckdragon and all, in this 1984 film.", answer: "What is The NeverEnding Story?" },
        { clue: "David Bowie's Goblin King juggles crystals in this 1986 Jim Henson film.", answer: "What is Labyrinth?" },
      ],
      400: [
        { clue: "This 1982 Henson fantasy shows no humans on screen, just Gelflings, Skeksis and Mystics.", answer: "What is The Dark Crystal?" },
        { clue: "Immortal swordsmen duel across the centuries in this 1986 film with Queen songs. There can be only one.", answer: "What is Highlander?" },
      ],
      500: [
        { clue: "A prince hurls the Glaive, a many-bladed throwing star, to rescue his bride in this cult fantasy.", answer: "What is Krull?" },
        { clue: "Tom Cruise battles the demon Darkness to save the last unicorns in this moody Ridley Scott film.", answer: "What is Legend?" },
      ],
    },
  },
  {
    name: "Fantasy Games",
    group: "fantasy",
    clues: {
      100: [
        { clue: "Link is the hero, but this long Nintendo series is named for the princess he keeps rescuing.", answer: "What is The Legend of Zelda?" },
        { clue: "Gotta catch 'em all: this franchise stores its little monsters in balls, and the name means 'pocket monsters'.", answer: "What is Pokemon?" },
      ],
      200: [
        { clue: "Creepers hiss and players mine in this blocky sandbox where you build the world yourself.", answer: "What is Minecraft?" },
        { clue: "Blizzard's MMORPG set in Azeroth ruled the 2000s internet.", answer: "What is World of Warcraft?" },
      ],
      300: [
        { clue: "Fus Ro Dah! This 2011 open-world game lets you shout dragons out of the sky.", answer: "What is Skyrim?" },
        { clue: "Cloud, chocobos and a name that promised an ending: Square Enix has made over a dozen of these.", answer: "What is Final Fantasy?" },
        { clue: "Geralt of Rivia hunts monsters in this game series, based on Polish novels.", answer: "What is The Witcher?" },
      ],
      400: [
        { clue: "Dying over and over is the point in this brutally punishing game, whose name became a whole genre of imitators.", answer: "What is Dark Souls?" },
        { clue: "Beneath the cursed town of Tristram, heroes click their way down to hell in this Blizzard series.", answer: "What is Diablo?" },
      ],
      500: [
        { clue: "Richard Garriott created this long-running series, a cornerstone of computer roleplaying.", answer: "What is Ultima?" },
        { clue: "'Losing is fun' is the motto of this very deep colony simulation, long drawn entirely in text symbols.", answer: "What is Dwarf Fortress?" },
      ],
    },
  },
  {
    name: "Castles & Knights",
    group: "fantasy",
    clues: {
      100: [
        { clue: "Lower it and friends can cross the water. Raise it and enemies are stuck on the far side.", answer: "What is a drawbridge?" },
        { clue: "This water-filled ditch rings the castle walls.", answer: "What is a moat?" },
      ],
      200: [
        { clue: "Torsion ropes power this stone-flinging siege engine.", answer: "What is a catapult?" },
        { clue: "King Arthur pulled this sword from a stone, or received it from the Lady of the Lake, depending on the telling.", answer: "What is Excalibur?" },
        { clue: "Knights charge each other with blunted lances in this tournament event.", answer: "What is a joust?" },
      ],
      300: [
        { clue: "This spiked iron grate drops with a crash to seal the gateway.", answer: "What is a portcullis?" },
        { clue: "These notched parapets along a wall top give archers cover while they shoot.", answer: "What are battlements?" },
      ],
      400: [
        { clue: "The castle's tallest, strongest inner tower, the last refuge during a siege, is called this.", answer: "What is a keep?" },
        { clue: "Unlike a twisted-rope catapult, this siege engine hurls stones with a heavy falling counterweight.", answer: "What is a trebuchet?" },
      ],
      500: [
        { clue: "Norman conquerors raised these early castles: a wooden tower on a mound beside a walled courtyard.", answer: "What is a motte-and-bailey?" },
        { clue: "These overhanging stone openings let defenders drop stones straight down onto climbers at the wall's base.", answer: "What are machicolations?" },
      ],
    },
  },
];

const FINALS = [
  { category: "Origin Stories", clue: "Gen Con, the giant tabletop gaming convention, takes its name from this Wisconsin town.", answer: "What is Lake Geneva?" },
  { category: "Odd Biology", clue: "In D&D lore, a beholder never needs a date: dream vividly enough and reality may warp to produce one of these.", answer: "What is another beholder?" },
  { category: "First in Line", clue: "This Pacific island nation is the first to greet each new year. In 1995 it moved the date line, and it named one island Millennium.", answer: "What is Kiribati?" },
  { category: "Spell Levels", clue: "D&D spells climb from first to this top level, where Wish lives, and it is the same count as the Hells' layers.", answer: "What is nine?" },
  { category: "Borrowed Magic", clue: "This author of the Dying Earth stories inspired D&D's early rule that wizards forget a spell as soon as they cast it.", answer: "Who is Jack Vance?" },
  { category: "Soul Storage", clue: "A lich tucks its soul into one of these small vessels. Find it and smash it first, or the lich simply comes back.", answer: "What is a phylactery?" },
  { category: "Middle Ground", clue: "On D&D's alignment chart, this two-word home shrugs at law, chaos, good and evil alike, pure indifferent balance.", answer: "What is True Neutral?" },
  { category: "Wand Ownership", clue: "A skull-tipped wand of great evil carries this demon lord's name throughout D&D lore.", answer: "Who is Orcus?" },
  { category: "Party Names", clue: "Critical Role's second campaign follows a rowdy party whose name puns on the German word for 'no', which sounds like the word for nine.", answer: "What is the Mighty Nein?" },
  { category: "Tolkien Watering Holes", clue: "In the town of Bree, hobbits meet their mysterious ranger under this inn's sign, a white horse mid-prance.", answer: "What is the Prancing Pony?" },
  { category: "Midnight Math", clue: "It is exactly eleven at night on New Year's Eve. This many seconds are left in the year.", answer: "What is 3,600?" },
  { category: "Potions Class", clue: "In Harry Potter, the dangerous draught known as 'liquid luck' goes by this two-word alliterative name.", answer: "What is Felix Felicis?" },
  { category: "Home Villages", clue: "The Potters' ruined cottage hides in this village, named appropriately for a Hogwarts founder's first name.", answer: "What is Godric's Hollow?" },
  { category: "Birdwatching", clue: "For all the raven in its name, this Hogwarts house's bronze emblem is actually a different, sharp-eyed bird.", answer: "What is an eagle?" },
  { category: "Password Please", clue: "The Doors of Durin say 'Speak, friend, and enter.' Gandalf's riddle is solved by saying this Elvish word.", answer: "What is mellon?" },
  { category: "Memory Loss", clue: "Souls in the Greek underworld drink from this river and forget everything. The word 'lethargic' shares its root.", answer: "What is the Lethe?" },
  { category: "Unheeded Warnings", clue: "Apollo cursed this Trojan prophetess so no one believed a word she said, including her warning about a wooden horse.", answer: "Who is Cassandra?" },
  { category: "Dice by the Numbers", clue: "Old-school players rolled three six-sided dice for each ability score. This is the average result.", answer: "What is 10.5?" },
  { category: "Squirrel Mail", clue: "Norse legend gives this squirrel a full-time job: ferrying insults up and down the world tree between an eagle and a dragon.", answer: "Who is Ratatoskr?" },
  { category: "Rainbow Roads", clue: "The Norse gods commute between worlds across this burning rainbow bridge, and Heimdall never leaves his post on it.", answer: "What is the Bifrost?" },
  { category: "Bridgekeepers", clue: "Monty Python's bridge-keeper asks Sir Robin for the capital of Assyria. Name that ancient city, whose ruins sit near Mosul.", answer: "What is Nineveh?" },
  { category: "Cold Starts", clue: "Brave swimmers greet January first by hurling themselves into icy water, an event that goes by this ursine name.", answer: "What is a polar bear plunge?" },
  { category: "High Holidays", clue: "Rosh Hashanah services ring in the Jewish new year with blasts from this ram's-horn instrument.", answer: "What is a shofar?" },
  { category: "Crystal Clear", clue: "The Times Square ball's glittering panels are crafted by this storied Irish crystal house.", answer: "What is Waterford?" },
  { category: "Poetry in a Bottle", clue: "Norse gods went to absurd lengths to steal this honey-wine, brewed from a wise being's blood. One sip turns anyone into a poet.", answer: "What is the mead of poetry?" },
];

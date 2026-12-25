// Question bank for the New Year's Eve D&D Jeopardy game.
// Every category, clue, answer and final must be about Dungeons & Dragons.
// Format: const CATEGORIES = [{ name,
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
        { clue: "An evil dragon that trades life for undeath, often with a cult's help, becomes this bone-and-shadow horror.", answer: "What is a dracolich?" },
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
        { clue: "Borrowed from classic fantasy fiction, these magic crystals orbit their owner's head and grant lasting powers.", answer: "What are Ioun stones?" },
      ],
    },
  },
  {
    name: "Gods & Powers",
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
        { clue: "This archlich's deathtrap tombs have killed characters since the 1970s, and one of them waits in the jungles of Chult.", answer: "Who is Acererak?" },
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
    clues: {
      100: [
        { clue: "One long adventure story told over months of game sessions. Armies march to the same word.", answer: "What is a campaign?" },
        { clue: "Room by room through an underground maze of monsters and traps: this adventure style pairs the place with a baby's way of moving.", answer: "What is a dungeon crawl?" },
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
        { clue: "Recover three stolen magic weapons from the wizard Keraptis in this quirky 1979 dungeon inside a steaming volcano.", answer: "What is White Plume Mountain?" },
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
        { clue: "Hunger, forced marches and sleepless watches stack up this condition, the only one that comes in levels.", answer: "What is exhaustion?" },
      ],
      500: [
        { clue: "Caught in a net, your speed drops to zero and enemies hit you more easily, but you can still act. Name the condition.", answer: "What is restrained?" },
        { clue: "In the 2014 rules, any attack that lands on a paralyzed creature from five feet away is automatically this.", answer: "What is a critical hit?" },
      ],
    },
  },
  {
    name: "Adventuring Gear",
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
        { clue: "Forged to devour souls, this infamous talking sword has a blade like a starry night sky.", answer: "What is Blackrazor?" },
        { clue: "This artifact struck down Miska the Wolf-Spider, then broke and scattered across the planes.", answer: "What is the Rod of Seven Parts?" },
      ],
    },
  },
  {
    name: "D&D History",
    clues: {
      100: [
        { clue: "Disco, bell-bottoms and the first edition of D&D all arrived in this decade.", answer: "What is the 1970s?" },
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
        { clue: "Planar scholars have this other name for the devils' home plane, whose natives are called baatezu.", answer: "What is Baator?" },
        { clue: "This ring-shaped city of doors connects every plane, floating above the Spire at the multiverse's heart.", answer: "What is Sigil?" },
      ],
      500: [
        { clue: "The City of Doors has this silent, floating ruler, whose shadow alone can shred anyone who crosses her.", answer: "Who is the Lady of Pain?" },
        { clue: "This neutral plane is the hub of the Great Wheel, with a ring of gate-towns around an endlessly tall Spire.", answer: "What are the Outlands?" },
      ],
    },
  },
  {
    name: "Weapons & Armor",
    clues: {
      100: [
        { clue: "Fighters and paladins love this classic blade. In D&D it comes in short, long and great sizes.", answer: "What is a sword?" },
        { clue: "Give up a free hand to carry this, and your D&D character gains +2 to Armor Class.", answer: "What is a shield?" },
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
    clues: {
      100: [
        { clue: "In one famous D&D saga, heroes on dragonback charge with this long pole weapon, also the choice of jousting knights.", answer: "What is a lance?" },
        { clue: "D&D's Theros setting has meddling gods, hydras and heroic quests, all inspired by the myths of this country.", answer: "What is Greece?" },
      ],
      200: [
        { clue: "In this wild setting, spell-casting galleons sail between crystal spheres through the void.", answer: "What is Spelljammer?" },
        { clue: "This gothic-horror setting of castles, vampires and mists has a name that sounds like a bird's roost.", answer: "What is Ravenloft?" },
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
];

const FINALS = [
  { category: "Origin Stories", clue: "Gen Con, the giant tabletop gaming convention, takes its name from this Wisconsin town.", answer: "What is Lake Geneva?" },
  { category: "Odd Biology", clue: "In D&D lore, a beholder never needs a date: dream vividly enough and reality may warp to produce one of these.", answer: "What is another beholder?" },
  { category: "Spell Levels", clue: "D&D spells climb from first to this top level, where Wish lives, and it is the same count as the Hells' layers.", answer: "What is nine?" },
  { category: "Borrowed Magic", clue: "This author of the Dying Earth stories inspired D&D's early rule that wizards forget a spell as soon as they cast it.", answer: "Who is Jack Vance?" },
  { category: "Soul Storage", clue: "In classic lore, a lich tucks its soul into one of these small vessels. Find it and smash it first, or the lich simply comes back.", answer: "What is a phylactery?" },
  { category: "Middle Ground", clue: "On D&D's alignment chart, this two-word home shrugs at law, chaos, good and evil alike, pure indifferent balance.", answer: "What is True Neutral?" },
  { category: "Wand Ownership", clue: "A skull-tipped wand of great evil carries this demon lord's name throughout D&D lore.", answer: "Who is Orcus?" },
  { category: "Party Names", clue: "Critical Role's second campaign follows a rowdy party whose name puns on the German word for 'no', which sounds like the word for nine.", answer: "What is the Mighty Nein?" },
  { category: "Dice by the Numbers", clue: "Old-school players rolled three six-sided dice for each ability score. This is the average result.", answer: "What is 10.5?" },
  { category: "Mirror Writing", clue: "The wizard Drawmij, of Instant Summons fame, is one of D&D's early players in disguise. Read the name backward to find this person.", answer: "Who is Jim Ward?" },
  { category: "Toy Box Terrors", clue: "Nicknamed the landshark, this armored burrower began as a cheap plastic toy. Its name looks a lot like something fired from a gun.", answer: "What is a bulette?" },
  { category: "Sibling Rivalry", clue: "The moon goddess Selune has a bitter twin who rules darkness and loss. In Baldur's Gate 3, Shadowheart starts out as her cleric.", answer: "Who is Shar?" },
  { category: "Astral Raiders", clue: "These silver-sword-wielding warriors ride red dragons and hunt mind flayers. In Baldur's Gate 3, Lae'zel is one.", answer: "What are the githyanki?" },
  { category: "Exact Change", clue: "In fifth edition, one gold piece is worth this many copper pieces. Silver sits in between, at ten coppers each.", answer: "What is 100?" },
  { category: "Maximum Boom", clue: "In fifth edition, a basic Fireball rolls eight six-sided dice. This is the highest total those dice can show.", answer: "What is 48?" },
  { category: "Clockwork Society", clue: "Cubes, spheres and pyramids with limbs, these perfectly orderly beings serve Primus on the gear-filled plane of Mechanus.", answer: "What are modrons?" },
  { category: "Small Beginnings", clue: "D&D's very first printing was assembled by hand and took most of a year to sell. It ran to this many copies, a nice round number.", answer: "What is 1,000?" },
  { category: "Tall Trouble", clue: "A classic Gygax trilogy raids a hill giant steading, then a frost giant rift, then the hall of King Snurre, who is this hotter kind.", answer: "What is a fire giant?" },
  { category: "Backhanded", clue: "This tiger-headed fiend, borrowed from Hindu myth, has palms where the backs of its hands should be.", answer: "What is a rakshasa?" },
  { category: "Little Trappers", clue: "Early art made these small, trap-loving dragon worshippers look doglike. The metal cobalt is named for their folklore namesakes.", answer: "What is a kobold?" },
  { category: "Seeing Red", clue: "The lich Szass Tam and his Red Wizards rule this sinister nation of the Realms. Its four-letter name rhymes with 'day'.", answer: "What is Thay?" },
  { category: "Shared Bylines", clue: "With Tracy Hickman, she wrote the original Dragonlance novels. She shares a first name with Britain's Iron Lady.", answer: "Who is Margaret Weis?" },
  { category: "Accidental Icons", clue: "This author made up Drizzt on the spot when his editor needed a new sidekick. His surname is close to the Italian for 'savior'.", answer: "Who is R.A. Salvatore?" },
  { category: "Village Troubles", clue: "The sleepy village of Hommlet lies near this ruined shrine to wicked air, earth, fire and water, the star of a 1985 mega-adventure.", answer: "What is the Temple of Elemental Evil?" },
  { category: "Judge the Cover", clue: "Larry Elmore's roaring dragon fronts the 1983 Basic Set, known to fans by this two-word nickname: its color, then its container.", answer: "What is the Red Box?" },
];

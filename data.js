/*
  ============================================================
  petswap.me — DATA FILE
  ============================================================
  This file is now built from a real StarPets.gg data pull
  (823 items across pets, eggs, potions, pet wear, vehicles,
  toys, strollers, and gifts), taken on 2027-01-02.

  WHAT'S REAL VS. STILL PLACEHOLDER
  ----------------------------------
  ✔ REAL: item names, images, and base values — pulled directly
    from live StarPets listings (their $ price = our value,
    1:1, exactly as you specified).
  ✔ REAL: Neon and Mega Neon multipliers — calculated from
    actual StarPets listings that had both a base and a
    neon/mega version of the same pet (33 and 42 pets
    respectively). Neon runs ~2.0x base, Mega Neon ~3.4x base.
    That's a big correction from the earlier placeholder
    guesses of 4x and 20x — Mega Neon in particular was way
    overvalued before.
  ⚠ STILL ESTIMATED: Fly and Ride multipliers. The StarPets
    sample only had 1-2 listings with those flags active, not
    enough to calculate a reliable ratio, so these are still
    the original placeholder guesses (1.15x / 1.4x). Worth
    revisiting once we pull a bigger sample.
  ⚠ STILL A PROXY: "Demand" isn't real demand data yet — it's
    StarPets' own rarity tier (common/uncommon/rare/ultra
    rare/legendary) mapped onto our 1-5 scale as a stand-in.
    Real demand (how sought-after something is beyond price)
    should come from a second source like a trading-community
    value list, per the plan discussed earlier.
  ✘ NOT ON STARPETS: Food and Stickers aren't sold there, so
    those two categories still use small fixed placeholder
    values below — genuinely low-stakes items in real trades.

  HOW TO ADD/EDIT ITEMS
  ----------------------
  {
    id: "shadow-dragon",      // must be unique, no spaces
    name: "Shadow Dragon",    // shown to the user
    category: "pets",         // must match a key in CATEGORIES below
    value: 400,               // base value (StarPets $ price, 1:1)
    demand: 5,                // 1 (low) to 5 (high)
    image: ""                 // image URL, or "" for a placeholder tile
  }

  Only items in the "pets" category get the F / R / N / M popup.
  ============================================================
*/

const CATEGORIES = [
  { key: "all",        label: "All" },
  { key: "pets",       label: "Pets" },
  { key: "eggs",       label: "Eggs" },
  { key: "potions",    label: "Potions" },
  { key: "petwear",    label: "Pet Wear" },
  { key: "vehicles",   label: "Vehicles" },
  { key: "toys",       label: "Toys" },
  { key: "food",       label: "Food" },
  { key: "stickers",   label: "Stickers" },
  { key: "strollers",  label: "Strollers" },
  { key: "gifts",      label: "Gifts" }
];

/*
  DEMAND MULTIPLIER
  A 1-5 demand rating nudges the base value up or down.
  (Currently fed by StarPets rarity tier — see note above.)
*/
const DEMAND_MULTIPLIERS = {
  1: 0.75,
  2: 0.90,
  3: 1.00,
  4: 1.15,
  5: 1.35
};

/*
  PET VARIANT MULTIPLIERS
  Neon and Mega are now calculated from real StarPets data.
  Fly / Ride / FlyRide are still placeholders (see note above).
*/
const VARIANT_MULTIPLIERS = {
  base: 1,
  fly: 1.15,     // placeholder — not enough real fly-only listings yet
  ride: 1.15,    // placeholder — not enough real ride-only listings yet
  flyRide: 1.4,  // placeholder — only 2 real listings, too few to trust
  neon: 2.0,     // real: median of 33 pets with both base + neon listed
  mega: 3.38     // real: median of 42 pets with both base + mega listed
};

function getVariantMultiplier(flags) {
  const { fly, ride, neon, mega } = flags;
  if (mega) return VARIANT_MULTIPLIERS.mega;
  if (neon) return VARIANT_MULTIPLIERS.neon;
  if (fly && ride) return VARIANT_MULTIPLIERS.flyRide;
  if (fly) return VARIANT_MULTIPLIERS.fly;
  if (ride) return VARIANT_MULTIPLIERS.ride;
  return VARIANT_MULTIPLIERS.base;
}

/*
  ITEMS
  823 real items pulled from StarPets.gg (2026-07-20), plus a
  handful of manual Food/Stickers entries (not sold on StarPets).
*/
const ITEMS = [
  {
    "id": "pets-goat",
    "name": "Goat",
    "category": "pets",
    "value": 5.3141,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Goat.webp"
  },
  {
    "id": "food-chocolate-egg",
    "name": "Chocolate Egg",
    "category": "food",
    "value": 1.9578,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chocolate%20Egg.webp"
  },
  {
    "id": "pets-clockwork-mouse",
    "name": "Clockwork Mouse",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clockwork%20Mouse.webp"
  },
  {
    "id": "pets-ice-wolf",
    "name": "Ice Wolf",
    "category": "pets",
    "value": 1.7341,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ice%20Wolf.webp"
  },
  {
    "id": "pets-jester-dragon",
    "name": "Jester Dragon",
    "category": "pets",
    "value": 3.6919,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Jester%20Dragon.webp"
  },
  {
    "id": "pets-australian-kelpie",
    "name": "Australian Kelpie",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Australian%20Kelpie.webp"
  },
  {
    "id": "pets-bandicoot",
    "name": "Bandicoot",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bandicoot.webp"
  },
  {
    "id": "pets-business-monkey",
    "name": "Business Monkey",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Business%20Monkey.webp"
  },
  {
    "id": "eggs-zodiac-minion-egg",
    "name": "Zodiac Minion Egg",
    "category": "eggs",
    "value": 0.1475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Zodiac%20Minion%20Egg.webp"
  },
  {
    "id": "pets-bauble-buddies",
    "name": "Bauble Buddies",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bauble%20Buddies.webp"
  },
  {
    "id": "pets-mecha-r4bbit",
    "name": "Mecha R4BBIT",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mecha%20R4BBIT.webp"
  },
  {
    "id": "pets-therapy-dog",
    "name": "Therapy Dog",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Therapy%20Dog.webp"
  },
  {
    "id": "pets-ninja-monkey",
    "name": "Ninja Monkey",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ninja%20Monkey.webp"
  },
  {
    "id": "pets-highland-cow",
    "name": "Highland Cow",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Highland%20Cow.webp"
  },
  {
    "id": "pets-sugar-glider",
    "name": "Sugar Glider",
    "category": "pets",
    "value": 30.2063,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Sugar%20Glider.webp"
  },
  {
    "id": "pets-panda",
    "name": "Panda",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Panda.webp"
  },
  {
    "id": "pets-frankenfeline",
    "name": "Frankenfeline",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frankenfeline.webp"
  },
  {
    "id": "gifts-hare-box",
    "name": "Hare Box",
    "category": "gifts",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hare%20Box.webp"
  },
  {
    "id": "pets-shoebill",
    "name": "Shoebill",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shoebill.webp"
  },
  {
    "id": "pets-binturong",
    "name": "Binturong",
    "category": "pets",
    "value": 0.9509,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Binturong.webp"
  },
  {
    "id": "toys-sunrise-hang-glider",
    "name": "Sunrise Hang Glider",
    "category": "toys",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sunrise%20Hang%20Glider.webp"
  },
  {
    "id": "pets-scarlet-butterfly",
    "name": "Scarlet Butterfly",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarlet%20Butterfly.webp"
  },
  {
    "id": "toys-briefcase-ingredient",
    "name": "Briefcase Ingredient",
    "category": "toys",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Briefcase%20Ingredient.webp"
  },
  {
    "id": "toys-marsh-balloon",
    "name": "Marsh Balloon",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Marsh%20Balloon.webp"
  },
  {
    "id": "pets-ancient-dragon",
    "name": "Ancient Dragon",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ancient%20Dragon.webp"
  },
  {
    "id": "gifts-moon-bear-box",
    "name": "Moon Bear Box",
    "category": "gifts",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Moon%20Bear%20Box.webp"
  },
  {
    "id": "pets-caterpillar",
    "name": "Caterpillar",
    "category": "pets",
    "value": 9.7891,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Caterpillar.webp"
  },
  {
    "id": "pets-tegu",
    "name": "Tegu",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tegu.webp"
  },
  {
    "id": "pets-stegosaurus",
    "name": "Stegosaurus",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stegosaurus.webp"
  },
  {
    "id": "pets-ghost",
    "name": "Ghost",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ghost.webp"
  },
  {
    "id": "toys-cotton-candy-stand",
    "name": "Cotton Candy Stand",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cotton%20Candy%20Stand.webp"
  },
  {
    "id": "pets-lebkuchilla",
    "name": "Lebkuchilla",
    "category": "pets",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lebkuchilla.webp"
  },
  {
    "id": "pets-drake",
    "name": "Drake",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Drake.webp"
  },
  {
    "id": "petwear-alien-eyes-hat",
    "name": "Alien Eyes Hat",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Alien%20Eyes%20Hat.webp"
  },
  {
    "id": "gifts-2d-box",
    "name": "2D Box",
    "category": "gifts",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/2D%20Box.webp"
  },
  {
    "id": "petwear-shadow-aura",
    "name": "Shadow Aura",
    "category": "petwear",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shadow%20Aura.webp"
  },
  {
    "id": "eggs-aztec-egg",
    "name": "Aztec Egg",
    "category": "eggs",
    "value": 0.0453,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Aztec%20Egg.webp"
  },
  {
    "id": "pets-zombie-wolf",
    "name": "Zombie Wolf",
    "category": "pets",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Zombie%20Wolf.webp"
  },
  {
    "id": "pets-grim-dragon",
    "name": "Grim Dragon",
    "category": "pets",
    "value": 10.0688,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Grim%20Dragon.webp"
  },
  {
    "id": "pets-seagull",
    "name": "Seagull",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Seagull.webp"
  },
  {
    "id": "pets-ehecatl",
    "name": "Ehecatl",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ehecatl.webp"
  },
  {
    "id": "food-golden-corn",
    "name": "Golden Corn",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Corn.webp"
  },
  {
    "id": "pets-ornate-horned-frog",
    "name": "Ornate Horned Frog",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ornate%20Horned%20Frog.webp"
  },
  {
    "id": "pets-naga-dragon",
    "name": "Naga Dragon",
    "category": "pets",
    "value": 1.0069,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Naga%20Dragon.webp"
  },
  {
    "id": "pets-green-butterfly",
    "name": "Green Butterfly",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Green%20Butterfly.webp"
  },
  {
    "id": "petwear-venus-flytrap-hat",
    "name": "Venus Flytrap Hat",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Venus%20Flytrap%20Hat.webp"
  },
  {
    "id": "petwear-hero-mask",
    "name": "Hero Mask",
    "category": "petwear",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hero%20Mask.webp"
  },
  {
    "id": "pets-phoenix",
    "name": "Phoenix",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Phoenix.webp"
  },
  {
    "id": "pets-hyena",
    "name": "Hyena",
    "category": "pets",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hyena.webp"
  },
  {
    "id": "pets-sheepdog-ducky",
    "name": "Sheepdog Ducky",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sheepdog%20Ducky.webp"
  },
  {
    "id": "petwear-firey-aura",
    "name": "Firey Aura",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Firey%20Aura.webp"
  },
  {
    "id": "pets-japanese-snow-fairy",
    "name": "Japanese Snow Fairy",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Japanese%20Snow%20Fairy.webp"
  },
  {
    "id": "pets-caramelgeist",
    "name": "Caramelgeist",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Caramelgeist.webp"
  },
  {
    "id": "vehicles-santa-copter",
    "name": "Santa Copter",
    "category": "vehicles",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santa%20Copter.webp"
  },
  {
    "id": "pets-pig",
    "name": "Pig",
    "category": "pets",
    "value": 10.3484,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Pig.webp"
  },
  {
    "id": "vehicles-latte-motorcycle",
    "name": "Latte Motorcycle",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Latte%20Motorcycle.webp"
  },
  {
    "id": "pets-zombie-buffalo",
    "name": "Zombie Buffalo",
    "category": "pets",
    "value": 4.1953,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Zombie%20Buffalo.webp"
  },
  {
    "id": "potions-big-head-potion",
    "name": "Big Head Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "food-diamond-lavender",
    "name": "Diamond Lavender",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20Lavender.webp"
  },
  {
    "id": "petwear-science-hat",
    "name": "Science Hat",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Science%20Hat.webp"
  },
  {
    "id": "vehicles-black-skateboard",
    "name": "Black Skateboard",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Skateboard.webp"
  },
  {
    "id": "pets-white-choccybunny",
    "name": "White Choccybunny",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/White%20Choccybunny.webp"
  },
  {
    "id": "food-golden-clam",
    "name": "Golden Clam",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Clam.webp"
  },
  {
    "id": "pets-weevil",
    "name": "Weevil",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Weevil.webp"
  },
  {
    "id": "pets-snowy-bear",
    "name": "Snowy Bear",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowy%20Bear.webp"
  },
  {
    "id": "pets-gargoyle",
    "name": "Gargoyle",
    "category": "pets",
    "value": 1.0348,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gargoyle.webp"
  },
  {
    "id": "eggs-pink-egg",
    "name": "Pink Egg",
    "category": "eggs",
    "value": 18.8508,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pink%20Egg.webp"
  },
  {
    "id": "pets-jumping-spider",
    "name": "Jumping Spider",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jumping%20Spider.webp"
  },
  {
    "id": "strollers-floating-hand-stroller",
    "name": "Floating Hand Stroller",
    "category": "strollers",
    "value": 1.3984,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Floating%20Hand%20Stroller.webp"
  },
  {
    "id": "vehicles-postie-van",
    "name": "Postie Van",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Postie%20Van.webp"
  },
  {
    "id": "pets-priceless-shrimp",
    "name": "Priceless Shrimp",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Priceless%20Shrimp.webp"
  },
  {
    "id": "petwear-admin-vision-cap",
    "name": "Admin Vision Cap",
    "category": "petwear",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Admin%20Vision%20Cap.webp"
  },
  {
    "id": "stickers-toasty-red-panda-sticker",
    "name": "Toasty Red Panda Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Toasty%20Red%20Panda%20Sticker.webp"
  },
  {
    "id": "gifts-hermit-crab-box",
    "name": "Hermit Crab Box",
    "category": "gifts",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hermit%20Crab%20Box.webp"
  },
  {
    "id": "petwear-ember-wings",
    "name": "Ember Wings",
    "category": "petwear",
    "value": 3.3562,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ember%20Wings.webp"
  },
  {
    "id": "pets-yule-log-dog",
    "name": "Yule Log Dog",
    "category": "pets",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Yule%20Log%20Dog.webp"
  },
  {
    "id": "pets-frog",
    "name": "Frog",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frog.webp"
  },
  {
    "id": "pets-peahen",
    "name": "Peahen",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Peahen.webp"
  },
  {
    "id": "food-dim-sum",
    "name": "Dim Sum",
    "category": "food",
    "value": 3.0766,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dim%20Sum.webp"
  },
  {
    "id": "toys-aestus-kite",
    "name": "Aestus Kite",
    "category": "toys",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Aestus%20Kite.webp"
  },
  {
    "id": "pets-birthday-butterfly-2023",
    "name": "Birthday Butterfly 2023",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Birthday%20Butterfly%202023.webp"
  },
  {
    "id": "pets-dolphin",
    "name": "Dolphin",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dolphin.webp"
  },
  {
    "id": "vehicles-clown-car",
    "name": "Clown Car",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clown%20Car.webp"
  },
  {
    "id": "pets-albino-gorilla",
    "name": "Albino Gorilla",
    "category": "pets",
    "value": 1.79,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Albino%20Gorilla.webp"
  },
  {
    "id": "pets-granny-wolf",
    "name": "Granny Wolf",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Granny%20Wolf.webp"
  },
  {
    "id": "food-flaming-zebra-bait",
    "name": "Flaming Zebra Bait",
    "category": "food",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Flaming%20Zebra%20Bait.webp"
  },
  {
    "id": "pets-feesh",
    "name": "Feesh",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Feesh.webp"
  },
  {
    "id": "pets-catte",
    "name": "Catte",
    "category": "pets",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Catte.webp"
  },
  {
    "id": "pets-munchkin-cat",
    "name": "Munchkin Cat",
    "category": "pets",
    "value": 12.3063,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Munchkin%20Cat.webp"
  },
  {
    "id": "vehicles-royal-carriage",
    "name": "Royal Carriage",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Royal%20Carriage.webp"
  },
  {
    "id": "pets-crimson-cape",
    "name": "Crimson Cape",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Crimson%20Cape.webp"
  },
  {
    "id": "food-maple-leaf-treat",
    "name": "Maple Leaf Treat",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Maple%20Leaf%20Treat.webp"
  },
  {
    "id": "food-teleportation-potion",
    "name": "Teleportation Potion",
    "category": "food",
    "value": 1.4544,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Teleportation%20Potion.webp"
  },
  {
    "id": "pets-haetyphoon",
    "name": "Haetyphoon",
    "category": "pets",
    "value": 2.1256,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Haetyphoon.webp"
  },
  {
    "id": "eggs-pet-egg",
    "name": "Pet Egg",
    "category": "eggs",
    "value": 0.0355,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pet%20Egg.webp"
  },
  {
    "id": "vehicles-monomoped",
    "name": "Mono-Moped",
    "category": "vehicles",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mono-Moped.webp"
  },
  {
    "id": "pets-lamb",
    "name": "Lamb",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lamb.webp"
  },
  {
    "id": "pets-golden-ladybug",
    "name": "Golden Ladybug",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Ladybug.webp"
  },
  {
    "id": "petwear-clam-wings",
    "name": "Clam Wings",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clam%20Wings.webp"
  },
  {
    "id": "eggs-wrapped-doll",
    "name": "Wrapped Doll",
    "category": "eggs",
    "value": 0.481,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wrapped%20Doll.webp"
  },
  {
    "id": "pets-hippogriff",
    "name": "Hippogriff",
    "category": "pets",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hippogriff.webp"
  },
  {
    "id": "pets-zebra",
    "name": "Zebra",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Zebra.webp"
  },
  {
    "id": "vehicles-galactic-hoverboard",
    "name": "Galactic Hoverboard",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Galactic%20Hoverboard.webp"
  },
  {
    "id": "pets-coconut-friend",
    "name": "Coconut Friend",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Coconut%20Friend.webp"
  },
  {
    "id": "eggs-safari-egg",
    "name": "Safari Egg",
    "category": "eggs",
    "value": 106.41,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-beluga-whale",
    "name": "Beluga Whale",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Beluga%20Whale.webp"
  },
  {
    "id": "vehicles-gold-scooter",
    "name": "Gold Scooter",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gold%20Scooter.webp"
  },
  {
    "id": "pets-teddy-bear-friend",
    "name": "Teddy Bear Friend",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Teddy%20Bear%20Friend.webp"
  },
  {
    "id": "pets-cocoadile",
    "name": "Cocoadile",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cocoadile.webp"
  },
  {
    "id": "toys-velvet-fuchsia-paint",
    "name": "Velvet Fuchsia Mega Neon Paint",
    "category": "toys",
    "value": 0.5034,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Velvet%20Fuchsia%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-punk-pony",
    "name": "Punk Pony",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Punk%20Pony.webp"
  },
  {
    "id": "petwear-blue-butterfly-wings",
    "name": "Blue Butterfly Wings",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Blue%20Butterfly%20Wings.webp"
  },
  {
    "id": "pets-sheeeeep",
    "name": "Sheeeeep",
    "category": "pets",
    "value": 4.5869,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sheeeeep.webp"
  },
  {
    "id": "pets-dodo",
    "name": "Dodo",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dodo.webp"
  },
  {
    "id": "pets-pangolin",
    "name": "Pangolin",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pangolin.webp"
  },
  {
    "id": "petwear-energy-wings",
    "name": "Energy Wings",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Energy%20Wings.webp"
  },
  {
    "id": "pets-mosquito",
    "name": "Mosquito",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mosquito.webp"
  },
  {
    "id": "pets-stygian-owl",
    "name": "Stygian Owl",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stygian%20Owl.webp"
  },
  {
    "id": "pets-golden-dragon",
    "name": "Golden Dragon",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Dragon.webp"
  },
  {
    "id": "pets-jumpscare",
    "name": "Jumpscare",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jumpscare.webp"
  },
  {
    "id": "pets-bali-starling",
    "name": "Bali Starling",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bali%20Starling.webp"
  },
  {
    "id": "petwear-lunar-new-year-shoes",
    "name": "Lunar New Year Shoes",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20New%20Year%20Shoes.webp"
  },
  {
    "id": "potions-translucent-tea-potion",
    "name": "Translucent Tea Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "eggs-fairytale-egg",
    "name": "Fairytale Egg",
    "category": "eggs",
    "value": 0.0379,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fairytale%20Egg.webp"
  },
  {
    "id": "pets-alley-cat",
    "name": "Alley Cat",
    "category": "pets",
    "value": 2.3494,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Alley%20Cat.webp"
  },
  {
    "id": "pets-rattlesnake",
    "name": "Rattlesnake",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rattlesnake.webp"
  },
  {
    "id": "vehicles-toxic-barrel",
    "name": "Toxic Barrel",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Toxic%20Barrel.webp"
  },
  {
    "id": "petwear-admin-vision-wings",
    "name": "Admin Vision Wings",
    "category": "petwear",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Admin%20Vision%20Wings.webp"
  },
  {
    "id": "pets-scorching-kaijunior",
    "name": "Scorching Kaijunior",
    "category": "pets",
    "value": 2.1256,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Scorching%20Kaijunior.webp"
  },
  {
    "id": "pets-temple-friend",
    "name": "Temple Friend",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Temple%20Friend.webp"
  },
  {
    "id": "potions-home-potion",
    "name": "Home Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "vehicles-halloween-black-ponycycle",
    "name": "Halloween Black Ponycycle",
    "category": "vehicles",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Black%20Ponycycle.webp"
  },
  {
    "id": "vehicles-dino-truck",
    "name": "Dino Truck",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dino%20Truck.webp"
  },
  {
    "id": "pets-toucan",
    "name": "Toucan",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Toucan.webp"
  },
  {
    "id": "pets-mummy-spider",
    "name": "Mummy Spider",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mummy%20Spider.webp"
  },
  {
    "id": "pets-harp-seal",
    "name": "Harp Seal",
    "category": "pets",
    "value": 1.5663,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Harp%20Seal.webp"
  },
  {
    "id": "pets-solaris",
    "name": "Solaris",
    "category": "pets",
    "value": 1.5663,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Solaris.webp"
  },
  {
    "id": "pets-peach-owl",
    "name": "Peach Owl",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Peach%20Owl.webp"
  },
  {
    "id": "petwear-brain-jar",
    "name": "Brain Jar",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Brain%20Jar.webp"
  },
  {
    "id": "vehicles-black-scooter",
    "name": "Black Scooter",
    "category": "vehicles",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Black%20Scooter.webp"
  },
  {
    "id": "food-golden-wheat",
    "name": "Golden Wheat",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Wheat.webp"
  },
  {
    "id": "stickers-cocoadile-sticker",
    "name": "Cocoadile Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cocoadile%20Sticker.webp"
  },
  {
    "id": "toys-squid-plush",
    "name": "Squid Plush",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Squid%20Plush.webp"
  },
  {
    "id": "pets-owlbear",
    "name": "Owlbear",
    "category": "pets",
    "value": 3.7478,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Owlbear.webp"
  },
  {
    "id": "vehicles-regal-roller",
    "name": "Regal Roller",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Regal%20Roller.webp"
  },
  {
    "id": "pets-kaijunior",
    "name": "Kaijunior",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kaijunior.webp"
  },
  {
    "id": "petwear-bunny-ear-tiara",
    "name": "Bunny Ear Tiara",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bunny%20Ear%20Tiara.webp"
  },
  {
    "id": "pets-samoyed",
    "name": "Samoyed",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Samoyed.webp"
  },
  {
    "id": "petwear-jeffs-nametag",
    "name": "Jeff's Nametag",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Jeffs%20Nametag.webp"
  },
  {
    "id": "vehicles-tundra-exploration-machine",
    "name": "Tundra Exploration Machine",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tundra%20Exploration%20Machine.webp"
  },
  {
    "id": "pets-headless-horse",
    "name": "Headless Horse",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Headless%20Horse.webp"
  },
  {
    "id": "toys-amethyst-skies-paint",
    "name": "Amethyst Skies Mega Neon Paint",
    "category": "toys",
    "value": 0.5034,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Amethyst%20Skies%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "petwear-pink-instant-camera",
    "name": "Pink Instant Camera",
    "category": "petwear",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pink%20Instant%20Camera.webp"
  },
  {
    "id": "vehicles-waffle-wagon",
    "name": "Waffle Wagon",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Waffle%20Wagon.webp"
  },
  {
    "id": "vehicles-wood-skateboard",
    "name": "Wood Skateboard",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wood%20Skateboard.webp"
  },
  {
    "id": "pets-ginger-cat",
    "name": "Ginger Cat",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ginger%20Cat.webp"
  },
  {
    "id": "strollers-crystal-ball-stroller",
    "name": "Crystal Ball Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Crystal%20Ball%20Stroller.webp"
  },
  {
    "id": "pets-dragon",
    "name": "Dragon",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dragon.webp"
  },
  {
    "id": "vehicles-crescent-moon-car",
    "name": "Crescent Moon Car",
    "category": "vehicles",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Crescent%20Moon%20Car.webp"
  },
  {
    "id": "pets-rose-dragon",
    "name": "Rose Dragon",
    "category": "pets",
    "value": 3.6919,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rose%20Dragon.webp"
  },
  {
    "id": "food-chocolate",
    "name": "Chocolate",
    "category": "food",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chocolate.webp"
  },
  {
    "id": "pets-kangaroo",
    "name": "Kangaroo",
    "category": "pets",
    "value": 16.7812,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Kangaroo.webp"
  },
  {
    "id": "strollers-triple-stroller",
    "name": "Triple Stroller",
    "category": "strollers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Triple%20Stroller.webp"
  },
  {
    "id": "pets-red-fox",
    "name": "Red Fox",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Red%20Fox.webp"
  },
  {
    "id": "petwear-corndog-mustache",
    "name": "Corndog Mustache",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Corndog%20Mustache.webp"
  },
  {
    "id": "pets-pterodactyl",
    "name": "Pterodactyl",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pterodactyl.webp"
  },
  {
    "id": "pets-emperor-gorilla",
    "name": "Emperor Gorilla",
    "category": "pets",
    "value": 7.2719,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Emperor%20Gorilla.webp"
  },
  {
    "id": "petwear-sakura-scythe",
    "name": "Sakura Scythe",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sakura%20Scythe.webp"
  },
  {
    "id": "stickers-spinning-cat-animated-sticker",
    "name": "Spinning Cat Animated Sticker",
    "category": "stickers",
    "value": 13.425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Spinning%20Cat%20Animated%20Sticker.webp"
  },
  {
    "id": "pets-mahi-mahi",
    "name": "Mahi Mahi",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mahi%20Mahi.webp"
  },
  {
    "id": "vehicles-enchanted-broomstick",
    "name": "Enchanted Broomstick",
    "category": "vehicles",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Enchanted%20Broomstick.webp"
  },
  {
    "id": "vehicles-snow-globetrotter",
    "name": "Snow Globetrotter",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Globetrotter.webp"
  },
  {
    "id": "strollers-easter-egg-stroller",
    "name": "Easter Egg Stroller",
    "category": "strollers",
    "value": 1.3984,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Easter%20Egg%20Stroller.webp"
  },
  {
    "id": "food-golden-lettuce",
    "name": "Golden Lettuce",
    "category": "food",
    "value": 1.9578,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Lettuce.webp"
  },
  {
    "id": "pets-winter-buck",
    "name": "Winter Buck",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winter%20Buck.webp"
  },
  {
    "id": "stickers-koala-sticker",
    "name": "Koala Sticker",
    "category": "stickers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Koala%20Sticker.webp"
  },
  {
    "id": "pets-dj-snooze",
    "name": "DJ Snooze",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/DJ%20Snooze.webp"
  },
  {
    "id": "toys-snowball-launcher",
    "name": "Snowball Launcher",
    "category": "toys",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowball%20Launcher.webp"
  },
  {
    "id": "petwear-winter-bow-wings",
    "name": "Winter Bow Wings",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winter%20Bow%20Wings.webp"
  },
  {
    "id": "gifts-bat-box",
    "name": "Bat Box",
    "category": "gifts",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bat%20Box.webp"
  },
  {
    "id": "pets-crab",
    "name": "Crab",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Crab.webp"
  },
  {
    "id": "petwear-angel-wings",
    "name": "Angel Wings",
    "category": "petwear",
    "value": 25.7313,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Angel%20Wings.webp"
  },
  {
    "id": "pets-velocirooster",
    "name": "Velocirooster",
    "category": "pets",
    "value": 1.8459,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Velocirooster.webp"
  },
  {
    "id": "petwear-cherryontop",
    "name": "Cherry-On-Top",
    "category": "petwear",
    "value": 21.8156,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cherry-On-Top.webp"
  },
  {
    "id": "pets-mistletroll",
    "name": "Mistletroll",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mistletroll.webp"
  },
  {
    "id": "strollers-banana-stroller",
    "name": "Banana Stroller",
    "category": "strollers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Banana%20Stroller.webp"
  },
  {
    "id": "petwear-pink-hightops",
    "name": "Pink Hightops",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pink%20Hightops.webp"
  },
  {
    "id": "stickers-panda-sticker",
    "name": "Panda Sticker",
    "category": "stickers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Panda%20Sticker.webp"
  },
  {
    "id": "pets-preppy-capuchin-monkey",
    "name": "Preppy Capuchin Monkey",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Preppy%20Capuchin%20Monkey.webp"
  },
  {
    "id": "pets-ghost-wolf",
    "name": "Ghost Wolf",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ghost%20Wolf.webp"
  },
  {
    "id": "pets-ezo-flying-squirrel",
    "name": "Ezo Flying Squirrel",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ezo%20Flying%20Squirrel.webp"
  },
  {
    "id": "strollers-palanquin-stroller",
    "name": "Palanquin Stroller",
    "category": "strollers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Palanquin%20Stroller.webp"
  },
  {
    "id": "pets-pine-marten",
    "name": "Pine Marten",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pine%20Marten.webp"
  },
  {
    "id": "pets-piranha",
    "name": "Piranha",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Piranha.webp"
  },
  {
    "id": "petwear-human-feet-shoes",
    "name": "Human Feet Shoes",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Human%20Feet%20Shoes.webp"
  },
  {
    "id": "gifts-golden-mistletoe",
    "name": "Golden Mistletoe",
    "category": "gifts",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Mistletoe.webp"
  },
  {
    "id": "strollers-egg-basket-stroller",
    "name": "Egg Basket Stroller",
    "category": "strollers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Egg%20Basket%20Stroller.webp"
  },
  {
    "id": "pets-gecko",
    "name": "Gecko",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Gecko.webp"
  },
  {
    "id": "pets-blue-dog",
    "name": "Blue Dog",
    "category": "pets",
    "value": 9.2297,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Blue%20Dog.webp"
  },
  {
    "id": "toys-golden-goblet",
    "name": "Golden Goblet",
    "category": "toys",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Goblet.webp"
  },
  {
    "id": "pets-gumball-caterpillar",
    "name": "Gumball Caterpillar",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gumball%20Caterpillar.webp"
  },
  {
    "id": "petwear-picnic-basket",
    "name": "Picnic Basket",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Picnic%20Basket.webp"
  },
  {
    "id": "vehicles-wing-trunk-car",
    "name": "Wing Trunk Car",
    "category": "vehicles",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wing%20Trunk%20Car.webp"
  },
  {
    "id": "strollers-balloon-stroller",
    "name": "Balloon Stroller",
    "category": "strollers",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Balloon%20Stroller.webp"
  },
  {
    "id": "pets-red-crowned-crane",
    "name": "Red Crowned Crane",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Red%20Crowned%20Crane.webp"
  },
  {
    "id": "pets-pink-betta-fish",
    "name": "Pink Betta Fish",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pink%20Betta%20Fish.webp"
  },
  {
    "id": "pets-french-bulldog",
    "name": "French Bulldog",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/French%20Bulldog.webp"
  },
  {
    "id": "stickers-sasquatch-sticker",
    "name": "Sasquatch Sticker",
    "category": "stickers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sasquatch%20Sticker.webp"
  },
  {
    "id": "pets-black-panther",
    "name": "Black Panther",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Black%20Panther.webp"
  },
  {
    "id": "petwear-swamp-mist-wings",
    "name": "Swamp Mist Wings",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Swamp%20Mist%20Wings.webp"
  },
  {
    "id": "pets-winter-fawn",
    "name": "Winter Fawn",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winter%20Fawn.webp"
  },
  {
    "id": "petwear-rainbow-dragon-hat",
    "name": "Rainbow Dragon Hat",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rainbow%20Dragon%20Hat.webp"
  },
  {
    "id": "pets-frost-unicorn",
    "name": "Frost Unicorn",
    "category": "pets",
    "value": 8.6703,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frost%20Unicorn.webp"
  },
  {
    "id": "vehicles-gokart",
    "name": "GoKart",
    "category": "vehicles",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/GoKart.webp"
  },
  {
    "id": "pets-frozen-penguin",
    "name": "Frozen Penguin",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frozen%20Penguin.webp"
  },
  {
    "id": "petwear-spring-bunny-hood",
    "name": "Spring Bunny Hood",
    "category": "petwear",
    "value": 3.3562,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Spring%20Bunny%20Hood.webp"
  },
  {
    "id": "pets-kitsune",
    "name": "Kitsune",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kitsune.webp"
  },
  {
    "id": "petwear-2022-birthday-party-hat",
    "name": "2022 Birthday Party Hat",
    "category": "petwear",
    "value": 19.5781,
    "demand": 3,
    "image": "https://static.amvgg.com/items/2022%20Birthday%20Party%20Hat.webp"
  },
  {
    "id": "pets-fairy-bat-dragon",
    "name": "Fairy Bat Dragon",
    "category": "pets",
    "value": 19.5781,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Fairy%20Bat%20Dragon.webp"
  },
  {
    "id": "toys-cat-plush",
    "name": "Cat Plush",
    "category": "toys",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cat%20Plush.webp"
  },
  {
    "id": "pets-mecha-meow",
    "name": "Mecha Meow",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mecha%20Meow.webp"
  },
  {
    "id": "pets-rosy-maple-moth",
    "name": "Rosy Maple Moth",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rosy%20Maple%20Moth.webp"
  },
  {
    "id": "pets-snowy-fox",
    "name": "Snowy Fox",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowy%20Fox.webp"
  },
  {
    "id": "stickers-dance-of-hatchlings-sticker",
    "name": "Dance of Hatchlings Sticker",
    "category": "stickers",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dance%20of%20Hatchlings%20Sticker.webp"
  },
  {
    "id": "toys-heart-rattle",
    "name": "Heart Rattle",
    "category": "toys",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Heart%20Rattle.webp"
  },
  {
    "id": "pets-ibis",
    "name": "Ibis",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ibis.webp"
  },
  {
    "id": "petwear-clockwork-wings",
    "name": "Clockwork Wings",
    "category": "petwear",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Clockwork%20Wings.webp"
  },
  {
    "id": "toys-blue-boohoo-paint",
    "name": "Blue Boohoo Mega Neon Paint",
    "category": "toys",
    "value": 0.6153,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Blue%20Boohoo%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-werewolf",
    "name": "Werewolf",
    "category": "pets",
    "value": 8.95,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Werewolf.webp"
  },
  {
    "id": "petwear-aviator-hat",
    "name": "Aviator Hat",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Aviator%20Hat.webp"
  },
  {
    "id": "toys-duck-balloon",
    "name": "Duck Balloon",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Duck%20Balloon.webp"
  },
  {
    "id": "petwear-candy-corn-hat",
    "name": "Candy Corn Hat",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candy%20Corn%20Hat.webp"
  },
  {
    "id": "stickers-sakura-spirit-sticker",
    "name": "Sakura Spirit Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sakura%20Spirit%20Sticker.webp"
  },
  {
    "id": "vehicles-white-snowboard",
    "name": "White Snowboard",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/White%20Snowboard.webp"
  },
  {
    "id": "vehicles-summer-spectacle",
    "name": "Summer Spectacle",
    "category": "vehicles",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Summer%20Spectacle.webp"
  },
  {
    "id": "pets-sloth",
    "name": "Sloth",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sloth.webp"
  },
  {
    "id": "vehicles-dogmobile",
    "name": "Dogmobile",
    "category": "vehicles",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dogmobile.webp"
  },
  {
    "id": "eggs-gemstone-egg",
    "name": "Gemstone Egg",
    "category": "eggs",
    "value": 0.2782,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Gemstone%20Egg.webp"
  },
  {
    "id": "pets-hydra",
    "name": "Hydra",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hydra.webp"
  },
  {
    "id": "petwear-pterodactyl-wings",
    "name": "Pterodactyl Wings",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pterodactyl%20Wings.webp"
  },
  {
    "id": "pets-arctic-reindeer",
    "name": "Arctic Reindeer",
    "category": "pets",
    "value": 43.0719,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Arctic%20Reindeer.webp"
  },
  {
    "id": "food-super-ageup-potion",
    "name": "Super Age-Up Potion",
    "category": "food",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Super%20Age-Up%20Potion.webp"
  },
  {
    "id": "pets-arctic-hare",
    "name": "Arctic Hare",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Arctic%20Hare.webp"
  },
  {
    "id": "pets-puffin",
    "name": "Puffin",
    "category": "pets",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Puffin.webp"
  },
  {
    "id": "food-christmas-pudding-pup-bait",
    "name": "Christmas Pudding Pup Bait",
    "category": "food",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Christmas%20Pudding%20Pup%20Bait.webp"
  },
  {
    "id": "vehicles-pink-skateboard",
    "name": "Pink Skateboard",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pink%20Skateboard.webp"
  },
  {
    "id": "stickers-pirate-dog-sticker",
    "name": "Pirate Dog Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pirate%20Dog%20Sticker.webp"
  },
  {
    "id": "pets-guardian-lion",
    "name": "Guardian Lion",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Guardian%20Lion.webp"
  },
  {
    "id": "stickers-naughty-mistletroll-sticker",
    "name": "Naughty Mistletroll Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Naughty%20Mistletroll%20Sticker.webp"
  },
  {
    "id": "petwear-candy-cane-wings",
    "name": "Candy Cane Wings",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candy%20Cane%20Wings.webp"
  },
  {
    "id": "stickers-mermicorn-animated-sticker",
    "name": "Mermicorn Animated Sticker",
    "category": "stickers",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mermicorn%20Animated%20Sticker.webp"
  },
  {
    "id": "vehicles-beachgoer",
    "name": "Beachgoer",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Beachgoer.webp"
  },
  {
    "id": "petwear-halloween-green-zombie-bat-wings",
    "name": "Halloween Green Zombie Bat Wings",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Green%20Zombie%20Bat%20Wings.webp"
  },
  {
    "id": "pets-malaysian-tapir",
    "name": "Malaysian Tapir",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Malaysian%20Tapir.webp"
  },
  {
    "id": "pets-kelp-crewmate",
    "name": "Kelp Crewmate",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kelp%20Crewmate.webp"
  },
  {
    "id": "pets-longhorn-cow",
    "name": "Longhorn Cow",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Longhorn%20Cow.webp"
  },
  {
    "id": "toys-banana-plush",
    "name": "Banana Plush",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Banana%20Plush.webp"
  },
  {
    "id": "pets-mechapup",
    "name": "Mechapup",
    "category": "pets",
    "value": 6.7125,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mechapup.webp"
  },
  {
    "id": "petwear-jade-moth-wings",
    "name": "Jade Moth Wings",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jade%20Moth%20Wings.webp"
  },
  {
    "id": "food-snowflake-potion",
    "name": "Snowflake Potion",
    "category": "food",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Snowflake%20Potion.webp"
  },
  {
    "id": "pets-chanekeh",
    "name": "Chanekeh",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chanekeh.webp"
  },
  {
    "id": "strollers-unicorn-stroller",
    "name": "Unicorn Stroller",
    "category": "strollers",
    "value": 1.6781,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Unicorn%20Stroller.webp"
  },
  {
    "id": "stickers-jousting-horse-sticker",
    "name": "Jousting Horse Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jousting%20Horse%20Sticker.webp"
  },
  {
    "id": "food-baked-alaska-bait",
    "name": "Baked Alaska Bait",
    "category": "food",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Baked%20Alaska%20Bait.webp"
  },
  {
    "id": "pets-kitty-bat",
    "name": "Kitty Bat",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Kitty%20Bat.webp"
  },
  {
    "id": "pets-english-sheepdog",
    "name": "English Sheepdog",
    "category": "pets",
    "value": 0.9509,
    "demand": 2,
    "image": "https://static.amvgg.com/items/English%20Sheepdog.webp"
  },
  {
    "id": "pets-lava-dragon",
    "name": "Lava Dragon",
    "category": "pets",
    "value": 2.5172,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lava%20Dragon.webp"
  },
  {
    "id": "pets-snorgle",
    "name": "Snorgle",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snorgle.webp"
  },
  {
    "id": "toys-tropical-surge-paint",
    "name": "Tropical Surge Mega Neon Paint",
    "category": "toys",
    "value": 0.5034,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Tropical%20Surge%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "petwear-summer-walrus-sunhat",
    "name": "Summer Walrus Sunhat",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Summer%20Walrus%20Sunhat.webp"
  },
  {
    "id": "petwear-sushi-skateboard",
    "name": "Sushi Skateboard",
    "category": "petwear",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sushi%20Skateboard.webp"
  },
  {
    "id": "petwear-eyepatch",
    "name": "Eyepatch",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Eyepatch.webp"
  },
  {
    "id": "petwear-chimney-hat",
    "name": "Chimney Hat",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chimney%20Hat.webp"
  },
  {
    "id": "potions-bonus-bucks-potion",
    "name": "Bonus Bucks Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "gifts-kelp-raider-box",
    "name": "Kelp Raider Box",
    "category": "gifts",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kelp%20Raider%20Box.webp"
  },
  {
    "id": "food-golden-plantain",
    "name": "Golden Plantain",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Plantain.webp"
  },
  {
    "id": "strollers-catapult-stroller",
    "name": "Catapult Stroller",
    "category": "strollers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Catapult%20Stroller.webp"
  },
  {
    "id": "strollers-rainbow-stroller",
    "name": "Rainbow Stroller",
    "category": "strollers",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rainbow%20Stroller.webp"
  },
  {
    "id": "pets-oakee-knight",
    "name": "Oakee Knight",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Oakee%20Knight.webp"
  },
  {
    "id": "petwear-frost-dragon-headband",
    "name": "Frost Dragon Headband",
    "category": "petwear",
    "value": 17.9,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frost%20Dragon%20Headband.webp"
  },
  {
    "id": "petwear-ssbd-sunnies",
    "name": "SSBD Sunnies",
    "category": "petwear",
    "value": 134.25,
    "demand": 2,
    "image": "https://static.amvgg.com/items/SSBD%20Sunnies.webp"
  },
  {
    "id": "petwear-heart-bow",
    "name": "Heart Bow",
    "category": "petwear",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Heart%20Bow.webp"
  },
  {
    "id": "pets-tarantula",
    "name": "Tarantula",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tarantula.webp"
  },
  {
    "id": "pets-blue-butterfly",
    "name": "Blue Butterfly",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Butterfly.webp"
  },
  {
    "id": "vehicles-heart-hoverboard",
    "name": "Heart Hoverboard",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Heart%20Hoverboard.webp"
  },
  {
    "id": "pets-white-amazon",
    "name": "White Amazon",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/White%20Amazon.webp"
  },
  {
    "id": "strollers-duck-stroller",
    "name": "Duck Stroller",
    "category": "strollers",
    "value": 1.3984,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Duck%20Stroller.webp"
  },
  {
    "id": "pets-royal-mistletroll",
    "name": "Royal Mistletroll",
    "category": "pets",
    "value": 5.7056,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Royal%20Mistletroll.webp"
  },
  {
    "id": "pets-merry-mistletroll",
    "name": "Merry Mistletroll",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Merry%20Mistletroll.webp"
  },
  {
    "id": "stickers-bat-dragon-sticker",
    "name": "Bat Dragon Sticker",
    "category": "stickers",
    "value": 0.3916,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bat%20Dragon%20Sticker.webp"
  },
  {
    "id": "pets-fire-mare",
    "name": "Fire Mare",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fire%20Mare.webp"
  },
  {
    "id": "vehicles-shadow-rider",
    "name": "Shadow Rider",
    "category": "vehicles",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shadow%20Rider.webp"
  },
  {
    "id": "vehicles-charons-boat",
    "name": "Charon's Boat",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Charons%20Boat.webp"
  },
  {
    "id": "pets-angus-bull",
    "name": "Angus Bull",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Angus%20Bull.webp"
  },
  {
    "id": "pets-golden-hummingbird",
    "name": "Golden Hummingbird",
    "category": "pets",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Hummingbird.webp"
  },
  {
    "id": "vehicles-green-skateboard",
    "name": "Neon Green Skateboard",
    "category": "vehicles",
    "value": 1.4544,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Neon%20Green%20Skateboard.webp"
  },
  {
    "id": "pets-candicorn",
    "name": "Candicorn",
    "category": "pets",
    "value": 16.7812,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Candicorn.webp"
  },
  {
    "id": "pets-hammerhead-shark",
    "name": "Hammerhead Shark",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hammerhead%20Shark.webp"
  },
  {
    "id": "toys-creepy-balloon",
    "name": "Creepy Balloon",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Creepy%20Balloon.webp"
  },
  {
    "id": "pets-tree-frog",
    "name": "Tree Frog",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tree%20Frog.webp"
  },
  {
    "id": "vehicles-gyrocopter",
    "name": "Gyrocopter",
    "category": "vehicles",
    "value": 1.3984,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gyrocopter.webp"
  },
  {
    "id": "petwear-crescent-moon-head-ornament",
    "name": "Crescent Moon Head Ornament",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Crescent%20Moon%20Head%20Ornament.webp"
  },
  {
    "id": "pets-amethyst-penguin",
    "name": "Amethyst Penguin",
    "category": "pets",
    "value": 55.9375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Amethyst%20Penguin.webp"
  },
  {
    "id": "pets-donkey",
    "name": "Donkey",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Donkey.webp"
  },
  {
    "id": "stickers-lava-dragon-sticker",
    "name": "Lava Dragon Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lava%20Dragon%20Sticker.webp"
  },
  {
    "id": "pets-green-amazon",
    "name": "Green Amazon",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Green%20Amazon.webp"
  },
  {
    "id": "pets-emberlight",
    "name": "Emberlight",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Emberlight.webp"
  },
  {
    "id": "food-mud-ball",
    "name": "Mud Ball",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mud%20Ball.webp"
  },
  {
    "id": "petwear-ssbd-beanie",
    "name": "SSBD Beanie",
    "category": "petwear",
    "value": 29.0875,
    "demand": 2,
    "image": "https://static.amvgg.com/items/SSBD%20Beanie.webp"
  },
  {
    "id": "pets-bloodhound",
    "name": "Bloodhound",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bloodhound.webp"
  },
  {
    "id": "strollers-smores-stroller",
    "name": "S'mores Stroller",
    "category": "strollers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Smores%20Stroller.webp"
  },
  {
    "id": "vehicles-super-jetpack",
    "name": "Super Jetpack",
    "category": "vehicles",
    "value": 15.6625,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Super%20Jetpack.webp"
  },
  {
    "id": "food-broken-egg",
    "name": "Broken Egg",
    "category": "food",
    "value": 1.4544,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Broken%20Egg.webp"
  },
  {
    "id": "pets-white-sand-dollar",
    "name": "White Sand Dollar",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/White%20Sand%20Dollar.webp"
  },
  {
    "id": "pets-golden-chowchow",
    "name": "Golden Chow-Chow",
    "category": "pets",
    "value": 1.5663,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Chow-Chow.webp"
  },
  {
    "id": "pets-christmas-spirit",
    "name": "Christmas Spirit",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Christmas%20Spirit.webp"
  },
  {
    "id": "pets-sea-turtle",
    "name": "Sea Turtle",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sea%20Turtle.webp"
  },
  {
    "id": "pets-dracula-fish",
    "name": "Dracula Fish",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dracula%20Fish.webp"
  },
  {
    "id": "pets-spinosaurus",
    "name": "Spinosaurus",
    "category": "pets",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Spinosaurus.webp"
  },
  {
    "id": "pets-golden-king-penguin",
    "name": "Golden King Penguin",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20King%20Penguin.webp"
  },
  {
    "id": "pets-tan-chowchow",
    "name": "Tan Chow-Chow",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tan%20Chow-Chow.webp"
  },
  {
    "id": "petwear-purple-green-beads",
    "name": "Purple & Green Beads",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Purple%20%26%20Green%20Beads.webp"
  },
  {
    "id": "strollers-vampire-stroller",
    "name": "Vampire Stroller",
    "category": "strollers",
    "value": 2.2375,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Vampire%20Stroller.webp"
  },
  {
    "id": "pets-old-king-coal",
    "name": "Old King Coal",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Old%20King%20Coal.webp"
  },
  {
    "id": "petwear-leaf-hat",
    "name": "Leaf Hat",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Leaf%20Hat.webp"
  },
  {
    "id": "pets-blue-jay",
    "name": "Blue Jay",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Jay.webp"
  },
  {
    "id": "pets-unicorn-ducky",
    "name": "Unicorn Ducky",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Unicorn%20Ducky.webp"
  },
  {
    "id": "pets-strawberry-penguin",
    "name": "Strawberry Penguin",
    "category": "pets",
    "value": 5.9294,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Penguin.webp"
  },
  {
    "id": "pets-tasmanian-tiger",
    "name": "Tasmanian Tiger",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tasmanian%20Tiger.webp"
  },
  {
    "id": "vehicles-fossil-paw-helicopter",
    "name": "Fossil Paw Helicopter",
    "category": "vehicles",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fossil%20Paw%20Helicopter.webp"
  },
  {
    "id": "strollers-froggy-stroller",
    "name": "Froggy Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Froggy%20Stroller.webp"
  },
  {
    "id": "pets-snowball-pet",
    "name": "Snowball Pet",
    "category": "pets",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Snowball%20Pet.webp"
  },
  {
    "id": "pets-pirate-ghost-capuchin-monkey",
    "name": "Pirate Ghost Capuchin Monkey",
    "category": "pets",
    "value": 5.9853,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pirate%20Ghost%20Capuchin%20Monkey.webp"
  },
  {
    "id": "pets-lava-wolf",
    "name": "Lava Wolf",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lava%20Wolf.webp"
  },
  {
    "id": "vehicles-red-skateboard",
    "name": "Neon Red Skateboard",
    "category": "vehicles",
    "value": 1.4544,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Neon%20Red%20Skateboard.webp"
  },
  {
    "id": "stickers-kraken-sticker",
    "name": "Kraken Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kraken%20Sticker.webp"
  },
  {
    "id": "petwear-bone-wings",
    "name": "Bone Wings",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bone%20Wings.webp"
  },
  {
    "id": "gifts-easter-eggy-box",
    "name": "Easter Eggy Box",
    "category": "gifts",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Easter%20Eggy%20Box.webp"
  },
  {
    "id": "petwear-knitted-pumpkin-hat",
    "name": "Knitted Pumpkin Hat",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Knitted%20Pumpkin%20Hat.webp"
  },
  {
    "id": "pets-zombie-chick",
    "name": "Zombie Chick",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Zombie%20Chick.webp"
  },
  {
    "id": "pets-wood-pigeon",
    "name": "Wood Pigeon",
    "category": "pets",
    "value": 2.0137,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Wood%20Pigeon.webp"
  },
  {
    "id": "pets-camel",
    "name": "Camel",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Camel.webp"
  },
  {
    "id": "petwear-ghost-hat",
    "name": "Ghost Hat",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ghost%20Hat.webp"
  },
  {
    "id": "pets-emu",
    "name": "Emu",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Emu.webp"
  },
  {
    "id": "petwear-purple-heart-glasses",
    "name": "Purple Heart Glasses",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Purple%20Heart%20Glasses.webp"
  },
  {
    "id": "petwear-watery-wings",
    "name": "Watery Wings",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Watery%20Wings.webp"
  },
  {
    "id": "toys-balloons",
    "name": "Balloons",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Balloons.webp"
  },
  {
    "id": "pets-sea-skeleton-panda",
    "name": "Sea Skeleton Panda",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sea%20Skeleton%20Panda.webp"
  },
  {
    "id": "vehicles-ice-plane",
    "name": "Ice Plane",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Plane.webp"
  },
  {
    "id": "pets-jellyfish",
    "name": "Jellyfish",
    "category": "pets",
    "value": 10.6281,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Jellyfish.webp"
  },
  {
    "id": "pets-scarecrow-cat",
    "name": "Scarecrow Cat",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarecrow%20Cat.webp"
  },
  {
    "id": "petwear-white-designer-backpack",
    "name": "White Designer Backpack",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/White%20Designer%20Backpack.webp"
  },
  {
    "id": "pets-glormy-leo",
    "name": "Glormy Leo",
    "category": "pets",
    "value": 3.1325,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Glormy%20Leo.webp"
  },
  {
    "id": "food-levitation-potion",
    "name": "Levitation Potion",
    "category": "food",
    "value": 1.6781,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Levitation%20Potion.webp"
  },
  {
    "id": "stickers-pet-rock-sticker",
    "name": "Pet Rock Sticker",
    "category": "stickers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pet%20Rock%20Sticker.webp"
  },
  {
    "id": "pets-humbug",
    "name": "Humbug",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Humbug.webp"
  },
  {
    "id": "petwear-elf-bandana",
    "name": "Elf Bandana",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elf%20Bandana.webp"
  },
  {
    "id": "stickers-scorching-kaijunior-sticker",
    "name": "Scorching Kaijunior Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scorching%20Kaijunior%20Sticker.webp"
  },
  {
    "id": "pets-frostclaw",
    "name": "Frostclaw",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frostclaw.webp"
  },
  {
    "id": "petwear-glamicorn-purse-pet",
    "name": "Glamicorn Purse Pet",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glamicorn%20Purse%20Pet.webp"
  },
  {
    "id": "petwear-2022-birthday-cake",
    "name": "2022 Birthday Cake",
    "category": "petwear",
    "value": 19.0188,
    "demand": 3,
    "image": "https://static.amvgg.com/items/2022%20Birthday%20Cake.webp"
  },
  {
    "id": "pets-reindeer",
    "name": "Reindeer",
    "category": "pets",
    "value": 0.9509,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Reindeer.webp"
  },
  {
    "id": "pets-black-macaque",
    "name": "Black Macaque",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Black%20Macaque.webp"
  },
  {
    "id": "pets-deathstalker-scorpion",
    "name": "Deathstalker Scorpion",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Deathstalker%20Scorpion.webp"
  },
  {
    "id": "vehicles-banana-car",
    "name": "Banana Car",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Banana%20Car.webp"
  },
  {
    "id": "pets-coyote",
    "name": "Coyote",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Coyote.webp"
  },
  {
    "id": "petwear-rainbow-cloud-wings",
    "name": "Rainbow Cloud Wings",
    "category": "petwear",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rainbow%20Cloud%20Wings.webp"
  },
  {
    "id": "petwear-love-letter",
    "name": "Love Letter",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Love%20Letter.webp"
  },
  {
    "id": "vehicles-suv",
    "name": "SUV",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/SUV.webp"
  },
  {
    "id": "vehicles-rocket-sled",
    "name": "Rocket Sled",
    "category": "vehicles",
    "value": 15.6625,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rocket%20Sled.webp"
  },
  {
    "id": "pets-thorny-devil",
    "name": "Thorny Devil",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Thorny%20Devil.webp"
  },
  {
    "id": "stickers-frostbite-bear-and-cub-animated-sticker",
    "name": "Frostbite Bear and Cub Animated Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frostbite%20Bear%20and%20Cub%20Animated%20Sticker.webp"
  },
  {
    "id": "pets-chocolate-dutch-guinea-pig",
    "name": "Chocolate Dutch Guinea Pig",
    "category": "pets",
    "value": 1.2866,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chocolate%20Dutch%20Guinea%20Pig.webp"
  },
  {
    "id": "pets-nebula-snake",
    "name": "Nebula Snake",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Nebula%20Snake.webp"
  },
  {
    "id": "pets-capuchin-monkey",
    "name": "Capuchin Monkey",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Capuchin%20Monkey.webp"
  },
  {
    "id": "pets-golden-albatross",
    "name": "Golden Albatross",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Albatross.webp"
  },
  {
    "id": "vehicles-moped",
    "name": "Moped",
    "category": "vehicles",
    "value": 1.2306,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Moped.webp"
  },
  {
    "id": "pets-tarsier",
    "name": "Tarsier",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tarsier.webp"
  },
  {
    "id": "pets-chipmunk",
    "name": "Chipmunk",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chipmunk.webp"
  },
  {
    "id": "pets-cupid-dragon",
    "name": "Cupid Dragon",
    "category": "pets",
    "value": 6.4328,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Cupid%20Dragon.webp"
  },
  {
    "id": "toys-fancy-umbrella",
    "name": "Fancy Umbrella",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fancy%20Umbrella.webp"
  },
  {
    "id": "pets-ram",
    "name": "Ram",
    "category": "pets",
    "value": 1.2866,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ram.webp"
  },
  {
    "id": "petwear-tiny-wings",
    "name": "Tiny Wings",
    "category": "petwear",
    "value": 9.5094,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Tiny%20Wings.webp"
  },
  {
    "id": "pets-matcha-cat",
    "name": "Matcha Cat",
    "category": "pets",
    "value": 5.4259,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Matcha%20Cat.webp"
  },
  {
    "id": "pets-tio-de-nadal",
    "name": "Tio De Nadal",
    "category": "pets",
    "value": 6.4328,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tio%20De%20Nadal.webp"
  },
  {
    "id": "vehicles-orange-scooter",
    "name": "Neon Orange Scooter",
    "category": "vehicles",
    "value": 1.3984,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Neon%20Orange%20Scooter.webp"
  },
  {
    "id": "strollers-egyptian-chariot-stroller",
    "name": "Egyptian Chariot Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Egyptian%20Chariot%20Stroller.webp"
  },
  {
    "id": "pets-black-rhino",
    "name": "Black Rhino",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Rhino.webp"
  },
  {
    "id": "petwear-top-hat",
    "name": "Top Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Top%20Hat.webp"
  },
  {
    "id": "strollers-hatched-egg-stroller",
    "name": "Hatched Egg Stroller",
    "category": "strollers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hatched%20Egg%20Stroller.webp"
  },
  {
    "id": "pets-sunrise-duckling",
    "name": "Sunrise Duckling",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sunrise%20Duckling.webp"
  },
  {
    "id": "vehicles-unicorn-cycle",
    "name": "Unicorn Cycle",
    "category": "vehicles",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Unicorn%20Cycle.webp"
  },
  {
    "id": "petwear-monkey-king-crown",
    "name": "Monkey King Crown",
    "category": "petwear",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Monkey%20King%20Crown.webp"
  },
  {
    "id": "pets-cryptid",
    "name": "Cryptid",
    "category": "pets",
    "value": 85.025,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Cryptid.webp"
  },
  {
    "id": "potions-antigravity-potion",
    "name": "Anti-gravity Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-amami-rabbit",
    "name": "Amami Rabbit",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Amami%20Rabbit.webp"
  },
  {
    "id": "toys-croc-plush",
    "name": "Croc Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Croc%20Plush.webp"
  },
  {
    "id": "pets-gold-mahi-mahi",
    "name": "Gold Mahi Mahi",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gold%20Mahi%20Mahi.webp"
  },
  {
    "id": "eggs-ocean-egg",
    "name": "Ocean Egg",
    "category": "eggs",
    "value": 0.4076,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ocean%20Egg.webp"
  },
  {
    "id": "toys-moon-viewing-bench",
    "name": "Moon Viewing Bench",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Moon%20Viewing%20Bench.webp"
  },
  {
    "id": "gifts-walrus-box",
    "name": "Walrus Box",
    "category": "gifts",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Walrus%20Box.webp"
  },
  {
    "id": "toys-octopus-plush",
    "name": "Octopus Plush",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Octopus%20Plush.webp"
  },
  {
    "id": "pets-rooster",
    "name": "Rooster",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rooster.webp"
  },
  {
    "id": "petwear-aestus-mane",
    "name": "Aestus Mane",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Aestus%20Mane.webp"
  },
  {
    "id": "pets-cassowary",
    "name": "Cassowary",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cassowary.webp"
  },
  {
    "id": "pets-stitches",
    "name": "Stitches",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stitches.webp"
  },
  {
    "id": "food-honey",
    "name": "Honey",
    "category": "food",
    "value": 0.5034,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Honey.webp"
  },
  {
    "id": "pets-llama",
    "name": "Llama",
    "category": "pets",
    "value": 1.7341,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Llama.webp"
  },
  {
    "id": "pets-tortuga-de-la-isla",
    "name": "Tortuga de la Isla",
    "category": "pets",
    "value": 5.0903,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tortuga%20de%20la%20Isla.webp"
  },
  {
    "id": "petwear-bunch-of-balloons",
    "name": "Bunch Of Balloons",
    "category": "petwear",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bunch%20Of%20Balloons.webp"
  },
  {
    "id": "toys-crimson-heatwave-paint",
    "name": "Crimson Heatwave Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Crimson%20Heatwave%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "gifts-halloween-mummy-cat-box",
    "name": "Halloween Mummy Cat Box",
    "category": "gifts",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Mummy%20Cat%20Box.webp"
  },
  {
    "id": "pets-snowshoe-hare",
    "name": "Snowshoe Hare",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowshoe%20Hare.webp"
  },
  {
    "id": "pets-nightmare-owl",
    "name": "Nightmare Owl",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Nightmare%20Owl.webp"
  },
  {
    "id": "vehicles-ribcage-carriage",
    "name": "Ribcage Carriage",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ribcage%20Carriage.webp"
  },
  {
    "id": "gifts-duckling-box",
    "name": "Duckling Box",
    "category": "gifts",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Duckling%20Box.webp"
  },
  {
    "id": "pets-corgi",
    "name": "Corgi",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Corgi.webp"
  },
  {
    "id": "pets-pretty-pony",
    "name": "Pretty Pony",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pretty%20Pony.webp"
  },
  {
    "id": "pets-pinkypillar",
    "name": "Pinkypillar",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pinkypillar.webp"
  },
  {
    "id": "pets-sandfish",
    "name": "Sandfish",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sandfish.webp"
  },
  {
    "id": "pets-snowball-pug",
    "name": "Snowball Pug",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowball%20Pug.webp"
  },
  {
    "id": "pets-pineapple-owl",
    "name": "Pineapple Owl",
    "category": "pets",
    "value": 3.0766,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pineapple%20Owl.webp"
  },
  {
    "id": "petwear-burger-boots",
    "name": "Burger Boots",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Burger%20Boots.webp"
  },
  {
    "id": "toys-crossbow-grappling-hook",
    "name": "Crossbow Grappling Hook",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Crossbow%20Grappling%20Hook.webp"
  },
  {
    "id": "vehicles-red-scooter",
    "name": "Neon Red Scooter",
    "category": "vehicles",
    "value": 1.3425,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Neon%20Red%20Scooter.webp"
  },
  {
    "id": "eggs-admin-abuse-egg",
    "name": "Admin Abuse Egg",
    "category": "eggs",
    "value": 0.0477,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Admin%20Abuse%20Egg.webp"
  },
  {
    "id": "petwear-volcanic-boots",
    "name": "Volcanic Boots",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Volcanic%20Boots.webp"
  },
  {
    "id": "pets-chickatrice",
    "name": "Chickatrice",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chickatrice.webp"
  },
  {
    "id": "toys-classic-trade-stand",
    "name": "Classic Trade Stand",
    "category": "toys",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Classic%20Trade%20Stand.webp"
  },
  {
    "id": "pets-cat",
    "name": "Cat",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cat.webp"
  },
  {
    "id": "pets-candy-hare",
    "name": "Candy Hare",
    "category": "pets",
    "value": 1.8459,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Candy%20Hare.webp"
  },
  {
    "id": "pets-shetland-pony-dark-brown",
    "name": "Shetland Pony Dark Brown",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shetland%20Pony%20Dark%20Brown.webp"
  },
  {
    "id": "eggs-desert-egg",
    "name": "Desert Egg",
    "category": "eggs",
    "value": 0.2554,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Desert%20Egg.webp"
  },
  {
    "id": "pets-nessie",
    "name": "Nessie",
    "category": "pets",
    "value": 3.9156,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Nessie.webp"
  },
  {
    "id": "pets-slimingo",
    "name": "Slimingo",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Slimingo.webp"
  },
  {
    "id": "vehicles-pink-snowboard",
    "name": "Pink Neon Snowboard",
    "category": "vehicles",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pink%20Neon%20Snowboard.webp"
  },
  {
    "id": "toys-ice-cream-plush",
    "name": "Ice Cream Plush",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Cream%20Plush.webp"
  },
  {
    "id": "vehicles-doge-scooter",
    "name": "Doge Scooter",
    "category": "vehicles",
    "value": 1.1188,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Doge%20Scooter.webp"
  },
  {
    "id": "pets-sugar-axolotl",
    "name": "Sugar Axolotl",
    "category": "pets",
    "value": 6.6006,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sugar%20Axolotl.webp"
  },
  {
    "id": "vehicles-santas-sleigh",
    "name": "Santa's Sleigh",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santas%20Sleigh.webp"
  },
  {
    "id": "pets-jousting-horse",
    "name": "Jousting Horse",
    "category": "pets",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Jousting%20Horse.webp"
  },
  {
    "id": "pets-chick",
    "name": "Chick",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chick.webp"
  },
  {
    "id": "pets-2025-birthday-butterfly",
    "name": "2025 Birthday Butterfly",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/2025%20Birthday%20Butterfly.webp"
  },
  {
    "id": "toys-turkey-plush",
    "name": "Turkey Plush",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Turkey%20Plush.webp"
  },
  {
    "id": "vehicles-adopt-me-snowboard-2",
    "name": "Adopt Me Snowboard 2",
    "category": "vehicles",
    "value": 2.1256,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Adopt%20Me%20Snowboard%202.webp"
  },
  {
    "id": "food-shiver-cone-bait",
    "name": "Shiver Cone Bait",
    "category": "food",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shiver%20Cone%20Bait.webp"
  },
  {
    "id": "pets-tanuki",
    "name": "Tanuki",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tanuki.webp"
  },
  {
    "id": "potions-preferred-potion",
    "name": "Preferred Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-dragonfly",
    "name": "Dragonfly",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dragonfly.webp"
  },
  {
    "id": "petwear-lava-lamp-hat",
    "name": "Lava Lamp Hat",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lava%20Lamp%20Hat.webp"
  },
  {
    "id": "pets-unicorn",
    "name": "Unicorn",
    "category": "pets",
    "value": 1.4544,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Unicorn.webp"
  },
  {
    "id": "pets-ice-cube",
    "name": "Ice Cube",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Cube.webp"
  },
  {
    "id": "petwear-jetpack",
    "name": "Jetpack",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jetpack.webp"
  },
  {
    "id": "pets-majestic-pony",
    "name": "Majestic Pony",
    "category": "pets",
    "value": 2.1256,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Majestic%20Pony.webp"
  },
  {
    "id": "food-goldenrod-flower",
    "name": "Goldenrod Flower",
    "category": "food",
    "value": 5.5938,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Goldenrod%20Flower.webp"
  },
  {
    "id": "pets-snowy-cookie",
    "name": "Snowy Cookie",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowy%20Cookie.webp"
  },
  {
    "id": "vehicles-rose-petal-carriage",
    "name": "Rose Petal Carriage",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rose%20Petal%20Carriage.webp"
  },
  {
    "id": "eggs-pistachio",
    "name": "Pistachio",
    "category": "eggs",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pistachio.webp"
  },
  {
    "id": "vehicles-white-scooter",
    "name": "White Scooter",
    "category": "vehicles",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/White%20Scooter.webp"
  },
  {
    "id": "pets-chef-gorilla",
    "name": "Chef Gorilla",
    "category": "pets",
    "value": 1.2866,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chef%20Gorilla.webp"
  },
  {
    "id": "pets-ghost-dog",
    "name": "Ghost Dog",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ghost%20Dog.webp"
  },
  {
    "id": "pets-swordfish",
    "name": "Swordfish",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Swordfish.webp"
  },
  {
    "id": "pets-sprout-snail",
    "name": "Sprout Snail",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sprout%20Snail.webp"
  },
  {
    "id": "pets-giant-black-scarab",
    "name": "Giant Black Scarab",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Giant%20Black%20Scarab.webp"
  },
  {
    "id": "petwear-llamalush-purse-pet",
    "name": "Llamalush Purse Pet",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Llamalush%20Purse%20Pet.webp"
  },
  {
    "id": "vehicles-festive-deliveries-sleigh",
    "name": "Festive Deliveries Sleigh",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Deliveries%20Sleigh.webp"
  },
  {
    "id": "pets-sea-angel",
    "name": "Sea Angel",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sea%20Angel.webp"
  },
  {
    "id": "pets-garden-snake",
    "name": "Garden Snake",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Garden%20Snake.webp"
  },
  {
    "id": "pets-abyssinian-cat",
    "name": "Abyssinian Cat",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Abyssinian%20Cat.webp"
  },
  {
    "id": "pets-evil-rock",
    "name": "Evil Rock",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Evil%20Rock.webp"
  },
  {
    "id": "pets-strawberry-shortcake-bat-dragon",
    "name": "Strawberry Shortcake Bat Dragon",
    "category": "pets",
    "value": 36.3594,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Strawberry%20Shortcake%20Bat%20Dragon.webp"
  },
  {
    "id": "petwear-festive-antlers",
    "name": "Festive Antlers",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Antlers.webp"
  },
  {
    "id": "pets-cow-calf",
    "name": "Cow Calf",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cow%20Calf.webp"
  },
  {
    "id": "toys-hotdog-stand",
    "name": "Hotdog Stand",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hotdog%20Stand.webp"
  },
  {
    "id": "petwear-pink-cat-ear-headphones",
    "name": "Pink Cat Ear Headphones",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pink%20Cat%20Ear%20Headphones.webp"
  },
  {
    "id": "pets-fallow-deer",
    "name": "Fallow Deer",
    "category": "pets",
    "value": 6.9922,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Fallow%20Deer.webp"
  },
  {
    "id": "eggs-easter-2020-egg",
    "name": "Easter 2020 Egg",
    "category": "eggs",
    "value": 0.9974,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Easter%202020%20Egg.webp"
  },
  {
    "id": "gifts-christmas-gift",
    "name": "Christmas Gift",
    "category": "gifts",
    "value": 9.5094,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Christmas%20Gift.webp"
  },
  {
    "id": "stickers-christmas-dog-sticker",
    "name": "Christmas Dog Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Christmas%20Dog%20Sticker.webp"
  },
  {
    "id": "pets-gummy-guana",
    "name": "Gummy Guana",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gummy%20Guana.webp"
  },
  {
    "id": "petwear-gold-fairy-crown",
    "name": "Gold Fairy Crown",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gold%20Fairy%20Crown.webp"
  },
  {
    "id": "pets-red-sand-dollar",
    "name": "Red Sand Dollar",
    "category": "pets",
    "value": 1.0348,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Red%20Sand%20Dollar.webp"
  },
  {
    "id": "toys-ukulele",
    "name": "Ukulele",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ukulele.webp"
  },
  {
    "id": "petwear-heart-lock-necklace",
    "name": "Heart Lock Necklace",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Heart%20Lock%20Necklace.webp"
  },
  {
    "id": "petwear-2022-birthday-cupcake-shoes",
    "name": "2022 Birthday Cupcake Shoes",
    "category": "petwear",
    "value": 16.7812,
    "demand": 3,
    "image": "https://static.amvgg.com/items/2022%20Birthday%20Cupcake%20Shoes.webp"
  },
  {
    "id": "toys-zombie-buffalo-plush",
    "name": "Zombie Buffalo Plush",
    "category": "toys",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Zombie%20Buffalo%20Plush.webp"
  },
  {
    "id": "toys-wallet-chew-toy",
    "name": "Wallet Chew Toy",
    "category": "toys",
    "value": 0.0112,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wallet%20Chew%20Toy.webp"
  },
  {
    "id": "pets-arctic-tern",
    "name": "Arctic Tern",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Arctic%20Tern.webp"
  },
  {
    "id": "stickers-winter-2024-sticker-pack",
    "name": "Winter 2024 Sticker Pack",
    "category": "stickers",
    "value": 0.1007,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winter%202024%20Sticker%20Pack.webp"
  },
  {
    "id": "pets-bubblegeist",
    "name": "Bubblegeist",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bubblegeist.webp"
  },
  {
    "id": "toys-ezo-flying-squirrel-glider",
    "name": "Ezo Flying Squirrel Glider",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ezo%20Flying%20Squirrel%20Glider.webp"
  },
  {
    "id": "pets-rat",
    "name": "Rat",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rat.webp"
  },
  {
    "id": "pets-snow-puma",
    "name": "Snow Puma",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Puma.webp"
  },
  {
    "id": "toys-easter-bunny-plush",
    "name": "Easter Bunny Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Easter%20Bunny%20Plush.webp"
  },
  {
    "id": "petwear-white-chef-hat",
    "name": "White Chef Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/White%20Chef%20Hat.webp"
  },
  {
    "id": "pets-black-tiger",
    "name": "Black Tiger",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Tiger.webp"
  },
  {
    "id": "petwear-snow-cloud-wings",
    "name": "Snow Cloud Wings",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Cloud%20Wings.webp"
  },
  {
    "id": "pets-monkey-king",
    "name": "Monkey King",
    "category": "pets",
    "value": 22.375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Monkey%20King.webp"
  },
  {
    "id": "pets-astronaut-gorilla",
    "name": "Astronaut Gorilla",
    "category": "pets",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Astronaut%20Gorilla.webp"
  },
  {
    "id": "pets-candyfloss-chick",
    "name": "Candyfloss Chick",
    "category": "pets",
    "value": 18.7391,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Candyfloss%20Chick.webp"
  },
  {
    "id": "pets-starhopper",
    "name": "Starhopper",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Starhopper.webp"
  },
  {
    "id": "toys-unicorn-leash",
    "name": "Unicorn Leash",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Unicorn%20Leash.webp"
  },
  {
    "id": "toys-hugging-egg",
    "name": "Hugging Egg",
    "category": "toys",
    "value": 1.6781,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hugging%20Egg.webp"
  },
  {
    "id": "pets-blackfooted-ferret",
    "name": "Black-Footed Ferret",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black-Footed%20Ferret.webp"
  },
  {
    "id": "stickers-shiba-inu-sticker",
    "name": "Shiba Inu Sticker",
    "category": "stickers",
    "value": 0.0671,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shiba%20Inu%20Sticker.webp"
  },
  {
    "id": "pets-jiggly-jerboa",
    "name": "Jiggly Jerboa",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jiggly%20Jerboa.webp"
  },
  {
    "id": "pets-aurora-fox",
    "name": "Aurora Fox",
    "category": "pets",
    "value": 3.0766,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Aurora%20Fox.webp"
  },
  {
    "id": "pets-buffalo",
    "name": "Buffalo",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Buffalo.webp"
  },
  {
    "id": "pets-2026-birthday-butterfly",
    "name": "2026 Birthday Butterfly",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/2026%20Birthday%20Butterfly.webp"
  },
  {
    "id": "petwear-cutlass",
    "name": "Cutlass",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cutlass.webp"
  },
  {
    "id": "toys-candy-flare-paint",
    "name": "Candy Flare Mega Neon Paint",
    "category": "toys",
    "value": 0.5034,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Candy%20Flare%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "petwear-red-yellow-beads",
    "name": "Red & Yellow Beads",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Red%20%26%20Yellow%20Beads.webp"
  },
  {
    "id": "pets-boohoo",
    "name": "Boohoo",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Boohoo.webp"
  },
  {
    "id": "petwear-shark-swimcap",
    "name": "Shark Swimcap",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shark%20Swimcap.webp"
  },
  {
    "id": "toys-fall-corn-grappling-hook",
    "name": "Fall Corn Grappling Hook",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fall%20Corn%20Grappling%20Hook.webp"
  },
  {
    "id": "pets-mini-schnauzer",
    "name": "Mini Schnauzer",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mini%20Schnauzer.webp"
  },
  {
    "id": "stickers-super-saru-animated-sticker",
    "name": "Super Saru Animated Sticker",
    "category": "stickers",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Super%20Saru%20Animated%20Sticker.webp"
  },
  {
    "id": "stickers-skating-globe-animated-sticker",
    "name": "Skating Globe Animated Sticker",
    "category": "stickers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Skating%20Globe%20Animated%20Sticker.webp"
  },
  {
    "id": "pets-red-panda",
    "name": "Red Panda",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Red%20Panda.webp"
  },
  {
    "id": "strollers-lunar-new-year-rickshaw-stroller",
    "name": "Lunar New Year Rickshaw Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20New%20Year%20Rickshaw%20Stroller.webp"
  },
  {
    "id": "pets-nutcracker-squirrel",
    "name": "Nutcracker Squirrel",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Nutcracker%20Squirrel.webp"
  },
  {
    "id": "toys-dance-arcade-stand",
    "name": "Dance Arcade Stand",
    "category": "toys",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dance%20Arcade%20Stand.webp"
  },
  {
    "id": "vehicles-ketchup-and-mustard-jetpack",
    "name": "Ketchup and Mustard Jetpack",
    "category": "vehicles",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ketchup%20and%20Mustard%20Jetpack.webp"
  },
  {
    "id": "petwear-pink-designer-backpack",
    "name": "Pink Designer Backpack",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pink%20Designer%20Backpack.webp"
  },
  {
    "id": "pets-striped-eggy",
    "name": "Striped Eggy",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Striped%20Eggy.webp"
  },
  {
    "id": "food-golden-dandelion",
    "name": "Golden Dandelion",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Dandelion.webp"
  },
  {
    "id": "pets-platypus",
    "name": "Platypus",
    "category": "pets",
    "value": 2.6291,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Platypus.webp"
  },
  {
    "id": "petwear-cheesecake-hat",
    "name": "Cheesecake Hat",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cheesecake%20Hat.webp"
  },
  {
    "id": "vehicles-blue-snowboard",
    "name": "Blue Snowboard",
    "category": "vehicles",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Snowboard.webp"
  },
  {
    "id": "pets-stray-cat-dragon",
    "name": "Stray Cat Dragon",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stray%20Cat%20Dragon.webp"
  },
  {
    "id": "pets-snow-owl",
    "name": "Snow Owl",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Snow%20Owl.webp"
  },
  {
    "id": "petwear-shadow-wings",
    "name": "Shadow Wings",
    "category": "petwear",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shadow%20Wings.webp"
  },
  {
    "id": "petwear-duck-floatie",
    "name": "Duck Floatie",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Duck%20Floatie.webp"
  },
  {
    "id": "vehicles-camping-van",
    "name": "Camping Van",
    "category": "vehicles",
    "value": 0.1007,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Camping%20Van.webp"
  },
  {
    "id": "food-ice-tub",
    "name": "Ice Tub",
    "category": "food",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ice%20Tub.webp"
  },
  {
    "id": "food-ash-zebra-bait",
    "name": "Ash Zebra Bait",
    "category": "food",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ash%20Zebra%20Bait.webp"
  },
  {
    "id": "vehicles-magical-girl-car",
    "name": "Magical Girl Car",
    "category": "vehicles",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Magical%20Girl%20Car.webp"
  },
  {
    "id": "pets-flaming-zebra",
    "name": "Flaming Zebra",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flaming%20Zebra.webp"
  },
  {
    "id": "pets-halloween-black-mummy-cat",
    "name": "Halloween Black Mummy Cat",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Black%20Mummy%20Cat.webp"
  },
  {
    "id": "petwear-2022-birthday-confetti-cannon",
    "name": "2022 Birthday Confetti Cannon",
    "category": "petwear",
    "value": 10.3484,
    "demand": 3,
    "image": "https://static.amvgg.com/items/2022%20Birthday%20Confetti%20Cannon.webp"
  },
  {
    "id": "pets-honey-badger",
    "name": "Honey Badger",
    "category": "pets",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Honey%20Badger.webp"
  },
  {
    "id": "pets-dirty-ducky",
    "name": "Dirty Ducky",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dirty%20Ducky.webp"
  },
  {
    "id": "pets-puffer-fish",
    "name": "Puffer Fish",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Puffer%20Fish.webp"
  },
  {
    "id": "eggs-christmas-future-egg",
    "name": "Christmas Future Egg",
    "category": "eggs",
    "value": 0.3139,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Christmas%20Future%20Egg.webp"
  },
  {
    "id": "pets-ruddy-duck",
    "name": "Ruddy Duck",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ruddy%20Duck.webp"
  },
  {
    "id": "toys-cookie-dough-plush",
    "name": "Cookie Dough Plush",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cookie%20Dough%20Plush.webp"
  },
  {
    "id": "pets-tawny-frogmouth",
    "name": "Tawny Frogmouth",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tawny%20Frogmouth.webp"
  },
  {
    "id": "vehicles-pink-scooter",
    "name": "Pink Scooter",
    "category": "vehicles",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pink%20Scooter.webp"
  },
  {
    "id": "petwear-spring-bunny-feet",
    "name": "Spring Bunny Feet",
    "category": "petwear",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Spring%20Bunny%20Feet.webp"
  },
  {
    "id": "petwear-unicorn-horn",
    "name": "Unicorn Horn",
    "category": "petwear",
    "value": 20.4172,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Unicorn%20Horn.webp"
  },
  {
    "id": "petwear-eco-orange-maple-cape",
    "name": "Eco Orange Maple Cape",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Eco%20Orange%20Maple%20Cape.webp"
  },
  {
    "id": "stickers-pets-plus-sticker-pack",
    "name": "Pets Plus Sticker Pack",
    "category": "stickers",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pets%20Plus%20Sticker%20Pack.webp"
  },
  {
    "id": "stickers-vol-2-pets-plus-sticker-pack",
    "name": "Vol. 2 Pets Plus Sticker Pack",
    "category": "stickers",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Vol.%202%20Pets%20Plus%20Sticker%20Pack.webp"
  },
  {
    "id": "petwear-head-chef",
    "name": "Head Chef",
    "category": "petwear",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Head%20Chef.webp"
  },
  {
    "id": "pets-frostbite-cub",
    "name": "Frostbite Cub",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frostbite%20Cub.webp"
  },
  {
    "id": "pets-rubber-ducky",
    "name": "Rubber Ducky",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rubber%20Ducky.webp"
  },
  {
    "id": "vehicles-flying-cloud",
    "name": "Flying Cloud",
    "category": "vehicles",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Flying%20Cloud.webp"
  },
  {
    "id": "vehicles-adopt-me-girl-scooter",
    "name": "Adopt Me Girl Scooter",
    "category": "vehicles",
    "value": 1.1188,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Adopt%20Me%20Girl%20Scooter.webp"
  },
  {
    "id": "pets-hopbop",
    "name": "Hopbop",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hopbop.webp"
  },
  {
    "id": "petwear-rain-cloud-hat",
    "name": "Rain Cloud Hat",
    "category": "petwear",
    "value": 13.1453,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Rain%20Cloud%20Hat.webp"
  },
  {
    "id": "petwear-rubber-ducks",
    "name": "Rubber Ducks",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rubber%20Ducks.webp"
  },
  {
    "id": "petwear-summer-straw-hat",
    "name": "Summer Straw Hat",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Summer%20Straw%20Hat.webp"
  },
  {
    "id": "vehicles-ruddy-duck-waddler",
    "name": "Ruddy Duck Waddler",
    "category": "vehicles",
    "value": 0.0671,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ruddy%20Duck%20Waddler.webp"
  },
  {
    "id": "pets-water-opossum",
    "name": "Water Opossum",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Water%20Opossum.webp"
  },
  {
    "id": "pets-orca",
    "name": "Orca",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Orca.webp"
  },
  {
    "id": "pets-parakeet",
    "name": "Parakeet",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Parakeet.webp"
  },
  {
    "id": "eggs-urban-egg",
    "name": "Urban Egg",
    "category": "eggs",
    "value": 0.5673,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Urban%20Egg.webp"
  },
  {
    "id": "pets-quokka",
    "name": "Quokka",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Quokka.webp"
  },
  {
    "id": "vehicles-hot-rod-sleigh",
    "name": "Hot Rod Sleigh",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hot%20Rod%20Sleigh.webp"
  },
  {
    "id": "eggs-christmas-egg",
    "name": "Christmas Egg",
    "category": "eggs",
    "value": 13.2369,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Christmas%20Egg.webp"
  },
  {
    "id": "toys-ice-grapple",
    "name": "Ice Grapple",
    "category": "toys",
    "value": 0.3077,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Grapple.webp"
  },
  {
    "id": "strollers-pizza-stroller",
    "name": "Pizza Stroller",
    "category": "strollers",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pizza%20Stroller.webp"
  },
  {
    "id": "food-stripes-egg",
    "name": "Stripes Egg",
    "category": "food",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stripes%20Egg.webp"
  },
  {
    "id": "pets-royal-palace-spaniel",
    "name": "Royal Palace Spaniel",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Royal%20Palace%20Spaniel.webp"
  },
  {
    "id": "toys-sleigh-bells-rattle",
    "name": "Sleigh Bells Rattle",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sleigh%20Bells%20Rattle.webp"
  },
  {
    "id": "pets-hero-gibbon",
    "name": "Hero Gibbon",
    "category": "pets",
    "value": 3.3562,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hero%20Gibbon.webp"
  },
  {
    "id": "eggs-garden-egg",
    "name": "Garden Egg",
    "category": "eggs",
    "value": 0.113,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Garden%20Egg.webp"
  },
  {
    "id": "strollers-fall-wheelbarrow-stroller",
    "name": "Fall Wheelbarrow Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fall%20Wheelbarrow%20Stroller.webp"
  },
  {
    "id": "toys-banjo",
    "name": "Banjo",
    "category": "toys",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Banjo.webp"
  },
  {
    "id": "pets-kelp-captain",
    "name": "Kelp Captain",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Kelp%20Captain.webp"
  },
  {
    "id": "vehicles-squirrel-car",
    "name": "Squirrel Car",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Squirrel%20Car.webp"
  },
  {
    "id": "pets-glormy-dolphin",
    "name": "Glormy Dolphin",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glormy%20Dolphin.webp"
  },
  {
    "id": "petwear-sailor-cap",
    "name": "Sailor Cap",
    "category": "petwear",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sailor%20Cap.webp"
  },
  {
    "id": "petwear-dumpling-friend-hat",
    "name": "Dumpling Friend Hat",
    "category": "petwear",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dumpling%20Friend%20Hat.webp"
  },
  {
    "id": "food-golden-bone",
    "name": "Golden Bone",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Bone.webp"
  },
  {
    "id": "pets-mini-pig",
    "name": "Mini Pig",
    "category": "pets",
    "value": 43.0719,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Mini%20Pig.webp"
  },
  {
    "id": "toys-balloon",
    "name": "Balloon",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Balloon.webp"
  },
  {
    "id": "stickers-majestic-pony-sticker",
    "name": "Majestic Pony Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Majestic%20Pony%20Sticker.webp"
  },
  {
    "id": "strollers-french-fries-stroller",
    "name": "French Fries Stroller",
    "category": "strollers",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/French%20Fries%20Stroller.webp"
  },
  {
    "id": "pets-poodle",
    "name": "Poodle",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Poodle.webp"
  },
  {
    "id": "potions-cure-all-potion",
    "name": "Cure All Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-trapdoor-snail",
    "name": "Trapdoor Snail",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Trapdoor%20Snail.webp"
  },
  {
    "id": "pets-crocodile",
    "name": "Crocodile",
    "category": "pets",
    "value": 13.1453,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Crocodile.webp"
  },
  {
    "id": "pets-violet-friend",
    "name": "Violet Friend",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Violet%20Friend.webp"
  },
  {
    "id": "vehicles-celestial-carrier",
    "name": "Celestial Carrier",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Celestial%20Carrier.webp"
  },
  {
    "id": "vehicles-flower-wagon",
    "name": "Flower Wagon",
    "category": "vehicles",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flower%20Wagon.webp"
  },
  {
    "id": "vehicles-motorized-sofa",
    "name": "Motorized Sofa",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Motorized%20Sofa.webp"
  },
  {
    "id": "food-taco",
    "name": "Taco",
    "category": "food",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Taco.webp"
  },
  {
    "id": "toys-rocket-pogo",
    "name": "Rocket Pogo",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rocket%20Pogo.webp"
  },
  {
    "id": "petwear-demon-wings",
    "name": "Demon Wings",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Demon%20Wings.webp"
  },
  {
    "id": "pets-black-chowchow",
    "name": "Black Chow-Chow",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Chow-Chow.webp"
  },
  {
    "id": "pets-woolly-mammoth",
    "name": "Woolly Mammoth",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Woolly%20Mammoth.webp"
  },
  {
    "id": "gifts-aberdeen-angus-box",
    "name": "Aberdeen Angus Box",
    "category": "gifts",
    "value": 0.0392,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Aberdeen%20Angus%20Box.webp"
  },
  {
    "id": "pets-oakee",
    "name": "Oakee",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Oakee.webp"
  },
  {
    "id": "pets-zeopod",
    "name": "Zeopod",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Zeopod.webp"
  },
  {
    "id": "petwear-security-spotlight",
    "name": "Security Spotlight",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Security%20Spotlight.webp"
  },
  {
    "id": "petwear-ponytail",
    "name": "Ponytail",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ponytail.webp"
  },
  {
    "id": "petwear-buzzing-honeypot-hat",
    "name": "Buzzing Honeypot Hat",
    "category": "petwear",
    "value": 93.975,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Buzzing%20Honeypot%20Hat.webp"
  },
  {
    "id": "pets-gilded-snake",
    "name": "Gilded Snake",
    "category": "pets",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gilded%20Snake.webp"
  },
  {
    "id": "vehicles-paint-roller-truck",
    "name": "Paint Roller Truck",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Paint%20Roller%20Truck.webp"
  },
  {
    "id": "pets-singularity-beetle",
    "name": "Singularity Beetle",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Singularity%20Beetle.webp"
  },
  {
    "id": "eggs-japan-egg",
    "name": "Japan Egg",
    "category": "eggs",
    "value": 0.261,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Japan%20Egg.webp"
  },
  {
    "id": "pets-clementine-owl",
    "name": "Clementine Owl",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clementine%20Owl.webp"
  },
  {
    "id": "pets-hummingbird",
    "name": "Hummingbird",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hummingbird.webp"
  },
  {
    "id": "toys-homeing-rocket",
    "name": "Homeing Rocket",
    "category": "toys",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Homeing%20Rocket.webp"
  },
  {
    "id": "pets-king-bee",
    "name": "King Bee",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/King%20Bee.webp"
  },
  {
    "id": "pets-bat",
    "name": "Bat",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bat.webp"
  },
  {
    "id": "petwear-ice-cream-heels",
    "name": "Ice Cream Heels",
    "category": "petwear",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ice%20Cream%20Heels.webp"
  },
  {
    "id": "pets-hawk",
    "name": "Hawk",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hawk.webp"
  },
  {
    "id": "toys-polar-bear-plush",
    "name": "Polar Bear Plush",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Polar%20Bear%20Plush.webp"
  },
  {
    "id": "pets-border-collie",
    "name": "Border Collie",
    "category": "pets",
    "value": 13.1453,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Border%20Collie.webp"
  },
  {
    "id": "vehicles-candy-camper",
    "name": "Candy Camper",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candy%20Camper.webp"
  },
  {
    "id": "stickers-strawberry-shortcake-bat-dragon-sticker",
    "name": "Strawberry Shortcake Bat Dragon Sticker",
    "category": "stickers",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Shortcake%20Bat%20Dragon%20Sticker.webp"
  },
  {
    "id": "stickers-aurora-fox-sticker",
    "name": "Aurora Fox Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Aurora%20Fox%20Sticker.webp"
  },
  {
    "id": "gifts-wolf-box",
    "name": "Wolf Box",
    "category": "gifts",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Wolf%20Box.webp"
  },
  {
    "id": "stickers-volcanic-rhino-sticker",
    "name": "Volcanic Rhino Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Volcanic%20Rhino%20Sticker.webp"
  },
  {
    "id": "pets-mouse",
    "name": "Mouse",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mouse.webp"
  },
  {
    "id": "strollers-halloween-black-witch-hat-stroller",
    "name": "Halloween Black Witch Hat Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Black%20Witch%20Hat%20Stroller.webp"
  },
  {
    "id": "pets-chimera",
    "name": "Chimera",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chimera.webp"
  },
  {
    "id": "vehicles-snow-plow",
    "name": "Snow Plow",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Plow.webp"
  },
  {
    "id": "petwear-invisible-wings",
    "name": "Invisible Wings",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Invisible%20Wings.webp"
  },
  {
    "id": "gifts-lunar-new-year-gift-box",
    "name": "Lunar New Year Gift Box",
    "category": "gifts",
    "value": 0.2797,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lunar%20New%20Year%20Gift%20Box.webp"
  },
  {
    "id": "stickers-walrus-sticker",
    "name": "Walrus Sticker",
    "category": "stickers",
    "value": 0.0671,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Walrus%20Sticker.webp"
  },
  {
    "id": "pets-pupcake",
    "name": "Pupcake",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pupcake.webp"
  },
  {
    "id": "pets-shiver-wolf",
    "name": "Shiver Wolf",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shiver%20Wolf.webp"
  },
  {
    "id": "vehicles-unstable-triangle-car",
    "name": "Unstable Triangle Car",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Unstable%20Triangle%20Car.webp"
  },
  {
    "id": "pets-robot",
    "name": "Robot",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Robot.webp"
  },
  {
    "id": "pets-volcanic-rhino",
    "name": "Volcanic Rhino",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Volcanic%20Rhino.webp"
  },
  {
    "id": "pets-brachiosaurus",
    "name": "Brachiosaurus",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Brachiosaurus.webp"
  },
  {
    "id": "pets-kookaburra",
    "name": "Kookaburra",
    "category": "pets",
    "value": 2.0697,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Kookaburra.webp"
  },
  {
    "id": "pets-lunar-tiger",
    "name": "Lunar Tiger",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20Tiger.webp"
  },
  {
    "id": "vehicles-bubble-car",
    "name": "Bubble Car",
    "category": "vehicles",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bubble%20Car.webp"
  },
  {
    "id": "strollers-crate-stroller",
    "name": "Crate Stroller",
    "category": "strollers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Crate%20Stroller.webp"
  },
  {
    "id": "pets-steppe-lion",
    "name": "Steppe Lion",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Steppe%20Lion.webp"
  },
  {
    "id": "pets-dotted-eggy",
    "name": "Dotted Eggy",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dotted%20Eggy.webp"
  },
  {
    "id": "pets-golden-penguin",
    "name": "Golden Penguin",
    "category": "pets",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Penguin.webp"
  },
  {
    "id": "stickers-santa-pet-rock-sticker",
    "name": "Santa Pet Rock Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santa%20Pet%20Rock%20Sticker.webp"
  },
  {
    "id": "toys-axe-rattle",
    "name": "Axe Rattle",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Axe%20Rattle.webp"
  },
  {
    "id": "vehicles-cupcake-scooter",
    "name": "Cupcake Scooter",
    "category": "vehicles",
    "value": 1.1188,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cupcake%20Scooter.webp"
  },
  {
    "id": "pets-sunflower-friend",
    "name": "Sunflower Friend",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sunflower%20Friend.webp"
  },
  {
    "id": "petwear-santas-bow",
    "name": "Santa's Bow",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santas%20Bow.webp"
  },
  {
    "id": "food-burnt-bites-bait",
    "name": "Burnt Bites Bait",
    "category": "food",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Burnt%20Bites%20Bait.webp"
  },
  {
    "id": "strollers-high-heel-stroller",
    "name": "High Heel Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/High%20Heel%20Stroller.webp"
  },
  {
    "id": "food-golden-petunia",
    "name": "Golden Petunia",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Petunia.webp"
  },
  {
    "id": "strollers-scarebear-stroller",
    "name": "Scarebear Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarebear%20Stroller.webp"
  },
  {
    "id": "eggs-royal-moon-egg",
    "name": "Royal Moon Egg",
    "category": "eggs",
    "value": 0.872,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Royal%20Moon%20Egg.webp"
  },
  {
    "id": "pets-albino-monkey",
    "name": "Albino Monkey",
    "category": "pets",
    "value": 15.1031,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Albino%20Monkey.webp"
  },
  {
    "id": "petwear-unicorn-backpack",
    "name": "Unicorn Backpack",
    "category": "petwear",
    "value": 3.0766,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Unicorn%20Backpack.webp"
  },
  {
    "id": "eggs-danger-egg",
    "name": "Danger Egg",
    "category": "eggs",
    "value": 0.5918,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Danger%20Egg.webp"
  },
  {
    "id": "pets-blackchested-pheasant",
    "name": "Black-Chested Pheasant",
    "category": "pets",
    "value": 8.6703,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Black-Chested%20Pheasant.webp"
  },
  {
    "id": "petwear-witch-hat",
    "name": "Witch Hat",
    "category": "petwear",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Witch%20Hat.webp"
  },
  {
    "id": "pets-shark-puppy",
    "name": "Shark Puppy",
    "category": "pets",
    "value": 11.4672,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Shark%20Puppy.webp"
  },
  {
    "id": "vehicles-gold-skateboard",
    "name": "Gold Skateboard",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gold%20Skateboard.webp"
  },
  {
    "id": "stickers-parrot-sticker",
    "name": "Parrot Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Parrot%20Sticker.webp"
  },
  {
    "id": "stickers-rat-sticker",
    "name": "Rat Sticker",
    "category": "stickers",
    "value": 0.0671,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rat%20Sticker.webp"
  },
  {
    "id": "toys-ferris-wheel-propeller",
    "name": "Ferris Wheel Propeller",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ferris%20Wheel%20Propeller.webp"
  },
  {
    "id": "vehicles-tractor",
    "name": "Tractor",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tractor.webp"
  },
  {
    "id": "pets-turtle",
    "name": "Turtle",
    "category": "pets",
    "value": 22.0953,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Turtle.webp"
  },
  {
    "id": "pets-black-moon-bear",
    "name": "Black Moon Bear",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Moon%20Bear.webp"
  },
  {
    "id": "petwear-gold-tiara",
    "name": "Gold Tiara",
    "category": "petwear",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gold%20Tiara.webp"
  },
  {
    "id": "petwear-rain-hat",
    "name": "Rain Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rain%20Hat.webp"
  },
  {
    "id": "vehicles-gingerbread-sleigh",
    "name": "Gingerbread Sleigh",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gingerbread%20Sleigh.webp"
  },
  {
    "id": "stickers-slothula-transformation-animated-sticker",
    "name": "Slothula Transformation Animated Sticker",
    "category": "stickers",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Slothula%20Transformation%20Animated%20Sticker.webp"
  },
  {
    "id": "vehicles-lavender-teapot-carriage",
    "name": "Lavender Teapot Carriage",
    "category": "vehicles",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lavender%20Teapot%20Carriage.webp"
  },
  {
    "id": "petwear-2022-birthday-confetti-drape",
    "name": "2022 Birthday Confetti Drape",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/2022%20Birthday%20Confetti%20Drape.webp"
  },
  {
    "id": "pets-dalmatian",
    "name": "Dalmatian",
    "category": "pets",
    "value": 50.9031,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Dalmatian.webp"
  },
  {
    "id": "toys-vampire-teeth-grappling-hook",
    "name": "Vampire Teeth Grappling Hook",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Vampire%20Teeth%20Grappling%20Hook.webp"
  },
  {
    "id": "pets-gingerbread-hare",
    "name": "Gingerbread Hare",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gingerbread%20Hare.webp"
  },
  {
    "id": "vehicles-ice-snowboard",
    "name": "Ice Snowboard",
    "category": "vehicles",
    "value": 5.5938,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Snowboard.webp"
  },
  {
    "id": "pets-hermit-crab",
    "name": "Hermit Crab",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hermit%20Crab.webp"
  },
  {
    "id": "toys-electric-tide-paint",
    "name": "Electric Tide Mega Neon Paint",
    "category": "toys",
    "value": 0.5034,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Electric%20Tide%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-robo-dog",
    "name": "Robo Dog",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Robo%20Dog.webp"
  },
  {
    "id": "pets-angus-calf",
    "name": "Angus Calf",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Angus%20Calf.webp"
  },
  {
    "id": "pets-2d-kitty",
    "name": "2D Kitty",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/2D%20Kitty.webp"
  },
  {
    "id": "pets-icy-porcupine",
    "name": "Icy Porcupine",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Icy%20Porcupine.webp"
  },
  {
    "id": "vehicles-street-drifter",
    "name": "Street Drifter",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Street%20Drifter.webp"
  },
  {
    "id": "pets-flaming-fox",
    "name": "Flaming Fox",
    "category": "pets",
    "value": 1.79,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Flaming%20Fox.webp"
  },
  {
    "id": "petwear-ghost-kitty-backpack",
    "name": "Ghost Kitty Backpack",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ghost%20Kitty%20Backpack.webp"
  },
  {
    "id": "gifts-standard-capuchin-box",
    "name": "Standard Capuchin Box",
    "category": "gifts",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Standard%20Capuchin%20Box.webp"
  },
  {
    "id": "toys-carrot-friend-plushie",
    "name": "Carrot Friend Plushie",
    "category": "toys",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Carrot%20Friend%20Plushie.webp"
  },
  {
    "id": "petwear-grinder-hat",
    "name": "Grinder Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Grinder%20Hat.webp"
  },
  {
    "id": "stickers-cow-loves-this-sticker",
    "name": "Cow Loves This Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cow%20Loves%20This%20Sticker.webp"
  },
  {
    "id": "stickers-well-actually-walrus-sticker",
    "name": "Well, Actually Walrus Sticker",
    "category": "stickers",
    "value": 0.3916,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Well%2C%20Actually%20Walrus%20Sticker.webp"
  },
  {
    "id": "vehicles-douglas",
    "name": "Douglas",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Douglas.webp"
  },
  {
    "id": "pets-red-cardinal",
    "name": "Red Cardinal",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Red%20Cardinal.webp"
  },
  {
    "id": "pets-wolpertinger",
    "name": "Wolpertinger",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wolpertinger.webp"
  },
  {
    "id": "pets-arctic-fox",
    "name": "Arctic Fox",
    "category": "pets",
    "value": 9.5094,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Arctic%20Fox.webp"
  },
  {
    "id": "vehicles-hot-air-balloon",
    "name": "Hot Air Balloon",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hot%20Air%20Balloon.webp"
  },
  {
    "id": "pets-sado-mole",
    "name": "Sado Mole",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sado%20Mole.webp"
  },
  {
    "id": "pets-halloween-white-ghost-dragon",
    "name": "Halloween White Ghost Dragon",
    "category": "pets",
    "value": 2.9088,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Halloween%20White%20Ghost%20Dragon.webp"
  },
  {
    "id": "toys-christmas-doge-rattle",
    "name": "Christmas Doge Rattle",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Christmas%20Doge%20Rattle.webp"
  },
  {
    "id": "pets-bunny",
    "name": "Bunny",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bunny.webp"
  },
  {
    "id": "pets-glormy-crab",
    "name": "Glormy Crab",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glormy%20Crab.webp"
  },
  {
    "id": "stickers-hamster-selfie-sticker",
    "name": "Hamster Selfie Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hamster%20Selfie%20Sticker.webp"
  },
  {
    "id": "pets-scarebear",
    "name": "Scarebear",
    "category": "pets",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Scarebear.webp"
  },
  {
    "id": "eggs-golden-egg",
    "name": "Golden Egg",
    "category": "eggs",
    "value": 0.1823,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Egg.webp"
  },
  {
    "id": "pets-tilcayo",
    "name": "Tilcayo",
    "category": "pets",
    "value": 6.7125,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tilcayo.webp"
  },
  {
    "id": "toys-dandelion-propeller",
    "name": "Dandelion Propeller",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dandelion%20Propeller.webp"
  },
  {
    "id": "toys-apple-crumble-paint",
    "name": "Apple Crumble Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Apple%20Crumble%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-pirate-hermit-crab",
    "name": "Pirate Hermit Crab",
    "category": "pets",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pirate%20Hermit%20Crab.webp"
  },
  {
    "id": "toys-christmas-cat-rattle",
    "name": "Christmas Cat Rattle",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Christmas%20Cat%20Rattle.webp"
  },
  {
    "id": "gifts-ice-tray",
    "name": "Ice Tray",
    "category": "gifts",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Tray.webp"
  },
  {
    "id": "petwear-yellow-designer-backpack",
    "name": "Yellow Designer Backpack",
    "category": "petwear",
    "value": 0.0224,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Yellow%20Designer%20Backpack.webp"
  },
  {
    "id": "pets-golden-hamster",
    "name": "Golden Hamster",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Hamster.webp"
  },
  {
    "id": "pets-jacobin-pigeon",
    "name": "Jacobin Pigeon",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jacobin%20Pigeon.webp"
  },
  {
    "id": "stickers-kitsune-sticker",
    "name": "Kitsune Sticker",
    "category": "stickers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kitsune%20Sticker.webp"
  },
  {
    "id": "eggs-fossil-egg",
    "name": "Fossil Egg",
    "category": "eggs",
    "value": 0.5541,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Fossil%20Egg.webp"
  },
  {
    "id": "stickers-dodo-sticker",
    "name": "Dodo Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dodo%20Sticker.webp"
  },
  {
    "id": "pets-berry-cool-cube",
    "name": "Berry Cool Cube",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Berry%20Cool%20Cube.webp"
  },
  {
    "id": "pets-floral-eggy",
    "name": "Floral Eggy",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Floral%20Eggy.webp"
  },
  {
    "id": "vehicles-spinning-teacup-vehicle",
    "name": "Spinning Teacup Vehicle",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Spinning%20Teacup%20Vehicle.webp"
  },
  {
    "id": "stickers-tree-decorating-animated-sticker",
    "name": "Tree Decorating Animated Sticker",
    "category": "stickers",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tree%20Decorating%20Animated%20Sticker.webp"
  },
  {
    "id": "eggs-endangered-egg",
    "name": "Endangered Egg",
    "category": "eggs",
    "value": 0.0379,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Endangered%20Egg.webp"
  },
  {
    "id": "potions-bonus-xp-potion",
    "name": "Bonus XP Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-mole",
    "name": "Mole",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mole.webp"
  },
  {
    "id": "pets-yellowlipped-sea-krait",
    "name": "Yellow-Lipped Sea Krait",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Yellow-Lipped%20Sea%20Krait.webp"
  },
  {
    "id": "pets-dingo",
    "name": "Dingo",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dingo.webp"
  },
  {
    "id": "pets-wren",
    "name": "Wren",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wren.webp"
  },
  {
    "id": "gifts-special-lunar-new-year-gift-box",
    "name": "Special Lunar New Year Gift Box",
    "category": "gifts",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Special%20Lunar%20New%20Year%20Gift%20Box.webp"
  },
  {
    "id": "pets-manta-ray",
    "name": "Manta Ray",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Manta%20Ray.webp"
  },
  {
    "id": "petwear-flower-aura",
    "name": "Flower Aura",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flower%20Aura.webp"
  },
  {
    "id": "toys-mistletoe-mimic-dust",
    "name": "Mistletoe Mimic Dust",
    "category": "toys",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mistletoe%20Mimic%20Dust.webp"
  },
  {
    "id": "pets-golden-griffin",
    "name": "Golden Griffin",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Griffin.webp"
  },
  {
    "id": "pets-golden-rat",
    "name": "Golden Rat",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Rat.webp"
  },
  {
    "id": "stickers-scarebear-sticker",
    "name": "Scarebear Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarebear%20Sticker.webp"
  },
  {
    "id": "pets-hedgehog",
    "name": "Hedgehog",
    "category": "pets",
    "value": 62.0906,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Hedgehog.webp"
  },
  {
    "id": "pets-skelicorn",
    "name": "Skelicorn",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Skelicorn.webp"
  },
  {
    "id": "pets-goose",
    "name": "Goose",
    "category": "pets",
    "value": 38.0375,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Goose.webp"
  },
  {
    "id": "pets-crow",
    "name": "Crow",
    "category": "pets",
    "value": 132.0125,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Crow.webp"
  },
  {
    "id": "pets-ankylosaurus",
    "name": "Ankylosaurus",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ankylosaurus.webp"
  },
  {
    "id": "pets-yellow-butterfly",
    "name": "Yellow Butterfly",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Yellow%20Butterfly.webp"
  },
  {
    "id": "petwear-solar-system-necklace",
    "name": "Solar System Necklace",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Solar%20System%20Necklace.webp"
  },
  {
    "id": "pets-criosphinx",
    "name": "Criosphinx",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Criosphinx.webp"
  },
  {
    "id": "pets-snowy-walrus",
    "name": "Snowy Walrus",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowy%20Walrus.webp"
  },
  {
    "id": "petwear-halloween-orange-pumpkin-friend-hat",
    "name": "Halloween Orange Pumpkin Friend Hat",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Orange%20Pumpkin%20Friend%20Hat.webp"
  },
  {
    "id": "vehicles-doge-skateboard",
    "name": "Doge Skateboard",
    "category": "vehicles",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Doge%20Skateboard.webp"
  },
  {
    "id": "pets-lavender-dragon",
    "name": "Lavender Dragon",
    "category": "pets",
    "value": 1.7341,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lavender%20Dragon.webp"
  },
  {
    "id": "pets-kiwi",
    "name": "Kiwi",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Kiwi.webp"
  },
  {
    "id": "petwear-lightbulb-hat",
    "name": "Lightbulb Hat",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lightbulb%20Hat.webp"
  },
  {
    "id": "pets-royal-capuchin-monkey",
    "name": "Royal Capuchin Monkey",
    "category": "pets",
    "value": 0.9509,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Royal%20Capuchin%20Monkey.webp"
  },
  {
    "id": "pets-praying-mantis",
    "name": "Praying Mantis",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Praying%20Mantis.webp"
  },
  {
    "id": "strollers-hover-stroller",
    "name": "Hover Stroller",
    "category": "strollers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hover%20Stroller.webp"
  },
  {
    "id": "petwear-thinking-hat",
    "name": "Thinking Hat",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Thinking%20Hat.webp"
  },
  {
    "id": "pets-liger",
    "name": "Liger",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Liger.webp"
  },
  {
    "id": "petwear-golden-walrus-crown",
    "name": "Golden Walrus Crown",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Walrus%20Crown.webp"
  },
  {
    "id": "pets-ms-muffet",
    "name": "Ms. Muffet",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ms.%20Muffet.webp"
  },
  {
    "id": "petwear-flying-fairy",
    "name": "Flying Fairy",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flying%20Fairy.webp"
  },
  {
    "id": "pets-indian-flying-fox",
    "name": "Indian Flying Fox",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Indian%20Flying%20Fox.webp"
  },
  {
    "id": "toys-camping-tent",
    "name": "Camping Tent",
    "category": "toys",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Camping%20Tent.webp"
  },
  {
    "id": "vehicles-imagination-box",
    "name": "Imagination Box",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Imagination%20Box.webp"
  },
  {
    "id": "pets-starmite",
    "name": "Starmite",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Starmite.webp"
  },
  {
    "id": "pets-kraken",
    "name": "Kraken",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kraken.webp"
  },
  {
    "id": "vehicles-egg-delivery-machine",
    "name": "Egg Delivery Machine",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Egg%20Delivery%20Machine.webp"
  },
  {
    "id": "toys-santa-rattle",
    "name": "Santa Rattle",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santa%20Rattle.webp"
  },
  {
    "id": "pets-ice-cream-hermit-crab",
    "name": "Ice Cream Hermit Crab",
    "category": "pets",
    "value": 1.8459,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ice%20Cream%20Hermit%20Crab.webp"
  },
  {
    "id": "stickers-shark-puppy-sticker",
    "name": "Shark Puppy Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shark%20Puppy%20Sticker.webp"
  },
  {
    "id": "pets-blue-whale",
    "name": "Blue Whale",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Whale.webp"
  },
  {
    "id": "pets-giant-anteater",
    "name": "Giant Anteater",
    "category": "pets",
    "value": 6.5447,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Giant%20Anteater.webp"
  },
  {
    "id": "petwear-eco-brown-earthwizard-hat",
    "name": "Eco Brown Earth-Wizard Hat",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Eco%20Brown%20Earth-Wizard%20Hat.webp"
  },
  {
    "id": "pets-lionfish",
    "name": "Lionfish",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lionfish.webp"
  },
  {
    "id": "stickers-frog-sticker",
    "name": "Frog Sticker",
    "category": "stickers",
    "value": 0.0671,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frog%20Sticker.webp"
  },
  {
    "id": "pets-eel",
    "name": "Eel",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Eel.webp"
  },
  {
    "id": "pets-gibbon",
    "name": "Gibbon",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gibbon.webp"
  },
  {
    "id": "pets-cow",
    "name": "Cow",
    "category": "pets",
    "value": 31.8844,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Cow.webp"
  },
  {
    "id": "petwear-cupcake-sprinkle-wings",
    "name": "Cupcake Sprinkle Wings",
    "category": "petwear",
    "value": 0.5594,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cupcake%20Sprinkle%20Wings.webp"
  },
  {
    "id": "pets-scarecrow",
    "name": "Scarecrow",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarecrow.webp"
  },
  {
    "id": "pets-princess-capuchin-monkey",
    "name": "Princess Capuchin Monkey",
    "category": "pets",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Princess%20Capuchin%20Monkey.webp"
  },
  {
    "id": "strollers-toilet-stroller",
    "name": "Toilet Stroller",
    "category": "strollers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Toilet%20Stroller.webp"
  },
  {
    "id": "pets-angler-fish",
    "name": "Angler Fish",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Angler%20Fish.webp"
  },
  {
    "id": "pets-ocelot",
    "name": "Ocelot",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ocelot.webp"
  },
  {
    "id": "stickers-seagull-yell-animated-sticker",
    "name": "Seagull Yell Animated Sticker",
    "category": "stickers",
    "value": 11.1875,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Seagull%20Yell%20Animated%20Sticker.webp"
  },
  {
    "id": "pets-frogspawn",
    "name": "Frogspawn",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frogspawn.webp"
  },
  {
    "id": "pets-quetzalcoatl",
    "name": "Quetzalcoatl",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Quetzalcoatl.webp"
  },
  {
    "id": "pets-california-condor",
    "name": "California Condor",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/California%20Condor.webp"
  },
  {
    "id": "pets-shiba-inu",
    "name": "Shiba Inu",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shiba%20Inu.webp"
  },
  {
    "id": "toys-chocolate-bunny-balloon",
    "name": "Chocolate Bunny Balloon",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chocolate%20Bunny%20Balloon.webp"
  },
  {
    "id": "pets-karate-gorilla",
    "name": "Karate Gorilla",
    "category": "pets",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Karate%20Gorilla.webp"
  },
  {
    "id": "pets-diamond-butterfly",
    "name": "Diamond Butterfly",
    "category": "pets",
    "value": 27.4094,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20Butterfly.webp"
  },
  {
    "id": "petwear-festive-stocking-shoes",
    "name": "Festive Stocking Shoes",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Stocking%20Shoes.webp"
  },
  {
    "id": "petwear-cotton-candy-hat",
    "name": "Cotton Candy Hat",
    "category": "petwear",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cotton%20Candy%20Hat.webp"
  },
  {
    "id": "pets-smores-raccoon",
    "name": "S'mores Raccoon",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Smores%20Raccoon.webp"
  },
  {
    "id": "pets-snow-cat",
    "name": "Snow Cat",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Cat.webp"
  },
  {
    "id": "pets-magma-snail",
    "name": "Magma Snail",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Magma%20Snail.webp"
  },
  {
    "id": "pets-dango-penguins",
    "name": "Dango Penguins",
    "category": "pets",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dango%20Penguins.webp"
  },
  {
    "id": "pets-red-squirrel",
    "name": "Red Squirrel",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Red%20Squirrel.webp"
  },
  {
    "id": "pets-silly-duck",
    "name": "Silly Duck",
    "category": "pets",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Silly%20Duck.webp"
  },
  {
    "id": "petwear-star-sunglasses",
    "name": "Star Sunglasses",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Star%20Sunglasses.webp"
  },
  {
    "id": "petwear-chef-hat",
    "name": "Chef Hat",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chef%20Hat.webp"
  },
  {
    "id": "stickers-squished-red-pandorama-sticker",
    "name": "Squished Red Pandorama Sticker",
    "category": "stickers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Squished%20Red%20Pandorama%20Sticker.webp"
  },
  {
    "id": "toys-lemonade-stand",
    "name": "Lemonade Stand",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lemonade%20Stand.webp"
  },
  {
    "id": "toys-noob-balloon",
    "name": "Noob Balloon",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Noob%20Balloon.webp"
  },
  {
    "id": "pets-gorilla",
    "name": "Gorilla",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gorilla.webp"
  },
  {
    "id": "pets-toy-poodle",
    "name": "Toy Poodle",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Toy%20Poodle.webp"
  },
  {
    "id": "pets-haetae",
    "name": "Haetae",
    "category": "pets",
    "value": 81.6688,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Haetae.webp"
  },
  {
    "id": "pets-count-slothula",
    "name": "Count Slothula",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Count%20Slothula.webp"
  },
  {
    "id": "pets-goldhorn",
    "name": "Goldhorn",
    "category": "pets",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Goldhorn.webp"
  },
  {
    "id": "toys-frosty-glow-paint",
    "name": "Frosty Glow Mega Neon Paint",
    "category": "toys",
    "value": 0.7831,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Frosty%20Glow%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-fennec-fox",
    "name": "Fennec Fox",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fennec%20Fox.webp"
  },
  {
    "id": "petwear-giraffe-hat",
    "name": "Giraffe Hat",
    "category": "petwear",
    "value": 27.4094,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Giraffe%20Hat.webp"
  },
  {
    "id": "vehicles-gold-snowboard",
    "name": "Gold Snowboard",
    "category": "vehicles",
    "value": 6.1531,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gold%20Snowboard.webp"
  },
  {
    "id": "pets-onza",
    "name": "Onza",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Onza.webp"
  },
  {
    "id": "pets-diamond-dragon",
    "name": "Diamond Dragon",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Diamond%20Dragon.webp"
  },
  {
    "id": "pets-ghost-chick",
    "name": "Ghost Chick",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ghost%20Chick.webp"
  },
  {
    "id": "pets-spider-crab",
    "name": "Spider Crab",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Spider%20Crab.webp"
  },
  {
    "id": "pets-jekyll-hydra",
    "name": "Jekyll Hydra",
    "category": "pets",
    "value": 20.1375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Jekyll%20Hydra.webp"
  },
  {
    "id": "pets-toxic-kaijunior",
    "name": "Toxic Kaijunior",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Toxic%20Kaijunior.webp"
  },
  {
    "id": "vehicles-green-snowboard",
    "name": "Green Neon Snowboard",
    "category": "vehicles",
    "value": 3.6359,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Green%20Neon%20Snowboard.webp"
  },
  {
    "id": "pets-princess-mare",
    "name": "Princess Mare",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Princess%20Mare.webp"
  },
  {
    "id": "vehicles-galleon",
    "name": "Galleon",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Galleon.webp"
  },
  {
    "id": "pets-field-mouse",
    "name": "Field Mouse",
    "category": "pets",
    "value": 4.1953,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Field%20Mouse.webp"
  },
  {
    "id": "pets-sweetheart-rat",
    "name": "Sweetheart Rat",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sweetheart%20Rat.webp"
  },
  {
    "id": "eggs-moon-egg",
    "name": "Moon Egg",
    "category": "eggs",
    "value": 0.0993,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Moon%20Egg.webp"
  },
  {
    "id": "pets-leopard-shark",
    "name": "Leopard Shark",
    "category": "pets",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Leopard%20Shark.webp"
  },
  {
    "id": "vehicles-dolphin-cruiser",
    "name": "Dolphin Cruiser",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dolphin%20Cruiser.webp"
  },
  {
    "id": "toys-staff-ingredient",
    "name": "Staff Ingredient",
    "category": "toys",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Staff%20Ingredient.webp"
  },
  {
    "id": "vehicles-rgb-ufo",
    "name": "RGB UFO",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/RGB%20UFO.webp"
  },
  {
    "id": "petwear-gold-circle-glasses",
    "name": "Gold Circle Glasses",
    "category": "petwear",
    "value": 0.1119,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Gold%20Circle%20Glasses.webp"
  },
  {
    "id": "eggs-crystal-egg",
    "name": "Crystal Egg",
    "category": "eggs",
    "value": 0.0467,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Crystal%20Egg.webp"
  },
  {
    "id": "pets-fanghorn-tortoise",
    "name": "Fanghorn Tortoise",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fanghorn%20Tortoise.webp"
  },
  {
    "id": "food-heart-potion",
    "name": "Heart Potion",
    "category": "food",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Heart%20Potion.webp"
  },
  {
    "id": "strollers-woodland-cradle-stroller",
    "name": "Woodland Cradle Stroller",
    "category": "strollers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Woodland%20Cradle%20Stroller.webp"
  },
  {
    "id": "pets-dog",
    "name": "Dog",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dog.webp"
  },
  {
    "id": "pets-many-mackerel",
    "name": "Many Mackerel",
    "category": "pets",
    "value": 4.8666,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Many%20Mackerel.webp"
  },
  {
    "id": "vehicles-zamboni",
    "name": "Zamboni",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Zamboni.webp"
  },
  {
    "id": "toys-santa-throne",
    "name": "Santa Throne",
    "category": "toys",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santa%20Throne.webp"
  },
  {
    "id": "strollers-elephant-stroller",
    "name": "Elephant Stroller",
    "category": "strollers",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elephant%20Stroller.webp"
  },
  {
    "id": "vehicles-shooting-star-board",
    "name": "Shooting Star Board",
    "category": "vehicles",
    "value": 3.6359,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shooting%20Star%20Board.webp"
  },
  {
    "id": "pets-moonpine",
    "name": "Moonpine",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Moonpine.webp"
  },
  {
    "id": "toys-panda-pal",
    "name": "Panda Pal",
    "category": "toys",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Panda%20Pal.webp"
  },
  {
    "id": "stickers-premium-sticker-pack",
    "name": "Premium Sticker Pack",
    "category": "stickers",
    "value": 0.5034,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Premium%20Sticker%20Pack.webp"
  },
  {
    "id": "pets-evil-chick",
    "name": "Evil Chick",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Evil%20Chick.webp"
  },
  {
    "id": "petwear-headband",
    "name": "Headband",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Headband.webp"
  },
  {
    "id": "pets-purrowl",
    "name": "Purrowl",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Purrowl.webp"
  },
  {
    "id": "vehicles-emperors-chariot",
    "name": "Emperor's Chariot",
    "category": "vehicles",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Emperors%20Chariot.webp"
  },
  {
    "id": "vehicles-hoverboard",
    "name": "Hoverboard",
    "category": "vehicles",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hoverboard.webp"
  },
  {
    "id": "pets-ratatoskr",
    "name": "Ratatoskr",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ratatoskr.webp"
  },
  {
    "id": "vehicles-inspector-sherbet-bus",
    "name": "Inspector Sherbet Bus",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Inspector%20Sherbet%20Bus.webp"
  },
  {
    "id": "pets-albino-bat",
    "name": "Albino Bat",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Albino%20Bat.webp"
  },
  {
    "id": "toys-fresh-seafoam-paint",
    "name": "Fresh Seafoam Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Fresh%20Seafoam%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-strawberry-shortcake-ducky",
    "name": "Strawberry Shortcake Ducky",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Strawberry%20Shortcake%20Ducky.webp"
  },
  {
    "id": "stickers-ginger-cat-sticker",
    "name": "Ginger Cat Sticker",
    "category": "stickers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ginger%20Cat%20Sticker.webp"
  },
  {
    "id": "pets-clubtail-dragonfly",
    "name": "Clubtail Dragonfly",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clubtail%20Dragonfly.webp"
  },
  {
    "id": "pets-komodo-dragon",
    "name": "Komodo Dragon",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Komodo%20Dragon.webp"
  },
  {
    "id": "pets-trex",
    "name": "T-Rex",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/T-Rex.webp"
  },
  {
    "id": "petwear-heart-ribbon",
    "name": "Heart Ribbon",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Heart%20Ribbon.webp"
  },
  {
    "id": "toys-pro-ghost-blaster",
    "name": "Pro Ghost Blaster",
    "category": "toys",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pro%20Ghost%20Blaster.webp"
  },
  {
    "id": "petwear-magpie-wings",
    "name": "Magpie Wings",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Magpie%20Wings.webp"
  },
  {
    "id": "pets-diamond-unicorn",
    "name": "Diamond Unicorn",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Diamond%20Unicorn.webp"
  },
  {
    "id": "vehicles-powerbike",
    "name": "Powerbike",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Powerbike.webp"
  },
  {
    "id": "pets-pilot-gull",
    "name": "Pilot Gull",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pilot%20Gull.webp"
  },
  {
    "id": "pets-capybara",
    "name": "Capybara",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Capybara.webp"
  },
  {
    "id": "pets-alicorn",
    "name": "Alicorn",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Alicorn.webp"
  },
  {
    "id": "petwear-fantastical-wings",
    "name": "Fantastical Wings",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fantastical%20Wings.webp"
  },
  {
    "id": "pets-wildfire-hawk",
    "name": "Wildfire Hawk",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wildfire%20Hawk.webp"
  },
  {
    "id": "pets-bullfrog",
    "name": "Bullfrog",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bullfrog.webp"
  },
  {
    "id": "pets-happy-clam",
    "name": "Happy Clam",
    "category": "pets",
    "value": 2.9647,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Happy%20Clam.webp"
  },
  {
    "id": "stickers-wailing-mr-whiskerpips-sticker",
    "name": "Wailing Mr. Whiskerpips Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wailing%20Mr.%20Whiskerpips%20Sticker.webp"
  },
  {
    "id": "pets-mexican-wolf",
    "name": "Mexican Wolf",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mexican%20Wolf.webp"
  },
  {
    "id": "pets-lion",
    "name": "Lion",
    "category": "pets",
    "value": 13.1453,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Lion.webp"
  },
  {
    "id": "pets-lynx",
    "name": "Lynx",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lynx.webp"
  },
  {
    "id": "gifts-kaijunior-box",
    "name": "Kaijunior Box",
    "category": "gifts",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kaijunior%20Box.webp"
  },
  {
    "id": "pets-ox",
    "name": "Ox",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ox.webp"
  },
  {
    "id": "petwear-puppeteer-hand",
    "name": "Puppeteer Hand",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Puppeteer%20Hand.webp"
  },
  {
    "id": "gifts-spider-gift",
    "name": "Spider Gift",
    "category": "gifts",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Spider%20Gift.webp"
  },
  {
    "id": "potions-polymorph-potion",
    "name": "Polymorph Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "toys-tea-party-chair",
    "name": "Tea Party Chair",
    "category": "toys",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tea%20Party%20Chair.webp"
  },
  {
    "id": "pets-subzero-scorpion",
    "name": "Subzero Scorpion",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Subzero%20Scorpion.webp"
  },
  {
    "id": "toys-egg-rattle",
    "name": "Egg Rattle",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Egg%20Rattle.webp"
  },
  {
    "id": "strollers-trike-stroller",
    "name": "Trike Stroller",
    "category": "strollers",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Trike%20Stroller.webp"
  },
  {
    "id": "stickers-pretty-please-snowball-sticker",
    "name": "Pretty Please Snowball Sticker",
    "category": "stickers",
    "value": 0.3916,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pretty%20Please%20Snowball%20Sticker.webp"
  },
  {
    "id": "strollers-race-car-stroller",
    "name": "Race Car Stroller",
    "category": "strollers",
    "value": 1.9578,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Race%20Car%20Stroller.webp"
  },
  {
    "id": "petwear-silly-duck-hat",
    "name": "Silly Duck Hat",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Silly%20Duck%20Hat.webp"
  },
  {
    "id": "vehicles-axel",
    "name": "Axel",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Axel.webp"
  },
  {
    "id": "toys-candy-cannon",
    "name": "Candy Cannon",
    "category": "toys",
    "value": 145.4375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Candy%20Cannon.webp"
  },
  {
    "id": "strollers-car-stroller",
    "name": "Car Stroller",
    "category": "strollers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Car%20Stroller.webp"
  },
  {
    "id": "vehicles-personal-cannon-launcher",
    "name": "Personal Cannon Launcher",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Personal%20Cannon%20Launcher.webp"
  },
  {
    "id": "pets-bush-elephant",
    "name": "Bush Elephant",
    "category": "pets",
    "value": 12.8656,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bush%20Elephant.webp"
  },
  {
    "id": "gifts-halloween-chick-box",
    "name": "Halloween Chick Box",
    "category": "gifts",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Chick%20Box.webp"
  },
  {
    "id": "vehicles-giant-snowball",
    "name": "Giant Snowball",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Giant%20Snowball.webp"
  },
  {
    "id": "pets-ghostly-cat",
    "name": "Ghostly Cat",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ghostly%20Cat.webp"
  },
  {
    "id": "vehicles-bethink-skateboard",
    "name": "Bethink Skateboard",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bethink%20Skateboard.webp"
  },
  {
    "id": "petwear-admin-vision-glasses",
    "name": "Admin Vision Glasses",
    "category": "petwear",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Admin%20Vision%20Glasses.webp"
  },
  {
    "id": "petwear-chick-hat",
    "name": "Chick Hat",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chick%20Hat.webp"
  },
  {
    "id": "gifts-premium-capuchin-box",
    "name": "Premium Capuchin Box",
    "category": "gifts",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Premium%20Capuchin%20Box.webp"
  },
  {
    "id": "pets-irish-water-spaniel",
    "name": "Irish Water Spaniel",
    "category": "pets",
    "value": 6.4328,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Irish%20Water%20Spaniel.webp"
  },
  {
    "id": "vehicles-headless-horsemans-biplane",
    "name": "Headless Horseman's Biplane",
    "category": "vehicles",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Headless%20Horsemans%20Biplane.webp"
  },
  {
    "id": "toys-bunny-plush",
    "name": "Bunny Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bunny%20Plush.webp"
  },
  {
    "id": "pets-classic-teapot",
    "name": "Classic Teapot",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Classic%20Teapot.webp"
  },
  {
    "id": "petwear-culinary-wizard-hat",
    "name": "Culinary Wizard Hat",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Culinary%20Wizard%20Hat.webp"
  },
  {
    "id": "food-2x-xp-bucks-potion",
    "name": "2x XP & Bucks Potion",
    "category": "food",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/2x%20XP%20%26%20Bucks%20Potion.webp"
  },
  {
    "id": "pets-chestnut-glyptodon",
    "name": "Chestnut Glyptodon",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chestnut%20Glyptodon.webp"
  },
  {
    "id": "pets-shetland-pony-white",
    "name": "Shetland Pony White",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shetland%20Pony%20White.webp"
  },
  {
    "id": "pets-ringtailed-lemur",
    "name": "Ring-Tailed Lemur",
    "category": "pets",
    "value": 4.3072,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ring-Tailed%20Lemur.webp"
  },
  {
    "id": "stickers-solaris-animated-sticker",
    "name": "Solaris Animated Sticker",
    "category": "stickers",
    "value": 0.5594,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Solaris%20Animated%20Sticker.webp"
  },
  {
    "id": "food-2x-bucks-potion",
    "name": "2x Bucks Potion",
    "category": "food",
    "value": 0.1678,
    "demand": 2,
    "image": "https://static.amvgg.com/items/2x%20Bucks%20Potion.webp"
  },
  {
    "id": "vehicles-princess-carriage",
    "name": "Princess Carriage",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Princess%20Carriage.webp"
  },
  {
    "id": "gifts-golden-gift",
    "name": "Golden Gift",
    "category": "gifts",
    "value": 16.7812,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Gift.webp"
  },
  {
    "id": "pets-royal-corgi",
    "name": "Royal Corgi",
    "category": "pets",
    "value": 1.5663,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Royal%20Corgi.webp"
  },
  {
    "id": "vehicles-ice-cream-truck",
    "name": "Ice Cream Truck",
    "category": "vehicles",
    "value": 0.5594,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ice%20Cream%20Truck.webp"
  },
  {
    "id": "stickers-shark-sticker",
    "name": "Shark Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shark%20Sticker.webp"
  },
  {
    "id": "stickers-grim-dragon-sticker",
    "name": "Grim Dragon Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Grim%20Dragon%20Sticker.webp"
  },
  {
    "id": "pets-cabbit",
    "name": "Cabbit",
    "category": "pets",
    "value": 34.6813,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Cabbit.webp"
  },
  {
    "id": "pets-show-pony",
    "name": "Show Pony",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Show%20Pony.webp"
  },
  {
    "id": "stickers-long-ermine-sticker",
    "name": "Long Ermine Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Long%20Ermine%20Sticker.webp"
  },
  {
    "id": "pets-golden-tortoise-beetle",
    "name": "Golden Tortoise Beetle",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Tortoise%20Beetle.webp"
  },
  {
    "id": "pets-chameleon",
    "name": "Chameleon",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chameleon.webp"
  },
  {
    "id": "pets-skelebat",
    "name": "Skelebat",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Skelebat.webp"
  },
  {
    "id": "vehicles-husky-sled",
    "name": "Husky Sled",
    "category": "vehicles",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Husky%20Sled.webp"
  },
  {
    "id": "petwear-cloud-wings",
    "name": "Cloud Wings",
    "category": "petwear",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cloud%20Wings.webp"
  },
  {
    "id": "vehicles-medieval-wagon",
    "name": "Medieval Wagon",
    "category": "vehicles",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Medieval%20Wagon.webp"
  },
  {
    "id": "pets-officer-gibbon",
    "name": "Officer Gibbon",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Officer%20Gibbon.webp"
  },
  {
    "id": "gifts-pet-handler-pro-certificate",
    "name": "Pet Handler Pro Certificate",
    "category": "gifts",
    "value": 1.4544,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Pet%20Handler%20Pro%20Certificate.webp"
  },
  {
    "id": "pets-diamond-ladybug",
    "name": "Diamond Ladybug",
    "category": "pets",
    "value": 1.2866,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20Ladybug.webp"
  },
  {
    "id": "toys-glider",
    "name": "Glider",
    "category": "toys",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Glider.webp"
  },
  {
    "id": "pets-fleur-de-ice",
    "name": "Fleur De Ice",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fleur%20De%20Ice.webp"
  },
  {
    "id": "eggs-retired-egg",
    "name": "Retired Egg",
    "category": "eggs",
    "value": 0.0379,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Retired%20Egg.webp"
  },
  {
    "id": "petwear-pink-butterfly-wings",
    "name": "Pink Butterfly Wings",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pink%20Butterfly%20Wings.webp"
  },
  {
    "id": "petwear-2022-birthday-5-badge",
    "name": "2022 Birthday 5 Badge",
    "category": "petwear",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/2022%20Birthday%205%20Badge.webp"
  },
  {
    "id": "stickers-cherry-blossom-flower-sticker",
    "name": "Cherry Blossom Flower Sticker",
    "category": "stickers",
    "value": 0.028,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cherry%20Blossom%20Flower%20Sticker.webp"
  },
  {
    "id": "vehicles-duck-scooter",
    "name": "Duck Scooter",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Duck%20Scooter.webp"
  },
  {
    "id": "pets-greenchested-pheasant",
    "name": "Green-Chested Pheasant",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Green-Chested%20Pheasant.webp"
  },
  {
    "id": "vehicles-black-snowboard",
    "name": "Black Snowboard",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Snowboard.webp"
  },
  {
    "id": "potions-grow-potion",
    "name": "Grow Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "petwear-cat-backpack",
    "name": "Cat Backpack",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cat%20Backpack.webp"
  },
  {
    "id": "pets-lion-cub",
    "name": "Lion Cub",
    "category": "pets",
    "value": 5.8175,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Lion%20Cub.webp"
  },
  {
    "id": "pets-gaelic-fae",
    "name": "Gaelic Fae",
    "category": "pets",
    "value": 1.5663,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Gaelic%20Fae.webp"
  },
  {
    "id": "pets-caelum-cervi",
    "name": "Caelum Cervi",
    "category": "pets",
    "value": 5.2022,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Caelum%20Cervi.webp"
  },
  {
    "id": "pets-diamond-mahi-mahi",
    "name": "Diamond Mahi Mahi",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Diamond%20Mahi%20Mahi.webp"
  },
  {
    "id": "gifts-monkey-box",
    "name": "Monkey Box",
    "category": "gifts",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Monkey%20Box.webp"
  },
  {
    "id": "vehicles-prince-carriage",
    "name": "Prince Carriage",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Prince%20Carriage.webp"
  },
  {
    "id": "petwear-icey-aura",
    "name": "Icey Aura",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Icey%20Aura.webp"
  },
  {
    "id": "pets-angelfish",
    "name": "Angelfish",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Angelfish.webp"
  },
  {
    "id": "pets-giant-gold-scarab",
    "name": "Giant Gold Scarab",
    "category": "pets",
    "value": 4.3631,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Giant%20Gold%20Scarab.webp"
  },
  {
    "id": "stickers-leviathan-sticker",
    "name": "Leviathan Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Leviathan%20Sticker.webp"
  },
  {
    "id": "pets-burger-bear",
    "name": "Burger Bear",
    "category": "pets",
    "value": 0.867,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Burger%20Bear.webp"
  },
  {
    "id": "petwear-waterfall-hat",
    "name": "Waterfall Hat",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Waterfall%20Hat.webp"
  },
  {
    "id": "vehicles-landsailer",
    "name": "Landsailer",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Landsailer.webp"
  },
  {
    "id": "potions-goofy-potion",
    "name": "Goofy Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "vehicles-fidget-skateboard",
    "name": "Fidget Skateboard",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fidget%20Skateboard.webp"
  },
  {
    "id": "gifts-rubber-ducky-box",
    "name": "Rubber Ducky Box",
    "category": "gifts",
    "value": 0.0224,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rubber%20Ducky%20Box.webp"
  },
  {
    "id": "pets-frost-fury",
    "name": "Frost Fury",
    "category": "pets",
    "value": 5.0344,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Frost%20Fury.webp"
  },
  {
    "id": "pets-moonbeam-peacock",
    "name": "Moonbeam Peacock",
    "category": "pets",
    "value": 8.1109,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Moonbeam%20Peacock.webp"
  },
  {
    "id": "petwear-black-hightops",
    "name": "Black Hightops",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Hightops.webp"
  },
  {
    "id": "toys-kangaroo-pogo",
    "name": "Kangaroo Pogo",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kangaroo%20Pogo.webp"
  },
  {
    "id": "toys-slimingo-feather-teleporter",
    "name": "Slimingo Feather Teleporter",
    "category": "toys",
    "value": 0.2797,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Slimingo%20Feather%20Teleporter.webp"
  },
  {
    "id": "petwear-bee-hive",
    "name": "Bee Hive",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bee%20Hive.webp"
  },
  {
    "id": "eggs-southeast-asia-egg",
    "name": "Southeast Asia Egg",
    "category": "eggs",
    "value": 0.3738,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Southeast%20Asia%20Egg.webp"
  },
  {
    "id": "stickers-sledding-penguin-sticker",
    "name": "Sledding Penguin Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sledding%20Penguin%20Sticker.webp"
  },
  {
    "id": "petwear-pancake-stack",
    "name": "Pancake Stack",
    "category": "petwear",
    "value": 2.1256,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pancake%20Stack.webp"
  },
  {
    "id": "gifts-oakee-box",
    "name": "Oakee Box",
    "category": "gifts",
    "value": 0.028,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Oakee%20Box.webp"
  },
  {
    "id": "pets-aestus",
    "name": "Aestus",
    "category": "pets",
    "value": 1.7341,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Aestus.webp"
  },
  {
    "id": "pets-moose-calf",
    "name": "Moose Calf",
    "category": "pets",
    "value": 2.5172,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Moose%20Calf.webp"
  },
  {
    "id": "stickers-flamingo-sticker",
    "name": "Flamingo Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flamingo%20Sticker.webp"
  },
  {
    "id": "petwear-hive-backpack",
    "name": "Hive Backpack",
    "category": "petwear",
    "value": 44.75,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hive%20Backpack.webp"
  },
  {
    "id": "food-fire-horse-apple",
    "name": "Fire Horse Apple",
    "category": "food",
    "value": 0.0224,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fire%20Horse%20Apple.webp"
  },
  {
    "id": "toys-elephant-plush",
    "name": "Elephant Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elephant%20Plush.webp"
  },
  {
    "id": "petwear-halloween-evil-barrel-backpack",
    "name": "Halloween Evil Barrel Backpack",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Evil%20Barrel%20Backpack.webp"
  },
  {
    "id": "pets-cozy-mistletroll",
    "name": "Cozy Mistletroll",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cozy%20Mistletroll.webp"
  },
  {
    "id": "pets-water-moon-bear",
    "name": "Water Moon Bear",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Water%20Moon%20Bear.webp"
  },
  {
    "id": "stickers-flaming-fox-sticker",
    "name": "Flaming Fox Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flaming%20Fox%20Sticker.webp"
  },
  {
    "id": "petwear-blue-cat-ear-headphones",
    "name": "Blue Cat Ear Headphones",
    "category": "petwear",
    "value": 0.6153,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Blue%20Cat%20Ear%20Headphones.webp"
  },
  {
    "id": "pets-toasty-red-panda",
    "name": "Toasty Red Panda",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Toasty%20Red%20Panda.webp"
  },
  {
    "id": "pets-shetland-pony-light-brown",
    "name": "Shetland Pony Light Brown",
    "category": "pets",
    "value": 1.0069,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shetland%20Pony%20Light%20Brown.webp"
  },
  {
    "id": "petwear-strawberry-clip",
    "name": "Strawberry Clip",
    "category": "petwear",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Clip.webp"
  },
  {
    "id": "stickers-octopus-sticker",
    "name": "Octopus Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Octopus%20Sticker.webp"
  },
  {
    "id": "gifts-premium-gibbon-box",
    "name": "Premium Gibbon Box",
    "category": "gifts",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Premium%20Gibbon%20Box.webp"
  },
  {
    "id": "pets-ibex",
    "name": "Ibex",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ibex.webp"
  },
  {
    "id": "pets-hippo",
    "name": "Hippo",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hippo.webp"
  },
  {
    "id": "vehicles-adopt-me-boy-scooter",
    "name": "Adopt Me Boy Scooter",
    "category": "vehicles",
    "value": 1.1188,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Adopt%20Me%20Boy%20Scooter.webp"
  },
  {
    "id": "pets-tortoiseshell-guinea-pig",
    "name": "Tortoiseshell Guinea Pig",
    "category": "pets",
    "value": 8.6703,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tortoiseshell%20Guinea%20Pig.webp"
  },
  {
    "id": "pets-capricorn",
    "name": "Capricorn",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Capricorn.webp"
  },
  {
    "id": "pets-chocolate-chip-bat-dragon",
    "name": "Chocolate Chip Bat Dragon",
    "category": "pets",
    "value": 32.4438,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Chocolate%20Chip%20Bat%20Dragon.webp"
  },
  {
    "id": "petwear-mule-baskets",
    "name": "Mule Baskets",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mule%20Baskets.webp"
  },
  {
    "id": "pets-sabertooth",
    "name": "Sabertooth",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sabertooth.webp"
  },
  {
    "id": "petwear-glormy-backpack",
    "name": "Glormy Backpack",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glormy%20Backpack.webp"
  },
  {
    "id": "strollers-ice-cream-stroller",
    "name": "Ice Cream Stroller",
    "category": "strollers",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Cream%20Stroller.webp"
  },
  {
    "id": "pets-flamingo",
    "name": "Flamingo",
    "category": "pets",
    "value": 17.6203,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Flamingo.webp"
  },
  {
    "id": "pets-three-blind-mice",
    "name": "Three Blind Mice",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Three%20Blind%20Mice.webp"
  },
  {
    "id": "pets-axolotl",
    "name": "Axolotl",
    "category": "pets",
    "value": 1.0348,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Axolotl.webp"
  },
  {
    "id": "pets-fire-stallion",
    "name": "Fire Stallion",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fire%20Stallion.webp"
  },
  {
    "id": "eggs-diamond-egg",
    "name": "Diamond Egg",
    "category": "eggs",
    "value": 0.3963,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Diamond%20Egg.webp"
  },
  {
    "id": "petwear-halloween-white-skull-hat",
    "name": "Halloween White Skull Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Halloween%20White%20Skull%20Hat.webp"
  },
  {
    "id": "pets-christmas-pudding-pup",
    "name": "Christmas Pudding Pup",
    "category": "pets",
    "value": 3.3562,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Christmas%20Pudding%20Pup.webp"
  },
  {
    "id": "petwear-flower-beret",
    "name": "Flower Beret",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flower%20Beret.webp"
  },
  {
    "id": "pets-purple-butterfly",
    "name": "Purple Butterfly",
    "category": "pets",
    "value": 2.6291,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Purple%20Butterfly.webp"
  },
  {
    "id": "toys-cymbal-ingredient",
    "name": "Cymbal Ingredient",
    "category": "toys",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cymbal%20Ingredient.webp"
  },
  {
    "id": "toys-wing-hang-glider",
    "name": "Wing Hang Glider",
    "category": "toys",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Wing%20Hang%20Glider.webp"
  },
  {
    "id": "pets-mermicorn",
    "name": "Mermicorn",
    "category": "pets",
    "value": 26.85,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Mermicorn.webp"
  },
  {
    "id": "vehicles-emoji-scooter",
    "name": "Emoji Scooter",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Emoji%20Scooter.webp"
  },
  {
    "id": "stickers-arctic-dusk-dragon-sticker",
    "name": "Arctic Dusk Dragon Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Arctic%20Dusk%20Dragon%20Sticker.webp"
  },
  {
    "id": "stickers-pelican-sticker",
    "name": "Pelican Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pelican%20Sticker.webp"
  },
  {
    "id": "food-golden-leaf",
    "name": "Golden Leaf",
    "category": "food",
    "value": 14.5438,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Leaf.webp"
  },
  {
    "id": "toys-flying-broomstick",
    "name": "Flying Broomstick",
    "category": "toys",
    "value": 57.0562,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Flying%20Broomstick.webp"
  },
  {
    "id": "petwear-pirate-hat-friend",
    "name": "Pirate Hat & Friend",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pirate%20Hat%20%26%20Friend.webp"
  },
  {
    "id": "vehicles-pumpkin-carriage",
    "name": "Pumpkin Carriage",
    "category": "vehicles",
    "value": 1.0069,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pumpkin%20Carriage.webp"
  },
  {
    "id": "petwear-giraffe-backpack",
    "name": "Giraffe Backpack",
    "category": "petwear",
    "value": 42.5125,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Giraffe%20Backpack.webp"
  },
  {
    "id": "strollers-dog-house-stroller",
    "name": "Dog House Stroller",
    "category": "strollers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dog%20House%20Stroller.webp"
  },
  {
    "id": "toys-elf-rattle",
    "name": "Elf Rattle",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elf%20Rattle.webp"
  },
  {
    "id": "toys-elf-plush",
    "name": "Elf Plush",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elf%20Plush.webp"
  },
  {
    "id": "pets-reindeer-dragon",
    "name": "Reindeer Dragon",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Reindeer%20Dragon.webp"
  },
  {
    "id": "stickers-shadow-dragon-animated-sticker",
    "name": "Shadow Dragon Animated Sticker",
    "category": "stickers",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shadow%20Dragon%20Animated%20Sticker.webp"
  },
  {
    "id": "food-cookie",
    "name": "Cookie",
    "category": "food",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cookie.webp"
  },
  {
    "id": "pets-orange-betta-fish",
    "name": "Orange Betta Fish",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Orange%20Betta%20Fish.webp"
  },
  {
    "id": "stickers-evil-unicorn-sticker",
    "name": "Evil Unicorn Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Evil%20Unicorn%20Sticker.webp"
  },
  {
    "id": "pets-manekineko",
    "name": "Maneki-Neko",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Maneki-Neko.webp"
  },
  {
    "id": "vehicles-wood-scooter",
    "name": "Wood Scooter",
    "category": "vehicles",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wood%20Scooter.webp"
  },
  {
    "id": "pets-rhino-beetle",
    "name": "Rhino Beetle",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rhino%20Beetle.webp"
  },
  {
    "id": "pets-evil-unicorn",
    "name": "Evil Unicorn",
    "category": "pets",
    "value": 85.025,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Evil%20Unicorn.webp"
  },
  {
    "id": "petwear-halo",
    "name": "Halo",
    "category": "petwear",
    "value": 28.5281,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Halo.webp"
  },
  {
    "id": "vehicles-hovertible",
    "name": "Hovertible",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hovertible.webp"
  },
  {
    "id": "vehicles-lunar-muscle-car",
    "name": "Lunar Muscle Car",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20Muscle%20Car.webp"
  },
  {
    "id": "gifts-poltergeist-box",
    "name": "Poltergeist Box",
    "category": "gifts",
    "value": 0.0392,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Poltergeist%20Box.webp"
  },
  {
    "id": "stickers-frostclaw-animated-sticker",
    "name": "Frostclaw Animated Sticker",
    "category": "stickers",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frostclaw%20Animated%20Sticker.webp"
  },
  {
    "id": "strollers-red-wagon-stroller",
    "name": "Red Wagon Stroller",
    "category": "strollers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Red%20Wagon%20Stroller.webp"
  },
  {
    "id": "pets-starfish",
    "name": "Starfish",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Starfish.webp"
  },
  {
    "id": "vehicles-sunshine-chariot",
    "name": "Sunshine Chariot",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sunshine%20Chariot.webp"
  },
  {
    "id": "pets-ballet-swan",
    "name": "Ballet Swan",
    "category": "pets",
    "value": 2.1256,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ballet%20Swan.webp"
  },
  {
    "id": "vehicles-prehistoric-car",
    "name": "Prehistoric Car",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Prehistoric%20Car.webp"
  },
  {
    "id": "pets-gila-monster",
    "name": "Gila Monster",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gila%20Monster.webp"
  },
  {
    "id": "pets-metal-ox",
    "name": "Metal Ox",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Metal%20Ox.webp"
  },
  {
    "id": "pets-patchy-bear",
    "name": "Patchy Bear",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Patchy%20Bear.webp"
  },
  {
    "id": "pets-st-bernard",
    "name": "St Bernard",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/St%20Bernard.webp"
  },
  {
    "id": "pets-persian-cat",
    "name": "Persian Cat",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Persian%20Cat.webp"
  },
  {
    "id": "petwear-kraken-hat",
    "name": "Kraken Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kraken%20Hat.webp"
  },
  {
    "id": "petwear-growing-flower-hat",
    "name": "Growing Flower Hat",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Growing%20Flower%20Hat.webp"
  },
  {
    "id": "pets-skelerex",
    "name": "Skele-Rex",
    "category": "pets",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Skele-Rex.webp"
  },
  {
    "id": "pets-huntsman-robin",
    "name": "Huntsman Robin",
    "category": "pets",
    "value": 0.4811,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Huntsman%20Robin.webp"
  },
  {
    "id": "pets-kakapo",
    "name": "Kakapo",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kakapo.webp"
  },
  {
    "id": "vehicles-dapper-friend-carrier",
    "name": "Dapper Friend Carrier",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dapper%20Friend%20Carrier.webp"
  },
  {
    "id": "pets-rice-cake-rabbit",
    "name": "Rice Cake Rabbit",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rice%20Cake%20Rabbit.webp"
  },
  {
    "id": "pets-burning-bunny",
    "name": "Burning Bunny",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Burning%20Bunny.webp"
  },
  {
    "id": "pets-hooray",
    "name": "Hooray",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hooray.webp"
  },
  {
    "id": "pets-water-rabbit",
    "name": "Water Rabbit",
    "category": "pets",
    "value": 0.9509,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Water%20Rabbit.webp"
  },
  {
    "id": "pets-halloween-golden-mummy-cat",
    "name": "Halloween Golden Mummy Cat",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Golden%20Mummy%20Cat.webp"
  },
  {
    "id": "pets-black-widow",
    "name": "Black Widow",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Black%20Widow.webp"
  },
  {
    "id": "pets-griffin",
    "name": "Griffin",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Griffin.webp"
  },
  {
    "id": "pets-german-shepherd",
    "name": "German Shepherd",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/German%20Shepherd.webp"
  },
  {
    "id": "petwear-rain-boots",
    "name": "Rain Boots",
    "category": "petwear",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rain%20Boots.webp"
  },
  {
    "id": "toys-solar-burst-paint",
    "name": "Solar Burst Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Solar%20Burst%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-chilling-spider",
    "name": "Chilling Spider",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chilling%20Spider.webp"
  },
  {
    "id": "petwear-dragonfly-fairy-wings",
    "name": "Dragonfly Fairy Wings",
    "category": "petwear",
    "value": 7.8313,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dragonfly%20Fairy%20Wings.webp"
  },
  {
    "id": "vehicles-giant-cheetah-mount",
    "name": "Giant Cheetah Mount",
    "category": "vehicles",
    "value": 8.3906,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Giant%20Cheetah%20Mount.webp"
  },
  {
    "id": "pets-grinmoire",
    "name": "Grinmoire",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Grinmoire.webp"
  },
  {
    "id": "pets-oryx",
    "name": "Oryx",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Oryx.webp"
  },
  {
    "id": "pets-angus-cow",
    "name": "Angus Cow",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Angus%20Cow.webp"
  },
  {
    "id": "toys-compass",
    "name": "Compass",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Compass.webp"
  },
  {
    "id": "pets-sushi-penguin",
    "name": "Sushi Penguin",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sushi%20Penguin.webp"
  },
  {
    "id": "petwear-back-taco",
    "name": "Back Taco",
    "category": "petwear",
    "value": 0.3916,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Back%20Taco.webp"
  },
  {
    "id": "pets-evil-chickatrice",
    "name": "Evil Chickatrice",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Evil%20Chickatrice.webp"
  },
  {
    "id": "pets-albatross",
    "name": "Albatross",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Albatross.webp"
  },
  {
    "id": "pets-flower-power-duckling",
    "name": "Flower Power Duckling",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Flower%20Power%20Duckling.webp"
  },
  {
    "id": "pets-gingerbread-reindeer",
    "name": "Gingerbread Reindeer",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gingerbread%20Reindeer.webp"
  },
  {
    "id": "strollers-swan-stroller",
    "name": "Swan Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Swan%20Stroller.webp"
  },
  {
    "id": "pets-alpaca",
    "name": "Alpaca",
    "category": "pets",
    "value": 35.2406,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Alpaca.webp"
  },
  {
    "id": "toys-paint-sealer",
    "name": "Paint Sealer",
    "category": "toys",
    "value": 0.0615,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Paint%20Sealer.webp"
  },
  {
    "id": "petwear-eco-orange-pumpkin-pie-wings",
    "name": "Eco Orange Pumpkin Pie Wings",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Eco%20Orange%20Pumpkin%20Pie%20Wings.webp"
  },
  {
    "id": "pets-2d-doggy",
    "name": "2D Doggy",
    "category": "pets",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/2D%20Doggy.webp"
  },
  {
    "id": "food-candy-cane",
    "name": "Candy Cane",
    "category": "food",
    "value": 13.425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Candy%20Cane.webp"
  },
  {
    "id": "toys-premium-camping-tent",
    "name": "Premium Camping Tent",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Premium%20Camping%20Tent.webp"
  },
  {
    "id": "pets-leopard-cat",
    "name": "Leopard Cat",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Leopard%20Cat.webp"
  },
  {
    "id": "petwear-respectful-mustache",
    "name": "Respectful Mustache",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Respectful%20Mustache.webp"
  },
  {
    "id": "toys-rainbow-wand",
    "name": "Rainbow Wand",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rainbow%20Wand.webp"
  },
  {
    "id": "vehicles-white-skateboard",
    "name": "White Skateboard",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/White%20Skateboard.webp"
  },
  {
    "id": "vehicles-ice-scooter",
    "name": "Ice Scooter",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Scooter.webp"
  },
  {
    "id": "pets-ranger-beaver",
    "name": "Ranger Beaver",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ranger%20Beaver.webp"
  },
  {
    "id": "pets-vampire-dragon",
    "name": "Vampire Dragon",
    "category": "pets",
    "value": 5.5938,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Vampire%20Dragon.webp"
  },
  {
    "id": "vehicles-gummy-biplane",
    "name": "Gummy Biplane",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gummy%20Biplane.webp"
  },
  {
    "id": "eggs-river",
    "name": "River",
    "category": "eggs",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/River.webp"
  },
  {
    "id": "pets-vulture",
    "name": "Vulture",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Vulture.webp"
  },
  {
    "id": "petwear-mandarins-hat",
    "name": "Mandarin's Hat",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mandarins%20Hat.webp"
  },
  {
    "id": "pets-flying-fish",
    "name": "Flying Fish",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flying%20Fish.webp"
  },
  {
    "id": "pets-bobageist",
    "name": "Bobageist",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bobageist.webp"
  },
  {
    "id": "pets-firefighter-gibbon",
    "name": "Firefighter Gibbon",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Firefighter%20Gibbon.webp"
  },
  {
    "id": "vehicles-frost-phoenix-flyer",
    "name": "Frost Phoenix Flyer",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Frost%20Phoenix%20Flyer.webp"
  },
  {
    "id": "vehicles-festive-deliveries-present-truck",
    "name": "Festive Deliveries Present Truck",
    "category": "vehicles",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Deliveries%20Present%20Truck.webp"
  },
  {
    "id": "pets-storm-condor",
    "name": "Storm Condor",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Storm%20Condor.webp"
  },
  {
    "id": "vehicles-melon-skateboard",
    "name": "Melon Skateboard",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Melon%20Skateboard.webp"
  },
  {
    "id": "pets-frostbite-bear",
    "name": "Frostbite Bear",
    "category": "pets",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frostbite%20Bear.webp"
  },
  {
    "id": "pets-blossom-snake",
    "name": "Blossom Snake",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blossom%20Snake.webp"
  },
  {
    "id": "pets-2022-uplift-butterfly",
    "name": "2022 Uplift Butterfly",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/2022%20Uplift%20Butterfly.webp"
  },
  {
    "id": "pets-banded-palm-civet",
    "name": "Banded Palm Civet",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Banded%20Palm%20Civet.webp"
  },
  {
    "id": "vehicles-ghoul-mobile",
    "name": "Ghoul Mobile",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ghoul%20Mobile.webp"
  },
  {
    "id": "pets-choco-penguin",
    "name": "Choco Penguin",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Choco%20Penguin.webp"
  },
  {
    "id": "pets-peppermint-penguin",
    "name": "Peppermint Penguin",
    "category": "pets",
    "value": 27.6891,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Peppermint%20Penguin.webp"
  },
  {
    "id": "pets-dimension-drifter",
    "name": "Dimension Drifter",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dimension%20Drifter.webp"
  },
  {
    "id": "pets-shih-tzu",
    "name": "Shih Tzu",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shih%20Tzu.webp"
  },
  {
    "id": "toys-festive-bells-balloon",
    "name": "Festive Bells Balloon",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Bells%20Balloon.webp"
  },
  {
    "id": "vehicles-daisymobile",
    "name": "Daisymobile",
    "category": "vehicles",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Daisymobile.webp"
  },
  {
    "id": "pets-little-lamb",
    "name": "Little Lamb",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Little%20Lamb.webp"
  },
  {
    "id": "vehicles-unicorn-zombie-ponycycle",
    "name": "Unicorn Zombie Ponycycle",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Unicorn%20Zombie%20Ponycycle.webp"
  },
  {
    "id": "petwear-pirate-hat",
    "name": "Pirate Hat",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pirate%20Hat.webp"
  },
  {
    "id": "petwear-aztec-crown",
    "name": "Aztec Crown",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Aztec%20Crown.webp"
  },
  {
    "id": "vehicles-bee-shuttle",
    "name": "Bee Shuttle",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bee%20Shuttle.webp"
  },
  {
    "id": "vehicles-snowmobile",
    "name": "Snowmobile",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowmobile.webp"
  },
  {
    "id": "toys-marsh-plush",
    "name": "Marsh Plush",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Marsh%20Plush.webp"
  },
  {
    "id": "stickers-fairy-bat-dragon-sticker",
    "name": "Fairy Bat Dragon Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fairy%20Bat%20Dragon%20Sticker.webp"
  },
  {
    "id": "pets-phantom-dragon",
    "name": "Phantom Dragon",
    "category": "pets",
    "value": 3.9156,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Phantom%20Dragon.webp"
  },
  {
    "id": "vehicles-orange-snowboard",
    "name": "Orange Neon Snowboard",
    "category": "vehicles",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Orange%20Neon%20Snowboard.webp"
  },
  {
    "id": "pets-lunar-white-tiger",
    "name": "Lunar White Tiger",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20White%20Tiger.webp"
  },
  {
    "id": "pets-indian-leopard",
    "name": "Indian Leopard",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Indian%20Leopard.webp"
  },
  {
    "id": "vehicles-green-scooter",
    "name": "Neon Green Scooter",
    "category": "vehicles",
    "value": 1.3425,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Neon%20Green%20Scooter.webp"
  },
  {
    "id": "pets-armadillo",
    "name": "Armadillo",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Armadillo.webp"
  },
  {
    "id": "pets-polar-bear",
    "name": "Polar Bear",
    "category": "pets",
    "value": 3.1325,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Polar%20Bear.webp"
  },
  {
    "id": "pets-glacier-moth",
    "name": "Glacier Moth",
    "category": "pets",
    "value": 3.7478,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Glacier%20Moth.webp"
  },
  {
    "id": "pets-mochi-meow",
    "name": "Mochi Meow",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mochi%20Meow.webp"
  },
  {
    "id": "gifts-admin-abuse-box",
    "name": "Admin Abuse Box",
    "category": "gifts",
    "value": 0.0336,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Admin%20Abuse%20Box.webp"
  },
  {
    "id": "pets-parrot",
    "name": "Parrot",
    "category": "pets",
    "value": 140.9625,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Parrot.webp"
  },
  {
    "id": "toys-stormy-sunset-paint",
    "name": "Stormy Sunset Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Stormy%20Sunset%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "pets-yeti",
    "name": "Yeti",
    "category": "pets",
    "value": 0.9509,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Yeti.webp"
  },
  {
    "id": "pets-cuddly-candle",
    "name": "Cuddly Candle",
    "category": "pets",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cuddly%20Candle.webp"
  },
  {
    "id": "strollers-pelican-stroller",
    "name": "Pelican Stroller",
    "category": "strollers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pelican%20Stroller.webp"
  },
  {
    "id": "toys-heart-balloon",
    "name": "Heart Balloon",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Heart%20Balloon.webp"
  },
  {
    "id": "pets-diamond-hamster",
    "name": "Diamond Hamster",
    "category": "pets",
    "value": 2.1256,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20Hamster.webp"
  },
  {
    "id": "food-subzero-popsicle-bait",
    "name": "Subzero Popsicle Bait",
    "category": "food",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Subzero%20Popsicle%20Bait.webp"
  },
  {
    "id": "pets-basilisk",
    "name": "Basilisk",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Basilisk.webp"
  },
  {
    "id": "pets-clumpty",
    "name": "Clumpty",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clumpty.webp"
  },
  {
    "id": "petwear-spring-bunny-nose",
    "name": "Spring Bunny Nose",
    "category": "petwear",
    "value": 1.9578,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Spring%20Bunny%20Nose.webp"
  },
  {
    "id": "toys-teddy-bear",
    "name": "Teddy Bear",
    "category": "toys",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Teddy%20Bear.webp"
  },
  {
    "id": "toys-fancy-balloon",
    "name": "Fancy Balloon",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fancy%20Balloon.webp"
  },
  {
    "id": "toys-skeleton-pogo-stick",
    "name": "Skeleton Pogo Stick",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Skeleton%20Pogo%20Stick.webp"
  },
  {
    "id": "eggs-royal-desert-egg",
    "name": "Royal Desert Egg",
    "category": "eggs",
    "value": 0.8191,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Royal%20Desert%20Egg.webp"
  },
  {
    "id": "pets-goldfish",
    "name": "Goldfish",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Goldfish.webp"
  },
  {
    "id": "petwear-santa-hat",
    "name": "Santa Hat",
    "category": "petwear",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Santa%20Hat.webp"
  },
  {
    "id": "vehicles-soccer-car",
    "name": "Soccer Car",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Soccer%20Car.webp"
  },
  {
    "id": "vehicles-blue-skateboard",
    "name": "Blue Skateboard",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Skateboard.webp"
  },
  {
    "id": "stickers-turtle-sticker",
    "name": "Turtle Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Turtle%20Sticker.webp"
  },
  {
    "id": "pets-partridge",
    "name": "Partridge",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Partridge.webp"
  },
  {
    "id": "stickers-wet-owl-sticker",
    "name": "Wet Owl Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Wet%20Owl%20Sticker.webp"
  },
  {
    "id": "pets-black-springer-spaniel",
    "name": "Black Springer Spaniel",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Black%20Springer%20Spaniel.webp"
  },
  {
    "id": "pets-budgie-witch",
    "name": "Budgie Witch",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Budgie%20Witch.webp"
  },
  {
    "id": "pets-stingray",
    "name": "Stingray",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stingray.webp"
  },
  {
    "id": "pets-silverback-gorilla",
    "name": "Silverback Gorilla",
    "category": "pets",
    "value": 2.685,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Silverback%20Gorilla.webp"
  },
  {
    "id": "vehicles-bathtub",
    "name": "Bathtub",
    "category": "vehicles",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bathtub.webp"
  },
  {
    "id": "food-kitty-biscuit",
    "name": "Kitty Biscuit",
    "category": "food",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Kitty%20Biscuit.webp"
  },
  {
    "id": "strollers-double-stroller",
    "name": "Double Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Double%20Stroller.webp"
  },
  {
    "id": "vehicles-choo-choo-train",
    "name": "Choo Choo Train",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Choo%20Choo%20Train.webp"
  },
  {
    "id": "pets-momma-moose",
    "name": "Momma Moose",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Momma%20Moose.webp"
  },
  {
    "id": "pets-chocolate-labrador",
    "name": "Chocolate Labrador",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chocolate%20Labrador.webp"
  },
  {
    "id": "pets-great-pyrenees",
    "name": "Great Pyrenees",
    "category": "pets",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Great%20Pyrenees.webp"
  },
  {
    "id": "pets-tasmanian-devil",
    "name": "Tasmanian Devil",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tasmanian%20Devil.webp"
  },
  {
    "id": "toys-halloween-slime-paint",
    "name": "Halloween Slime Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Halloween%20Slime%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "vehicles-glass-snowboard",
    "name": "Glass Snowboard",
    "category": "vehicles",
    "value": 2.7969,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glass%20Snowboard.webp"
  },
  {
    "id": "toys-horse-plush",
    "name": "Horse Plush",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Horse%20Plush.webp"
  },
  {
    "id": "stickers-dalmatian-sticker",
    "name": "Dalmatian Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dalmatian%20Sticker.webp"
  },
  {
    "id": "pets-robin",
    "name": "Robin",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Robin.webp"
  },
  {
    "id": "pets-rainbow-dragon",
    "name": "Rainbow Dragon",
    "category": "pets",
    "value": 2.3494,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rainbow%20Dragon.webp"
  },
  {
    "id": "pets-kelp-hunter",
    "name": "Kelp Hunter",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kelp%20Hunter.webp"
  },
  {
    "id": "pets-elephant",
    "name": "Elephant",
    "category": "pets",
    "value": 15.1031,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Elephant.webp"
  },
  {
    "id": "stickers-trex-sticker",
    "name": "T-Rex Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/T-Rex%20Sticker.webp"
  },
  {
    "id": "pets-moon-rabbit",
    "name": "Moon Rabbit",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Moon%20Rabbit.webp"
  },
  {
    "id": "vehicles-hovercar",
    "name": "Hovercar",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hovercar.webp"
  },
  {
    "id": "petwear-bear-hood",
    "name": "Bear Hood",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bear%20Hood.webp"
  },
  {
    "id": "gifts-regal-wing-chest",
    "name": "Regal Wing Chest",
    "category": "gifts",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Regal%20Wing%20Chest.webp"
  },
  {
    "id": "pets-irish-elk",
    "name": "Irish Elk",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Irish%20Elk.webp"
  },
  {
    "id": "toys-hooray-pink-paint",
    "name": "Hooray Pink Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Hooray%20Pink%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "petwear-macaw-wings",
    "name": "Macaw Wings",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Macaw%20Wings.webp"
  },
  {
    "id": "petwear-leprechaun-hat",
    "name": "Leprechaun Hat",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Leprechaun%20Hat.webp"
  },
  {
    "id": "pets-snowman",
    "name": "Snowman",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowman.webp"
  },
  {
    "id": "pets-halloween-evil-dachshund",
    "name": "Halloween Evil Dachshund",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Evil%20Dachshund.webp"
  },
  {
    "id": "petwear-lunar-new-year-collar",
    "name": "Lunar New Year Collar",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20New%20Year%20Collar.webp"
  },
  {
    "id": "petwear-copter-hat",
    "name": "Copter Hat",
    "category": "petwear",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Copter%20Hat.webp"
  },
  {
    "id": "toys-throwing-pumpkin",
    "name": "Throwing Pumpkin",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Throwing%20Pumpkin.webp"
  },
  {
    "id": "pets-sneak-weasel",
    "name": "Sneak Weasel",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sneak%20Weasel.webp"
  },
  {
    "id": "toys-heart-plushie",
    "name": "Heart Plushie",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Heart%20Plushie.webp"
  },
  {
    "id": "toys-llama-plush",
    "name": "Llama Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Llama%20Plush.webp"
  },
  {
    "id": "vehicles-roblox-snowboard",
    "name": "Roblox Snowboard",
    "category": "vehicles",
    "value": 5.5938,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Roblox%20Snowboard.webp"
  },
  {
    "id": "pets-musk-ox",
    "name": "Musk Ox",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Musk%20Ox.webp"
  },
  {
    "id": "pets-cheetah",
    "name": "Cheetah",
    "category": "pets",
    "value": 2.9647,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Cheetah.webp"
  },
  {
    "id": "strollers-pea-pod-stroller",
    "name": "Pea Pod Stroller",
    "category": "strollers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pea%20Pod%20Stroller.webp"
  },
  {
    "id": "vehicles-tiffany",
    "name": "Tiffany",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tiffany.webp"
  },
  {
    "id": "strollers-donut-stroller",
    "name": "Donut Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Donut%20Stroller.webp"
  },
  {
    "id": "pets-rodeo-bull",
    "name": "Rodeo Bull",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rodeo%20Bull.webp"
  },
  {
    "id": "stickers-candyfloss-chick-sticker",
    "name": "Candyfloss Chick Sticker",
    "category": "stickers",
    "value": 0.0783,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candyfloss%20Chick%20Sticker.webp"
  },
  {
    "id": "pets-snow-leopard",
    "name": "Snow Leopard",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Leopard.webp"
  },
  {
    "id": "pets-hamster",
    "name": "Hamster",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hamster.webp"
  },
  {
    "id": "pets-gingerbread-mouse",
    "name": "Gingerbread Mouse",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gingerbread%20Mouse.webp"
  },
  {
    "id": "petwear-puddleducks-hood",
    "name": "Puddleducks Hood",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Puddleducks%20Hood.webp"
  },
  {
    "id": "pets-ant",
    "name": "Ant",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ant.webp"
  },
  {
    "id": "strollers-heart-stroller",
    "name": "Heart Stroller",
    "category": "strollers",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Heart%20Stroller.webp"
  },
  {
    "id": "food-stars-egg",
    "name": "Stars Egg",
    "category": "food",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stars%20Egg.webp"
  },
  {
    "id": "pets-nautilus",
    "name": "Nautilus",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Nautilus.webp"
  },
  {
    "id": "petwear-sandwich-hat",
    "name": "Sandwich Hat",
    "category": "petwear",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sandwich%20Hat.webp"
  },
  {
    "id": "pets-roadrunner",
    "name": "Roadrunner",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Roadrunner.webp"
  },
  {
    "id": "pets-bakeneko",
    "name": "Bakeneko",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bakeneko.webp"
  },
  {
    "id": "gifts-1000-bucks-silk-bag",
    "name": "1000 Bucks Silk Bag",
    "category": "gifts",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/1000%20Bucks%20Silk%20Bag.webp"
  },
  {
    "id": "petwear-nest-of-eggs",
    "name": "Nest of Eggs",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Nest%20of%20Eggs.webp"
  },
  {
    "id": "strollers-wheelbarrow-stroller",
    "name": "Wheelbarrow Stroller",
    "category": "strollers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wheelbarrow%20Stroller.webp"
  },
  {
    "id": "pets-dark-choccybunny",
    "name": "Dark Choccybunny",
    "category": "pets",
    "value": 0.4811,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dark%20Choccybunny.webp"
  },
  {
    "id": "petwear-dog-backpack",
    "name": "Dog Backpack",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dog%20Backpack.webp"
  },
  {
    "id": "pets-maine-coon",
    "name": "Maine Coon",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Maine%20Coon.webp"
  },
  {
    "id": "petwear-flower-monocle",
    "name": "Flower Monocle",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flower%20Monocle.webp"
  },
  {
    "id": "pets-ash-zebra",
    "name": "Ash Zebra",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ash%20Zebra.webp"
  },
  {
    "id": "pets-birthday-butterfly-2024",
    "name": "Birthday Butterfly 2024",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Birthday%20Butterfly%202024.webp"
  },
  {
    "id": "pets-shadow-dragon",
    "name": "Shadow Dragon",
    "category": "pets",
    "value": 460.925,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Shadow%20Dragon.webp"
  },
  {
    "id": "petwear-festive-scarf",
    "name": "Festive Scarf",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Scarf.webp"
  },
  {
    "id": "food-chocolate-twist",
    "name": "Chocolate Twist",
    "category": "food",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chocolate%20Twist.webp"
  },
  {
    "id": "strollers-rocket-ship-stroller",
    "name": "Rocket Ship Stroller",
    "category": "strollers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rocket%20Ship%20Stroller.webp"
  },
  {
    "id": "pets-glacier-kitsune",
    "name": "Glacier Kitsune",
    "category": "pets",
    "value": 3.1884,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Glacier%20Kitsune.webp"
  },
  {
    "id": "pets-warthog",
    "name": "Warthog",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Warthog.webp"
  },
  {
    "id": "vehicles-rabbit-helicopter",
    "name": "Rabbit Helicopter",
    "category": "vehicles",
    "value": 1.3425,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rabbit%20Helicopter.webp"
  },
  {
    "id": "petwear-frost-dragon-backpack",
    "name": "Frost Dragon Backpack",
    "category": "petwear",
    "value": 41.3938,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frost%20Dragon%20Backpack.webp"
  },
  {
    "id": "stickers-african-painted-dog-sticker",
    "name": "African Painted Dog Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/African%20Painted%20Dog%20Sticker.webp"
  },
  {
    "id": "pets-moonbeam-butterfly",
    "name": "Moonbeam Butterfly",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Moonbeam%20Butterfly.webp"
  },
  {
    "id": "pets-cold-cube",
    "name": "Cold Cube",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cold%20Cube.webp"
  },
  {
    "id": "petwear-goth-shoes",
    "name": "Goth Shoes",
    "category": "petwear",
    "value": 2.5172,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Goth%20Shoes.webp"
  },
  {
    "id": "pets-lobster",
    "name": "Lobster",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lobster.webp"
  },
  {
    "id": "petwear-chicken-hat",
    "name": "Chicken Hat",
    "category": "petwear",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chicken%20Hat.webp"
  },
  {
    "id": "stickers-fox-sticker",
    "name": "Fox Sticker",
    "category": "stickers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fox%20Sticker.webp"
  },
  {
    "id": "gifts-choccybunny-box",
    "name": "Choccybunny Box",
    "category": "gifts",
    "value": 0.028,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Choccybunny%20Box.webp"
  },
  {
    "id": "pets-happy-duckling",
    "name": "Happy Duckling",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Happy%20Duckling.webp"
  },
  {
    "id": "pets-magma-moose",
    "name": "Magma Moose",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Magma%20Moose.webp"
  },
  {
    "id": "pets-wild-boar",
    "name": "Wild Boar",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Wild%20Boar.webp"
  },
  {
    "id": "stickers-mini-pig-sticker",
    "name": "Mini Pig Sticker",
    "category": "stickers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mini%20Pig%20Sticker.webp"
  },
  {
    "id": "vehicles-toy-rescue-helicopter",
    "name": "Toy Rescue Helicopter",
    "category": "vehicles",
    "value": 1.3425,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Toy%20Rescue%20Helicopter.webp"
  },
  {
    "id": "vehicles-black-cab",
    "name": "Black Cab",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Cab.webp"
  },
  {
    "id": "toys-sock-chew-toy",
    "name": "Sock Chew Toy",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sock%20Chew%20Toy.webp"
  },
  {
    "id": "vehicles-snow-snowboard",
    "name": "Snow Snowboard",
    "category": "vehicles",
    "value": 6.1531,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Snowboard.webp"
  },
  {
    "id": "pets-salamander",
    "name": "Salamander",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Salamander.webp"
  },
  {
    "id": "eggs-dylan",
    "name": "Dylan",
    "category": "eggs",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dylan.webp"
  },
  {
    "id": "petwear-easter-egg-friends",
    "name": "Easter Egg Friends",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Easter%20Egg%20Friends.webp"
  },
  {
    "id": "pets-winged-horse",
    "name": "Winged Horse",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Winged%20Horse.webp"
  },
  {
    "id": "petwear-rainbow-maker",
    "name": "Rainbow Maker",
    "category": "petwear",
    "value": 66.0063,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Rainbow%20Maker.webp"
  },
  {
    "id": "petwear-toaster-hat",
    "name": "Toaster Hat",
    "category": "petwear",
    "value": 8.3906,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Toaster%20Hat.webp"
  },
  {
    "id": "strollers-flower-stroller",
    "name": "Flower Stroller",
    "category": "strollers",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flower%20Stroller.webp"
  },
  {
    "id": "pets-golden-walrus",
    "name": "Golden Walrus",
    "category": "pets",
    "value": 1.0348,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Walrus.webp"
  },
  {
    "id": "pets-general-sheepdog",
    "name": "General Sheepdog",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/General%20Sheepdog.webp"
  },
  {
    "id": "petwear-fairy-wings",
    "name": "Fairy Wings",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fairy%20Wings.webp"
  },
  {
    "id": "petwear-propeller-hat",
    "name": "Propeller Hat",
    "category": "petwear",
    "value": 1.9578,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Propeller%20Hat.webp"
  },
  {
    "id": "strollers-airplane-stroller",
    "name": "Airplane Stroller",
    "category": "strollers",
    "value": 1.6781,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Airplane%20Stroller.webp"
  },
  {
    "id": "stickers-fossil-sticker-pack",
    "name": "Fossil Sticker Pack",
    "category": "stickers",
    "value": 0.0336,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fossil%20Sticker%20Pack.webp"
  },
  {
    "id": "pets-ice-golem",
    "name": "Ice Golem",
    "category": "pets",
    "value": 1.5103,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ice%20Golem.webp"
  },
  {
    "id": "pets-kage-crow",
    "name": "Kage Crow",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kage%20Crow.webp"
  },
  {
    "id": "toys-snow-cone-stand",
    "name": "Snow Cone Stand",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Cone%20Stand.webp"
  },
  {
    "id": "pets-black-dog",
    "name": "Black Dog",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Dog.webp"
  },
  {
    "id": "eggs-jungle-egg",
    "name": "Jungle Egg",
    "category": "eggs",
    "value": 44.1714,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Jungle%20Egg.webp"
  },
  {
    "id": "toys-unicorn-plush",
    "name": "Unicorn Plush",
    "category": "toys",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Unicorn%20Plush.webp"
  },
  {
    "id": "pets-waffle-wyrm",
    "name": "Waffle Wyrm",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Waffle%20Wyrm.webp"
  },
  {
    "id": "petwear-energy-aura-feet",
    "name": "Energy Aura Feet",
    "category": "petwear",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Energy%20Aura%20Feet.webp"
  },
  {
    "id": "petwear-ruff",
    "name": "Ruff",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ruff.webp"
  },
  {
    "id": "pets-dancing-dragon",
    "name": "Dancing Dragon",
    "category": "pets",
    "value": 2.6291,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dancing%20Dragon.webp"
  },
  {
    "id": "pets-raccoon",
    "name": "Raccoon",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Raccoon.webp"
  },
  {
    "id": "pets-grave-owl",
    "name": "Grave Owl",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Grave%20Owl.webp"
  },
  {
    "id": "vehicles-blue-scooter",
    "name": "Blue Scooter",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Scooter.webp"
  },
  {
    "id": "food-golden-goldfish",
    "name": "Golden Goldfish",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Goldfish.webp"
  },
  {
    "id": "pets-ghost-bunny",
    "name": "Ghost Bunny",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ghost%20Bunny.webp"
  },
  {
    "id": "pets-rock",
    "name": "Rock",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rock.webp"
  },
  {
    "id": "pets-dilophosaurus",
    "name": "Dilophosaurus",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dilophosaurus.webp"
  },
  {
    "id": "toys-rib-guitar",
    "name": "Rib Guitar",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rib%20Guitar.webp"
  },
  {
    "id": "pets-blue-betta-fish",
    "name": "Blue Betta Fish",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Betta%20Fish.webp"
  },
  {
    "id": "pets-copycat",
    "name": "Copycat",
    "category": "pets",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Copycat.webp"
  },
  {
    "id": "pets-mr-whiskerpips",
    "name": "Mr. Whiskerpips",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mr.%20Whiskerpips.webp"
  },
  {
    "id": "petwear-money-hat",
    "name": "Money Hat",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Money%20Hat.webp"
  },
  {
    "id": "petwear-marshmallow-friend",
    "name": "Marshmallow Friend",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Marshmallow%20Friend.webp"
  },
  {
    "id": "pets-space-whale",
    "name": "Space Whale",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Space%20Whale.webp"
  },
  {
    "id": "petwear-festive-light-crown",
    "name": "Festive Light Crown",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Light%20Crown.webp"
  },
  {
    "id": "pets-ermine",
    "name": "Ermine",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ermine.webp"
  },
  {
    "id": "pets-peregrine-falcon",
    "name": "Peregrine Falcon",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Peregrine%20Falcon.webp"
  },
  {
    "id": "petwear-gold-crown",
    "name": "Gold Crown",
    "category": "petwear",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Gold%20Crown.webp"
  },
  {
    "id": "petwear-ferris-wheel-hat",
    "name": "Ferris Wheel Hat",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ferris%20Wheel%20Hat.webp"
  },
  {
    "id": "pets-giant-panda",
    "name": "Giant Panda",
    "category": "pets",
    "value": 125.3,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Giant%20Panda.webp"
  },
  {
    "id": "gifts-scarecrow-box",
    "name": "Scarecrow Box",
    "category": "gifts",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Scarecrow%20Box.webp"
  },
  {
    "id": "pets-horse",
    "name": "Horse",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Horse.webp"
  },
  {
    "id": "pets-thunderfisher",
    "name": "Thunderfisher",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Thunderfisher.webp"
  },
  {
    "id": "toys-dragon-balloon",
    "name": "Dragon Balloon",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dragon%20Balloon.webp"
  },
  {
    "id": "stickers-space-whale-sticker",
    "name": "Space Whale Sticker",
    "category": "stickers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Space%20Whale%20Sticker.webp"
  },
  {
    "id": "petwear-chick-backpack",
    "name": "Chick Backpack",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chick%20Backpack.webp"
  },
  {
    "id": "pets-violet-butterfly",
    "name": "Violet Butterfly",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Violet%20Butterfly.webp"
  },
  {
    "id": "toys-pumpkin",
    "name": "Pumpkin",
    "category": "toys",
    "value": 8.3906,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pumpkin.webp"
  },
  {
    "id": "petwear-eco-brown-branch-headphones",
    "name": "Eco Brown Branch Headphones",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Eco%20Brown%20Branch%20Headphones.webp"
  },
  {
    "id": "pets-sasquatch",
    "name": "Sasquatch",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sasquatch.webp"
  },
  {
    "id": "pets-chihuahua",
    "name": "Chihuahua",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chihuahua.webp"
  },
  {
    "id": "pets-prism-snake",
    "name": "Prism Snake",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Prism%20Snake.webp"
  },
  {
    "id": "pets-borhyaena-gigantica",
    "name": "Borhyaena Gigantica",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Borhyaena%20Gigantica.webp"
  },
  {
    "id": "vehicles-dragonster",
    "name": "Dragonster",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dragonster.webp"
  },
  {
    "id": "pets-otter",
    "name": "Otter",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Otter.webp"
  },
  {
    "id": "pets-castle-hermit-crab",
    "name": "Castle Hermit Crab",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Castle%20Hermit%20Crab.webp"
  },
  {
    "id": "pets-dracula-parrot",
    "name": "Dracula Parrot",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dracula%20Parrot.webp"
  },
  {
    "id": "strollers-popsicle-stroller",
    "name": "Popsicle Stroller",
    "category": "strollers",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Popsicle%20Stroller.webp"
  },
  {
    "id": "pets-pelican",
    "name": "Pelican",
    "category": "pets",
    "value": 21.2563,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pelican.webp"
  },
  {
    "id": "stickers-jimothy",
    "name": "Jimothy",
    "category": "stickers",
    "value": 0.0783,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jimothy.webp"
  },
  {
    "id": "pets-winged-tiger",
    "name": "Winged Tiger",
    "category": "pets",
    "value": 8.95,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Winged%20Tiger.webp"
  },
  {
    "id": "pets-love-bird",
    "name": "Love Bird",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Love%20Bird.webp"
  },
  {
    "id": "pets-ostrich",
    "name": "Ostrich",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ostrich.webp"
  },
  {
    "id": "pets-vermilion-butterfly",
    "name": "Vermilion Butterfly",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Vermilion%20Butterfly.webp"
  },
  {
    "id": "pets-lammergeier",
    "name": "Lammergeier",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lammergeier.webp"
  },
  {
    "id": "pets-brown-springer-spaniel",
    "name": "Brown Springer Spaniel",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Brown%20Springer%20Spaniel.webp"
  },
  {
    "id": "pets-pupcicle",
    "name": "Pupcicle",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pupcicle.webp"
  },
  {
    "id": "pets-halloween-white-skeleton-dog",
    "name": "Halloween White Skeleton Dog",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20White%20Skeleton%20Dog.webp"
  },
  {
    "id": "pets-vanilla-penguin",
    "name": "Vanilla Penguin",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Vanilla%20Penguin.webp"
  },
  {
    "id": "toys-jackhammer",
    "name": "Jackhammer",
    "category": "toys",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jackhammer.webp"
  },
  {
    "id": "toys-starpower-wand",
    "name": "Starpower Wand",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Starpower%20Wand.webp"
  },
  {
    "id": "eggs-royal-aztec-egg",
    "name": "Royal Aztec Egg",
    "category": "eggs",
    "value": 0.5994,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Royal%20Aztec%20Egg.webp"
  },
  {
    "id": "pets-siamese-cat",
    "name": "Siamese Cat",
    "category": "pets",
    "value": 25.1719,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Siamese%20Cat.webp"
  },
  {
    "id": "pets-frost-phoenix",
    "name": "Frost Phoenix",
    "category": "pets",
    "value": 1.5103,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frost%20Phoenix.webp"
  },
  {
    "id": "pets-seafoam-butterfly",
    "name": "Seafoam Butterfly",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Seafoam%20Butterfly.webp"
  },
  {
    "id": "pets-hare",
    "name": "Hare",
    "category": "pets",
    "value": 2.6291,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hare.webp"
  },
  {
    "id": "toys-sour-glider",
    "name": "Sour Glider",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sour%20Glider.webp"
  },
  {
    "id": "pets-flash-weasel",
    "name": "Flash Weasel",
    "category": "pets",
    "value": 2.3494,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Flash%20Weasel.webp"
  },
  {
    "id": "gifts-box-of-jokes",
    "name": "Box of Jokes",
    "category": "gifts",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Box%20of%20Jokes.webp"
  },
  {
    "id": "strollers-cradle-stroller",
    "name": "Cradle Stroller",
    "category": "strollers",
    "value": 1.6781,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cradle%20Stroller.webp"
  },
  {
    "id": "toys-scarab-crossbow-grappling-hook",
    "name": "Scarab Crossbow Grappling Hook",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarab%20Crossbow%20Grappling%20Hook.webp"
  },
  {
    "id": "strollers-baby-basket-stroller",
    "name": "Baby Basket Stroller",
    "category": "strollers",
    "value": 1.5663,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Baby%20Basket%20Stroller.webp"
  },
  {
    "id": "pets-puptune",
    "name": "Puptune",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Puptune.webp"
  },
  {
    "id": "pets-eggnog-hare",
    "name": "Eggnog Hare",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Eggnog%20Hare.webp"
  },
  {
    "id": "petwear-balloon-dog",
    "name": "Balloon Dog",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Balloon%20Dog.webp"
  },
  {
    "id": "pets-inmate-capuchin-monkey",
    "name": "Inmate Capuchin Monkey",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Inmate%20Capuchin%20Monkey.webp"
  },
  {
    "id": "pets-squid",
    "name": "Squid",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Squid.webp"
  },
  {
    "id": "petwear-black-designer-backpack",
    "name": "Black Designer Backpack",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Designer%20Backpack.webp"
  },
  {
    "id": "potions-busy-body-potion",
    "name": "Busy Body Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "vehicles-adopt-me-snowboard-1",
    "name": "Adopt Me Snowboard 1",
    "category": "vehicles",
    "value": 2.1256,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Adopt%20Me%20Snowboard%201.webp"
  },
  {
    "id": "pets-clover-cow",
    "name": "Clover Cow",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clover%20Cow.webp"
  },
  {
    "id": "pets-lunar-moon-bear",
    "name": "Lunar Moon Bear",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20Moon%20Bear.webp"
  },
  {
    "id": "toys-donut-rattle",
    "name": "Donut Rattle",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Donut%20Rattle.webp"
  },
  {
    "id": "pets-kirin",
    "name": "Kirin",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kirin.webp"
  },
  {
    "id": "petwear-viking-helmet",
    "name": "Viking Helmet",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Viking%20Helmet.webp"
  },
  {
    "id": "stickers-orange-butterfly-sticker",
    "name": "Orange Butterfly Sticker",
    "category": "stickers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Orange%20Butterfly%20Sticker.webp"
  },
  {
    "id": "pets-kiwi-kiwi",
    "name": "Kiwi Kiwi",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kiwi%20Kiwi.webp"
  },
  {
    "id": "toys-stygian-hang-glider",
    "name": "Stygian Hang Glider",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stygian%20Hang%20Glider.webp"
  },
  {
    "id": "toys-carrot-rattle",
    "name": "Carrot Rattle",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Carrot%20Rattle.webp"
  },
  {
    "id": "pets-glormy-hound",
    "name": "Glormy Hound",
    "category": "pets",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Glormy%20Hound.webp"
  },
  {
    "id": "pets-toy-monkey",
    "name": "Toy Monkey",
    "category": "pets",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Toy%20Monkey.webp"
  },
  {
    "id": "strollers-tractor-stroller",
    "name": "Tractor Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tractor%20Stroller.webp"
  },
  {
    "id": "food-sugar-skull-potion",
    "name": "Sugar Skull Potion",
    "category": "food",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sugar%20Skull%20Potion.webp"
  },
  {
    "id": "petwear-yellow-instant-camera",
    "name": "Yellow Instant Camera",
    "category": "petwear",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Yellow%20Instant%20Camera.webp"
  },
  {
    "id": "strollers-cauldron-stroller",
    "name": "Cauldron Stroller",
    "category": "strollers",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cauldron%20Stroller.webp"
  },
  {
    "id": "petwear-strawberry-cupcake-shoes",
    "name": "Strawberry Cupcake Shoes",
    "category": "petwear",
    "value": 165.575,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Cupcake%20Shoes.webp"
  },
  {
    "id": "pets-scarecrow-crow",
    "name": "Scarecrow Crow",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarecrow%20Crow.webp"
  },
  {
    "id": "stickers-winged-horse-sticker",
    "name": "Winged Horse Sticker",
    "category": "stickers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winged%20Horse%20Sticker.webp"
  },
  {
    "id": "eggs-aussie-egg",
    "name": "Aussie Egg",
    "category": "eggs",
    "value": 3.4714,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Aussie%20Egg.webp"
  },
  {
    "id": "pets-muskrat",
    "name": "Muskrat",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Muskrat.webp"
  },
  {
    "id": "stickers-nautilus-sticker",
    "name": "Nautilus Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Nautilus%20Sticker.webp"
  },
  {
    "id": "vehicles-crabby-cruiser",
    "name": "Crabby Cruiser",
    "category": "vehicles",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Crabby%20Cruiser.webp"
  },
  {
    "id": "vehicles-classic-american-car",
    "name": "Classic American Car",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Classic%20American%20Car.webp"
  },
  {
    "id": "stickers-soulfire-animated-sticker",
    "name": "Soulfire Animated Sticker",
    "category": "stickers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Soulfire%20Animated%20Sticker.webp"
  },
  {
    "id": "toys-strawberry-toast-flying-disc",
    "name": "Strawberry Toast Flying Disc",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Strawberry%20Toast%20Flying%20Disc.webp"
  },
  {
    "id": "petwear-bat-backpack",
    "name": "Bat Backpack",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bat%20Backpack.webp"
  },
  {
    "id": "petwear-bewitched-hat",
    "name": "Bewitched Hat",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bewitched%20Hat.webp"
  },
  {
    "id": "gifts-pony-box",
    "name": "Pony Box",
    "category": "gifts",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pony%20Box.webp"
  },
  {
    "id": "pets-urchin",
    "name": "Urchin",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Urchin.webp"
  },
  {
    "id": "strollers-throne-stroller",
    "name": "Throne Stroller",
    "category": "strollers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Throne%20Stroller.webp"
  },
  {
    "id": "pets-dire-wolf",
    "name": "Dire Wolf",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dire%20Wolf.webp"
  },
  {
    "id": "food-apet-potion",
    "name": "Ride-A-Pet Potion",
    "category": "food",
    "value": 0.7831,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Ride-A-Pet%20Potion.webp"
  },
  {
    "id": "pets-rhino",
    "name": "Rhino",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rhino.webp"
  },
  {
    "id": "pets-chicken",
    "name": "Chicken",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chicken.webp"
  },
  {
    "id": "stickers-otter-sticker",
    "name": "Otter Sticker",
    "category": "stickers",
    "value": 0.0671,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Otter%20Sticker.webp"
  },
  {
    "id": "pets-dugong",
    "name": "Dugong",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dugong.webp"
  },
  {
    "id": "toys-ornament-throw-toy",
    "name": "Ornament Throw Toy",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ornament%20Throw%20Toy.webp"
  },
  {
    "id": "pets-blue-cat",
    "name": "Blue Cat",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Cat.webp"
  },
  {
    "id": "pets-mushroom-friend",
    "name": "Mushroom Friend",
    "category": "pets",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mushroom%20Friend.webp"
  },
  {
    "id": "pets-mrs-whiskerpips",
    "name": "Mrs. Whiskerpips",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mrs.%20Whiskerpips.webp"
  },
  {
    "id": "eggs-royal-egg",
    "name": "Royal Egg",
    "category": "eggs",
    "value": 0.0428,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Royal%20Egg.webp"
  },
  {
    "id": "pets-marabou-stork",
    "name": "Marabou Stork",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Marabou%20Stork.webp"
  },
  {
    "id": "pets-kelp-raider",
    "name": "Kelp Raider",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kelp%20Raider.webp"
  },
  {
    "id": "toys-whoopee-cushion",
    "name": "Whoopee Cushion",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Whoopee%20Cushion.webp"
  },
  {
    "id": "vehicles-beach-buggy",
    "name": "Beach Buggy",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Beach%20Buggy.webp"
  },
  {
    "id": "pets-beaver",
    "name": "Beaver",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Beaver.webp"
  },
  {
    "id": "pets-rainbow-trout",
    "name": "Rainbow Trout",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rainbow%20Trout.webp"
  },
  {
    "id": "toys-reindeer-plush",
    "name": "Reindeer Plush",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Reindeer%20Plush.webp"
  },
  {
    "id": "pets-winter-doe",
    "name": "Winter Doe",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winter%20Doe.webp"
  },
  {
    "id": "pets-scarecrow-horse",
    "name": "Scarecrow Horse",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Scarecrow%20Horse.webp"
  },
  {
    "id": "pets-ladybug",
    "name": "Ladybug",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ladybug.webp"
  },
  {
    "id": "toys-banana-pogo",
    "name": "Banana Pogo",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Banana%20Pogo.webp"
  },
  {
    "id": "vehicles-chairlift",
    "name": "Chairlift",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chairlift.webp"
  },
  {
    "id": "pets-pudding-cat",
    "name": "Pudding Cat",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pudding%20Cat.webp"
  },
  {
    "id": "pets-undead-elk",
    "name": "Undead Elk",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Undead%20Elk.webp"
  },
  {
    "id": "petwear-heart-hat",
    "name": "Heart Hat",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Heart%20Hat.webp"
  },
  {
    "id": "gifts-premium-gorilla-box",
    "name": "Premium Gorilla Box",
    "category": "gifts",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Premium%20Gorilla%20Box.webp"
  },
  {
    "id": "toys-netzooka",
    "name": "Netzooka",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Netzooka.webp"
  },
  {
    "id": "toys-money-rattle",
    "name": "Money Rattle",
    "category": "toys",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Money%20Rattle.webp"
  },
  {
    "id": "pets-black-marlin",
    "name": "Black Marlin",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Marlin.webp"
  },
  {
    "id": "pets-glyptodon",
    "name": "Glyptodon",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glyptodon.webp"
  },
  {
    "id": "vehicles-bumper-car",
    "name": "Bumper Car",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bumper%20Car.webp"
  },
  {
    "id": "pets-queen-bee",
    "name": "Queen Bee",
    "category": "pets",
    "value": 1.5103,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Queen%20Bee.webp"
  },
  {
    "id": "petwear-tutu",
    "name": "Tutu",
    "category": "petwear",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tutu.webp"
  },
  {
    "id": "petwear-flower-wings",
    "name": "Flower Wings",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flower%20Wings.webp"
  },
  {
    "id": "potions-small-sip-potion",
    "name": "Small Sip Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "potions-sugar-skull-xp-potion",
    "name": "Sugar Skull XP Potion",
    "category": "potions",
    "value": 3.14,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-narwhal",
    "name": "Narwhal",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Narwhal.webp"
  },
  {
    "id": "strollers-pumpkin-stroller",
    "name": "Pumpkin Stroller",
    "category": "strollers",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pumpkin%20Stroller.webp"
  },
  {
    "id": "vehicles-micro-car",
    "name": "Micro Car",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Micro%20Car.webp"
  },
  {
    "id": "pets-pain-au-chat",
    "name": "Pain au Chat",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pain%20au%20Chat.webp"
  },
  {
    "id": "petwear-magic-girl-wings",
    "name": "Magic Girl Wings",
    "category": "petwear",
    "value": 14.5438,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Magic%20Girl%20Wings.webp"
  },
  {
    "id": "pets-diamond-king-penguin",
    "name": "Diamond King Penguin",
    "category": "pets",
    "value": 2.9088,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20King%20Penguin.webp"
  },
  {
    "id": "pets-clownfish",
    "name": "Clownfish",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Clownfish.webp"
  },
  {
    "id": "stickers-phoenix-sticker",
    "name": "Phoenix Sticker",
    "category": "stickers",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Phoenix%20Sticker.webp"
  },
  {
    "id": "pets-evil-basilisk",
    "name": "Evil Basilisk",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Evil%20Basilisk.webp"
  },
  {
    "id": "pets-villain-gibbon",
    "name": "Villain Gibbon",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Villain%20Gibbon.webp"
  },
  {
    "id": "pets-golden-jaguar",
    "name": "Golden Jaguar",
    "category": "pets",
    "value": 0.7552,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Jaguar.webp"
  },
  {
    "id": "pets-dragonfruit-fox",
    "name": "Dragonfruit Fox",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dragonfruit%20Fox.webp"
  },
  {
    "id": "stickers-fire-dimension-sticker-pack",
    "name": "Fire Dimension Sticker Pack",
    "category": "stickers",
    "value": 0.0392,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fire%20Dimension%20Sticker%20Pack.webp"
  },
  {
    "id": "vehicles-corsair-cruiser",
    "name": "Corsair Cruiser",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Corsair%20Cruiser.webp"
  },
  {
    "id": "vehicles-horse-cycle",
    "name": "Horse Cycle",
    "category": "vehicles",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Horse%20Cycle.webp"
  },
  {
    "id": "toys-chick-plush",
    "name": "Chick Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chick%20Plush.webp"
  },
  {
    "id": "food-patterns-egg",
    "name": "Patterns Egg",
    "category": "food",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Patterns%20Egg.webp"
  },
  {
    "id": "vehicles-cloud-car",
    "name": "Cloud Car",
    "category": "vehicles",
    "value": 19.0188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cloud%20Car.webp"
  },
  {
    "id": "pets-wolf",
    "name": "Wolf",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wolf.webp"
  },
  {
    "id": "pets-black-kite",
    "name": "Black Kite",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Black%20Kite.webp"
  },
  {
    "id": "pets-meerkat",
    "name": "Meerkat",
    "category": "pets",
    "value": 3.6919,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Meerkat.webp"
  },
  {
    "id": "petwear-rotating-periscope",
    "name": "Rotating Periscope",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rotating%20Periscope.webp"
  },
  {
    "id": "pets-slime",
    "name": "Slime",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Slime.webp"
  },
  {
    "id": "vehicles-fissy-skateboard",
    "name": "Fissy Skateboard",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fissy%20Skateboard.webp"
  },
  {
    "id": "toys-campfire-stories-paint",
    "name": "Campfire Stories Mega Neon Paint",
    "category": "toys",
    "value": 0.7831,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Campfire%20Stories%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "gifts-rat-box",
    "name": "Rat Box",
    "category": "gifts",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Rat%20Box.webp"
  },
  {
    "id": "pets-naughty-mistletroll",
    "name": "Naughty Mistletroll",
    "category": "pets",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Naughty%20Mistletroll.webp"
  },
  {
    "id": "stickers-blue-betta-fish-sticker",
    "name": "Blue Betta Fish Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Blue%20Betta%20Fish%20Sticker.webp"
  },
  {
    "id": "eggs-blue-egg",
    "name": "Blue Egg",
    "category": "eggs",
    "value": 27.1031,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Blue%20Egg.webp"
  },
  {
    "id": "pets-koala",
    "name": "Koala",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Koala.webp"
  },
  {
    "id": "food-strawberry-shortcake",
    "name": "Strawberry Shortcake",
    "category": "food",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Strawberry%20Shortcake.webp"
  },
  {
    "id": "vehicles-canine-cruiser",
    "name": "Canine Cruiser",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Canine%20Cruiser.webp"
  },
  {
    "id": "pets-brownchested-pheasant",
    "name": "Brown-Chested Pheasant",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Brown-Chested%20Pheasant.webp"
  },
  {
    "id": "vehicles-rift-rider",
    "name": "Rift Rider",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rift%20Rider.webp"
  },
  {
    "id": "pets-aurelicorn",
    "name": "Aurelicorn",
    "category": "pets",
    "value": 7.2719,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Aurelicorn.webp"
  },
  {
    "id": "pets-seabed-creeper",
    "name": "Seabed Creeper",
    "category": "pets",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Seabed%20Creeper.webp"
  },
  {
    "id": "stickers-poodle-sticker",
    "name": "Poodle Sticker",
    "category": "stickers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Poodle%20Sticker.webp"
  },
  {
    "id": "strollers-strawberry-stroller",
    "name": "Strawberry Stroller",
    "category": "strollers",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Strawberry%20Stroller.webp"
  },
  {
    "id": "toys-smores-pogo-stick",
    "name": "S'mores Pogo Stick",
    "category": "toys",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Smores%20Pogo%20Stick.webp"
  },
  {
    "id": "food-golden-seed-ball",
    "name": "Golden Seed Ball",
    "category": "food",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Golden%20Seed%20Ball.webp"
  },
  {
    "id": "petwear-golden-hair",
    "name": "Golden Hair",
    "category": "petwear",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Hair.webp"
  },
  {
    "id": "potions-secret-talent-potion",
    "name": "Secret Talent Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "toys-orbweaver-glider",
    "name": "Orbweaver Glider",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Orbweaver%20Glider.webp"
  },
  {
    "id": "potions-super-xp-potion",
    "name": "Super XP Potion",
    "category": "potions",
    "value": 5.46,
    "demand": 3,
    "image": ""
  },
  {
    "id": "toys-magic-house-door",
    "name": "Magic House Door",
    "category": "toys",
    "value": 0.5594,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Magic%20House%20Door.webp"
  },
  {
    "id": "pets-bunny-swirl",
    "name": "Bunny Swirl",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bunny%20Swirl.webp"
  },
  {
    "id": "petwear-buttoned-ushanka",
    "name": "Buttoned Ushanka",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Buttoned%20Ushanka.webp"
  },
  {
    "id": "petwear-founders-crown",
    "name": "Founder's Crown",
    "category": "petwear",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Founders%20Crown.webp"
  },
  {
    "id": "pets-candy-cane-snail",
    "name": "Candy Cane Snail",
    "category": "pets",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Candy%20Cane%20Snail.webp"
  },
  {
    "id": "vehicles-traveling-house",
    "name": "Traveling House",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Traveling%20House.webp"
  },
  {
    "id": "toys-chinese-lantern",
    "name": "Chinese Lantern",
    "category": "toys",
    "value": 5.5938,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chinese%20Lantern.webp"
  },
  {
    "id": "pets-tuxedo-cat",
    "name": "Tuxedo Cat",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tuxedo%20Cat.webp"
  },
  {
    "id": "eggs-mythic-egg",
    "name": "Mythic Egg",
    "category": "eggs",
    "value": 0.3344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mythic%20Egg.webp"
  },
  {
    "id": "toys-premium-fire-pit",
    "name": "Premium Fire Pit",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Premium%20Fire%20Pit.webp"
  },
  {
    "id": "pets-orchid-butterfly",
    "name": "Orchid Butterfly",
    "category": "pets",
    "value": 50.3438,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Orchid%20Butterfly.webp"
  },
  {
    "id": "pets-bluebottle",
    "name": "Bluebottle Fly",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bluebottle%20Fly.webp"
  },
  {
    "id": "pets-snow-monkey",
    "name": "Snow Monkey",
    "category": "pets",
    "value": 1.8459,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Snow%20Monkey.webp"
  },
  {
    "id": "vehicles-trireme",
    "name": "Trireme",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Trireme.webp"
  },
  {
    "id": "pets-frost-dragon",
    "name": "Frost Dragon",
    "category": "pets",
    "value": 240.5313,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Frost%20Dragon.webp"
  },
  {
    "id": "pets-maleo-bird",
    "name": "Maleo Bird",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Maleo%20Bird.webp"
  },
  {
    "id": "pets-wyvern",
    "name": "Wyvern",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wyvern.webp"
  },
  {
    "id": "pets-strawberry-hatchlings",
    "name": "Strawberry Hatchlings",
    "category": "pets",
    "value": 6.9922,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Strawberry%20Hatchlings.webp"
  },
  {
    "id": "pets-angelic-mistletroll",
    "name": "Angelic Mistletroll",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Angelic%20Mistletroll.webp"
  },
  {
    "id": "food-winter-deer-bait",
    "name": "Winter Deer Bait",
    "category": "food",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winter%20Deer%20Bait.webp"
  },
  {
    "id": "pets-singularity-pisces",
    "name": "Singularity Pisces",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Singularity%20Pisces.webp"
  },
  {
    "id": "pets-trihorned-treehopper",
    "name": "Tri-horned Treehopper",
    "category": "pets",
    "value": 4.7547,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tri-horned%20Treehopper.webp"
  },
  {
    "id": "strollers-ufo-stroller",
    "name": "UFO Stroller",
    "category": "strollers",
    "value": 0.0839,
    "demand": 1,
    "image": "https://static.amvgg.com/items/UFO%20Stroller.webp"
  },
  {
    "id": "stickers-skelerex-sticker",
    "name": "Skele-Rex Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Skele-Rex%20Sticker.webp"
  },
  {
    "id": "vehicles-ghost-vehicle",
    "name": "Ghost Vehicle",
    "category": "vehicles",
    "value": 21.2563,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ghost%20Vehicle.webp"
  },
  {
    "id": "pets-sunglider",
    "name": "Sunglider",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sunglider.webp"
  },
  {
    "id": "petwear-personal-controller",
    "name": "Personal Controller",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Personal%20Controller.webp"
  },
  {
    "id": "vehicles-firework-cycle",
    "name": "Firework Cycle",
    "category": "vehicles",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Firework%20Cycle.webp"
  },
  {
    "id": "petwear-dancing-tube-hat",
    "name": "Dancing Tube Hat",
    "category": "petwear",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dancing%20Tube%20Hat.webp"
  },
  {
    "id": "petwear-elf-hat",
    "name": "Elf Hat",
    "category": "petwear",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Elf%20Hat.webp"
  },
  {
    "id": "pets-river-otter",
    "name": "River Otter",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/River%20Otter.webp"
  },
  {
    "id": "pets-sakura-spirit",
    "name": "Sakura Spirit",
    "category": "pets",
    "value": 4.6988,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sakura%20Spirit.webp"
  },
  {
    "id": "petwear-bready-necklace",
    "name": "Bready Necklace",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bready%20Necklace.webp"
  },
  {
    "id": "stickers-hot-doggo-sticker",
    "name": "Hot Doggo Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Hot%20Doggo%20Sticker.webp"
  },
  {
    "id": "pets-tealwood-monster",
    "name": "Tealwood Monster",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tealwood%20Monster.webp"
  },
  {
    "id": "stickers-elephant-sticker",
    "name": "Elephant Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elephant%20Sticker.webp"
  },
  {
    "id": "pets-cerberus",
    "name": "Cerberus",
    "category": "pets",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cerberus.webp"
  },
  {
    "id": "eggs-fool-egg",
    "name": "Fool Egg",
    "category": "eggs",
    "value": 0.8039,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Fool%20Egg.webp"
  },
  {
    "id": "pets-pandaguin-glooptodog",
    "name": "Pandaguin Glooptodog",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pandaguin%20Glooptodog.webp"
  },
  {
    "id": "pets-blazing-lion",
    "name": "Blazing Lion",
    "category": "pets",
    "value": 83.9063,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Blazing%20Lion.webp"
  },
  {
    "id": "petwear-eco-brown-hiking-backpack",
    "name": "Eco Brown Hiking Backpack",
    "category": "petwear",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Eco%20Brown%20Hiking%20Backpack.webp"
  },
  {
    "id": "pets-chocolate-chowchow",
    "name": "Chocolate Chow-Chow",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chocolate%20Chow-Chow.webp"
  },
  {
    "id": "vehicles-bunny-carriage",
    "name": "Bunny Carriage",
    "category": "vehicles",
    "value": 6.1531,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bunny%20Carriage.webp"
  },
  {
    "id": "stickers-state-fair-sticker-pack",
    "name": "State Fair Sticker Pack",
    "category": "stickers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/State%20Fair%20Sticker%20Pack.webp"
  },
  {
    "id": "stickers-winter-deer-family-sticker",
    "name": "Winter Deer Family Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Winter%20Deer%20Family%20Sticker.webp"
  },
  {
    "id": "strollers-half-egg-stroller",
    "name": "Half Egg Stroller",
    "category": "strollers",
    "value": 1.3984,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Half%20Egg%20Stroller.webp"
  },
  {
    "id": "pets-orange-butterfly",
    "name": "Orange Butterfly",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Orange%20Butterfly.webp"
  },
  {
    "id": "stickers-halloween-2024-sticker-pack",
    "name": "Halloween 2024 Sticker Pack",
    "category": "stickers",
    "value": 0.1007,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%202024%20Sticker%20Pack.webp"
  },
  {
    "id": "petwear-candy-cane",
    "name": "Candy Cane (Pet Wear)",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candy%20Cane%20(Pet%20Wear).webp"
  },
  {
    "id": "pets-dire-stag",
    "name": "Dire Stag",
    "category": "pets",
    "value": 1.0628,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dire%20Stag.webp"
  },
  {
    "id": "pets-giant-blue-scarab",
    "name": "Giant Blue Scarab",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Giant%20Blue%20Scarab.webp"
  },
  {
    "id": "pets-lunar-gold-tiger",
    "name": "Lunar Gold Tiger",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20Gold%20Tiger.webp"
  },
  {
    "id": "pets-cherub-chipmunk",
    "name": "Cherub Chipmunk",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cherub%20Chipmunk.webp"
  },
  {
    "id": "vehicles-cupids-coupe",
    "name": "Cupid's Coupe",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cupids%20Coupe.webp"
  },
  {
    "id": "strollers-snow-globe-stroller",
    "name": "Snow Globe Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Globe%20Stroller.webp"
  },
  {
    "id": "strollers-quad-stroller",
    "name": "Quad Stroller",
    "category": "strollers",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Quad%20Stroller.webp"
  },
  {
    "id": "pets-merhorse",
    "name": "Merhorse",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Merhorse.webp"
  },
  {
    "id": "stickers-round-fallow-deer-sticker",
    "name": "Round Fallow Deer Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Round%20Fallow%20Deer%20Sticker.webp"
  },
  {
    "id": "eggs-woodland-egg",
    "name": "Woodland Egg",
    "category": "eggs",
    "value": 0.5201,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Woodland%20Egg.webp"
  },
  {
    "id": "pets-strawberry-tortle",
    "name": "Strawberry Tortle",
    "category": "pets",
    "value": 13.9844,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Strawberry%20Tortle.webp"
  },
  {
    "id": "vehicles-glyptodon-van",
    "name": "Glyptodon Van",
    "category": "vehicles",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glyptodon%20Van.webp"
  },
  {
    "id": "pets-rabbit",
    "name": "Rabbit",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rabbit.webp"
  },
  {
    "id": "pets-nurse-shark",
    "name": "Nurse Shark",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Nurse%20Shark.webp"
  },
  {
    "id": "toys-ice-saber",
    "name": "Ice Saber",
    "category": "toys",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Saber.webp"
  },
  {
    "id": "pets-diamond-griffin",
    "name": "Diamond Griffin",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Diamond%20Griffin.webp"
  },
  {
    "id": "pets-pink-cat",
    "name": "Pink Cat",
    "category": "pets",
    "value": 6.265,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pink%20Cat.webp"
  },
  {
    "id": "pets-shadow-dragon-ducky",
    "name": "Shadow Dragon Ducky",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shadow%20Dragon%20Ducky.webp"
  },
  {
    "id": "pets-billy-goat",
    "name": "Billy Goat",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Billy%20Goat.webp"
  },
  {
    "id": "petwear-city-hat",
    "name": "City Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/City%20Hat.webp"
  },
  {
    "id": "strollers-snow-mobile-stroller",
    "name": "Snow Mobile Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Mobile%20Stroller.webp"
  },
  {
    "id": "petwear-ice-cream-cone-hat",
    "name": "Ice Cream Cone Hat",
    "category": "petwear",
    "value": 5.0344,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Ice%20Cream%20Cone%20Hat.webp"
  },
  {
    "id": "potions-big-brew-potion",
    "name": "Big Brew Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-orangutan",
    "name": "Orangutan",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Orangutan.webp"
  },
  {
    "id": "stickers-dragon-breath-animated-sticker",
    "name": "Dragon Breath Animated Sticker",
    "category": "stickers",
    "value": 1.2306,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dragon%20Breath%20Animated%20Sticker.webp"
  },
  {
    "id": "strollers-cannon-stroller",
    "name": "Cannon Stroller",
    "category": "strollers",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cannon%20Stroller.webp"
  },
  {
    "id": "pets-halloween-white-mummy-cat",
    "name": "Halloween White Mummy Cat",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20White%20Mummy%20Cat.webp"
  },
  {
    "id": "vehicles-flower-truck",
    "name": "Flower Truck",
    "category": "vehicles",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Flower%20Truck.webp"
  },
  {
    "id": "petwear-watermelon-backpack",
    "name": "Watermelon Backpack",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Watermelon%20Backpack.webp"
  },
  {
    "id": "pets-zodiac-minion-chick",
    "name": "Zodiac Minion Chick",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Zodiac%20Minion%20Chick.webp"
  },
  {
    "id": "petwear-elf-shoes",
    "name": "Elf Shoes",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elf%20Shoes.webp"
  },
  {
    "id": "pets-monkey",
    "name": "Monkey",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Monkey.webp"
  },
  {
    "id": "vehicles-dragon-train",
    "name": "Dragon Train",
    "category": "vehicles",
    "value": 2.7969,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dragon%20Train.webp"
  },
  {
    "id": "pets-corn-doggo",
    "name": "Corn Doggo",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Corn%20Doggo.webp"
  },
  {
    "id": "petwear-steampunk-clock-hat",
    "name": "Steampunk Clock Hat",
    "category": "petwear",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Steampunk%20Clock%20Hat.webp"
  },
  {
    "id": "pets-deinonychus",
    "name": "Deinonychus",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Deinonychus.webp"
  },
  {
    "id": "toys-telescope-pogo",
    "name": "Telescope Pogo",
    "category": "toys",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Telescope%20Pogo.webp"
  },
  {
    "id": "pets-groundhog",
    "name": "Groundhog",
    "category": "pets",
    "value": 3.9156,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Groundhog.webp"
  },
  {
    "id": "petwear-eaten-donut",
    "name": "Eaten Donut",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Eaten%20Donut.webp"
  },
  {
    "id": "pets-fossa",
    "name": "Fossa",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fossa.webp"
  },
  {
    "id": "stickers-candicorn-sticker",
    "name": "Candicorn Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candicorn%20Sticker.webp"
  },
  {
    "id": "toys-candle",
    "name": "Candle",
    "category": "toys",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candle.webp"
  },
  {
    "id": "stickers-phantom-dragon-sticker",
    "name": "Phantom Dragon Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Phantom%20Dragon%20Sticker.webp"
  },
  {
    "id": "pets-poison-dart-frog",
    "name": "Poison Dart Frog",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Poison%20Dart%20Frog.webp"
  },
  {
    "id": "petwear-2022-birthday-party-horn",
    "name": "2022 Birthday Party Horn",
    "category": "petwear",
    "value": 10.3484,
    "demand": 3,
    "image": "https://static.amvgg.com/items/2022%20Birthday%20Party%20Horn.webp"
  },
  {
    "id": "strollers-kangaroo-stroller",
    "name": "Kangaroo Stroller",
    "category": "strollers",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kangaroo%20Stroller.webp"
  },
  {
    "id": "petwear-unfortunate-eyelashes",
    "name": "Unfortunate Eyelashes",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Unfortunate%20Eyelashes.webp"
  },
  {
    "id": "pets-mule",
    "name": "Mule",
    "category": "pets",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mule.webp"
  },
  {
    "id": "pets-velociraptor",
    "name": "Velociraptor",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Velociraptor.webp"
  },
  {
    "id": "petwear-banana-hat",
    "name": "Banana Hat",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Banana%20Hat.webp"
  },
  {
    "id": "toys-candyfloss-paint",
    "name": "Candyfloss Mega Neon Paint",
    "category": "toys",
    "value": 0.7831,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Candyfloss%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "petwear-cheese-hat",
    "name": "Cheese Hat",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cheese%20Hat.webp"
  },
  {
    "id": "pets-tiny-whiskerpips",
    "name": "Tiny Whiskerpips",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tiny%20Whiskerpips.webp"
  },
  {
    "id": "stickers-dimorphodon-sticker",
    "name": "Dimorphodon Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dimorphodon%20Sticker.webp"
  },
  {
    "id": "pets-shrew",
    "name": "Shrew",
    "category": "pets",
    "value": 4.1953,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shrew.webp"
  },
  {
    "id": "pets-red-panda-ducky",
    "name": "Red Panda Ducky",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Red%20Panda%20Ducky.webp"
  },
  {
    "id": "petwear-butter-knife",
    "name": "Butter Knife",
    "category": "petwear",
    "value": 0.6713,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Butter%20Knife.webp"
  },
  {
    "id": "vehicles-shadow-dragon-skateboard",
    "name": "Shadow Dragon Skateboard",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Shadow%20Dragon%20Skateboard.webp"
  },
  {
    "id": "strollers-santas-helper-stroller",
    "name": "Santa's Helper Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santas%20Helper%20Stroller.webp"
  },
  {
    "id": "pets-moonlight-moth",
    "name": "Moonlight Moth",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Moonlight%20Moth.webp"
  },
  {
    "id": "pets-slug",
    "name": "Slug",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Slug.webp"
  },
  {
    "id": "toys-skull-drum",
    "name": "Skull Drum",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Skull%20Drum.webp"
  },
  {
    "id": "pets-peachick",
    "name": "Peachick",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Peachick.webp"
  },
  {
    "id": "pets-puma",
    "name": "Puma",
    "category": "pets",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Puma.webp"
  },
  {
    "id": "pets-undead-jousting-horse",
    "name": "Undead Jousting Horse",
    "category": "pets",
    "value": 20.6969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Undead%20Jousting%20Horse.webp"
  },
  {
    "id": "stickers-dinner-discourse-cat-sticker",
    "name": "Dinner Discourse Cat Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Dinner%20Discourse%20Cat%20Sticker.webp"
  },
  {
    "id": "strollers-stocking-stroller",
    "name": "Stocking Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stocking%20Stroller.webp"
  },
  {
    "id": "vehicles-festive-wagon",
    "name": "Festive Wagon",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Wagon.webp"
  },
  {
    "id": "stickers-cow-sticker",
    "name": "Cow Sticker",
    "category": "stickers",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cow%20Sticker.webp"
  },
  {
    "id": "pets-latte-kitsune",
    "name": "Latte Kitsune",
    "category": "pets",
    "value": 2.2375,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Latte%20Kitsune.webp"
  },
  {
    "id": "petwear-jester-hat",
    "name": "Jester Hat",
    "category": "petwear",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Jester%20Hat.webp"
  },
  {
    "id": "petwear-festive-beard",
    "name": "Festive Beard",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Festive%20Beard.webp"
  },
  {
    "id": "toys-donut-throw-toy",
    "name": "Donut Throw Toy",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Donut%20Throw%20Toy.webp"
  },
  {
    "id": "vehicles-glass-scooter",
    "name": "Glass Scooter",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glass%20Scooter.webp"
  },
  {
    "id": "pets-gingerbread-friend",
    "name": "Gingerbread Friend",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gingerbread%20Friend.webp"
  },
  {
    "id": "petwear-strawberry-hat",
    "name": "Strawberry Hat",
    "category": "petwear",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Hat.webp"
  },
  {
    "id": "pets-aye-aye",
    "name": "Aye Aye",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Aye%20Aye.webp"
  },
  {
    "id": "petwear-strawberry-plushie-rider",
    "name": "Strawberry Plushie Rider",
    "category": "petwear",
    "value": 98.45,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Plushie%20Rider.webp"
  },
  {
    "id": "vehicles-rgb-monster-truck",
    "name": "RGB Monster Truck",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/RGB%20Monster%20Truck.webp"
  },
  {
    "id": "pets-bee",
    "name": "Bee",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bee.webp"
  },
  {
    "id": "gifts-standard-gorilla-box",
    "name": "Standard Gorilla Box",
    "category": "gifts",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Standard%20Gorilla%20Box.webp"
  },
  {
    "id": "pets-owl",
    "name": "Owl",
    "category": "pets",
    "value": 173.4063,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Owl.webp"
  },
  {
    "id": "pets-oakee-wizard",
    "name": "Oakee Wizard",
    "category": "pets",
    "value": 0.4811,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Oakee%20Wizard.webp"
  },
  {
    "id": "potions-hyperspeed-potion",
    "name": "Hyperspeed Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-kappakid",
    "name": "Kappakid",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kappakid.webp"
  },
  {
    "id": "stickers-pig-sticker",
    "name": "Pig Sticker",
    "category": "stickers",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pig%20Sticker.webp"
  },
  {
    "id": "pets-penguin",
    "name": "Penguin",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Penguin.webp"
  },
  {
    "id": "vehicles-speedboat",
    "name": "Speedboat",
    "category": "vehicles",
    "value": 0.1398,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Speedboat.webp"
  },
  {
    "id": "pets-tree-sasquatch",
    "name": "Tree Sasquatch",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tree%20Sasquatch.webp"
  },
  {
    "id": "potions-potion",
    "name": "Fly Potion",
    "category": "potions",
    "value": 0.82,
    "demand": 3,
    "image": ""
  },
  {
    "id": "pets-balloon-unicorn",
    "name": "Balloon Unicorn",
    "category": "pets",
    "value": 135.3688,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Balloon%20Unicorn.webp"
  },
  {
    "id": "stickers-peppermint-penguin-sticker",
    "name": "Peppermint Penguin Sticker",
    "category": "stickers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Peppermint%20Penguin%20Sticker.webp"
  },
  {
    "id": "toys-discosplosion",
    "name": "Discosplosion",
    "category": "toys",
    "value": 0.5034,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Discosplosion.webp"
  },
  {
    "id": "strollers-tulip-stroller",
    "name": "Tulip Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Tulip%20Stroller.webp"
  },
  {
    "id": "pets-halloween-blue-scorpion",
    "name": "Halloween Blue Scorpion",
    "category": "pets",
    "value": 0.4195,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Halloween%20Blue%20Scorpion.webp"
  },
  {
    "id": "strollers-web-stroller",
    "name": "Web Stroller",
    "category": "strollers",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Web%20Stroller.webp"
  },
  {
    "id": "pets-midnight-dragon",
    "name": "Midnight Dragon",
    "category": "pets",
    "value": 5.0903,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Midnight%20Dragon.webp"
  },
  {
    "id": "stickers-kappakid-sticker",
    "name": "Kappakid Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kappakid%20Sticker.webp"
  },
  {
    "id": "petwear-halloween-black-axe-guitar-accessory",
    "name": "Halloween Black Axe Guitar Accessory",
    "category": "petwear",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Halloween%20Black%20Axe%20Guitar%20Accessory.webp"
  },
  {
    "id": "pets-ribbon-seal",
    "name": "Ribbon Seal",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ribbon%20Seal.webp"
  },
  {
    "id": "pets-galapagos-sea-lion",
    "name": "Galapagos Sea Lion",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Galapagos%20Sea%20Lion.webp"
  },
  {
    "id": "petwear-queen-bee-slippers",
    "name": "Queen Bee Slippers",
    "category": "petwear",
    "value": 70.4813,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Queen%20Bee%20Slippers.webp"
  },
  {
    "id": "toys-marshmallow-stand",
    "name": "Marshmallow Stand",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Marshmallow%20Stand.webp"
  },
  {
    "id": "pets-cake-friend",
    "name": "Cake Friend",
    "category": "pets",
    "value": 0.8391,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cake%20Friend.webp"
  },
  {
    "id": "toys-wooden-pogo",
    "name": "Wooden Pogo",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wooden%20Pogo.webp"
  },
  {
    "id": "eggs-cracked-egg",
    "name": "Cracked Egg",
    "category": "eggs",
    "value": 0.033,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cracked%20Egg.webp"
  },
  {
    "id": "pets-diamond-amazon",
    "name": "Diamond Amazon",
    "category": "pets",
    "value": 5.7616,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20Amazon.webp"
  },
  {
    "id": "vehicles-harvest-truck",
    "name": "Harvest Truck",
    "category": "vehicles",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Harvest%20Truck.webp"
  },
  {
    "id": "pets-sea-slug",
    "name": "Sea Slug",
    "category": "pets",
    "value": 8.6703,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sea%20Slug.webp"
  },
  {
    "id": "petwear-sakura-wings",
    "name": "Sakura Wings",
    "category": "petwear",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Sakura%20Wings.webp"
  },
  {
    "id": "pets-summer-walrus",
    "name": "Summer Walrus",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Summer%20Walrus.webp"
  },
  {
    "id": "petwear-modern-jetpack",
    "name": "Modern Jetpack",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Modern%20Jetpack.webp"
  },
  {
    "id": "pets-bird-of-paradise",
    "name": "Bird of Paradise",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bird%20of%20Paradise.webp"
  },
  {
    "id": "pets-canadian-goose",
    "name": "Canadian Goose",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Canadian%20Goose.webp"
  },
  {
    "id": "pets-holly-moth",
    "name": "Holly Moth",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Holly%20Moth.webp"
  },
  {
    "id": "petwear-strawberry-shortcake-bat-dragon-backpack",
    "name": "Strawberry Shortcake Bat Dragon Backpack",
    "category": "petwear",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Shortcake%20Bat%20Dragon%20Backpack.webp"
  },
  {
    "id": "pets-milk-choccybunny",
    "name": "Milk Choccybunny",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Milk%20Choccybunny.webp"
  },
  {
    "id": "vehicles-snowblower-toboggan",
    "name": "Snowblower Toboggan",
    "category": "vehicles",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowblower%20Toboggan.webp"
  },
  {
    "id": "gifts-ox-box",
    "name": "Ox Box",
    "category": "gifts",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ox%20Box.webp"
  },
  {
    "id": "toys-tea-party-set",
    "name": "Tea Party Set",
    "category": "toys",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tea%20Party%20Set.webp"
  },
  {
    "id": "pets-mirai-moth",
    "name": "Mirai Moth",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mirai%20Moth.webp"
  },
  {
    "id": "pets-arctic-dusk-dragon",
    "name": "Arctic Dusk Dragon",
    "category": "pets",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Arctic%20Dusk%20Dragon.webp"
  },
  {
    "id": "pets-pink-dog",
    "name": "Pink Dog",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pink%20Dog.webp"
  },
  {
    "id": "pets-giraffe",
    "name": "Giraffe",
    "category": "pets",
    "value": 322.2,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Giraffe.webp"
  },
  {
    "id": "pets-koi-carp",
    "name": "Koi Carp",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Koi%20Carp.webp"
  },
  {
    "id": "vehicles-hot-tub-muscle-car",
    "name": "Hot Tub Muscle Car",
    "category": "vehicles",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hot%20Tub%20Muscle%20Car.webp"
  },
  {
    "id": "pets-dimorphodon",
    "name": "Dimorphodon",
    "category": "pets",
    "value": 0.8391,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Dimorphodon.webp"
  },
  {
    "id": "petwear-volcano-hat",
    "name": "Volcano Hat",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Volcano%20Hat.webp"
  },
  {
    "id": "pets-cactus-friend",
    "name": "Cactus Friend",
    "category": "pets",
    "value": 1.0348,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cactus%20Friend.webp"
  },
  {
    "id": "pets-2021-uplift-butterfly",
    "name": "2021 Uplift Butterfly",
    "category": "pets",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/2021%20Uplift%20Butterfly.webp"
  },
  {
    "id": "vehicles-camper-van",
    "name": "Camper Van",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Camper%20Van.webp"
  },
  {
    "id": "toys-skeleton-winged-glider",
    "name": "Skeleton Winged Glider",
    "category": "toys",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Skeleton%20Winged%20Glider.webp"
  },
  {
    "id": "toys-inflatable-sword",
    "name": "Inflatable Sword",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Inflatable%20Sword.webp"
  },
  {
    "id": "pets-cattuccino",
    "name": "Cattuccino",
    "category": "pets",
    "value": 0.5034,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cattuccino.webp"
  },
  {
    "id": "petwear-sack-of-cash",
    "name": "Sack of Cash",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sack%20of%20Cash.webp"
  },
  {
    "id": "toys-football-throw-toy",
    "name": "Football Throw Toy",
    "category": "toys",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Football%20Throw%20Toy.webp"
  },
  {
    "id": "petwear-rb-battles-trophy-hat",
    "name": "RB Battles Trophy Hat",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/RB%20Battles%20Trophy%20Hat.webp"
  },
  {
    "id": "stickers-coconut-friend-sticker",
    "name": "Coconut Friend Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Coconut%20Friend%20Sticker.webp"
  },
  {
    "id": "toys-gift-throw-toy",
    "name": "Gift Throw Toy",
    "category": "toys",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gift%20Throw%20Toy.webp"
  },
  {
    "id": "strollers-apple-barrel-stroller",
    "name": "Apple Barrel Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Apple%20Barrel%20Stroller.webp"
  },
  {
    "id": "pets-peacock",
    "name": "Peacock",
    "category": "pets",
    "value": 1.0348,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Peacock.webp"
  },
  {
    "id": "petwear-chocolate-chip-bat-dragon-backpack",
    "name": "Chocolate Chip Bat Dragon Backpack",
    "category": "petwear",
    "value": 0.6153,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Chocolate%20Chip%20Bat%20Dragon%20Backpack.webp"
  },
  {
    "id": "toys-puppy-plush",
    "name": "Puppy Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Puppy%20Plush.webp"
  },
  {
    "id": "pets-tree-kangaroo",
    "name": "Tree Kangaroo",
    "category": "pets",
    "value": 1.7341,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tree%20Kangaroo.webp"
  },
  {
    "id": "food-snapdragon-flower",
    "name": "Snapdragon Flower",
    "category": "food",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snapdragon%20Flower.webp"
  },
  {
    "id": "pets-influencer-gibbon",
    "name": "Influencer Gibbon",
    "category": "pets",
    "value": 1.0069,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Influencer%20Gibbon.webp"
  },
  {
    "id": "petwear-cowboy-saddle",
    "name": "Cowboy Saddle",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cowboy%20Saddle.webp"
  },
  {
    "id": "toys-hot-cocoa-stand",
    "name": "Hot Cocoa Stand",
    "category": "toys",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Hot%20Cocoa%20Stand.webp"
  },
  {
    "id": "eggs-basic-egg",
    "name": "Basic Egg",
    "category": "eggs",
    "value": 0.034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Basic%20Egg.webp"
  },
  {
    "id": "pets-shark",
    "name": "Shark",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Shark.webp"
  },
  {
    "id": "pets-irish-setter",
    "name": "Irish Setter",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Irish%20Setter.webp"
  },
  {
    "id": "pets-emperor-shrimp",
    "name": "Emperor Shrimp",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Emperor%20Shrimp.webp"
  },
  {
    "id": "pets-badger",
    "name": "Badger",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Badger.webp"
  },
  {
    "id": "pets-cobra",
    "name": "Cobra",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cobra.webp"
  },
  {
    "id": "pets-swan",
    "name": "Swan",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Swan.webp"
  },
  {
    "id": "pets-octopus",
    "name": "Octopus",
    "category": "pets",
    "value": 1.0348,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Octopus.webp"
  },
  {
    "id": "pets-brown-bear",
    "name": "Brown Bear",
    "category": "pets",
    "value": 3.1325,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Brown%20Bear.webp"
  },
  {
    "id": "petwear-burger-bun-hat",
    "name": "Burger Bun Hat",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Burger%20Bun%20Hat.webp"
  },
  {
    "id": "petwear-three-egg-basket",
    "name": "Three Egg Basket",
    "category": "petwear",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Three%20Egg%20Basket.webp"
  },
  {
    "id": "pets-bald-eagle",
    "name": "Bald Eagle",
    "category": "pets",
    "value": 5.5938,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bald%20Eagle.webp"
  },
  {
    "id": "toys-phoenix-plush",
    "name": "Phoenix Plush",
    "category": "toys",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Phoenix%20Plush.webp"
  },
  {
    "id": "pets-bison",
    "name": "Bison",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bison.webp"
  },
  {
    "id": "pets-turtle-doves",
    "name": "Turtle Doves",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Turtle%20Doves.webp"
  },
  {
    "id": "petwear-frost-dragon-collar",
    "name": "Frost Dragon Collar",
    "category": "petwear",
    "value": 29.0875,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Frost%20Dragon%20Collar.webp"
  },
  {
    "id": "toys-witches-wand",
    "name": "Witches Wand",
    "category": "toys",
    "value": 1.1188,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Witches%20Wand.webp"
  },
  {
    "id": "vehicles-orange-skateboard",
    "name": "Neon Orange Skateboard",
    "category": "vehicles",
    "value": 1.4544,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Neon%20Orange%20Skateboard.webp"
  },
  {
    "id": "pets-gecko-ducky",
    "name": "Gecko Ducky",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gecko%20Ducky.webp"
  },
  {
    "id": "vehicles-donut-cycle",
    "name": "Donut Cycle",
    "category": "vehicles",
    "value": 0.895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Donut%20Cycle.webp"
  },
  {
    "id": "petwear-fishbone-badge",
    "name": "Fishbone Badge",
    "category": "petwear",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Fishbone%20Badge.webp"
  },
  {
    "id": "pets-prismatic-butterfly",
    "name": "Prismatic Butterfly",
    "category": "pets",
    "value": 1.3425,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Prismatic%20Butterfly.webp"
  },
  {
    "id": "petwear-gingerbread-wings",
    "name": "Gingerbread Wings",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gingerbread%20Wings.webp"
  },
  {
    "id": "pets-diamond-albatross",
    "name": "Diamond Albatross",
    "category": "pets",
    "value": 3.3562,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20Albatross.webp"
  },
  {
    "id": "eggs-farm-egg",
    "name": "Farm Egg",
    "category": "eggs",
    "value": 40.6162,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Farm%20Egg.webp"
  },
  {
    "id": "pets-african-wild-dog",
    "name": "African Wild Dog",
    "category": "pets",
    "value": 111.875,
    "demand": 3,
    "image": "https://static.amvgg.com/items/African%20Wild%20Dog.webp"
  },
  {
    "id": "petwear-fishbowl-hat",
    "name": "Fishbowl Hat",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fishbowl%20Hat.webp"
  },
  {
    "id": "pets-fire-foal",
    "name": "Fire Foal",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Fire%20Foal.webp"
  },
  {
    "id": "pets-wooly-rhino",
    "name": "Wooly Rhino",
    "category": "pets",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Wooly%20Rhino.webp"
  },
  {
    "id": "stickers-mochi-meow-tumble-animated-sticker",
    "name": "Mochi Meow Tumble Animated Sticker",
    "category": "stickers",
    "value": 0.5594,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mochi%20Meow%20Tumble%20Animated%20Sticker.webp"
  },
  {
    "id": "vehicles-wizard-caravan",
    "name": "Wizard Caravan",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Wizard%20Caravan.webp"
  },
  {
    "id": "toys-anna-rattle",
    "name": "Anna Rattle",
    "category": "toys",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Anna%20Rattle.webp"
  },
  {
    "id": "pets-pomeranian",
    "name": "Pomeranian",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pomeranian.webp"
  },
  {
    "id": "pets-baku",
    "name": "Baku",
    "category": "pets",
    "value": 0.7831,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Baku.webp"
  },
  {
    "id": "pets-electric-hornet",
    "name": "Electric Hornet",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Electric%20Hornet.webp"
  },
  {
    "id": "petwear-bat-wings",
    "name": "Bat Wings",
    "category": "petwear",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Bat%20Wings.webp"
  },
  {
    "id": "pets-woodpecker",
    "name": "Woodpecker",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Woodpecker.webp"
  },
  {
    "id": "strollers-reindeer-stroller",
    "name": "Reindeer Stroller",
    "category": "strollers",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Reindeer%20Stroller.webp"
  },
  {
    "id": "stickers-priceless-shrimp-sticker",
    "name": "Priceless Shrimp Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Priceless%20Shrimp%20Sticker.webp"
  },
  {
    "id": "pets-kid-goat",
    "name": "Kid Goat",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kid%20Goat.webp"
  },
  {
    "id": "gifts-lunar-tiger-box",
    "name": "Lunar Tiger Box",
    "category": "gifts",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20Tiger%20Box.webp"
  },
  {
    "id": "pets-leviathan",
    "name": "Leviathan",
    "category": "pets",
    "value": 1.8459,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Leviathan.webp"
  },
  {
    "id": "pets-cuteacabra",
    "name": "Cute-A-Cabra",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cute-A-Cabra.webp"
  },
  {
    "id": "pets-snowy-mammoth",
    "name": "Snowy Mammoth",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowy%20Mammoth.webp"
  },
  {
    "id": "pets-island-tarsier",
    "name": "Island Tarsier",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Island%20Tarsier.webp"
  },
  {
    "id": "pets-lunar-ox",
    "name": "Lunar Ox",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20Ox.webp"
  },
  {
    "id": "pets-cockroach",
    "name": "Cockroach",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cockroach.webp"
  },
  {
    "id": "petwear-mystic-wing-crown",
    "name": "Mystic Wing Crown",
    "category": "petwear",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mystic%20Wing%20Crown.webp"
  },
  {
    "id": "pets-hot-doggo",
    "name": "Hot Doggo",
    "category": "pets",
    "value": 34.1219,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Hot%20Doggo.webp"
  },
  {
    "id": "strollers-lunar-stroller",
    "name": "Lunar Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lunar%20Stroller.webp"
  },
  {
    "id": "toys-candy-cane-paint",
    "name": "Candy Cane Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Candy%20Cane%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "potions-future-sight-potion",
    "name": "Future Sight Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "petwear-strawberry-shortcake-bow",
    "name": "Strawberry Shortcake Bow",
    "category": "petwear",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Strawberry%20Shortcake%20Bow.webp"
  },
  {
    "id": "pets-forest-sprite",
    "name": "Forest Sprite",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Forest%20Sprite.webp"
  },
  {
    "id": "vehicles-gingerbread-stunt-plane",
    "name": "Gingerbread Stunt Plane",
    "category": "vehicles",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Gingerbread%20Stunt%20Plane.webp"
  },
  {
    "id": "eggs-royal-fairytale-egg",
    "name": "Royal Fairytale Egg",
    "category": "eggs",
    "value": 0.1409,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Royal%20Fairytale%20Egg.webp"
  },
  {
    "id": "stickers-cherry-blossom-tree-sticker",
    "name": "Cherry Blossom Tree Sticker",
    "category": "stickers",
    "value": 0.028,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Cherry%20Blossom%20Tree%20Sticker.webp"
  },
  {
    "id": "pets-ground-sloth",
    "name": "Ground Sloth",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ground%20Sloth.webp"
  },
  {
    "id": "vehicles-royal-crown-carriage",
    "name": "Royal Crown Carriage",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Royal%20Crown%20Carriage.webp"
  },
  {
    "id": "pets-king-penguin",
    "name": "King Penguin",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/King%20Penguin.webp"
  },
  {
    "id": "pets-seahorse",
    "name": "Seahorse",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Seahorse.webp"
  },
  {
    "id": "petwear-natures-crown",
    "name": "Nature's Crown",
    "category": "petwear",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Natures%20Crown.webp"
  },
  {
    "id": "pets-primal-kaijunior",
    "name": "Primal Kaijunior",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Primal%20Kaijunior.webp"
  },
  {
    "id": "vehicles-monocycle",
    "name": "Monocycle",
    "category": "vehicles",
    "value": 1.1188,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Monocycle.webp"
  },
  {
    "id": "pets-husky",
    "name": "Husky",
    "category": "pets",
    "value": 1.4544,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Husky.webp"
  },
  {
    "id": "stickers-balloon-unicorn-sticker",
    "name": "Balloon Unicorn Sticker",
    "category": "stickers",
    "value": 0.3356,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Balloon%20Unicorn%20Sticker.webp"
  },
  {
    "id": "strollers-takoyaki-stroller",
    "name": "Takoyaki Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Takoyaki%20Stroller.webp"
  },
  {
    "id": "petwear-music-box-hat",
    "name": "Music Box Hat",
    "category": "petwear",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Music%20Box%20Hat.webp"
  },
  {
    "id": "pets-magpie",
    "name": "Magpie",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Magpie.webp"
  },
  {
    "id": "food-leaf",
    "name": "Leaf",
    "category": "food",
    "value": 1.3984,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Leaf.webp"
  },
  {
    "id": "strollers-snowman-stroller",
    "name": "Snowman Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snowman%20Stroller.webp"
  },
  {
    "id": "strollers-drone-stroller",
    "name": "Drone Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Drone%20Stroller.webp"
  },
  {
    "id": "strollers-flower-cart-stroller",
    "name": "Flower Cart Stroller",
    "category": "strollers",
    "value": 0.0671,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Flower%20Cart%20Stroller.webp"
  },
  {
    "id": "pets-firefly",
    "name": "Firefly",
    "category": "pets",
    "value": 1.1747,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Firefly.webp"
  },
  {
    "id": "eggs-throwback-egg",
    "name": "Throwback Egg",
    "category": "eggs",
    "value": 0.0345,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Throwback%20Egg.webp"
  },
  {
    "id": "gifts-snow-globe-box",
    "name": "Snow Globe Box",
    "category": "gifts",
    "value": 0.0336,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Snow%20Globe%20Box.webp"
  },
  {
    "id": "pets-blue-ringed-octopus",
    "name": "Blue Ringed Octopus",
    "category": "pets",
    "value": 0.7831,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Blue%20Ringed%20Octopus.webp"
  },
  {
    "id": "vehicles-lava-racer",
    "name": "Lava Racer",
    "category": "vehicles",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Lava%20Racer.webp"
  },
  {
    "id": "pets-elasmosaurus",
    "name": "Elasmosaurus",
    "category": "pets",
    "value": 0.6992,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Elasmosaurus.webp"
  },
  {
    "id": "toys-creator-rattle",
    "name": "Creator Rattle (Bethink)",
    "category": "toys",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Creator%20Rattle%20(Bethink).webp"
  },
  {
    "id": "pets-rock-pigeon",
    "name": "Rock Pigeon",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Rock%20Pigeon.webp"
  },
  {
    "id": "potions-choosy-potion",
    "name": "Choosy Potion",
    "category": "potions",
    "value": 0.05,
    "demand": 3,
    "image": ""
  },
  {
    "id": "vehicles-convertible",
    "name": "Convertible",
    "category": "vehicles",
    "value": 1.4544,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Convertible.webp"
  },
  {
    "id": "pets-pumpkin-friend",
    "name": "Pumpkin Friend",
    "category": "pets",
    "value": 0.7552,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pumpkin%20Friend.webp"
  },
  {
    "id": "petwear-galaxy-explorer-helmet",
    "name": "Galaxy Explorer Helmet",
    "category": "petwear",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Galaxy%20Explorer%20Helmet.webp"
  },
  {
    "id": "pets-papa-moose",
    "name": "Papa Moose",
    "category": "pets",
    "value": 5.6497,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Papa%20Moose.webp"
  },
  {
    "id": "pets-ice-moth-dragon",
    "name": "Ice Moth Dragon",
    "category": "pets",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Moth%20Dragon.webp"
  },
  {
    "id": "strollers-bunny-stroller",
    "name": "Bunny Stroller",
    "category": "strollers",
    "value": 1.4544,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bunny%20Stroller.webp"
  },
  {
    "id": "strollers-droplet-stroller",
    "name": "Droplet Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Droplet%20Stroller.webp"
  },
  {
    "id": "vehicles-yellow-taxi-cab",
    "name": "Yellow Taxi Cab",
    "category": "vehicles",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Yellow%20Taxi%20Cab.webp"
  },
  {
    "id": "vehicles-glass-skateboard",
    "name": "Glass Skateboard",
    "category": "vehicles",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glass%20Skateboard.webp"
  },
  {
    "id": "pets-golden-unicorn",
    "name": "Golden Unicorn",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Golden%20Unicorn.webp"
  },
  {
    "id": "pets-ringmaster-gibbon",
    "name": "Ringmaster Gibbon",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ringmaster%20Gibbon.webp"
  },
  {
    "id": "vehicles-horse-and-carriage",
    "name": "Horse And Carriage",
    "category": "vehicles",
    "value": 3.9156,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Horse%20And%20Carriage.webp"
  },
  {
    "id": "vehicles-stocked-santa-sleigh",
    "name": "Stocked Santa Sleigh",
    "category": "vehicles",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Stocked%20Santa%20Sleigh.webp"
  },
  {
    "id": "strollers-pirate-captain-stroller",
    "name": "Pirate Captain Stroller",
    "category": "strollers",
    "value": 0.0559,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pirate%20Captain%20Stroller.webp"
  },
  {
    "id": "pets-super-saru",
    "name": "Super Saru",
    "category": "pets",
    "value": 0.895,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Super%20Saru.webp"
  },
  {
    "id": "pets-bolt",
    "name": "Bolt",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Bolt.webp"
  },
  {
    "id": "stickers-mighty-haetyphoon-animated-sticker",
    "name": "Mighty Haetyphoon Animated Sticker",
    "category": "stickers",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Mighty%20Haetyphoon%20Animated%20Sticker.webp"
  },
  {
    "id": "toys-ice-queen-paint",
    "name": "Ice Queen Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Ice%20Queen%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "stickers-sunrise-duckling-sticker",
    "name": "Sunrise Duckling Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Sunrise%20Duckling%20Sticker.webp"
  },
  {
    "id": "pets-diamond-hummingbird",
    "name": "Diamond Hummingbird",
    "category": "pets",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Diamond%20Hummingbird.webp"
  },
  {
    "id": "pets-triceratops",
    "name": "Triceratops",
    "category": "pets",
    "value": 0.4475,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Triceratops.webp"
  },
  {
    "id": "stickers-kelp-captain-sticker",
    "name": "Kelp Captain Sticker",
    "category": "stickers",
    "value": 0.0447,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Kelp%20Captain%20Sticker.webp"
  },
  {
    "id": "pets-eggnog-dog",
    "name": "Eggnog Dog",
    "category": "pets",
    "value": 0.7272,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Eggnog%20Dog.webp"
  },
  {
    "id": "pets-pom-pom-lemming",
    "name": "Pom Pom Lemming",
    "category": "pets",
    "value": 0.3636,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pom%20Pom%20Lemming.webp"
  },
  {
    "id": "toys-teddy-skele",
    "name": "Teddy Skele",
    "category": "toys",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Teddy%20Skele.webp"
  },
  {
    "id": "toys-rose-quartz-glow-paint",
    "name": "Rose Quartz Glow Mega Neon Paint",
    "category": "toys",
    "value": 0.5034,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Rose%20Quartz%20Glow%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "toys-tombstone-ghostify",
    "name": "Tombstone Ghostify",
    "category": "toys",
    "value": 29.0875,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Tombstone%20Ghostify.webp"
  },
  {
    "id": "pets-amber-butterfly",
    "name": "Amber Butterfly",
    "category": "pets",
    "value": 0.3916,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Amber%20Butterfly.webp"
  },
  {
    "id": "pets-mongoose",
    "name": "Mongoose",
    "category": "pets",
    "value": 0.5314,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Mongoose.webp"
  },
  {
    "id": "petwear-satellite-spinner",
    "name": "Satellite Spinner",
    "category": "petwear",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Satellite%20Spinner.webp"
  },
  {
    "id": "petwear-police-cap",
    "name": "Police Cap",
    "category": "petwear",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Police%20Cap.webp"
  },
  {
    "id": "toys-mermaid-splash-paint",
    "name": "Mermaid Splash Mega Neon Paint",
    "category": "toys",
    "value": 0.6713,
    "demand": 3,
    "image": "https://static.amvgg.com/items/Mermaid%20Splash%20Mega%20Neon%20Paint.webp"
  },
  {
    "id": "stickers-jekyll-hydra-animated-sticker",
    "name": "Jekyll Hydra Animated Sticker",
    "category": "stickers",
    "value": 2.7969,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Jekyll%20Hydra%20Animated%20Sticker.webp"
  },
  {
    "id": "pets-skunk",
    "name": "Skunk",
    "category": "pets",
    "value": 0.6713,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Skunk.webp"
  },
  {
    "id": "pets-turkey",
    "name": "Turkey",
    "category": "pets",
    "value": 1.5663,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Turkey.webp"
  },
  {
    "id": "petwear-pink-heart-glasses",
    "name": "Pink Heart Glasses",
    "category": "petwear",
    "value": 1.1188,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Pink%20Heart%20Glasses.webp"
  },
  {
    "id": "toys-caticorn-rattle",
    "name": "Caticorn Rattle",
    "category": "toys",
    "value": 0.3356,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Caticorn%20Rattle.webp"
  },
  {
    "id": "pets-easter-bunny",
    "name": "Easter Bunny",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Easter%20Bunny.webp"
  },
  {
    "id": "toys-cherry-blossom-hang-glider",
    "name": "Cherry Blossom Hang Glider",
    "category": "toys",
    "value": 4.0275,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Cherry%20Blossom%20Hang%20Glider.webp"
  },
  {
    "id": "toys-pumpkin-rattle",
    "name": "Pumpkin Rattle",
    "category": "toys",
    "value": 1.1188,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Pumpkin%20Rattle.webp"
  },
  {
    "id": "vehicles-ice-queen-sleigh",
    "name": "Ice Queen Sleigh",
    "category": "vehicles",
    "value": 0.2797,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Ice%20Queen%20Sleigh.webp"
  },
  {
    "id": "pets-walrus",
    "name": "Walrus",
    "category": "pets",
    "value": 0.4755,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Walrus.webp"
  },
  {
    "id": "pets-santasquatch",
    "name": "Santasquatch",
    "category": "pets",
    "value": 0.5594,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Santasquatch.webp"
  },
  {
    "id": "strollers-claw-machine-stroller",
    "name": "Claw Machine Stroller",
    "category": "strollers",
    "value": 0.1119,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Claw%20Machine%20Stroller.webp"
  },
  {
    "id": "pets-apple-owl",
    "name": "Apple Owl",
    "category": "pets",
    "value": 1.0069,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Apple%20Owl.webp"
  },
  {
    "id": "food-chocolate-drop",
    "name": "Chocolate Drop",
    "category": "food",
    "value": 1.6781,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Chocolate%20Drop.webp"
  },
  {
    "id": "pets-possum",
    "name": "Possum",
    "category": "pets",
    "value": 0.5034,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Possum.webp"
  },
  {
    "id": "vehicles-witchs-caravan",
    "name": "Witch's Caravan",
    "category": "vehicles",
    "value": 0.0895,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Witchs%20Caravan.webp"
  },
  {
    "id": "petwear-midnight-wings",
    "name": "Midnight Wings",
    "category": "petwear",
    "value": 0.4475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Midnight%20Wings.webp"
  },
  {
    "id": "stickers-blazing-lion-animated-sticker",
    "name": "Blazing Lion Animated Sticker",
    "category": "stickers",
    "value": 4.475,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Blazing%20Lion%20Animated%20Sticker.webp"
  },
  {
    "id": "pets-red-dutch-guinea-pig",
    "name": "Red Dutch Guinea Pig",
    "category": "pets",
    "value": 3.3562,
    "demand": 2,
    "image": "https://static.amvgg.com/items/Red%20Dutch%20Guinea%20Pig.webp"
  },
  {
    "id": "gifts-standard-gibbon-box",
    "name": "Standard Gibbon Box",
    "category": "gifts",
    "value": 0.1678,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Standard%20Gibbon%20Box.webp"
  },
  {
    "id": "toys-celebration-firework-launcher",
    "name": "Celebration Firework Launcher",
    "category": "toys",
    "value": 0.7272,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Celebration%20Firework%20Launcher.webp"
  },
  {
    "id": "vehicles-candy-snowmobile",
    "name": "Candy Snowmobile",
    "category": "vehicles",
    "value": 0.2238,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Candy%20Snowmobile.webp"
  },
  {
    "id": "pets-glyptodon-ducky",
    "name": "Glyptodon Ducky",
    "category": "pets",
    "value": 0.3468,
    "demand": 1,
    "image": "https://static.amvgg.com/items/Glyptodon%20Ducky.webp"
  }
];

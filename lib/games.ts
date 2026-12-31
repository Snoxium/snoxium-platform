export type Game = {
  slug: string;
  name: string;
  searchTitle: string;
  platform: string;
  status?: string;
  summary: string;
  description: string;
  artwork?: { src: string; alt: string };
  playUrl?: string;
  playLabel?: string;
  appStoreUrl?: string;
  guide?: { heading: string; text: string; steps?: string[] };
};

export const STARDEW_GENS_URL = "https://stardewgens.stardew.net/";
export const STARDEW_NEXUS_WIKI_URL = "https://wiki.stardew.net/";

export const RUNALONG = {
  slug: "runalong",
  artwork: { src: "/art/runalong.webp", alt: "A runner dodges a wooden hurdle on a grassy track lined with coins." },
  name: "Runalong",
  searchTitle: "Runalong – Endless Runner for iPhone & Android",
  platform: "iPhone & Android",
  summary: "The track is crumbling behind you. How far can you run?",
  description: "Runalong is an endless runner set on floating islands. Switch lanes, jump over hurdles and slide under obstacles as the path falls away behind you.",
  playUrl: "https://play.google.com/store/apps/details?id=net.snygames.runalong",
  playLabel: "View on Google Play",
  appStoreUrl: "https://apps.apple.com/app/runalong/id1636757952",
  guide: {
    heading: "What can you do with your coins?",
    text: "Unlock new runners or furnish your room. Between runs, you can rearrange the furniture and change the colours.",
  },
} satisfies Game;

export const GAMES: Game[] = [
  RUNALONG,
  {
    slug: "cleanup-club",
    artwork: { src: "/art/cleanup-club.webp", alt: "A Roblox player picks up litter in a garden with a grabber." },
    name: "Cleanup Club",
    searchTitle: "Cleanup Club – Roblox Cleaning Simulator",
    platform: "Roblox",
    summary: "Clear a messy house and garden with up to three friends.",
    description: "Cleanup Club is a Roblox cleaning simulator for one to four players. Clear the garden, shed and house, then recycle what you collect to pay for grabbers and vacuums.",
    playUrl: "https://www.roblox.com/games/76724086592638/",
    playLabel: "Play on Roblox",
    guide: {
      heading: "How to unlock new areas",
      text: "Clear the litter in your current area to open the next one. You can save halfway through a job and come back later. Finish a cleanup to earn gems for permanent upgrades.",
    },
  },
  {
    slug: "steal-a-box",
    artwork: { src: "/art/steal-a-box.webp", alt: "A player carries a mystery box past a pursuing guardian in Roblox." },
    name: "Steal a Box",
    searchTitle: "Steal a Box – Roblox Mystery Box Game",
    platform: "Roblox",
    summary: "Sneak past a sleeping collector and run home with a mystery box.",
    description: "Grab a mystery box before the collector wakes up. Race across the Safe Line, then open the box on your plot to see which toy you’ve found.",
    playUrl: "https://www.roblox.com/games/92545360272876/",
    playLabel: "Play on Roblox",
    guide: {
      heading: "How to earn cash and run faster",
      text: "Display your toys on your plot to earn cash every second. Train on the treadmill to build up enough speed to reach new areas like Sunny Coast and Lava Valley.",
    },
  },
  {
    slug: "slashbound",
    artwork: { src: "/art/slashbound.webp", alt: "A sword fighter takes on an armoured enemy in Slashbound." },
    name: "Slashbound",
    searchTitle: "Slashbound – Roblox Action RPG",
    platform: "Roblox",
    status: "Beta",
    summary: "Craft gear and fight the guardians of five worlds.",
    description: "Slashbound is a side-scrolling Roblox action RPG. Chain sword strikes with two equipped abilities and fight your way from Greenfields to the Void Frontier.",
    playUrl: "https://www.roblox.com/games/73419768377965/",
    playLabel: "Play on Roblox",
    guide: {
      heading: "What happens when you ascend?",
      text: "You lose your coins and temporary upgrades, but keep your gear, crafting materials and unlocked worlds. You can spend the Souls you earn on permanent upgrades.",
    },
  },
  {
    slug: "plants-vs-food",
    name: "Plants vs Food",
    searchTitle: "Plants vs Food – Fortnite Island in Development",
    platform: "Fortnite",
    status: "In development",
    summary: "Grow plants to defend your plot against waves of food.",
    description: "Grow Pepper Poppers and Cherry Chuckers to defend your plot from waves of food. We’re still building this Fortnite island, so there’s no public code yet.",
  },
  {
    slug: "stardew",
    name: "Stardew Network",
    searchTitle: "Stardew Gens – Minecraft Java Server Address",
    platform: "Minecraft",
    status: "Server project",
    summary: "Build a factory in Stardew Gens or read about Stardew Nexus.",
    description: "Join Stardew Gens at gens.stardew.net in Minecraft Java Edition. Build a factory with generators, conveyors and storage, or head out to farm, mine and fish.",
  },
  {
    slug: "lunar-fish",
    name: "Lunar Fish",
    searchTitle: "Lunar Fish – Minecraft Fishing RPG",
    platform: "Minecraft",
    status: "Server project",
    summary: "A sci-fi fishing RPG for Minecraft.",
    description: "Start at the Station Docks in Lunar Fish, our Minecraft fishing RPG. Sell your catch for credits, upgrade your reel and unlock new sectors as you level up.",
    guide: {
      heading: "How to unlock fishing sectors",
      text: "Use /sectors to check your progress. Each sector has a level requirement and a minimum catch count. Once you meet both, select the sector to activate its bonus.",
      steps: [
        "Kelp Barrens — level 5 and 25 specimens caught. Scans take less time.",
        "Restricted Laboratories — level 8 and 40 specimens caught. Anomalies are more likely.",
        "Deep-Sea Zones — level 15 and 120 specimens caught. Your catches earn more credits.",
      ],
    },
  }
];

export function getGameBySlug(slug: string) {
  // Preserve links to the earlier name of Cleanup Club.
  return GAMES.find(game => game.slug === (slug === "trash-tycoon" ? "cleanup-club" : slug));
}

export const robloxGames = GAMES.filter(game => game.platform === "Roblox" && game.playUrl);

export const gamePath = (game: Game) => game.slug === "stardew" ? "/network" : `/games/${game.slug}`;

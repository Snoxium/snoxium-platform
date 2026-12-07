export type Game = {
  slug: string;
  name: string;
  platform: string;
  status?: string;
  summary: string;
  description: string;
  detailsTitle: string;
  features: string[];
  artwork?: string;
  playUrl?: string;
  playLabel?: string;
  appStoreUrl?: string;
};

export const RUNALONG = {
  slug: "runalong",
  artwork: "/art/runalong.webp",
  name: "Runalong",
  platform: "iPhone & Android",
  summary: "Dodge obstacles and collect coins in a three-lane runner.",
  description: "Switch lanes to dodge obstacles and collect coins. Use them to unlock characters and items, or take on challenges and see how you rank on the leaderboard.",
  detailsTitle: "Between runs",
  features: ["Make the home world your own."],
  playUrl: "https://play.google.com/store/apps/details?id=net.snygames.runalong",
  playLabel: "View on Google Play",
  appStoreUrl: "https://apps.apple.com/app/runalong/id1636757952",
} satisfies Game;

export const GAMES: Game[] = [
  RUNALONG,
  {
    slug: "cleanup-club",
    artwork: "/art/cleanup-club.webp",
    name: "Cleanup Club",
    platform: "Roblox",
    summary: "Pick up litter and build a recycling business.",
    description: "Start by picking up litter and selling what you collect. Spend the money on better equipment, then take on bigger cleanup jobs around the neighbourhood.",
    detailsTitle: "As you play",
    features: [
      "Build a recycling business that earns income of its own.",
      "Explore new areas and help restore the neighbourhood with other players."
    ],
    playUrl: "https://www.roblox.com/games/76724086592638/",
    playLabel: "Play on Roblox"
  },
  {
    slug: "steal-a-box",
    artwork: "/art/steal-a-box.webp",
    name: "Steal a Box",
    platform: "Roblox",
    summary: "Grab guarded boxes and get them home to collect toys.",
    description: "Take a box and get back to safety before its keeper catches you. Open it at home to see which toy you found.",
    detailsTitle: "Back at your plot",
    features: [
      "Put your toys to work and upgrade your plot.",
      "Train your speed before trying to steal from tougher keepers."
    ],
    playUrl: "https://www.roblox.com/games/92545360272876/",
    playLabel: "Play on Roblox"
  },
  {
    slug: "slashbound",
    artwork: "/art/slashbound.webp",
    name: "Slashbound",
    platform: "Roblox",
    status: "Beta",
    summary: "Fight guardians and build up your character across five worlds.",
    description: "Fight with a sword and equipped abilities, craft better gear and take on each world's guardians. When you're ready, ascend to start again stronger.",
    detailsTitle: "In the beta",
    features: [
      "Explore five fantasy worlds.",
      "Unlock Auto Combat through progression."
    ],
    playUrl: "https://www.roblox.com/games/73419768377965/",
    playLabel: "Play on Roblox"
  },
  {
    slug: "plants-vs-food",
    name: "Plants vs Food",
    platform: "Fortnite",
    status: "In development",
    summary: "Grow plants to defend your plot against waves of food.",
    description: "Plant defenders on your plot and use them to fight incoming food enemies. We're still working on planting, the inventory and controller controls.",
    detailsTitle: "Release",
    features: [
      "There's no public island code yet."
    ]
  },
  {
    slug: "stardew",
    name: "Stardew",
    platform: "Minecraft",
    status: "Server project",
    summary: "The Minecraft network behind Stardew Nexus and Stardew Gens.",
    description: "Stardew Nexus and Stardew Gens are part of the same Minecraft network. Upgrade generators, trade with other players and carry your progress between connected servers.",
    detailsTitle: "Across the network",
    features: [
      "Shared economy and persistent player profiles.",
      "Community events and multiplayer activities."
    ]
  },
  {
    slug: "lunar-fish",
    name: "Lunar Fish",
    platform: "Minecraft",
    status: "Server project",
    summary: "A sci-fi fishing RPG built around new zones and better gear.",
    description: "Catch fish, upgrade your equipment and unlock new fishing zones in a sci-fi setting.",
    detailsTitle: "",
    features: []
  }
];

export function getGameBySlug(slug: string) {
  // Preserve links to the earlier name of Cleanup Club.
  return GAMES.find(game => game.slug === (slug === "trash-tycoon" ? "cleanup-club" : slug));
}

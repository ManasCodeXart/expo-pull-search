import type { SearchSuggestion } from "./types";

const jonesAvatar = require("../../assets/images/profile1.png");
const azukiAvatar = require("../../assets/images/profile2.png");
const alexanderAvatar = require("../../assets/images/profile3.png");
const brockAvatar = require("../../assets/images/profile4.png");
const yukiAvatar = require("../../assets/images/profile5.png");

export const searchSuggestions: SearchSuggestion[] = [
  {
    id: "jones",
    name: "Jones",
    bio: "Digital artist exploring generative on-chain collections.",
    avatarSource: jonesAvatar,
  },
  {
    id: "azuki",
    name: "Azuki",
    bio: "Collector and curator of 1/1 anime-inspired art.",
    avatarSource: azukiAvatar,
  },
  {
    id: "alexander",
    name: "Alexander",
    bio: "Builds brand identities for Web3 projects.",
    avatarSource: alexanderAvatar,
  },
  {
    id: "brock",
    name: "Brock",
    bio: "NFT flipper, always hunting the next floor sweep.",
    avatarSource: brockAvatar,
  },
  {
    id: "yuki",
    name: "Yuki",
    bio: "Illustrator blending folklore with vibrant pixel worlds.",
    avatarSource: yukiAvatar,
  },
];

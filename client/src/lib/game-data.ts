import { FolderOpen, Search, Skull, MapPin, Fingerprint, Users } from "lucide-react";
import hackerImg from "@assets/generated_images/portrait_of_a_tech-savvy_hacker.png";
import piImg from "@assets/generated_images/portrait_of_a_rugged_private_investigator.png";
import psychicImg from "@assets/generated_images/portrait_of_a_mysterious_psychic.png";

export type Skill = "logic" | "intimidation" | "tech" | "mystic";

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  skill: Skill;
  image: string;
}

export interface Suspect {
  id: string;
  name: string;
  motive: string;
  alibi: string; // True or False alibi
  isGuilty: boolean;
}

export interface Clue {
  id: string;
  label: string;
  description: string; // Hidden until revealed
  revealed: boolean;
  requiredSkill?: Skill;
  pointsToSuspectId?: string;
  type: "witness" | "physical" | "digital" | "document";
}

export interface Case {
  id: string;
  title: string;
  description: string;
  difficulty: number;
  suspects: Suspect[];
  clues: Clue[];
  solved: boolean;
}

export const CHARACTERS: Character[] = [
  {
    id: "pi",
    name: "Jack 'Stubble' O'Hara",
    role: "Private Eye",
    description: "Old school. Punches first, asks questions later. Good at intimidating witnesses.",
    skill: "intimidation",
    image: piImg,
  },
  {
    id: "hacker",
    name: "Zero Cool",
    role: "Netrunner",
    description: "Can bypass any firewall. Finds the digital breadcrumbs others miss.",
    skill: "tech",
    image: hackerImg,
  },
  {
    id: "psychic",
    name: "Madame Vestra",
    role: "Medium",
    description: "Speaks to the departed. Sees things that aren't there.",
    skill: "mystic",
    image: psychicImg,
  },
];

const CRIMES = [
  "The Case of the Missing Emerald",
  "Murder on the Midnight Train",
  "The Corporate Espionage Scandal",
  "The Phantom Hacker of Neo-Tokyo",
  "The Haunted Antique Shop",
];

const NAMES = ["Victor Crane", "Elena Shade", "Marcus Steel", "Lady Crimson", "Doctor Void", "Slippery Pete"];
const MOTIVES = ["Greed", "Revenge", "Jealousy", "Silence", "Power"];

export function generateCase(): Case {
  const title = CRIMES[Math.floor(Math.random() * CRIMES.length)];
  const guiltySuspectIndex = Math.floor(Math.random() * 3);
  
  const suspects: Suspect[] = Array.from({ length: 3 }).map((_, i) => ({
    id: `suspect-${i}`,
    name: NAMES[Math.floor(Math.random() * NAMES.length)],
    motive: MOTIVES[Math.floor(Math.random() * MOTIVES.length)],
    alibi: i === guiltySuspectIndex ? "Weak and contradictory" : "Confirmed by CCTV",
    isGuilty: i === guiltySuspectIndex,
  }));

  const clues: Clue[] = [
    {
      id: "c1",
      label: "Police Report",
      description: `The crime occurred at 11:00 PM. ${suspects[guiltySuspectIndex].name} was seen nearby.`,
      revealed: false,
      type: "document",
      pointsToSuspectId: suspects[guiltySuspectIndex].id,
    },
    {
      id: "c2",
      label: "Encrypted Drive",
      description: "Contains emails discussing a large debt.",
      revealed: false,
      requiredSkill: "tech",
      type: "digital",
      pointsToSuspectId: suspects[guiltySuspectIndex].id,
    },
    {
      id: "c3",
      label: "Shady Witness",
      description: "Saw someone running away looking panicked.",
      revealed: false,
      requiredSkill: "intimidation",
      type: "witness",
      pointsToSuspectId: suspects[guiltySuspectIndex].id,
    },
    {
      id: "c4",
      label: "Strange Aura",
      description: "A feeling of intense rage lingers here.",
      revealed: false,
      requiredSkill: "mystic",
      type: "physical",
      pointsToSuspectId: suspects[guiltySuspectIndex].id,
    },
    // Red herrings
    {
      id: "c5",
      label: "Coffee Cup",
      description: "Just a regular coffee cup. Lipstick stain matches no one.",
      revealed: false,
      type: "physical",
    },
    {
      id: "c6",
      label: "Torn Note",
      description: "Says 'Meet me at...' but the rest is missing.",
      revealed: false,
      type: "document",
    }
  ];

  return {
    id: Math.random().toString(36),
    title,
    description: "A serious crime has been committed. Review the evidence, interview suspects, and find the truth.",
    difficulty: 1,
    suspects,
    clues: clues.sort(() => Math.random() - 0.5), // Shuffle
    solved: false,
  };
}

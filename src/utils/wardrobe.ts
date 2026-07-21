import { HeroineWardrobeState, ClothingItem, ActiveOutfit } from "../types";

export const DEFAULT_CLOTHING_ITEMS: ClothingItem[] = [
  // --- TORSO OUTERWEAR ---
  {
    id: "white_blouse",
    name: "Белая офисная блузка",
    type: "torso_outerwear",
    zone: "torso",
    layer: "outerwear",
    description: "Классическая хлопковая блузка с перламутровыми пуговицами.",
    base_exposure: 15,
    item_tags: ["blouse", "white", "cotton", "office", "formal"],
    states: [
      { value: "closed", label: "Полностью застегнута", exposure_modifier: 0.0, boldness_required: 0 },
      { value: "half_open", label: "Приоткрыто декольте", exposure_modifier: 0.35, boldness_required: 15 },
      { value: "fully_open", label: "Распахнута полностью", exposure_modifier: 0.85, boldness_required: 50 }
    ],
    currentState: "closed"
  },
  {
    id: "crop_top_pink",
    name: "Розовый облегающий кроп-топ",
    type: "torso_outerwear",
    zone: "torso",
    layer: "outerwear",
    description: "Короткий эластичный топ на тонких бретельках, открывающий живот.",
    base_exposure: 55,
    item_tags: ["top", "crop_top", "pink", "casual", "tight", "sexy"],
    currentState: "closed" // single default state
  },
  {
    id: "comfy_hoodie",
    name: "Серый оверсайз-худи",
    type: "torso_outerwear",
    zone: "torso",
    layer: "outerwear",
    description: "Мягкий и очень теплый худи, скрывающий любые очертания фигуры.",
    base_exposure: 5,
    item_tags: ["hoodie", "grey", "oversize", "casual", "warm"],
    currentState: "closed"
  },

  // --- LOWER OUTERWEAR ---
  {
    id: "pencil_skirt",
    name: "Строгая юбка-карандаш",
    type: "lower_outerwear",
    zone: "lower",
    layer: "outerwear",
    description: "Черная классическая юбка длиной чуть выше колена.",
    base_exposure: 25,
    item_tags: ["skirt", "black", "pencil_skirt", "office", "formal"],
    currentState: "closed"
  },
  {
    id: "tennis_skirt",
    name: "Короткая теннисная юбка",
    type: "lower_outerwear",
    zone: "lower",
    layer: "outerwear",
    description: "Плиссированная белая мини-юбка, игриво развевающаяся при ходьбе.",
    base_exposure: 55,
    item_tags: ["skirt", "short", "tennis", "sporty", "white", "sexy"],
    currentState: "closed"
  },
  {
    id: "denim_shorts",
    name: "Ультракороткие джинсовые шорты",
    type: "lower_outerwear",
    zone: "lower",
    layer: "outerwear",
    description: "Джинсовые мини-шорты с бахромой, максимально открывающие ноги и бедра.",
    base_exposure: 65,
    item_tags: ["shorts", "denim", "short", "casual", "blue", "sexy"],
    currentState: "closed"
  },

  // --- TORSO UNDERWEAR ---
  {
    id: "lace_bra_black",
    name: "Черный кружевной бюстгальтер",
    type: "torso_underwear",
    zone: "torso",
    layer: "underwear",
    description: "Изящное кружевное белье, слегка просвечивающее и поддерживающее грудь.",
    base_exposure: 75,
    item_tags: ["bra", "lace", "black", "sexy", "lingerie", "lace_lingerie"],
    currentState: "closed"
  },
  {
    id: "sport_bra_grey",
    name: "Серый спортивный топ-бра",
    type: "torso_underwear",
    zone: "torso",
    layer: "underwear",
    description: "Эластичный поддерживающий топ для фитнеса.",
    base_exposure: 60,
    item_tags: ["bra", "sporty", "grey", "cotton"],
    currentState: "closed"
  },

  // --- LOWER UNDERWEAR ---
  {
    id: "lace_panties_black",
    name: "Черные кружевные трусики-стринги",
    type: "lower_underwear",
    zone: "lower",
    layer: "underwear",
    description: "Полупрозрачные сексуальные стринги с кружевными узорами.",
    base_exposure: 80,
    item_tags: ["panties", "lace", "black", "sexy", "lingerie", "thong"],
    currentState: "closed"
  },
  {
    id: "sport_briefs_grey",
    name: "Серые хлопковые спортивные трусики",
    type: "lower_underwear",
    zone: "lower",
    layer: "underwear",
    description: "Удобные закрытые трусики-слипы из мягкого хлопка.",
    base_exposure: 50,
    item_tags: ["panties", "sporty", "grey", "cotton"],
    currentState: "closed"
  },

  // --- ACCESSORIES ---
  {
    id: "lace_stockings",
    name: "Черные кружевные чулки",
    type: "accessory",
    zone: "lower",
    layer: "naked",
    description: "Тонкие капроновые чулки на кружевной силиконовой резинке.",
    base_exposure: 0,
    item_tags: ["stockings", "black", "lace", "fetish", "sexy"],
    coverage_zone: "legs",
    social_signal: "sexy",
    currentState: "closed"
  },
  {
    id: "thin_glasses",
    name: "Очки в тонкой металлической оправе",
    type: "accessory",
    zone: "torso",
    layer: "naked",
    description: "Придают лицу интеллектуальный, строгий и соблазнительный вид.",
    base_exposure: 0,
    item_tags: ["glasses", "accessory", "smart", "office"],
    coverage_zone: "head",
    social_signal: "smart",
    currentState: "closed"
  },
  {
    id: "choker_leather",
    name: "Кожаный чокер с металлическим кольцом",
    type: "accessory",
    zone: "torso",
    layer: "naked",
    description: "Смелый аксессуар, намекающий на раскрепощенность.",
    base_exposure: 0,
    item_tags: ["choker", "leather", "fetish", "rebellious", "sexy"],
    coverage_zone: "head",
    social_signal: "rebellious",
    currentState: "closed"
  },
  {
    id: "wedding_ring_gold",
    name: "Золотое обручальное кольцо",
    type: "accessory",
    zone: "torso",
    layer: "naked",
    description: "Символ верности мужу Максу на безымянном пальце.",
    base_exposure: 0,
    item_tags: ["ring", "gold", "married"],
    coverage_zone: "none",
    social_signal: "married",
    currentState: "closed"
  },

  // --- PARENTS HOME / MODEST ---
  {
    id: "cozy_sweater",
    name: "Уютный вязаный свитер",
    type: "torso_outerwear",
    zone: "torso",
    layer: "outerwear",
    description: "Теплый, мягкий вязаный свитер скромного фасона.",
    base_exposure: 5,
    item_tags: ["sweater", "cozy", "parental", "modest"],
    currentState: "closed"
  },
  {
    id: "modest_midi_skirt",
    name: "Твидовая юбка миди",
    type: "lower_outerwear",
    zone: "lower",
    layer: "outerwear",
    description: "Строгая твидовая юбка длины миди, полностью закрывающая колени.",
    base_exposure: 15,
    item_tags: ["skirt", "midi", "parental", "modest"],
    currentState: "closed"
  },
  {
    id: "modest_knit_dress",
    name: "Закрытое трикотажное платье",
    type: "torso_outerwear",
    zone: "torso",
    layer: "outerwear",
    description: "Длинное закрытое платье из плотного трикотажа.",
    base_exposure: 10,
    item_tags: ["dress", "modest", "parental"],
    currentState: "closed"
  },

  // --- OFFICE ---
  {
    id: "strict_blazer",
    name: "Строгий черный блейзер",
    type: "torso_outerwear",
    zone: "torso",
    layer: "outerwear",
    description: "Классический структурированный пиджак.",
    base_exposure: 10,
    item_tags: ["blazer", "black", "office", "formal"],
    states: [
      { value: "closed", label: "Застегнут", exposure_modifier: 0.0, boldness_required: 0 },
      { value: "fully_open", label: "Нараспашку", exposure_modifier: 0.4, boldness_required: 15 }
    ],
    currentState: "closed"
  },
  {
    id: "office_pants",
    name: "Классические брюки со стрелками",
    type: "lower_outerwear",
    zone: "lower",
    layer: "outerwear",
    description: "Стильные брюки прямого кроя, подходящие для строгого дресс-кода.",
    base_exposure: 5,
    item_tags: ["pants", "office", "formal"],
    currentState: "closed"
  },

  // --- GYM ---
  {
    id: "sport_leggings",
    name: "Облегающие спортивные легинсы",
    type: "lower_outerwear",
    zone: "lower",
    layer: "outerwear",
    description: "Эластичные легинсы, обтягивающие ноги и бедра как вторая кожа.",
    base_exposure: 40,
    item_tags: ["leggings", "sporty", "gym", "tight"],
    currentState: "closed"
  },
  {
    id: "sport_top_neon",
    name: "Неоновый спортивный топ",
    type: "torso_outerwear",
    zone: "torso",
    layer: "outerwear",
    description: "Яркий укороченный топ из дышащей микрофибры.",
    base_exposure: 45,
    item_tags: ["top", "sporty", "gym", "neon"],
    currentState: "closed"
  },

  // --- BEACH / SWIMWEAR ---
  {
    id: "bikini_top_red",
    name: "Красный лиф от бикини",
    type: "torso_underwear",
    zone: "torso",
    layer: "underwear",
    description: "Крошечный треугольный лиф ярко-красного цвета.",
    base_exposure: 85,
    item_tags: ["bikini", "swimwear", "red", "sexy"],
    currentState: "closed"
  },
  {
    id: "bikini_bottom_red",
    name: "Красные плавки бикини",
    type: "lower_underwear",
    zone: "lower",
    layer: "underwear",
    description: "Миниатюрные плавки на завязках, максимально открывающие ягодицы.",
    base_exposure: 85,
    item_tags: ["bikini", "swimwear", "red", "sexy"],
    currentState: "closed"
  },
  {
    id: "one_piece_swimsuit",
    name: "Слитный спортивный купальник",
    type: "torso_underwear",
    zone: "torso",
    layer: "underwear",
    description: "Эластичный закрытый купальник с открытой спиной.",
    base_exposure: 70,
    item_tags: ["swimsuit", "one_piece", "swimwear", "sporty"],
    currentState: "closed"
  }
];

export const INITIAL_OWNED_IDS = [
  "white_blouse",
  "pencil_skirt",
  "lace_bra_black",
  "lace_panties_black",
  "comfy_hoodie",
  "wedding_ring_gold"
];

export const DEFAULT_BASE_SHAME = 55;
export const DEFAULT_CORRUPTION = 25;

export function getInitialWardrobeState(): HeroineWardrobeState {
  const initialItems = DEFAULT_CLOTHING_ITEMS.filter(i => INITIAL_OWNED_IDS.includes(i.id));
  return {
    items: initialItems,
    active: {
      torso_underwear: initialItems.find(i => i.id === "lace_bra_black") || null,
      torso_outerwear: initialItems.find(i => i.id === "white_blouse") || null,
      lower_underwear: initialItems.find(i => i.id === "lace_panties_black") || null,
      lower_outerwear: initialItems.find(i => i.id === "pencil_skirt") || null,
      accessories: [initialItems.find(i => i.id === "wedding_ring_gold")!].filter(Boolean)
    },
    boldness: DEFAULT_CORRUPTION, // map boldness to corruption for compatibility
    corruption: DEFAULT_CORRUPTION,
    baseShame: DEFAULT_BASE_SHAME,
    bagItems: [...INITIAL_OWNED_IDS],
    balance: 5000
  };
}

/**
 * Calculates current shame in the moment based on the three-component model:
 * currentShame = baseShame - (corruption_modifier + location_privacy_modifier + familiarity_modifier)
 */
export function calculateCurrentShame(
  baseShame: number,
  corruption: number,
  locationId?: string,
  characterId?: string
): number {
  const corruptionModifier = corruption * 0.4;
  
  let locationModifier = 0;
  if (locationId) {
    // Dynamic load to prevent circular imports if any, done cleanly
    try {
      const { LOCATIONS } = require("./locations");
      const foundLoc = LOCATIONS.find((l: any) => l.id === locationId);
      if (foundLoc) {
        locationModifier = foundLoc.shame_modifier;
      } else {
        // Fallback switches
        switch (locationId) {
          case "apartment": locationModifier = 25; break;
          case "garage": locationModifier = 10; break;
          case "club": locationModifier = 20; break;
          case "staircase": locationModifier = -15; break;
          case "office": locationModifier = -5; break;
          default: locationModifier = 0;
        }
      }
    } catch (e) {
      // Fallback in case of module loader environment constraints
      switch (locationId) {
        case "apartment": locationModifier = 25; break;
        case "garage": locationModifier = 10; break;
        case "club": locationModifier = 20; break;
        case "staircase": locationModifier = -15; break;
        case "office": locationModifier = -5; break;
        default: locationModifier = 0;
      }
    }
  }

  let familiarityModifier = 0;
  if (characterId) {
    switch (characterId.toLowerCase()) {
      case "max":
        familiarityModifier = 25; // husband, intimate
        break;
      case "masha":
        familiarityModifier = 20; // best female friend
        break;
      case "artem":
        familiarityModifier = 15; // close friend, secret crush
        break;
      case "sergey":
        familiarityModifier = 5; // colleague
        break;
      case "toya":
      case "tolya":
        familiarityModifier = 5; // neighbor
        break;
      default:
        familiarityModifier = 0;
    }
  }

  const currentShame = baseShame - corruptionModifier - locationModifier - familiarityModifier;
  return Math.max(0, Math.min(100, Math.round(currentShame)));
}

/**
 * Checks if the heroine can wear an item or a state based on boldness_required
 * formula: (corruption - currentShame) >= boldnessRequired
 */
export function canWearItemOrState(
  boldnessRequired: number,
  corruption: number,
  currentShame: number
): boolean {
  const capability = corruption - currentShame;
  return capability >= boldnessRequired;
}

/**
 * Calculates current exposure values for torso, lower body and legs,
 * as well as an overall body exposure percentage.
 * Torso exposure:
 * - If naked: 100
 * - If only underwear: underwear.base_exposure
 * - If outerwear is worn: outerwear.base_exposure + (underwear_or_naked_exposure - outerwear.base_exposure) * state_exposure_modifier
 */
export function calculateExposure(active: ActiveOutfit): {
  torso: number;
  lower: number;
  overall: number;
} {
  // 1. Torso exposure calculation
  let torsoExp = 100;
  const torsoUnderwearExp = active.torso_underwear ? active.torso_underwear.base_exposure : 100;
  
  if (active.torso_outerwear) {
    const base = active.torso_outerwear.base_exposure;
    let modifier = 0;
    
    // Check if the item has state configurations
    if (active.torso_outerwear.states && active.torso_outerwear.currentState) {
      const stateConf = active.torso_outerwear.states.find(s => s.value === active.torso_outerwear?.currentState);
      if (stateConf) {
        modifier = stateConf.exposure_modifier;
      }
    }
    
    torsoExp = base + (torsoUnderwearExp - base) * modifier;
  } else if (active.torso_underwear) {
    torsoExp = torsoUnderwearExp;
  }

  // 2. Lower exposure calculation
  let lowerExp = 100;
  const lowerUnderwearExp = active.lower_underwear ? active.lower_underwear.base_exposure : 100;

  if (active.lower_outerwear) {
    const base = active.lower_outerwear.base_exposure;
    let modifier = 0;
    
    if (active.lower_outerwear.states && active.lower_outerwear.currentState) {
      const stateConf = active.lower_outerwear.states.find(s => s.value === active.lower_outerwear?.currentState);
      if (stateConf) {
        modifier = stateConf.exposure_modifier;
      }
    }
    
    lowerExp = base + (lowerUnderwearExp - base) * modifier;
  } else if (active.lower_underwear) {
    lowerExp = lowerUnderwearExp;
  }

  // 3. Apply accessory modifiers to exposures
  for (const acc of active.accessories) {
    if (acc.coverage_zone === "torso") {
      torsoExp = Math.max(0, torsoExp - 10);
    } else if (acc.coverage_zone === "lower" || acc.coverage_zone === "legs") {
      lowerExp = Math.max(0, lowerExp - 15);
    }
  }

  // Bound ranges [0, 100]
  torsoExp = Math.max(0, Math.min(100, Math.round(torsoExp)));
  lowerExp = Math.max(0, Math.min(100, Math.round(lowerExp)));

  // Overall exposure is simply the average of top and bottom exposure
  const overall = Math.round((torsoExp + lowerExp) / 2);

  return {
    torso: torsoExp,
    lower: lowerExp,
    overall
  };
}

/**
 * Returns a textual summary describing the heroine's current clothing layers & accessories.
 * Useful to inject directly into the AI prompts so the model always knows exactly what she wears.
 * This returns a highly compact, single-line comma-separated format of visible/active items.
 */
export function getOutfitPromptSummary(active: ActiveOutfit): string {
  const parts: string[] = [];

  // Torso outer
  if (active.torso_outerwear) {
    let stateDesc = "";
    if (active.torso_outerwear.states && active.torso_outerwear.currentState) {
      const sc = active.torso_outerwear.states.find(s => s.value === active.torso_outerwear?.currentState);
      if (sc) {
        stateDesc = ` (${sc.label.toLowerCase()})`;
      }
    }
    parts.push(`верх: ${active.torso_outerwear.name}${stateDesc}`);
    if (active.torso_underwear) {
      parts.push(`под верхом: ${active.torso_underwear.name}`);
    } else {
      parts.push(`под верхом: без бюстгальтера`);
    }
  } else if (active.torso_underwear) {
    parts.push(`верх: только бюстгальтер — ${active.torso_underwear.name}`);
  } else {
    parts.push(`верх: голая грудь`);
  }

  // Lower outer
  if (active.lower_outerwear) {
    parts.push(`низ: ${active.lower_outerwear.name}`);
    if (active.lower_underwear) {
      parts.push(`под низом: ${active.lower_underwear.name}`);
    } else {
      parts.push(`под низом: без трусиков`);
    }
  } else if (active.lower_underwear) {
    parts.push(`низ: только трусики — ${active.lower_underwear.name}`);
  } else {
    parts.push(`низ: голая попка/интимная зона`);
  }

  // Accessories
  if (active.accessories && active.accessories.length > 0) {
    const accList = active.accessories.map(a => a.name).join(", ");
    parts.push(`аксессуары: ${accList}`);
  }

  const { torso, lower, overall } = calculateExposure(active);
  parts.push(`открытость (exposure): верх ${torso}%, низ ${lower}%, общая ${overall}%`);

  return parts.join(", ");
}

/**
 * Helper function to match item tags against specific character fetish strings.
 */
export function matchesFetish(itemTags: string[], fetish: string): boolean {
  const f = fetish.toLowerCase();
  
  // "Красивое бельё" (Max)
  if (f.includes("бельё") || f.includes("белье")) {
    return itemTags.some(t => ["lingerie", "lace_lingerie", "lace", "bra", "panties", "thong"].includes(t));
  }
  
  // "Чулки / Колготки" (Artem) / "Колготки / Сексуальная униформа" (Sergey)
  if (f.includes("чулки") || f.includes("колготки")) {
    return itemTags.some(t => ["stockings", "tights"].includes(t));
  }
  
  if (f.includes("сексуальная униформа")) {
    return itemTags.some(t => ["stockings", "office", "formal", "blazer", "pencil_skirt"].includes(t));
  }
  
  // "Офисный секс" (Sergey)
  if (f.includes("офисный")) {
    return itemTags.some(t => ["office", "formal", "blazer", "pencil_skirt", "blouse", "pants"].includes(t));
  }

  // "Аниме-косплей" (Kirill)
  if (f.includes("косплей") || f.includes("аниме")) {
    return itemTags.some(t => ["choker", "tennis", "pink", "crop_top", "neon"].includes(t));
  }

  // "Ролевые игры (Строгий доминант)" (Neighbor)
  if (f.includes("доминант") || f.includes("ролевые")) {
    return itemTags.some(t => ["leather", "choker", "fetish"].includes(t));
  }

  // "Эксгибиционизм" (Masha) / "Вуайеризм" (Artem, Semenych)
  if (f.includes("эксгибиционизм") || f.includes("вуайеризм")) {
    return itemTags.some(t => ["sexy", "bikini", "swimwear", "thong", "short", "crop_top"].includes(t));
  }

  return false;
}

/**
 * Gating function to determine if an outfit change is "meaningful".
 * Only if it returns true should we proceed with LLM generation for reactions.
 */
export function isMeaningfulOutfitChange(
  oldOutfit: ActiveOutfit | null | undefined,
  newOutfit: ActiveOutfit,
  character: any,
  locationId?: string
): boolean {
  if (!oldOutfit) return true; // Default to true if no old outfit to compare

  // 1. Exposure Threshold Check
  const oldExp = calculateExposure(oldOutfit);
  const newExp = calculateExposure(newOutfit);
  
  const overallDiff = Math.abs(newExp.overall - oldExp.overall);
  const torsoDiff = Math.abs(newExp.torso - oldExp.torso);
  const lowerDiff = Math.abs(newExp.lower - oldExp.lower);
  
  if (overallDiff >= 15 || torsoDiff >= 15 || lowerDiff >= 15) {
    return true;
  }

  // 2. Fetish Match Check
  const changedItems: ClothingItem[] = [];

  const compareSlot = (slot: "torso_outerwear" | "torso_underwear" | "lower_outerwear" | "lower_underwear") => {
    const oldItem = oldOutfit[slot];
    const newItem = newOutfit[slot];
    if (newItem) {
      if (!oldItem || oldItem.id !== newItem.id || oldItem.currentState !== newItem.currentState) {
        changedItems.push(newItem);
      }
    } else if (oldItem) {
      // Stripped slot
      changedItems.push(oldItem);
    }
  };

  compareSlot("torso_outerwear");
  compareSlot("torso_underwear");
  compareSlot("lower_outerwear");
  compareSlot("lower_underwear");

  // Accessories check
  const oldAccIds = (oldOutfit.accessories || []).map(a => a.id);
  const newAccs = newOutfit.accessories || [];
  for (const acc of newAccs) {
    if (!oldAccIds.includes(acc.id)) {
      changedItems.push(acc);
    }
  }

  // If there are changed items, check if any matches the character's fetishes
  if (character && character.fetishes && character.fetishes.length > 0) {
    for (const item of changedItems) {
      const tags = item.item_tags || [];
      for (const fetish of character.fetishes) {
        if (matchesFetish(tags, fetish)) {
          return true;
        }
      }
    }
  }

  // 3. Risk flags (Nudity/underwear in public, or crossing a dress code boundary)
  const isPublic = locationId && !["apartment", "garage"].includes(locationId);
  const isNakedOrUnderwearOnly = !newOutfit.torso_outerwear || !newOutfit.lower_outerwear;
  
  if (isPublic && isNakedOrUnderwearOnly) {
    const wasNakedOrUnderwearOnly = !oldOutfit.torso_outerwear || !oldOutfit.lower_outerwear;
    if (!wasNakedOrUnderwearOnly) {
      return true; // Stripped to nudity or underwear-only in public!
    }
  }

  // Check dress code boundary crossing
  if (locationId) {
    let dressCodeMax = 100;
    switch (locationId) {
      case "office": dressCodeMax = 30; break;
      case "staircase": dressCodeMax = 40; break;
      case "club": dressCodeMax = 70; break;
    }
    const oldViolated = oldExp.overall > dressCodeMax;
    const newViolated = newExp.overall > dressCodeMax;
    if (oldViolated !== newViolated) {
      return true; // Just crossed the dress code violation boundary!
    }
  }

  return false;
}

export interface OutfitRiskFlags {
  noUnderwearUnderOuter: boolean;
  highExposureInPublic: boolean;
  fetishMatchPresent: boolean;
}

export function calculateOutfitRiskFlags(
  active: ActiveOutfit,
  locationId?: string,
  character?: any
): OutfitRiskFlags {
  const hasTorsoOuter = !!active.torso_outerwear;
  const hasTorsoUnder = !!active.torso_underwear;
  const hasLowerOuter = !!active.lower_outerwear;
  const hasLowerUnder = !!active.lower_underwear;

  const noUnderwearUnderOuter = (hasTorsoOuter && !hasTorsoUnder) || (hasLowerOuter && !hasLowerUnder);

  const exposures = calculateExposure(active);
  const isPublic = locationId && !["apartment", "garage"].includes(locationId);
  const highExposureInPublic = !!(isPublic && exposures.overall > 50);

  let fetishMatchPresent = false;
  if (character && character.fetishes && character.fetishes.length > 0) {
    const tags: string[] = [];
    if (active.torso_outerwear) tags.push(...(active.torso_outerwear.item_tags || []));
    if (active.torso_underwear) tags.push(...(active.torso_underwear.item_tags || []));
    if (active.lower_outerwear) tags.push(...(active.lower_outerwear.item_tags || []));
    if (active.lower_underwear) tags.push(...(active.lower_underwear.item_tags || []));
    if (active.accessories) {
      active.accessories.forEach(acc => tags.push(...(acc.item_tags || [])));
    }

    for (const fetish of character.fetishes) {
      if (matchesFetish(tags, fetish)) {
        fetishMatchPresent = true;
        break;
      }
    }
  }

  return {
    noUnderwearUnderOuter,
    highExposureInPublic,
    fetishMatchPresent
  };
}

export function calculateRiskOutcomeProbability(corruption: number, currentShame: number): number {
  const base = 50;
  const delta = corruption - currentShame;
  const prob = base + delta * 0.45;
  return Math.max(5, Math.min(95, Math.round(prob)));
}

export interface RiskOutcomeResult {
  isPositive: boolean;
  baseShameDelta: number;
  corruptionDelta: number;
  text: string;
}

export function rollRiskOutcome(
  corruption: number,
  currentShame: number,
  flags: OutfitRiskFlags
): RiskOutcomeResult {
  const prob = calculateRiskOutcomeProbability(corruption, currentShame);
  const roll = Math.random() * 100;
  const isPositive = roll < prob;

  let baseShameDelta = 0;
  let corruptionDelta = 0;
  let text = "";

  if (isPositive) {
    baseShameDelta = -2;
    corruptionDelta = 3;
    if (flags.noUnderwearUnderOuter) {
      text = "Осознание того, что под твоей верхней одеждой нет белья, сначала заставляет сердце биться чаще, но затем сменяется чувством превосходства и уверенности. Твоя раскрепощенность растет!";
    } else if (flags.highExposureInPublic) {
      text = "Твой чрезвычайно открытый наряд привлекает взгляды в публичном месте. Вместо стыда ты чувствуешь укол сладкого триумфа и собственной привлекательности.";
    } else if (flags.fetishMatchPresent) {
      text = "Собеседник замечает пикантную деталь твоего образа, идеально совпадающую с его тайными фантазиями. Его восхищенный взгляд заставляет твое стеснение таять!";
    } else {
      text = "Тебе удается преодолеть смущение! Это вызывает прилив уверенности и легкое возбуждение, делая тебя более раскрепощенной.";
    }
  } else {
    baseShameDelta = 3;
    corruptionDelta = -1;
    if (flags.noUnderwearUnderOuter) {
      text = "Тебе кажется, что все вокруг знают о твоем секрете — отсутствии белья под одеждой. Каждое дуновение ветра или взгляд прохожего заставляют тебя съеживаться от стыда.";
    } else if (flags.highExposureInPublic) {
      text = "Внезапно ты чувствуешь себя слишком голой и незащищенной посреди публичного места. Осуждающие взгляды ранят твое самолюбие, поднимая уровень стеснения.";
    } else if (flags.fetishMatchPresent) {
      text = "Слишком явный акцент на фетишах собеседника заставляет тебя почувствовать себя неловко, словно тебя раскусили. Волна стыда накатывает на тебя.";
    } else {
      text = "Внезапная волна стыда накрывает тебя. Ты чувствуешь себя уязвимой и обещаешь себе быть скромнее.";
    }
  }

  return {
    isPositive,
    baseShameDelta,
    corruptionDelta,
    text
  };
}

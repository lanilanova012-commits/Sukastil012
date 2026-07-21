import { describe, it, expect } from "vitest";
import { safeParseJSON } from "../server/lib/gemini";
import { scalesSchema, characterSchema, messageSchema } from "../schemas/api";
import { calculateAdjustedMetrics } from "../utils/metrics";
import { Character } from "../types";
import {
  calculateCurrentShame,
  canWearItemOrState,
  calculateExposure,
  matchesFetish,
  isMeaningfulOutfitChange,
  getOutfitPromptSummary,
  calculateOutfitRiskFlags,
  calculateRiskOutcomeProbability,
  rollRiskOutcome
} from "../utils/wardrobe";

describe("safeParseJSON helper function", () => {
  it("should successfully parse a valid simple JSON string", () => {
    const jsonString = '{"key": "value", "number": 123}';
    const parsed = safeParseJSON(jsonString);
    expect(parsed).toEqual({ key: "value", number: 123 });
  });

  it("should parse a JSON string wrapped in Markdown blocks", () => {
    const wrappedJson = '```json\n{\n  "nested": {\n    "array": [1, 2, 3]\n  }\n}\n```';
    const parsed = safeParseJSON(wrappedJson);
    expect(parsed).toEqual({ nested: { array: [1, 2, 3] } });
  });

  it("should parse a JSON string wrapped in plain codeblocks", () => {
    const wrappedJson = '```{"status": "ok"}```';
    const parsed = safeParseJSON(wrappedJson);
    expect(parsed).toEqual({ status: "ok" });
  });

  it("should throw SyntaxError on broken JSON", () => {
    const brokenJson = '{"broken": ';
    expect(() => safeParseJSON(brokenJson)).toThrow(SyntaxError);
  });

  it("should return null for empty input", () => {
    expect(safeParseJSON("")).toBeNull();
  });
});

describe("Zod API Schemas validation", () => {
  describe("scalesSchema", () => {
    it("should validate a complete, valid scales payload", () => {
      const valid = {
        trust: 85,
        love: 70,
        lust: 50,
        anger: 5,
        intimacy: 40,
      };
      const result = scalesSchema.safeParse(valid);
      expect(result.success).toBe(true);
    });

    it("should reject scales with values greater than 100", () => {
      const invalid = {
        trust: 120, // out of bounds
        love: 50,
        lust: 30,
        anger: 0,
      };
      const result = scalesSchema.safeParse(invalid);
      expect(result.success).toBe(false);
    });

    it("should reject scales with negative values", () => {
      const invalid = {
        trust: 50,
        love: -10, // negative
        lust: 30,
        anger: 0,
      };
      const result = scalesSchema.safeParse(invalid);
      expect(result.success).toBe(false);
    });
  });

  describe("characterSchema", () => {
    it("should validate a valid character object", () => {
      const char = {
        id: "artem",
        name: "Артем",
        role: "Старший брат",
        group: "Семья" as const,
        personality: "Strong and protective",
        attitude: "Friendly but strict",
        scales: {
          trust: 60,
          love: 10,
          lust: 5,
          anger: 0,
        },
      };
      const result = characterSchema.safeParse(char);
      expect(result.success).toBe(true);
    });

    it("should reject a character with an invalid group value", () => {
      const invalidChar = {
        id: "artem",
        name: "Артем",
        role: "Старший брат",
        group: "RandomGroup" as any, // invalid group
        personality: "Strong",
        attitude: "Friendly",
      };
      const result = characterSchema.safeParse(invalidChar);
      expect(result.success).toBe(false);
    });
  });

  describe("messageSchema", () => {
    it("should validate a valid user message payload", () => {
      const validMessage = {
        id: "msg-001",
        role: "user" as const,
        content: "Привет!",
        timestamp: "10:30",
      };
      const result = messageSchema.safeParse(validMessage);
      expect(result.success).toBe(true);
    });

    it("should reject a message with an invalid role", () => {
      const invalidMessage = {
        id: "msg-002",
        role: "admin" as any, // invalid role
        content: "Hello",
      };
      const result = messageSchema.safeParse(invalidMessage);
      expect(result.success).toBe(false);
    });
  });
});

describe("calculateAdjustedMetrics", () => {
  const dummyChar: Character = {
    id: "max",
    name: "Макс",
    role: "Друг детства",
    group: "Друзья",
    personality: "Easy-going",
    attitude: "Warm",
    status: "В сети",
    avatarColor: "blue",
    speechStyle: "Обычный",
    initialMessage: "Привет",
    suggestedGreetings: [],
    scales: {
      trust: 50,
      love: 50,
      lust: 40,
      anger: 10,
      intimacy: 60,
    },
    ballFullness: 40,
    ejaculatedOnPhoto: 2,
    ejaculatedInside: 1,
    sexCount: 3,
  };

  it("should successfully adjust trust, love, lust scales using division by 3 rule", () => {
    const data = {
      scaleAdjustments: {
        trust: 9, // +3
        love: -6, // -2
        lust: 15, // +5
        anger: 0,
        intimacy: 12, // +4
      },
    };
    const result = calculateAdjustedMetrics(dummyChar, data);

    expect(result.scales).toEqual({
      trust: 53,
      love: 48,
      lust: 45,
      anger: 10,
      intimacy: 64,
    });
  });

  it("should cap scales between 0 and 100", () => {
    const data = {
      scaleAdjustments: {
        trust: 300, // +100
        love: -300, // -100
        lust: 0,
        anger: 0,
        intimacy: 0,
      },
    };
    const result = calculateAdjustedMetrics(dummyChar, data);

    expect(result.scales?.trust).toBe(100);
    expect(result.scales?.love).toBe(0);
  });

  it("should update dynamic status and attitude if provided", () => {
    const data = {
      dynamicStatus: "Занят",
      dynamicAttitude: "Немного сердит",
    };
    const result = calculateAdjustedMetrics(dummyChar, data);

    expect(result.status).toBe("Занят");
    expect(result.attitude).toBe("Немного сердит");
  });

  it("should update ballFullness directly if present in payload", () => {
    const data = {
      ballFullness: 85,
    };
    const result = calculateAdjustedMetrics(dummyChar, data);

    expect(result.ballFullness).toBe(85);
  });

  it("should apply fallback increment to ballFullness based on character id if fallback is enabled", () => {
    const data = {};
    const result = calculateAdjustedMetrics(dummyChar, data, true);

    // Max increment should be 4 (from 40 to 44)
    expect(result.ballFullness).toBe(44);
  });

  it("should update ejaculation adjustments and sexCount accurately", () => {
    const data = {
      ejaculatedOnPhotoAdjustment: 5,
      ejaculatedInsideAdjustment: 10,
      ejaculatedVaginaAdjustment: 1,
      ejaculatedAnusAdjustment: 2,
      ejaculatedMouthAdjustment: 3,
      sexCountIncrement: 2,
    };
    const result = calculateAdjustedMetrics(dummyChar, data);

    expect(result.ejaculatedOnPhoto).toBe(7);
    expect(result.ejaculatedInside).toBe(11);
    expect(result.ejaculatedVagina).toBe(1);
    expect(result.ejaculatedAnus).toBe(2);
    expect(result.ejaculatedMouth).toBe(3);
    expect(result.sexCount).toBe(5);
  });
});

describe("Wardrobe utility functions", () => {
  const mockBra = {
    id: "lace_bra_black",
    name: "Черный кружевной бюстгальтер",
    type: "torso_underwear",
    zone: "torso" as const,
    layer: "underwear" as const,
    description: "test",
    base_exposure: 75,
    item_tags: ["bra", "lace", "black", "sexy", "lingerie", "lace_lingerie"],
    currentState: "closed"
  };

  const mockPanties = {
    id: "lace_panties_black",
    name: "Черные кружевные трусики-стринги",
    type: "lower_underwear",
    zone: "lower" as const,
    layer: "underwear" as const,
    description: "test",
    base_exposure: 80,
    item_tags: ["panties", "lace", "black", "sexy", "lingerie", "thong"],
    currentState: "closed"
  };

  const mockBlouse = {
    id: "white_blouse",
    name: "Белая офисная блузка",
    type: "torso_outerwear",
    zone: "torso" as const,
    layer: "outerwear" as const,
    description: "test",
    base_exposure: 15,
    item_tags: ["blouse", "white", "cotton", "office", "formal"],
    states: [
      { value: "closed", label: "Полностью застегнута", exposure_modifier: 0.0, boldness_required: 0 },
      { value: "half_open", label: "Приоткрыто декольте", exposure_modifier: 0.35, boldness_required: 15 },
      { value: "fully_open", label: "Распахнута полностью", exposure_modifier: 0.85, boldness_required: 50 }
    ],
    currentState: "closed"
  };

  const mockSkirt = {
    id: "pencil_skirt",
    name: "Строгая юбка-карандаш",
    type: "lower_outerwear",
    zone: "lower" as const,
    layer: "outerwear" as const,
    description: "test",
    base_exposure: 25,
    item_tags: ["skirt", "black", "pencil_skirt", "office", "formal"],
    currentState: "closed"
  };

  const mockAccessoryGlasses = {
    id: "thin_glasses",
    name: "Очки",
    type: "accessory",
    zone: "torso" as const,
    layer: "naked" as const,
    description: "test",
    base_exposure: 0,
    item_tags: ["glasses", "accessory", "smart", "office"],
    coverage_zone: "head",
    social_signal: "smart",
    currentState: "closed"
  };

  const mockAccessoryStockings = {
    id: "lace_stockings",
    name: "Черные кружевные чулки",
    type: "accessory",
    zone: "lower" as const,
    layer: "naked" as const,
    description: "test",
    base_exposure: 0,
    item_tags: ["stockings", "black", "lace", "fetish", "sexy"],
    coverage_zone: "legs",
    social_signal: "sexy",
    currentState: "closed"
  };

  describe("calculateCurrentShame", () => {
    it("should calculate baseline shame", () => {
      // baseShame: 50, corruption: 20
      // 50 - 20 * 0.4 = 42
      const result = calculateCurrentShame(50, 20);
      expect(result).toBe(42);
    });

    it("should respect location modifiers", () => {
      // baseShame: 50, corruption: 20, locationId: apartment
      // 42 - 25 = 17
      const result = calculateCurrentShame(50, 20, "apartment");
      expect(result).toBe(17);
    });

    it("should respect familiarity modifiers", () => {
      // baseShame: 50, corruption: 20, locationId: apartment, characterId: max
      // 17 - 25 = -8 -> clamped to 0
      const result = calculateCurrentShame(50, 20, "apartment", "max");
      expect(result).toBe(0);
    });

    it("should clamp values between 0 and 100", () => {
      const veryLowShame = calculateCurrentShame(10, 80, "apartment", "max");
      expect(veryLowShame).toBe(0);

      const veryHighShame = calculateCurrentShame(95, 0, "staircase");
      // 95 - 0 - (-15) = 110 -> clamped to 100
      expect(veryHighShame).toBe(100);
    });
  });

  describe("canWearItemOrState", () => {
    it("should return true when capability is greater than or equal to boldness required", () => {
      // capability = 50 - 15 = 35 >= 30 -> true
      expect(canWearItemOrState(30, 50, 15)).toBe(true);
      // capability = 50 - 20 = 30 >= 30 -> true
      expect(canWearItemOrState(30, 50, 20)).toBe(true);
    });

    it("should return false when capability is less than boldness required", () => {
      // capability = 50 - 25 = 25 < 30 -> false
      expect(canWearItemOrState(30, 50, 25)).toBe(false);
    });
  });

  describe("calculateExposure", () => {
    it("should calculate exposure for naked heroine", () => {
      const active: any = {
        torso_outerwear: null,
        torso_underwear: null,
        lower_outerwear: null,
        lower_underwear: null,
        accessories: []
      };
      const result = calculateExposure(active);
      expect(result).toEqual({ torso: 100, lower: 100, overall: 100 });
    });

    it("should calculate exposure for underwear only", () => {
      const active: any = {
        torso_outerwear: null,
        torso_underwear: mockBra,
        lower_outerwear: null,
        lower_underwear: mockPanties,
        accessories: []
      };
      const result = calculateExposure(active);
      expect(result).toEqual({ torso: 75, lower: 80, overall: 78 });
    });

    it("should calculate exposure with closed outerwear", () => {
      const active: any = {
        torso_outerwear: { ...mockBlouse, currentState: "closed" },
        torso_underwear: mockBra,
        lower_outerwear: mockSkirt,
        lower_underwear: mockPanties,
        accessories: []
      };
      const result = calculateExposure(active);
      // torso: 15 + (75-15)*0 = 15
      // lower: 25 + (80-25)*0 = 25
      expect(result).toEqual({ torso: 15, lower: 25, overall: 20 });
    });

    it("should calculate exposure with half_open outerwear", () => {
      const active: any = {
        torso_outerwear: { ...mockBlouse, currentState: "half_open" },
        torso_underwear: mockBra,
        lower_outerwear: mockSkirt,
        lower_underwear: mockPanties,
        accessories: []
      };
      const result = calculateExposure(active);
      // torso: 15 + (75-15)*0.35 = 15 + 21 = 36
      expect(result.torso).toBe(36);
    });

    it("should apply accessory modifiers to reduce exposure", () => {
      const active: any = {
        torso_outerwear: null,
        torso_underwear: mockBra,
        lower_outerwear: null,
        lower_underwear: mockPanties,
        accessories: [mockAccessoryStockings] // legs reduction: -15
      };
      const result = calculateExposure(active);
      // torso remains 75
      // lower: 80 - 15 = 65
      // overall: (75 + 65) / 2 = 70
      expect(result).toEqual({ torso: 75, lower: 65, overall: 70 });
    });
  });

  describe("matchesFetish", () => {
    it("should match lingerie fetishes", () => {
      expect(matchesFetish(["lace_lingerie"], "Красивое бельё")).toBe(true);
      expect(matchesFetish(["bra"], "белье")).toBe(true);
      expect(matchesFetish(["jeans"], "белье")).toBe(false);
    });

    it("should match stockings/tights", () => {
      expect(matchesFetish(["stockings"], "Чулки / Колготки")).toBe(true);
      expect(matchesFetish(["tights"], "Колготки / Сексуальная униформа")).toBe(true);
      expect(matchesFetish(["skirt"], "Чулки")).toBe(false);
    });

    it("should match office style", () => {
      expect(matchesFetish(["blazer"], "Офисный секс")).toBe(true);
      expect(matchesFetish(["skirt"], "Офисный")).toBe(false);
    });

    it("should match cosplay/anime", () => {
      expect(matchesFetish(["pink"], "Аниме-косплей")).toBe(true);
      expect(matchesFetish(["jeans"], "аниме")).toBe(false);
    });

    it("should match leather/dominance", () => {
      expect(matchesFetish(["leather"], "Ролевые игры (Строгий доминант)")).toBe(true);
    });

    it("should match exhibitionism/voyeurism", () => {
      expect(matchesFetish(["bikini"], "Эксгибиционизм")).toBe(true);
      expect(matchesFetish(["swimwear"], "Вуайеризм")).toBe(true);
    });
  });

  describe("isMeaningfulOutfitChange", () => {
    const baseOutfit: any = {
      torso_outerwear: { ...mockBlouse, currentState: "closed" },
      torso_underwear: mockBra,
      lower_outerwear: mockSkirt,
      lower_underwear: mockPanties,
      accessories: []
    };

    it("should return true when there is no old outfit to compare", () => {
      expect(isMeaningfulOutfitChange(null, baseOutfit, {})).toBe(true);
    });

    it("should return true when exposure difference is >= 15%", () => {
      // Changed to half_open: torso exposure goes from 15 to 36 (diff 21)
      const newOutfit = {
        ...baseOutfit,
        torso_outerwear: { ...mockBlouse, currentState: "half_open" }
      };
      expect(isMeaningfulOutfitChange(baseOutfit, newOutfit, {})).toBe(true);
    });

    it("should return false when changes are negligible", () => {
      // No change
      expect(isMeaningfulOutfitChange(baseOutfit, baseOutfit, {})).toBe(false);
    });

    it("should return true when a changed item matches character's fetish", () => {
      const outfitWithStockings = {
        ...baseOutfit,
        accessories: [mockAccessoryStockings]
      };
      // stocks matches "Чулки" fetish
      const character = { fetishes: ["Чулки / Колготки"] };
      expect(isMeaningfulOutfitChange(baseOutfit, outfitWithStockings, character)).toBe(true);
    });

    it("should return true when crossing dress code violation boundary", () => {
      // Dress code office is overall exposure max 30.
      // Base outfit has overall exposure 20.
      // More exposed outfit has torso 75, lower 25 -> overall 50.
      const exposedOutfit = {
        ...baseOutfit,
        torso_outerwear: null // expose torso to 75
      };
      expect(isMeaningfulOutfitChange(baseOutfit, exposedOutfit, {}, "office")).toBe(true);
    });
  });

  describe("getOutfitPromptSummary", () => {
    it("should produce formatted string reflecting layers", () => {
      const active: any = {
        torso_outerwear: { ...mockBlouse, currentState: "closed" },
        torso_underwear: mockBra,
        lower_outerwear: mockSkirt,
        lower_underwear: mockPanties,
        accessories: []
      };
      const summary = getOutfitPromptSummary(active);
      expect(summary).toContain("верх: Белая офисная блузка (полностью застегнута)");
      expect(summary).toContain("под верхом: Черный кружевной бюстгальтер");
      expect(summary).toContain("низ: Строгая юбка-карандаш");
      expect(summary).toContain("под низом: Черные кружевные трусики-стринги");
    });
  });

  describe("calculateOutfitRiskFlags", () => {
    it("should detect no underwear under outer correctly", () => {
      const active: any = {
        torso_outerwear: mockBlouse,
        torso_underwear: null, // outer but no under
        lower_outerwear: mockSkirt,
        lower_underwear: mockPanties,
        accessories: []
      };
      const flags = calculateOutfitRiskFlags(active);
      expect(flags.noUnderwearUnderOuter).toBe(true);
    });

    it("should detect high exposure in public", () => {
      const active: any = {
        torso_outerwear: null,
        torso_underwear: null,
        lower_outerwear: mockSkirt,
        lower_underwear: mockPanties,
        accessories: []
      };
      // overall exposure will be > 50 because torso is fully naked
      const flags = calculateOutfitRiskFlags(active, "office");
      expect(flags.highExposureInPublic).toBe(true);
    });

    it("should detect fetish match correctly", () => {
      const active: any = {
        torso_outerwear: null,
        torso_underwear: null,
        lower_outerwear: null,
        lower_underwear: null,
        accessories: [{ id: "socks", item_tags: ["stockings"] }]
      };
      const character = { fetishes: ["Чулки / Колготки"] };
      const flags = calculateOutfitRiskFlags(active, "apartment", character);
      expect(flags.fetishMatchPresent).toBe(true);
    });
  });

  describe("calculateRiskOutcomeProbability", () => {
    it("should return high probability when corruption is high and shame is low", () => {
      const prob = calculateRiskOutcomeProbability(90, 10);
      expect(prob).toBeGreaterThan(70);
    });

    it("should return low probability when corruption is low and shame is high", () => {
      const prob = calculateRiskOutcomeProbability(10, 90);
      expect(prob).toBeLessThan(30);
    });

    it("should clamp between 5 and 95", () => {
      const prob1 = calculateRiskOutcomeProbability(100, 0);
      expect(prob1).toBe(95);
      const prob2 = calculateRiskOutcomeProbability(0, 100);
      expect(prob2).toBe(5);
    });
  });

  describe("rollRiskOutcome", () => {
    it("should return changes for positive and negative outcomes", () => {
      const result = rollRiskOutcome(50, 50, { noUnderwearUnderOuter: true, highExposureInPublic: false, fetishMatchPresent: false });
      expect(result.text).toBeDefined();
      if (result.isPositive) {
        expect(result.baseShameDelta).toBe(-2);
        expect(result.corruptionDelta).toBe(3);
      } else {
        expect(result.baseShameDelta).toBe(3);
        expect(result.corruptionDelta).toBe(-1);
      }
    });
  });
});

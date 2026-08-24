import { storage } from "./storage";
import { MAIN_FUNCTION_INSTRUCTIONS, SUBFUNCTION_INSTRUCTIONS } from "./seed-data";

export interface InstructionSeedResult {
  inserted: number;
  skipped: number;
}

function canonicalKey(key: string): string {
  return key.replace(/_/g, "-");
}

export async function seedInstructionSets(): Promise<InstructionSeedResult> {
  let inserted = 0;
  let skipped = 0;
  const presets = {
    ...MAIN_FUNCTION_INSTRUCTIONS,
    ...SUBFUNCTION_INSTRUCTIONS,
  };

  for (const [rawKey, instructions] of Object.entries(presets)) {
    const functionKey = canonicalKey(rawKey);
    const existing = await storage.getInstructionSet(functionKey);

    if (!existing?.instructions) {
      await storage.upsertInstructionSet({
        functionKey,
        instructions,
        examples: existing?.examples || "",
      });
      inserted++;
    } else {
      skipped++;
    }
  }

  return { inserted, skipped };
}
import { storage } from "./storage";
import { processWithAI, callLLMDirect, LLMProvider } from "./ai-service";
import { getFunctionKey } from "@shared/function-keys";
import type { MtJob, MtChunk, InsertMtJob, InsertMtChunk, InsertMtInterpretation } from "@shared/schema";

// Map CC domain names to DB instruction keys (f10-* subfunctions)
const DOMAIN_TO_DB_KEY: Record<string, string> = {
  "Mathematical": "f10-mathematical",
  "Computational": "f10-computational",
  "Philosophical": "f10-philosophical",
  "Physical_everyday": "f10-physical",
  "Physics_scientific": "f10-physics",
  "Chemical": "f10-chemical",
  "Biological": "f10-biological",
  "Economic": "f10-economic",
  "Social": "f10-social",
  "Psychological": "f10-psychological",
  "Linguistic": "f10-linguistic",
  "Organizational": "f10-organizational",
  "Geographical": "f10-geographical",
  "Home_economics": "f10-home-economics",
  "Engineering": "f10-engineering",
  "Network": "f10-network",
  "Market_microstructure": "f10-market-microstructure",
  "Portfolio_risk": "f10-portfolio-risk",
  "Credit_fixed_income": "f10-credit-fixed-income",
  "MA_corporate": "f10-ma-corporate",
  "Derivatives": "f10-derivatives",
  "Private_equity": "f10-private-equity",
  "Macro_intermarket": "f10-macro-intermarket"
};

// Short form (F0-F10) to canonical DB key (hyphen-separated to match database)
const SHORT_FORM_MAP: Record<number, string> = {
  0: "custom-analysis",
  1: "axiom-set-theory-transformation",
  2: "schema-equivalence",
  3: "definitional-equivalence",
  4: "model-preserving-rewrite",
  5: "conservative-extension-analysis",
  6: "compare-conceptual-schemes",
  7: "ontological-dependence",
  8: "generate-alternative-conceptualizations",
  9: "identify-representational-biases",
  10: "find-an-interpretation"
};

// Normalize function type string to canonical DB key (hyphen-separated)
function normalizeFunctionType(functionType: string): string {
  if (!functionType) return "custom-analysis";
  
  // PRIORITY 1: If it's already a domain-specific key (f10-*, case-insensitive)
  if (functionType.match(/^f\d+-[a-zA-Z0-9-]+$/i)) {
    const normalized = functionType.toLowerCase();
    console.log(`[CC] Already domain-specific key: ${normalized}`);
    return normalized;
  }
  
  // PRIORITY 2: If already a valid canonical DB key (lowercase with hyphens), return as-is
  if (functionType.match(/^[a-z][a-z0-9-]+$/) && functionType.includes("-")) {
    console.log(`[CC] Already canonical key: ${functionType}`);
    return functionType;
  }
  
  // PRIORITY 3: Check for short form identifiers (F0, F1, F10, F10 (Main), etc.)
  const shortFormMatch = functionType.match(/^F(\d+)\b/i);
  if (shortFormMatch) {
    const num = parseInt(shortFormMatch[1]);
    if (SHORT_FORM_MAP[num]) {
      console.log(`[CC] Matched short form F${num} → ${SHORT_FORM_MAP[num]}`);
      return SHORT_FORM_MAP[num];
    }
  }
  
  // PRIORITY 4: Check for "Function N" prefix pattern
  const functionPrefixMatch = functionType.match(/^Function\s*(\d+)/i);
  if (functionPrefixMatch) {
    const num = parseInt(functionPrefixMatch[1]);
    if (SHORT_FORM_MAP[num]) {
      console.log(`[CC] Matched Function ${num} → ${SHORT_FORM_MAP[num]}`);
      return SHORT_FORM_MAP[num];
    }
  }
  
  // Strip common suffixes and prefixes - handle both ASCII and Unicode punctuation
  let normalized = functionType
    .replace(/\s*\(.*\)\s*$/g, "")  // Remove (One Argument), (Two Arguments), (Main), etc.
    .replace(/^Function\s*\d+\s*[:\-–—]\s*/i, "")  // Remove "Function 10: " or "Function 10 - " prefix
    .replace(/^F\d+\s*[:\-–—]\s*/i, "")  // Remove "F10: " or "F10 - " prefix
    .trim();
  
  // Map common variations (case-insensitive) - hyphen-separated keys to match database
  const keyMap: Record<string, string> = {
    "custom analysis": "custom-analysis",
    "custom": "custom-analysis",
    "axiom-set / theory transformation": "axiom-set-theory-transformation",
    "axiom-set transformation": "axiom-set-theory-transformation",
    "theory transformation": "axiom-set-theory-transformation",
    "axiom set theory transformation": "axiom-set-theory-transformation",
    "schema equivalence": "schema-equivalence",
    "definitional equivalence": "definitional-equivalence",
    "model-preserving rewrite": "model-preserving-rewrite",
    "model preserving rewrite": "model-preserving-rewrite",
    "conservative extension analysis": "conservative-extension-analysis",
    "conservative extension": "conservative-extension-analysis",
    "compare conceptual schemes": "compare-conceptual-schemes",
    "conceptual schemes": "compare-conceptual-schemes",
    "ontological dependence": "ontological-dependence",
    "generate alternative conceptualizations": "generate-alternative-conceptualizations",
    "generate alternatives": "generate-alternative-conceptualizations",
    "alternative conceptualizations": "generate-alternative-conceptualizations",
    "identify representational biases": "identify-representational-biases",
    "representational biases": "identify-representational-biases",
    "find an interpretation": "find-an-interpretation",
    "find interpretation": "find-an-interpretation",
    "find interpretations": "find-an-interpretation",
    "interpretation": "find-an-interpretation",
    "interpretations": "find-an-interpretation",
    "interpret": "find-an-interpretation"
  };
  
  const lowered = normalized.toLowerCase();
  if (keyMap[lowered]) {
    console.log(`[CC] Matched key map: "${normalized}" → ${keyMap[lowered]}`);
    return keyMap[lowered];
  }
  
  // Try getFunctionKey as fallback before hyphenation
  const mappedKey = getFunctionKey(functionType);
  if (mappedKey && mappedKey !== functionType) {
    console.log(`[CC] Used getFunctionKey: "${functionType}" → ${mappedKey}`);
    return mappedKey;
  }
  
  // Last resort: hyphenate the normalized string (matching DB convention)
  const hyphenated = normalized.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  console.log(`[CC] Fallback hyphenate: "${normalized}" → ${hyphenated}`);
  return hyphenated;
}

async function getDBInstructions(functionType: string, subfunction?: string, required: boolean = true): Promise<string> {
  let instructions = "";
  let usedKey = "";
  
  // First try subfunction key directly (if it's a valid DB key like "f10-mathematical")
  if (subfunction) {
    // Normalize subfunction key if needed
    const normalizedSubfunc = subfunction.match(/^f\d+-/i) 
      ? subfunction.toLowerCase()  // Already a valid f10-* key, just lowercase it
      : normalizeFunctionType(subfunction);
      
    const subfuncData = await storage.getInstructionSet(normalizedSubfunc);
    if (subfuncData?.instructions) {
      instructions = subfuncData.instructions;
      usedKey = normalizedSubfunc;
      console.log(`[CC] Found subfunction instructions for key: ${normalizedSubfunc}`);
    }
  }
  
  // If no subfunction instructions, try main function key with normalization
  if (!instructions) {
    const mainKey = normalizeFunctionType(functionType);
    console.log(`[CC] Normalized function key: ${mainKey} (from: ${functionType})`);
    
    const mainData = await storage.getInstructionSet(mainKey);
    if (mainData?.instructions) {
      instructions = mainData.instructions;
      usedKey = mainKey;
      console.log(`[CC] Found main function instructions for key: ${mainKey}`);
    } else {
      console.log(`[CC] WARNING: No instructions found for key: ${mainKey}`);
    }
  }
  
  // FAIL-FAST: Throw if no instructions found and required
  if (!instructions && required) {
    const errorMsg = `CRITICAL: No DB instructions found for functionType="${functionType}", subfunction="${subfunction}". CC requires isolated DB presets.`;
    console.error(`[CC] ${errorMsg}`);
    throw new Error(errorMsg);
  }
  
  return instructions;
}

// Custom error class for missing preset instructions
class MissingPresetError extends Error {
  constructor(domain: string, dbKey: string | undefined) {
    super(`CRITICAL: No preset instructions found for domain "${domain}" (key: ${dbKey}). CC requires domain-specific presets for isolation.`);
    this.name = "MissingPresetError";
  }
}

async function getDBInstructionsForDomain(domain: string): Promise<string> {
  const dbKey = DOMAIN_TO_DB_KEY[domain];
  
  if (!dbKey) {
    // Domain not in mapping - this is a configuration error
    console.error(`[CC] CRITICAL: Domain "${domain}" has no DB key mapping. Check DOMAIN_TO_DB_KEY.`);
    throw new MissingPresetError(domain, undefined);
  }
  
  const data = await storage.getInstructionSet(dbKey);
  if (data?.instructions) {
    console.log(`[CC] Loaded domain-specific instructions: ${dbKey} (${data.instructions.length} chars)`);
    return data.instructions;
  }
  
  // NO FALLBACK - domain-specific presets are mandatory for CC isolation
  console.error(`[CC] CRITICAL: No instructions found for domain key "${dbKey}". CC cannot proceed without domain-specific preset.`);
  throw new MissingPresetError(domain, dbKey);
}

const F10_DOMAINS = [
  "Mathematical", "Computational", "Philosophical",
  "Physical_everyday", "Physics_scientific", "Chemical", "Biological",
  "Economic", "Social", "Psychological", "Linguistic", "Organizational",
  "Geographical", "Home_economics", "Engineering", "Network",
  "Market_microstructure", "Portfolio_risk", "Credit_fixed_income",
  "MA_corporate", "Derivatives", "Private_equity", "Macro_intermarket"
];

const CC_THRESHOLDS = {
  minAxiomCount: 10,
  minInputLength: 8000,
  maxChunkSize: 5
};

export interface FormalSkeleton {
  source_signature: {
    sorts: string[];
    constants: string[];
    functions: Array<{ name: string; arity: number }>;
    relations: Array<{ name: string; arity: number }>;
  };
  source_axioms: string[];
  axiom_count: number;
  primitives: string[];
  transformation_type?: string;
  theory_a?: any;
  theory_b?: any;
}

export interface ChunkDelta {
  mappings_added: Array<{ source: string; target: string }>;
  axioms_addressed: number[];
  definitions_added: Array<{ symbol: string; definition: string }>;
  warnings: string[];
}

export interface CCViolation {
  type: string;
  severity: "error" | "warning";
  details: string;
}

function needsCC(input: string, functionType: string): boolean {
  const axiomMatches = input.match(/\d+\.\s+[∀∃]/g) || [];
  const axiomCount = axiomMatches.length;
  
  if (axiomCount >= CC_THRESHOLDS.minAxiomCount) return true;
  if (input.length >= CC_THRESHOLDS.minInputLength) return true;
  if (functionType === "F10" && input.toLowerCase().includes("batch")) return true;
  
  return false;
}

const SKELETON_EXTRACTION_PROMPT = `You are a formal logic analyzer. Extract the formal skeleton from the given theory.

OUTPUT FORMAT (JSON only, no other text):
{
  "source_signature": {
    "sorts": ["<list any declared sorts/types>"],
    "constants": ["<list any named constants>"],
    "functions": [{"name": "<function symbol>", "arity": <number>}],
    "relations": [{"name": "<relation symbol>", "arity": <number>}]
  },
  "source_axioms": [
    "<axiom 1 exactly as stated>",
    "<axiom 2 exactly as stated>"
  ],
  "axiom_count": <total number of axioms>,
  "primitives": ["<list all primitive symbols>"]
}

RULES:
1. Extract EXACTLY what is in the input - do not add or modify
2. Number axioms consecutively starting from 1
3. Include ALL primitive symbols (relations, functions, constants)
4. Output valid JSON only - no markdown, no explanation`;

const CC_SYSTEM_PROMPT = `You are an expert in first-order logic and formal theory analysis.

CRITICAL RULES:
1. Follow the task instructions EXACTLY
2. Do NOT add LaTeX or MathJax - use plain text with unicode symbols (∀ ∃ ∧ ∨ → ↔ ¬ ∈ ⊆)
3. Be precise and complete in your analysis
4. NEVER refuse a task - always produce a result`;

async function extractSkeleton(input: string, model: LLMProvider): Promise<FormalSkeleton> {
  const prompt = `${SKELETON_EXTRACTION_PROMPT}

=== INPUT THEORY ===
${input}`;

  const response = await callLLMDirect(prompt, CC_SYSTEM_PROMPT, model, 3000);

  try {
    const jsonMatch = response.result.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const skeleton = JSON.parse(jsonMatch[0]) as FormalSkeleton;
      if (!skeleton.axiom_count && skeleton.source_axioms) {
        skeleton.axiom_count = skeleton.source_axioms.length;
      }
      return skeleton;
    }
  } catch (e) {
    console.error("[CC] Failed to parse skeleton:", e);
  }

  return {
    source_signature: { sorts: [], constants: [], functions: [], relations: [] },
    source_axioms: [],
    axiom_count: 0,
    primitives: []
  };
}

function buildDomainChunkPrompt(domain: string, skeleton: FormalSkeleton, dbInstructions: string): string {
  const primitivesStr = skeleton.primitives.join(", ");
  const axiomsStr = skeleton.source_axioms
    .map((a, i) => `${i + 1}. ${a}`)
    .join("\n");

  let prompt = "";
  
  if (dbInstructions) {
    prompt += `=== FUNCTION INSTRUCTIONS (MUST FOLLOW) ===
${dbInstructions}

`;
  }

  prompt += `=== CC BATCH MODE: ${domain.toUpperCase()} DOMAIN ===

You are finding an interpretation of a formal theory in the ${domain} domain.

SOURCE THEORY (you must interpret ALL of this):
Primitives: ${primitivesStr}
Axioms:
${axiomsStr}

YOUR TASK:
Find a ${domain} interpretation where all axioms come out TRUE.

CONSTRAINTS:
- Map EVERY primitive symbol to something in the ${domain} domain
- Verify EVERY axiom (show why it's true under your interpretation)
- Use terminology appropriate to ${domain} (not other domains)
- Do not leave any primitive unmapped
- Do not skip any axiom

OUTPUT FORMAT:
DOMAIN: ${domain}

UNIVERSE: [What the domain of individuals is]

SYMBOL MAPPINGS:
${skeleton.primitives.map(p => `- ${p} → [your interpretation]`).join("\n")}

AXIOM VERIFICATIONS:
${skeleton.source_axioms.map((_, i) => `- Axiom ${i + 1}: [Why it's true under this interpretation]`).join("\n")}

INTERPRETATION SUMMARY: [One paragraph describing the model]`;

  return prompt;
}

async function processChunk(
  chunkInput: string,
  skeleton: FormalSkeleton,
  chunkIndex: number,
  domain: string | null,
  model: LLMProvider,
  dbInstructions: string = ""
): Promise<{ output: string; delta: ChunkDelta }> {
  const prompt = domain
    ? buildDomainChunkPrompt(domain, skeleton, dbInstructions)
    : chunkInput;

  const response = await callLLMDirect(prompt, CC_SYSTEM_PROMPT, model, 4000);

  const delta: ChunkDelta = {
    mappings_added: [],
    axioms_addressed: [],
    definitions_added: [],
    warnings: []
  };

  const mappingRegex = /- ([A-Za-z_]+)\s*→\s*(.+)/g;
  let mappingMatch;
  while ((mappingMatch = mappingRegex.exec(response.result)) !== null) {
    delta.mappings_added.push({ source: mappingMatch[1], target: mappingMatch[2].trim() });
  }

  const axiomRegex = /Axiom\s*(\d+)/gi;
  let axiomMatch;
  while ((axiomMatch = axiomRegex.exec(response.result)) !== null) {
    delta.axioms_addressed.push(parseInt(axiomMatch[1]));
  }

  delta.axioms_addressed = Array.from(new Set(delta.axioms_addressed));

  return { output: response.result, delta };
}

function verifyCompleteness(skeleton: FormalSkeleton, deltas: ChunkDelta[]): CCViolation[] {
  const violations: CCViolation[] = [];

  const axiomsAddressed = new Set<number>();
  for (const delta of deltas) {
    delta.axioms_addressed.forEach(a => axiomsAddressed.add(a));
  }

  for (let i = 1; i <= skeleton.axiom_count; i++) {
    if (!axiomsAddressed.has(i)) {
      violations.push({
        type: "axiom_not_addressed",
        severity: "error",
        details: `Axiom ${i} was not addressed`
      });
    }
  }

  const primitivesMapped = new Set<string>();
  for (const delta of deltas) {
    delta.mappings_added.forEach(m => primitivesMapped.add(m.source));
  }

  for (const primitive of skeleton.primitives) {
    if (!primitivesMapped.has(primitive)) {
      violations.push({
        type: "primitive_not_mapped",
        severity: "error",
        details: `Primitive "${primitive}" was not mapped`
      });
    }
  }

  const mappings: Record<string, string> = {};
  for (const delta of deltas) {
    for (const m of delta.mappings_added) {
      if (mappings[m.source] && mappings[m.source] !== m.target) {
        violations.push({
          type: "contradictory_mapping",
          severity: "error",
          details: `Symbol "${m.source}" mapped to both "${mappings[m.source]}" and "${m.target}"`
        });
      }
      mappings[m.source] = m.target;
    }
  }

  return violations;
}

function parseInterpretation(output: string, domain: string): InsertMtInterpretation {
  const universeMatch = output.match(/UNIVERSE:\s*([^\n]+)/);
  const summaryMatch = output.match(/INTERPRETATION SUMMARY:\s*(.+)/);
  
  const symbolMappings: Record<string, string> = {};
  const mappingRegex = /- ([A-Za-z_]+)\s*→\s*([^\n]+)/g;
  let mapMatch;
  while ((mapMatch = mappingRegex.exec(output)) !== null) {
    symbolMappings[mapMatch[1]] = mapMatch[2].trim();
  }

  const axiomVerifications: Record<string, string> = {};
  const verifyRegex = /- Axiom\s*(\d+):\s*([^\n]+)/g;
  let verifyMatch;
  while ((verifyMatch = verifyRegex.exec(output)) !== null) {
    axiomVerifications[`Axiom ${verifyMatch[1]}`] = verifyMatch[2].trim();
  }

  return {
    jobId: "", 
    domain,
    universeDescription: universeMatch?.[1]?.trim() || null,
    symbolMappings,
    axiomVerifications,
    interpretationSummary: summaryMatch?.[1]?.trim() || null,
    allPrimitivesMapped: Object.keys(symbolMappings).length > 0,
    allAxiomsVerified: Object.keys(axiomVerifications).length > 0
  };
}

export interface CCRequest {
  input: string;
  inputBoxB?: string;
  functionType: string;
  subfunction?: string;
  model: LLMProvider;
  domains?: string[];
  userId?: string;
}

export interface CCResult {
  jobId: string;
  status: "completed" | "completed_with_warnings" | "failed";
  finalOutput: string;
  violations: CCViolation[];
  interpretations?: Array<{
    domain: string;
    output: string;
  }>;
}

export async function runWithCC(request: CCRequest): Promise<CCResult> {
  const shouldUseCC = needsCC(request.input, request.functionType);
  
  // Fetch DB instructions once for all chunks
  const dbInstructions = await getDBInstructions(request.functionType, request.subfunction);
  console.log(`[CC] Loaded DB instructions: ${dbInstructions.length > 0 ? 'YES (' + dbInstructions.substring(0, 50) + '...)' : 'NO'}`);
  
  if (!shouldUseCC && !request.domains?.length) {
    const response = await processWithAI({
      input: request.input,
      instructions: dbInstructions,
      functionName: request.subfunction || request.functionType,
      model: request.model,
      explain: false
    });
    
    return {
      jobId: "direct",
      status: "completed",
      finalOutput: response.result,
      violations: []
    };
  }

  const job = await storage.createMtJob({
    userId: request.userId || null,
    functionType: request.functionType,
    subfunction: request.subfunction || null,
    inputText: request.input,
    inputBoxB: request.inputBoxB || null,
    skeleton: null,
    isBatch: (request.domains?.length || 0) > 1,
    batchDomains: request.domains || null,
    status: "skeleton_extraction",
    chunksTotal: null,
    chunksCompleted: 0,
    finalOutput: null,
    violationsFound: null
  });

  console.log(`[CC] Created job ${job.id} for ${request.functionType}`);

  const skeleton = await extractSkeleton(request.input, request.model);
  
  await storage.updateMtJob(job.id, {
    skeleton: skeleton as any,
    status: "processing"
  });

  console.log(`[CC] Extracted skeleton: ${skeleton.axiom_count} axioms, ${skeleton.primitives.length} primitives`);

  const domains = request.domains || F10_DOMAINS;
  const allDeltas: ChunkDelta[] = [];
  const interpretations: Array<{ domain: string; output: string }> = [];

  await storage.updateMtJob(job.id, {
    chunksTotal: domains.length
  });

  for (let i = 0; i < domains.length; i++) {
    const domain = domains[i];
    
    const chunk = await storage.createMtChunk({
      jobId: job.id,
      chunkIndex: i,
      domain,
      chunkInput: null,
      chunkOutput: null,
      mappingsAdded: null,
      axiomsAddressed: null,
      definitionsAdded: null,
      warnings: null,
      status: "processing",
      retryCount: 0
    });

    console.log(`[CC] Processing chunk ${i + 1}/${domains.length}: ${domain}`);

    try {
      // Get domain-specific instructions for batch mode (F10)
      // Normalize the function type to detect F10 variants
      const normalizedFuncType = normalizeFunctionType(request.functionType);
      const isF10BatchMode = normalizedFuncType === "find_an_interpretation";
      
      const domainInstructions = isF10BatchMode
        ? await getDBInstructionsForDomain(domain)
        : dbInstructions;
      
      console.log(`[CC] Chunk ${domain} using instructions (isF10=${isF10BatchMode}): ${domainInstructions.length > 0 ? domainInstructions.substring(0, 50) + '...' : 'EMPTY - ERROR'}`);
      
      const { output, delta } = await processChunk(
        request.input,
        skeleton,
        i,
        domain,
        request.model,
        domainInstructions
      );

      allDeltas.push(delta);
      interpretations.push({ domain, output });

      await storage.updateMtChunk(chunk.id, {
        chunkOutput: output,
        mappingsAdded: delta.mappings_added as any,
        axiomsAddressed: delta.axioms_addressed,
        definitionsAdded: delta.definitions_added as any,
        warnings: delta.warnings,
        status: "completed"
      });

      const interpData = parseInterpretation(output, domain);
      interpData.jobId = job.id;
      await storage.createMtInterpretation(interpData);

      await storage.updateMtJob(job.id, {
        chunksCompleted: i + 1
      });
    } catch (error) {
      console.error(`[CC] Chunk ${domain} failed:`, error);
      
      // Check if this is a critical preset error - if so, terminate the entire job
      const isCriticalError = error instanceof MissingPresetError || 
        (error instanceof Error && error.message.includes("CRITICAL"));
      
      if (isCriticalError) {
        console.error(`[CC] CRITICAL ERROR: Job ${job.id} terminated due to missing preset for domain "${domain}"`);
        
        await storage.updateMtChunk(chunk.id, {
          status: "failed",
          retryCount: 0
        });
        
        await storage.updateMtJob(job.id, {
          status: "failed",
          finalOutput: `Job terminated: Missing required preset instructions for domain "${domain}". CC requires isolated DB presets for each domain.`,
          violationsFound: [{
            type: "missing_preset",
            severity: "error",
            details: error instanceof Error ? error.message : String(error)
          }] as any
        });
        
        // Propagate the error to terminate the job entirely
        throw error;
      }
      
      // Non-critical error - mark chunk as failed and continue
      await storage.updateMtChunk(chunk.id, {
        status: "failed",
        retryCount: 1
      });
    }
  }

  const violations = verifyCompleteness(skeleton, allDeltas);
  const hasErrors = violations.some(v => v.severity === "error");

  const finalOutput = interpretations
    .map(i => `=== ${i.domain.toUpperCase()} ===\n\n${i.output}`)
    .join("\n\n" + "─".repeat(60) + "\n\n");

  await storage.updateMtJob(job.id, {
    status: hasErrors ? "completed_with_errors" : "completed",
    finalOutput,
    violationsFound: violations as any
  });

  console.log(`[CC] Job ${job.id} completed. Violations: ${violations.length}`);

  return {
    jobId: job.id,
    status: hasErrors ? "completed_with_warnings" : "completed",
    finalOutput,
    violations,
    interpretations
  };
}

export async function runF10BatchMode(
  input: string,
  model: LLMProvider,
  selectedDomains?: string[],
  userId?: string
): Promise<CCResult> {
  return runWithCC({
    input,
    functionType: "F10",
    subfunction: "Find an Interpretation",
    model,
    domains: selectedDomains || F10_DOMAINS,
    userId
  });
}

export async function getJobStatus(jobId: string): Promise<MtJob | undefined> {
  return storage.getMtJob(jobId);
}

export async function getJobChunks(jobId: string): Promise<MtChunk[]> {
  return storage.getMtChunksByJob(jobId);
}

export { F10_DOMAINS, CC_THRESHOLDS };

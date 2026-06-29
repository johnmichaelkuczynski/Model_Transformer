import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import { storage } from "./storage";
import { processWithAI, chatWithAI, type LLMProvider } from "./ai-service";
import { insertInstructionSetSchema } from "@shared/schema";
import { MAIN_FUNCTION_INSTRUCTIONS, SUBFUNCTION_INSTRUCTIONS } from "./seed-data";
import { FUNCTION_OPTIONS, SUBFUNCTION_OPTIONS } from "@shared/function-keys";
import { runWithCC, runF10BatchMode, getJobStatus, getJobChunks, F10_DOMAINS } from "./cc-engine";
import { startDiagnostics, stopDiagnostics, getDiagnosticsState, readArtifactSafe } from "./diagnostics";
import { startDemo, stopDemo, getDemoState, listDemoVideos, streamDemoVideo } from "./demo-video";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/instructions/:functionKey", async (req, res) => {
    try {
      const { functionKey } = req.params;
      const instructionSet = await storage.getInstructionSet(functionKey);
      
      if (instructionSet) {
        res.json(instructionSet);
      } else {
        res.json({ 
          functionKey, 
          instructions: "", 
          examples: "" 
        });
      }
    } catch (error: any) {
      console.error("Get instructions error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/instructions/:functionKey", async (req, res) => {
    try {
      const { functionKey } = req.params;
      const { instructions, examples } = req.body;
      
      const result = await storage.upsertInstructionSet({
        functionKey,
        instructions: instructions || "",
        examples: examples || ""
      });
      
      res.json(result);
    } catch (error: any) {
      console.error("Update instructions error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/instructions", async (_req, res) => {
    try {
      const allInstructions = await storage.listInstructionSets();
      res.json(allInstructions);
    } catch (error: any) {
      console.error("List instructions error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  
  const DEFAULT_INSTRUCTIONS: Record<string, string> = {
    "custom-analysis": "Analyze the given axiom system. Check well-formedness, consistency, identify the theory type (partial order, equivalence relation, group, field, etc.), find a concrete model with specific domain and interpretations, and note any redundant axioms. Present findings in sections: WELL-FORMEDNESS, CONSISTENCY, THEORY TYPE, MODEL, REDUNDANCIES.",
    "axiom-set-theory-transformation": "Detect the structural pattern these axioms encode (strict order, equivalence, group, lattice, etc.). Produce a DIFFERENT but ISOMORPHIC model in a completely new, vivid domain. State the explicit OBJECT MAPPING between old and new domains. Rewrite ALL statements in the new domain preserving exact logical structure. Output: DETECTED PATTERN, NEW DOMAIN, OBJECT MAPPING, NEW MODEL.",
    "schema-equivalence": "Determine whether these two axiom systems are SCHEMA EQUIVALENT (model-theoretically the same). Compare signatures and axiom strength. If equivalent, show the translation. If not, exhibit a model of one that cannot correspond to any model of the other. Output: VERDICT, SIGNATURE COMPARISON, TRANSLATION or COUNTEREXAMPLE, EXPLANATION.",
    "definitional-equivalence": "Determine whether these two theories are DEFINITIONALLY EQUIVALENT — each theory's primitives can be explicitly defined in terms of the other's. Output 4 parts: (1) RESULT: Yes/No. (2) WHY: Symbol mapping (e.g., R ↦ <). (3) INTUITIVE EXPLANATION in plain language. (4) TRANSLATED AXIOMS: Rewrite each theory's axioms using the other's vocabulary.",
    "model-preserving-rewrite": "Rewrite the axiom system in CANONICAL FORM preserving all models. Output: LANGUAGE (predicates with arities) + numbered AXIOMS. Remove unnecessary primitives, use minimal vocabulary, normalize variables. No prose — just LANGUAGE + AXIOMS, optimized for pipeline consumption.",
    "conservative-extension-analysis": "Box A = Base Theory T₁, Box B = Extended Theory T₂. Determine if T₂ is a CONSERVATIVE EXTENSION of T₁ (adds no new theorems about T₁'s vocabulary). Identify new symbols/axioms, check explicit definability, check if new axioms imply new facts about old vocabulary. Output: VERDICT, NEW ADDITIONS, DEFINABILITY ANALYSIS, REASONING.",
    "compare-conceptual-schemes": "Compare the CONCEPTUAL SCHEMES of these two axiom systems. List each theory's primitive symbols and derived concepts. Show which concepts are primitive in one but derived in the other. Assess expressiveness and conceptual tradeoffs. Output: side-by-side comparison table, then analysis.",
    "ontological-dependence": "Analyze the ONTOLOGICAL DEPENDENCE structure of primitive symbols. For each: is it independent (removable) or dependent (definable from others)? Build a dependency graph. Identify foundational primitives, intermediate primitives, and leaf primitives. Output: DEPENDENCY GRAPH, PRIMITIVE CLASSIFICATIONS, MINIMAL GENERATING SET.",
    "generate-alternative-conceptualizations": "Generate 2-3 ALTERNATIVE CONCEPTUALIZATIONS — different axiom sets with different primitives but logically equivalent (same models). Each should suggest different intuitions. For each: state PRIMITIVES, AXIOMS, and PERSPECTIVE (what this reformulation reveals that was hidden before).",
    "interpret-canonical-meaning": "INTERPRET THE CANONICAL MEANING of each primitive symbol. For every primitive: state the most natural interpretation, explain which axioms constrain it, restate each axiom in plain English. Note any ambiguity or competing readings. Output: PRIMITIVES (each with canonical meaning), AXIOMS IN ENGLISH, AMBIGUITIES.",
    "find-an-interpretation": "Find a TRUE INTERPRETATION — a concrete model making all axioms true. Provide a specific DOMAIN, SYMBOL MEANINGS for each primitive, VERIFICATION of each axiom, and WHY THIS WORKS intuitively. Prefer vivid real-world domains over abstract mathematical ones.",
    "identify-representational-biases": "Detect REPRESENTATIONAL BIASES in the axiom system. Identify what the choice of primitives privileges, what it makes invisible, and what distortions it introduces. For each bias: state what is privileged, what is obscured, and suggest an alternative formulation that would correct it."
  };

  app.post("/api/process", async (req, res) => {
    try {
      const { input, instructions, functionName, model, explain, subfunctionKey } = req.body;

      if (!input || !functionName || !model) {
        return res.status(400).json({ 
          error: "Missing required fields: input, functionName, model" 
        });
      }

      // ALWAYS fetch instructions from database if not explicitly provided
      let finalInstructions = instructions || "";
      let finalExamples = "";
      
      // If no custom instructions provided, fetch from database
      if (!finalInstructions.trim()) {
        // First try subfunction key if provided
        if (subfunctionKey) {
          const subfuncData = await storage.getInstructionSet(subfunctionKey);
          if (subfuncData?.instructions) {
            finalInstructions = subfuncData.instructions;
            finalExamples = subfuncData.examples || "";
          }
        }
        
        // If still no instructions, try main function key
        if (!finalInstructions.trim()) {
          const { getFunctionKey } = await import("@shared/function-keys");
          const mainKey = getFunctionKey(functionName);
          const mainData = await storage.getInstructionSet(mainKey);
          if (mainData?.instructions) {
            finalInstructions = mainData.instructions;
            finalExamples = mainData.examples || "";
          }

          // FINAL SAFETY NET: use hardcoded defaults if DB lookup fails
          if (!finalInstructions.trim()) {
            finalInstructions = DEFAULT_INSTRUCTIONS[mainKey] || "Analyze the given formal axiom system thoroughly. Identify its logical structure, check consistency, find concrete models, and provide clear, well-organized output.";
            console.log(`[PROCESS] Using hardcoded default instructions for key: ${mainKey}`);
          }
        }
      }

      // Combine instructions with examples if we have examples
      let combinedInstructions = finalInstructions;
      if (finalExamples.trim()) {
        combinedInstructions = `${finalInstructions}\n\n=== EXAMPLES ===\n${finalExamples}`;
      }

      console.log(`[PROCESS] Function: ${functionName}, Using stored instructions: ${finalInstructions.length > 0 ? 'YES (' + finalInstructions.substring(0, 50) + '...)' : 'NO'}`);

      const result = await processWithAI({
        input,
        instructions: combinedInstructions,
        functionName,
        model: model as LLMProvider,
        explain: explain || false
      });

      res.json(result);
    } catch (error: any) {
      console.error("Process error:", error);
      res.status(500).json({ 
        error: "AI processing failed",
        message: error.message 
      });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, model, history } = req.body;

      if (!message || !model) {
        return res.status(400).json({ 
          error: "Missing required fields: message, model" 
        });
      }

      const result = await chatWithAI(
        message, 
        model as LLMProvider, 
        history || []
      );

      res.json(result);
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        error: "AI chat failed",
        message: error.message 
      });
    }
  });

  // CC (Cross-Chunk Coherence) Routes
  
  app.get("/api/cc/domains", (_req, res) => {
    res.json({ domains: F10_DOMAINS });
  });

  app.post("/api/cc/batch", async (req, res) => {
    try {
      const { input, model, domains, userId } = req.body;

      if (!input || !model) {
        return res.status(400).json({ 
          error: "Missing required fields: input, model" 
        });
      }

      console.log(`[CC] Starting batch mode with ${domains?.length || F10_DOMAINS.length} domains`);

      const result = await runF10BatchMode(
        input,
        model as LLMProvider,
        domains,
        userId
      );

      res.json(result);
    } catch (error: any) {
      console.error("CC batch error:", error);
      res.status(500).json({ 
        error: "CC batch processing failed",
        message: error.message 
      });
    }
  });

  app.post("/api/cc/process", async (req, res) => {
    try {
      const { input, inputBoxB, functionType, subfunction, model, domains, userId } = req.body;

      if (!input || !functionType || !model) {
        return res.status(400).json({ 
          error: "Missing required fields: input, functionType, model" 
        });
      }

      console.log(`[CC] Starting CC process for ${functionType}`);

      const result = await runWithCC({
        input,
        inputBoxB,
        functionType,
        subfunction,
        model: model as LLMProvider,
        domains,
        userId
      });

      res.json(result);
    } catch (error: any) {
      console.error("CC process error:", error);
      res.status(500).json({ 
        error: "CC processing failed",
        message: error.message 
      });
    }
  });

  app.get("/api/cc/job/:jobId", async (req, res) => {
    try {
      const { jobId } = req.params;
      const job = await getJobStatus(jobId);
      
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }

      res.json(job);
    } catch (error: any) {
      console.error("CC job status error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/cc/job/:jobId/chunks", async (req, res) => {
    try {
      const { jobId } = req.params;
      const chunks = await getJobChunks(jobId);
      res.json(chunks);
    } catch (error: any) {
      console.error("CC job chunks error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/cc/job/:jobId/interpretations", async (req, res) => {
    try {
      const { jobId } = req.params;
      const interpretations = await storage.getMtInterpretationsByJob(jobId);
      res.json(interpretations);
    } catch (error: any) {
      console.error("CC job interpretations error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // ── Diagnostics (R1 synthetic-user agent) ──────────────────────────────
  app.post("/api/diagnostics/run", (_req, res) => {
    const r = startDiagnostics();
    if (!r.started) return res.status(409).json({ error: r.reason });
    res.json({ ok: true, state: getDiagnosticsState() });
  });

  app.post("/api/diagnostics/stop", (_req, res) => {
    const r = stopDiagnostics();
    res.json({ ok: true, ...r });
  });

  app.get("/api/diagnostics/status", (req, res) => {
    const since = Number(req.query.since || 0);
    const s = getDiagnosticsState();
    const logs = isFinite(since) && since > 0 ? s.logs.slice(since) : s.logs;
    res.json({ ...s, logs, totalLogLines: s.logs.length });
  });

  app.get("/api/diagnostics/artifact", (req, res) => {
    const file = String(req.query.file || "");
    if (!file) return res.status(400).json({ error: "missing file" });
    const r = readArtifactSafe(file);
    if (!r.ok) return res.status(404).json({ error: r.error });
    if (file.endsWith(".html")) res.type("html");
    else res.type("text/plain");
    res.send(r.content);
  });

  // ── Demo video recorder ────────────────────────────────────────────────
  app.post("/api/demo-video/run", (req, res) => {
    const { scenes, typeDelay } = req.body || {};
    const r = startDemo({ scenes, typeDelay });
    if (!r.started) return res.status(409).json({ error: r.reason });
    res.json({ ok: true, state: getDemoState() });
  });
  app.post("/api/demo-video/stop", (_req, res) => {
    res.json({ ok: true, ...stopDemo() });
  });
  app.get("/api/demo-video/status", (_req, res) => {
    res.json({ ...getDemoState(), videos: listDemoVideos() });
  });
  app.get("/api/demo-video/file/:name", (req, res) => {
    const r = streamDemoVideo(req.params.name);
    if (!r.ok) return res.status(404).json({ error: r.error });
    const ext = path.extname(r.path!).toLowerCase();
    res.type(ext === ".mp4" ? "video/mp4" : "video/webm");
    res.sendFile(r.path!);
  });

  app.get("/api/health", (_req, res) => {
    res.json({ 
      status: "ok",
      models: {
        "Zhi 1": "Grok (xAI)",
        "Zhi 2": "Anthropic Claude", 
        "Zhi 3": "OpenAI GPT-4o",
        "Zhi 4": "DeepSeek"
      }
    });
  });

  app.get("/api/export-instructions", async (_req, res) => {
    try {
      const allInstructions = await storage.listInstructionSets();
      const instructionMap = new Map(allInstructions.map(i => [i.functionKey, i]));

      let document = `THEORY TRANSFORMATION APP - COMPLETE FUNCTION REFERENCE
${"=".repeat(60)}
Generated: ${new Date().toISOString()}

This document contains all functions and subfunctions with their instructions and examples.

`;

      document += `\n${"=".repeat(60)}\nMAIN FUNCTIONS\n${"=".repeat(60)}\n\n`;

      for (const func of FUNCTION_OPTIONS) {
        const data = instructionMap.get(func.key);
        document += `${"─".repeat(60)}\n`;
        document += `${func.label.toUpperCase()}\n`;
        document += `Key: ${func.key}\n`;
        document += `${"─".repeat(60)}\n\n`;

        if (data?.instructions) {
          document += `INSTRUCTIONS:\n${data.instructions}\n\n`;
        } else {
          document += `INSTRUCTIONS: (none provided)\n\n`;
        }

        if (data?.examples && data.examples.trim()) {
          document += `EXAMPLES:\n${data.examples}\n\n`;
        }

        document += `\n`;
      }

      const functionGroups = [
        { id: 0, name: "Function 0: Custom Analysis" },
        { id: 1, name: "Function 1: Axiom-Set / Theory Transformation" },
        { id: 2, name: "Function 2: Schema Equivalence" },
        { id: 3, name: "Function 3: Definitional Equivalence" },
        { id: 4, name: "Function 4: Model-Preserving Rewrite" },
        { id: 5, name: "Function 5: Conservative Extension Analysis" },
        { id: 6, name: "Function 6: Compare Conceptual Schemes" },
        { id: 7, name: "Function 7: Ontological Dependence" },
        { id: 8, name: "Function 8: Generate Alternative Conceptualizations" },
        { id: 9, name: "Function 9: Interpret Canonical Meaning" },
        { id: 10, name: "Function 10: Find an Interpretation" },
      ];

      document += `\n${"=".repeat(60)}\nSUBFUNCTIONS\n${"=".repeat(60)}\n\n`;

      for (const group of functionGroups) {
        const subfunctions = SUBFUNCTION_OPTIONS.filter(s => s.functionId === group.id);
        
        if (subfunctions.length > 0) {
          document += `\n${"*".repeat(60)}\n`;
          document += `${group.name.toUpperCase()}\n`;
          document += `${"*".repeat(60)}\n\n`;

          for (const sub of subfunctions) {
            const data = instructionMap.get(sub.key);
            document += `${"─".repeat(50)}\n`;
            document += `${sub.label}\n`;
            document += `Key: ${sub.key}\n`;
            document += `${"─".repeat(50)}\n\n`;

            if (data?.instructions) {
              document += `INSTRUCTIONS:\n${data.instructions}\n\n`;
            } else {
              document += `INSTRUCTIONS: (none provided)\n\n`;
            }

            if (data?.examples && data.examples.trim()) {
              document += `EXAMPLES:\n${data.examples}\n\n`;
            }

            document += `\n`;
          }
        }
      }

      document += `\n${"=".repeat(60)}\nEND OF DOCUMENT\n${"=".repeat(60)}\n`;

      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Content-Disposition", "attachment; filename=theory-transformation-reference.txt");
      res.send(document);
    } catch (error: any) {
      console.error("Export error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/seed-instructions", async (_req, res) => {
    try {
      let inserted = 0;
      let skipped = 0;

      for (const [key, instructions] of Object.entries(MAIN_FUNCTION_INSTRUCTIONS)) {
        const existing = await storage.getInstructionSet(key);
        if (!existing || !existing.instructions) {
          await storage.upsertInstructionSet({
            functionKey: key,
            instructions,
            examples: ""
          });
          inserted++;
        } else {
          skipped++;
        }
      }

      for (const [key, instructions] of Object.entries(SUBFUNCTION_INSTRUCTIONS)) {
        const existing = await storage.getInstructionSet(key);
        if (!existing || !existing.instructions) {
          await storage.upsertInstructionSet({
            functionKey: key,
            instructions,
            examples: ""
          });
          inserted++;
        } else {
          skipped++;
        }
      }

      res.json({ 
        success: true, 
        message: `Seeded ${inserted} instruction sets (${skipped} already existed)`,
        inserted,
        skipped
      });
    } catch (error: any) {
      console.error("Seed error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  return httpServer;
}

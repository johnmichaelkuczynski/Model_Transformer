import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Hammer, Copy, Check, Loader2, GitCompare } from "lucide-react";
import { type LLM, sendChatMessage } from "@/lib/api";

interface AxiomBuilderProps {
  selectedModel: LLM;
}

export function AxiomBuilder({ selectedModel }: AxiomBuilderProps) {
  const [numAxioms, setNumAxioms] = useState("5");
  const [axiomType, setAxiomType] = useState("custom");
  const [customRequirements, setCustomRequirements] = useState("");
  const [output, setOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingPair, setIsGeneratingPair] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedA, setCopiedA] = useState(false);
  const [copiedB, setCopiedB] = useState(false);

  // Check if output is a pair (contains separator)
  const isPairOutput = output.includes('<<<SEPARATOR>>>');
  const [systemA, systemB] = isPairOutput 
    ? output.split('<<<SEPARATOR>>>').map(s => s.trim())
    : [output, ''];

  const axiomTypes = [
    { value: "custom", label: "Custom (describe below)" },
    { value: "order", label: "Order relation (≤, <)" },
    { value: "equivalence", label: "Equivalence relation (∼)" },
    { value: "algebraic", label: "Algebraic structure (·, +)" },
    { value: "set", label: "Set-theoretic (∈, ⊆)" },
    { value: "modal", label: "Modal logic (□, ◇)" },
    { value: "mereological", label: "Part-whole (P, O)" },
    { value: "geometric", label: "Geometric (B, ≡)" },
  ];

  const handleGenerate = async () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    setOutput("");

    const typeDescription = axiomTypes.find(t => t.value === axiomType)?.label || "custom";
    
    const prompt = `YOU ARE AN AXIOM-SET GENERATOR. OUTPUT ONLY THE AXIOM SET.

STRICT OUTPUT RULES:
- Return ONLY the axiom set itself
- NO markdown (no **, ##, *, _, \`\`\`)
- NO commentary, explanations, preamble, or descriptions
- NO "Here is" or "This axiom set" or any prose
- ONLY plain Unicode text with logic symbols

REQUIRED FORMAT:
LANGUAGE: {list of primitive symbols}

AXIOMS:
1. <axiom>
2. <axiom>
... (continue numbering)

USE THESE SYMBOLS:
∀ ∃ → ∧ ∨ ¬ ↔ = ≠ ∈ ∉ ⊆ ≤ < ≥ > · + ′ □ ◇

REQUIREMENTS:
- Number of axioms: ${numAxioms}
- Type: ${typeDescription}
${customRequirements ? `- Additional requirements: ${customRequirements}` : ""}

Generate the axiom set now. Start directly with "LANGUAGE:" - no other text.`;

    try {
      const response = await sendChatMessage(prompt, selectedModel, []);
      let result = response.result;
      
      result = result.replace(/^#{1,6}\s+/gm, '');
      result = result.replace(/\*\*([^*]+)\*\*/g, '$1');
      result = result.replace(/\*([^*]+)\*/g, '$1');
      result = result.replace(/__([^_]+)__/g, '$1');
      result = result.replace(/_([^_]+)_/g, '$1');
      result = result.replace(/`([^`]+)`/g, '$1');
      result = result.replace(/```[\s\S]*?```/g, '');
      
      const languageIndex = result.indexOf('LANGUAGE:');
      if (languageIndex > 0) {
        result = result.substring(languageIndex);
      }
      
      setOutput(result.trim());
    } catch (err: any) {
      setOutput(`Error: ${err.message || "Generation failed"}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGeneratePair = async () => {
    if (isGeneratingPair || isGenerating) return;
    
    setIsGeneratingPair(true);
    setOutput("");

    const typeDescription = axiomTypes.find(t => t.value === axiomType)?.label || "custom";
    
    const prompt = `YOU ARE AN AXIOM-SET PAIR GENERATOR FOR TESTING TWO-ARGUMENT FUNCTIONS.

OUTPUT TWO RELATED BUT DISTINCT AXIOM SETS that can be compared using functions like:
- Schema Equivalence
- Definitional Equivalence  
- Conservative Extension Analysis
- Compare Conceptual Schemes

STRICT OUTPUT RULES:
- Return EXACTLY two axiom sets labeled SYSTEM A and SYSTEM B
- Use <<<SEPARATOR>>> between them (this is required for parsing)
- NO markdown (no **, ##, *, _, \`\`\`)
- NO commentary or explanations
- ONLY plain Unicode text with logic symbols

REQUIRED FORMAT:
=== SYSTEM A ===
LANGUAGE: {list of primitive symbols}

AXIOMS:
1. <axiom>
2. <axiom>
...

<<<SEPARATOR>>>

=== SYSTEM B ===
LANGUAGE: {list of primitive symbols}

AXIOMS:
1. <axiom>
2. <axiom>
...

RELATIONSHIP TYPES (pick one that fits the requirements):
- Same vocabulary, different axioms (for Schema Equivalence testing)
- Different vocabulary, same structure (for Definitional Equivalence testing)  
- One extends the other (for Conservative Extension testing)
- Same concepts expressed differently (for Conceptual Scheme comparison)

USE THESE SYMBOLS:
∀ ∃ → ∧ ∨ ¬ ↔ = ≠ ∈ ∉ ⊆ ≤ < ≥ > · + ′ □ ◇

REQUIREMENTS:
- Axioms per system: approximately ${numAxioms}
- Type: ${typeDescription}
${customRequirements ? `- Additional requirements: ${customRequirements}` : ""}
- Make the systems RELATED but DIFFERENT so comparison is meaningful

Generate the axiom pair now. Start directly with "=== SYSTEM A ===" - no other text.`;

    try {
      const response = await sendChatMessage(prompt, selectedModel, []);
      let result = response.result;
      
      result = result.replace(/^#{1,6}\s+/gm, '');
      result = result.replace(/\*\*([^*]+)\*\*/g, '$1');
      result = result.replace(/\*([^*]+)\*/g, '$1');
      result = result.replace(/__([^_]+)__/g, '$1');
      result = result.replace(/_([^_]+)_/g, '$1');
      result = result.replace(/`([^`]+)`/g, '$1');
      result = result.replace(/```[\s\S]*?```/g, '');
      
      const systemAIndex = result.indexOf('=== SYSTEM A ===');
      if (systemAIndex > 0) {
        result = result.substring(systemAIndex);
      }
      
      setOutput(result.trim());
    } catch (err: any) {
      setOutput(`Error: ${err.message || "Generation failed"}`);
    } finally {
      setIsGeneratingPair(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyA = async () => {
    await navigator.clipboard.writeText(systemA);
    setCopiedA(true);
    setTimeout(() => setCopiedA(false), 2000);
  };

  const handleCopyB = async () => {
    await navigator.clipboard.writeText(systemB);
    setCopiedB(true);
    setTimeout(() => setCopiedB(false), 2000);
  };

  return (
    <ScrollArea className="h-full">
      <div className="border border-border rounded-sm bg-card min-h-[600px] flex flex-col">
        <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
          <h3 className="font-medium text-base flex items-center gap-2">
            <Hammer className="h-5 w-5" />
            Axiom-Set Builder
          </h3>
        </div>
        
        <div className="p-4 space-y-4 border-b border-border">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label htmlFor="axiom-count" className="text-xs font-mono text-muted-foreground uppercase">Number of Axioms</label>
              <Input
                id="axiom-count"
                type="number"
                min="1"
                max="20"
                value={numAxioms}
                onChange={(e) => setNumAxioms(e.target.value)}
                className="h-10 text-sm font-mono"
                data-testid="input-num-axioms"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="axiom-type" className="text-xs font-mono text-muted-foreground uppercase">Type</label>
              <Select value={axiomType} onValueChange={setAxiomType}>
                <SelectTrigger id="axiom-type" className="h-10 text-sm" data-testid="select-axiom-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {axiomTypes.map(type => (
                    <SelectItem key={type.value} value={type.value} className="text-sm">
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="axiom-requirements" className="text-xs font-mono text-muted-foreground uppercase">
              Requirements (optional)
            </label>
            <Textarea
              id="axiom-requirements"
              value={customRequirements}
              onChange={(e) => setCustomRequirements(e.target.value)}
              placeholder="e.g., reflexive, transitive, includes successor function, dense ordering, at least 3 distinct elements, closed under composition..."
              className="min-h-[120px] text-sm resize-y"
              data-testid="input-requirements"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={handleGenerate}
              disabled={isGenerating || isGeneratingPair}
              className="h-10 text-xs font-mono px-2"
              data-testid="button-generate-axioms"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  BUILDING...
                </>
              ) : (
                <>
                  <Hammer className="h-3 w-3 mr-1" />
                  BUILD SET
                </>
              )}
            </Button>
            <Button
              onClick={handleGeneratePair}
              disabled={isGenerating || isGeneratingPair}
              variant="secondary"
              className="h-10 text-xs font-mono px-2"
              data-testid="button-generate-pair"
            >
              {isGeneratingPair ? (
                <>
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  BUILDING...
                </>
              ) : (
                <>
                  <GitCompare className="h-3 w-3 mr-1" />
                  BUILD PAIR
                </>
              )}
            </Button>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col min-h-[250px]">
          {!output ? (
            <div className="flex-1 flex items-center justify-center p-4">
              <div className="text-sm text-muted-foreground text-center py-12">
                Configure requirements and click BUILD to generate an axiom set
              </div>
            </div>
          ) : isPairOutput ? (
            // Pair output: two separate boxes
            <div className="flex-1 flex flex-col gap-2 p-2 overflow-auto">
              {/* System A */}
              <div className="border border-border rounded-sm flex-1 flex flex-col min-h-[200px]">
                <div className="p-2 border-b border-border bg-muted/30 flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground uppercase">System A</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyA}
                    className="h-6 text-xs px-2"
                    data-testid="copy-system-a"
                  >
                    {copiedA ? (
                      <>
                        <Check className="h-3 w-3 mr-1 text-green-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        Copy A
                      </>
                    )}
                  </Button>
                </div>
                <div className="flex-1 p-3 overflow-auto">
                  <pre className="text-xs font-mono whitespace-pre-wrap text-foreground leading-relaxed">
                    {systemA}
                  </pre>
                </div>
              </div>
              {/* System B */}
              <div className="border border-border rounded-sm flex-1 flex flex-col min-h-[200px]">
                <div className="p-2 border-b border-border bg-muted/30 flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground uppercase">System B</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyB}
                    className="h-6 text-xs px-2"
                    data-testid="copy-system-b"
                  >
                    {copiedB ? (
                      <>
                        <Check className="h-3 w-3 mr-1 text-green-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        Copy B
                      </>
                    )}
                  </Button>
                </div>
                <div className="flex-1 p-3 overflow-auto">
                  <pre className="text-xs font-mono whitespace-pre-wrap text-foreground leading-relaxed">
                    {systemB}
                  </pre>
                </div>
              </div>
            </div>
          ) : (
            // Single output
            <>
              <div className="p-3 border-b border-border flex items-center justify-between">
                <span className="text-xs font-mono text-muted-foreground uppercase">Output</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="h-7 text-xs px-2"
                  data-testid="copy-output"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 mr-1 text-green-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <div className="flex-1 p-4 overflow-auto">
                <pre className="text-sm font-mono whitespace-pre-wrap text-foreground leading-relaxed">
                  {output}
                </pre>
              </div>
            </>
          )}
        </div>
      </div>
    </ScrollArea>
  );
}

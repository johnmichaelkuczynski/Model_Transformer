import { useState, useRef } from "react";
import { ChatInterface } from "@/components/chat-interface";
import { type LLM } from "@/lib/api";
import { FunctionRow } from "@/components/function-row";
import { DualInputRow } from "@/components/dual-input-row";
import { PresetsSidebar, type Preset } from "@/components/presets-sidebar";
import { AxiomLibrary } from "@/components/axiom-library";
import { AxiomBuilder } from "@/components/axiom-builder";
import { FormalizerConsole } from "@/components/formalizer-console";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bot, BookOpen, Hammer, FileText, Download, Settings } from "lucide-react";
import { Link } from "wouter";
import generatedLogo from "@assets/generated_images/minimalist_geometric_logo_representing_logic_transformation.png";

interface FunctionInputs {
  [key: number]: { input: string; inputA?: string; inputB?: string; instructions: string; trigger: number };
}

export default function Home() {
  const [selectedModel, setSelectedModel] = useState<LLM>("Zhi 1");
  const [functionInputs, setFunctionInputs] = useState<FunctionInputs>({});
  const functionRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  const functions = [
    { id: 0, title: "Custom Analysis (One Argument)", description: "Custom instructions or auto-analyze. Detects defects, fixes them, and finds models.", dualInput: false },
    { id: 1, title: "Axiom-Set / Theory Transformation (One Argument)", description: "Rewrite primitives and axioms.", dualInput: false },
    { id: 2, title: "Schema Equivalence (Two Arguments)", description: "Model-theoretic sameness check.", dualInput: true },
    { id: 3, title: "Definitional Equivalence (Two Arguments)", description: "Bi-directional definitional translation.", dualInput: true },
    { id: 4, title: "Model-Preserving Rewrite (One Argument)", description: "Rewrite theory preserving all models.", dualInput: false },
    { id: 5, title: "Conservative Extension Analysis (Two Arguments)", description: "Analyze extensions for conservativity.", dualInput: true },
    { id: 6, title: "Compare Conceptual Schemes (Two Arguments)", description: "Compare primitive/derived classifications.", dualInput: true },
    { id: 7, title: "Ontological Dependence (One Argument)", description: "Analyze primitive dependencies.", dualInput: false },
    { id: 8, title: "Generate Alternative Conceptualizations (One Argument)", description: "Produce alternative axiom-sets whose most natural interpretations are also interpretations of the input theory.", dualInput: false },
    { id: 9, title: "Interpret Canonical Meaning (One Argument)", description: "Identify intended interpretations of primitive symbols and restate the axioms using explicit, natural-language primitives.", dualInput: false },
    { id: 10, title: "Find an Interpretation (One Argument)", description: "Find a true model for the axiom system.", dualInput: false },
  ];

  const handleSelectPreset = (preset: Preset) => {
    // Check if this is a dual-input function
    const isSeparated = preset.input.includes("<<<SEPARATOR>>>");
    let inputA = "";
    let inputB = "";
    let input = "";
    
    if (isSeparated) {
      const [a, b] = preset.input.split("<<<SEPARATOR>>>");
      inputA = a?.trim() || "";
      inputB = b?.trim() || "";
    } else {
      input = preset.input;
    }

    setFunctionInputs(prev => ({
      ...prev,
      [preset.functionId]: { 
        input,
        inputA: inputA || prev[preset.functionId]?.inputA || "",
        inputB: inputB || prev[preset.functionId]?.inputB || "",
        instructions: preset.instructions,
        trigger: Date.now()
      }
    }));

    setTimeout(() => {
      const ref = functionRefs.current[preset.functionId];
      if (ref) {
        ref.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleScrollToFunction = (functionId: number) => {
    const ref = functionRefs.current[functionId];
    if (ref) {
      ref.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/10 flex">
      {/* Left Sidebar - Presets */}
      <aside className="w-72 shrink-0 hidden lg:block h-screen sticky top-0 overflow-hidden">
        <PresetsSidebar onSelectPreset={handleSelectPreset} onScrollToFunction={handleScrollToFunction} />
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-border sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href="https://zhisystems.ai/"
                aria-label="Visit ZHI Systems"
                className="h-8 w-8 bg-primary rounded-sm flex items-center justify-center overflow-hidden"
                data-testid="link-zhi-logo"
              >
                <img src={generatedLogo} alt="ZHI logo" className="h-full w-full object-cover invert dark:invert-0" />
              </a>
              <h1 className="font-semibold tracking-tight text-lg">Theory Transformation App</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-xs font-mono text-muted-foreground bg-muted/50 px-2 py-1 rounded-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                SYSTEM ONLINE
              </div>
              <a 
                href="/api/export-instructions" 
                download
                aria-label="Download documentation"
                className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-download-docs"
              >
                <Download aria-hidden="true" className="w-4 h-4" />
                <span className="hidden md:inline">Docs</span>
              </a>
              <Link href="/admin" aria-label="Admin" className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-admin">
                <Settings aria-hidden="true" className="w-4 h-4" />
                <span className="hidden md:inline">Admin</span>
              </Link>
              <Link href="/diagnostics" aria-label="Diagnostics" className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-diagnostics">
                <span className="hidden md:inline">Diagnostics</span>
              </Link>
              <Link href="/demo-video" aria-label="Demo Video" className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-demo-video">
                <span className="hidden md:inline">Demo Video</span>
              </Link>
              <a
                href="mailto:jmkuczynski@yahoo.com"
                aria-label="Contact Us"
                className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-contact"
              >
                <span className="hidden md:inline">Contact Us</span>
              </a>
              <Select value={selectedModel} onValueChange={(value) => setSelectedModel(value as LLM)}>
                <SelectTrigger id="global-ai-model" aria-label="AI model" className="w-32 text-xs font-mono border-border" data-testid="select-llm-model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Zhi 1" data-testid="option-zhi-1">Zhi 1</SelectItem>
                  <SelectItem value="Zhi 2" data-testid="option-zhi-2">Zhi 2</SelectItem>
                  <SelectItem value="Zhi 3" data-testid="option-zhi-3">Zhi 3</SelectItem>
                  <SelectItem value="Zhi 4" data-testid="option-zhi-4">Zhi 4</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </header>

        <main className="flex-1 px-6 py-8">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Main Functions Column */}
            <div className="xl:col-span-8 space-y-12">
              <div className="space-y-4 border-b border-border pb-8">
                <h2 className="text-3xl font-light tracking-tight text-foreground">Formal Analysis Functions</h2>
                <p className="text-muted-foreground text-lg font-light max-w-2xl leading-relaxed">
                  Transform, compare, and analyze axiomatic systems using advanced AI inference.
                  Select presets from the left or enter your own input.
                </p>
              </div>

              <div className="space-y-px bg-border rounded-sm overflow-hidden shadow-sm">
                {functions.map((f) => (
                  <div 
                    key={f.id} 
                    className="bg-card"
                    ref={(el) => { functionRefs.current[f.id] = el; }}
                  >
                    {f.dualInput ? (
                      <DualInputRow
                        id={f.id}
                        title={f.title}
                        description={f.description}
                        selectedModel={selectedModel}
                        presetInputA={functionInputs[f.id]?.inputA}
                        presetInputB={functionInputs[f.id]?.inputB}
                        presetInstructions={functionInputs[f.id]?.instructions}
                        {...(f.id === 5 ? {
                          labelA: "Base Theory",
                          labelB: "Extended Theory",
                          placeholderA: "// Enter base theory here...",
                          placeholderB: "// Enter extended theory here..."
                        } : {})}
                      />
                    ) : (
                      <FunctionRow
                        id={f.id}
                        title={f.title}
                        description={f.description}
                        selectedModel={selectedModel}
                        presetInput={functionInputs[f.id]?.input}
                        presetInstructions={functionInputs[f.id]?.instructions}
                        triggerRun={functionInputs[f.id]?.trigger}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Interface Column */}
            <div className="xl:col-span-4">
              <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto rounded-sm">
                <Tabs defaultValue="builder" className="w-full">
                  <TabsList className="w-full grid grid-cols-4 mb-4">
                    <TabsTrigger value="builder" className="flex items-center gap-1 text-[9px] font-mono px-1" data-testid="tab-builder">
                      <Hammer className="h-3 w-3" />
                      BUILD
                    </TabsTrigger>
                    <TabsTrigger value="library" className="flex items-center gap-1 text-[9px] font-mono px-1" data-testid="tab-library">
                      <BookOpen className="h-3 w-3" />
                      LIBRARY
                    </TabsTrigger>
                    <TabsTrigger value="formalizer" className="flex items-center gap-1 text-[9px] font-mono px-1" data-testid="tab-formalizer">
                      <FileText className="h-3 w-3" />
                      FORMALIZE
                    </TabsTrigger>
                    <TabsTrigger value="chat" className="flex items-center gap-1 text-[9px] font-mono px-1" data-testid="tab-chat">
                      <Bot className="h-3 w-3" />
                      CHAT
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="builder" className="mt-0">
                    <AxiomBuilder selectedModel={selectedModel} />
                  </TabsContent>
                  
                  <TabsContent value="library" className="mt-0">
                    <AxiomLibrary />
                  </TabsContent>
                  
                  <TabsContent value="formalizer" className="mt-0">
                    <FormalizerConsole selectedModel={selectedModel} />
                  </TabsContent>
                  
                  <TabsContent value="chat" className="mt-0 space-y-4">
                    <ChatInterface 
                      selectedModel={selectedModel} 
                      onModelChange={setSelectedModel} 
                    />
                    
                    <div className="p-4 rounded-sm bg-muted/30 border border-border text-xs text-muted-foreground font-mono leading-relaxed space-y-3">
                      <div className="flex items-center gap-2 text-foreground font-semibold border-b border-border pb-2">
                        <span className="text-[10px] bg-primary text-primary-foreground px-1 py-0.5 rounded-[1px]">INFO</span>
                        AVAILABLE ENGINES
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <button 
                          onClick={() => setSelectedModel("Zhi 1")}
                          className={`text-center p-2 rounded-sm transition-colors cursor-pointer font-bold ${selectedModel === "Zhi 1" ? "bg-primary/20 ring-1 ring-primary text-foreground" : "hover:bg-muted/50 text-foreground"}`}
                          data-testid="button-select-zhi-1"
                        >
                          ZHI 1
                        </button>
                        <button 
                          onClick={() => setSelectedModel("Zhi 2")}
                          className={`text-center p-2 rounded-sm transition-colors cursor-pointer font-bold ${selectedModel === "Zhi 2" ? "bg-primary/20 ring-1 ring-primary text-foreground" : "hover:bg-muted/50 text-foreground"}`}
                          data-testid="button-select-zhi-2"
                        >
                          ZHI 2
                        </button>
                        <button 
                          onClick={() => setSelectedModel("Zhi 3")}
                          className={`text-center p-2 rounded-sm transition-colors cursor-pointer font-bold ${selectedModel === "Zhi 3" ? "bg-primary/20 ring-1 ring-primary text-foreground" : "hover:bg-muted/50 text-foreground"}`}
                          data-testid="button-select-zhi-3"
                        >
                          ZHI 3
                        </button>
                        <button 
                          onClick={() => setSelectedModel("Zhi 4")}
                          className={`text-center p-2 rounded-sm transition-colors cursor-pointer font-bold ${selectedModel === "Zhi 4" ? "bg-primary/20 ring-1 ring-primary text-foreground" : "hover:bg-muted/50 text-foreground"}`}
                          data-testid="button-select-zhi-4"
                        >
                          ZHI 4
                        </button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

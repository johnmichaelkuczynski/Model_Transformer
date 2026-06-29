import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { ArrowLeft, Save, RefreshCw, Plus, Trash2, ChevronDown, ChevronRight, Database, Download } from "lucide-react";
import { SUBFUNCTION_OPTIONS, FUNCTION_OPTIONS } from "@shared/function-keys";

const EXAMPLE_SEPARATOR = "\n\n---EXAMPLE---\n\n";

async function seedDatabase(): Promise<{ inserted: number; skipped: number }> {
  const response = await fetch("/api/seed-instructions", { method: "POST" });
  if (!response.ok) throw new Error("Failed to seed");
  return response.json();
}

const FUNCTION_GROUPS = [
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

export default function AdminPage() {
  const [selectedKey, setSelectedKey] = useState<string>("");
  const [instructions, setInstructions] = useState("");
  const [examplesList, setExamplesList] = useState<string[]>([""]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Set<number>>(new Set([0]));
  const { toast } = useToast();

  async function handleSeed() {
    setIsSeeding(true);
    try {
      const result = await seedDatabase();
      toast({
        title: "Database Seeded",
        description: `Inserted ${result.inserted} instructions (${result.skipped} already existed)`,
      });
      if (selectedKey) {
        loadInstructions(selectedKey);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to seed database",
        variant: "destructive",
      });
    } finally {
      setIsSeeding(false);
    }
  }

  useEffect(() => {
    if (selectedKey) {
      loadInstructions(selectedKey);
    } else {
      setInstructions("");
      setExamplesList([""]);
    }
  }, [selectedKey]);

  async function loadInstructions(key: string) {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/instructions/${key}`);
      if (response.ok) {
        const data = await response.json();
        setInstructions(data.instructions || "");
        const examplesText = data.examples || "";
        if (examplesText.trim()) {
          const parsed = examplesText.split(EXAMPLE_SEPARATOR).filter((e: string) => e.trim());
          setExamplesList(parsed.length > 0 ? parsed : [""]);
        } else {
          setExamplesList([""]);
        }
      } else {
        setInstructions("");
        setExamplesList([""]);
      }
    } catch (error) {
      console.error("Failed to load instructions:", error);
      toast({
        title: "Error",
        description: "Failed to load instructions from database",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function saveInstructions() {
    if (!selectedKey) {
      toast({
        title: "Error",
        description: "Please select a subfunction first",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    try {
      const examples = examplesList.filter(e => e.trim()).join(EXAMPLE_SEPARATOR);
      const response = await fetch(`/api/instructions/${selectedKey}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ instructions, examples }),
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: `Instructions saved for ${selectedKey}`,
        });
      } else {
        throw new Error("Failed to save");
      }
    } catch (error) {
      console.error("Failed to save instructions:", error);
      toast({
        title: "Error",
        description: "Failed to save instructions to database",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  }

  function addExample() {
    setExamplesList([...examplesList, ""]);
  }

  function updateExample(index: number, value: string) {
    const newList = [...examplesList];
    newList[index] = value;
    setExamplesList(newList);
  }

  function removeExample(index: number) {
    if (examplesList.length <= 1) {
      setExamplesList([""]);
      return;
    }
    const newList = examplesList.filter((_, i) => i !== index);
    setExamplesList(newList);
  }

  function toggleGroup(groupId: number) {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupId)) {
      newExpanded.delete(groupId);
    } else {
      newExpanded.add(groupId);
    }
    setExpandedGroups(newExpanded);
  }

  const getSubfunctionsForGroup = (groupId: number) => {
    return SUBFUNCTION_OPTIONS.filter(s => s.functionId === groupId);
  };

  const getMainFunctionForGroup = (groupId: number) => {
    return FUNCTION_OPTIONS[groupId];
  };

  const selectedLabel = selectedKey.startsWith("f") 
    ? SUBFUNCTION_OPTIONS.find(s => s.key === selectedKey)?.label 
    : FUNCTION_OPTIONS.find(f => f.key === selectedKey)?.label;

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="w-80 border-r border-border h-screen sticky top-0 overflow-y-auto bg-card">
        <div className="p-4 border-b border-border">
          <Link href="/">
            <Button variant="outline" size="sm" className="w-full" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to App
            </Button>
          </Link>
        </div>
        <div className="p-4">
          <h2 className="font-semibold text-lg mb-4">Select Subfunction</h2>
          <p className="text-xs text-muted-foreground mb-4">
            Each subfunction has its own independent instructions and examples. They never mix.
          </p>
          
          <div className="space-y-1">
            {FUNCTION_GROUPS.map((group) => (
              <div key={group.id} className="border border-border rounded-md overflow-hidden">
                <button
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between p-2 hover:bg-muted/50 text-left text-sm font-medium"
                  data-testid={`toggle-group-${group.id}`}
                >
                  <span className="truncate">{group.name}</span>
                  {expandedGroups.has(group.id) ? (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  )}
                </button>
                
                {expandedGroups.has(group.id) && (
                  <div className="border-t border-border bg-muted/20">
                    <button
                      onClick={() => setSelectedKey(getMainFunctionForGroup(group.id)?.key || "")}
                      className={`w-full text-left p-2 text-xs hover:bg-muted/50 ${
                        selectedKey === getMainFunctionForGroup(group.id)?.key 
                          ? "bg-primary/10 text-primary font-medium" 
                          : ""
                      }`}
                      data-testid={`select-main-${group.id}`}
                    >
                      📦 Main Function
                    </button>
                    {getSubfunctionsForGroup(group.id).map((sub) => (
                      <button
                        key={sub.key}
                        onClick={() => setSelectedKey(sub.key)}
                        className={`w-full text-left p-2 text-xs hover:bg-muted/50 border-t border-border/50 ${
                          selectedKey === sub.key 
                            ? "bg-primary/10 text-primary font-medium" 
                            : ""
                        }`}
                        data-testid={`select-${sub.key}`}
                      >
                        {sub.label.replace(/^F\d+: /, "")}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold" data-testid="text-admin-title">
              Admin: Instruction Manager
            </h1>
            <div className="flex gap-2">
              <a href="/api/export-instructions" download>
                <Button variant="outline" data-testid="button-download">
                  <Download className="w-4 h-4 mr-2" />
                  Download All
                </Button>
              </a>
              <Button 
                variant="outline" 
                onClick={handleSeed}
                disabled={isSeeding}
                data-testid="button-seed"
              >
                {isSeeding ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Seeding...
                  </>
                ) : (
                  <>
                    <Database className="w-4 h-4 mr-2" />
                    Seed Defaults
                  </>
                )}
              </Button>
            </div>
          </div>

          {selectedKey ? (
            <>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">
                    Instructions for: {selectedLabel}
                  </CardTitle>
                  {isLoading && <RefreshCw className="w-4 h-4 animate-spin" />}
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    These instructions are ONLY for this subfunction. They will NOT appear anywhere else.
                  </p>
                  <Textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="Enter instructions for this subfunction..."
                    className="min-h-[300px] font-mono text-sm"
                    data-testid={`input-instructions-${selectedKey}`}
                    disabled={isLoading}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Examples for: {selectedLabel}</CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={addExample}
                    disabled={isLoading}
                    data-testid="button-add-example"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Example
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Each example is separate. They only apply to this subfunction.
                  </p>
                  
                  {examplesList.map((example, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">
                          Example {index + 1}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExample(index)}
                          disabled={isLoading}
                          className="text-destructive hover:text-destructive"
                          data-testid={`button-remove-example-${index}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <Textarea
                        value={example}
                        onChange={(e) => updateExample(index, e.target.value)}
                        placeholder={`Example ${index + 1}: Enter input/output pair...`}
                        className="min-h-[200px] font-mono text-sm"
                        data-testid={`input-example-${selectedKey}-${index}`}
                        disabled={isLoading}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="flex justify-end gap-4">
                <Button 
                  variant="outline"
                  onClick={addExample}
                  disabled={isLoading}
                  data-testid="button-add-example-bottom"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Another Example
                </Button>
                <Button 
                  onClick={saveInstructions} 
                  disabled={isSaving || isLoading}
                  size="lg"
                  data-testid="button-save"
                >
                  {isSaving ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Instructions
                    </>
                  )}
                </Button>
              </div>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                <p className="text-lg">Select a subfunction from the left sidebar</p>
                <p className="mt-2 text-sm">
                  Each subfunction has its own completely separate instructions and examples.
                </p>
                <p className="mt-1 text-sm">
                  Instructions for one subfunction will NEVER appear in another.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

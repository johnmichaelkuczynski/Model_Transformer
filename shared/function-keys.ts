export const FUNCTION_KEYS = {
  // Main functions - hyphen-separated to match database
  "Custom Analysis": "custom-analysis",
  "Custom Analysis (One Argument)": "custom-analysis",
  "Axiom-Set / Theory Transformation": "axiom-set-theory-transformation",
  "Axiom-Set / Theory Transformation (One Argument)": "axiom-set-theory-transformation",
  "Schema Equivalence": "schema-equivalence",
  "Schema Equivalence (Two Arguments)": "schema-equivalence",
  "Definitional Equivalence": "definitional-equivalence",
  "Definitional Equivalence (Two Arguments)": "definitional-equivalence",
  "Model-Preserving Rewrite": "model-preserving-rewrite",
  "Model-Preserving Rewrite (One Argument)": "model-preserving-rewrite",
  "Conservative Extension Analysis": "conservative-extension-analysis",
  "Conservative Extension Analysis (Two Arguments)": "conservative-extension-analysis",
  "Compare Conceptual Schemes": "compare-conceptual-schemes",
  "Compare Conceptual Schemes (Two Arguments)": "compare-conceptual-schemes",
  "Ontological Dependence": "ontological-dependence",
  "Ontological Dependence (One Argument)": "ontological-dependence",
  "Generate Alternative Conceptualizations": "generate-alternative-conceptualizations",
  "Generate Alternative Conceptualizations (One Argument)": "generate-alternative-conceptualizations",
  "Interpret Canonical Meaning": "interpret-canonical-meaning",
  "Interpret Canonical Meaning (One Argument)": "interpret-canonical-meaning",
  "Identify Representational Biases": "identify-representational-biases",
  "Identify Representational Biases (One Argument)": "identify-representational-biases",
  "Find an Interpretation": "find-an-interpretation",
  "Find an Interpretation (One Argument)": "find-an-interpretation",
  
  // Function 0 subfunctions
  "Auto-Analyze": "f0-auto-analyze",
  "Auto-Analyze (One Argument)": "f0-auto-analyze",
  "Find Model Only": "f0-find-model",
  "Find Model Only (One Argument)": "f0-find-model",
  "Check Consistency": "f0-check-consistency",
  "Check Consistency (One Argument)": "f0-check-consistency",
  
  // Function 1 subfunctions
  "Primitive Swap": "f1-primitive-swap",
  "Primitive Swap (One Argument)": "f1-primitive-swap",
  "Argument-Order Reversal": "f1-argument-order-reversal",
  "Argument-Order Reversal (One Argument)": "f1-argument-order-reversal",
  "Signature Change": "f1-signature-change",
  "Signature Change (One Argument)": "f1-signature-change",
  "Vocabulary Compression": "f1-vocabulary-compression",
  "Vocabulary Compression (One Argument)": "f1-vocabulary-compression",
  "Vocabulary Expansion": "f1-vocabulary-expansion",
  "Vocabulary Expansion (One Argument)": "f1-vocabulary-expansion",
  "Non-Isomorphic Equivalent": "f1-non-isomorphic-equivalent",
  "Non-Isomorphic Equivalent (One Argument)": "f1-non-isomorphic-equivalent",
  
  // Function 2 subfunctions
  "Direct Vocabulary Mapping": "f2-direct-vocabulary-mapping",
  "Direct Vocabulary Mapping (Two Arguments)": "f2-direct-vocabulary-mapping",
  "Arity-Preserving Mapping": "f2-arity-preserving-mapping",
  "Arity-Preserving Mapping (Two Arguments)": "f2-arity-preserving-mapping",
  "Structural Role Mapping": "f2-structural-role-mapping",
  "Structural Role Mapping (Two Arguments)": "f2-structural-role-mapping",
  "Minimal Obstruction Report": "f2-minimal-obstruction-report",
  "Minimal Obstruction Report (Two Arguments)": "f2-minimal-obstruction-report",
  
  // Function 3 subfunctions
  "Mutual Explicit Definability": "f3-mutual-explicit-definability",
  "Mutual Explicit Definability (Two Arguments)": "f3-mutual-explicit-definability",
  "One-Direction Definability": "f3-one-direction-definability",
  "One-Direction Definability (Two Arguments)": "f3-one-direction-definability",
  "Definition Minimization": "f3-definition-minimization",
  "Definition Minimization (Two Arguments)": "f3-definition-minimization",
  "Conservative Definability": "f3-conservative-definability",
  "Conservative Definability (Two Arguments)": "f3-conservative-definability",
  
  // Function 4 subfunctions
  "Reduced Primitive Set": "f4-reduced-primitive-set",
  "Reduced Primitive Set (One Argument)": "f4-reduced-primitive-set",
  "Expanded Primitive Set": "f4-expanded-primitive-set",
  "Expanded Primitive Set (One Argument)": "f4-expanded-primitive-set",
  "Algebraic Reconstruction": "f4-algebraic-reconstruction",
  "Algebraic Reconstruction (One Argument)": "f4-algebraic-reconstruction",
  "Pure Relational Reconstruction": "f4-pure-relational-reconstruction",
  "Pure Relational Reconstruction (One Argument)": "f4-pure-relational-reconstruction",
  
  // Function 5 subfunctions
  "New Primitives Test": "f5-new-primitives-test",
  "New Primitives Test (Two Arguments)": "f5-new-primitives-test",
  "New Axioms Test": "f5-new-axioms-test",
  "New Axioms Test (Two Arguments)": "f5-new-axioms-test",
  "Weak Extension Test": "f5-weak-extension-test",
  "Weak Extension Test (Two Arguments)": "f5-weak-extension-test",
  "Independence Check": "f5-independence-check",
  "Independence Check (Two Arguments)": "f5-independence-check",
  
  // Function 6 subfunctions
  "Primitive vs Derived Classification": "f6-primitive-vs-derived-classification",
  "Primitive vs Derived Classification (Two Arguments)": "f6-primitive-vs-derived-classification",
  "Conceptual Depth Map": "f6-conceptual-depth-map",
  "Conceptual Depth Map (Two Arguments)": "f6-conceptual-depth-map",
  "Bottleneck Detection": "f6-bottleneck-detection",
  "Bottleneck Detection (Two Arguments)": "f6-bottleneck-detection",
  "Conceptual Rebalancing": "f6-conceptual-rebalancing",
  "Conceptual Rebalancing (Two Arguments)": "f6-conceptual-rebalancing",
  
  // Function 7 subfunctions
  "Remove One Primitive": "f7-remove-one-primitive",
  "Remove One Primitive (One Argument)": "f7-remove-one-primitive",
  "Minimal Primitive Set": "f7-minimal-primitive-set",
  "Minimal Primitive Set (One Argument)": "f7-minimal-primitive-set",
  "Replacement Test": "f7-replacement-test",
  "Replacement Test (One Argument)": "f7-replacement-test",
  "Load-Bearing Analysis": "f7-load-bearing-analysis",
  "Load-Bearing Analysis (One Argument)": "f7-load-bearing-analysis",
  
  // Function 8 subfunctions
  "Invert Ontology": "f8-invert-ontology",
  "Invert Ontology (One Argument)": "f8-invert-ontology",
  "Behavioral Reconstruction": "f8-behavioral-reconstruction",
  "Behavioral Reconstruction (One Argument)": "f8-behavioral-reconstruction",
  "Structural Reconstruction": "f8-structural-reconstruction",
  "Structural Reconstruction (One Argument)": "f8-structural-reconstruction",
  "Physicalization": "f8-physicalization",
  "Physicalization (One Argument)": "f8-physicalization",
  
  // Function 9 subfunctions
  "Privilege Detection": "f9-privilege-detection",
  "Privilege Detection (One Argument)": "f9-privilege-detection",
  "Blind-Spot Detection": "f9-blind-spot-detection",
  "Blind-Spot Detection (One Argument)": "f9-blind-spot-detection",
  "Worldview Extraction": "f9-worldview-extraction",
  "Worldview Extraction (One Argument)": "f9-worldview-extraction",
  "Bias Severity Ranking": "f9-bias-severity-ranking",
  "Bias Severity Ranking (One Argument)": "f9-bias-severity-ranking",
  
  // Function 10 subfunctions - with "Interpretation" suffix
  "Mathematical Interpretation": "f10-mathematical",
  "Mathematical Interpretation (One Argument)": "f10-mathematical",
  "Computational Interpretation": "f10-computational",
  "Computational Interpretation (One Argument)": "f10-computational",
  "Philosophical Interpretation": "f10-philosophical",
  "Philosophical Interpretation (One Argument)": "f10-philosophical",
  "Physical Interpretation": "f10-physical",
  "Physical Interpretation (One Argument)": "f10-physical",
  "Physics Interpretation": "f10-physics",
  "Physics Interpretation (One Argument)": "f10-physics",
  "Chemical Interpretation": "f10-chemical",
  "Chemical Interpretation (One Argument)": "f10-chemical",
  "Biological Interpretation": "f10-biological",
  "Biological Interpretation (One Argument)": "f10-biological",
  "Economic Interpretation": "f10-economic",
  "Economic Interpretation (One Argument)": "f10-economic",
  "Social Interpretation": "f10-social",
  "Social Interpretation (One Argument)": "f10-social",
  "Psychological Interpretation": "f10-psychological",
  "Psychological Interpretation (One Argument)": "f10-psychological",
  "Linguistic Interpretation": "f10-linguistic",
  "Linguistic Interpretation (One Argument)": "f10-linguistic",
  "Organizational Interpretation": "f10-organizational",
  "Organizational Interpretation (One Argument)": "f10-organizational",
  "Geographical Interpretation": "f10-geographical",
  "Geographical Interpretation (One Argument)": "f10-geographical",
  "Home Economics Interpretation": "f10-home-economics",
  "Home Economics Interpretation (One Argument)": "f10-home-economics",
  "Engineering Interpretation": "f10-engineering",
  "Engineering Interpretation (One Argument)": "f10-engineering",
  "Network Interpretation": "f10-network",
  "Network Interpretation (One Argument)": "f10-network",
  "Market Microstructure Interpretation": "f10-market-microstructure",
  "Market Microstructure Interpretation (One Argument)": "f10-market-microstructure",
  "Portfolio & Risk Interpretation": "f10-portfolio-risk",
  "Portfolio & Risk Interpretation (One Argument)": "f10-portfolio-risk",
  "Credit & Fixed-Income Interpretation": "f10-credit-fixed-income",
  "Credit & Fixed-Income Interpretation (One Argument)": "f10-credit-fixed-income",
  "M&A Corporate Interpretation": "f10-ma-corporate",
  "M&A Corporate Interpretation (One Argument)": "f10-ma-corporate",
  "Derivatives Interpretation": "f10-derivatives",
  "Derivatives Interpretation (One Argument)": "f10-derivatives",
  "Private Equity Interpretation": "f10-private-equity",
  "Private Equity Interpretation (One Argument)": "f10-private-equity",
  "Macro Intermarket Interpretation": "f10-macro-intermarket",
  "Macro Intermarket Interpretation (One Argument)": "f10-macro-intermarket",
  "Abstract Fallback Interpretation": "f10-abstract-fallback",
  "Abstract Fallback Interpretation (One Argument)": "f10-abstract-fallback",
  
  // Function 10 subfunctions - short domain names (as sent by UI)
  "Mathematical": "f10-mathematical",
  "Mathematical (One Argument)": "f10-mathematical",
  "Computational": "f10-computational",
  "Computational (One Argument)": "f10-computational",
  "Philosophical": "f10-philosophical",
  "Philosophical (One Argument)": "f10-philosophical",
  "Physical (Everyday)": "f10-physical",
  "Physical (Everyday) (One Argument)": "f10-physical",
  "Physical": "f10-physical",
  "Physical (One Argument)": "f10-physical",
  "Physics (Science)": "f10-physics",
  "Physics (Science) (One Argument)": "f10-physics",
  "Physics": "f10-physics",
  "Physics (One Argument)": "f10-physics",
  "Chemical": "f10-chemical",
  "Chemical (One Argument)": "f10-chemical",
  "Biological": "f10-biological",
  "Biological (One Argument)": "f10-biological",
  "Economic": "f10-economic",
  "Economic (One Argument)": "f10-economic",
  "Social / Sociological": "f10-social",
  "Social / Sociological (One Argument)": "f10-social",
  "Social": "f10-social",
  "Social (One Argument)": "f10-social",
  "Psychological": "f10-psychological",
  "Psychological (One Argument)": "f10-psychological",
  "Linguistic": "f10-linguistic",
  "Linguistic (One Argument)": "f10-linguistic",
  "Organizational": "f10-organizational",
  "Organizational (One Argument)": "f10-organizational",
  "Geographical / Spatial": "f10-geographical",
  "Geographical / Spatial (One Argument)": "f10-geographical",
  "Geographical": "f10-geographical",
  "Geographical (One Argument)": "f10-geographical",
  "Home Economics": "f10-home-economics",
  "Home Economics (One Argument)": "f10-home-economics",
  "Engineering / Systems": "f10-engineering",
  "Engineering / Systems (One Argument)": "f10-engineering",
  "Engineering": "f10-engineering",
  "Engineering (One Argument)": "f10-engineering",
  "Network": "f10-network",
  "Network (One Argument)": "f10-network",
  "Market Microstructure": "f10-market-microstructure",
  "Market Microstructure (One Argument)": "f10-market-microstructure",
  "Portfolio & Risk": "f10-portfolio-risk",
  "Portfolio & Risk (One Argument)": "f10-portfolio-risk",
  "Credit & Fixed-Income": "f10-credit-fixed-income",
  "Credit & Fixed-Income (One Argument)": "f10-credit-fixed-income",
  "M&A / Corporate": "f10-ma-corporate",
  "M&A / Corporate (One Argument)": "f10-ma-corporate",
  "M&A/Corporate": "f10-ma-corporate",
  "M&A/Corporate (One Argument)": "f10-ma-corporate",
  "Derivatives": "f10-derivatives",
  "Derivatives (One Argument)": "f10-derivatives",
  "Private Equity / LBO": "f10-private-equity",
  "Private Equity / LBO (One Argument)": "f10-private-equity",
  "Private Equity": "f10-private-equity",
  "Private Equity (One Argument)": "f10-private-equity",
  "Macro / Intermarket": "f10-macro-intermarket",
  "Macro / Intermarket (One Argument)": "f10-macro-intermarket",
  "Macro/Intermarket": "f10-macro-intermarket",
  "Macro/Intermarket (One Argument)": "f10-macro-intermarket",
  "Abstract / Fallback": "f10-abstract-fallback",
  "Abstract / Fallback (One Argument)": "f10-abstract-fallback",
  "Abstract Fallback": "f10-abstract-fallback",
  "Abstract Fallback (One Argument)": "f10-abstract-fallback",
} as const;

export const SUBFUNCTION_OPTIONS = [
  { key: "f0-auto-analyze", label: "F0: Auto-Analyze", functionId: 0 },
  { key: "f0-find-model", label: "F0: Find Model Only", functionId: 0 },
  { key: "f0-check-consistency", label: "F0: Check Consistency", functionId: 0 },
  
  { key: "f1-primitive-swap", label: "F1: Primitive Swap", functionId: 1 },
  { key: "f1-signature-change", label: "F1: Signature Change", functionId: 1 },
  { key: "f1-vocabulary-compression", label: "F1: Vocabulary Compression", functionId: 1 },
  { key: "f1-vocabulary-expansion", label: "F1: Vocabulary Expansion", functionId: 1 },
  { key: "f1-non-isomorphic-equivalent", label: "F1: Non-Isomorphic Equivalent", functionId: 1 },
  
  { key: "f2-direct-vocabulary-mapping", label: "F2: Direct Vocabulary Mapping", functionId: 2 },
  { key: "f2-arity-preserving-mapping", label: "F2: Arity-Preserving Mapping", functionId: 2 },
  { key: "f2-structural-role-mapping", label: "F2: Structural Role Mapping", functionId: 2 },
  { key: "f2-minimal-obstruction-report", label: "F2: Minimal Obstruction Report", functionId: 2 },
  
  { key: "f3-mutual-explicit-definability", label: "F3: Mutual Explicit Definability", functionId: 3 },
  { key: "f3-one-direction-definability", label: "F3: One-Direction Definability", functionId: 3 },
  { key: "f3-definition-minimization", label: "F3: Definition Minimization", functionId: 3 },
  { key: "f3-conservative-definability", label: "F3: Conservative Definability", functionId: 3 },
  
  { key: "f4-reduced-primitive-set", label: "F4: Reduced Primitive Set", functionId: 4 },
  { key: "f4-expanded-primitive-set", label: "F4: Expanded Primitive Set", functionId: 4 },
  { key: "f4-algebraic-reconstruction", label: "F4: Algebraic Reconstruction", functionId: 4 },
  { key: "f4-pure-relational-reconstruction", label: "F4: Pure Relational Reconstruction", functionId: 4 },
  
  { key: "f5-new-primitives-test", label: "F5: New Primitives Test", functionId: 5 },
  { key: "f5-new-axioms-test", label: "F5: New Axioms Test", functionId: 5 },
  { key: "f5-weak-extension-test", label: "F5: Weak Extension Test", functionId: 5 },
  { key: "f5-independence-check", label: "F5: Independence Check", functionId: 5 },
  
  { key: "f6-primitive-vs-derived-classification", label: "F6: Primitive vs Derived Classification", functionId: 6 },
  { key: "f6-conceptual-depth-map", label: "F6: Conceptual Depth Map", functionId: 6 },
  { key: "f6-bottleneck-detection", label: "F6: Bottleneck Detection", functionId: 6 },
  { key: "f6-conceptual-rebalancing", label: "F6: Conceptual Rebalancing", functionId: 6 },
  
  { key: "f7-remove-one-primitive", label: "F7: Remove One Primitive", functionId: 7 },
  { key: "f7-minimal-primitive-set", label: "F7: Minimal Primitive Set", functionId: 7 },
  { key: "f7-replacement-test", label: "F7: Replacement Test", functionId: 7 },
  { key: "f7-load-bearing-analysis", label: "F7: Load-Bearing Analysis", functionId: 7 },
  
  { key: "f8-invert-ontology", label: "F8: Invert Ontology", functionId: 8 },
  { key: "f8-behavioral-reconstruction", label: "F8: Behavioral Reconstruction", functionId: 8 },
  { key: "f8-structural-reconstruction", label: "F8: Structural Reconstruction", functionId: 8 },
  { key: "f8-physicalization", label: "F8: Physicalization", functionId: 8 },
  
  { key: "f9-privilege-detection", label: "F9: Privilege Detection", functionId: 9 },
  { key: "f9-blind-spot-detection", label: "F9: Blind-Spot Detection", functionId: 9 },
  { key: "f9-worldview-extraction", label: "F9: Worldview Extraction", functionId: 9 },
  { key: "f9-bias-severity-ranking", label: "F9: Bias Severity Ranking", functionId: 9 },
  
  { key: "f10-mathematical", label: "F10: Mathematical", functionId: 10 },
  { key: "f10-computational", label: "F10: Computational", functionId: 10 },
  { key: "f10-philosophical", label: "F10: Philosophical", functionId: 10 },
  { key: "f10-physical", label: "F10: Physical (Everyday)", functionId: 10 },
  { key: "f10-physics", label: "F10: Physics (Scientific)", functionId: 10 },
  { key: "f10-chemical", label: "F10: Chemical", functionId: 10 },
  { key: "f10-biological", label: "F10: Biological", functionId: 10 },
  { key: "f10-economic", label: "F10: Economic", functionId: 10 },
  { key: "f10-social", label: "F10: Social/Sociological", functionId: 10 },
  { key: "f10-psychological", label: "F10: Psychological", functionId: 10 },
  { key: "f10-linguistic", label: "F10: Linguistic", functionId: 10 },
  { key: "f10-organizational", label: "F10: Organizational", functionId: 10 },
  { key: "f10-geographical", label: "F10: Geographical/Spatial", functionId: 10 },
  { key: "f10-home-economics", label: "F10: Home Economics", functionId: 10 },
  { key: "f10-engineering", label: "F10: Engineering/Systems", functionId: 10 },
  { key: "f10-network", label: "F10: Network", functionId: 10 },
  { key: "f10-market-microstructure", label: "F10: Market Microstructure", functionId: 10 },
  { key: "f10-portfolio-risk", label: "F10: Portfolio & Risk", functionId: 10 },
  { key: "f10-credit-fixed-income", label: "F10: Credit & Fixed-Income", functionId: 10 },
  { key: "f10-ma-corporate", label: "F10: M&A/Corporate Structure", functionId: 10 },
  { key: "f10-derivatives", label: "F10: Derivatives", functionId: 10 },
  { key: "f10-private-equity", label: "F10: Private Equity/LBO", functionId: 10 },
  { key: "f10-macro-intermarket", label: "F10: Macro/Intermarket", functionId: 10 },
  { key: "f10-abstract-fallback", label: "F10: Abstract Fallback", functionId: 10 },
] as const;

export const FUNCTION_OPTIONS = [
  { key: "custom-analysis", label: "Function 0: Custom Analysis (Main)" },
  { key: "axiom-set-theory-transformation", label: "Function 1: Axiom-Set Transformation (Main)" },
  { key: "schema-equivalence", label: "Function 2: Schema Equivalence (Main)" },
  { key: "definitional-equivalence", label: "Function 3: Definitional Equivalence (Main)" },
  { key: "model-preserving-rewrite", label: "Function 4: Model-Preserving Rewrite (Main)" },
  { key: "conservative-extension-analysis", label: "Function 5: Conservative Extension (Main)" },
  { key: "compare-conceptual-schemes", label: "Function 6: Compare Conceptual Schemes (Main)" },
  { key: "ontological-dependence", label: "Function 7: Ontological Dependence (Main)" },
  { key: "generate-alternative-conceptualizations", label: "Function 8: Generate Alternatives (Main)" },
  { key: "interpret-canonical-meaning", label: "Function 9: Interpret Canonical Meaning (Main)" },
  { key: "find-an-interpretation", label: "Function 10: Find an Interpretation (Main)" },
] as const;

export type SubfunctionKey = typeof SUBFUNCTION_OPTIONS[number]['key'];
export type FunctionKey = typeof FUNCTION_OPTIONS[number]['key'];
export type AllFunctionKeys = typeof FUNCTION_KEYS[keyof typeof FUNCTION_KEYS];

export function getFunctionKey(functionName: string): string {
  // Check direct mapping first
  if (FUNCTION_KEYS[functionName as keyof typeof FUNCTION_KEYS]) {
    return FUNCTION_KEYS[functionName as keyof typeof FUNCTION_KEYS];
  }
  
  // Try without argument suffix
  const normalized = functionName.replace(/\s*\(.*Argument.*\)\s*$/i, "").trim();
  if (FUNCTION_KEYS[normalized as keyof typeof FUNCTION_KEYS]) {
    return FUNCTION_KEYS[normalized as keyof typeof FUNCTION_KEYS];
  }
  
  // Fallback: normalize to hyphen-separated lowercase (matching DB convention)
  const fallback = normalized
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[\/&]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  
  console.warn(`Unknown function name: "${functionName}", using fallback key: ${fallback}`);
  return fallback;
}

export function getSubfunctionKey(presetId: string): SubfunctionKey | null {
  const found = SUBFUNCTION_OPTIONS.find(s => s.key === presetId);
  return found ? found.key : null;
}

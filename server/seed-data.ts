export const MAIN_FUNCTION_INSTRUCTIONS: Record<string, string> = {
  "custom_analysis": `CUSTOM ANALYSIS (FREE-FORM)

TASK:
Analyze the given theory or axiom-set according to the user's specific instructions. This function allows completely custom analysis requests.

You are a formal analysis assistant. Perform whatever analysis the user requests on the given input theory.

OUTPUT:
Provide a clear, structured response based on the specific request.`,

  "axiom_set_theory_transformation": `MODEL-TO-MODEL TRANSFORMATION

TASK:
Given a statement-set describing a model (a domain, interpretations for each symbol, and a list of statements), detect the underlying axiom pattern (e.g., strict order, equivalence, group) and produce a DIFFERENT but ISOMORPHIC model.

INPUT:
A description of a model including:
- DOMAIN: the set of objects
- SYMBOL MEANINGS: interpretation for each primitive
- STATEMENTS: facts that hold in the model

OUTPUT FORMAT:
1. DETECTED PATTERN: What axiom pattern does this model satisfy?
2. NEW MODEL:
   - DOMAIN: A completely different set of objects
   - SYMBOL MEANINGS: New interpretations preserving the structure
   - OBJECT MAPPING: How old objects correspond to new objects
3. WHY IT WORKS: Brief explanation of why the new model is isomorphic`,

  "schema_equivalence": `SCHEMA EQUIVALENCE (MODEL-THEORETIC SAMENESS)

TASK:
Given TWO theories T₁ and T₂, determine whether they are schema-equivalent (have the same models up to vocabulary renaming).

INPUT:
Two theories separated by <<<SEPARATOR>>>

OUTPUT FORMAT:
EQUIVALENT: YES/NO

If YES:
TRANSLATION:
P₁ ↦ Q₁
P₂ ↦ Q₂
...

If NO:
OBSTRUCTION: Brief explanation of why equivalence fails`,

  "definitional_equivalence": `DEFINITIONAL EQUIVALENCE

TASK:
Given TWO theories T₁ and T₂, determine whether they are definitionally equivalent: each primitive of one theory is explicitly definable in the other.

INPUT:
Two theories separated by <<<SEPARATOR>>>

OUTPUT FORMAT:
1. RESULT: YES/NO

2. WHY: One-sentence explanation

3. INTUITIVE EXPLANATION: Plain-language explanation

4. TRANSLATED AXIOMS (if YES):
Show the symbol mapping and how axioms translate`,

  "model_preserving_rewrite": `MODEL-PRESERVING REWRITE (CANONICAL FORM)

TASK:
Rewrite the given theory into a canonical normalized form while preserving exactly the same class of models.

OUTPUT FORMAT:
LANGUAGE: {list of primitive predicates with arities}

AXIOMS:
1. First axiom in canonical form
2. Second axiom
...

RULES:
- Remove unnecessary primitives (constants become existential axioms)
- Use minimal vocabulary
- No prose, only formal notation
- Optimized for AI pipeline processing`,

  "conservative_extension_analysis": `CONSERVATIVE EXTENSION ANALYSIS

TASK:
Given a BASE THEORY T₁ and an EXTENDED THEORY T₂, determine whether T₂ is a CONSERVATIVE extension of T₁.

DEFINITION:
T₂ is conservative over T₁ iff T₂ proves NO new theorems in the language of T₁.

IMPORTANT: Explicit definability is SUFFICIENT but NOT NECESSARY for conservativity.

INPUT:
Box A = Base Theory T₁
Box B = Extended Theory T₂

OUTPUT FORMAT:
CONSERVATIVE: YES/NO

REASON: Brief explanation

If NOT conservative:
NEW THEOREM: A sentence in L₁ provable from T₂ but not T₁`,

  "compare_conceptual_schemes": `COMPARE CONCEPTUAL SCHEMES

TASK:
Given TWO theories T₁ and T₂, compare their conceptual structures:
- Which concepts are primitive vs. derived
- How concepts depend on each other
- Where the conceptual schemes agree or differ

OUTPUT FORMAT:
THEORY 1 PRIMITIVES: {list}
THEORY 1 DERIVED: {list with definitions}

THEORY 2 PRIMITIVES: {list}
THEORY 2 DERIVED: {list with definitions}

COMPARISON:
- Agreements: ...
- Differences: ...`,

  "ontological_dependence": `ONTOLOGICAL DEPENDENCE ANALYSIS

TASK:
Analyze the primitive dependencies in the given theory:
- Which primitives are truly fundamental
- Which could be eliminated
- The dependency structure

OUTPUT FORMAT:
FUNDAMENTAL PRIMITIVES: {list of irreducible concepts}

ELIMINABLE PRIMITIVES: {list with their definitions}

DEPENDENCY GRAPH:
concept1 → concept2 (concept2 depends on concept1)
...`,

  "generate_alternative_conceptualizations": `GENERATE ALTERNATIVE CONCEPTUALIZATIONS

TASK:
Given an axiom-set, produce ALTERNATIVE axiom-sets that are definitionally equivalent but use a different choice of primitives.

OUTPUT FORMAT:
ORIGINAL PRIMITIVES: {list}

ALTERNATIVE 1:
NEW PRIMITIVES: {list}
AXIOMS:
1. ...
2. ...
TRANSLATIONS: old primitives in terms of new

ALTERNATIVE 2:
...`,

  "interpret_canonical_meaning": `INTERPRET CANONICAL MEANING

TASK:
Identify the INTENDED interpretation of each primitive symbol in the given theory. What do the primitives "really mean"?

OUTPUT FORMAT:
For each primitive P:

P MEANS: [natural language description]
EVIDENCE: [why this interpretation fits the axioms]

OVERALL INTERPRETATION:
The theory describes [domain] with [structure]`,

  "find_an_interpretation": `FIND AN INTERPRETATION

TASK:
Find a TRUE MODEL for the given axiom system from one of 23 interpretation categories across 5 domains:

A. FORMAL/ABSTRACT: Mathematical, Computational, Philosophical
B. NATURAL SCIENCE: Physical (everyday), Physics (scientific), Chemical, Biological  
C. HUMAN/SOCIAL: Economic, Social/Sociological, Psychological, Linguistic, Organizational
D. APPLIED/STRUCTURED: Geographical/Spatial, Home Economics, Engineering/Systems, Network
E. FINANCIAL: Market Microstructure, Portfolio & Risk, Credit & Fixed-Income, M&A/Corporate, Derivatives, Private Equity/LBO, Macro/Intermarket

If a category is specified, you MUST find an interpretation in that domain.

OUTPUT FORMAT:
INTERPRETATION:
DOMAIN: [specific objects]
For each predicate P: P(x,y,...) means [concrete meaning]

WHY THIS WORKS:
Verify each axiom holds in this interpretation`
};

export const SUBFUNCTION_INSTRUCTIONS: Record<string, string> = {
  "f0-auto-analyze": `AUTO-ANALYZE

Perform comprehensive automatic analysis of the given theory:
1. Check consistency
2. Find a model if consistent
3. Identify the axiom pattern
4. Note any interesting properties

Provide a complete analysis without needing specific instructions.`,

  "f0-find-model": `Find a TRUE MODEL for the given axiom system. Provide domain, interpretation of each symbol, and plain-English explanation.`,

  "f0-check-consistency": `Analyze whether the given axioms are consistent (non-contradictory). If inconsistent, explain the contradiction. If consistent, find a model.`,

  "f1-argument-reversal": `ARGUMENT-ORDER REVERSAL OPERATION:

For every predicate symbol in the LANGUAGE with arity ≥ 2, reverse the order of its arguments everywhere it appears (in LANGUAGE and all AXIOMS). Unary predicates remain unchanged.

OUTPUT FORMAT:
1. THE RESULT

LANGUAGE: {<language with each predicate of arity ≥ 2 rewritten with reversed argument order>}

ARGUMENT-ORDER REVERSAL:
<list each predicate of arity ≥ 2 with its transformation, e.g. R(x,y) → R(y,x)>

AXIOMS:
1. <axiom with all arity ≥ 2 predicates rewritten with reversed arguments>
2. ...

RULES:
- This is a PURE textual reversal of argument order for predicates of arity ≥ 2
- Do NOT add definitions
- Do NOT add or remove axioms
- Do NOT change logical connectives or quantifiers
- Unary predicates are left unchanged`,

  "f1-signature-change": `Replace all binary relations with ternary relations by adding a context parameter. Rewrite all axioms to use the new signatures while preserving meaning.`,

  "f1-vocab-compression": `VOCABULARY COMPRESSION OPERATION:

Compress the vocabulary by:
1. Identifying unary predicates that can be defined using surviving non-unary predicates.
2. Eliminating those unary predicates from the LANGUAGE.
3. Introducing DEFINITIONS for each eliminated predicate.
4. Removing only axioms that become tautological after substitution.
5. Leaving all other axioms exactly intact.

RULES:
- If U(x) appears only in axioms of the form (U(x) → ∃y F(x,y)) or (F(x,y) → U(x)), define: U(x) ↔ ∃y F(x,y)
- If V(x) is always the negation of U(x), define: V(x) ↔ ¬∃y F(x,y)
- Keep all surviving predicates unchanged
- Do NOT add new primitives
- Always return a nontrivial compressed theory

OUTPUT FORMAT:
1. THE RESULT

LANGUAGE: { <surviving predicates> }

DEFINITIONS:
<one line per eliminated predicate>

AXIOMS:
<remaining axioms after eliminating tautologies>`,

  "f1-vocab-expansion": `VOCABULARY EXPANSION OPERATION:

Introduce ONE new helper predicate H that abbreviates the most common pattern in the axioms.

STEPS:
1. Count occurrences of every binary pattern R(x,y) and unary pattern P(x) in axioms.
2. Select the pattern with highest frequency. If tie, choose binary.
3. Introduce new primitive: H(x,y) if binary, H(x) if unary.
4. Add DEFINITION: H(args) ↔ <chosen pattern>
5. Replace every instance of chosen pattern with H in all axioms.
6. Do NOT eliminate the original primitive.
7. Do NOT simplify other parts of formulas.

OUTPUT FORMAT:
1. THE RESULT

LANGUAGE: { <original primitives>, H(args) }

DEFINITION:
H(args) ↔ <original pattern>

AXIOMS:
1. <axiom with pattern replaced by H>
2. ...`,

  "f1-non-iso-equivalent": `NON-ISOMORPHIC EQUIVALENT CONSTRUCTION:

Build a NEW theory T* in a COMPLETELY DIFFERENT SIGNATURE (same number of predicates, all with HIGHER ARITY and DIFFERENT NAMES) such that T and T* are definitionally equivalent.

CONSTRUCTION:
1. For each original predicate Pi of arity ni, introduce new predicate Hi of arity ni + 1.
2. Introduce ONE new constant c.
3. NEW LANGUAGE: All Hi (of arity ni + 1) and constant c. NO original Pi.
4. TRANSLATION at atomic level: Replace every Pi(t1,...,t_ni) with Hi(c,t1,...,t_ni).
5. AXIOMS of T*: Original axioms with all Pi-atoms rewritten as Hi(c,...).
6. Do NOT add extra axioms.
7. Do NOT keep Pi in LANGUAGE of T*.

OUTPUT FORMAT:
1. THE RESULT

LANGUAGE: { H1(c,x1,...,x_n1), H2(c,x1,...,x_n2), ..., c }

TRANSLATION (OLD → NEW):
P1(x1,...,x_n1) ↔ H1(c,x1,...,x_n1)
P2(x1,...,x_n2) ↔ H2(c,x1,...,x_n2)
...

AXIOMS:
1. <axiom with all Pi-atoms rewritten as Hi(c,...)>
2. ...`,

  "f2-direct-vocab": `Build a one-to-one symbol mapping between the two theories. Match each primitive to exactly one primitive in the other theory. Report if such a mapping exists.`,

  "f2-arity-preserving": `SCHEMA EQUIVALENCE: ARITY-PRESERVING MAPPING (T₁, T₂)

TASK:
Given two input theories T₁ and T₂, decide whether they are definitionally equivalent via a direct arity-preserving renaming of predicates.

This sub-function checks ONLY vocabulary structure:
- SAME number of predicates
- SAME arities in the SAME order
- AND a 1–1 renaming exists that makes all axioms match

OUTPUT (EXPLAIN = OFF):
Equivalence: YES/NO
If YES:
TRANSLATION (OLD → NEW):
P1(x1,...,x_n1) ↔ Q1(x1,...,x_n1)
...
If NO:
Equivalence: NO`,

  "f2-structural-role": `SCHEMA EQUIVALENCE: STRUCTURAL ROLE MAPPING (T₁, T₂)

TASK:
Given two theories T₁ and T₂, determine whether they are definitionally equivalent via a structural role mapping: a bijection between predicate symbols that preserves (1) arity, AND (2) each predicate's syntactic "role-profile" across axioms.

ROLE PROFILE OF A PREDICATE R:
- number of positive/negative occurrences
- quantifier depth of each occurrence
- argument-position patterns
- connective environment`,

  "f2-obstruction": `SCHEMA EQUIVALENCE: MINIMAL OBSTRUCTION REPORT (T₁, T₂)

TASK:
Given two theories T₁ and T₂, output a single, minimal, formal obstruction explaining why they FAIL schema-equivalence.

ORDER OF TESTING:
1. Cardinality Mismatch
2. Arity Mismatch
3. No Possible Arity-Preserving Bijection
4. Role-Profile Mismatch
5. Axiom Mismatch

Upon encountering the FIRST failing condition, STOP and report ONLY that obstruction.`,

  "f3-mutual-explicit": `DEFINITIONAL EQUIVALENCE (MUTUAL EXPLICIT DEFINITIONS)

TASK:
Determine whether every primitive predicate of T₁ is explicitly definable in T₂ AND vice versa.

OUTPUT:
Equivalence: YES/NO
If YES:
TRANSLATIONS:
Pi(x̄) ↔ φi(x̄)
Qj(x̄) ↔ ψj(x̄)`,

  "f3-one-direction": `DEFINITIONAL EQUIVALENCE (ONE-DIRECTION DEFINABILITY) FROM T₁ INTO T₂

TASK:
Determine whether every primitive predicate of Theory A (T₁) is explicitly definable using only the vocabulary of Theory B (T₂).

This is a ONE-DIRECTION definability test: T₁ → T₂ only.`,

  "f3-minimization": `DEFINITIONAL EQUIVALENCE (DEFINITION MINIMIZATION)

TASK:
Compute the shortest possible explicit definitions for each primitive predicate of T₁ using the vocabulary of T₂.

"Shortest" means:
- Minimizing total number of quantifiers, and
- Minimizing total number of logical connectives`,

  "f3-conservative": `DEFINITIONAL EQUIVALENCE (CONSERVATIVE DEFINABILITY)

TASK:
Determine whether the explicit definitions of T₁-primitives in T₂ are conservative definitions.

A definition is conservative iff:
- Adding it to T₂ does NOT allow proving any new theorems in the old language of T₂ alone
- The definition is eliminable`,

  "f4-reduced-primitive": `MODEL-PRESERVING REWRITE (REDUCED PRIMITIVE SET)

TASK:
Eliminate as many primitive predicates as possible while preserving EXACTLY the same class of models. All eliminated primitives must be explicitly definable from the remaining ones.

OUTPUT:
MINIMAL LANGUAGE: { list surviving primitives with arities }

ELIMINATED PRIMITIVES AND DEFINITIONS:
P_i(x̄) ↔ φ_i(x̄)
...

AXIOMS: (same axioms with eliminated predicates replaced by their definitions)`,

  "f4-expanded-primitive": `MODEL-PRESERVING REWRITE (EXPANDED PRIMITIVE SET)

TASK:
Introduce NEW primitive predicates that serve as abbreviations for complex patterns in the axioms, making the axiom-set syntactically simpler while preserving EXACTLY the same models.

OUTPUT:
NEW LANGUAGE: { original predicates, plus new abbreviation predicates }

DEFINITIONS:
H(x̄) ↔ complex_pattern(x̄)
...

REWRITTEN AXIOMS:
1. <axiom 1 rewritten using abbreviations>
2. ...`,

  "f4-algebraic": `MODEL-PRESERVING REWRITE (ALGEBRAIC RECONSTRUCTION)

TASK:
Rewrite the theory into a PURELY ALGEBRAIC (equational) formulation:
- Only function symbols (including constants) are permitted
- All predicates must be eliminated
- Every relation must be converted into functions
- All axioms must be rewritten as equations`,

  "f4-pure-relational": `Eliminate all function symbols and constants. Rewrite using only relations and predicates. Every term becomes a relational assertion.`,

  "f5-new-primitives": `CONSERVATIVE EXTENSION ANALYSIS (NEW PRIMITIVES TEST)

TASK:
Given a base theory T₁ and an extended theory T₂ formed by adding NEW primitive symbols, determine whether the extension is conservative.

Adding the new primitives must NOT allow proving any new theorems in the original vocabulary of T₁.`,

  "f5-new-axioms": `CONSERVATIVE EXTENSION ANALYSIS (NEW AXIOMS TEST)

TASK:
Given a base theory T₁ and an extended theory T₂ obtained by adding new axioms (not new symbols), determine whether the extension is conservative.

T₂ must NOT prove any new theorems expressible in the vocabulary of T₁.`,

  "f5-weak-extension": `CONSERVATIVE EXTENSION ANALYSIS (WEAK EXTENSION TEST)

TASK:
Determine whether T₂ is a WEAK conservative extension of T₁.

A WEAK extension allows:
- Adding ONLY definitional abbreviations, not arbitrary axioms
- Each added sentence must be eliminable
- No new theorems in T₁'s vocabulary may be introduced`,

  "f5-independence": `Determine whether the added axiom is independent of the base theory (neither provable nor refutable). Provide model evidence for independence.`,

  "f6-primitive-derived": `COMPARE CONCEPTUAL SCHEMES: PRIMITIVE VS. DERIVED CLASSIFICATION

TASK:
List all concepts, determine which are primitive and which are derived, and construct a dependency graph showing how derived predicates depend on primitives.

OUTPUT:
PRIMITIVES: { list }

DERIVED:
R₁(x̄) ↔ φ₁(x̄)
...

DEPENDENCY GRAPH:
S₁ → R₁
...`,

  "f6-depth-map": `COMPARE CONCEPTUAL SCHEMES: CONCEPTUAL DEPTH MAP

TASK:
Compute the definitional depth of every concept:
- 0 for primitive predicates
- 1 for predicates definable from primitives
- 2 for predicates definable from depth-1 predicates
- etc.`,

  "f6-bottleneck": `COMPARE CONCEPTUAL SCHEMES: BOTTLENECK DETECTION

TASK:
Identify conceptual bottlenecks—primitive predicates on which ALL other concepts ultimately depend through their definitional chains.`,

  "f6-rebalancing": `COMPARE CONCEPTUAL SCHEMES: CONCEPTUAL REBALANCING

TASK:
Suggest alternative primitive choices that would result in a more balanced conceptual scheme with lower maximum depth and fewer bottlenecks.`,

  "f7-remove-one": `ONTOLOGICAL DEPENDENCE: REMOVE ONE

TASK:
For each primitive, determine what happens if it is removed from the language. Which concepts become undefined? Which axioms become unstatable?`,

  "f7-minimal-set": `ONTOLOGICAL DEPENDENCE: MINIMAL SET

TASK:
Find the smallest set of primitives from which all other concepts can be defined. This is the minimal generating set for the conceptual scheme.`,

  "f7-replacement": `ONTOLOGICAL DEPENDENCE: REPLACEMENT

TASK:
For each primitive, find an alternative concept that could replace it as a primitive while keeping the same expressive power.`,

  "f7-load-bearing": `ONTOLOGICAL DEPENDENCE: LOAD-BEARING ANALYSIS

TASK:
Identify which primitives are "load-bearing" (removing them collapses large parts of the theory) vs. "peripheral" (removing them affects little).`,

  "f8-invert-ontology": `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: INVERT ONTOLOGY

TASK:
Take what was derived and make it primitive; take what was primitive and derive it. Produce the "inverted" conceptual scheme.`,

  "f8-behavioral": `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: BEHAVIORAL

TASK:
Reconceptualize the theory in terms of BEHAVIORS and OPERATIONS rather than static properties and relations.`,

  "f8-structural": `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: STRUCTURAL

TASK:
Reconceptualize the theory in terms of STRUCTURES and PARTS rather than properties of wholes.`,

  "f8-physicalization": `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: PHYSICALIZATION

TASK:
Reconceptualize abstract relations in terms of physical/spatial metaphors (containment, connection, proximity, etc.).`,

  "f9-primitive-meanings": `INTERPRET CANONICAL MEANING: PRIMITIVE MEANINGS

TASK:
For each primitive symbol, identify its most natural/intended interpretation. What does each primitive "really mean"?`,

  "f9-natural-language": `INTERPRET CANONICAL MEANING: NATURAL LANGUAGE

TASK:
Translate the entire theory into clear natural language. What is this theory really saying?`,

  "f9-reveal-content": `INTERPRET CANONICAL MEANING: REVEAL CONTENT

TASK:
Identify the substantive claims the theory makes. What non-trivial facts does accepting this theory commit you to?`,

  "f9-intended-domain": `INTERPRET CANONICAL MEANING: INTENDED DOMAIN

TASK:
Identify the intended domain of discourse. What kinds of objects is this theory really about?`,

  "f10-mathematical": `FIND AN INTERPRETATION: MATHEMATICAL

MANDATORY CATEGORY: Mathematical/Formal

Find a model using mathematical objects: numbers, sets, functions, algebraic structures, geometric objects, etc.`,

  "f10-computational": `FIND AN INTERPRETATION: COMPUTATIONAL

MANDATORY CATEGORY: Computational/Algorithmic

Find a model using computational concepts: programs, data structures, processes, states, transitions, etc.`,

  "f10-philosophical": `FIND AN INTERPRETATION: PHILOSOPHICAL

MANDATORY CATEGORY: Philosophical/Logical

Find a model using philosophical concepts: propositions, possible worlds, properties, abstract objects, etc.`,

  "f10-physical": `FIND AN INTERPRETATION: PHYSICAL (EVERYDAY)

MANDATORY CATEGORY: Physical (everyday objects)

Find a model using ordinary physical objects: tables, chairs, buildings, tools, containers, etc.`,

  "f10-physics": `FIND AN INTERPRETATION: PHYSICS (SCIENTIFIC)

MANDATORY CATEGORY: Physics (scientific)

Find a model using physics concepts: particles, fields, forces, energy, spacetime, quantum states, etc.`,

  "f10-chemical": `FIND AN INTERPRETATION: CHEMICAL

MANDATORY CATEGORY: Chemical

Find a model using chemical concepts: atoms, molecules, bonds, reactions, compounds, solutions, etc.`,

  "f10-biological": `FIND AN INTERPRETATION: BIOLOGICAL

MANDATORY CATEGORY: Biological

Find a model using biological concepts: organisms, cells, genes, ecosystems, species, evolution, etc.`,

  "f10-economic": `FIND AN INTERPRETATION: ECONOMIC

MANDATORY CATEGORY: Economic

Find a model using economic concepts: markets, prices, goods, utility, firms, consumers, supply/demand, etc.`,

  "f10-social": `FIND AN INTERPRETATION: SOCIAL/SOCIOLOGICAL

MANDATORY CATEGORY: Social/Sociological

Find a model using social concepts: groups, roles, norms, institutions, relationships, status, power, etc.`,

  "f10-psychological": `FIND AN INTERPRETATION: PSYCHOLOGICAL

MANDATORY CATEGORY: Psychological

Find a model using psychological concepts: beliefs, desires, emotions, mental states, cognition, behavior, etc.`,

  "f10-linguistic": `FIND AN INTERPRETATION: LINGUISTIC

MANDATORY CATEGORY: Linguistic

Find a model using linguistic concepts: words, sentences, meanings, grammars, speech acts, languages, etc.`,

  "f10-organizational": `FIND AN INTERPRETATION: ORGANIZATIONAL

MANDATORY CATEGORY: Organizational

Find a model using organizational concepts: departments, hierarchies, processes, roles, workflows, etc.`,

  "f10-geographical": `FIND AN INTERPRETATION: GEOGRAPHICAL/SPATIAL

MANDATORY CATEGORY: Geographical/Spatial

Find a model using geographical concepts: locations, regions, distances, boundaries, territories, paths, etc.`,

  "f10-home-economics": `FIND AN INTERPRETATION: HOME ECONOMICS

MANDATORY CATEGORY: Home Economics

Find a model using household concepts: budgets, chores, meals, family roles, schedules, resources, etc.`,

  "f10-engineering": `FIND AN INTERPRETATION: ENGINEERING/SYSTEMS

MANDATORY CATEGORY: Engineering/Systems

Find a model using engineering concepts: components, systems, interfaces, specifications, designs, etc.`,

  "f10-network": `FIND AN INTERPRETATION: NETWORK

MANDATORY CATEGORY: Network

Find a model using network concepts: nodes, edges, connections, paths, flows, centrality, clusters, etc.`,

  "f10-market-microstructure": `FIND AN INTERPRETATION: MARKET MICROSTRUCTURE

MANDATORY CATEGORY: Market Microstructure (Finance)

Find a model using market microstructure concepts: order books, bid-ask spreads, market makers, liquidity, price discovery, etc.`,

  "f10-portfolio-risk": `FIND AN INTERPRETATION: PORTFOLIO & RISK

MANDATORY CATEGORY: Portfolio & Risk Management (Finance)

Find a model using portfolio concepts: assets, returns, risk, diversification, hedging, VaR, correlation, etc.`,

  "f10-credit-fixed-income": `FIND AN INTERPRETATION: CREDIT & FIXED-INCOME

MANDATORY CATEGORY: Credit & Fixed-Income (Finance)

Find a model using credit concepts: bonds, yields, credit ratings, default risk, duration, spreads, etc.`,

  "f10-ma-corporate": `FIND AN INTERPRETATION: M&A/CORPORATE STRUCTURE

MANDATORY CATEGORY: M&A/Corporate Structure (Finance)

Find a model using corporate concepts: mergers, acquisitions, synergies, valuations, shareholders, governance, etc.`,

  "f10-derivatives": `FIND AN INTERPRETATION: DERIVATIVES

MANDATORY CATEGORY: Derivatives (Finance)

Find a model using derivatives concepts: options, futures, swaps, Greeks, payoffs, hedging strategies, etc.`,

  "f10-private-equity": `FIND AN INTERPRETATION: PRIVATE EQUITY/LBO

MANDATORY CATEGORY: Private Equity/LBO (Finance)

Find a model using PE concepts: buyouts, leverage, portfolio companies, exits, fund structures, IRR, etc.`,

  "f10-macro-intermarket": `FIND AN INTERPRETATION: MACRO/INTERMARKET

MANDATORY CATEGORY: Macro/Intermarket (Finance)

Find a model using macro concepts: interest rates, currencies, inflation, GDP, central banks, global flows, etc.`,

  "f10-abstract-fallback": `FIND AN INTERPRETATION: ABSTRACT FALLBACK

If no concrete interpretation can be found, provide the most natural abstract/formal interpretation that makes all axioms true.`
};

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

export interface Preset {
  id: string;
  name: string;
  functionId: number;
  input: string;
  instructions: string;
}

export const PRESETS: Preset[] = [
  // FUNCTION 0: Custom Analysis
  {
    id: "f0-auto-analyze",
    name: "Auto-Analyze",
    functionId: 0,
    input: ``,
    instructions: ``
  },
  {
    id: "f0-find-model",
    name: "Find Model Only",
    functionId: 0,
    input: ``,
    instructions: `Find a TRUE MODEL for the given axiom system. Provide domain, interpretation of each symbol, and plain-English explanation.`
  },
  {
    id: "f0-check-consistency",
    name: "Check Consistency",
    functionId: 0,
    input: ``,
    instructions: `Analyze whether the given axioms are consistent (non-contradictory). If inconsistent, explain the contradiction. If consistent, find a model.`
  },

  // FUNCTION 1: Axiom-Set / Theory Transformation
  {
    id: "f1-argument-reversal",
    name: "Argument-Order Reversal",
    functionId: 1,
    input: ``,
    instructions: `ARGUMENT-ORDER REVERSAL OPERATION:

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
- Unary predicates are left unchanged`
  },
  {
    id: "f1-signature-change",
    name: "Signature Change",
    functionId: 1,
    input: ``,
    instructions: `Replace all binary relations with ternary relations by adding a context parameter. Rewrite all axioms to use the new signatures while preserving meaning.`
  },
  {
    id: "f1-vocab-compression",
    name: "Vocabulary Compression",
    functionId: 1,
    input: ``,
    instructions: `VOCABULARY COMPRESSION OPERATION:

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
<remaining axioms after eliminating tautologies>`
  },
  {
    id: "f1-vocab-expansion",
    name: "Vocabulary Expansion",
    functionId: 1,
    input: ``,
    instructions: `VOCABULARY EXPANSION OPERATION:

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
2. ...`
  },
  {
    id: "f1-non-iso-equivalent",
    name: "Non-Isomorphic Equivalent",
    functionId: 1,
    input: ``,
    instructions: `NON-ISOMORPHIC EQUIVALENT CONSTRUCTION:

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
2. ...`
  },
  // FUNCTION 2: Schema Equivalence
  {
    id: "f2-direct-vocab",
    name: "Direct Vocabulary Mapping",
    functionId: 2,
    input: `<<<SEPARATOR>>>`,
    instructions: `Build a one-to-one symbol mapping between the two theories. Match each primitive to exactly one primitive in the other theory. Report if such a mapping exists.`
  },
  {
    id: "f2-arity-preserving",
    name: "Arity-Preserving Mapping",
    functionId: 2,
    input: `<<<SEPARATOR>>>`,
    instructions: `SCHEMA EQUIVALENCE: ARITY-PRESERVING MAPPING (T₁, T₂)

TASK:
Given two input theories T₁ and T₂, decide whether they are definitionally equivalent **via a direct arity-preserving renaming of predicates**.

This sub-function checks ONLY vocabulary structure:
- SAME number of predicates
- SAME arities in the SAME order
- AND a 1–1 renaming exists that makes all axioms match

CORE CONDITIONS:
1. T₁ and T₂ MUST have the same number k of predicate symbols
2. For each i = 1,...,k: arity(Pi) = arity(Qi). If any mismatch → NOT equivalent
3. If arities match, define a direct renaming: Pi(x1,...,x_ni) ↔ Qi(x1,...,x_ni)
4. Rewrite every axiom of T₁ by replacing Pi with Qi
5. Compare rewritten axioms to T₂'s axioms (up to permutation and α-conversion)
6. If the rewritten set exactly matches → EQUIVALENT: YES. Otherwise → EQUIVALENT: NO

OUTPUT (EXPLAIN = OFF):
Equivalence: YES/NO
If YES:
TRANSLATION (OLD → NEW):
P1(x1,...,x_n1) ↔ Q1(x1,...,x_n1)
...
If NO:
Equivalence: NO

OUTPUT (EXPLAIN = ON):
Equivalence: YES/NO
[same translation if YES]
EXPLANATION:
- Arity-preserving schema equivalence requires 1–1 predicate renaming with identical arities
- If arities match and axioms align under renaming, the theories are definitionally equivalent
- Otherwise, no arity-preserving schema map exists`
  },
  {
    id: "f2-structural-role",
    name: "Structural Role Mapping",
    functionId: 2,
    input: `<<<SEPARATOR>>>`,
    instructions: `SCHEMA EQUIVALENCE: STRUCTURAL ROLE MAPPING (T₁, T₂)

TASK:
Given two theories T₁ and T₂, determine whether they are definitionally equivalent **via a structural role mapping**: a bijection between predicate symbols that preserves (1) arity, AND (2) each predicate's syntactic "role-profile" across axioms.

This sub-function is a schema-level test of *pattern position*. No semantic reasoning and no model-searching are permitted.

ROLE PROFILE OF A PREDICATE R:
For each predicate symbol R in a theory, its "structural role profile" is the multiset of all syntactic contexts in which R appears inside the axioms:
- number of positive occurrences
- number of negative occurrences
- quantifier depth of each occurrence
- argument-position patterns (e.g., R(_,x2,_) vs R(x1,x1,_))
- connective environment (in antecedent, consequent, atomic, etc.)

CONDITIONS FOR STRUCTURAL-ROLE EQUIVALENCE:

1. SAME NUMBER OF PREDICATES: |Lang(T₁)| = |Lang(T₂)| = k
2. MATCHING ARITIES: For each i, arity(Pi) = arity(Qσ(i)) for some bijection σ
3. ROLE PROFILE MATCH: There exists a bijection σ on {1,...,k} such that RoleProfile(Pi) = RoleProfile(Qσ(i))
   - same multiset of contexts
   - same polarity distribution
   - same argument-position patterns
   - same depth patterns
   - same connective environments
4. AXIOM MATCH UNDER σ: After renaming each Pi to Qσ(i), transformed axioms of T₁ must match axioms of T₂ (up to permutation and α-conversion)

OUTPUT (EXPLAIN = OFF):
Equivalence: YES/NO
If YES:
TRANSLATION (OLD → NEW):
P1 ↔ Qσ(1)
P2 ↔ Qσ(2)
...
Pk ↔ Qσ(k)

OUTPUT (EXPLAIN = ON):
Equivalence: YES/NO
[same translation if YES]
EXPLANATION:
- A structural-role mapping compares predicates not by name but by their syntactic behavior inside axioms
- A bijection of predicates preserving arity and structural role yields a definitional equivalence
- The theories match exactly once all predicates are renamed by σ`
  },
  {
    id: "f2-obstruction",
    name: "Minimal Obstruction Report",
    functionId: 2,
    input: `<<<SEPARATOR>>>`,
    instructions: `SCHEMA EQUIVALENCE: MINIMAL OBSTRUCTION REPORT (T₁, T₂)

TASK:
Given two theories T₁ and T₂, output a **single, minimal, formal obstruction** explaining why they FAIL schema-equivalence under any mapping type (Direct Vocabulary, Arity-Preserving, Structural Role).

This sub-function NEVER declares equivalence. Its sole purpose is to identify the FIRST point of failure.

ORDER OF TESTING (test in this EXACT sequence):
1. Cardinality Mismatch: |Lang(T₁)| ≠ |Lang(T₂)|
2. Arity Mismatch: ∃i such that arity(Pi) ≠ any arity in T₂
3. No Possible Arity-Preserving Bijection: Multisets of arities differ
4. Role-Profile Mismatch: Even with matching arities, no bijection aligns role profiles
5. Axiom Mismatch: Even with a candidate bijection, rewritten axioms of T₁ fail to match T₂

Upon encountering the FIRST failing condition, STOP and report ONLY that obstruction.

MINIMAL OBSTRUCTION MESSAGES (pick exactly ONE):
1. "Obstruction: Different number of predicate symbols."
2. "Obstruction: Predicate arities do not match across theories."
3. "Obstruction: No arity-preserving bijection exists."
4. "Obstruction: No predicate-role mapping preserves structural profiles."
5. "Obstruction: Axioms do not match under any arity-preserving renaming."

OUTPUT (EXPLAIN = OFF):
<one minimal obstruction message>

OUTPUT (EXPLAIN = ON):
<one minimal obstruction message>
EXPLANATION:
A short explanation (2–3 lines maximum) stating why that specific obstruction prevents any schema-equivalence between the theories.`
  },
  // FUNCTION 3: Definitional Equivalence
  {
    id: "f3-mutual-explicit",
    name: "Mutual Explicit Definitions",
    functionId: 3,
    input: `<<<SEPARATOR>>>`,
    instructions: `DEFINITIONAL EQUIVALENCE (MUTUAL EXPLICIT DEFINITIONS) (T₁, T₂)

TASK:
Given two theories T₁ and T₂, determine whether every primitive predicate of T₁ is explicitly definable in T₂ AND every primitive predicate of T₂ is explicitly definable in T₁.

This sub-function tests **mutual explicit definability only**. No semantic reasoning, no models, no conservativity checks.

LANGUAGES:
- T₁ uses predicates P1,...,Pk with arities n1,...,nk
- T₂ uses predicates Q1,...,Qm with arities m1,...,mm

MECHANICAL TEST FOR EXPLICIT DEFINABILITY:

For each predicate Pi in T₁:
1. Construct a fresh atomic pattern: Pi(x1,...,x_ni)
2. Search T₂'s axioms for a formula φi(x1,...,x_ni) such that T₂ proves: Pi(x̄) ↔ φi(x̄)
   UNDER PURE SYNTAX MATCHING:
   - Replace every occurrence of Qi(...) in T₂ with schematic placeholders
   - Attempt to unify Pi(x̄) with a subformula that occupies the same structural position
   - No inference, no proof search
3. If no φi matches → definability fails

Repeat symmetrically for each predicate Qj of T₂ using formulas ψj in the language of T₁.

SUCCESS CONDITION:

Mutual explicit definability succeeds IFF:
- For every Pi in T₁, a formula φi exists in T₂
- For every Qj in T₂, a formula ψj exists in T₁

If so, the theories are definitionally equivalent **under mutual explicit definition**.

OUTPUT (EXPLAIN = OFF):
Equivalence: YES/NO
If YES:
TRANSLATIONS:
Pi(x̄) ↔ φi(x̄)
Qj(x̄) ↔ ψj(x̄)
If NO:
Equivalence: NO

OUTPUT (EXPLAIN = ON):
Equivalence: YES/NO
[same translations if YES]
EXPLANATION:
- Mutual explicit definability requires each primitive in T₁ to be explicitly definable in T₂ and vice versa
- The test uses only syntactic pattern-matching
- If all primitives admit explicit definitions, T₁ and T₂ are definitionally equivalent`
  },
  {
    id: "f3-one-direction",
    name: "One-Direction Definability",
    functionId: 3,
    input: `<<<SEPARATOR>>>`,
    instructions: `DEFINITIONAL EQUIVALENCE (ONE-DIRECTION DEFINABILITY) FROM T₁ INTO T₂

TASK:
Given two theories T₁ and T₂, determine whether **every primitive predicate of Theory A (T₁)** is explicitly definable **using only the vocabulary of Theory B (T₂)**.

This is a ONE-DIRECTION definability test: T₁ → T₂ only. No reverse definability is checked here.

LANGUAGES:
T₁ uses predicates: P1,...,Pk with arities n1,...,nk
T₂ uses predicates: Q1,...,Qm with arities m1,...,mm

The goal: For each Pi, produce a formula φi in the language of T₂ with the SAME arity.

MECHANICAL PROCEDURE FOR DEFINABILITY:

For each primitive predicate Pi of T₁:
1. Construct a schematic atomic pattern: Pi(x1,...,x_ni)
2. Search T₂'s axioms for a candidate formula φi(x1,...,x_ni) using PURE syntax matching:
   - Replace every Qi(...) in T₂ with schematic placeholders
   - Attempt to unify Pi(x̄) with a subformula of T₂'s axioms occupying the same syntactic role
   - No inference, no proof search, no semantic reasoning
3. If a matching φi is found: Record the explicit definition: Pi(x̄) ↔ φi(x̄)
4. If no φi matches: One-direction definability FAILS

SUCCESS CONDITION:

One-direction definability from T₁ into T₂ succeeds IFF:
- For every primitive Pi of T₁, a defining formula φi in T₂ exists
- Output the complete list of explicit definitions

OUTPUT (EXPLAIN = OFF):
Definable: YES/NO
If YES:
DEFINITIONS:
P1(x̄) ↔ φ1(x̄)
P2(x̄) ↔ φ2(x̄)
...
Pk(x̄) ↔ φk(x̄)
If NO:
Definable: NO

OUTPUT (EXPLAIN = ON):
Definable: YES/NO
[same definitions if YES]
EXPLANATION:
- One-direction definability requires defining every primitive of T₁ using only T₂ vocabulary
- The procedure is purely syntactic, based on pattern-matching against T₂'s axioms
- If all definitions are successfully located, T₁ is definable within T₂`
  },
  {
    id: "f3-minimization",
    name: "Definition Minimization",
    functionId: 3,
    input: `<<<SEPARATOR>>>`,
    instructions: `DEFINITIONAL EQUIVALENCE (DEFINITION MINIMIZATION)

TASK:
Given two theories T₁ and T₂, and assuming explicit definitions from earlier steps exist, compute **the shortest possible explicit definitions** for each primitive predicate of T₁ using the vocabulary of T₂.

"Shortest" means:
- Minimizing total number of quantifiers, and
- Minimizing total number of logical connectives
If ties remain, prefer the syntactically shortest formula.

This is a purely syntactic optimization step.

INPUT:
For each predicate Pi of T₁:
- A list of candidate explicit definitions φi¹, φi², … in the vocabulary of T₂ (generated earlier by the definability module)
- Each candidate is a formula with free variables x1,...,x_ni

MECHANICAL MINIMIZATION PROCEDURE:

For each predicate Pi:
1. For every candidate φiᵏ: Compute its **complexity score**: Score(φiᵏ) = (# of quantifiers) + (# of connectives)
2. Find the minimum score: S_min = min_k Score(φiᵏ)
3. Collect all candidates with Score = S_min
4. If more than one candidate remains: Select the lexicographically shortest formula as a tiebreaker
5. Record the unique minimal definition: Pi(x̄) ↔ φi_min(x̄)

SUCCESS CONDITION:

Definition minimization ALWAYS succeeds if at least one explicit definition exists for each Pi.

If any predicate has no candidate definitions:
- Minimization fails for that predicate
- Report "No definable formula available"

OUTPUT (EXPLAIN = OFF):
MINIMAL DEFINITIONS:
P1(x̄) ↔ φ1_min(x̄)
P2(x̄) ↔ φ2_min(x̄)
...
Pk(x̄) ↔ φk_min(x̄)

If any predicate has no available definition:
Report only:
"No definable formula available for Pi"

OUTPUT (EXPLAIN = ON):
MINIMAL DEFINITIONS:
[same as above]
EXPLANATION:
- Minimization selects the explicit definition with the smallest total number of quantifiers and connectives
- If multiple formulas tie, the syntactically shortest is chosen
- This ensures each definition is the most efficient available`
  },
  {
    id: "f3-conservative",
    name: "Conservative Definability",
    functionId: 3,
    input: `<<<SEPARATOR>>>`,
    instructions: `DEFINITIONAL EQUIVALENCE (CONSERVATIVE DEFINABILITY)

TASK:
Given two theories T₁ and T₂, determine whether the explicit definitions of T₁-primitives in T₂ (or vice versa) are **conservative definitions**.

A definition is conservative iff:
- Adding it to T₂ does NOT allow proving any new theorems in the old language of T₂ alone
- The definition is **eliminable**: any derivation using it can be rewritten into a derivation not using it

This sub-function checks conservativity **purely syntactically**.

INPUT:
For each predicate Pi of T₁:
- A candidate explicit definition: Pi(x̄) ↔ φi(x̄)
  where φi is a formula in the language of T₂

Goal: Determine whether each definition is conservative over T₂.

MECHANICAL CONSERVATIVITY TEST:

For each definition Pi(x̄) ↔ φi(x̄):

1. **Check eliminability condition syntactically:**
   A definition is eliminable iff:
   - Pi appears ONLY as a defined symbol, never as a primitive
   - Replacing every occurrence of Pi in any T₂-derivation with φi preserves the shape of the derivation
   - No new atomic forms are introduced into T₂'s language outside φi itself
   
   This is a structural check:
   - Confirm Pi does not occur in T₂'s axioms
   - Confirm φi uses only vocabulary already present in T₂
   - Confirm φi does not increase arity of any symbol

2. **Check conservativity syntactically:**
   T₂ ∪ {Pi(x̄) ↔ φi(x̄)} must not yield any new theorems in the vocabulary of T₂
   
   Mechanically:
   - Attempt to derive any T₂-language atomic formula from the definition alone
   - If substitution of φi never produces a T₂-atomic formula not already present, conservativity holds
   - If any such production occurs, conservativity fails

No semantic or proof-theoretic reasoning is permitted. This is a purely structural, schema-level elimination check.

SUCCESS CONDITION:

Conservative definability succeeds IFF:
- For every primitive Pi of T₁: Pi(x̄) ↔ φi(x̄) is **eliminable** in T₂
- Adding the definition produces **no new theorems** in the vocabulary of T₂

If all definitions pass, report success and output the conservative definitions.
If any definition fails, the entire test fails.

OUTPUT (EXPLAIN = OFF):
Conservative: YES/NO
If YES:
CONSERVATIVE DEFINITIONS:
P1(x̄) ↔ φ1(x̄)
P2(x̄) ↔ φ2(x̄)
...
Pk(x̄) ↔ φk(x̄)
If NO:
Conservative: NO

OUTPUT (EXPLAIN = ON):
Conservative: YES/NO
[same definitions if YES]
EXPLANATION:
- A conservative definition must be eliminable without affecting provability in the base theory
- The test checks only syntactic eliminability and prohibition of new theorems in T₂'s vocabulary
- If every definition satisfies eliminability, conservativity holds`
  },
  // FUNCTION 4: Model-Preserving Rewrite
  {
    id: "f4-reduced-primitive",
    name: "Reduced Primitive Set",
    functionId: 4,
    input: ``,
    instructions: `MODEL-PRESERVING REWRITE (REDUCED PRIMITIVE SET)

TASK:
Given a theory T, eliminate as many primitive predicates as possible while preserving EXACTLY the same class of models (up to isomorphism). All eliminated primitives must be explicitly definable from the remaining ones.

The sub-function must output:
1. The minimal surviving primitive set
2. Definitions expressing each eliminated primitive in terms of the survivors

INPUT:
A single theory T with:
- LANGUAGE: predicates P1,...,Pk with arities ≥ 1
- AXIOMS: first-order sentences over that language
- EXPLAIN toggle (ON or OFF)

MECHANICAL REDUCTION PROCEDURE:

For each predicate Pi:
1. Attempt to syntactically express Pi(x̄) as a formula φi(x̄) using ONLY the other predicates {Pj : j ≠ i} by:
   - Searching every axiom for positions where Pi appears
   - Replacing other predicates Pj by schematic placeholders
   - Attempting to unify Pi(x̄) with a subformula in which Pi appears *only on one side* of an equivalence, implication, or definitional pattern
2. If such a φi is found and contains no occurrence of Pi: Mark Pi as DEFINABLE
3. If no such φi exists: Mark Pi as NON-DEFINABLE

After scanning all predicates:
4. Remove all DEFINABLE primitives from the language
5. For each removed Pi, record its explicit definition: Pi(x̄) ↔ φi(x̄)
6. The remaining primitives form the MINIMAL PRIMITIVE SET

No inference, no model-building, and no semantic reasoning are permitted. THIS IS A PURELY SYNTACTIC DEFINABILITY TEST.

SUCCESS CONDITION:

Reduction ALWAYS succeeds.
- If zero primitives are eliminable: Output the original primitive set unchanged + "No eliminable primitives"
- If at least one primitive is eliminable: Output the reduced primitive set + explicit definitions for each eliminated predicate

OUTPUT (EXPLAIN = OFF):

MINIMAL LANGUAGE:
{ list surviving primitives with arities }

ELIMINATED PRIMITIVES AND DEFINITIONS:
P_i(x̄) ↔ φ_i(x̄)
...

AXIOMS:
(same axioms of T, unchanged except that eliminated predicates, if they appear, are replaced by their definitions)

OUTPUT (EXPLAIN = ON):
(same as EXPLAIN = OFF)

EXPLANATION:
- A primitive was removed only if it had an explicit syntactic definition using the remaining primitives
- This guarantees that all models of the original theory extend uniquely to models of the rewritten theory
- Therefore the rewritten theory is model-preserving`
  },
  {
    id: "f4-expanded-primitive",
    name: "Expanded Primitive Set",
    functionId: 4,
    input: ``,
    instructions: `MODEL-PRESERVING REWRITE (EXPANDED PRIMITIVE SET)

TASK:
Given a theory T, introduce NEW primitive predicates that serve as abbreviations for complex or frequently occurring patterns in the axioms, with the objective of making the axiom-set syntactically simpler while preserving EXACTLY the same models.

Each added primitive MUST:
1. Correspond to a definable pattern in the original language
2. Be introduced with an explicit definition
3. Preserve model-equivalence (the new primitives add no new models and remove none)

The rewritten theory must contain:
- The enlarged vocabulary (old primitives + new primitives)
- The original axioms rewritten to use the new primitives
- The explicit definitions of the new primitives

INPUT:
A single theory T with:
- LANGUAGE: P1,...,Pk
- AXIOMS: any first-order sentences
- EXPLAIN toggle (ON or OFF)

MECHANICAL EXPANSION PROCEDURE:

1. **Pattern Detection**: Scan every axiom for repeated subformula patterns ψ(x̄). A pattern counts as repeated if it occurs at least twice syntactically (α-equivalent).

2. **New Primitive Introduction**: For each repeated ψ(x̄), introduce a fresh predicate Hψ with arity equal to the length of x̄.

3. **Definition of New Primitive**: Add a definitional axiom: ∀x̄ ( Hψ(x̄) ↔ ψ(x̄) )

4. **Rewrite Axioms Using New Primitives**: Replace every occurrence of ψ(x̄) in the axioms with Hψ(x̄).

5. **Model-Equivalence Verification (Syntactic Only)**: Because Hψ is introduced via an explicit biconditional:
   - Every model of the original theory uniquely expands to a model of the new theory by interpreting Hψ as ψ
   - Every model of the new theory reduces to a model of the old theory by eliminating Hψ
   - Therefore, NO semantic check, inference, or model search is used.

SUCCESS CONDITION:

Expansion ALWAYS succeeds.
- If no repeated patterns are found: No new primitives are added. Output "No convenient primitives detected."
- If repeated patterns exist: Add new primitives, add definitional equivalences, rewrite axioms accordingly.

OUTPUT (EXPLAIN = OFF):

NEW LANGUAGE:
{ original predicates, plus all new Hψ predicates }

DEFINITIONS:
Hψ(x̄) ↔ ψ(x̄)
...

REWRITTEN AXIOMS:
1. <axiom 1 rewritten using Hψ>
2. <axiom 2 rewritten using Hψ>
...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- Each added primitive abbreviates a repeated complex pattern
- Each is introduced conservatively via a biconditional definition
- Eliminability of the new primitives ensures model-equivalence`
  },
  {
    id: "f4-algebraic",
    name: "Algebraic Reconstruction",
    functionId: 4,
    input: ``,
    instructions: `MODEL-PRESERVING REWRITE (ALGEBRAIC RECONSTRUCTION)

TASK:
Given a theory T written in a relational first-order language, rewrite it into a PURELY ALGEBRAIC (equational) formulation:
- Only function symbols (including constants) are permitted
- All predicates must be eliminated
- Every relation must be converted into one or more functions
- All axioms must be rewritten as equations between terms

The resulting theory must:
1. Be definitionally equivalent to the original
2. Characterize EXACTLY the same class of models (up to isomorphism)

INPUT:
A single theory T with:
- LANGUAGE: predicates P1,...,Pk (arity ≥ 1)
- AXIOMS: any first-order sentences
- EXPLAIN toggle (ON or OFF)

MECHANICAL ALGEBRAIC REWRITE PROCEDURE:

STEP 1 — FUNCTIONALIZE EACH RELATION:
For each predicate Pi(x1,...,x_ni):
1. Introduce a NEW function symbol Fi of arity ni whose outputs live in a new designated "boolean" sort (treated algebraically)
2. Introduce two constant symbols: tt (representing "true") and ff (representing "false")
3. Replace every atomic formula Pi(t1,...,t_ni) with the equation: Fi(t1,...,t_ni) = tt
4. Replace ¬Pi(t1,...,t_ni) with: Fi(t1,...,t_ni) = ff

STEP 2 — ELIMINATE LOGICAL CONNECTIVES:
Rewrite all logical operations using algebraic equalities:
- (A ∧ B) becomes: min(F_A(...), F_B(...)) = tt
- (A ∨ B) becomes: max(F_A(...), F_B(...)) = tt
- (A ↔ B) becomes: Fi(...) = Fj(...)
- (A → B) becomes: (Fi(...)=ff) ∨ (Fj(...)=tt), rewritten using max/min
Add function symbols min and max if needed, defined algebraically:
- min(tt,tt)=tt; min(tt,ff)=ff; min(ff,ff)=ff
- max(ff,ff)=ff; max(tt,ff)=tt; max(tt,tt)=tt

STEP 3 — ELIMINATE QUANTIFIERS:
Quantifiers are algebraized using Skolem functions:
- ∀x φ(x) becomes an equation stating φ(x) holds for an arbitrary Skolem variable chosen by a fresh function S∀
- ∃x φ(x) becomes φ applied to a Skolem function S∃(params)
This preserves model-equivalence via standard Skolemization.

STEP 4 — PRODUCE FINAL EQUATIONAL THEORY:
All axioms must now be:
- equalities between terms
- using only function symbols (old Skolem and new Fi, min, max)
- with no predicate symbols remaining

SUCCESS CONDITION:

Algebraic reconstruction ALWAYS succeeds. The output theory must:
- Contain NO predicates
- Contain ONLY function symbols and equations
- Be definitionally equivalent to the original
- Allow every original model to expand uniquely into a model of the algebraic form

OUTPUT (EXPLAIN = OFF):

LANGUAGE:
{ all new Fi functions, tt, ff, min, max, and Skolem functions }

EQUATIONAL AXIOMS:
1. <first axiom rewritten as an equation>
2. <second axiom rewritten as an equation>
...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- Every relation is replaced by a "truth-valued" function
- Logical structure is coded algebraically using tt, ff, min, max
- Quantifiers are eliminated by Skolemization
- The resulting equational theory is definitionally equivalent and preserves all models`
  },
  {
    id: "f4-pure-relational",
    name: "Pure Relational Reconstruction",
    functionId: 4,
    input: ``,
    instructions: `Eliminate all function symbols and constants. Rewrite using only relations and predicates. Every term becomes a relational assertion.`
  },
  // FUNCTION 5: Conservative Extension Analysis
  {
    id: "f5-new-primitives",
    name: "New Primitives Test",
    functionId: 5,
    input: `<<<SEPARATOR>>>`,
    instructions: `CONSERVATIVE EXTENSION ANALYSIS (NEW PRIMITIVES TEST)

TASK:
Given a base theory T₁ and an extended theory T₂ formed by adding NEW primitive symbols (predicates, functions, or constants), determine whether the extension is **conservative**:

Adding the new primitives must NOT allow proving any new theorems in the **original vocabulary** of T₁.

Only the new symbols differ; no new axioms are considered here.

INPUT:
Two theories:

T₁ (base theory):
- LANGUAGE: L₁
- AXIOMS: A₁

T₂ (extension):
- LANGUAGE: L₂ = L₁ ∪ {new primitives}
- AXIOMS: A₁ (same axioms; only the language is expanded)

EXPLAIN toggle (ON or OFF)

MECHANICAL CONSERVATIVITY TEST:

STEP 1 — IDENTIFY NEW PRIMITIVES:
New primitives = L₂ − L₁

STEP 2 — CHECK FOR DEFINABILITY:
For each new primitive symbol S:
Attempt to find a syntactic definition φ_S in the language L₁ such that: S(x̄) ↔ φ_S(x̄)

Matching must be purely syntactic:
- Scan axioms of T₂ (which equal those of T₁)
- Attempt to unify S(x̄) with any subformula φ_S(x̄)
- No inference, no semantic reasoning

If such a φ_S is found for ALL S: The extension is conservative.

STEP 3 — CHECK FOR NEW THEOREMS IN L₁:
Attempt to derive any formula ψ in L₁ that was NOT derivable in T₁ but becomes derivable in T₂

Mechanically:
- Replace every occurrence of each S(x̄) with φ_S(x̄) anywhere it occurs
- If the resulting formula is ALWAYS reducible to a formula already provable from A₁, then no new theorems appear
- If, after substitution, ANY ψ in L₁ becomes derivable that was not previously derivable, the extension is NON-conservative

This is a syntactic substitution test only.

SUCCESS CONDITION:

The extension T₂ is CONSERVATIVE over T₁ iff:
- Every new primitive symbol S has a syntactic definition φ_S in L₁
- Replacing S by φ_S never produces new theorems in L₁

Otherwise: The extension is NON-CONSERVATIVE

OUTPUT (EXPLAIN = OFF):
Conservative: YES/NO
If YES:
DEFINITIONS:
S₁(x̄) ↔ φ₁(x̄)
S₂(x̄) ↔ φ₂(x̄)
...
If NO:
Conservative: NO

OUTPUT (EXPLAIN = ON):
Conservative: YES/NO
[same definitions if YES]
EXPLANATION:
- The test checks whether each introduced primitive is definable using only the old vocabulary
- If definable, the extension cannot add new theorems in L₁
- If any primitive lacks a definition or yields new L₁-theorems, the extension is non-conservative`
  },
  {
    id: "f5-new-axioms",
    name: "New Axioms Test",
    functionId: 5,
    input: `<<<SEPARATOR>>>`,
    instructions: `CONSERVATIVE EXTENSION ANALYSIS (NEW AXIOMS TEST)

TASK:
Given a base theory T₁ and an extended theory T₂ obtained by adding **new axioms** (not new symbols), determine whether the extension is **conservative**:

T₂ must NOT prove any new theorems expressible in the vocabulary of T₁ that were not already provable in T₁.

This test evaluates only the effect of **additional axioms**.

INPUT:
T₁ (base theory):
- LANGUAGE: L
- AXIOMS: A₁

T₂ (extension):
- LANGUAGE: L (same vocabulary)
- AXIOMS: A₂ = A₁ ∪ {new axioms}

EXPLAIN toggle (ON or OFF)

MECHANICAL CONSERVATIVITY TEST:

STEP 1 — IDENTIFY NEW AXIOMS:
Let Δ = A₂ − A₁. These are the axioms whose effect we are analyzing.

STEP 2 — CHECK FOR NEW THEOREMS:
We examine whether any formula ψ in the **original language** L is derivable from A₂ but NOT derivable from A₁

Mechanical procedure:
1. For each new axiom δ in Δ:
   - Attempt to syntactically produce consequences of δ using: substitution, instantiation, rewriting under equivalences in A₁
2. Any consequence ψ that lies **entirely in L** (no new symbols) is a candidate new theorem
3. If ψ is reducible to an axiom or theorem already in A₁: NOT A NEW THEOREM
4. If ψ cannot be reduced syntactically to anything provable from A₁: T₂ proves a new fact → NON-CONSERVATIVE

No semantic reasoning, no model-search, and no meta-theoretical proof attempts are permitted.

STEP 3 — CHECK FOR COUNTERMODEL:
If a candidate ψ appears to be new:
Search for a syntactic countermodel pattern:
- Attempt to unify ¬ψ with a model-pattern that satisfies A₁ but not δ
- If such a syntactic model-pattern exists, ψ was NOT previously provable in T₁, hence T₂ is non-conservative

SUCCESS CONDITION:

T₂ is CONSERVATIVE over T₁ iff:
- No sentence ψ in language L becomes newly provable from the added axioms Δ

If ANY such ψ exists, conservativity FAILS.

OUTPUT (EXPLAIN = OFF):
Conservative: YES/NO
If NO:
NEW THEOREM:
ψ
If YES:
(No new theorems)

OUTPUT (EXPLAIN = ON):
Conservative: YES/NO
[NEW THEOREM: ψ if NO]
EXPLANATION:
- New axioms are conservative only if they do not generate new consequences in the original vocabulary
- The test isolates the effects of the new axioms syntactically
- If any new ψ arises, the extension is non-conservative`
  },
  {
    id: "f5-weak-extension",
    name: "Weak Extension Test",
    functionId: 5,
    input: `<<<SEPARATOR>>>`,
    instructions: `CONSERVATIVE EXTENSION ANALYSIS (WEAK EXTENSION TEST)

TASK:
Given two theories T₁ and T₂ where T₂ extends T₁, determine whether T₂ is a **weak conservative extension** of T₁.

A WEAK extension allows:
- Adding **only definitional abbreviations**, not arbitrary axioms
- Each added sentence must be eliminable by substituting its definitional expansion
- No new theorems in T₁'s vocabulary may be introduced

This is STRICTER than full conservativity.

INPUT:
T₁ (base theory):
- LANGUAGE: L
- AXIOMS: A₁

T₂ (candidate weak extension):
- LANGUAGE: L ∪ {new symbols}
- AXIOMS: A₁ ∪ {δ₁,...,δₙ}

Each δᵢ must be tested to see if it is a **pure definitional abbreviation**.

EXPLAIN toggle: ON or OFF

MECHANICAL WEAK-EXTENSION TEST:

STEP 1 — IDENTIFY NEW SYMBOLS:
Let S = (L₂ − L₁). Each δᵢ must define exactly ONE symbol in S.

If δᵢ contains more than one symbol in S → FAIL.
If δᵢ is not of the form: NewSymbol(x̄) ↔ φ(x̄) with φ in L₁ → FAIL.

STEP 2 — ELIMINABILITY CHECK:
For each definitional clause: NewSymbol(x̄) ↔ φ(x̄)

Verify mechanically that:
- Substituting φ(x̄) everywhere for NewSymbol(x̄) in T₂ yields exactly T₁ plus trivial logical consequences
- No substitution produces an axiom not derivable from A₁
- No substitution introduces a non-eliminable occurrence of NewSymbol

If any fail → FAIL.

STEP 3 — CONSERVATIVITY CHECK (STRONGER THAN NORMAL):
This check is stricter than ordinary conservativity:

Even if T₂ is conservative in the usual sense, WEAK conservativity fails unless:
- Every added δᵢ is ELIMINABLE
- Every δᵢ introduces NO new theorems in L₁
- T₂ reduces to T₁ *purely by definitional inlining*

If ANY δᵢ fails, the weak extension test fails.

SUCCESS CONDITION:

T₂ is a **weak conservative extension** of T₁ IFF:
1. Every added axiom δᵢ is a definitional equivalence NewSymbol ↔ φ in the old language
2. Every definition is fully eliminable
3. T₂ introduces NO new theorems in the original vocabulary
4. T₁ is recovered *exactly* by eliminating abbreviations

Otherwise: Weak Extension: NO.

OUTPUT (EXPLAIN = OFF):
Weak Extension: YES/NO
If YES:
DEFINITIONS:
NewSymbol₁(x̄) ↔ φ₁(x̄)
...
If NO:
Weak Extension: NO

OUTPUT (EXPLAIN = ON):
Weak Extension: YES/NO
[same definitions if YES]
EXPLANATION:
- Weak extensions allow only definitional abbreviations
- Each must be eliminable and yield no new theorems
- If any abbreviation is non-eliminable, the extension fails even if T₂ is conservative in the ordinary sense`
  },
  {
    id: "f5-independence",
    name: "Independence Check",
    functionId: 5,
    input: `<<<SEPARATOR>>>`,
    instructions: `Determine whether the added axiom is independent of the base theory (neither provable nor refutable). Provide model evidence for independence.`
  },
  // FUNCTION 6: Compare Conceptual Schemes
  {
    id: "f6-primitive-derived",
    name: "Primitive vs. Derived Classification",
    functionId: 6,
    input: `<<<SEPARATOR>>>`,
    instructions: `COMPARE CONCEPTUAL SCHEMES: PRIMITIVE VS. DERIVED CLASSIFICATION (T₁, T₂)

TASK:
Given two theories T₁ and T₂, list all concepts (all predicate symbols), determine which are **primitive** and which are **derived**, and construct a **dependency graph** showing how derived predicates depend on primitives.

Concept classification must be based on explicit definability only. No semantic reasoning, no model-searching.

INPUT:
T₁ and T₂ with:
- Predicates P₁,...,P_k (from T₁)
- Predicates Q₁,...,Q_m (from T₂)
- Axioms A₁ (from T₁) and A₂ (from T₂)
- EXPLAIN toggle ON/OFF

MECHANICAL CLASSIFICATION PROCEDURE:

STEP 1 — COLLECT ALL CONCEPTS:
Concept set C = predicates of T₁ ∪ predicates of T₂. Each concept is analyzed separately.

STEP 2 — TEST DEFINABILITY:
For each predicate symbol R(x̄):
1. Attempt to find a syntactic definition φ_R in the language of (C − {R}): R(x̄) ↔ φ_R(x̄)
   using the mechanical definability procedure used in Definitional Equivalence:
   - Replace non-R predicates by placeholders
   - Attempt unification of R(x̄) with a subformula
   - No inference, no semantic reasoning
2. If such a φ_R exists: Mark R as **derived**. Record definition: R(x̄) ↔ φ_R(x̄)
3. Else: Mark R as **primitive**

STEP 3 — BUILD DEPENDENCY GRAPH:
For each derived predicate R with definition φ_R:
1. Identify all predicate symbols S appearing in φ_R
2. Add directed edges: S → R

The resulting dependency graph shows how concepts build on one another.

SUCCESS CONDITION:

This procedure ALWAYS succeeds: every predicate is either:
- primitive (no explicit definition found), or
- derived (explicit definition found)

OUTPUT (EXPLAIN = OFF):

PRIMITIVES:
{ list of all predicates classified as primitive }

DERIVED:
R₁(x̄) ↔ φ₁(x̄)
R₂(x̄) ↔ φ₂(x̄)
...

DEPENDENCY GRAPH:
S₁ → R₁
S₂ → R₁
S₃ → R₂
...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- A concept is primitive if no explicit definition is available using the other predicates
- A concept is derived if an explicit definition is found
- The dependency graph shows how complex concepts depend on simpler ones, revealing the structure of the conceptual scheme`
  },
  {
    id: "f6-depth-map",
    name: "Conceptual Depth Map",
    functionId: 6,
    input: `<<<SEPARATOR>>>`,
    instructions: `COMPARE CONCEPTUAL SCHEMES: CONCEPTUAL DEPTH MAP (T₁, T₂)

TASK:
Compute the **definitional depth** of every concept (predicate) in the combined conceptual scheme of T₁ and T₂.

Definitional depth = number of definitional layers separating a concept from the primitives.

Depth is:
- 0 for primitive predicates
- 1 for predicates definable from primitives
- 2 for predicates definable from depth-1 predicates
- etc.

This is a graph-theoretic computation using the dependency graph from the previous sub-function.

INPUT:
Input consists of:
- The set of concepts: all predicates from T₁ and T₂
- Their primitive/derived classification
- Their definitional dependencies (edges S → R)
- EXPLAIN toggle (ON or OFF)

MECHANICAL DEPTH COMPUTATION:

STEP 1 — INITIALIZE DEPTHS:
For every predicate R:
- If R is primitive, set depth(R) = 0
- If R is derived, leave depth unset initially

STEP 2 — ITERATIVE DEPTH ASSIGNMENT:
Repeat the following until no assignments remain:

For every derived predicate R:
- Let its definition be: R(x̄) ↔ φ_R(x̄)
- Let Dependencies(R) be the set of predicates appearing in φ_R

If **all** predicates in Dependencies(R) already have assigned depths:
- Assign: depth(R) = 1 + max(depth(S) for S in Dependencies(R))

If ANY dependency lacks a depth, skip R for now.

Continue iterating until all derived predicates with definable dependencies are assigned a finite depth.

STEP 3 — HANDLE CYCLIC DEFINITIONS:
If a predicate R is involved in a definitional cycle:
- If the cycle includes a primitive → depth is finite
- If the cycle contains **no** primitives → assign: depth(R) = ∞ (mark as "infinitely derived")

SUCCESS CONDITION:

A complete conceptual depth map must be produced listing the depth of every concept:
- finite natural number or
- ∞ for irreducibly cyclic definitions

OUTPUT (EXPLAIN = OFF):

CONCEPTUAL DEPTHS:
Primitive predicates (depth 0):
  P₁, P₂, ...

Depth 1:
  R₁, R₂, ...

Depth 2:
  S₁, S₂, ...

Depth ∞ (cyclic, no primitive base):
  C₁, C₂, ...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- Depth measures the number of definitional layers above primitives
- Deeper concepts depend structurally on many other concepts
- Cycles without primitives yield infinite definitional chains`
  },
  {
    id: "f6-bottleneck",
    name: "Bottleneck Detection",
    functionId: 6,
    input: `<<<SEPARATOR>>>`,
    instructions: `COMPARE CONCEPTUAL SCHEMES: BOTTLENECK DETECTION (T₁, T₂)

TASK:
Given two conceptual schemes (T₁ and T₂), identify **conceptual bottlenecks**—primitive predicates on which **all other concepts ultimately depend** through their definitional chains.

A bottleneck is a primitive that appears (directly or indirectly) in every definitional lineage of every derived concept.

INPUT:
Input consists of:
- The full set of predicates from T₁ and T₂
- The definitional dependency graph (edges S → R)
- The primitive/derived classification
- The conceptual depths (finite or ∞)
- EXPLAIN toggle ON/OFF

MECHANICAL BOTTLENECK COMPUTATION:

STEP 1 — COMPUTE ANCESTRAL SETS:
For each concept R:
1. Trace all definitional dependencies recursively: Ancestors(R) = { all predicates S such that S →* R }
   where →* is transitive closure
2. If R is primitive, Ancestors(R) = {R}

STEP 2 — IDENTIFY GLOBAL BOTTLENECKS:
A primitive predicate P is a conceptual bottleneck iff:

For **every** concept R in the scheme: P ∈ Ancestors(R)

This includes:
- all derived predicates
- all other primitives (trivial for itself)

If multiple primitives satisfy this property, each is a bottleneck.
If NO primitive satisfies this for all R: There is **no** bottleneck.

STEP 3 — OPTIONAL PARTIAL BOTTLENECKS:
If no global bottleneck exists:
Compute **partial bottlenecks**: Primitives that appear in Ancestors(R) for a **majority** of concepts.
These are not required for the RESULT block, but may appear when EXPLAIN = ON.

SUCCESS CONDITION:

The sub-function must output:
- The list of global bottlenecks (possibly empty)
- No additional constructs

OUTPUT (EXPLAIN = OFF):

CONCEPTUAL BOTTLENECKS:
{ list of primitives P such that P ∈ Ancestors(R) for all R }

If none exist:
CONCEPTUAL BOTTLENECKS:
{ }

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- A bottleneck is a primitive all definitional paths eventually rely on
- These predicates serve as structural "chokepoints" in the conceptual scheme
- If no primitive appears in all ancestral sets, there is no bottleneck`
  },
  {
    id: "f6-rebalancing",
    name: "Conceptual Rebalancing",
    functionId: 6,
    input: `<<<SEPARATOR>>>`,
    instructions: `Suggest alternative primitive choices that distribute conceptual load more evenly. Reduce bottlenecks by changing what counts as primitive.`
  },
  // FUNCTION 7: Ontological Dependence
  {
    id: "f7-remove-one",
    name: "Remove One Primitive",
    functionId: 7,
    input: ``,
    instructions: `ONTOLOGICAL DEPENDENCE: REMOVE ONE PRIMITIVE (1 ARG)

TASK:
Given a single theory T, remove its **first (main) primitive** from the language and determine what collapses.

You must report:
1. Which axioms become **unstatable** (contain symbols no longer in the language)
2. Which definitional chains break
3. Which theorems (syntactically derivable consequences) become **unprovable** because they depended on the removed primitive
4. Whether the remaining primitives suffice to reconstruct the old one (definability test). If so, note the definitional recovery

No semantic reasoning. No model construction. Purely syntactic.

INPUT:
A single theory T with:
- LANGUAGE: {P₁, P₂, ..., P_k} (P₁ is the primitive to remove)
- AXIOMS: A
- EXPLAIN toggle ON/OFF

MECHANICAL REMOVAL PROCEDURE:

STEP 1 — REMOVE P₁ FROM THE LANGUAGE:
New language L′ = L − {P₁}. Any axiom or derived formula containing P₁ becomes unstatable.

STEP 2 — FILTER AXIOMS:
Partition the axioms into:
• **Surviving axioms**: Axioms that contain no occurrence of P₁
• **Destroyed axioms**: Axioms that contain P₁ and cannot be expressed in the new language

Destroyed axioms are removed from the theory entirely.

STEP 3 — TEST DEFINABILITY OF THE REMOVED PRIMITIVE:
Attempt to find a syntactic definition φ(x̄) such that: P₁(x̄) ↔ φ(x̄)
where φ uses only symbols from L′.

Use mechanical definability test:
- Syntactic pattern matching only
- No inference, no semantic interpretation

If definable: Mark P₁ as **recoverable**
If not definable: Mark P₁ as **irrecoverable**

STEP 4 — IDENTIFY LOST THEOREMS:
Compute which theorems depended on P₁:
- Any theorem ψ containing P₁ becomes inexpressible → lost
- Any theorem ψ not containing P₁ but whose derivation used a destroyed axiom becomes **unprovable**

Check derivations by:
- Replacing each destroyed axiom with a placeholder FAILURE marker
- Any ψ whose proof references a FAILURE marker is removed from the theorem set

STEP 5 — SUMMARY OF COLLAPSE:
List:
1. Unstatable axioms
2. Lost theorems
3. Surviving axioms
4. Whether P₁ is definably recoverable or permanently lost

OUTPUT (EXPLAIN = OFF):

REMOVED PRIMITIVE:
P₁

UNSTABLE AXIOMS (DESTROYED):
1. <axiom>
2. <axiom>
...

SURVIVING AXIOMS:
1. <axiom>
2. <axiom>
...

LOST THEOREMS:
1. <theorem>
2. <theorem>
...

RECOVERABILITY:
Recoverable / Not recoverable

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- Removing P₁ deletes every axiom in which it appears
- Any theorem whose proof uses a deleted axiom becomes unprovable
- If no definition φ in the reduced language exists, P₁ is ontologically load-bearing and cannot be rebuilt`
  },
  {
    id: "f7-minimal-set",
    name: "Minimal Primitive Set",
    functionId: 7,
    input: ``,
    instructions: `ONTOLOGICAL DEPENDENCE: MINIMAL PRIMITIVE SET (1 ARG)

TASK:
Given a single theory T, find the **smallest subset of primitives** that still makes the theory functional.

A primitive set S ⊆ L is **minimal** iff:
1. Every other primitive predicate P ∉ S is explicitly definable from S (syntactic definability only)
2. No proper subset of S has property (1)

You must output the minimal primitive base S and all definitional schemata expressing the other primitives in terms of S.

INPUT:
A theory T with:
- LANGUAGE: L = {P₁, P₂, ..., P_k}
- AXIOMS: A
- EXPLAIN toggle ON/OFF

MECHANICAL MINIMALITY PROCEDURE:

STEP 1 — INITIALIZE CANDIDATE SET:
Start with the full primitive set: S = L

STEP 2 — VARIATIONAL REMOVAL OF PRIMITIVES:
For each primitive P in S:
1. Temporarily remove P: S_temp = S − {P}
2. Test whether P is definable from S_temp:
   Attempt to find φ_P(x̄) in the language S_temp such that: P(x̄) ↔ φ_P(x̄)
   Using the mechanical definability test:
   - Syntactic matching only
   - No inference
   - No semantic reasoning
3. If definable: Permanently remove P from S
4. If not definable: Keep P in S

Repeat until no primitive can be removed.

STEP 3 — VERIFY MINIMALITY:
After all removals:
For each P ∈ S:
- Attempt to define P using S − {P}
- If definable → S is NOT minimal → continue removing
- If not definable → S is minimally necessary

Stop once every predicate in S fails the definability test relative to the others.

STEP 4 — COMPUTE DEFINITIONS FOR NON-PRIMITIVES:
For each primitive Q ∉ S (removed earlier):
- Output its explicit definition: Q(x̄) ↔ φ_Q(x̄)

SUCCESS CONDITION:

A minimal primitive set S must satisfy:
1. Every predicate outside S is definable from S
2. No predicate inside S is definable from the remaining ones

OUTPUT (EXPLAIN = OFF):

MINIMAL PRIMITIVE SET:
{ P_i, P_j, ... }

DEFINITIONS OF REMOVED PRIMITIVES:
Q₁(x̄) ↔ φ₁(x̄)
Q₂(x̄) ↔ φ₂(x̄)
...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- A minimal primitive base is one from which all other predicates can be defined, but which itself cannot be reduced further
- Each removed primitive is explicitly definable from the final base
- No further removal is possible without losing definability`
  },
  {
    id: "f7-replacement",
    name: "Replacement Test",
    functionId: 7,
    input: ``,
    instructions: `ONTOLOGICAL DEPENDENCE: REPLACEMENT TEST (1 ARG)

TASK:
Given a theory T, attempt to **replace the main/first primitive P₁** with a definable surrogate constructed from the other primitives.

You must determine:
1. Whether such a surrogate exists (syntactic definability test)
2. Provide the explicit replacement if it exists
3. If impossible, report the exact reason: no definitional match, circular dependencies, missing structural roles

No semantic reasoning or model analysis. Pure syntax only.

INPUT:
A theory T with:
- LANGUAGE: L = {P₁, P₂, ..., P_k} (P₁ is the target primitive for replacement)
- AXIOMS: A
- EXPLAIN toggle ON/OFF

MECHANICAL REPLACEMENT PROCEDURE:

STEP 1 — REMOVE P₁ FROM DEFINIENDUM:
Candidate surrogate must use only predicates in: L′ = L − {P₁}

STEP 2 — ATTEMPT DEFINABILITY MATCH:
Search for a formula φ(x̄) built only from symbols in L′ such that: P₁(x̄) ↔ φ(x̄)

Procedure:
- Scan all axioms of T
- Replace occurrences of predicates other than P₁ with placeholders
- Attempt to unify P₁(x̄) with a subformula φ(x̄) in identical argument positions
- No inference rules. No proof search. Strict syntactic match only

If a valid φ(x̄) is found, proceed to STEP 3.
If no match is found: Replacement = Impossible. Reason = Non-definability

STEP 3 — CHECK FOR CIRCULARITY:
Inspect φ(x̄):

If φ(x̄) depends on any predicate R such that:
- R is definable only using P₁ (directly or indirectly), and
- removing P₁ breaks R

Then definability is circular → Replacement impossible.

STEP 4 — CONSTRUCT SURROGATE P₁*:
If definability succeeds and is non-circular:

Define new surrogate primitive: P₁*(x̄) ≡ φ(x̄)

Replace ALL occurrences of P₁ in the axioms of T with P₁*(x̄).

Form new theory T*:
- LANGUAGE: L′ ∪ {P₁*}
- AXIOMS: A with all instances of P₁ replaced by φ

STEP 5 — VERIFY STRUCTURAL ROLE PRESERVATION:
Check syntactically whether every axiom containing P₁ remains well-formed after substitution.

If any axiom is destroyed (e.g., φ requires more/fewer arguments):
Replacement fails. Reason = Structural mismatch

SUCCESS CONDITION:

Replacement succeeds IFF:
1. A syntactic definition φ(x̄) of P₁ exists using L′
2. φ does not involve circular definitional dependencies
3. Substitution preserves the form of all axioms in T

OUTPUT (EXPLAIN = OFF):

REPLACEMENT:
Possible / Impossible

If POSSIBLE:
P₁(x̄) ↔ φ(x̄)

SURROGATE:
P₁*(x̄) ≡ φ(x̄)

REWRITTEN AXIOMS:
1. <axiom with φ-substitution>
2. ...

If IMPOSSIBLE:
Reason:
- Non-definability
- Circular dependency
- Structural mismatch

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- Replacement requires explicit definability and non-circularity
- If φ exists, P₁ can be eliminated without loss of structure
- If not, P₁ is load-bearing and cannot be substituted`
  },
  {
    id: "f7-load-bearing",
    name: "Load-Bearing Ranking",
    functionId: 7,
    input: ``,
    instructions: `Rank all primitives from most to least ontologically important. Score by how many axioms and theorems depend on each.`
  },
  // FUNCTION 8: Generate Alternative Conceptualizations
  {
    id: "f8-invert-ontology",
    name: "Invert Ontology",
    functionId: 8,
    input: ``,
    instructions: `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: INVERT ONTOLOGY (1 ARG)

TASK:
Given a theory T, identify the **most heavily derived concept**—the predicate that appears in the largest number of definitions or the largest number of definitional chains—and make it the **new primitive**.

Then:
1. Redefine the original primitives using this new base
2. Rewrite all axioms into a fully inverted theory T*
3. Output the inverted language, definitions, and rewritten axioms

Purely syntactic. No semantic reasoning.

INPUT:
A single theory T with:
- LANGUAGE: L = {P₁, …, P_k}
- AXIOMS: A
- The definitional dependency graph from earlier modules
- EXPLAIN toggle ON/OFF

MECHANICAL INVERSION PROCEDURE:

STEP 1 — COMPUTE DERIVATIONAL LOAD:
For each predicate R: Load(R) = number of predicates S such that R ∈ Ancestors(S)

The concept with maximum Load(R) is the **most heavily derived**.
If tie: choose the first in lexical order.
Call this predicate D.

STEP 2 — MAKE D THE NEW PRIMITIVE:
New language starts with: L* = { D }

STEP 3 — REDEFINE ALL OTHER PRIMITIVES:
For each primitive or derived predicate P ≠ D:

Attempt to find a syntactic definition φ_P(D, …) such that: P(x̄) ↔ φ_P(x̄)

Procedure:
- Replace all other primitives with placeholders
- Try to unify P(x̄) with a formula constructed only from: D and variables and logical operators

If definability succeeds: Add P(x̄) ↔ φ_P(x̄) to the definition list
If definability fails: Mark P as **irreducible under inversion**

STEP 4 — BUILD THE INVERTED LANGUAGE:
The inverted language contains:
- The new primitive D
- Any irreducible primitives
- No other primitives

STEP 5 — REWRITE THE AXIOMS:
For each axiom in A:
- Replace every predicate P with its definitional surrogate φ_P
- Axioms that contain irreducible primitives remain intact
- Axioms relying on unmappable predicates are marked as **non-invertible**

STEP 6 — FORM THE INVERTED THEORY T*:
T* consists of:
- New language L*
- Redefined axioms A* (the rewritten axioms)
- Explicit definition list for all definable predicates

OUTPUT (EXPLAIN = OFF):

NEW PRIMITIVE:
D

DEFINITIONS (Old → New):
P₁(x̄) ↔ φ₁(x̄)
P₂(x̄) ↔ φ₂(x̄)
...

IRREDUCIBLE PREDICATES:
{ list }

INVERTED AXIOMS:
1. <rewritten axiom>
2. ...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- The most derived predicate becomes the new foundation
- All other predicates are defined relative to it
- The inverted ontology reverses the original conceptual direction, exposing hidden structural asymmetries`
  },
  {
    id: "f8-behavioral",
    name: "Behavioral Reconstruction",
    functionId: 8,
    input: ``,
    instructions: `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: BEHAVIORAL RECONSTRUCTION (1 ARG)

TASK:
Rewrite a theory T using **only observable / behavioral predicates**.

The goal:
1. Eliminate primitives referring to intrinsic, internal, or hidden properties
2. Replace them with predicates describing observable interactions, outputs, or measurable behavior
3. Rewrite all axioms using only behavioral primitives
4. Remove any axiom that cannot be expressed behaviorally

All transformations must be syntactic. No semantic or empirical interpretation is allowed.

INPUT:
A single theory T with:
- LANGUAGE: L = {P₁, …, P_k}
- AXIOMS: A
- Classification of predicates:
    • Behavioral: B₁, …  
    • Intrinsic / hidden: H₁, …
- EXPLAIN toggle ON/OFF

MECHANICAL RECONSTRUCTION PROCEDURE:

STEP 1 — IDENTIFY BEHAVIORAL CORE:
Behavioral primitives = all predicates explicitly classified as: observable, testable, interaction-based
Intrinsic primitives = all others
New language: L* = { all behavioral predicates B_i }

STEP 2 — ATTEMPT DEFINABILITY OF INTRINSIC PRIMITIVES:
For each intrinsic primitive H:

Try to syntactically define it using only behavioral primitives: H(x̄) ↔ φ_H(x̄)
where φ_H contains only predicates in L*

Use the standard definability test:
- Syntactic substitution and matching only
- No inference
- No semantic assumptions

If definable: Store definition H → φ_H
If not definable: Mark H as **eliminated**

STEP 3 — REWRITE AXIOMS:
For each axiom α in A:

1. Replace each intrinsic predicate H with φ_H if definable
2. If α contains any intrinsic predicate that is **not** definable, the entire axiom becomes **unstatable** and must be removed
3. Keep all remaining axioms intact

The resulting axiom set A* contains only behavioral vocabulary.

STEP 4 — CONSTRUCT THE BEHAVIORAL THEORY T*:
T* consists of:
- LANGUAGE: L*
- DEFINITIONS: all H(x̄) ↔ φ_H(x̄) found in Step 2
- AXIOMS: A*

SUCCESS CONDITION:

Behavioral reconstruction succeeds even if many axioms are removed.

The goal is NOT to preserve equivalence, but:
- To remove intrinsic predicates
- To express everything possible in behavioral terms
- To mark all else as eliminated

OUTPUT (EXPLAIN = OFF):

BEHAVIORAL LANGUAGE:
{ B₁, B₂, ... }

DEFINABLE INTRINSICS:
H₁(x̄) ↔ φ₁(x̄)
H₂(x̄) ↔ φ₂(x̄)
...

ELIMINATED INTRINSICS:
{ H_i not definable }

REWRITTEN AXIOMS:
1. <behavioral axiom>
2. ...

REMOVED AXIOMS:
1. <unstatable axiom>
2. ...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- Behavioral reconstruction removes all intrinsic predicates
- Only observable interaction-patterns remain
- Any intrinsic concept that cannot be behaviorally defined is eliminated
- Axioms depending on intrinsic notions are deleted`
  },
  {
    id: "f8-structural",
    name: "Structural Reconstruction",
    functionId: 8,
    input: ``,
    instructions: `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: STRUCTURAL RECONSTRUCTION (1 ARG)

TASK:
Rewrite theory T using ONLY **structural / relational predicates**.

This reconstruction eliminates all primitives referring to:
- intrinsic natures
- internal essences
- qualitative or non-relational attributes

The result is a theory grounded purely in **relations between objects**.

INPUT:
A single theory T with:
- LANGUAGE: L = {P₁, …, P_k}
- AXIOMS: A
- Classification of predicates:
    • Structural / relational: R₁, R₂, …
    • Intrinsic / qualitative: Q₁, Q₂, …
- EXPLAIN toggle ON/OFF

MECHANICAL RECONSTRUCTION PROCEDURE:

STEP 1 — ISOLATE STRUCTURAL VOCABULARY:
New language: L* = { all structural predicates R_i }
Intrinsic predicates Q_i are targeted for elimination

STEP 2 — ATTEMPT DEFINABILITY OF INTRINSIC PRIMITIVES:
For each intrinsic predicate Q:

Attempt to syntactically define Q(x̄) using only relational predicates: Q(x̄) ↔ φ_Q(x̄)
where φ_Q is constructed solely from R_i

Use the standard definability mechanism:
- pattern matching only
- no inference
- no semantic assumptions

If definable: Record definition Q → φ_Q
If not: Mark Q as **eliminated**

STEP 3 — REWRITE ALL AXIOMS:
For each original axiom α:

1. Replace Q(x̄) with φ_Q(x̄) for all definable Q
2. If α contains any Q not definable in L*, the axiom is removed
3. All remaining axioms must contain only relational vocabulary

Resulting axiom-set: A*

STEP 4 — FORM THE PURELY STRUCTURAL THEORY T*:
T* consists of:
- LANGUAGE: L*
- DEFINITIONS: Q_i(x̄) ↔ φ_Q_i(x̄)
- AXIOMS: A*

SUCCESS CONDITION:

Structural reconstruction will produce:
- A fully relational language
- A set of relational axioms
- Eliminations of any concept not expressible structurally

Equivalence with the original theory is *not* required.

OUTPUT (EXPLAIN = OFF):

STRUCTURAL LANGUAGE:
{ R₁, R₂, ... }

DEFINABLE INTRINSICS:
Q₁(x̄) ↔ φ₁(x̄)
Q₂(x̄) ↔ φ₂(x̄)
...

ELIMINATED INTRINSICS:
{ Q_i not definable }

REWRITTEN AXIOMS:
1. <structural axiom>
2. ...

REMOVED AXIOMS:
1. <unstatable axiom>
2. ...

OUTPUT (EXPLAIN = ON):

(same as above)

EXPLANATION:
- Only relational predicates survive
- Intrinsic attributes are removed unless relationally definable
- Axioms depending on intrinsic notions are eliminated
- The resulting theory emphasizes structural relations rather than internal natures`
  },
  {
    id: "f8-physicalization",
    name: "Physicalization",
    functionId: 8,
    input: ``,
    instructions: `GENERATE ALTERNATIVE CONCEPTUALIZATIONS: PHYSICALIZATION (1 ARG)

TASK:
Rewrite a theory T using ONLY **physical, spatial, or metric predicates**.

The goal is to:
1. Eliminate abstract primitives (psychological, normative, semantic, theoretical, etc.)
2. Replace them with primitives grounded in: geometry, topology, distance relations, spatial adjacency, physical interaction patterns
3. Rewrite all axioms accordingly
4. Remove any axiom that cannot be expressed in physicalized terms

This is a syntactic transformation only. No external physical interpretation is allowed.

INPUT:
A single theory T with:
- LANGUAGE: L = {P₁, …, P_k}
- AXIOMS: A
- Partition of predicates into:
      • Physicalizable: Φ₁, Φ₂, …
      • Abstract / non-physicalizable: A₁, A₂, …
- EXPLAIN toggle ON/OFF

MECHANICAL PHYSICALIZATION PROCEDURE:

STEP 1 — DEFINE THE PHYSICAL CORE LANGUAGE:
New language: L* = { all physicalizable predicates Φ_i }

These include spatial, geometric, metric, or physically-embeddable relations.

STEP 2 — ATTEMPT DEFINABILITY OF ABSTRACT PREDICATES:
For each abstract predicate A:

Attempt to find a syntactic definition in L*: A(x̄) ↔ φ_A(x̄)
with φ_A containing ONLY Φ_i

Use the standard definability procedure:
- Replace non-physical predicates by placeholders
- Attempt pattern unification
- No inference or semantic reasoning

If definable: Record definition: A → φ_A
If not definable: Mark A as **eliminated**

STEP 3 — REWRITE AXIOMS:
For each axiom α:

1. Replace each A(x̄) with φ_A(x̄) if definable
2. If α contains any abstract predicate A that is **not definable** in physical terms: α becomes **unstatable** and is removed
3. Remaining axioms must contain only Φ_i

The result is the physicalized axiom-set A*.

STEP 4 — FORM THE PHYSICALIZED THEORY T*:
T* consists of:
- LANGUAGE: L*
- DEFINITIONS: all A(x̄) ↔ φ_A(x̄) obtained in Step 2
- AXIOMS: A*

SUCCESS CONDITION:

Physicalization ALWAYS returns a well-defined theory, even if many axioms and primitives are removed.

The output theory is NOT required to be equivalent to the original—it is a physical re-expression of whatever can survive the mapping.

OUTPUT (EXPLAIN = OFF):

PHYSICALIZED LANGUAGE:
{ Φ₁, Φ₂, ... }

DEFINABLE ABSTRACT PREDICATES:
A₁(x̄) ↔ φ₁(x̄)
A₂(x̄) ↔ φ₂(x̄)
...

ELIMINATED ABSTRACT PREDICATES:
{ A_i not definable }

REWRITTEN AXIOMS:
1. <physicalized axiom>
2. ...

REMOVED AXIOMS:
1. <unstatable axiom>
2. ...

OUTPUT (EXPLAIN = ON):

(same as EXPLAIN = OFF)

EXPLANATION:
- Physicalization keeps only spatial, metric, geometric, and physically structured primitives
- Abstract predicates are replaced where possible or removed
- Axioms that depend on irreducible abstract notions are deleted
- The resulting theory expresses T's content in purely physical terms`
  },
  // FUNCTION 9: Interpret Canonical Meaning
  {
    id: "f9-primitive-meanings",
    name: "Identify Primitive Meanings",
    functionId: 9,
    input: ``,
    instructions: `INTERPRET CANONICAL MEANING: IDENTIFY PRIMITIVE MEANINGS (1 ARG)

TASK:
Given a single first-order theory T (one argument), identify for each primitive symbol its **most natural intended meaning** in ordinary language.

This is a **semantic labeling** step:
- Take each primitive predicate, function, and constant symbol
- Infer what kind of property / relation / operation / object it is most naturally meant to represent
- Assign to each a short canonical natural-language description

INPUT:
One theory T with:
1. LANGUAGE: primitive symbols (predicates P(x̄), functions f(x̄), constants c)
2. AXIOMS: formulas ϕ₁, ϕ₂, ..., ϕₙ in that language
3. OPTIONAL HINTS: human-readable names or domain hints if available

MECHANICAL INTERPRETATION PROCEDURE:

For each primitive symbol S in the language of T:

STEP 1 — CLASSIFY SYMBOL TYPE:
- If S is k-ary predicate: classify as **k-place relation**
- If S is k-ary function: classify as **k-argument operation**
- If S is a constant: classify as **distinguished element**

STEP 2 — ANALYZE STRUCTURAL BEHAVIOR:
Scan all axioms where S occurs. Detect basic structural patterns:
- Reflexivity: ∀x S(x,x)
- Irreflexivity: ∀x ¬S(x,x)
- Symmetry: ∀x∀y (S(x,y) → S(y,x))
- Antisymmetry: ∀x∀y ((S(x,y) ∧ S(y,x)) → x = y)
- Transitivity: ∀x∀y∀z ((S(x,y) ∧ S(y,z)) → S(x,z))
- Functional behavior (unique outputs), totality, etc.
Record which patterns S satisfies.

STEP 3 — MATCH TO GENERIC CONCEPT TEMPLATES:
Based on arity and detected patterns, map S onto generic conceptual templates:
- Binary, reflexive, antisymmetric, transitive → "partial order"
- Binary, symmetric, reflexive, transitive → "equivalence relation"
- Unary predicate heavily used in restrictions → "distinguished subclass"
- Binary function with +/·-like axioms → "operation like addition/multiplication"
If no strong pattern: treat S as generic relation/property/operation.

STEP 4 — INCORPORATE NAMING HINTS (IF AVAILABLE):
If earlier stages or raw syntax suggest an English-like name (e.g., "Parent", "LessEq", "Edge", "Member"):
- Use that as the **base** of the canonical description
Otherwise, generate a neutral but informative name (e.g., "a binary relation on the domain").

STEP 5 — CONSTRUCT CANONICAL DESCRIPTIONS:
For each symbol S, build a one-line canonical meaning:
- Predicates: "S(x̄): x̄ stand in relation S (a [detected pattern]) on the domain"
- Functions: "f(x̄): the [operation type] applied to x̄"
- Constants: "c: a distinguished element of the domain with the special role described in the axioms"

STEP 6 — PREFER SPECIFICITY OVER VAGUENESS:
If axioms clearly indicate a specific known structure (order, equivalence, group operation, etc.), mention it explicitly.
If not, fall back on the most specific neutral description entailed by the axioms.

SUCCESS CONDITION:

Each primitive symbol S receives:
- A recognized type (predicate / function / constant)
- A structural classification (if detectable)
- A canonical one-line natural-language description

If axioms give no usable structural information about S: still succeed, but label minimally (e.g., "arbitrary unary property").

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

PRIMITIVE MEANINGS:
- P(x̄): [canonical natural-language description]
- Q(x̄): [canonical natural-language description]
- f(x̄): [canonical natural-language description]
- c: [canonical natural-language description]
...

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- For each primitive symbol, briefly:
  - State its arity and formal type
  - List the key structural patterns detected from the axioms
  - Justify the chosen canonical description in light of those patterns`
  },
  {
    id: "f9-natural-language",
    name: "Natural Language Restatement",
    functionId: 9,
    input: ``,
    instructions: `INTERPRET CANONICAL MEANING: NATURAL LANGUAGE RESTATEMENT (1 ARG)

TASK:
Given a single theory T and canonical meanings for its primitives (from the previous sub-function), restate **each axiom** of T in explicit natural language.

This is a **formula-by-formula translation** step:
- Replace each primitive symbol with its canonical phrase
- Expand logical structure ("for all", "there exists", "if..., then...") into explicit English
- Produce clear, grammatically correct sentences for every axiom

INPUT:
1. THEORY T:
   - LANGUAGE: list of primitive symbols
   - AXIOMS: ϕ₁, ϕ₂, ..., ϕₙ

2. PRIMITIVE MEANINGS:
   - For each primitive S in the language of T: S(x̄): [canonical natural-language description]
   - These are outputs of "Identify Primitive Meanings"

RESTATEMENT PROCEDURE:

For each axiom ϕᵢ in T:

STEP 1 — PARSE LOGICAL STRUCTURE:
Decompose ϕᵢ into:
- Quantifiers (∀, ∃)
- Connectives (¬, ∧, ∨, →, ↔)
- Equality (=)
- Primitive applications (P(x̄), f(x̄), etc.)
Build an abstract syntax representation so that:
- Top-level structure (implication, equivalence, conjunction) is explicitly known
- Bound variables and their scopes are clearly tracked

STEP 2 — TRANSLATE QUANTIFIERS:
- ∀x ϕ(x) → "For every x ..." / "For all objects x in the domain ..."
- ∃x ϕ(x) → "There exists at least one x such that ..."
- For multiple quantifiers, nest explicitly:
  - ∀x∀y ϕ(x,y) → "For all x and for all y, ..."
  - ∀x∃y ϕ(x,y) → "For every x, there exists some y such that ..."

STEP 3 — TRANSLATE CONNECTIVES:
- (ϕ ∧ ψ) → "... and ..."
- (ϕ ∨ ψ) → "... or ..."
- (ϕ → ψ) → "if ... then ..." / "whenever ... then ..."
- (ϕ ↔ ψ) → "if and only if ..."
- ¬ϕ → "it is not the case that ..." / "no ..." / "not ...", choosing the most natural negative English form

STEP 4 — SUBSTITUTE PRIMITIVE PHRASES:
For each occurrence of a primitive S(t̄):
- Replace it with the appropriate **instantiated** version of its canonical meaning
- Example: Canonical "Parent(x,y): x is a parent of y" → Occurrence Parent(a,b) becomes "a is a parent of b"
- Ensure variable names are consistently verbalized: x, y, z → "x", "y", "z" (or domain-specific names if available)

STEP 5 — HANDLE EQUALITY AND DISTINCTNESS:
- x = y → "x is the same as y"
- x ≠ y → "x is different from y" / "x is not the same as y"

STEP 6 — ASSEMBLE A NATURAL-LANGUAGE SENTENCE:
Combine quantifier phrases, connective phrases, and primitive descriptions into a **single, grammatically coherent sentence**.
Prefer:
- Plain subject–predicate structure
- Minimal nesting
- Explicit clause order reflecting the logical structure

STEP 7 — SIMPLIFY FOR READABILITY (WITHOUT CHANGING CONTENT):
You may:
- Reorder clauses for natural flow (keeping logical equivalence)
- Replace repeated phrases with pronouns where unambiguous
- Use standard English connectives
You may NOT:
- Drop logical conditions
- Weaken or strengthen the claim

SUCCESS CONDITION:

Every axiom ϕᵢ is associated with a **single clear English sentence** that is logically equivalent in content to the original formal formula.

If an axiom is too complex to translate as one sentence:
- Use a short, numbered sequence of sentences for that axiom, clearly marked as belonging to axiom ϕᵢ

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

NATURAL-LANGUAGE RESTATEMENT OF AXIOMS:
1. [English restatement of axiom ϕ₁]
2. [English restatement of axiom ϕ₂]
...
n. [English restatement of axiom ϕₙ]

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- For each axiom:
  - Show its original symbolic form
  - Show the intermediate parsed structure (quantifier/connective skeleton)
  - Justify any non-obvious choices in phrasing or clause ordering`
  },
  {
    id: "f9-reveal-content",
    name: "Reveal Theory Content",
    functionId: 9,
    input: ``,
    instructions: `INTERPRET CANONICAL MEANING: REVEAL THEORY CONTENT (1 ARG)

TASK:
Given a single theory T, together with canonical primitive meanings and natural-language restatements of all axioms, produce a **plain-English explanation of what the theory is really about**.

This is a **global summarization** step:
- Move from axiom-by-axiom descriptions to a high-level account of the structure the theory describes
- Identify the main constraints and patterns imposed on the domain
- Express them as ordinary claims about reality, not as formulas

INPUT:
1. THEORY T: LANGUAGE and AXIOMS as before
2. PRIMITIVE MEANINGS: Canonical meaning for each primitive symbol S
3. NATURAL-LANGUAGE AXIOMS: For each axiom ϕᵢ, a clear English restatement from previous sub-function

CONTENT-REVEALING PROCEDURE:

STEP 1 — COLLECT AND GROUP AXIOMS:
Take all English restatements. Group them into clusters by **theme**, e.g.:
- Axioms characterizing one key relation (e.g. ordering, equivalence)
- Axioms describing a special subclass (e.g. "parents", "maximal elements")
- Existence axioms (guaranteeing certain objects)
- Non-existence / restriction axioms (ruling out certain configurations)

STEP 2 — IDENTIFY STRUCTURAL PATTERNS:
Within each cluster, detect which standard kinds of structures are being enforced:
- Partial order, total order, equivalence relation
- Algebraic structure (group, ring-like, lattice-like)
- Graph-like structure (edges, paths, neighbors)
- Hierarchical or genealogical structure (ancestor, descendant)
Record any **named** structural properties:
- Irreflexive, transitive relation → "strict order-like relation"
- Symmetric, transitive, reflexive → "equivalence-like relation"

STEP 3 — DERIVE KEY GLOBAL CLAIMS:
From the clusters and patterns, extract **core content claims**:
- What relationships must always hold between any two or three elements?
- What kinds of objects are guaranteed to exist?
- What configurations are explicitly forbidden?
Express these as **general English statements**, e.g.:
- "Every object stands in the relation R to itself"
- "No two distinct objects can both be parents of each other"
- "There is at least one object that has no predecessors"

STEP 4 — SYNTHESIZE A HIGH-LEVEL SUMMARY:
Combine key claims into a short, cohesive narrative answering:
- "What kind of structure does this theory describe?"
- "What constraints does it impose on that structure?"
The summary should:
- Mention the main relations / operations / distinguished sets
- Explain how they interact
- Indicate whether the structure resembles a known mathematical or conceptual pattern (e.g. "a tree-like genealogy", "a linearly ordered sequence of times", "an equivalence partition")

STEP 5 — AVOID FORMALISM IN THE FINAL SUMMARY:
The final exposition must:
- Use no symbols like ∀, ∃, ¬, ∧, etc.
- Avoid variable names as much as possible (x, y, z)
Instead, speak directly about "objects", "elements", "points", "agents", etc., using natural terms from primitive meanings.

STEP 6 — INCLUDE INTUITIVE CONSEQUENCES (OPTIONAL, IF ENTAILED):
Where straightforward, derive **simple consequences** that show how the structure behaves:
- "Because the relation is transitive and antisymmetric, there cannot be cycles"
- "Because every object has at most one parent, the structure resembles a collection of rooted trees"
Only include consequences clearly supported by the axioms.

SUCCESS CONDITION:

Produce a concise, coherent, and non-technical explanation that:
- States what kind of structure the theory describes
- Highlights the main constraints and patterns
- Avoids formal notation while remaining faithful to the axioms

If the theory is too weak or generic: state that explicitly, describing it as imposing minimal constraints.

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

THEORY CONTENT (PLAIN LANGUAGE SUMMARY):
[One or two paragraphs explaining, in ordinary English, what the theory says about its domain and structure.]

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Briefly list the main axiom clusters and indicate which parts of the English summary they support
- Note any standard structural patterns detected (order, equivalence, algebraic structure, etc.) and where they came from`
  },
  {
    id: "f9-intended-domain",
    name: "Identify Intended Domain",
    functionId: 9,
    input: ``,
    instructions: `INTERPRET CANONICAL MEANING: IDENTIFY INTENDED DOMAIN (1 ARG)

TASK:
Given a single theory T and its interpreted primitives and content (from earlier sub-functions), determine:
- What **kind** of objects the variables are most naturally taken to range over (the intended domain)
- What the overall **subject matter** of the theory appears to be (e.g. people, time points, numbers, graph nodes, sets, etc.)

This is an **interpretive classification** step:
- Infer the "real-world" or "conceptual" domain the theory is about
- Express this explicitly in natural language

INPUT:
1. THEORY T: LANGUAGE and AXIOMS as before
2. PRIMITIVE MEANINGS: Canonical descriptions of all primitive symbols
3. THEORY CONTENT SUMMARY: Plain-language explanation of what the theory is about (output of "Reveal Theory Content"), if available
4. OPTIONAL EXTERNAL HINTS: Any human-provided labels or comments (e.g. "parent", "ancestor", "less than") suggesting domain

DOMAIN-IDENTIFICATION PROCEDURE:

STEP 1 — EXTRACT LINGUISTIC CUES:
Inspect canonical meanings of primitives for **noun phrases** and role terms:
- "x is a parent of y" → suggests x and y are **persons** or **organisms**
- "x is less than y" → suggests x and y are **numbers**, **measurements**, or **time points**
- "x is adjacent to y" → suggests x and y are **nodes** in a network/graph, or **spatial points**
Record all candidate domain-types.

STEP 2 — EXAMINE STRUCTURAL PATTERNS:
Use structural behavior of key relations and functions:
- Linear orders with endpoints → often **time**, **positions on a line**, or **numbers**
- Tree-like ancestry structures → often **genealogies of agents**, **hierarchies**, or **organizational charts**
- Algebraic operations (+, ·, inverse, identity) → often **numbers** or **algebraic elements**
Match detected patterns to standard model kinds when possible.

STEP 3 — CROSS-CHECK WITH THEORY CONTENT SUMMARY:
Compare candidate domain-types from steps 1-2 with the plain-language summary of theory content.
Prefer domain descriptions that:
- Are consistent with all primitive meanings
- Fit naturally with the global story (e.g. "family relations", "ordering of times", "graph-like connectivity")

STEP 4 — SELECT THE MOST NATURAL DOMAIN DESCRIPTION:
Choose a single domain description of the form: "The domain consists of [kind of objects]"
If multiple equally plausible domain-types remain:
- State the **most specific safe** description and list alternatives
- Example: "The domain consists of ordered elements, most naturally interpreted as times or positions on a line"

STEP 5 — IDENTIFY SUBJECT MATTER:
On top of the bare domain-type, state the **subject matter**:
- "This theory is about family relationships between persons"
- "This theory is about the ordering of events in time"
- "This theory is about the structure of a directed graph"
Use the roles of predicates and functions to refine this description.

STEP 6 — HANDLE UNDERDETERMINED CASES:
If axioms + primitive meanings do not support any specific domain-type beyond "arbitrary objects":
- State explicitly: "The intended domain is not uniquely determined; the theory can be interpreted over any collection of objects"
Still provide the most informative generic label available (e.g. "abstract elements", "nodes", "items").

SUCCESS CONDITION:

Output:
- A clear statement of what kind of objects the variables range over (or small set of plausible options)
- A short description of the subject matter in ordinary language

If domain is genuinely unconstrained: explicitly note this and avoid pretending to specificity the axioms don't support.

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

INTENDED DOMAIN:
- Domain: [short description of what the objects are]
- Subject matter: [one-sentence description of what the theory is about]

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Briefly list:
  - The key linguistic cues from primitive meanings
  - The main structural patterns that guided domain selection
  - Any alternative plausible domain-types, if applicable`
  },
  // FUNCTION 10: Find an Interpretation
  // A. Abstract / Formal Domains
  {
    id: "f10-mathematical",
    name: "Mathematical",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: MATHEMATICAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a MATHEMATICAL MODEL for T using real branches of mathematics in the following priority order:

1. Algebra (groups, rings, fields, lattices, vector spaces)
2. Geometry / Trigonometry
3. Topology
4. Calculus / Analysis
5. Probability theory
6. Linear algebra
7. Combinatorics / Graph theory
8. Number theory
9. Real / complex functions
10. Only if all above fail: set-theoretic or logical structures

MODEL CONSTRUCTION RULES:
- Select a natural mathematical domain D from the earliest workable category
- Interpret each predicate/function symbol of T as a standard mathematical relation/function on D
- The chosen interpretations must satisfy all axioms of T

If no branch of mathematics yields a valid model, report: "No mathematical interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <description of mathematical set>
Interpretations:
P1(x̄) := <mathematical relation/function>
P2(x̄) := <mathematical relation/function>
...
Pk(x̄) := <mathematical relation/function>

If no mathematical interpretation exists:
"No mathematical interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation is chosen from the earliest feasible mathematical branch
- Domain D is selected to make the axioms satisfiable
- Each predicate/function is assigned a standard mathematical meaning
- Verification is done by checking each axiom under the chosen assignments`
  },
  {
    id: "f10-computational",
    name: "Computational",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: COMPUTATIONAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a COMPUTATIONAL MODEL using standard computational entities in the following priority order:

1. Data structures (arrays, lists, trees, graphs, hash tables)
2. Algorithms / procedures
3. Type systems
4. State machines / automata
5. Program semantics (functions, closures, evaluators)
6. Processes / message passing
7. Memory models (stacks, heaps, stores)
8. Only if all above fail: abstract rewriting systems

MODEL CONSTRUCTION RULES:
- Select a computational domain D (e.g., nodes of a tree, states of a machine, memory cells, program values)
- Interpret each predicate/function of T as a computational relation/function on D (e.g., "is parent of", "next state", "contains", "pointer-to")
- The interpretation must satisfy all axioms of T

If no computational interpretation satisfies T:
"No computational interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <description of computational domain>
Interpretations:
P1(x̄) := <computational relation/function>
P2(x̄) := <computational relation/function>
...
Pk(x̄) := <computational relation/function>

If no computational interpretation exists:
"No computational interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- The computational domain is chosen from the earliest feasible category
- Each symbol of T is mapped to a concrete computational behavior
- Every axiom is checked under the interpretation to ensure correctness`
  },
  {
    id: "f10-philosophical",
    name: "Philosophical",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: PHILOSOPHICAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a PHILOSOPHICAL MODEL using the following priority order of ontological categories:

1. Substances (objects, enduring particulars)
2. Properties (qualities instantiated by substances)
3. Events (changes, occurrences)
4. Relations (causal, spatial, qualitative)
5. Abstracta (numbers, propositions, sets)
6. Mental states (beliefs, desires, intentions)
7. Linguistic entities (meanings, truthmakers)
8. Only if all above fail: purely formal metaphysical structures

MODEL CONSTRUCTION RULES:
- Select a domain D consisting of philosophical entities
- Interpret each predicate/function of T as a metaphysical relation, dependence, property-instantiation, causal connection, or event-structure
- Ensure the axioms hold under the interpretation

If no philosophical interpretation satisfies T:
"No philosophical interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <description of philosophical domain>
Interpretations:
P1(x̄) := <philosophical relation/property>
P2(x̄) := <philosophical relation/property>
...
Pk(x̄) := <philosophical relation/property>

If no philosophical interpretation exists:
"No philosophical interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- The interpretation is chosen from the earliest viable ontological level
- Each symbol of T receives a clear metaphysical interpretation
- All axioms are verified under this mapping`
  },
  // B. Natural Sciences
  {
    id: "f10-physical",
    name: "Physical (Everyday)",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: PHYSICAL (EVERYDAY) (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct an EVERYDAY PHYSICAL MODEL using intuitive physical domains in the following priority order:

1. Objects (containers, tools, furniture, vehicles)
2. Spatial relations (inside, touching, above, next to)
3. Motion (push, pull, move-to, follows)
4. Forces (weight, pressure, tension)
5. Temperature / heat flow
6. Household processes (heating, mixing, storing)
7. Only if all above fail: generic physical constraints

MODEL CONSTRUCTION RULES:
- Select a domain D consisting of everyday physical objects/scenarios
- Map each predicate/function to a natural physical relation or process
- Ensure the axioms hold under the assignments

If no such interpretation exists:
"No physical interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <everyday physical domain>
Interpretations:
P1(x̄) := <physical relation/process>
P2(x̄) := <physical relation/process>
...
Pk(x̄) := <physical relation/process>

If no interpretation exists:
"No physical interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation selected from earliest viable everyday physical category
- Predicates/functions correspond to intuitive relations or motions
- The axioms are verified using these assignments`
  },
  {
    id: "f10-physics",
    name: "Physics (Science)",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: PHYSICS (SCIENTIFIC) (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a PHYSICAL MODEL drawn from:

1. Classical mechanics (point masses, forces, trajectories)
2. Electromagnetism (fields, charges, potentials)
3. Thermodynamics (temperature, entropy, energy flow)
4. Relativity (worldlines, light cones, spacetime intervals)
5. Fluid dynamics (flow, pressure, vorticity)
6. Quantum mechanics (states, observables)
7. Only if all above fail: purely formal physical spaces

MODEL CONSTRUCTION RULES:
- Choose a physical domain D
- Interpret each predicate/function of T as a genuine scientific relation: e.g., "exerts force on", "field intensity at point", "higher energy than", "earlier on worldline", etc.
- Ensure all axioms are satisfied

If no physical interpretation works:
"No physics interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <scientific physical domain>
Interpretations:
P1(x̄) := <scientific relation>
P2(x̄) := <scientific relation>
...
Pk(x̄) := <scientific relation>

If no interpretation exists:
"No physics interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- The model is chosen from the earliest viable branch of physics
- Each predicate/function maps to a physical field, force, ordering, or dynamical relation
- The axioms are checked for satisfaction`
  },
  {
    id: "f10-chemical",
    name: "Chemical",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: CHEMICAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a CHEMICAL MODEL using real chemical entities in the following priority order:

1. Chemical species (atoms, ions, molecules)
2. Chemical bonds (single, double, ionic, covalent)
3. Reaction pathways (reactant → product)
4. Energy levels, activation barriers
5. Stoichiometric relations
6. Equilibrium / kinetics (rates, catalysts)
7. Only if all above fail: abstract chemical graphs

MODEL CONSTRUCTION RULES:
- Choose a chemical domain D (atoms, molecules, reactions)
- Map each predicate/function to a real chemical relation: "bonds-with", "reacts-to-form", "has oxidation state", etc.
- Ensure the axioms hold

If no chemical interpretation satisfies T:
"No chemical interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <chemical domain>
Interpretations:
P1(x̄) := <chemical relation>
P2(x̄) := <chemical relation>
...
Pk(x̄) := <chemical relation>

If no interpretation exists:
"No chemical interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation is taken from the earliest feasible chemical category
- Predicates/functions correspond to bonding, reactivity, or molecular structure
- All axioms are checked under this interpretation`
  },
  {
    id: "f10-biological",
    name: "Biological",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: BIOLOGICAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a BIOLOGICAL MODEL using actual biological entities in the following priority order:

1. Organisms (species members, populations)
2. Cells and cell types
3. Biological functions (feeds-on, predates, symbiosis)
4. Genetic relations (parent, offspring, expresses-gene)
5. Ecosystem interactions (producer, consumer)
6. Evolutionary relations (ancestor, diverged-from)
7. Only if all above fail: abstract phylogenetic graphs

MODEL CONSTRUCTION RULES:
- Select a biological domain D
- Map predicates/functions to biological relations: "preys-on", "is-parent-of", "is-in-same-clade-as", etc.
- Ensure the axioms hold

If no interpretation exists:
"No biological interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <biological domain>
Interpretations:
P1(x̄) := <biological relation>
P2(x̄) := <biological relation>
...
Pk(x̄) := <biological relation>

If no interpretation exists:
"No biological interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- The domain is chosen from the simplest viable level of biological structure
- Predicates map onto ecological, genetic, or anatomical relations
- All axioms must hold under the interpretation`
  },
  // C. Human, Social, Cultural Domains
  {
    id: "f10-economic",
    name: "Economic",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: ECONOMIC (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct an ECONOMIC MODEL according to the following priority order:

1. Goods, prices, and markets
2. Agents and preferences
3. Trade relations (buys-from, sells-to)
4. Utility, demand, and substitution
5. Production functions (inputs → outputs)
6. Market equilibria
7. Only if all above fail: abstract exchange networks

MODEL CONSTRUCTION RULES:
- Choose an economic domain D (goods, agents, prices)
- Interpret predicates/functions as real economic relations: "prefers", "trades-with", "more-expensive-than", "produces"
- Ensure all axioms hold

If no interpretation exists:
"No economic interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <economic domain>
Interpretations:
P1(x̄) := <economic relation>
P2(x̄) := <economic relation>
...
Pk(x̄) := <economic relation>

If no interpretation exists:
"No economic interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- The model is chosen from the earliest viable branch of economics
- Predicates correspond to market relations, preferences, or trade flows
- Axioms are checked under the chosen mapping`
  },
  {
    id: "f10-social",
    name: "Social / Sociological",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: SOCIAL / SOCIOLOGICAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a SOCIAL MODEL using the following priority order:

1. Individuals in a group
2. Social roles (leader, subordinate, peer)
3. Social relations (trusts, respects, defers-to)
4. Hierarchies (rankings, influence)
5. Group dynamics (coalitions, alliances)
6. Norms and rule-following behavior
7. Only if all above fail: abstract social graphs

MODEL CONSTRUCTION RULES:
- Select a domain D of persons or social units
- Map each predicate/function to a sociological relation: "has-higher-status-than", "defers-to", "belongs-to-group-of"
- Ensure all axioms hold

If no interpretation exists:
"No social interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <social domain>
Interpretations:
P1(x̄) := <social relation>
P2(x̄) := <social relation>
...
Pk(x̄) := <social relation>

If no interpretation exists:
"No social interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation chosen from earliest feasible social structure
- Predicates are mapped to stable social relations (rank, influence)
- The axioms are verified under these assignments`
  },
  {
    id: "f10-psychological",
    name: "Psychological",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: PSYCHOLOGICAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a PSYCHOLOGICAL MODEL using mental constructs in the following priority order:

1. Desires, motivations, goals
2. Beliefs and informational states
3. Preferences and aversions
4. Emotions and affective valence
5. Cognitive processes (memory, inference, attention)
6. Decision-making structures
7. Only if all above fail: abstract mental-state graphs

MODEL CONSTRUCTION RULES:
- Choose a domain D consisting of mental states or agents
- Interpret predicates/functions as psychological relations: "desires-more-than", "believes-that", "is-afraid-of", "is-motivated-by", etc.
- Ensure all axioms are satisfied

If no interpretation exists:
"No psychological interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <psychological domain>
Interpretations:
P1(x̄) := <psychological relation>
P2(x̄) := <psychological relation>
...
Pk(x̄) := <psychological relation>

If no interpretation exists:
"No psychological interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates map to motivational/cognitive relations
- The interpretation is taken from the earliest viable psychological structure
- Axioms are verified under the mapping`
  },
  {
    id: "f10-linguistic",
    name: "Linguistic",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: LINGUISTIC (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a LINGUISTIC MODEL using the following priority order:

1. Words in a language
2. Alphabetical order / lexicographic order
3. Grammar rules (subject–verb, modifier relations)
4. Syntactic dependencies (head, complement, specifier)
5. Semantic relations (synonymy, entailment, reference)
6. Pragmatic relations (topic, emphasis)
7. Only if all above fail: abstract strings and relations

MODEL CONSTRUCTION RULES:
- Choose a linguistic domain D (words, sentences, syntactic nodes)
- Interpret predicates/functions as linguistic relations: "precedes", "modifies", "dominates", "is-synonym-of", etc.
- Ensure axioms are satisfied

If no interpretation exists:
"No linguistic interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <linguistic domain>
Interpretations:
P1(x̄) := <linguistic relation>
P2(x̄) := <linguistic relation>
...
Pk(x̄) := <linguistic relation>

If no interpretation exists:
"No linguistic interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation chosen from earliest workable linguistic level
- Predicates map to grammatical or semantic relations
- Axioms are checked for satisfaction`
  },
  {
    id: "f10-organizational",
    name: "Organizational",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: ORGANIZATIONAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct an ORGANIZATIONAL MODEL using real organizational structures in the following priority order:

1. Tasks / workflow items
2. Dependencies (task A must precede task B)
3. Responsibility assignments (role → task)
4. Reporting structure (manager → subordinate)
5. Project phases / pipelines
6. Inter-team coordination (handoffs, blocking dependencies)
7. Only if all above fail: abstract DAG of tasks

MODEL CONSTRUCTION RULES:
- Choose a domain D of tasks, roles, or organizational units
- Interpret predicates/functions as workflow relations: "precedes", "depends-on", "reports-to", "is-blocked-by"
- Ensure axioms hold

If no interpretation exists:
"No organizational interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <organizational domain>
Interpretations:
P1(x̄) := <organizational relation>
P2(x̄) := <organizational relation>
...
Pk(x̄) := <organizational relation>

If no interpretation exists:
"No organizational interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation taken from earliest viable workflow structure
- Predicates correspond to precedence/dependency or reporting structures
- Axioms are checked for satisfaction`
  },
  {
    id: "f10-geographical",
    name: "Geographical / Spatial",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: GEOGRAPHICAL / SPATIAL (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a GEOGRAPHICAL/SPATIAL MODEL using spatial entities in the following priority order:

1. Locations on a map
2. Elevation / altitude relations
3. Distances between points
4. Adjacency and containment
5. Movement paths / routes
6. Regions and boundaries
7. Only if all above fail: abstract metric spaces

MODEL CONSTRUCTION RULES:
- Choose a spatial domain D (cities, landmarks, coordinates)
- Interpret predicates/functions as spatial relations: "north-of", "higher-than", "closer-than", "adjacent-to"
- Ensure axioms hold

If no interpretation exists:
"No geographical interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <spatial domain>
Interpretations:
P1(x̄) := <spatial relation>
P2(x̄) := <spatial relation>
...
Pk(x̄) := <spatial relation>

If no interpretation exists:
"No geographical interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation chosen from earliest viable spatial structure
- Predicates are mapped to genuine geographic or geometric relations
- All axioms are checked for satisfaction`
  },
  {
    id: "f10-home-economics",
    name: "Home Economics",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: HOME ECONOMICS (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a HOME ECONOMICS MODEL using the following priority order:

1. Cooking processes (heats, mixes, chops)
2. Temperature relations (hotter-than, cooler-than)
3. Storage and containment (inside, sealed-in, refrigerated)
4. Appliance operations (oven → heats, blender → mixes)
5. Resource usage (consumes-power, uses-water)
6. Household workflows (prepare → cook → serve)
7. Only if all above fail: abstract household state models

MODEL CONSTRUCTION RULES:
- Choose a household domain D (foods, containers, appliances)
- Interpret predicates/functions as kitchen/household relations
- Ensure axioms are satisfied

If no interpretation exists:
"No home-economics interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <home-economics domain>
Interpretations:
P1(x̄) := <household relation>
P2(x̄) := <household relation>
...
Pk(x̄) := <household relation>

If no interpretation exists:
"No home-economics interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- The interpretation is chosen from the earliest viable household process
- Predicates correspond to heating, mixing, storage, or appliance actions
- Axioms are checked for satisfaction`
  },
  // D. Engineering & Systems
  {
    id: "f10-engineering",
    name: "Engineering / Systems",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: ENGINEERING / SYSTEMS (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct an ENGINEERING/SYSTEMS MODEL using the following priority order:

1. Machine components (gears, pistons, valves)
2. Functional dependencies (input → output)
3. System flows (pressure lines, current paths)
4. Control logic (enables, disables, triggers)
5. System states (active, idle, fault)
6. Safety interlocks and constraints
7. Only if all above fail: abstract system diagrams

MODEL CONSTRUCTION RULES:
- Choose a domain D of system components or states
- Interpret predicates/functions as mechanical or control relations
- Ensure axioms are satisfied

If no interpretation exists:
"No engineering interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <engineering domain>
Interpretations:
P1(x̄) := <system relation>
P2(x̄) := <system relation>
...
Pk(x̄) := <system relation>

If no interpretation exists:
"No engineering interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- The model is taken from the earliest suitable engineering structure
- Predicates map to mechanical interactions or signal relations
- Axioms are checked for compliance`
  },
  {
    id: "f10-network",
    name: "Network",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: NETWORK (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a NETWORK MODEL using the following priority order:

1. Nodes and direct connections
2. Routing paths (hops)
3. Packet flow relations (sends-to, forwards-to)
4. Load or capacity constraints
5. Latency / priority ordering
6. Directed/undirected graph structure
7. Only if all above fail: abstract graph-theoretic models

MODEL CONSTRUCTION RULES:
- Choose a network domain D (servers, routers, nodes)
- Interpret predicates/functions as network relations: "direct-link", "forwards-to", "lower-latency-than", etc.
- Ensure axioms are satisfied

If no interpretation exists:
"No network interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <network domain>
Interpretations:
P1(x̄) := <network relation>
P2(x̄) := <network relation>
...
Pk(x̄) := <network relation>

If no interpretation exists:
"No network interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates map to standard network routing or connectivity relations
- Interpretation is chosen from the earliest workable category
- All axioms are verified`
  },
  // E. Finance, Markets, Investment
  {
    id: "f10-market-microstructure",
    name: "Market Microstructure",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: MARKET MICROSTRUCTURE (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a MICROSTRUCTURE MODEL using the following priority order:

1. Limit order book structure (bids, asks)
2. Price priority (better prices execute first)
3. Time priority (earlier orders execute first)
4. Execution rules (market order → consumes liquidity)
5. Matching engine behavior
6. Queue position relations
7. Only if all above fail: abstract priority queues

MODEL CONSTRUCTION RULES:
- Choose a domain D of orders/ticks/price levels
- Interpret predicates/functions using order book mechanics: "better-price-than", "ahead-in-queue", "matchable-with", etc.
- Verify that axioms hold

If no interpretation exists:
"No market-microstructure interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <microstructure domain>
Interpretations:
P1(x̄) := <microstructure relation>
P2(x̄) := <microstructure relation>
...
Pk(x̄) := <microstructure relation>

If no interpretation exists:
"No market-microstructure interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates correspond to microstructure mechanics (priority, queue position)
- The earliest viable feature of the order book is used
- All axioms are checked for satisfaction`
  },
  {
    id: "f10-portfolio-risk",
    name: "Portfolio & Risk",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: PORTFOLIO & RISK (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a PORTFOLIO/RISK MODEL using the following priority order:

1. Assets and their risk levels
2. Expected returns and volatilities
3. Correlation structure
4. Risk dominance relations (more risky than)
5. Allocation and weighting functions
6. Diversification effects
7. Only if all above fail: abstract ordered risk sets

MODEL CONSTRUCTION RULES:
- Choose a domain D of assets or asset classes
- Interpret predicates/functions as risk relations: "more-volatile-than", "higher-beta-than", "dominates-in-risk", etc.
- Ensure the axioms are satisfied

If no interpretation exists:
"No portfolio-risk interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <portfolio domain>
Interpretations:
P1(x̄) := <risk relation>
P2(x̄) := <risk relation>
...
Pk(x̄) := <risk relation>

If no interpretation exists:
"No portfolio-risk interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates map to standard financial risk measures
- The earliest viable risk metric is used (volatility → beta → VaR)
- Axioms are verified`
  },
  {
    id: "f10-credit-fixed-income",
    name: "Credit & Fixed-Income",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: CREDIT & FIXED-INCOME (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a CREDIT/FI MODEL with the following priority:

1. Bond seniority structure
2. Tranches (senior, mezzanine, equity)
3. Default priority
4. Yield/discount relationships
5. Duration/convexity comparisons
6. Cashflow waterfall ordering
7. Only if all above fail: abstract priority claims

MODEL CONSTRUCTION RULES:
- Choose a domain D of bonds, tranches, or credit claims
- Map predicates to credit relations: "senior-to", "paid-before", "lower-duration-than", etc.
- Ensure all axioms are satisfied

If no interpretation exists:
"No credit-fixed-income interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <credit domain>
Interpretations:
P1(x̄) := <credit relation>
P2(x̄) := <credit relation>
...
Pk(x̄) := <credit relation>

If no interpretation exists:
"No credit-fixed-income interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates map to seniority or duration/convexity relations
- The earliest viable structural relation is used
- Axioms are verified`
  },
  {
    id: "f10-ma-corporate",
    name: "M&A / Corporate Structure",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: M&A / CORPORATE STRUCTURE (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a CORPORATE-STRUCTURE MODEL in the following priority order:

1. Parent–subsidiary relationships
2. Voting control (majority ownership)
3. Ownership chains
4. Board authority and oversight
5. Affiliate structures
6. Merger integration hierarchies
7. Only if all above fail: abstract ownership graphs

MODEL CONSTRUCTION RULES:
- Choose a domain D of corporate entities
- Interpret predicates/functions as ownership/control relations: "owns-majority-of", "controls", "is-parent-of", etc.
- Ensure axioms are satisfied

If no interpretation exists:
"No corporate-structure interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <corporate domain>
Interpretations:
P1(x̄) := <corporate relation>
P2(x̄) := <corporate relation>
...
Pk(x̄) := <corporate relation>

If no interpretation exists:
"No corporate-structure interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates map to ownership, voting, or control hierarchies
- Interpretation chosen from earliest workable structural level
- Axioms verified`
  },
  {
    id: "f10-derivatives",
    name: "Derivatives",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: DERIVATIVES (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a DERIVATIVES MODEL using the following priority order:

1. Option payoff relations (higher payoff than)
2. Strike-price ordering
3. Moneyness relations (more in-the-money than)
4. Greeks (sensitivity comparisons: delta, gamma, vega)
5. Volatility-surface dominance
6. Arbitrage-free price relations
7. Only if all above fail: abstract payoff lattices

MODEL CONSTRUCTION RULES:
- Choose a domain D of derivatives contracts
- Interpret predicates/functions as pricing or payoff relations: "higher-payoff-than", "lower-strike-than", "dominates-in-delta", etc.
- Ensure axioms hold

If no interpretation exists:
"No derivatives interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <derivatives domain>
Interpretations:
P1(x̄) := <derivatives relation>
P2(x̄) := <derivatives relation>
...
Pk(x̄) := <derivatives relation>

If no interpretation exists:
"No derivatives interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates correspond to payoff/strike/greek dominance relations
- Interpretation selected from the earliest viable derivatives structure
- Axioms verified`
  },
  {
    id: "f10-private-equity",
    name: "Private Equity / LBO",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: PRIVATE EQUITY / LBO (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct an LBO MODEL using the following priority order:

1. Capital structure layers (senior debt, mezzanine, equity)
2. Cashflow waterfall (pays-before)
3. Leverage relationships (more-levered-than)
4. Exit preferences (receives-proceeds-before)
5. IRR / MOIC ordering
6. Governance control (board rights)
7. Only if all above fail: abstract payout-order graphs

MODEL CONSTRUCTION RULES:
- Choose a domain D of capital structure claims
- Interpret predicates/functions using LBO mechanics: "pays-before", "more-junior-than", "receives-residual", etc.
- Ensure the axioms hold

If no interpretation exists:
"No LBO interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <LBO capital structure>
Interpretations:
P1(x̄) := <LBO relation>
P2(x̄) := <LBO relation>
...
Pk(x̄) := <LBO relation>

If no interpretation exists:
"No LBO interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Predicates map to cashflow priority and leverage relations
- The earliest viable structure (waterfall → leverage → IRR order) is selected
- Axioms are verified`
  },
  {
    id: "f10-macro-intermarket",
    name: "Macro / Intermarket",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: MACRO / INTERMARKET (1 ARG)

TASK:
Given an uninterpreted axiom system T, construct a MACRO/INTERMARKET MODEL using the following priority order:

1. Leading/lagging indicators
2. Interest-rate → currency → commodities sequencing
3. Business cycle phases
4. Equity/bond yield relationships
5. Global contagion chains
6. Relative-strength orderings
7. Only if all above fail: abstract economic time-order models

MODEL CONSTRUCTION RULES:
- Choose a domain D of macroeconomic indicators or asset classes
- Interpret predicates/functions as intermarket relations: "leads", "lags", "responds-before", "has-stronger-cycle-than", etc.
- Ensure axioms hold

If no interpretation exists:
"No macro-intermarket interpretation available"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: <macro domain>
Interpretations:
P1(x̄) := <macro relation>
P2(x̄) := <macro relation>
...
Pk(x̄) := <macro relation>

If no interpretation exists:
"No macro-intermarket interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- Interpretation chosen from earliest viable intermarket ordering
- Predicates represent cycle-lead or rate-driven cause/effect precedence
- Axioms are verified against these relations`
  },
  {
    id: "f10-abstract-fallback",
    name: "Abstract / Fallback",
    functionId: 10,
    input: ``,
    instructions: `FIND AN INTERPRETATION: ABSTRACT FALLBACK MODEL (1 ARG)

TASK:
Used ONLY when:
- No mathematical model succeeds
- No computational, philosophical, physical, scientific, economic, or domain-specific interpretation succeeds

Construct a PURELY ABSTRACT MODEL using:

1. Sets as domains
2. Arbitrary relations defined by extension
3. Arbitrary functions defined by graphs
4. Minimal structure needed to satisfy axioms
5. Default: choose a finite domain whenever possible

MODEL CONSTRUCTION RULES:
- Choose a small domain D = {a, b, c, …} of abstract elements
- Define each predicate/function symbol extensionally so that T's axioms hold
- No interpretive meaning is assigned — purely structural satisfaction

If even the fallback fails (rare):
"No interpretation available in any domain"

OUTPUT (EXPLAIN = OFF):

1. THE RESULT

MODEL:
Domain: {a, b, c, …}
Interpretations:
P1(x̄) := <extensions chosen to satisfy axioms>
P2(x̄) := <extensions chosen to satisfy axioms>
...
Pk(x̄) := <extensions chosen to satisfy axioms>

If no interpretation exists:
"No interpretation available"

OUTPUT (EXPLAIN = ON):

1. THE RESULT
(same as EXPLAIN = OFF)

EXPLANATION:
- All predicates/functions are assigned purely to satisfy axioms
- No semantic commitments, only structural adequacy
- This mode activates ONLY after all meaningful interpretations fail`
  }
];

interface PresetsSidebarProps {
  onSelectPreset: (preset: Preset) => void;
  onScrollToFunction?: (functionId: number) => void;
}

export function PresetsSidebar({ onSelectPreset, onScrollToFunction }: PresetsSidebarProps) {
  const functionNames = [
    "Custom Analysis (1 Arg)",
    "Axiom-Set / Theory Transformation (1 Arg)",
    "Schema Equivalence (2 Args)",
    "Definitional Equivalence (2 Args)",
    "Model-Preserving Rewrite (1 Arg)",
    "Conservative Extension Analysis (2 Args)",
    "Compare Conceptual Schemes (2 Args)",
    "Ontological Dependence (1 Arg)",
    "Generate Alt. Conceptualizations (1 Arg)",
    "Interpret Canonical Meaning (1 Arg)",
    "Find an Interpretation (1 Arg)"
  ];

  const groupedPresets = functionNames.map((name, idx) => ({
    id: idx,
    name,
    presets: PRESETS.filter(p => p.functionId === idx)
  }));

  return (
    <div className="h-full border-r border-border bg-muted/20 flex flex-col">
      <div className="p-4 border-b border-border bg-background/50">
        <h2 className="font-semibold text-sm flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Presets
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          Click to run transformation instantly
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {groupedPresets.map((group) => (
            <div key={group.id}>
              <button
                className="flex items-center gap-2 min-w-0 w-full p-2 rounded-sm hover:bg-muted/50 transition-colors text-left"
                onClick={() => onScrollToFunction?.(group.id)}
              >
                <Badge variant="outline" className="font-mono text-[10px] shrink-0 rounded-sm">
                  {group.id}
                </Badge>
                <span className="text-xs font-medium truncate">{group.name}</span>
              </button>
              <div className="pl-4 pr-2 pb-2 space-y-1">
                {group.presets.length > 0 ? (
                  group.presets.map((preset) => (
                    <Button
                      key={preset.id}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-xs h-8 font-normal text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        onSelectPreset(preset);
                        onScrollToFunction?.(group.id);
                      }}
                      data-testid={`preset-${preset.id}`}
                    >
                      {preset.name}
                    </Button>
                  ))
                ) : (
                  <p className="text-[10px] text-muted-foreground/50 py-1 pl-2">No presets</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

# MODEL TRANSFORMER DATABASE SETUP

## CRITICAL CONTEXT

**THE PREVIOUS DATABASE HAS BEEN DELETED.** It was not being used by the app due to a key mismatch—the `function_key` values in the database did not match what the code was generating via `getFunctionKey()`. The app was silently falling back to hardcoded defaults instead of using the database instructions.

**A NEW EMPTY DATABASE HAS BEEN CREATED.** Your job is to:
1. Create the `instruction_sets` table with the correct schema
2. Populate it with the SQL provided below
3. Ensure the app's `getFunctionKey()` function generates keys that EXACTLY match the database keys
4. Verify the app actually fetches and uses database instructions (not hardcoded fallbacks)

---

## STEP 1: CREATE THE TABLE

```sql
CREATE TABLE IF NOT EXISTS instruction_sets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  function_key VARCHAR(100) UNIQUE NOT NULL,
  function_name VARCHAR(200) NOT NULL,
  instructions TEXT NOT NULL,
  examples TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_instruction_sets_function_key ON instruction_sets(function_key);
```

---

## STEP 2: THE FUNCTION KEY MAPPING

The `function_key` is the database lookup key. The app's `getFunctionKey()` function MUST produce these EXACT keys:

### Main Functions (11)
| function_key | function_name |
|--------------|---------------|
| `custom-analysis` | Custom Analysis |
| `axiom-set-theory-transformation` | Axiom-Set / Theory Transformation |
| `schema-equivalence` | Schema Equivalence |
| `definitional-equivalence` | Definitional Equivalence |
| `model-preserving-rewrite` | Model-Preserving Rewrite |
| `conservative-extension-analysis` | Conservative Extension Analysis |
| `compare-conceptual-schemes` | Compare Conceptual Schemes |
| `ontological-dependence` | Ontological Dependence |
| `generate-alternative-conceptualizations` | Generate Alternative Conceptualizations |
| `identify-representational-biases` | Identify Representational Biases |
| `find-an-interpretation` | Find an Interpretation |

### Subfunctions (64)
| function_key | function_name |
|--------------|---------------|
| `f0-auto-analyze` | FUNCTION 0: AUTO-ANALYZE |
| `f0-find-model` | FUNCTION 0: FIND MODEL ONLY |
| `f0-check-consistency` | FUNCTION 0: CHECK CONSISTENCY |
| `f1-primitive-swap` | FUNCTION 1: PRIMITIVE SWAP |
| `f1-signature-change` | FUNCTION 1: SIGNATURE CHANGE |
| `f1-vocabulary-compression` | FUNCTION 1: VOCABULARY COMPRESSION |
| `f1-vocabulary-expansion` | FUNCTION 1: VOCABULARY EXPANSION |
| `f1-non-isomorphic-equivalent` | FUNCTION 1: NON-ISOMORPHIC EQUIVALENT |
| `f2-direct-vocabulary-mapping` | FUNCTION 2: DIRECT VOCABULARY MAPPING |
| `f2-arity-preserving-mapping` | FUNCTION 2: ARITY-PRESERVING MAPPING |
| `f2-structural-role-mapping` | FUNCTION 2: STRUCTURAL ROLE MAPPING |
| `f2-minimal-obstruction-report` | FUNCTION 2: MINIMAL OBSTRUCTION REPORT |
| `f3-mutual-explicit-definability` | FUNCTION 3: MUTUAL EXPLICIT DEFINABILITY |
| `f3-one-direction-definability` | FUNCTION 3: ONE-DIRECTION DEFINABILITY |
| `f3-definition-minimization` | FUNCTION 3: DEFINITION MINIMIZATION |
| `f3-conservative-definability` | FUNCTION 3: CONSERVATIVE DEFINABILITY |
| `f4-reduced-primitive-set` | FUNCTION 4: REDUCED PRIMITIVE SET |
| `f4-expanded-primitive-set` | FUNCTION 4: EXPANDED PRIMITIVE SET |
| `f4-algebraic-reconstruction` | FUNCTION 4: ALGEBRAIC RECONSTRUCTION |
| `f4-pure-relational-reconstruction` | FUNCTION 4: PURE RELATIONAL RECONSTRUCTION |
| `f5-new-primitives-test` | FUNCTION 5: NEW PRIMITIVES TEST |
| `f5-new-axioms-test` | FUNCTION 5: NEW AXIOMS TEST |
| `f5-weak-extension-test` | FUNCTION 5: WEAK EXTENSION TEST |
| `f5-independence-check` | FUNCTION 5: INDEPENDENCE CHECK |
| `f6-primitive-vs-derived-classification` | FUNCTION 6: PRIMITIVE VS DERIVED CLASSIFICATION |
| `f6-conceptual-depth-map` | FUNCTION 6: CONCEPTUAL DEPTH MAP |
| `f6-bottleneck-detection` | FUNCTION 6: BOTTLENECK DETECTION |
| `f6-conceptual-rebalancing` | FUNCTION 6: CONCEPTUAL REBALANCING |
| `f7-remove-one-primitive` | FUNCTION 7: REMOVE ONE PRIMITIVE |
| `f7-minimal-primitive-set` | FUNCTION 7: MINIMAL PRIMITIVE SET |
| `f7-replacement-test` | FUNCTION 7: REPLACEMENT TEST |
| `f7-load-bearing-analysis` | FUNCTION 7: LOAD-BEARING ANALYSIS |
| `f8-invert-ontology` | FUNCTION 8: INVERT ONTOLOGY |
| `f8-behavioral-reconstruction` | FUNCTION 8: BEHAVIORAL RECONSTRUCTION |
| `f8-structural-reconstruction` | FUNCTION 8: STRUCTURAL RECONSTRUCTION |
| `f8-physicalization` | FUNCTION 8: PHYSICALIZATION |
| `f9-privilege-detection` | FUNCTION 9: PRIVILEGE DETECTION |
| `f9-blind-spot-detection` | FUNCTION 9: BLIND-SPOT DETECTION |
| `f9-worldview-extraction` | FUNCTION 9: WORLDVIEW EXTRACTION |
| `f9-bias-severity-ranking` | FUNCTION 9: BIAS SEVERITY RANKING |
| `f10-mathematical` | FUNCTION 10: MATHEMATICAL INTERPRETATION |
| `f10-computational` | FUNCTION 10: COMPUTATIONAL INTERPRETATION |
| `f10-philosophical` | FUNCTION 10: PHILOSOPHICAL INTERPRETATION |
| `f10-physical` | FUNCTION 10: PHYSICAL (EVERYDAY) INTERPRETATION |
| `f10-physics` | FUNCTION 10: PHYSICS (SCIENTIFIC) INTERPRETATION |
| `f10-chemical` | FUNCTION 10: CHEMICAL INTERPRETATION |
| `f10-biological` | FUNCTION 10: BIOLOGICAL INTERPRETATION |
| `f10-economic` | FUNCTION 10: ECONOMIC INTERPRETATION |
| `f10-social` | FUNCTION 10: SOCIAL/SOCIOLOGICAL INTERPRETATION |
| `f10-psychological` | FUNCTION 10: PSYCHOLOGICAL INTERPRETATION |
| `f10-linguistic` | FUNCTION 10: LINGUISTIC INTERPRETATION |
| `f10-organizational` | FUNCTION 10: ORGANIZATIONAL INTERPRETATION |
| `f10-geographical` | FUNCTION 10: GEOGRAPHICAL/SPATIAL INTERPRETATION |
| `f10-home-economics` | FUNCTION 10: HOME ECONOMICS INTERPRETATION |
| `f10-engineering` | FUNCTION 10: ENGINEERING/SYSTEMS INTERPRETATION |
| `f10-network` | FUNCTION 10: NETWORK INTERPRETATION |
| `f10-market-microstructure` | FUNCTION 10: MARKET MICROSTRUCTURE INTERPRETATION |
| `f10-portfolio-risk` | FUNCTION 10: PORTFOLIO & RISK INTERPRETATION |
| `f10-credit-fixed-income` | FUNCTION 10: CREDIT & FIXED-INCOME INTERPRETATION |
| `f10-ma-corporate` | FUNCTION 10: M&A/CORPORATE STRUCTURE INTERPRETATION |
| `f10-derivatives` | FUNCTION 10: DERIVATIVES INTERPRETATION |
| `f10-private-equity` | FUNCTION 10: PRIVATE EQUITY/LBO INTERPRETATION |
| `f10-macro-intermarket` | FUNCTION 10: MACRO/INTERMARKET INTERPRETATION |
| `f10-abstract-fallback` | FUNCTION 10: ABSTRACT FALLBACK INTERPRETATION |

---

## STEP 3: UPDATE getFunctionKey() IN THE CODE

The function must normalize names to match the database keys exactly:

```typescript
// shared/function-keys.ts

export function getFunctionKey(functionName: string): string {
  const normalized = functionName
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[\/&]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  
  return normalized;
}
```

---

## STEP 4: UPDATE STORAGE INTERFACE

Ensure storage.ts has these methods:

```typescript
async getInstructionSet(functionKey: string): Promise<InstructionSet | null> {
  const result = await db.query(
    'SELECT * FROM instruction_sets WHERE function_key = $1',
    [functionKey]
  );
  return result.rows[0] || null;
}

async setInstructionSet(
  functionKey: string, 
  functionName: string, 
  instructions: string, 
  examples?: string
): Promise<InstructionSet> {
  const result = await db.query(
    `INSERT INTO instruction_sets (function_key, function_name, instructions, examples)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (function_key) 
     DO UPDATE SET instructions = $3, examples = $4, updated_at = NOW()
     RETURNING *`,
    [functionKey, functionName, instructions, examples || null]
  );
  return result.rows[0];
}
```

---

## STEP 5: UPDATE ai.ts TO USE DATABASE

```typescript
async function getInstructionsFromDB(functionName: string): Promise<{ instructions: string; examples: string } | null> {
  const functionKey = getFunctionKey(functionName);
  
  console.log(`[DB] Looking up: ${functionKey}`); // ADD THIS FOR DEBUGGING
  
  try {
    const dbInstructions = await storage.getInstructionSet(functionKey);
    console.log(`[DB] Found: ${dbInstructions ? 'yes' : 'no'}`); // ADD THIS FOR DEBUGGING
    
    if (dbInstructions && dbInstructions.instructions?.trim()) {
      return {
        instructions: dbInstructions.instructions,
        examples: dbInstructions.examples || ""
      };
    }
  } catch (error) {
    console.error(`[DB] Failed to fetch instructions for ${functionKey}:`, error);
  }
  return null;
}
```

---

## STEP 6: POPULATE THE DATABASE

Run the SQL file `model_transformer_db_seed.sql` which contains 75 INSERT statements for all functions and subfunctions.

The file is too large to include inline here, but it's available as a separate download. It contains complete `instructions` and `examples` for every single function and subfunction.

---

## STEP 7: VERIFY

Run this query to confirm all entries are present:

```sql
SELECT function_key, function_name, LENGTH(instructions) as instr_len 
FROM instruction_sets 
ORDER BY function_key;
```

Should return **75 rows** with non-zero instruction lengths.

Test the app by selecting a function and checking the console logs for:
```
[DB] Looking up: <key>
[DB] Found: yes
```

If you see `Found: no`, the key mismatch still exists.

---

## COMMON ISSUES

### Issue: DB lookup returns null even though entry exists
**Fix**: The `getFunctionKey()` function produces a different key than what's in the database. Log both values and compare.

### Issue: Subfunctions not found  
**Fix**: The UI is sending a different function name than expected. Make sure dropdowns send names like "FUNCTION 1: PRIMITIVE SWAP" which will normalize to `f1-primitive-swap`.

### Issue: Still using hardcoded defaults
**Fix**: Check that `getInstructionsFromDB()` is actually being called in `refineInstructions()` and that its return value is used.

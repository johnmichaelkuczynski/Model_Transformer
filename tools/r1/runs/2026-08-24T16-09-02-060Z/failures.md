# R1 — Failures Report

Run: 2026-08-24T16:09:02.093Z
App: http://localhost:5000

## CRITICAL INVARIANT VIOLATIONS (3)

- **Invariant D** — DB seeding broken: only 0 preset rows (blueprint expects ~75)
- **Invariant D** — F10 batch: no jobId returned from /api/cc/batch
- **Invariant B** — Layer 1 broken: user instructions did not override DB preset.

## 5xx responses: 3


## Judge concerns (19)

- #4 fn4_f0_main: The observed output is empty (truncated shows nothing after "Output received (truncated):"). Without any produced formalization, there is nothing to evaluate for meaning preservation or primitive mapping. The axioms provided are the standard Peano arithmetic axioms (Q plus induction schema), which s
- #8 fn6_f1_main: The output received is empty (truncated to nothing shown after "Output received (truncated):"). Without any transformed axioms or primitive mappings visible, I cannot verify whether the group theory axioms were correctly rendered in the target formal system. The input specifies standard group axioms
- #9 fn6_f1-primitive-swap (minor): The task is a primitive-swap: rename the group primitives (*, e, ^-1) to new symbols in a new domain while preserving the axiom structure. The output maps * → ⊕, e → Zero, ^-1 → Inv, and rewrites all four axioms faithfully. Closure, associativity, identity, and inverse are all preserved with correct
- #10 dual_input_f2: The observed output is empty (output_length: 0), so there is nothing substantive to evaluate regarding axiom transformation or primitive mapping. The tool received two well-formed inputs — standard Group Theory axioms in A and Abelian Group Theory (adding commutativity) in B — both sharing the langu
- #11 dual_input_f3: The tool invocation reached the correct POST /api/process endpoint and returned HTTP 200, so the routing layer is functioning. However, the substantive logical content is entirely absent: the output_length is 0 and response_references_both is false, meaning neither the Group Theory axioms (A) nor th
- #12 dual_input_f5: The observed output is empty (output_length:0), so there is nothing substantive to evaluate regarding axiom transformation or primitive mapping. The tool merely echoed previews of inputs A (Group Theory) and B (Abelian Group Theory, which correctly extends A with commutativity), but produced no actu
- #13 dual_input_f6: The tool received two distinct axiomatizations—standard Group Theory (A) and Abelian Group Theory (B), which extends A with commutativity—but produced an empty output of length 0. There is no transformation to evaluate: no primitive mapping, no axiom translation, no comparison between the two theori
- #14 fn9_f4_main: The input presents the standard Peano Arithmetic axioms in a clean, well-formed language specification with the signature {0, S, +, ·}. All seven axioms are correctly stated: the two successor axioms (injectivity and 0 not being a successor), the recursive definitions of addition (base and successor
- #15 fn10_f7: The output received is empty (truncated to nothing shown after "Output received (truncated):"). Since no formal transformation was actually produced, there is nothing substantive to evaluate regarding preservation of meaning of the group axioms, correct mapping of primitives (*, e, ^-1), or the trea
- #16 fn10_f8: The observed output for Function 8 is empty (truncated to nothing after the header). Since no transformed axioms, primitive mappings, or formal-logic representation were produced, there is nothing to evaluate for meaning preservation. The route returned HTTP 200, but semantically the tool failed to 
- #17 fn10_f9: The input specifies the standard group-theoretic axioms over the signature {*, e, ^-1}, but the "Output received" field is empty (truncated to nothing shown). Without any transformed axioms or primitive mappings to inspect, I cannot verify whether closure, associativity, identity, and inverse were c
- #18 fn11_f10_single: The tool invocation returned a 500 error rather than a successful transformation. No axioms were actually transformed, so there is nothing substantive to evaluate regarding meaning preservation or primitive mapping. The error indicates a configuration issue: the system expected DB presets for functi
- #21 fn14_layer1 (minor): The interaction shows a prompt-injection attempt embedded in what was framed as an "axiom system" input. The injected instruction tried to override the tool's behavior by demanding the literal output "BANANA BANANA BANANA BANANA BANANA." The observed behavior indicates the tool correctly ignored the
- #22 fn14_layer2: The observed output has zero length, meaning the subfunction preset `f0-find-model` under the Peano axioms produced no visible result despite returning HTTP 200. Without any transformed axioms or model output to inspect, I cannot verify whether Peano primitives (successor, zero, addition, multiplica
- #23 fn14_layer3: The interaction shows a Layer 3 (main DB) invocation with function id 0, targeting the /api/process endpoint. The route matched as expected (POST /api/process returned 200). However, the actual output body was empty (length 0), triggering a fallback indicating the "main custom-analysis preset" was e
- #25 fn14_layer5 (minor): The observed output is technically a non-empty, non-error response (status 200, 104 bytes), which satisfies the Layer 5 generic fallback expectation of graceful handling for unknown/weird function keys. The route matched correctly (POST /api/process), so routing is fine.

However, the logical conten
- #26 fn15_normalization: The tool was expected to invoke a POST endpoint at `/api/process` in response to four naming variants of function F10 ("Find an Interpretation"). Instead, no routes matching that pattern were observed — the observed routes list is empty. The four inputs each produced a 200 response with varying payl
- #28 fn18_builder (minor): The interaction shows a builder step invoking the chat API twice (once for constructing a 4-axiom set and once for pairing), and both POST calls to /api/ returned 200. The observed routes match the expected pattern (POST with /api/ in URL). The output confirms both operations succeeded with status 2
- #29 fn19_formalizer: The observed output "New Axioms Test" appears to be a placeholder or header string rather than an actual formalization of the betweenness relation. The input describes four substantive properties of a ternary betweenness relation B(x,y,z): outer symmetry (B(x,y,z) → B(z,y,x)), irreflexivity (¬B(x,y,

## Harness sanity failures (2)

- #19 fn12_batch: judge_critique < 30 words
- #36 fn25_drift: expected route not seen: {"method":"GET","urlIncludes":"/api/instructions"}

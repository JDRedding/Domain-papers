# Generalized Obfuscation and Deobfuscation

## Working Specification v0.1
Generalized mathematical deobfuscation reconstructs mathematical structure and candidate construction histories from transformed representations. Known invertible transformations support deterministic reconstruction. Unknown histories require admissible inverse transformations, structural analysis, tuple-slice tracking, provenance, and probabilistic inference.

**The objective is not merely to recover notation, but to expose the mathematical relationships, transformation dependencies, phase transitions, and possible construction sequences underlying an observed artifact.**

### Development Status
**Working architecture:**
- Language-independent AST.
- Layered obfuscation and deobfuscation.
- Mathematical precedence and rewriting.
- Deterministic and inferential reconstruction.
- Tuple-slice transformation records.
- Phase-transition tracking.
- Provenance classification.
- Branching candidate histories.
- Probabilistic ranking framework.

### 1. Purpose
Develop a language-independent method for constructing, encoding, transforming, deobfuscating, and reconstructing mathematical expressions. Preserve mathematical structure, dependencies, transformation phases, provenance, and candidate construction histories.

### 2. Types and Notation
- `M : MathExpr` Original mathematical expression.
- `C : Context` Assumptions, domains, and constraints.
- `A : AST` Abstract Syntax Tree.
- `F : FormalExpr` Formal representation.
- `Y : EncodedExpr` Obfuscated artifact.
- `O : FormalExpr -> EncodedExpr` Obfuscation operator.
- `D : EncodedExpr -> FormalExpr` Deobfuscation operator.
- `T_i : Expr -> Expr` Mathematical transformation.
- `E_i : Expr` Expression at reconstruction stage `i`.
- `R : Set(RewriteRule)` Admissible transformation rules.
- `H_i : History` Candidate construction history.
- `H(E,C) : Set(History)` Admissible candidate histories.
- `tau_i : TupleSlice` Transformation record.
- `k_i : Nat` Reconstruction index.
- `p_i : ASTPath` Transformation location.
- `r_i : RewriteRule` Applied transformation.
- `phi_i : PhaseTransition` Representation-phase transition.
- `q_i : [0,1]` Estimated transition probability.
- `pi_i : Provenance` Supporting evidence.
- `N : Expr -> Expr` Normalization operator.
- `~_C` Mathematical equivalence under context `C`.
- `~=` Structural equivalence.
- `n : Nat` Number of transformations.

All operators are defined on their admissible domains. Inverse operators are partial unless invertibility is established.

### 3. Abstract Syntax Tree
An AST represents mathematical structure independently of textual notation.

Original equation:

$$
M: y=2(a+b),\qquad a,b,y\in\mathbb R
$$

AST:

```text
EQ(
  VAR(y),
  MUL(
    NUM(2),
    ADD(VAR(a),VAR(b))
  )
)
```

The AST preserves variables, operators, operands, nesting, dependencies, and relational structure. Assumptions and domains are retained in context `C`.

### 4. Forward Construction
```text
Mathematics -> Assumptions -> AST -> Formalization
-> Algebraic Transformation -> Encoding -> Obfuscated Artifact
```

$$
A={Parse}(M,C)
$$

$$
F={Encode}(A)
$$

$$
E_n=T_n\circ T_{n-1}\circ\cdots\circ T_1(F)
$$

$$
Y=O(E_n)
$$

### 5. Obfuscation Classes
1. **Lexical:** Symbol substitution, keyword replacement, identifier renaming, ROT13.
2. **Syntactic:** Prefix/infix/postfix conversion, regrouping, alternative representations.
3. **Algebraic:** Distribution, factoring, expansion, simplification, substitution, equivalent rewriting.

Transformations may preserve exact representation, structural equivalence, or mathematical meaning. These guarantees are distinct.

### 6. Mathematical Precedence
- **Operator precedence:** Determines expression grouping.
- **Dependency precedence:** Determines required construction dependencies.
- **Transformation precedence:** Governs admissible rewriting sequences.
- **Inverse precedence:** Reverses known transformations in opposite order.
- **Commutativity:** Determines whether transformation order is interchangeable.
- **Termination:** Rewriting eventually stops.
- **Confluence:** Alternative rewriting paths can converge to a common result.
- **Canonicalization:** Produces a common normal form when supported by the chosen equivalence theory and normalization rules.

Commutativity condition:

$$
T_i(T_j(E))=T_j(T_i(E))
$$

Canonicalization objective:

$$
E_1\sim_C E_2\implies N(E_1)=N(E_2)
$$

This implication requires a suitable normalization system; it is not automatic.

### 7. Reverse Reconstruction
```text
Obfuscated Artifact -> Decode -> Recover AST
-> Extract Mathematical Structure -> Generate Predecessors
-> Verify Transformations -> Rank Histories
-> Reconstruct Mathematics
```

Known invertible transformations:

$$
E_n=T_n\circ\cdots\circ T_1(E_0)
$$

$$
E_0=T_1^{-1}\circ\cdots\circ T_n^{-1}(E_n)
$$

Exact decoding:

$$
D(O(X))=X
$$

Exact reconstruction requires sufficient preserved information and valid inverses.

### 8. Tuple-Slice Reconstruction
Each transformation records when, where, and how a candidate reconstruction occurs.

$$
\tau_i=(k_i,p_i,r_i,\phi_i,E_i,q_i,\pi_i)
$$

- `k_i`: Inferred reconstruction index.
- `p_i`: AST node path.
- `r_i`: Applied reverse transformation.
- `phi_i`: Transition between representation phases.
- `E_i`: Reconstructed expression.
- `q_i`: Estimated likelihood.
- `pi_i`: Evidence or provenance.

Transition:

$$
\phi_i:E_i\xrightarrow{r_i}E_{i+1}
$$

The reconstruction direction and hypothesized original construction direction remain explicitly distinguished.

### 9. Example
Observed expression:

$$
E_0:y=2a+2b
$$

Candidate predecessor:

$$
E_1:y=2(a+b)
$$

Tuple:

```text
k   = 1
p   = root.right
r   = FACTOR_COMMON
phi = expanded -> factored
E   = y = 2(a+b)
q   = unknown
pi  = ALGEBRAIC_IDENTITY
```

Reverse reconstruction:

$$
2a+2b\rightarrow2(a+b)
$$

Hypothesized forward construction:

$$
2(a+b)\rightarrow2a+2b
$$

The algebraic equivalence is valid over the reals. The historical construction remains unverified.

### 10. Probabilistic Reconstruction
Let:
- `E`: Observed expression.
- `C`: Mathematical context.
- `H_i`: Candidate construction history.

Bayesian reconstruction:

$$
P(H_i\mid E,C)=\frac{P(E\mid H_i,C)P(H_i\mid C)}{P(E\mid C)}
$$

For an exhaustive discrete candidate set:

$$
P(E\mid C)=\sum_jP(E\mid H_j,C)P(H_j\mid C)
$$

Most probable candidate:

$$
H^*=\arg\max_{H_i\in\mathcal H(E,C)}P(H_i\mid E,C)
$$

Candidate histories:

$$
\mathcal H(E,C)=\{H_1,H_2,\ldots,H_m\}
$$

Each history contains ordered tuple slices:

$$
H_j=(\tau_{j,0},\tau_{j,1},\ldots,\tau_{j,n_j})
$$

Probabilities require empirical priors or an explicitly defined statistical model. Mathematical validity does not establish historical likelihood.

### 11. Provenance Types
- `EXACT_INVERSE`: Verified inverse transformation.
- `ALGEBRAIC_IDENTITY`: Valid mathematical equivalence.
- `EMPIRICAL_PRIOR`: Observed statistical tendency.
- `HEURISTIC`: Rule-based candidate selection.
- `UNKNOWN`: Unsupported construction hypothesis.

### 12. Reconstruction Criteria
1. **Exact:** Recover original AST and retained identifiers.
2. **Structural:** Recover equivalent mathematical relationships.
3. **Semantic:** Recover equivalent mathematical meaning under `C`.
4. **Historical:** Recover actual construction history using sufficient provenance evidence.

These criteria are distinct and do not automatically imply one another.

### 13. Branching Reconstruction
Unknown construction histories produce multiple candidate predecessors.

$$
\mathcal H(E,C)=\{H_i:{Forward}(H_i,C)\sim_C E\}
$$

Each reconstruction level may generate additional tuple slices and phase transitions.

Candidate control:
- Admissible rewrite rules.
- Domain and dependency constraints.
- Search-depth limits.
- Repeated-state detection.
- Mathematical equivalence verification.
- Probabilistic ranking.
- Provenance preservation.

Competing histories remain available until evidence or explicitly defined selection criteria justify their reduction.


## Future work
1. Formal AST grammar and type system.
2. Mathematical transformation-rule catalog.
3. Explicit phase-state definitions.
4. Empirical transformation-frequency distributions.
5. Canonicalization and equivalence verification.
6. Reconstruction termination criteria.
7. Experimental round-trip validation.
8. Reconstruction accuracy and uncertainty measurement.


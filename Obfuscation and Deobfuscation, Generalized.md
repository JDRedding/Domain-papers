
# Generalized Obfuscation and Deobfuscation

## Working Specification v0.2

Generalized Mathematical Deobfuscation (GMD) seeks to recover any admissible mathematical structure obscured within an observed artifact, independently of its original notation, encoding, implementation, or construction history.

**The primary objective is mathematical structure recovery. Construction-history reconstruction is secondary, desirable, but not required.**

The framework distinguishes transformation from obfuscation, mathematical equivalence from exact recovery, and verified structure from inferred construction history.

## 1. Foundational Principles

1. Obfuscation is not synonymous with transformation.
2. Obfuscation is relational to an observer or interpretive context.
3. Encryption is a specialized instance of information concealment.
4. Deobfuscation may recover exact information, equivalent mathematical structure, or candidate construction histories.
5. Mathematical structure recovery does not require reconstruction of the original transformation sequence.
6. Recovering mathematical structure does not establish historical construction.
7. ASTs, mathematical libraries, and symbolic systems are reconstruction instruments, not foundational requirements.
8. RDG and other mathematical frameworks may consume recovered structures but are not dependencies of GMD.

## 2. Objectives

### 2.1 Primary: Mathematical Structure Recovery

Given an observed artifact `Y` and mathematical context `C`, recover its admissible mathematical structures:

$$
\mathcal{M}(Y,C)=\{M_i:M_i\text{ is an admissible mathematical interpretation of }Y\}
$$

Recovered structures may include:

- Mathematical objects, variables, and types.
- Equations, functions, and operators.
- Relations, mappings, and dependencies.
- Constraints, assumptions, and invariants.
- Algebraic, geometric, and topological structures.
- Transformations, dynamics, and closure relations.

**Success means recovering and validating mathematical relationships, not reproducing original notation or construction history.**

When the available evidence determines a unique mathematical structure up to the chosen equivalence relation, primary reconstruction is complete.

When multiple interpretations remain admissible, recovery preserves and distinguishes the supported candidates rather than arbitrarily selecting one.

### 2.2 Secondary: Construction History Recovery

After recovering mathematical structure, the framework may investigate possible construction histories:

$$
\mathcal{H}(M,C)=\{H_i:H_i\text{ is an admissible construction history for }M\}
$$

Possible classifications:

- **Verified:** Original construction history established through sufficient evidence.
- **Inferred:** Candidate history supported by mathematical, structural, or empirical evidence.
- **Unknown:** Mathematical structure recovered, but historical construction undetermined.

Historical reconstruction is optional. Its absence does not invalidate successful mathematical recovery.

## 3. Types and Notation

- `X : Artifact` Original or reference artifact.
- `Y : Artifact` Observed artifact.
- `M : MathStructure` Recovered mathematical structure.
- `C : Context` Mathematical assumptions, domains, and constraints.
- `K : InterpretiveContext` Observer knowledge, representation, and available information.
- `T : Artifact -> Artifact` General transformation.
- `O : Artifact -> Artifact` Obfuscating transformation.
- `D : Artifact -> Artifact` Deobfuscating transformation.
- `A : AST` Optional abstract syntax tree.
- `R : Set(RewriteRule)` Admissible mathematical rewriting rules.
- `N : MathStructure -> MathStructure` Normalization operator.
- `H_i : History` Candidate construction history.
- `tau_i : TupleSlice` Transformation or reconstruction record.
- `Omega : Transformation × Artifact × InterpretiveContext -> Real` Obscurity-change measure.
- `~_C` Mathematical equivalence under context `C`.
- `~=` Structural equivalence.
- `≅` Mathematical or structural isomorphism, as specified by context.

Operators may be partial and are defined only over their admissible domains.

## 4. Transformation and Obfuscation

A transformation changes an artifact or its representation.

An obfuscating transformation additionally obscures information, structure, relationships, or interpretation relative to an observer or interpretive context.

Therefore:

**Not every transformation is obfuscation.**

Let:

$$
\Omega(T,X,K)
$$

represent the change in obscurity produced by transformation `T` on artifact `X` relative to interpretive context `K`.

An obfuscating transformation satisfies:

$$
\Omega(T,X,K)>0
$$

The measure must be explicitly defined for the relevant observer, information domain, and reconstruction objective.

Obfuscation may be intentional or incidental.

### 4.1 Obfuscation Classes

1. **Lexical:** Symbol substitution, identifier renaming, character rearrangement.
2. **Syntactic:** Alternative expression forms, nesting, grouping, and notation.
3. **Structural:** Concealment of mathematical relationships, dependencies, or organization.
4. **Algebraic:** Transformations that obscure recognizable mathematical relationships.
5. **Semantic:** Concealment of meaning through representation or interpretation.
6. **Cryptographic:** Key-dependent mathematical concealment of information.

These classes may overlap.

Algebraic equivalence or representational change alone does not establish obfuscation.

### 4.2 Encryption and Decryption

Encryption and decryption are specialized cryptographic operations within the broader concealment-and-recovery framework.

For encryption operator `E_k`, decryption operator `D_k`, plaintext `X`, and appropriate key `k`:

$$
D_k(E_k(X))=X
$$

Generalized deobfuscation does not necessarily require exact recovery:

$$
D(Y,C)\sim_C X
$$

Here, `D(Y,C)` denotes a recovered mathematical interpretation when such a recovery is admissible.

Cryptographic recovery requires the appropriate cryptographic conditions. Mathematical deobfuscation may instead recover structural or semantic equivalence.

## 5. Generalized Reconstruction Architecture

```text
Observed Artifact
       |
       v
Representation Analysis
       |
       v
Structural Deobfuscation
       |
       v
Mathematical Structure Extraction
       |
       v
Equivalence and Constraint Verification
       |
       v
RECOVERED MATHEMATICAL STRUCTURE
       |
       +-- PRIMARY OBJECTIVE COMPLETE
       |
       v
Optional Construction History Analysis
       |
       v
Candidate Histories and Provenance
```

The architecture is language-independent.

An AST, parser, compiler representation, mathematical library, symbolic engine, or formal proof system may assist reconstruction without defining its foundational scope.

## 6. Mathematical Structure Recovery

The primary reconstruction operator maps observed artifacts and mathematical contexts to admissible candidate structures:

$$
\mathcal{M}:\mathrm{Artifact}\times\mathrm{Context}\rightarrow\mathcal{P}(\mathrm{MathStructure})
$$

Where:

- `Artifact`: Domain of observed representations.
- `Context`: Mathematical assumptions and constraints.
- `MathStructure`: Domain of reconstructed mathematical structures.
- `P(MathStructure)`: Set of candidate mathematical structures.

For observed artifact `Y`:

$$
\mathcal{M}(Y,C)=\{M_1,M_2,\ldots,M_n\}
$$

Each candidate must satisfy explicitly defined admissibility and verification criteria.

### 6.1 Recovery Criteria

1. **Exact Recovery:** Original representation and retained information are recovered.
2. **Structural Recovery:** Mathematical objects, relations, and dependencies are recovered up to structural equivalence.
3. **Semantic Recovery:** Mathematical meaning is recovered under context `C`.
4. **Historical Recovery:** Original construction history is established through sufficient provenance evidence.

These criteria are distinct and do not automatically imply one another.

**Primary success requires validated mathematical structure recovery, not exact or historical recovery.**

### 6.2 Mathematical Equivalence

For expressions `M_1` and `M_2`:

$$
M_1\sim_C M_2
$$

indicates mathematical equivalence under context `C`.

A normalization operator may establish common representations:

$$
M_1\sim_C M_2\implies N(M_1)=N(M_2)
$$

This implication requires a suitable normalization system and equivalence theory. It is not automatic.

## 7. Mathematical Reconstruction Instruments

### 7.1 Abstract Syntax Trees

An AST exposes mathematical operators, operands, nesting, and dependencies independently of surface notation.

Example:

$$
y=2(a+b)
$$

```text
EQ(
  VAR(y),
  MUL(
    NUM(2),
    ADD(VAR(a),VAR(b))
  )
)
```

The AST is an optional reconstruction instrument.

### 7.2 Mathematical Libraries

Mathematical library definitions may provide semantic information necessary to interpret operations.

Relevant information includes:

- Operator definitions.
- Operand and result types.
- Mathematical domains.
- Constraints and assumptions.
- Function composition.
- Numerical or symbolic semantics.

Library semantics can function as interpretive reconstruction information without constituting cryptographic keys.

### 7.3 Symbolic Reconstruction

Admissible mathematical rewriting can expose equivalent structures.

Example:

$$
y=2a+2b
$$

Factoring gives:

$$
y=2(a+b)
$$

Both expressions are equivalent over the reals.

The recovered relationship is mathematically valid, but the transformation does not establish which expression was historically constructed first.

## 8. Transformation and Inverse Reconstruction

Let:

- `F_i`: Forward construction state.
- `B_i`: Backward reconstruction state.
- `T_i`: Forward transformation.
- `n`: Number of transformations.

Forward construction:

$$
F_n=T_n\circ T_{n-1}\circ\cdots\circ T_1(F_0)
$$

When every transformation has a valid inverse:

$$
F_0=T_1^{-1}\circ T_2^{-1}\circ\cdots\circ T_n^{-1}(F_n)
$$

Exact inversion requires sufficient preserved information and valid inverse operators.

**Mathematical structure recovery does not require exact inversion of the original transformation sequence.**

When exact inversion is unavailable, reconstruction may use:

- Structural analysis.
- Mathematical equivalence.
- Constraint propagation.
- Admissible rewriting.
- Symbolic reconstruction.
- Candidate generation.
- Verification against observed artifacts.

## 9. Optional Construction History Reconstruction

Construction history is investigated only when useful and supported by available evidence.

Let:

$$
\mathcal{H}(M,C)=\{H_1,H_2,\ldots,H_m\}
$$

represent admissible candidate histories for recovered mathematical structure `M`.

### 9.1 Tuple-Slice Records

Each candidate reconstruction step may be recorded as:

$$
\tau_i=(k_i,p_i,r_i,\phi_i,B_i,q_i,\pi_i)
$$

Where:

- `k_i : Nat` Reconstruction index.
- `p_i : ASTPath` Optional structural location.
- `r_i : RewriteRule` Applied reconstruction transformation.
- `phi_i : PhaseTransition` Representation-phase transition.
- `B_i : Expr` Reconstructed expression.
- `q_i : [0,1]` Estimated transition probability, when available.
- `pi_i : Provenance` Supporting evidence.

Reconstruction transition:

$$
\phi_i:B_i\xrightarrow{r_i}B_{i+1}
$$

Reconstruction direction and hypothesized historical construction direction remain distinct.

### 9.2 Probabilistic Ranking

When candidate histories cannot be uniquely determined, probabilistic inference may rank them:

$$
P(H_i\mid M,C)=\frac{P(M\mid H_i,C)P(H_i\mid C)}{P(M\mid C)}
$$

For an exhaustive discrete candidate set:

$$
P(M\mid C)=\sum_jP(M\mid H_j,C)P(H_j\mid C)
$$

Most probable candidate:

$$
H^*=\arg\max_{H_i\in\mathcal{H}(M,C)}P(H_i\mid M,C)
$$

Probabilities require empirical priors or an explicitly defined statistical model.

Mathematical validity does not establish historical likelihood.

### 9.3 Provenance Classification

- `EXACT_INVERSE`: Verified inverse transformation.
- `ALGEBRAIC_IDENTITY`: Established mathematical equivalence.
- `EMPIRICAL_PRIOR`: Observed statistical tendency.
- `HEURISTIC`: Rule-based inference.
- `UNKNOWN`: Unsupported construction hypothesis.

Competing histories remain available until evidence or explicitly defined selection criteria justify their reduction.

### 9.4 Independent Evidence Evaluation

Develop optional post-reconstruction measures of structural closeness, historical agreement, and provenance support for recovered mathematical structures and candidate construction histories. Evaluation must preserve admissible alternatives and distinguish mathematical validity, empirical agreement, and historical origin.

Historical trust-evaluation approaches, including [State Shape](https://github.com/aiempaths/state_shape) and [GTE](https://github.com/aiempaths/geomag-gte-eval), offer potentially useful comparative methods, including mapping sensor windows into scale-free feature vectors, whitening feature representations, and comparing observations against labeled normal and anomalous historical populations using nearest-neighbor methods.

These approaches may inform independent evidence evaluation without becoming dependencies of GMD or prescribing its mathematical discoveries.


## 10. Reconstruction Success

Primary reconstruction succeeds when:

1. Mathematical structures are extracted from the observed artifact.
2. Recovered relationships are validated under explicit assumptions.
3. Relevant mathematical dependencies and constraints are preserved.
4. Ambiguous interpretations remain distinguishable.
5. The reconstruction's evidentiary limits are documented.

Historical reconstruction is not required.

If a unique admissible mathematical structure is recovered up to the selected equivalence relation, the primary objective is complete.

If multiple admissible structures remain, the framework preserves the supported candidate set and identifies unresolved distinctions.

If mathematical structure cannot be sufficiently recovered, the framework records the unresolved information rather than inventing a definitive interpretation.

## 11. Independence and Applications

Generalized Mathematical Deobfuscation is an independent reconstruction framework.

Potential applications include:

- Mathematical archaeology.
- Symbolic mathematics.
- Compiler and AST analysis.
- Mathematical library interpretation.
- Formal proof analysis.
- Structural extraction.
- Mathematical equivalence verification.
- Reconstruction of mathematical relationships from transformed representations.

Recovered structures may subsequently be translated into RDG, RDGA, SID/PED, or other mathematical frameworks.

Such translations are downstream applications, not prerequisites for GMD.

## 12. Future Work

1. Formal mathematical structure grammar and type system.
2. Generalized obscurity measures and observer-relative interpretation.
3. Mathematical transformation and rewriting catalogs.
4. Structural equivalence and semantic verification.
5. AST-independent mathematical extraction.
6. Library-semantic reconstruction.
7. Canonicalization and normalization.
8. Reconstruction termination and ambiguity management.
9. Experimental mathematical round-trip validation.
10. Reconstruction accuracy and uncertainty measurement.
11. Optional tuple-slice history reconstruction.
12. Optional probabilistic construction-history inference.

## 13. Foundational Statement

**Generalized Mathematical Deobfuscation primarily recovers mathematical structure obscured within an observed artifact, independently of its original notation, encoding, implementation, or construction history.**

Its success is determined by the recovery and validation of mathematical relationships under explicit assumptions and constraints.

Exact representation recovery and historical construction reconstruction are distinct, secondary objectives.

**The mathematics comes first. How it was constructed may be investigated afterward, but mathematical recovery does not depend on recovering its history.**

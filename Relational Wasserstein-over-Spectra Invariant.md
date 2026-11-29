# Relational Wasserstein-over-Spectra Invariant
*Specification*

$W_\sigma$ is the universal residual functional of SID closure geometry.

- **RQD**: $W_\sigma$ = contextual residual
- **RQM**: $W_\sigma$ = perspectival residual
- **RIT**: $W_\sigma$ = cosmological residual

All three arise as specializations of spectral transport residuals under SID closure, PED flux mediation, admissibility filtering ($Q$), projection ($\Pi$), and recovery ($\Gamma$).

## Introduction

The Relational Wasserstein-over-Spectra Invariant (`W_sigma`) is a transport-theoretic measure of discrepancy between relational structures based on the Wasserstein distance between their spectral measures. Mathematically, the construction rests on established results from optimal transport, spectral geometry, graph Laplacians, and probability measures over spectra. Given a relational geometry `G = (Obj, Rel)`, a relational Laplacian `L39(G)` induces a spectrum and corresponding spectral measure `mu_G`; the invariant `W_sigma(G,H) = W1(mu_G, mu_H)` then quantifies the minimal transport cost required to transform one spectral distribution into another. In the classical mathematical reading, `W_sigma` is simply a spectral discrepancy metric between relational structures. Within Relational Dynamic Geometry (RDG), the same quantity is interpreted as a closure residual: the remaining discrepancy after admissibility filtering (`Q`), projection (`Pi`), and recovery (`Gamma`). This interpretation allows a single formal object to appear across multiple regimes: as a contextual residual in Relational Quantum Dynamics (RQD), as a perspectival residual in Relational Quantum Mechanics (RQM), and as a cosmological residual in Relational Invariant Theory (RIT). The mathematical definition of `W_sigma` is independent of these interpretations; the RDG framework supplies the semantic layer that treats spectral transport cost as a measure of unresolved relational closure across scales.

## Purpose

This document defines the Relational Wasserstein-over-Spectra Invariant ($W_\sigma$) within the Relational Dynamic Geometry (RDG) framework. The invariant serves as a universal residual functional over SID closure geometry and provides a common mathematical substrate for:

- RQD contextual residuals
- RQM perspectival residuals
- RIT cosmological residuals

Within RDG:

- $\Xi$ admits
- $\Pi$ projects
- $\Gamma$ closes
- $Q$ filters
- $W_\sigma$ measures what remains

## 1. Core Objects

### 1.1 Relational Substrate

$$
G = (\mathrm{Obj}, \mathrm{Rel})
$$

$$
\mathrm{Rel} \subseteq \mathrm{Obj} \times \mathrm{Obj}
$$

**Type signature**

```text
Obj : Set[Locus]
Rel : Set[(Obj, Obj)]
G   : Graph
```

**Interpretation**

- $\mathrm{Obj}$ := relational loci
- $\mathrm{Rel}$ := directed relational links
- $G$ := discrete relational directed geometry

No background manifold is assumed. Geometry emerges from relational closure.

## 2. SID Geometry

### 2.1 SID Triad

$$
\mathrm{SID}(G) = (S(G), I(G), D(G))
$$

**Type signature**

```text
S   : Graph → Subgraph
I   : Graph → Subgraph
D   : Graph → Subgraph
SID : Graph → (Subgraph, Subgraph, Subgraph)
```

**Inclusion structure**

$$
S(G) \subseteq I(G) \subseteq D(G) \subseteq G
$$

**Definitions**

- $S$ := Structure  
  - invariant skeleton  
  - role-symmetry relations  
  - definitional closure

- $I$ := Interaction  
  - operational standing  
  - flux mediation  
  - admissible coupling

- $D$ := Dynamics  
  - completion horizon  
  - inferred transitions  
  - closure pathways

### 2.2 Triadic Closure Condition

$$
\Omega(G) := S(G) \land I(G) \land D(G)
$$

**Type signature**

```text
Ω : Graph → Bool
```

**Interpretation**

$$
\Omega(G) = \mathrm{true} \iff G \text{ satisfies SID closure.}
$$

## 3. PED Flux System

### 3.1 PED Triad

$$
\mathrm{PED} = (P, \mathrm{Eval}, \mathrm{Dslice})
$$

**Type signature**

```text
P      : State
Eval   : State
Dslice : State
```

**Definitions**

- $P$ := $\mathrm{Power}(M, F)$
- $\mathrm{Eval}$ := $\mathrm{Evaluation}(p, P)$
- $\mathrm{Dslice}$ := $\mathrm{Dynamics}(Q_\mathrm{slice})$

## 4. RDG Operators

### 4.1 Primitive Operators

$\Pi$, $\Gamma$, $\Gamma_\mathrm{dyn}$, $\Xi$, $Q$

**Type signatures**

```text
Π        : G → G
Γ        : G → G
Γ_dyn    : G → G
Ξ        : G → G
Q        : G → AdmissibilityClass
```

**Roles**

- $\Xi$ : admissibility transform
- $\Pi$ : projection
- $\Gamma$ : closure / recovery
- $\Gamma_\mathrm{dyn}$ : iterative closure
- $Q$ : admissibility horizon

## 5. Relational Spectral Structure

### 5.1 Relational Laplacian

$$
L_{39}(G)
$$

**Type signature**

```text
L₃₉ : Graph → Operator
```

**Domain**

$$
\mathrm{Rel}_S \subseteq S(G)
$$

**Function**  
Measures:

- closure propagation
- closure depth
- admissible pathway structure

### 5.2 Spectrum

$$
\mathrm{spec}(L_{39}(G)) = \{\lambda_i\}
$$

**Type signature**

```text
spec : Operator → Set[Real]
```

**Range**

$$
\lambda_i \in [0, 2]
$$

### 5.3 Relational Spectral Measure

$$
\mu_G = \frac{1}{n} \sum_i \delta(\lambda_i)
$$

**Type signature**

```text
μ : Graph → ProbabilityMeasure
```

**Codomain**

$$
\mu_G \in \mathcal{P}([0, 2])
$$

**Interpretation**

- distribution of SID closure modes
- distribution of closure depth
- distribution of admissible resonance modes

## 6. Wasserstein-over-Spectra Invariant

### 6.1 Definition

$$
W_\sigma(G, H) = W_1(\mu_G, \mu_H)
$$

**Type signature**

```text
W_σ : Graph × Graph → ℝ≥0
```

### 6.2 Transport Form

$$
W_\sigma = \inf_\pi \int |\lambda - \lambda'| \, d\pi(\lambda, \lambda')
$$

### 6.3 Quantile Form

$$
W_\sigma = \int_0^1 |F_\mu^{-1}(t) - F_\nu^{-1}(t)| \, dt
$$

### 6.4 Identity Conditions

**Spectral equivalence**

$$
W_\sigma = 0 \implies
$$

- identical SID closure spectra
- closure equivalence class
- stable relational identity

**Residual discrepancy**

$$
W_\sigma > 0 \implies
$$

- projection/recovery mismatch
- remaining closure work
- unresolved relational residual

## 7. RQD Mapping

### 7.1 Context Definition

$$
G_C := \text{local RDG geometry}
$$

$$
\Omega(G_C) = S(G_C) \land I(G_C) \land D(G_C)
$$

**Type signature**

```text
C   : Context
G_C : Graph
```

### 7.2 Contextual State Assignment

$\mu_C$

**Type signature**

```text
μ_C : ProbabilityMeasure
```

Constructed from the joint spectrum of commuting relational observables.

### 7.3 Contextual Obstruction

$$
W_\sigma(\mu_C, \mu_\mathrm{glob}|_C) > 0
$$

**Interpretation**

- no global section exists
- cohomological twist present
- contextual closure impossible

**Result**

$$
\text{RQD residual} = \text{contextual residual}
$$

## 8. RQM Mapping

### 8.1 Relative State

**Observer**

$$
F \in \mathrm{Obj}
$$

**Relative state**

$$
\mu(S|F)
$$

**Type signature**

```text
μ(S|F) : ProbabilityMeasure
```

### 8.2 Consistency Condition

$$
W_\sigma\bigl(\mu(S|F), \mu(S|W)\bigr) = 0
$$

after closed interaction.

**Interpretation**

- stable fact
- shared closure spectrum
- observer agreement

### 8.3 Relative Residual

$$
W_\sigma > 0 \implies
$$

- perspectival discrepancy
- incomplete stabilization
- unclosed observer relation

**Result**

$$
\text{RQM residual} = \text{perspectival residual}
$$

## 9. RIT Mapping

### 9.1 Galactic Closure

$$
G_\mathrm{gal}, \quad \mu_\mathrm{gal}
$$

**Background**

$$
G_\mathrm{bg}, \quad \mu_\mathrm{bg}
$$

### 9.2 Relational Distance

**Type signature**

```text
d_rel : Obj × Obj → ℝ≥0
```

**Interpretations**

- closure path length
- spectral depth
- equal-tension level sets

### 9.3 Relational Shell

$$
L(r_\mathrm{rel}) = \{ x \in G : d_\mathrm{rel}(s, x) = r_\mathrm{rel} \}
$$

**Type signature**

```text
L : ℝ≥0 → Set[Obj]
```

### 9.4 Relational Area

$$
A_\mathrm{rel}(r_\mathrm{rel}) = |L(r_\mathrm{rel})|
$$

**Type signature**

```text
A_rel : ℝ≥0 → Integer
```

### 9.5 Effective Flux

$$
I_\mathrm{eff}(r_\mathrm{rel}) = \frac{\Phi}{A_\mathrm{rel}(r_\mathrm{rel})} \Bigl(1 + \alpha\, W_\sigma(\mu_\mathrm{gal}, \mu_\mathrm{bg})\Bigr)
$$

**Type signature**

```text
I_eff : ℝ≥0 → ℝ≥0
```

**Typical regime**

$$
1 + \alpha W_\sigma \approx 2.15
$$

**Result**

$$
\text{RIT residual} = \text{cosmological residual}
$$

## 10. Residual Dynamics

**Dynamical residual**

$$
\mathrm{Res}_D
$$

**Type signature**

```text
Res_D : Residual
```

**Viscosity law**

$$
\eta(\mathrm{Res}_D) = \eta_0 \Bigl(1 - \frac{|\mathrm{Res}_D|}{\mathrm{Res}_c(\phi_c)}\Bigr)^{-1/2}
$$

**Critical angle**

$$
\phi_c = \arctan(\sqrt{2}) + \frac{17^\circ}{39} \approx 55.17^\circ
$$

## 11. Compositional Maps

**Structural maps**

$$
\phi_{SI} : \mathrm{Structure} \to \mathrm{Interaction}
$$

$$
\phi_{ID} : \mathrm{Interaction} \to \mathrm{Dynamics}
$$

**RDG transformation chain**

$$
G \to \mathrm{SID} \to (S, I, D) \to (\sigma, \rho) \to E \to \mathrm{PED} \to (P, \mathrm{Eval}, \mathrm{Dslice}) \to (\omega, \kappa) \to G'
$$

## 12. Master Operator Chain

$$
G \to \mathrm{SID} \to L_{39} \to \mathrm{spec} \to \mu_G \to W_\sigma \to \Gamma \to G'
$$

## 13. Core Operator Roles

- $\Xi$ : admits
- $\Pi$ : projects
- $\Gamma$ : closes
- $Q$ : filters admissibility
- $W_\sigma$ : measures residual

## Future Work

The Relational Wasserstein-over-Spectra Invariant $W_\sigma$ is defined and situated relative to established spectral distances, yet several components remain primitive or interpretive. The following directions aim to convert the present specification into a fully derived, computationally realized, and empirically tested residual calculus within Relational Dynamic Geometry.

### Explicit Construction of Primitive Operators

- Provide an algorithmic definition of the relational Laplacian $L_{39}(G)$ directly from the SID triad $S\subseteq I\subseteq D$, including the precise encoding of closure depth, pathway admissibility, and flux mediation.
- Formalize the extraction maps that produce the subgraphs $S(G)$, $I(G)$, and $D(G)$ from a raw relational substrate $G=(\mathrm{Obj},\mathrm{Rel})$, together with proofs that the triadic closure condition $\Omega(G)$ is decidable and stable under the operators $\Xi$, $\Pi$, and $\Gamma$.
- Derive the residual viscosity law and the critical angle $\phi_c$ from underlying closure dynamics rather than introducing them as free parameters.

### Computational Realization and Complexity

- Implement efficient pipelines that compute the empirical spectral measure $\mu_G$ and the exact one-dimensional quantile formula for $W_1(\mu_G,\mu_H)$ on large sparse graphs.
- Establish complexity bounds and approximation guarantees when the spectrum is truncated or when stochastic Lanczos methods are used for high-dimensional relational geometries.
- Develop a reference library (e.g., in NetworkX / SciPy or a dedicated RDG kernel) that exposes $W_\sigma$, the master chain $G\to\mathrm{SID}\to L_{39}\to\mu\to W_\sigma\to\Gamma$, and the three residual specializations as first-class objects.

### Theoretical Strengthening

- Prove metric and invariance properties of $W_\sigma$ under SID-preserving transformations, coarse-graining $\Gamma$, and admissibility filtering $Q$.
- Relate non-zero residuals to cohomological obstructions (contextual twists in RQD, perspectival discrepancies in RQM) and quantify their stability under iterative application of $\Gamma_\mathrm{dyn}$.
- Explore continuous and infinite-graph limits, connecting the discrete spectral measure on $[0,2]$ to spectral measures of metric graphs or spectral triples in the sense of Connes.

### Empirical and Cross-Domain Validation

- Benchmark $W_\sigma$ against existing graph distances (spectral, Gromov–Wasserstein, NetLSD) on standard network datasets and biological or social graphs, testing correlation with known evolutionary or structural distances.
- Apply the RIT mapping to astrophysical or cosmological data sets, examining whether the modulated effective flux reproduces observed radial profiles when $W_\sigma(\mu_\mathrm{gal},\mu_\mathrm{bg})$ is computed from relational skeletons of galactic systems.
- Test the RQM consistency condition on quantum-information or multi-observer datasets, measuring how rapidly $W_\sigma$ decays under closed interaction protocols.

### Extensions and Integrations

- Lift the construction from $W_1$ to higher-order Wasserstein distances or entropic regularizations, and compare the resulting residual hierarchies.
- Integrate Gromov–Wasserstein comparisons upstream of spectral compilation so that both internal metric distortion and post-spectral transport cost can be reported jointly.
- Couple $W_\sigma$ with the PED flux system and the Hecke-type operators already present in the RDG corpus, examining whether spectral residuals modulate power or evaluation layers in a controlled way.
- Produce interactive visualizations of residual dynamics, relational shells, and the master operator chain for exploratory analysis and pedagogical use.

These directions preserve the mathematical independence of $W_\sigma$ as a spectral transport residual while systematically grounding the RDG interpretive layer (contextual, perspectival, and cosmological) in explicit constructions, algorithms, and data.

## Appendix: Reference Schema

**Graph**

$$
G = (\mathrm{Obj}, \mathrm{Rel})
$$

**SID**

$$
\mathrm{SID}(G) = (S, I, D)
$$

**PED**

$$
\mathrm{PED} = (P, \mathrm{Eval}, \mathrm{Dslice})
$$

**Operator**

$$
L_{39}(G)
$$

**Spectrum**

$$
\mathrm{spec}(L_{39}) = \{\lambda_i\}
$$

**Measure**

$$
\mu_G = \frac{1}{n} \sum_i \delta(\lambda_i)
$$

**Invariant**

$$
W_\sigma = W_1(\mu_G, \mu_H)
$$

**Identity**

$$
W_\sigma = 0
$$

**Residual**

$$
W_\sigma > 0
$$

**RQD**

$$
W_\sigma = \text{contextual residual}
$$

**RQM**

$$
W_\sigma = \text{perspectival residual}
$$

**RIT**

$$
W_\sigma = \text{cosmological residual}
$$

**Operators**

- $\Xi$ : admits
- $\Pi$ : projects
- $\Gamma$ : closes
- $Q$ : filters

**Master flow**

$$
G \to \mathrm{SID} \to L_{39} \to \mathrm{spec} \to \mu \to W_\sigma \to \Gamma \to G'
$$

## Appendix: Gromov-Wasserstein Distance

### Purpose

The Gromov-Wasserstein distance generalizes Wasserstein transport to metric-measure spaces that do not share a common ambient space. Unlike the Wasserstein-over-spectra invariant W_sigma, which compares spectral measures after spectral compilation, the Gromov-Wasserstein construction compares relational geometry directly through its internal distance structure. 

---

### Definition

Given two metric-measure spaces

    (X,d_X,mu)

and

    (Y,d_Y,nu)

the Gromov-Wasserstein distance searches for a coupling that minimizes the distortion between internal pairwise distances of X and Y rather than transporting points in a shared space. 

Schematically:

    d_X(x,x')

is compared with

    d_Y(y,y')

through an admissible coupling.

---

### Relation To Wasserstein Distance

Ordinary Wasserstein distance requires:

    mu and nu

to be defined on a common metric space.

Gromov-Wasserstein removes this requirement.

It compares:

    metric structure

rather than

    point locations. 

---

### Relation To RDG

In RDG terminology, Gromov-Wasserstein is not part of the primitive specification. However, it may be interpreted as operating upstream of spectral compilation.

Conceptually:

    G
      -> relational geometry
      -> internal distance structure
      -> Gromov-Wasserstein comparison

whereas

    G
      -> L39
      -> spec
      -> mu_G
      -> W_sigma

operates after spectral compilation.

---

### Conceptual Interpretation

Classical reading:

    geometric discrepancy

RDG-compatible reading:

    relational geometry discrepancy

## Appendix: Connes Spectral Distance

The present document defines a transport residual over spectral measures via the Wasserstein-over-Spectra invariant W_sigma. A complementary future effort is the construction of a Relational Connes Spectral Distance within the RDG framework. Where W_sigma measures discrepancy between compiled spectral measures, a relational Connes construction would investigate the inverse problem: the recovery of relational geometry from spectral structure. Such a framework would explore spectral reconstruction, spectral triples, Dirac-type operators on relational geometries, and the role of Gamma closure as a recovery process. This work is intentionally outside the scope of the present specification and is expected to be developed as an independent document.

### Purpose

Connes spectral distance is a metric defined within noncommutative geometry. It reconstructs geometric distance from spectral data encoded in a spectral triple rather than assuming geometry as a primitive notion.

---

### Spectral Triple

The standard spectral triple consists of:

    (A,H,D)

where:

    A = algebra

    H = Hilbert space

    D = Dirac operator

These objects encode geometric information spectrally. 

---

### Connes Distance

For states

    phi

and

    psi

the spectral distance is defined through bounded observables whose commutators with D satisfy an appropriate norm constraint.  The distance is determined by the maximal observable distinction between phi and psi under those constraints.

---

### Relation To Geometry

For ordinary Riemannian manifolds, Connes distance reproduces the usual geodesic distance from spectral data alone. This establishes a correspondence:

    spectral data
        ->
    metric geometry

rather than

    metric geometry
        ->
    spectral data

---

### Relation To Optimal Transport

Connes spectral distance is closely related to the Kantorovich dual formulation of the Wasserstein-1 distance and has been studied as a generalization of Wasserstein geometry into noncommutative settings.

---

### Relation To RDG

The current RDG specification defines

    W_sigma(G,H)
      = W1(mu_G,mu_H)

using spectral measures derived from L39. Connes spectral distance does not replace W_sigma. Instead, it provides an example of a framework in which geometry may be recovered from spectral information. 

Conceptually:

    geometry
        -> spectrum

corresponds to the spectral compilation side of RDG,

while

    spectrum
        -> geometry

corresponds to a recovery process.

---

### Conceptual Interpretation

Classical reading:

    spectral reconstruction of geometry

RDG-compatible reading:

    spectral-to-geometric recovery

## Appendix: Undefined Symbols and Primitive Objects

### Purpose

This appendix records the primitive symbols assumed by the RDG Wasserstein-over-Spectra specification. These symbols are treated as foundational objects and are not derived internally from the present document.

---

#### 1 Relational Primitives

##### Obj

Type:

    Set[Locus]

Meaning:

    Relational loci.

Interpretation:

    Fundamental distinguishable positions within a relational geometry.

---

##### Rel

Type:

    Set[(Obj,Obj)]

Meaning:

    Binary relational links.

Interpretation:

    Directed relational adjacency.

---

##### G

Type:

    Graph

Definition:

    G = (Obj,Rel)

Meaning:

    Discrete relational geometry.

---

#### 2 SID Primitives

##### S

Type:

    Subgraph

Meaning:

    Structure layer.

Role:

    Invariant closure skeleton.

---

##### I

Type:

    Subgraph

Meaning:

    Interaction layer.

Role:

    Operational standing and closure mediation.

---

##### D

Type:

    Subgraph

Meaning:

    Dynamics layer.

Role:

    Completion horizon and inferred transitions.

---

##### Omega

Type:

    Graph -> Bool

Meaning:

    SID closure condition.

Definition:

    Omega(G) := S(G) ∧ I(G) ∧ D(G)

---

#### 3 PED Primitives

##### P

Meaning:

    Power layer.

Definition:

    P := Power(M,F)

Status:

    Primitive.

---

##### Eval

Meaning:

    Evaluation layer.

Definition:

    Eval := Evaluation(p,P)

Status:

    Primitive.

---

##### Dslice

Meaning:

    Q-local dynamics layer.

Definition:

    Dslice := Dynamics(Qslice)

Status:

    Primitive.

---

#### 4 Admissibility Primitives

##### Q

Meaning:

    Admissibility horizon.

Role:

    Determines admissible relational standing.

---

##### Qslice

Meaning:

    Local admissibility section.

Role:

    Restricted admissibility frame.

---

##### Xi

Meaning:

    Admissibility-transform operator.

Role:

    Converts candidate geometries into admissible geometries.

---

#### 5 Projection and Closure Primitives

##### Pi

Meaning:

    Projection operator.

Role:

    Observable realization.

---

##### Gamma

Meaning:

    Closure operator.

Role:

    Recovery and stabilization.

---

##### Gamma_dyn

Meaning:

    Iterated closure operator.

Role:

    Dynamic convergence process.

---

#### 6 Spectral Primitives

##### L39

Meaning:

    Relational Laplacian.

Role:

    Closure propagation operator.

Status:

    Primitive spectral operator.

---

##### lambda_i

Type:

    Real

Meaning:

    Spectral eigenvalue.

Range:

    lambda_i ∈ [0,2]

---

##### mu_G

Type:

    ProbabilityMeasure

Meaning:

    Relational spectral measure.

Role:

    Distribution of closure modes.

---

#### 7 Flux Primitives

##### Phi

Type:

    Real+

Meaning:

    Flux.

Role:

    Conserved or transported quantity.

---

##### A_rel

Type:

    Integer

Meaning:

    Relational area.

Definition:

    Closure cardinality of a relational shell.

---

##### d_rel

Type:

    Metric-like relation

Meaning:

    Relational distance measure.

Possible realizations:

    closure path length

    spectral depth

    equal-tension level sets

---

#### 8 Residual Primitives

##### Res_D

Meaning:

    Dynamical residual.

Role:

    Unclosed relational discrepancy.

---

##### Res_c

Meaning:

    Critical residual scale.

Role:

    Residual stability threshold.

---

##### eta

Meaning:

    Effective residual viscosity.

Role:

    Resistance of residual structure to closure.

---

#### 9 Auxiliary Maps

##### sigma

Meaning:

    Structure compilation map.

Status:

    Placeholder primitive.

---

##### rho

Meaning:

    Relational aggregation map.

Status:

    Placeholder primitive.

---

##### omega

Meaning:

    Dynamic recompilation map.

Status:

    Placeholder primitive.

---

##### kappa

Meaning:

    Closure feedback map.

Status:

    Placeholder primitive.

---

#### 10 Standing Assumption

The present specification treats:

    Xi
    Pi
    Gamma
    Q
    SID
    PED

as primitive operators.

Future derivations may reduce these to deeper structures, but within the current RDG specification they serve as foundational
objects.

## Appendix: Notation Glossary

### Relational Objects

G

    Relational geometry.

Obj

    Relational loci.

Rel

    Relational links.

---

### SID Geometry

SID(G)

    SID decomposition of G.

S

    Structure layer.

I

    Interaction layer.

D

    Dynamics layer.

Omega(G)

    Triadic closure condition.

---

### PED Geometry

PED

    Flux-side triad.

P

    Power component.

Eval

    Evaluation component.

Dslice

    Local dynamics component.

---

### Admissibility

Q

    Admissibility horizon.

Qslice

    Local admissibility section.

Xi

    Admissibility-transform operator.

---

### Projection and Closure

Pi

    Projection operator.

Gamma

    Closure operator.

Gamma_dyn

    Dynamic closure operator.

---

### Spectral Objects

L39

    Relational Laplacian.

spec(L39)

    Spectrum of the relational Laplacian.

lambda_i

    Spectral eigenvalue.

mu_G

    Spectral measure of G.

delta(lambda_i)

    Dirac mass located at lambda_i.

---

### Wasserstein Objects

W1

    First Wasserstein distance.

Wsigma

    Wasserstein-over-spectra invariant.

Pi(mu,nu)

    Set of admissible transport plans.

F^-1

    Quantile function (inverse CDF).

---

### Contextual Objects (RQD)

C

    Measurement context.

G_C

    Local contextual geometry.

mu_C

    Contextual spectral measure.

mu_glob

    Candidate global spectral measure.

---

### Relative-State Objects (RQM)

F

    Observer locus.

W

    Second observer locus.

S|F

    System S relative to observer F.

mu(S|F)

    Relative spectral measure.

---

### Cosmological Objects (RIT)

G_gal

    Galactic closure geometry.

G_bg

    Background closure geometry.

mu_gal

    Galactic spectral measure.

mu_bg

    Background spectral measure.

---

### Relational Geometry Objects

d_rel

    Relational distance.

L(r_rel)

    Relational shell.

A_rel(r_rel)

    Relational area.

r_rel

    Relational radius.

---

### Flux Objects

Phi

    Flux.

I_eff

    Effective flux intensity.

alpha

    Spectral coupling coefficient.

---

### Residual Objects

Res_D

    Dynamical residual.

eta

    Residual viscosity.

eta_0

    Baseline viscosity.

Res_c

    Critical residual scale.

phi_c

    Critical closure angle.

---

### Structural Maps

phi_SI

    Structure -> Interaction map.

phi_ID

    Interaction -> Dynamics map.

sigma

    Structure compilation map.

rho

    Relational aggregation map.

omega

    Dynamic recompilation map.

kappa

    Closure feedback map.

---

### Interpretation Shortcuts

Wsigma = 0

    Closure equivalence.

    Stable relational identity.

    Spectral agreement.

Wsigma > 0

    Residual discrepancy.

    Unresolved closure.

    Remaining transport cost.

RQD

    Contextual residual interpretation.

RQM

    Perspectival residual interpretation.

RIT

    Cosmological residual interpretation.

Xi admits.

Pi projects.

Gamma closes.

Q filters.

Wsigma measures what remains.

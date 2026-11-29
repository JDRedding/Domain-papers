# Relational Wasserstein-over-Spectra Invariant
*Specification*

$W_\sigma$ is the universal residual functional of SID closure geometry.

- **RQD**: $W_\sigma$ = contextual residual
- **RQM**: $W_\sigma$ = perspectival residual
- **RIT**: $W_\sigma$ = cosmological residual

All three arise as specializations of spectral transport residuals under SID closure, PED flux mediation, admissibility filtering ($Q$), projection ($\Pi$), and recovery ($\Gamma$).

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

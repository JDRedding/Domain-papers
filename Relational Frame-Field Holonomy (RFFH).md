# Relational Frame-Field Holonomy (RFFH)

**RFFH** is a fixed-point theory of residual reduction in which geometry measures irreducible closure defects. Holonomy, curvature, gauge flux, Berry phase, and topological charge are all observables of the same normal-form residual class $\rho^\*$.

$$
\begin{aligned}
R' &= \Gamma_{\mathrm{dyn}}(R) \\
\rho &= \delta_R(R,\ R') \\
\rho^\* &= \mathrm{Red}_Q(\rho) \\
S(R) &= \{\, r \mid \rho^\* = 0\,\} \\
\Omega &= \rho_{\mathrm{loop}}^\* \\
\oint_C A\cdot dl &= \Omega
\end{aligned}
$$

$\{n,\ A,\ F,\ \phi\}$ are carrier representations of $\rho^\*$.

## Primitive objects and operators

| Symbol | Description |
|--------|-------------|
| $R$ | Relational domain (primitive) |
| $\Gamma_{\mathrm{dyn}} : R \to R$ | Closure / evolution operator |
| $\delta_R : R \times R \to \mathrm{Res}$ | Residual extraction operator |
| $Q$ | Admissibility evaluation |
| $\mathrm{Red}_Q$ | Residual reduction (projection) |
| $\rho^\*$ | Irreducible residual (normal form) |
| $S(R)$ | Fixed-point / vacuum set |

> **Note.** The symbol $\Delta$ is reserved for the conventional finite phase difference $\Delta\phi$.

## Axiom 0 — Closure incompleteness

$$
\Gamma_{\mathrm{dyn}}(R) \neq R
$$

except on the fixed-point subset.

**Residual extraction:**

$$
\rho = \delta_R\bigl(R,\ \Gamma_{\mathrm{dyn}}(R)\bigr)
$$

### Properties of $\mathrm{Red}_Q$

- **Idempotence:** $\mathrm{Red}_Q(\mathrm{Red}_Q(\rho)) = \mathrm{Red}_Q(\rho)$
- **Monotonicity:** $|\mathrm{Red}_Q(\rho)| \le |\rho|$
- **Kernel preservation:** $\rho = 0 \implies \mathrm{Red}_Q(\rho) = 0$

**Irreducible residual class:**

$$
\mathrm{Res}_{\mathrm{irr}} = \mathrm{Fix}(\mathrm{Red}_Q) = \{\rho^\*\ \mid\ \mathrm{Red}_Q(\rho^\*) = \rho^\*\}
$$

**Normal form:**

$$
\rho^\* := \mathrm{Red}_Q(\rho)
$$

## Vacuum and defect

- **Vacuum:** $\rho^\* = 0$
- **Defect:** $\rho^\* \neq 0$

**Fixed-point set:**

$$
S(R) = \bigl\{\, r \in R \ \big|\ 
\mathrm{Red}_Q\bigl(\delta_R(r,\ \Gamma_{\mathrm{dyn}}(r))\bigr) = 0 \,\bigr\}
$$

Dynamic closure is possible: $\Gamma_{\mathrm{dyn}}(r)$ may differ from $r$ while $r \in S(R)$, provided every generated residual reduces to zero.

## Residual quantities

**Structural axis**  
$n$ induced from $\mathrm{Rel}_S$:

$$
n : G \to S^2
$$

**Residual phase**

$$
\phi \in \mathbb{R}/(2\pi\mathbb{Z}),\qquad
\phi = \arg(\rho)
$$

**Irreducible loop residual**

$$
\Omega(C) = \rho_{\mathrm{loop}}^\*
$$

**Connection and curvature**

$$
A = \text{residual transport mismatch},\qquad
F = dA
$$

(or, in the frame-field carrier, $F_{ij} = n \cdot (\partial_i n \times \partial_j n)$).

## Fundamental relations and theorem

**Holonomy**

$$
\Delta\phi = \Omega(C) = \rho_{\mathrm{loop}}^\*
$$

(or $\Omega/2$ for spinorial carriers).

**Mermin–Ho residual relation**

$$
\oint_C \mathbf{v}_s \cdot d\mathbf{l} = \frac{\hbar}{2m}\,\Omega
$$

**Emergent gauge**

$$
\oint_C A \cdot dl = \int_\Sigma F = \Omega = \rho_{\mathrm{loop}}^\*
$$

**Residual wave equation** (on vacuum)

$$
(\square + m^2)\phi = 0
$$

**Residual Closure Theorem**

$$
\Omega(C) = 0 \iff \rho_{\mathrm{loop}}^\* = 0.
$$

Thus $\Omega(C) \neq 0$ certifies that an irreducible residual survived transport.

## SID assignment

| Letter | Content |
|--------|---------|
| **S** | $S(R)$, $n$ |
| **I** | $\rho$, $A$, $F$ |
| **D** | $\Gamma_{\mathrm{dyn}}$, $\Omega$, $\phi$ |

## Appendix: Release Notes

### v0.3.0 — Canonical RFFH
**Date:** 2026-11-30

#### Added
- Axiom 0: Closure Incompleteness
- Residual extraction operator $\delta_R$
- Residual reduction operator $\mathrm{Red}_Q$
- Irreducible residual normal form $\rho^\*$
- Fixed-point vacuum definition $S(R)$

#### Added Theorems
- Holonomy relation: $\Delta\phi = \Omega = \rho_{\mathrm{loop}}^\*$
- Residual Closure Theorem: $\Omega(C) = 0 \iff \rho_{\mathrm{loop}}^\* = 0$

#### Added Carrier Interpretation
- Structural axis $n$
- Residual phase $\phi$
- Connection $A$
- Curvature $F$

#### Added SID Assignment

- **S:** $S(R)$, $n$
- **I:** $\rho$, $A$, $F$
- **D:** $\Gamma_{\mathrm{dyn}}$, $\Omega$, $\phi$

#### Added Canonical Compression

$$
\begin{aligned}
R' &= \Gamma_{\mathrm{dyn}}(R) \\
\rho &= \delta_R(R,\ R') \\
\rho^\* &= \mathrm{Red}_Q(\rho) \\
S(R) &= \{\, r \mid \rho^\* = 0\,\} \\
\Omega &= \rho_{\mathrm{loop}}^\* \\
\oint_C A\cdot dl &= \Omega
\end{aligned}
$$

#### Conceptual Shift
Geometry is no longer primary. Geometry is interpreted as a carrier realization of irreducible residual structure.

#### Known Open Questions
- Explicit definition of $\Gamma_{\mathrm{dyn}}$
- Explicit definition of $\delta_R$
- Explicit definition of $\mathrm{Red}_Q$
- Finite graph implementations
- Continuum limit construction

## Appendix: RFFH Roadmap

### v0.1 — Frame-Field Transpilation
- Reformulate frame-field holonomy in SID language.
- Map:
  - Tilt $\to$ Structural axis
  - Twist $\to$ Residual phase
  - Curvature $\to$ Residual transport
- Establish $\Omega$ as a closure defect rather than a purely geometric phase.

**Status:** Complete

### v0.2 — Residual Hierarchy
- Introduce:
  - $\Gamma_{\mathrm{dyn}}$ (closure/evolution)
  - $\delta_R$ (residual extraction)
  - $\mathrm{Red}_Q$ (residual reduction)
- Define vacuum as a reduced residual-free state.
- Separate residual generation from geometric realization.

**Status:** Complete

### v0.3 — Canonical RFFH
- Formalize:
  - Axiom 0 (Closure Incompleteness)
  - Fixed-point vacuum set $S(R)$
  - Irreducible residual class $\mathrm{Res}_{\mathrm{irr}}$
- Derive:
  - Holonomy relation
  - Residual Closure Theorem
  - SID assignment

**Status:** Complete

### v0.4 — Finite Graph Realization
- Define explicit graph-state representation.
- Implement:
  - $\Gamma_{\mathrm{dyn}}$ updates
  - $\delta_R$ extraction
  - $\mathrm{Red}_Q$ reduction
- Demonstrate:
  - Non-zero $\Omega$
  - Defect persistence
  - Loop residual accumulation

**Status:** Concept Demonstrated  
**Next:** Formal operator specification

### v0.5 — Computational Operator Definitions
- Specify:
  - Concrete $\Gamma_{\mathrm{dyn}}$
  - Concrete $\delta_R$
  - Concrete $\mathrm{Red}_Q$
- Define admissibility metric $Q$.
- Produce reproducible examples.

**Status:** Planned

### v0.6 — Topological Sector
- Relate $\Omega$ to:
  - Berry phase
  - Gauge flux
  - Skyrme charge
  - Mermin–Ho circulation
- Define equivalence classes of residual defects.

**Status:** Planned

### v1.0 — Canonical RFFH
**Deliverables:**
- Complete axiomatic formulation.
- Explicit computational realization.
- Finite graph examples.
- Continuum limit discussion.
- Connection to frame-field holonomy and topological defects.

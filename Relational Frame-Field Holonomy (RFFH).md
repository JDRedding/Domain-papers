# Relational Frame-Field Holonomy (RFFH)

**RFFH** is a fixed-point theory of residual reduction in which geometry measures irreducible closure defects. Holonomy, curvature, gauge flux, Berry phase, and topological charge are all observables of the same normal-form residual class $\rho^*$.

$$
\begin{aligned}
R' &= \Gamma_{\mathrm{dyn}}(R) \\
\rho &= \delta_R(R,\ R') \\
\rho^* &= \mathrm{Red}_Q(\rho) \\
S(R) &= \{\, r \mid \rho^* = 0\,\} \\
\Omega &= \rho_{\mathrm{loop}}^* \\
\oint_C A\cdot dl &= \Omega
\end{aligned}
$$

$\{n,\ A,\ F,\ \phi\}$ are carrier representations of $\rho^*$.

## Primitive objects and operators

| Symbol | Description |
|--------|-------------|
| $R$ | Relational domain (primitive) |
| $\Gamma_{\mathrm{dyn}} : R \to R$ | Closure / evolution operator |
| $\delta_R : R \times R \to \mathrm{Res}$ | Residual extraction operator |
| $Q$ | Admissibility evaluation |
| $\mathrm{Red}_Q$ | Residual reduction (projection) |
| $\rho^*$ | Irreducible residual (normal form) |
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
\mathrm{Res}_{\mathrm{irr}} = \mathrm{Fix}(\mathrm{Red}_Q) = \{\rho^*\ \mid\ \mathrm{Red}_Q(\rho^*) = \rho^*\}
$$

**Normal form:**

$$
\rho^* := \mathrm{Red}_Q(\rho)
$$

## Vacuum and defect

- **Vacuum:** $\rho^* = 0$
- **Defect:** $\rho^* \neq 0$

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
\Omega(C) = \rho_{\mathrm{loop}}^*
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
\Delta\phi = \Omega(C) = \rho_{\mathrm{loop}}^*
$$

(or $\Omega/2$ for spinorial carriers).

**Mermin–Ho residual relation**

$$
\oint_C \mathbf{v}_s \cdot d\mathbf{l} = \frac{\hbar}{2m}\,\Omega
$$

**Emergent gauge**

$$
\oint_C A \cdot dl = \int_\Sigma F = \Omega = \rho_{\mathrm{loop}}^*
$$

**Residual wave equation** (on vacuum)

$$
(\square + m^2)\phi = 0
$$

**Residual Closure Theorem**

$$
\Omega(C) = 0 \iff \rho_{\mathrm{loop}}^* = 0.
$$
Thus $\Omega(C) \neq 0$ certifies that an irreducible residual survived transport.

## SID assignment

| Letter | Content |
|--------|---------|
| **S** | $S(R)$, $n$ |
| **I** | $\rho$, $A$, $F$ |
| **D** | $\Gamma_{\mathrm{dyn}}$, $\Omega$, $\phi$ |



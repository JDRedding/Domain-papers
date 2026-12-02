# Relational Exceptional-Point Correspondence Theorem  
*Trace Relational Invariant* (Spectral Analysis Submodule)

The Relational Exceptional-Point Correspondence Theorem establishes an explicit correspondence between the SID representation (Structure, Interaction, Dynamics), the TRI spectral representation (Trace, Relation, Invariant), and the spectral invariants of a bipolar generator. Within the relational framework, the underlying 2×2 generator is not taken as a primitive object but is obtained through relational completion. *The theorem then provides the spectral analysis of the generated operator and transports exceptional-point structure between relational, spectral, and field representations while preserving the underlying invariants.*

The theorem transports exceptional-point structure between these representations through a constructive change of coordinates that preserves trace, determinant, discriminant, and spectral coalescence. Under this correspondence, the exceptional-point locus appears as a representation-independent balance condition, allowing exceptional-point geometry to be expressed directly in relational coordinates.

$$
\begin{align\*}
\text{Trace:}&\quad T=S+D\\
\text{Relation:}&\quad R=S-D\\
\text{Interaction:}&\quad I\\
\text{Determinant Invariant:}&\quad P_{\det}=I^2+SD\\
\text{Discriminant:}&\quad\Delta=R^2-4I^2
\end{align\*}
$$

and

$$
\text{EP}\iff\Delta=0\iff R^2=4I^2\iff S-D=\pm 2I.
$$

Therefore, the exceptional-point locus is the SID balance manifold at which the structural-dynamic separation coordinate exactly matches twice the interaction coordinate, causing the two spectral modes to collapse into a single repeated eigenvalue. This establishes the exceptional point as a representation-independent balance condition across SID, TRI, and spectral coordinates. The TRI submodule does not replace spectral analysis; it provides the relational construction path that produces the operator on which spectral analysis acts.

## Theorem 0 (Correspondence Form)

Let

$$
S:=X,\qquad I:=\omega,\qquad D:=-\gamma.
$$

Define the derived spectral coordinates

$$
T:=S+D,
\qquad
R:=S-D.
$$

Then the determinant invariant and discriminant are

$$
P_{\det}=I^2+SD,
$$

and

$$
\Delta=R^2-4I^2.
$$

Consequently,

$$
\lambda_\pm = \frac{T\pm\sqrt{\Delta}}{2} =
\frac{T\pm\sqrt{R^2-4I^2}}{2}.
$$

The exceptional-point condition is

$$
\mathrm{EP}
\iff
\Delta=0
\iff
R^2=4I^2
\iff
S-D=\pm2I.
$$

Equivalently,

$$
\text{mode separation} =
2\times
\text{interaction}.
$$

Therefore the spectral content of the RDG/PED generator is completely characterized by the correspondence

$$
\begin{aligned}
\text{Trace:}\quad &T=S+D,\\
\text{Relation:}\quad &R=S-D,\\
\text{Interaction:}\quad &I,\\
\text{Determinant Invariant:}\quad &P_{\det}=I^2+SD,\\
\text{Discriminant:}\quad &\Delta=R^2-4I^2.
\end{aligned}
$$

Thus the exceptional-point locus is the SID balance manifold at which the structural-dynamic separation coordinate exactly matches twice the interaction coordinate, causing the two spectral modes to coalesce into a single repeated eigenvalue.

### TRI Correspondence

$$
\text{SID}
\quad\longrightarrow\quad
\text{TRI}
\quad\longrightarrow\quad
\text{Spectrum}
$$

```text
SID          TRI                   Spectrum
--------------------------------------------
Structure -> Trace            ->    λ+
Interaction -> Relation       ->    λ-
Dynamics  -> Invariant        ->    Δ
                                    EP
```

with

$$
T=S+D,
\qquad
R=S-D,
\qquad
P_{\det}=I^2+SD.
$$

The TRI representation therefore acts as the minimal spectral-analysis submodule derived from the SID decomposition.

## Definition 1 (RDG/PED Generator)

Let

$$
A(X,\omega,\gamma) = 
\begin{bmatrix} 
X & -\omega \\ 
\omega & -\gamma 
\end{bmatrix}
$$

with $X,\omega,\gamma\in\mathbb{R}$.

Define the standard spectral invariants

$$
T:={tr}(A)=X-\gamma,\qquad
P_{\det}:=\det(A)=\omega^2-X\gamma,
$$

where $P_{\det}$ denotes the determinant invariant of the operator.

The characteristic polynomial is

$$
\chi(\lambda)=\lambda^2-T\lambda+P_{\det}=\lambda^2-(X-\gamma)\lambda+(\omega^2-X\gamma).
$$

---

## Theorem 1 (Spectrum)

The eigenvalues of $A$ are

$$
\lambda_\pm=\frac{T\pm\sqrt{\Delta}}{2},
$$

where

$$
\Delta=(X+\gamma)^2-4\omega^2.
$$

Equivalently,

$$
\lambda_\pm=\frac{(X-\gamma)\pm\sqrt{(X+\gamma)^2-4\omega^2}}{2}.
$$

---

## Theorem 2 (Exceptional Point Condition)

The eigenvalues coalesce if and only if

$$
\Delta=0.
$$

Equivalently,

$$
(X+\gamma)^2=4\omega^2\qquad\text{or}\qquad X+\gamma=\pm 2\omega.
$$

---

## EP Locus

The exceptional-point locus is the union of two planes in parameter space:

$$
\omega=\frac{X+\gamma}{2},\qquad
\omega=-\frac{X+\gamma}{2}.
$$

These planes intersect along the line $\omega=0$, $\gamma=-X$ and form the complete EP manifold for the system.

---

## Trace–EP Coordinates

Define

$$
T:=X-\gamma,\qquad R:=X+\gamma.
$$

Then

$$
X=\frac{T+R}{2},\qquad\gamma=\frac{R-T}{2}.
$$

The spectrum becomes

$$
\lambda_\pm=\frac{T\pm\sqrt{R^2-4\omega^2}}{2}.
$$

The EP condition becomes

$$
R^2=4\omega^2\qquad\text{or}\qquad R=\pm 2\omega.
$$

---

## SID Representation

Define

$$
S:=X,\qquad I:=\omega,\qquad D:=-\gamma.
$$

Then

$$
T=S+D,\qquad R=S-D.
$$

The discriminant becomes

$$
\Delta=(S-D)^2-4I^2.
$$

Therefore

$$
\text{EP}\iff\Delta=0\iff(S-D)^2=4I^2\iff S-D=\pm 2I.
$$

---

## PED Representation

Define

$$
P_{\mathrm{PED}}:=\omega,\qquad E:=\gamma,\qquad\text{Dynamics}:=\lambda_\pm.
$$

Then

$$
\Delta=(X+E)^2-4P_{\mathrm{PED}}^2.
$$

Hence

$$
\text{EP}\iff(X+E)^2=4P_{\mathrm{PED}}^2.
$$

The dynamic modes are

$$
\lambda_\pm=\frac{(X-E)\pm\sqrt{(X+E)^2-4P_{\mathrm{PED}}^2}}{2}.
$$

---

## Spectral Inversion

Let

$$
s:=\lambda_++\lambda_-,\qquad p:=\lambda_+\lambda_-.
$$

Then

$$
\gamma=X-s,\qquad\omega^2=p+X^2-sX.
$$

Thus the map

$$
\{X,\gamma,\omega\}\to\{s,p\}
$$

sends three geometric parameters to two spectral invariants, leaving one free reconstruction parameter. The inverse spectral problem therefore produces a one-parameter reconstruction family.

---

## RDG Interpretation

Define the SID-derived spectral coordinates

$$
T=S+D,\qquad R=S-D,\qquad I=\text{Interaction}.
$$

Then

$$
\Delta=R^2-4I^2.
$$

The exceptional-point manifold is

$$
R^2=4I^2,
$$

or equivalently, “mode separation $=2\times$ interaction.”

---

## Spectral Analysis Submodule (TRI)

This theorem does not introduce a new top-level RDG ontology. Rather, it exposes a spectral-analysis submodule derived from SID/PED:

```
SID          →    TRI              →    Spectrum
Structure         Trace                  λ₊
Interaction       Relation               λ₋
Dynamics          Invariant              Δ, EP
```

where

$$
\text{Trace: }T=X-\gamma,\qquad
\text{Relation: }R=X+\gamma,\qquad
\text{Invariant: }P_{\det}=\omega^2-X\gamma.
$$

The spectrum is then determined by

$$
\lambda_\pm=\frac{T\pm\sqrt{T^2-4P_{\det}}}{2},
$$

while the exceptional-point structure is determined by

$$
\Delta=R^2-4I^2.
$$

---

## Notation Convention (Provisional)

To avoid symbol collisions:

$$
P_{\mathrm{PED}}=\text{Power},\qquad
P_{\det}=\text{Determinant Invariant}.
$$

These are distinct quantities:

$$
P_{\mathrm{PED}}=\omega,\qquad
P_{\det}=\omega^2-X\gamma=P_{\mathrm{PED}}^2-X\gamma.
$$

Power contributes to the determinant invariant, but the two are not identical.

---

# Appendix A: Structural Standing and $X$ Specialization

The parameter $X$ acts as a free structural standing.

- When left symbolic, $\{s,p\}$ determine a one-parameter family of admissible operators.
- When fixed ($X=X_0$), the remaining operator parameters are uniquely reconstructed from the spectrum.

The exceptional-point manifold $X+\gamma=\pm 2\omega$ is translated but not altered. All SID identities, PED identities, spectral formulas, discriminant relations, and correspondence results remain unchanged.

Thus fixing $X$ specializes the theory but does not modify its algebraic structure.

## A.1 Overview

The RDG/PED Exceptional-Point Correspondence Theorem is formulated for a free structural parameter $X\in\mathbb{R}$.

Within the theorem, $X$ serves as the structural standing of the operator

$$
A(X,\omega,\gamma)=\begin{bmatrix}X&-\omega\\\omega&-\gamma\end{bmatrix}.
$$

The spectral analysis does not require $X$ to be fixed. Consequently, the inversion problem possesses one remaining degree of freedom.

Fixing $X$ to a concrete real value does not alter the algebraic structure of any theorem in this document. It merely specializes the family to a particular structural standing.

---

## A.2 Structural Standing as a Free Parameter

Given spectral invariants

$$
s:=\lambda_++\lambda_-,\qquad p:=\lambda_+\lambda_-,
$$

the inverse relations are

$$
\gamma=X-s,\qquad\omega^2=p+X^2-sX.
$$

As long as $X$ remains symbolic, the spectrum reconstructs a one-parameter family $(X,\gamma,\omega)$. Thus $\{s,p\}$ determine a family of admissible operators rather than a unique operator. The free parameter is precisely the structural standing $X$.

---

## A.3 Specialization by Fixing $X$

Suppose a specific structural standing is chosen: $X=X_0$ with $X_0\in\mathbb{R}$. Then

$$
\gamma=X_0-s,\qquad\omega^2=p+X_0^2-sX_0.
$$

The reconstruction becomes unique (up to the sign choice of $\omega$ if $\omega$ itself rather than $\omega^2$ is sought). The extra degree of freedom has been removed by specifying the structural standing.

---

## A.4 Effect on the Exceptional Point

The EP condition remains

$$
(X+\gamma)^2=4\omega^2.
$$

Hence

$$
\omega_{\mathrm{EP}}=\frac{|X+\gamma|}{2}.
$$

When $X=0$ this reduces to $\omega_{\mathrm{EP}}=|\gamma|/2$, and for the positive branch commonly used, $\omega_{\mathrm{EP}}=\gamma/2$.

A nonzero structural standing therefore shifts the location of the exceptional-point planes. The geometry changes location but not form. The EP manifold remains

$$
X+\gamma=\pm 2\omega.
$$

---

## A.5 SID Interpretation

The SID decomposition is

$$
S:=X,\qquad I:=\omega,\qquad D:=-\gamma.
$$

When $X\neq 0$, the structural component is nonzero ($S\neq 0$). The SID system therefore possesses explicit structural pressure. The identities

$$
T=S+D,\qquad R=S-D
$$

remain unchanged. Likewise,

$$
\Delta=(S-D)^2-4I^2
$$

remains unchanged. Only the numerical location of the balance manifold changes.

---

## A.6 Trace–EP Coordinates

The trace–EP coordinates are

$$
T:=X-\gamma,\qquad R:=X+\gamma.
$$

Once $X$ and $\gamma$ are assigned concrete values, $T$ and $R$ become ordinary numerical coordinates. The exceptional-point condition remains

$$
R=\pm 2I.
$$

The balance law is unchanged. Only the coordinate location of the balance surface is changed.

---

## A.7 PED Interpretation

The PED decomposition

$$
P_{\mathrm{PED}}:=\omega,\qquad E:=\gamma,\qquad\text{Dynamics}:=\lambda_\pm
$$

is unaffected by fixing $X$. The discriminant remains

$$
\Delta=(X+E)^2-4P_{\mathrm{PED}}^2.
$$

The dynamic modes remain

$$
\lambda_\pm=\frac{(X-E)\pm\sqrt{(X+E)^2-4P_{\mathrm{PED}}^2}}{2}.
$$

No PED correspondence is altered. Only the specific field configuration is fixed.

---

## A.8 Invariance of the Correspondence Theorem

Fixing $X$ changes none of the formal identities:

- Spectrum: $\lambda_\pm=[T\pm\sqrt{\Delta}]/2$
- SID: $S=X$, $I=\omega$, $D=-\gamma$
- PED: $P_{\mathrm{PED}}=\omega$, $E=\gamma$, Dynamics $=\lambda_\pm$
- Discriminant: $\Delta=R^2-4I^2$
- EP: $R^2=4I^2$

All theorem statements remain valid.

---

## A.9 Structural Interpretation

The case $X=0$ represents the original carrier with no structural self-standing on the structural projector. The case $X\neq 0$ represents a structurally deformed carrier. The deformation does not modify the SID/PED correspondence; it merely translates the balance manifold within parameter space.

Consequently, $X=0$ and $X\neq 0$ belong to the same correspondence class. They differ only by the chosen structural standing.



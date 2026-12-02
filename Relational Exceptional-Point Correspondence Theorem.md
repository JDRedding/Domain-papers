# Relational Exceptional-Point Correspondence Theorem
*Trace Relational Invariant* (Spectral Analysis Submodule)

## Definition 1 (RDG/PED Generator)

Let

```text
A(X,ω,γ)
=
[ X   -ω ]
[ ω   -γ ]
```

with

```text
X,ω,γ ∈ R.
```

Define the standard spectral invariants

```text
T := tr(A)  = X − γ

P_det := det(A) = ω² − Xγ
```

where `P_det` denotes the determinant invariant of the operator.

The characteristic polynomial is

```text
χ(λ)
=
λ² − Tλ + P_det
=
λ² − (X−γ)λ + (ω²−Xγ).
```

---

# Theorem 1 (Spectrum)

The eigenvalues of A are

```text
λ±
=
[T ± √Δ]/2
```

where

```text
Δ
=
(X + γ)² − 4ω².
```

Equivalently,

```text
λ±
=
[(X−γ) ± √((X+γ)²−4ω²)]/2.
```

---

# Theorem 2 (Exceptional Point Condition)

The eigenvalues coalesce iff

```text
Δ = 0.
```

Equivalently,

```text
(X + γ)² = 4ω²
```

or

```text
X + γ = ±2ω.
```

---

# EP Locus

The exceptional-point locus is the union of two planes in parameter space:

```text
ω =  (X + γ)/2

ω = −(X + γ)/2.
```

These planes intersect at the origin and form the complete EP manifold for the system.

---

# Trace–EP Coordinates

Define

```text
T := X − γ
R := X + γ.
```

Then

```text
X = (T + R)/2

γ = (R − T)/2.
```

The spectrum becomes

```text
λ±
=
[T ± √(R² − 4ω²)]/2.
```

The EP condition becomes

```text
R² = 4ω²
```

or

```text
R = ±2ω.
```

---

# SID Representation

Define

```text
S := X
I := ω
D := −γ.
```

Then

```text
T = S + D

R = S − D.
```

The discriminant becomes

```text
Δ
=
(S − D)² − 4I².
```

Therefore

```text
EP
⇔ Δ = 0

⇔ (S − D)² = 4I²

⇔ S − D = ±2I.
```

---

# PED Representation

Define

```text
P_PED := ω
E := γ
Dynamics := λ±.
```

Then

```text
Δ
=
(X + E)² − 4P_PED².
```

Hence

```text
EP
⇔ (X + E)² = 4P_PED².
```

The dynamic modes are

```text
λ±
=
[(X − E)
 ± √((X + E)² − 4P_PED²)]/2.
```

---

# Spectral Inversion

Let

```text
s := λ+ + λ−

p := λ+λ−.
```

Then

```text
γ = X − s

ω² = p + X² − sX.
```

Thus

```text
{X,γ,ω}
→
{s,p}
```

maps

```text
3 geometric parameters
```

to

```text
2 spectral invariants
```

leaving

```text
1 free reconstruction parameter.
```

Hence the inverse spectral problem produces a one-parameter reconstruction family.

---

# RDG Interpretation

Define the SID-derived spectral coordinates

```text
T = S + D
R = S − D
I = Interaction.
```

Then

```text
Δ
=
R² − 4I².
```

The exceptional-point manifold is

```text
R² = 4I².
```

Equivalently,

```text
mode separation
=
2 × interaction.
```

---

# Spectral Analysis Submodule (TRI)

This theorem does not introduce a new top-level RDG ontology.

Rather, it exposes a spectral-analysis submodule derived from SID/PED.

```text
SID
---
Structure
Interaction
Dynamics

↓

TRI
---
Trace
Relation
Invariant

↓

Spectrum
---
λ+
λ−
Δ
EP
```

where

```text
Trace:
T = X − γ

Relation:
R = X + γ

Invariant:
P_det = ω² − Xγ.
```

The spectrum is then determined by

```text
λ±
=
[T ± √(T² − 4P_det)]/2.
```

while exceptional-point structure is determined by

```text
Δ
=
R² − 4I².
```

---

# Notation Convention (Provisional)

To avoid symbol collisions:

```text
P_PED
=
Power

P_det
=
Determinant Invariant
```

since

```text
P_PED = ω

P_det = ω² − Xγ.
```

These are distinct quantities.

Power contributes to the determinant invariant, but they are not identical:

```text
P_det
=
P_PED² − Xγ.
```

---

# Correspondence Statement

```text
Trace:
T = S + D

Relation:
R = S − D

Interaction:
I

Determinant Invariant:
P_det = I² + SD

Discriminant:
Δ = R² − 4I²
```

and

```text
EP
⇔ Δ = 0

⇔ R² = 4I²

⇔ S − D = ±2I.
```

Therefore:

The exceptional-point locus is the SID balance manifold at which the structural-dynamic separation coordinate exactly matches twice the interaction coordinate, causing the two spectral modes to collapse into a single repeated eigenvalue.

# Appendix A: Structural Standing and Specialization of X

## A.1 Overview

The RDG/PED Exceptional-Point Correspondence Theorem is formulated for a free structural parameter

```text
X ∈ R.
```

Within the theorem, `X` serves as the structural standing of the operator

```text
A(X,ω,γ)
=
[ X   -ω ]
[ ω   -γ ].
```

The spectral analysis does not require `X` to be fixed. Consequently, the inversion problem possesses one remaining degree of freedom.

Fixing `X` to a concrete real value does not alter the algebraic structure of any theorem in this document. It merely specializes the family to a particular structural standing.

---

## A.2 Structural Standing as a Free Parameter

Given spectral invariants

```text
s := λ+ + λ−

p := λ+λ−,
```

the inverse relations are

```text
γ  = X − s

ω² = p + X² − sX.
```

As long as `X` remains symbolic, the spectrum reconstructs a one-parameter family

```text
(X,γ,ω).
```

Thus

```text
{s,p}
```

determine a family of admissible operators rather than a unique operator.

The free parameter is precisely the structural standing `X`.

---

## A.3 Specialization by Fixing X

Suppose a specific structural standing is chosen:

```text
X = X₀
```

with

```text
X₀ ∈ R.
```

Then

```text
γ  = X₀ − s

ω² = p + X₀² − sX₀.
```

The reconstruction becomes unique (up to the sign choice of ω if ω itself rather than ω² is sought).

The extra degree of freedom has been removed by specifying the structural standing.

---

## A.4 Effect on the Exceptional Point

The EP condition remains

```text
(X + γ)² = 4ω².
```

Hence

```text
ω_EP
=
|X + γ|/2.
```

When

```text
X = 0
```

this reduces to

```text
ω_EP
=
|γ|/2,
```

and for the positive branch commonly used,

```text
ω_EP = γ/2.
```

A nonzero structural standing therefore shifts the location of the exceptional-point planes.

The geometry changes location but not form.

The EP manifold remains

```text
X + γ = ±2ω.
```

---

## A.5 SID Interpretation

The SID decomposition is

```text
S := X

I := ω

D := −γ.
```

When

```text
X ≠ 0,
```

the structural component is nonzero:

```text
S ≠ 0.
```

The SID system therefore possesses explicit structural pressure.

The identities

```text
T = S + D

R = S − D
```

remain unchanged.

Likewise,

```text
Δ
=
(S − D)² − 4I²
```

remains unchanged.

Only the numerical location of the balance manifold changes.

---

## A.6 Trace–EP Coordinates

The trace–EP coordinates are

```text
T := X − γ

R := X + γ.
```

Once

```text
X
```

and

```text
γ
```

are assigned concrete values,

```text
T
```

and

```text
R
```

become ordinary numerical coordinates.

The exceptional-point condition remains

```text
R = ±2I.
```

The balance law is unchanged.

Only the coordinate location of the balance surface is changed.

---

## A.7 PED Interpretation

The PED decomposition

```text
P_PED := ω

E := γ

Dynamics := λ±
```

is unaffected by fixing `X`.

The discriminant remains

```text
Δ
=
(X + E)² − 4P_PED².
```

The dynamic modes remain

```text
λ±
=
[(X − E)
 ± √((X + E)² − 4P_PED²)]/2.
```

No PED correspondence is altered.

Only the specific field configuration is fixed.

---

## A.8 Invariance of the Correspondence Theorem

Fixing `X` changes none of the formal identities:

```text
Spectrum:
λ± = [T ± √Δ]/2
```

```text
SID:
S=X
I=ω
D=−γ
```

```text
PED:
P_PED=ω
E=γ
Dynamics=λ±
```

```text
Discriminant:
Δ = R² − 4I²
```

```text
EP:
R² = 4I².
```

All theorem statements remain valid.

---

## A.9 Structural Interpretation

The case

```text
X = 0
```

represents the original carrier with no structural self-standing on the structural projector.

The case

```text
X ≠ 0
```

represents a structurally deformed carrier.

The deformation does not modify the SID/PED correspondence.

It merely translates the balance manifold within parameter space.

Consequently,

```text
X = 0
```

and

```text
X ≠ 0
```

belong to the same correspondence class.

They differ only by the chosen structural standing.

---

## A.10 Summary

The parameter

```text
X
```

acts as a free structural standing.

When left symbolic:

```text
{s,p}
```

determine a one-parameter family of admissible operators.

When fixed:

```text
X = X₀,
```

the remaining operator parameters are uniquely reconstructed from the spectrum.

The exceptional-point manifold,

```text
X + γ = ±2ω,
```

is translated but not altered.

All SID identities, PED identities, spectral formulas, discriminant relations, and correspondence results remain unchanged.

Thus fixing `X` specializes the theory but does not modify its algebraic structure.

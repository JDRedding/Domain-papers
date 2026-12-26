# Tensor Components Under Basis Rotation
**Type:** Second-order tensor, orthogonal basis transformation  
**Method:** Conventional reconstruction -> RDGA -> SID -> Generative analysis -> Reverse reconstruction  
**Result:** Exact conventional symbolic recovery verified; RDGA/SID constructions conditional.

## 1. Artifact and Fundamentals

The artifact illustrates how tensor components change under a 45-degree counterclockwise rotation of an orthonormal Cartesian basis while the underlying linear operator remains unchanged.

Original equations:

$$
A=\begin{pmatrix}
2&0\\
0&1
\end{pmatrix}
$$

$$
Q=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}
$$

$$
v'=Q^Tv,\qquad A'=Q^TAQ
$$

Fundamentals:
1. A tensor and its coordinate representation are distinct.
2. Orthogonal basis changes preserve similarity invariants.
3. Representation changes do not necessarily imply physical evolution.
4. Generators, projections, and reconstructed objects require distinct types.
5. Algebraic recovery does not independently establish dynamic equivalence.
6. SID.D and PED.D-slice are distinct typed constructions.
7. Exact reconstruction requires preserved information and an executable inverse.

## 2. Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $V$ | Vector space | $\mathbb R^2$ |
| $A$ | Linear operator | $V\to V$ |
| $Q$ | Orthogonal matrix | Basis transformation, $Q^TQ=I$ |
| $\theta$ | Real parameter | Counterclockwise rotation angle |
| $v,v'$ | Coordinate vectors | Same vector in different bases |
| $A'$ | Matrix | Rotated-basis representation |
| $c,s$ | Real scalars | $\cos\theta,\sin\theta$ |
| $G$ | Typed RDG | Relational construction |
| $R$ | Polynomial ring | Algebraic carrier domain |
| $I_R$ | Ideal | Polynomial constraints |
| $S(G)$ | SID structure | Invariants and definitions |
| $I(G)$ | SID interaction | Operational couplings |
| $D(G)$ | SID dynamics | Completed relational paths |
| $J$ | Rotation generator | Infinitesimal rotation matrix |
| $T_Q$ | Transformation | $T_Q(A)=Q^TAQ$ |
| $K$ | Constraint set | Domains, assumptions, parameters |
| $H$ | History | Generator sequence and provenance |
| $\mathcal R$ | Residual register | Preserved unresolved information |

## 3. Conventional Reconstruction

Let $c=\cos\theta$ and $s=\sin\theta$.

$$
A'=Q^TAQ=
\begin{pmatrix}
2c^2+s^2&-cs\\
-cs&c^2+2s^2
\end{pmatrix}
$$

At $\theta=\pi/4$:

$$
c=s=\frac1{\sqrt2}
$$

$$
A'=\begin{pmatrix}3/2&-1/2\\-1/2&3/2\end{pmatrix}
$$

Invariant verification:

$$
{tr}(A)={tr}(A')=3
$$

$$
\det(A)=\det(A')=2
$$

$$
\chi_A(\lambda)=\chi_{A'}(\lambda)=\lambda^2-3\lambda+2
$$

$$
{spec}(A)={spec}(A')=\{1,2\}
$$

**Status:** VERIFIED.

## 4. RDGA Algebraic Construction

Define:

$$
R=\mathbb R[c,s,a_{11},a_{12},a_{21},a_{22}]
$$

Construct the constraint ideal:

$$
I_R=\langle
c^2+s^2-1,\,
a_{11}-2c^2-s^2,\,
a_{12}+cs,\,
a_{21}+cs,\,
a_{22}-c^2-2s^2
\rangle
$$

At 45 degrees:

$$
c=s,\qquad 2c^2=1,\qquad c>0
$$

The positivity condition remains a separate semialgebraic constraint.

Substitution yields:

$$
a_{11}=a_{22}=\frac32
$$

$$
a_{12}=a_{21}=-\frac12
$$

The algebraic carrier preserves transformation equations, parameters, and constraints rather than only dependency arrows.

**Status:** CONDITIONAL under the declared Cartesian and algebraic conventions.

## 5. SID Generative Construction

### SID.S: Structure

$$
S(G)=\{Q^TQ=I,{tr}A=3,\det A=2,{spec}A=\{1,2\}\}
$$

### SID.I: Interaction

$$
I(G)=\{(A,Q,A'):A'=Q^TAQ\}
$$

For consecutive basis transformations:

$$
T_{Q_2}(T_{Q_1}(A))=(Q_1Q_2)^TA(Q_1Q_2)
$$

### SID.D: Path Completion

```text
A --Q1--> A1 --Q2--> A2
|                      ^
+-------Q1*Q2----------+
```

$$
A_1=Q_1^TAQ_1
$$

$$
A_2=Q_2^TA_1Q_2=(Q_1Q_2)^TA(Q_1Q_2)
$$

The completed path represents composition of basis-change generators.

For a declared graph universe, SID.D is the minimal closure under the specified composition rule.

Core properties:
- Typed composition
- Path orientation
- Closure minimality
- Monotonicity
- Idempotence
- Generator-history preservation

**Status:** CONDITIONAL.

## 6. Conventional Generative Dynamics

A differentiable rotation family generates a trajectory through matrix representations.

Define the infinitesimal rotation generator:

$$
J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}
$$

Since:

$$
\frac{dQ}{d\theta}=QJ
$$

the induced matrix evolution is:

$$
\frac{dA'}{d\theta}=A'J-JA'
$$

Explicitly:

$$
\frac{dA'}{d\theta}=
\begin{pmatrix}
-2cs&-(c^2-s^2)\\
-(c^2-s^2)&2cs
\end{pmatrix}
$$

The transformation generates a continuous family of representations of the same operator.

Its invariant orbit is:

$$
\mathcal O(A)=\{Q^TAQ:Q\in SO(2)\}
$$

For every $A'\in\mathcal O(A)$:

$$
{tr}(A')=3
$$

$$
\det(A')=2
$$

$$
{spec}(A')=\{1,2\}
$$

**Status:** VERIFIED as conventional representation-space dynamics.

## 7. Reverse Reconstruction

The inverse transformation is:

$$
\widehat A=QA'Q^T
$$

Substitute the forward transformation:

$$
\widehat A=Q(Q^TAQ)Q^T
$$

Using orthogonality:

$$
QQ^T=I
$$

Therefore:

$$
\widehat A=(QQ^T)A(QQ^T)=A
$$

$$
\boxed{\widehat A=\begin{pmatrix}2&0\\0&1\end{pmatrix}}
$$

**Equality criterion:** Exact symbolic matrix equality in the original basis.

**Status:** VERIFIED.

The reconstruction preserves the original operator representation when $A'$ and the basis transformation $Q$ are retained.

## 8. Verification Ledger

| Construction | Result |
|---|---|
| Conventional transformation | VERIFIED |
| Trace preservation | VERIFIED |
| Determinant preservation | VERIFIED |
| Eigenvalue preservation | VERIFIED |
| Orthogonal inverse | VERIFIED |
| Typed relational composition | CONDITIONAL |
| RDGA algebraic carrier | CONDITIONAL |
| SID.S | CONDITIONAL |
| SID.I | CONDITIONAL |
| SID.D | CONDITIONAL |
| Infinitesimal rotation generator | VERIFIED |
| Representation-space evolution | VERIFIED |
| Conventional reverse reconstruction | VERIFIED |
| Symbolic matrix equality | VERIFIED |

## 9. Reconstruction Certificate

```text
Artifact: Tensor components under basis rotation
Original: A=diag(2,1)
Transformation: A'=Q^T*A*Q
Rotation: theta=pi/4
Recovered: A=Q*A'*Q^T
Trace: 3
Determinant: 2
Eigenvalues: {1,2}
RDGA: Conditional algebraic carrier
SID.S: Conditional construction
SID.I: Conditional construction
SID.D: Conditional path completion
Generator: dA'/dtheta=A'*J-J*A'
Orbit: O(A)={Q^T*A*Q | Q in SO(2)}
Conventional reconstruction: VERIFIED
Symbolic equality: VERIFIED
Result: Exact conventional symbolic recovery
```

## 10. Interpretation and Generative Extensions

The artifact demonstrates that changing coordinates changes tensor components without changing the represented linear operator.

The rotation generator constructs a continuous family of equivalent representations, while the transformation's inverse recovers the original matrix exactly.

The relational interpretation distinguishes:
1. The underlying operator.
2. The coordinate representation.
3. The transformation generator.
4. The invariant structure.
5. The construction history required for reconstruction.

Candidate extensions:
- Generalize from $SO(2)$ to $SO(n)$.
- Examine nonorthogonal basis transformations.
- Compare covariant, contravariant, and mixed tensor transformation laws.
- Construct relational generators for higher-order tensors.
- Investigate invariant-preserving transformations beyond orthogonal conjugation.
- Compare geometric path composition with continuous representation-space evolution.

**Conclusion:** The conventional tensor transformation is symbolically verified and reversible. RDGA provides a conditional algebraic carrier, SID organizes structural invariants and compositional paths, and the rotation generator produces a continuous orbit of equivalent representations.

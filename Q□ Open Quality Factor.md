# Q□: Open Quality Factor
Q□ provisionally identifies the unresolved factor in the proposed converse-triangle construction. The central question is whether the forward and converse relations support admissible reconstruction. Until that relationship is established, Q□ remains open.

Q□ functions as the irrational/irrelational generator substrate (not a set). It is the sole locus of irrationality; all observables arise only after reflection, quotienting, and rationalization. This formalizes *a quality factor with unresolved admissibility* that couples forward (T⁺) and converse (T⁻) relational orientations while keeping an open/unsealed state (□) until explicit mapping, compatibility, reconstruction, and admissibility tests are satisfied.

For further information, see the broader radical finite relationalism program (SID/PED, RDGA, mathematical archaeology, portable reconstruction). Thos paper’s emphasis is on the open coupling, and the delayed sealing, whis is consistent with the framework’s treatment of residual/admissibility boundaries.

**Fundamental Principle:** An unresolved condition is neither accepted nor rejected. Admissibility must be established before closure.

1. Q chooses, filters, holds, and seals admissible projections.
2. □ denotes an open condition, not a numerical value.
3. Q□ does not imply acceptance, rejection, or successful reconstruction.
4. Geometric reversal does not establish algebraic inversion.
5. Reconstruction requires explicitly defined compatible mappings.
6. Closure requires verification of the relevant admissibility conditions.

## Definition
Q□ represents the Quality Factor (Q) in an open, unresolved, or unsealed admissibility state. It is not a separate factor or an assigned numerical value.

Internal systematic: layered operator pipeline (Q□ → G → R → I → Q → RDG → MFE), axioms that quarantine irrationality, and finite-resolution projections that produce continuum-like richness without completed infinite sets.

## Types and Variables
- Q : Quality Factor governing admissibility
- □ : Open or unsealed condition
- Q□ : Quality Factor with unresolved admissibility
- S : Sign
- O : Object
- I : Interpretant
- T+ : Forward relational orientation
- T- : Converse relational orientation
- P : Original term space
- C : Encoded representation space
- E : P → C, encoding map
- D : C → P, decoding map
- p ∈ P : Original term

## Relational Construction
Forward triangle:

$$
T_+ = S \rightarrow O \rightarrow I \rightarrow S
$$

Converse triangle:

$$
T_- = S \rightarrow I \rightarrow O \rightarrow S
$$

Proposed coupling:

$$
Q_\square(T_+,T_-)
$$

The notation marks an unresolved admissibility condition, not a proven relation.

## Reconstruction Hypothesis
$$
E:P\rightarrow C
$$

$$
D:C\rightarrow P
$$

For admissible terms:

$$
D(E(p))=p
$$

The converse orientation does not automatically establish an inverse operation.

## Appendix: Least Squares, QR Factorization, and Q□ Admissibility

QR factorization minimizes reconstruction residuals. Q□ may provisionally evaluate whether the resulting approximation satisfies a specified admissibility condition. QR provides a computational method for minimizing residuals. Q□ provides a proposed admissibility layer for evaluating whether the resulting approximation is acceptable. Numerical optimization and relational closure remain distinct.

Condition:

$$
Q_\square(r;\varepsilon):\quad\|r\|_2\leq\varepsilon
$$

This is a proposed admissibility test, not a complete definition of the Quality Factor.

1. Least squares minimizes squared residuals.
2. QR reduces the problem to an upper-triangular system.
3. Q_QR and Q□ are mathematically distinct.
4. Residual minimization does not imply exact reconstruction.
5. Approximation quality does not automatically establish admissibility.
6. Q□ remains open until the required conditions are defined and verified.

### Types and Variables
- A ∈ ℝ^(m×n): Design matrix, m ≥ n, full column rank
- b ∈ ℝ^m: Observation vector
- x ∈ ℝ^n: Coefficient vector
- Q_QR ∈ ℝ^(m×n): Matrix with orthonormal columns
- R ∈ ℝ^(n×n): Invertible upper-triangular matrix
- r ∈ ℝ^m: Residual vector
- ε ≥ 0: Admissible residual tolerance
- Q□: Open Quality Factor, distinct from Q_QR

### Least Squares
Find the coefficients minimizing squared residuals:

$$
x^*=\arg\min_x\|Ax-b\|_2^2
$$

$$
r=b-Ax^*
$$

### QR Factorization
Decompose the design matrix:

$$
A=Q_{QR}R,\qquad Q_{QR}^TQ_{QR}=I
$$

The normal equations are:

$$
A^TAx=A^Tb
$$

Substitution gives:

$$
R^TQ_{QR}^TQ_{QR}Rx=R^TQ_{QR}^Tb
$$

Therefore:

$$
Rx=Q_{QR}^Tb
$$

Since R is upper triangular, solve by back substitution without explicitly forming AᵀA.

### Worked Example
Fit y = c₀ + c₁x to:

$$
(1,2.1),\quad(2,3.9),\quad(3,5.0)
$$

Design matrix and observations:

$$
A=\begin{bmatrix}1&1\\1&2\\1&3\end{bmatrix},
\qquad
b=\begin{bmatrix}2.1\\3.9\\5.0\end{bmatrix}
$$

Reduced QR factorization:

$$
Q_{QR}=\begin{bmatrix}
1/\sqrt3&-1/\sqrt2\\
1/\sqrt3&0\\
1/\sqrt3&1/\sqrt2
\end{bmatrix}
$$

$$
R=\begin{bmatrix}
\sqrt3&2\sqrt3\\
0&\sqrt2
\end{bmatrix}
$$

Solve:

$$
Rx=Q_{QR}^Tb
$$

$$
Q_{QR}^Tb=\begin{bmatrix}11/\sqrt3\\2.9/\sqrt2\end{bmatrix}
$$

$$
c_1=1.45,\qquad c_0=\frac{23}{30}
$$

Result:

$$
\boxed{\hat y=\frac{23}{30}+1.45x}
$$

Residual:

$$
r=\begin{bmatrix}
-7/60\\7/30\\-7/60
\end{bmatrix}
$$

$$
\|r\|_2^2=\frac{49}{600}\approx0.08167
$$

# Algebraic Generators, Relational Dynamics, and Emergent Geometry
## From Hamilton's Quaternions and Steinmetz's Symbolic Method to Relation Dynamic Geometry

**Author:** JD Redding  
**Classification:** 510 Mathematics; 530 Mathematical Physics  
**Status:** Comparative mathematical framework and proposed formal construction

## Abstract

Hamilton's quaternion algebra and Steinmetz's symbolic method demonstrate how algebraic multiplication generates transformations, phase relationships, and geometric representations. Hamilton establishes noncommutative composition, while Steinmetz applies commutative complex multiplication to alternating-current phenomena.

This paper compares these constructions with Relational Dynamic Geometry–Momentum Flux Engine–Quality Factor (RDG–MFE–Q), a proposed generative framework in which relational distinctions and dynamics precede geometry. The central extension is admissibility-constrained generation: algebraic composition determines possible transformations, while Q□ determines which relational constructions are admissible.

The comparison distinguishes established algebraic identities from proposed relational constructions and identifies the requirements for dynamical closure, persistence, emergent geometry, and cross-scale consistency.

## 1. Introduction

The central question is:

**How do algebraic generators produce transformations, and under what conditions do those transformations establish persistent relational structure?**

Three mathematical approaches are compared:

1. **Steinmetz:** Commutative complex multiplication generates phase transformations.
2. **Hamilton:** Noncommutative quaternion multiplication distinguishes ordered compositions.
3. **Relation Dynamic Geometry:** Relational generators produce candidate structures subject to admissibility, closure, and persistence.

The first two operate within established algebras. Relation Dynamic Geometry proposes that relational organization and geometry can emerge from generative dynamics rather than being assumed as primitives.

The comparison does not assert equivalence between these frameworks.

## 2. Types, Variables, and Fundamentals

### Algebraic Types

- $\mathbb R$: Real-number field.
- $\mathbb C$: Complex-number field.
- $\mathbb H$: Quaternion division algebra.
- $i,j,k$: Quaternion imaginary basis units.
- $j_{\mathrm{AC}}$: Electrical imaginary unit, $j_{\mathrm{AC}}^2=-1$.
- $z\in\mathbb C$: Complex quantity.
- $q\in\mathbb H$: Quaternion.
- $Z\in\mathbb C$: Electrical impedance.
- $R,X\in\mathbb R$: Resistance and reactance.
- $\widetilde V,\widetilde I\in\mathbb C$: Voltage and current phasors.
- $U(\theta)$: Continuous complex phase transformation.
- $[A,B]=AB-BA$: Algebraic commutator.

### Relational Types

- $P$: Primitive relational state space.
- $P_0\subseteq P$: Initial relational state set.
- $x,y\in P$: Relational distinctions.
- $\mathcal A$: Family of candidate relational generators.
- $g,h\in\mathcal A$: Generators acting on $P$.
- $Q_\square:P\times\mathcal A\to\{0,1\}$: Minimal admissibility predicate.
- $P_Q\subseteq P$: States reachable through admissible transitions.
- $\Gamma_t:P_Q\to P_Q$: Admissible dynamical closure flow.
- $I_\Gamma:P_Q\to V$: Dynamical invariant with value space $V$.
- $d_\Gamma:P_Q\times P_Q\to[0,\infty)$: Closure-induced pseudodistance.
- $\kappa:P_Q\times P_Q\times T\to\mathbb R$: Relational coherence.
- $\sigma:P_Q\times T\to S$: Relational standing, with standing-value space $S$.
- $\mathcal G$: Emergent geometry construction functional.
- $T=\mathbb R_{\geq0}$: Continuous evolution parameters.
- $\ell,m$: Relational scale indices.
- $C_{\ell\to m}$: Cross-scale transformation.

### Fundamental Distinctions

1. Algebraic closure does not imply relational admissibility.
2. Generators and their resulting operators are related but not identical concepts.
3. Commutative and noncommutative compositions preserve different algebraic information.
4. Dynamical invariants need not preserve identical geometric representations.
5. Within-scale evolution and cross-scale transformation need not share identical generators.
6. Geometry is derived from relational organization rather than assumed as primitive.

## 3. Steinmetz: Commutative Phase Generation

### 3.1 Complex Multiplication

The imaginary unit satisfies:

$$
j_{\mathrm{AC}}^2=-1
$$

For:

$$
z=a+j_{\mathrm{AC}}b,\qquad a,b\in\mathbb R
$$

multiplication gives:

$$
j_{\mathrm{AC}}z=-b+j_{\mathrm{AC}}a
$$

This represents a quarter-turn in the complex plane.

### 3.2 Continuous Phase Generator

Define:

$$
U(\theta)=e^{j_{\mathrm{AC}}\theta}
=\cos\theta+j_{\mathrm{AC}}\sin\theta
$$

Composition satisfies:

$$
U(\alpha)U(\beta)=U(\alpha+\beta)
$$

and:

$$
U(\alpha)U(\beta)=U(\beta)U(\alpha)
$$

The infinitesimal generator is:

$$
\frac{dU}{d\theta}=j_{\mathrm{AC}}U(\theta)
$$

Thus, $j_{\mathrm{AC}}$ generates a continuous family of phase transformations.

### 3.3 Electrical Application

Complex impedance is:

$$
Z=R+j_{\mathrm{AC}}X
$$

For sinusoidal steady-state phasors:

$$
\widetilde V=Z\widetilde I
$$

Steinmetz's symbolic method translates periodic electrical behavior into algebraic calculations of magnitude and phase.

**Interpretation:** Physical periodicity is represented through commutative algebraic phase generation. The algebra is established independently of the particular circuit.

## 4. Hamilton: Noncommutative Generation

### 4.1 Quaternion Algebra

Hamilton's quaternion algebra is:

$$
\mathbb H=\{a+bi+cj+dk\mid a,b,c,d\in\mathbb R\}
$$

Its fundamental identities are:

$$
i^2=j^2=k^2=ijk=-1
$$

$$
ij=k,\qquad ji=-k
$$

Therefore:

$$
ij\neq ji
$$

Multiplication order changes the algebraic result.

### 4.2 Generator Commutator

Define:

$$
[A,B]=AB-BA
$$

For $A=i$ and $B=j$:

$$
[i,j]=ij-ji=k-(-k)=2k
$$

Hence:

$$
\boxed{[i,j]=2k}
$$

The commutator measures the difference between ordered algebraic compositions.

### 4.3 Quaternion Rotation

For a unit quaternion:

$$
q=\cos\frac{\theta}{2}+\mathbf n\sin\frac{\theta}{2}
$$

where $\mathbf n$ is a unit pure imaginary quaternion, rotation of a pure imaginary quaternion $v$ is:

$$
v'=qvq^{-1}
$$

Quaternion multiplication supplies the composition structure; conjugation supplies the corresponding spatial rotation.

**Interpretation:** Hamilton demonstrates how noncommutative algebraic generators encode ordered transformations. The quaternion algebra itself remains predefined.

## 5. Relation Dynamic Geometry: Admissible Relational Generation

### 5.1 Generative Foundation

Relation Dynamic Geometry proposes:

$$
\text{Distinctions}\to\text{Relations}\to\text{Dynamics}
\to\text{Structure}\to\text{Geometry}
$$

Relational distinctions and generative dynamics precede geometric representation.

The framework distinguishes:

- **RDG:** Relational structure and emergent geometry.
- **MFE:** Momentum–flux dynamics.
- **Q□:** Admissibility control over relational generation and projection.

### 5.2 Candidate Generators

Let:

$$
\mathcal A=\{g_1,g_2,\ldots,g_n\}
$$

with:

$$
g_i:P\to P
$$

For discrete evolution:

$$
x_{n+1}=g_n(x_n)
$$

A generated trajectory is:

$$
x_n=(g_{n-1}\circ\cdots\circ g_0)(x_0)
$$

These are candidate transformations. Their algebraic existence does not establish their relational admissibility.

### 5.3 Q□ Admissibility

Define a minimal binary realization:

$$
Q_\square:P\times\mathcal A\to\{0,1\}
$$

where:

$$
Q_\square(x,g)=
\begin{cases}
1,&\text{admissible transition}\\
0,&\text{inadmissible transition}
\end{cases}
$$

The admissible transition relation is:

$$
x\xrightarrow{g}_Q y
\iff Q_\square(x,g)=1\land y=g(x)
$$

The admissibly reachable state space is:

$$
P_Q=\{y\in P\mid\exists x\in P_0,\ x\xrightarrow{*}_Q y\}
$$

Here, $\xrightarrow{*}_Q$ denotes reflexive-transitive closure.

This binary predicate is a minimal mathematical realization, not a complete specification of Q□.

## 6. Algebraic Closure and Relational Admissibility

Complex and quaternion multiplication are algebraically closed:

$$
z_1,z_2\in\mathbb C\implies z_1z_2\in\mathbb C
$$

$$
q_1,q_2\in\mathbb H\implies q_1q_2\in\mathbb H
$$

Relation Dynamic Geometry introduces an additional condition: whether a generated relational transition is admissible.

Define:

$$
\mathcal A_Q(x)=\{g\in\mathcal A\mid Q_\square(x,g)=1\}
$$

A two-step transition requires:

$$
Q_\square(x,g)=1
$$

$$
Q_\square(g(x),h)=1
$$

The existence of $h\circ g$ does not establish these conditions.

Therefore:

$$
\boxed{\text{Algebraic closure}\not\Rightarrow\text{Relational admissibility}}
$$

This distinguishes valid algebraic composition from admissible relational construction.

## 7. Comparative Generator Construction

### 7.1 Steinmetz: Commutative Composition

Let:

$$
A=e^{j_{\mathrm{AC}}\alpha},\qquad
B=e^{j_{\mathrm{AC}}\beta}
$$

Then:

$$
AB=BA
$$

$$
[A,B]=0
$$

Composition order does not change the resulting phase transformation.

### 7.2 Hamilton: Noncommutative Composition

Let:

$$
A=i,\qquad B=j
$$

Then:

$$
AB=k,\qquad BA=-k
$$

$$
[A,B]=2k
$$

Composition order changes the algebraic result.

### 7.3 Relation Dynamic Geometry: Admissibility-Constrained Composition

For generators acting on $P$:

$$
x_{AB}=B(A(x))
$$

$$
x_{BA}=A(B(x))
$$

Define:

$$
q_{AB}=Q_\square(x,A)Q_\square(A(x),B)
$$

$$
q_{BA}=Q_\square(x,B)Q_\square(B(x),A)
$$

Since each factor is binary:

$$
q_{AB},q_{BA}\in\{0,1\}
$$

It is possible that:

$$
q_{AB}\neq q_{BA}
$$

For example:

$$
q_{AB}=1,\qquad q_{BA}=0
$$

One composition is admissible while the other is not.

This example illustrates a possible admissibility assignment. A complete construction must derive these values from explicit relational constraints.

**Principal distinction:** Algebraic generators determine possible compositions; Q□ additionally constrains which relational compositions are admitted.

## 8. Dynamical Closure and Emergent Geometry

### 8.1 Closure Flow

Let:

$$
\Gamma_t:P_Q\to P_Q
$$

satisfy:

$$
\Gamma_0=\mathrm{id}
$$

$$
\Gamma_{t+s}=\Gamma_t\circ\Gamma_s
$$

These conditions define a dynamical semigroup when the admissibility rules support such evolution.

### 8.2 Dynamical Invariance

For:

$$
I_\Gamma:P_Q\to V
$$

invariance requires:

$$
I_\Gamma(\Gamma_t(x))=I_\Gamma(x)
$$

Invariance preserves selected relational properties without requiring static neighborhoods or geometry.

### 8.3 Closure-Induced Pseudodistance

A proposed pseudodistance:

$$
d_\Gamma:P_Q\times P_Q\to[0,\infty)
$$

must satisfy:

$$
d_\Gamma(x,x)=0
$$

$$
d_\Gamma(x,y)=d_\Gamma(y,x)
$$

$$
d_\Gamma(x,z)\leq d_\Gamma(x,y)+d_\Gamma(y,z)
$$

Distinct states may have zero pseudodistance.

The central constructive requirement is deriving $d_\Gamma$ from closure dynamics without presupposing the geometry being reconstructed.

### 8.4 Neighborhood Cluster Standing Geometry

For $\varepsilon>0$:

$$
N_\varepsilon(x,t)=
\{y\in P_Q\mid d_\Gamma(\Gamma_t(x),\Gamma_t(y))<\varepsilon\}
$$

For coherence threshold $\theta$:

$$
\kappa(x,y,t)\geq\theta
\qquad\forall x,y\in C_i(t)
$$

where $C_i(t)\subseteq P_Q$ is a coherent cluster.

Standing is:

$$
\sigma(x,t)=F(N_\varepsilon(x,t),C_i(t),\Gamma_t)
$$

for an associated cluster containing $x$.

The emergent geometry is:

$$
G_{\mathrm{NCSG}}(t)=
\mathcal G(\{N_\varepsilon(x,t)\}_{x\in P_Q},
\{C_i(t)\}_i,
\{\sigma(x,t)\}_{x\in P_Q},
I_\Gamma,\Gamma_t)
$$

Here, $F$ and $\mathcal G$ remain functionals requiring explicit realization.

**NCSG interprets geometry as a derived organization of dynamically evolving neighborhoods, coherent clusters, persistent standing, and selected invariants.**

## 9. Cross-Scale Generation

Let $P_\ell$ and $P_m$ denote relational state spaces at scales $\ell$ and $m$.

Within-scale dynamics may be generated by:

$$
L_\ell
$$

Cross-scale transformations may involve distinct generators:

$$
K_{\ell\to m}
$$

In general, these need not be identical or act on the same state spaces.

Define a coarse-graining map:

$$
C_{\ell\to m}:P_\ell\to P_m
$$

An exact compatibility condition is:

$$
C_{\ell\to m}\circ\Gamma_t^{(\ell)} =
\Gamma_t^{(m)}\circ C_{\ell\to m}
$$

This is a special case, not a universal requirement.

More general constructions may involve residuals:

$$
\mathcal R_{\ell m,t} =
C_{\ell\to m}\circ\Gamma_t^{(\ell)} -
\Gamma_t^{(m)}\circ C_{\ell\to m}
$$

The subtraction requires a common additive codomain; otherwise, compatibility must be expressed through a suitable comparison relation.

Candidate cross-scale invariants include:

1. Relational closure.
2. Admissible structural consistency.
3. Persistent relational dependencies.
4. Compatible standing under coarse-graining.

These need not preserve identical distances, neighborhoods, or geometric representations.

## 10. Admissibility-Constrained Generative Closure

### Proposition

Let:

1. $P$ be a relational state space.
2. $\mathcal A$ be a family of generators $g:P\to P$.
3. $Q_\square:P\times\mathcal A\to\{0,1\}$ be an admissibility predicate.
4. $P_0\subseteq P$ be an initial state set.
5. $P_Q$ contain exactly the states reachable from $P_0$ through finite admissible generator sequences.

Then:

$$
\boxed{
x\in P_Q\land Q_\square(x,g)=1
\implies g(x)\in P_Q
}
$$

### Proof

Since $x\in P_Q$, an admissible finite generator sequence connects some $x_0\in P_0$ to $x$.

If:

$$
Q_\square(x,g)=1
$$

then appending:

$$
x\xrightarrow{g}_Q g(x)
$$

produces another admissible finite sequence.

Therefore:

$$
g(x)\in P_Q
$$

as required.

### Scope

The proposition establishes closure under admissible transitions by construction.

It does not independently establish:

- Physical validity of the admissibility predicate.
- Nontrivial dynamical invariants.
- Persistent relational standing.
- A dynamically derived pseudometric.
- Unique emergent geometry.
- Independent predictive validity.

These require additional definitions, constructions, and proofs.

## 11. Comparative Analysis

### Steinmetz

- **Algebra:** Complex numbers.
- **Composition:** Commutative.
- **Generator:** Imaginary phase generator.
- **Transformation:** Continuous phase rotation.
- **Geometry:** Complex-plane representation.
- **Closure:** Established algebraically.
- **Admissibility:** External to the complex-number algebra.

### Hamilton

- **Algebra:** Quaternions.
- **Composition:** Noncommutative.
- **Generators:** Quaternion imaginary units.
- **Transformation:** Ordered composition and quaternion rotation.
- **Geometry:** Three-dimensional rotation representation.
- **Closure:** Established algebraically.
- **Admissibility:** External to quaternion multiplication.

### Relation Dynamic Geometry

- **Foundation:** Relational distinctions and generative dynamics.
- **Composition:** Determined by the selected relational realization.
- **Generators:** Candidate relational transformations.
- **Transformation:** Admissibility-constrained relational evolution.
- **Geometry:** Proposed dynamically emergent structure.
- **Closure:** Constructed through admissible transitions.
- **Admissibility:** Explicitly governed by Q□.
- **Persistence:** Expressed through relational standing.
- **Scale:** Potentially distinct within-scale and cross-scale generators.

The comparison identifies complementary mathematical principles without treating the three frameworks as equivalent.

## 12. Historical and Relational Interpretation

Steinmetz demonstrates how physical periodicity can be translated into calculable algebraic phase relationships.

Hamilton demonstrates how noncommutative multiplication preserves composition order and supports spatial rotation.

Relation Dynamic Geometry proposes that relational generators, admissibility, and dynamical closure precede the reconstruction of geometric structure.

The distinction is not between systems with and without algebraic constraints. Complex numbers and quaternions possess well-defined algebraic laws.

Rather, the proposed extension makes **relational admissibility and persistent organization explicit components of generation**.

This separates:

1. What algebraic compositions are defined.
2. What relational transitions are admissible.
3. What generated organizations achieve closure.
4. What structures persist.
5. What geometry can be reconstructed from those structures.

## 13. Future Work

The principal research tasks are:

1. **Generator reconstruction:** Identify generators from observable relational transformations.
2. **Admissibility composition:** Determine when admissible sequences remain admissible under further composition.
3. **Noncommutative dynamics:** Examine ordered generator effects on relational coherence and closure.
4. **Pseudometric construction:** Derive $d_\Gamma$ explicitly from closure dynamics.
5. **Standing and persistence:** Establish sufficient conditions for stable relational organization.
6. **Cross-scale generation:** Determine how effective generators transform under coarse-graining.
7. **Predictive validation:** Test inferred geometry against withheld relational observations.

A minimal constructive experiment should compare commutative, noncommutative, and admissibility-constrained generation on finite relational systems.

The resulting geometry must be evaluated independently of the observations used to construct it.

## 14. Conclusion

Hamilton and Steinmetz demonstrate complementary uses of algebraic generation.

Steinmetz's complex-number method represents harmonic phase relationships through commutative multiplication. Hamilton's quaternion algebra establishes noncommutative composition and supports ordered spatial rotations.

Relation Dynamic Geometry proposes an additional generative level in which relational distinctions produce candidate transformations, Q□ constrains admissibility, dynamical closure establishes reachable organization, and persistent relational structure supports geometric reconstruction.

The proposed sequence is:

$$
\boxed{
\text{Algebraic Generation}
\to\text{Relational Admissibility}
\to\text{Dynamical Closure}
\to\text{Persistent Structure}
\to\text{Emergent Geometry}
}
$$

This is a comparative mathematical research program, not a demonstrated equivalence between Hamilton, Steinmetz, and Relation Dynamic Geometry.

Its central unresolved challenge is proving that admissibility-constrained relational generation produces nontrivial, persistent, and independently testable emergent geometry.

## References

1. Hamilton, W. R. (1844). *On a New Species of Imaginary Quantities Connected with a Theory of Quaternions*. Proceedings of the Royal Irish Academy, 2, 424–434. [Historical text](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Quatern1/Quatern1.pdf).
2. Hamilton, W. R. (1844–1850). *On Quaternions; or on a New System of Imaginaries in Algebra*. Philosophical Magazine. [Historical text](https://emis.de/classics/Hamilton/OnQuat.pdf).
3. Steinmetz, C. P. (1897). *Theory and Calculation of Alternating Current Phenomena*. W. J. Johnston Company. [Historical edition](https://archive.org/details/theoryandcalcul04berggoog).
4. Weisstein, E. W. *Quaternion Rotation*. MathWorld. [Mathematical reference](https://mathworld.wolfram.com/QuaternionRotation.html).

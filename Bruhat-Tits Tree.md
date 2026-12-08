# Bruhat-Tits Tree

## Abstract

The Bruhat-Tits tree is an infinite regular graph associated with the groups `PGL(2,K)` and `SL(2,K)` over a non-Archimedean local field `K`. Its vertices correspond to equivalence classes of lattices in `K²`, and its geometry encodes algebraic, arithmetic, and group-theoretic information. The tree provides one of the simplest examples of a building and serves as a discrete geometric model of negatively curved space.

The Bruhat-Tits tree is therefore a discrete, negatively curved, exponentially growing geometric object whose local branching factor is completely determined by the residue-field size:

$$
\boxed{\deg(v)=q+1}
$$

# Fundamental Variables

| Symbol | Meaning |
|----------|----------|
| `K` | Local field |
| `O_K` | Valuation ring |
| `pi` | Uniformizer |
| `k` | Residue field |
| `q` | Residue-field order |
| `L` | Lattice |
| `[L]` | Homothety class |
| `T_q` | Bruhat-Tits tree |
| `V(T_q)` | Vertex set |
| `E(T_q)` | Edge set |
| `d(u,v)` | Graph distance |
| `gamma(u,v)` | Geodesic |
| `B_r(v)` | Radius-r ball |
| `S_r(v)` | Radius-r sphere |
| `A` | Apartment |
| `partial T_q` | Boundary at infinity |
| `PGL(2,K)` | Projective linear group |

---

# Core Equations

$$
\deg(v)=q+1
$$

$$
N(r)=(q+1)q^{r-1}
$$

$$
|B_r(v)| =
1+(q+1)\frac{q^r-1}{q-1}
$$

$$
|B_r(v)|
\sim q^r
$$

$$
\partial T_q
\cong
\mathbf P^1(K)
$$

$$
d(g\cdot u,g\cdot v) =
d(u,v)
$$

$$
\rho(A) =
2\sqrt q
$$

---

# Types

## Fields

$$
K
$$

Local field.

Examples:

$$
\mathbb{Q}_p,\quad \mathbb{F}_q((t))
$$

---

## Rings

$$
\mathcal O_K
$$

Valuation ring.

$$
\pi
$$

Uniformizer.

$$
k =
\mathcal O_K / \pi \mathcal O_K
$$

Residue field.

$$
|k| =
q
$$

Residue-field cardinality.

---

## Vector Spaces

$$
K^2
$$

Two-dimensional vector space over `K`.

---

## Lattices

A lattice is a free rank-two $\mathcal O_K$-submodule:

$$
L \subset K^2
$$

satisfying

$$
L \cong \mathcal O_K^2
$$

---

## Homothety Classes

Lattices satisfy the equivalence relation

$$
L \sim aL
$$

for

$$
a \in K^\times
$$

The equivalence class is written

$$
[L]
$$

---

## Graph Objects

$$
T_q
$$

Bruhat-Tits tree.

$$
V(T_q)
$$

Vertex set.

$$
E(T_q)
$$

Edge set.

---

# Fundamental Construction

Vertices are homothety classes:

$$
V(T_q) =
\{[L]\}
$$

Two vertices are adjacent when representatives satisfy

$$
\pi L
\subset M
\subset L
$$

and

$$
L/M
\cong
k
$$

---

# Regularity

Every vertex has exactly

$$
q+1
$$

neighbors.

Therefore

$$
\deg(v) =
q+1
$$

for every

$$
v \in V(T_q)
$$

The tree is therefore

$$
(q+1)\text{-regular}
$$

---

# Distance

For vertices

$$
u,v \in V(T_q)
$$

the graph distance is

$$
d(u,v)
$$

defined as the minimal number of edges connecting them.

Properties:

$$
d(u,v)\ge0
$$

$$
d(u,v)=0
\iff
u=v
$$

$$
d(u,v)=d(v,u)
$$

$$
d(u,w)
\le
d(u,v)+d(v,w)
$$

---

# Geodesics

A geodesic path between vertices is

$$
\gamma(u,v)
$$

Because the graph is a tree, every pair of vertices possesses a unique geodesic.

---

# Apartments

An apartment is a bi-infinite geodesic:

$$
A \cong \mathbb Z
$$

Every pair of distinct boundary points determines a unique apartment.

---

# Sphere Growth

Let

$$
S_r(v) =
\{u:d(u,v)=r\}
$$

denote the sphere of radius `r`.

The number of vertices at exactly distance `r` is

$$
N(r) =
(q+1)q^{r-1}
$$

for

$$
r\ge1
$$

with

$$
N(0)=1
$$

---

# Ball Growth

Define

$$
B_r(v) =
\{u:d(u,v)\le r\}
$$

Then

$$
|B_r(v)| =
1+(q+1)\sum_{k=0}^{r-1} q^k
$$

For

$$
q>1
$$

this becomes

$$
|B_r(v)| =
1+
(q+1)
\frac{q^r-1}{q-1}
$$

---

# Exponential Growth

As

$$
r\to\infty
$$

the growth satisfies

$$
|B_r(v)|
\sim
q^r
$$

and therefore

$$
\log |B_r(v)|
\sim
r\log q
$$

This is characteristic of negative-curvature geometry.

---

# Boundary At Infinity

A geodesic ray is

$$
\rho:\mathbb N\to T_q
$$

Two rays are equivalent if they eventually coincide.

The set of equivalence classes defines the boundary:

$$
\partial T_q
$$

---

# Ends

An end of the tree is an equivalence class of geodesic rays.

Thus

$$
\mathrm{Ends}(T_q) =
\partial T_q
$$

---

# Projective-Line Correspondence

For the Bruhat-Tits tree of `PGL(2,K)`:

$$
\partial T_q
\cong
\mathbf P^1(K)
$$

where

$$
\mathbf P^1(K) =
(K^2\setminus\{0\})/K^\times
$$

is the projective line.

---

# Group Action

The group

$$
PGL(2,K)
$$

acts on the tree by graph automorphisms:

$$
g:T_q\to T_q
$$

preserving distance:

$$
d(g\cdot u,g\cdot v) =
d(u,v)
$$

for all

$$
g\in PGL(2,K)
$$

---

# Adjacency Operator

Define

$$
A
$$

by

$$
(Af)(v) =
\sum_{u\sim v}
f(u)
$$

where

$$
u\sim v
$$

means adjacency.

For a regular tree:

$$
\deg(v) =
q+1
$$

---

# Spectral Radius

For the infinite regular tree:

$$
\rho(A) =
2\sqrt q
$$

which plays a central role in harmonic analysis on the tree.

---

# p-adic Specialization

For

$$
K=\mathbb Q_p
$$

we have

$$
q=p
$$

and therefore

$$
\deg(v) =
p+1
$$

Examples:

$$
p=2
\Rightarrow
\deg(v)=3
$$

$$
p=3
\Rightarrow
\deg(v)=4
$$

$$
p=5
\Rightarrow
\deg(v)=6
$$

$$
p=11
\Rightarrow
\deg(v)=12
$$

---

## Appendix: Convergentals, Bruhat-Tits Trees, and Hyperbolic Growth

### Motivation

The visual similarity between a Bruhat-Tits tree, a hyperbolic tessellation, and a Convergental arises from a shared structural feature:

$${rapid} {recursive} {expansion}.$$

The mathematical distinction is that classical hyperbolic constructions leave at least one horizon open, whereas Convergentals explicitly bound both the large-scale and small-scale limits.

---

## Hyperbolic Growth

For Euclidean space,

$$
|B(r)| \sim r^n
$$

where the volume of a ball grows polynomially with radius.

For hyperbolic space,

$$
|B(r)| \sim e^{kr}
$$

for some curvature-dependent constant \(k>0\).

Growth is exponential.

---

## Bruhat-Tits Trees

A \((q+1)\)-regular Bruhat-Tits tree satisfies

$$
N(r) =
(q+1)q^{r-1}
$$

for the number of vertices exactly distance \(r\) from a chosen root.

The associated ball growth is

$$
|B(r)|
\sim
q^r =
e^{r\log q}.
$$

Thus Bruhat-Tits trees exhibit the same exponential growth law characteristic of negatively curved geometry.

This is one reason Bruhat-Tits trees are often regarded as discrete analogs of hyperbolic spaces.

---

## Boundary Objects

Hyperbolic geometry possesses an ideal boundary:

$$
\partial H^n.
$$

Bruhat-Tits trees possess a boundary of geodesic-ray equivalence classes:

$$
\partial T.
$$

For the tree associated with \(PGL(2,K)\),

$$
\partial T
\cong
\mathbf P^1(K).
$$

The boundary is never reached by finite traversal.

Instead it serves as a horizon.

---

## Convergentals

Convergentals modify the recursive picture by imposing two finite cuts.

### Macro Cut

Extent is bounded by

$$
R_{\max}.
$$

Thus

$$
r
\le
R_{\max}.
$$

---

### Micro Cut

Recursive descent is bounded by

$$
\varepsilon.
$$

Thus

$$
\lambda_{\min}
\ge
\varepsilon.
$$

---

## Dual Truncation Principle

Classical recursive geometries allow at least one infinite direction:

| System | Macro Limit | Micro Limit |
|----------|----------|----------|
| Euclidean Fractals | Infinite | Infinite |
| Hyperbolic Space | Infinite | Finite |
| Bruhat-Tits Tree | Infinite Depth | Finite Branch Rule |
| Convergentals | Finite \(R_{\max}\) | Finite \(\varepsilon\) |

Convergentals are therefore defined by

$$
R_{\max}
< \infty
$$

and

$$
\varepsilon > 0.
$$

---

## Horizon Comparison

Bruhat-Tits trees maintain an open horizon:

$$
r
\rightarrow
\infty.
$$

Convergentals instead terminate expansion at

$$
r =
R_{\max}.
$$

Likewise, recursive subdivision terminates at

$$
\lambda =
\varepsilon.
$$

The result is a finite recursive object rather than an infinitely extending one.

---

## Detail Preservation

Classical smoothing flows often produce

$$
\rho
\rightarrow
0.
$$

Convergentals instead preserve a target detail invariant

$$
\rho_\star.
$$

Convergence requires

$$
\rho =
\rho_\star,
$$

not

$$
\rho =
0.
$$

The final object therefore retains finite-scale structure.

---

## Convergental Interpretation

Hyperbolic geometries demonstrate how local branching rules generate exponentially expanding horizons.

Bruhat-Tits trees provide a discrete realization of this principle.

Convergentals ask the complementary question:

> What recursive geometry results when both the macro horizon and the micro horizon are finite?

The answer is a bounded recursive object governed by

$$
S_{t+1} =
\Phi(S_t,G)
$$

with convergence occurring at

$$
r =
R_{\max},
$$

$$
\lambda_{\min} =
\varepsilon,
$$

and

$$
\rho =
\rho_\star.
$$

In this sense, a Convergental may be viewed as a finite, geometry-regulated descendant of hyperbolic-style recursive growth.

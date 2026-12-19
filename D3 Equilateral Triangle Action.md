# D3 Equilateral Triangle Action
511 Mathematical Systems; 511.8 Mathematical Visualization

**Author:** JD Redding  
**Document type:** Independent RDG-MFE-Q mathematical specification  

## 1. Purpose

Construct the equilateral-triangle relational skeleton from three vertices, their incidence relations, and the finite group action of D3. Distinguish combinatorial closure, orbit invariants, stabilizers, and metric realization. Geometry is derived from admissible relations; coordinates are not primitive.

## 2. Types and notation

- `V={1,2,3}`: vertex distinctions.
- `E={{1,2},{2,3},{3,1}}`: unordered edge distinctions.
- `T={1,2,3}`: the triangle as a single setwise object.
- `X=(V,E)`: undirected triangle graph, isomorphic to K3.
- `G=D3 ~= S3`: dihedral symmetry group, order 6.
- `r`: rotation generator of order 3; `s`: reflection generator of order 2.
- `rho:G->GL(C^V)`: permutation representation.
- `P_g=rho(g)`: permutation matrix for group element `g`.
- `A`: adjacency operator on `C^V`.
- `Orb_G(x)`: orbit of an object `x`.
- `Stab_G(x)`: setwise stabilizer of `x`.
- `Stab_pt,G(x)`: pointwise stabilizer.
- `d`: optional invariant metric; `a>0`: undetermined common edge length.
- `Q`: admissibility predicate; `r_sym`: symmetry residual.
- `S,I,D`: Structure, Interaction, Dynamics slices; `P,Eeval,D`: Power, Evaluation, Dynamic Slice.
- `M_t,Phi_t`: discrete change and change-of-change proxies, not physical force laws.

## 3. Distinction and incidence

The primitive carrier and edges are

$$
V=\{1,2,3\},\qquad E=\{\{1,2\},\{2,3\},\{3,1\}\}.
$$

The whole triangle is the set `T=V`, regarded as one additional object in the typed relational structure. Incidence is

$$
\iota(v,e)=1\iff v\in e.
$$

Each vertex has degree 2. The graph adjacency matrix in the basis `(1,2,3)` is

$$
A=\begin{pmatrix}
0&1&1\\
1&0&1\\
1&1&0
\end{pmatrix}=J_3-I_3.
$$

## 4. Relation: the D3 action

The group presentation is

$$
D_3=\langle r,s\mid r^3=s^2=1,\ srs=r^{-1}\rangle,\qquad |D_3|=6.
$$

Its elements are `1,r,r^2,s,rs,r^2s`. On vertices take `r=(1 2 3)` and `s=(2 3)`, fixing vertex 1. The remaining two reflections fix vertices 2 and 3 respectively. Each group element acts on vertices and induces compatible actions on edges and on the whole triangle:

$$
g\cdot\{u,v\}=\{g\cdot u,g\cdot v\},\qquad g\cdot T=T.
$$

The action axioms are

$$
1\cdot x=x,\qquad g\cdot(h\cdot x)=(gh)\cdot x.
$$

The action preserves incidence:

$$
\iota(gv,ge)=\iota(v,e).
$$

## 5. Orbits and stabilizers

The orbits are

$$
{Orb}_G(v)=V,\qquad {Orb}_G(e)=E,\qquad {Orb}_G(T)=\{T\}.
$$

Thus

$$
|V/G|=|E/G|=|\{T\}/G|=1.
$$

For every vertex and edge, and for the whole triangle respectively,

$$
|{Stab}_G(v)|=2,\qquad |{Stab}_G(e)|=2,\qquad |{Stab}_G(T)|=6.
$$

Orbit-stabilizer verifies these counts:

$$
|{Orb}_G(x)|=\frac{|G|}{|{Stab}_G(x)|}.
$$

The pointwise stabilizer of the full triangle is trivial, whereas its setwise stabilizer is all of `D3`:

$$
{Stab}_{\mathrm{pt},G}(T)=\{1\},\qquad {Stab}_G(T)=G.
$$

**One orbit does not mean one underlying distinction.** The action is vertex- and edge-transitive but not free; the triangle is setwise fixed.

## 6. Equivariant linear representation

On `C^V`, let `rho(g)e_v=e_(gv)`. With the chosen generators,

$$
P_r=\begin{pmatrix}
0&0&1\\
1&0&0\\
0&1&0
\end{pmatrix},\qquad
P_s=\begin{pmatrix}
1&0&0\\
0&0&1\\
0&1&0
\end{pmatrix}.
$$

They obey

$$
P_r^3=P_s^2=I,\qquad P_sP_rP_s=P_r^{-1},\qquad P_{gh}=P_gP_h.
$$

The graph symmetry condition is

$$
AP_g=P_gA\qquad(\forall g\in D_3).
$$

It suffices to verify the two generators `r,s`. The permutation representation decomposes over `C` as

$$
\mathbb C^3\cong\mathbf 1\oplus\mathbf 2,
$$

where `1` is the trivial representation and `2` the standard two-dimensional irreducible representation. The adjacency eigenvalues are

$$
{spec}(A)=\{2,-1,-1\}.
$$

The all-ones vector spans the trivial sector; the sum-zero subspace is the two-dimensional sector.

## 7. Relational closure and Q

Let `R_exec` be the incidence and group-action relations, and let `Cl_Q` be a finite admissible closure operator on a fixed finite relation universe. It must be extensive, monotone and idempotent:

$$
R\subseteq{Cl}_Q(R),\quad R\subseteq R'\Rightarrow{Cl}_Q(R)\subseteq{Cl}_Q(R'),\quad
{Cl}_Q^2(R)={Cl}_Q(R).
$$

Define the exact symmetry residual

$$
r_{\mathrm{sym}}=\sum_{g\in D_3}\|AP_g-P_gA\|_F^2,\qquad
Q_{\mathrm{sym}}=\mathbf1_{\{r_{\mathrm{sym}}=0\}}.
$$

For this triangle graph, `r_sym=0`. This proves equivariance of adjacency, not the vanishing of every possible geometric or dynamical residual. The closed relational skeleton is the typed object

$$
\Omega_\triangle=(V,E,\{T\},\iota,\rho,{Cl}_Q).
$$

## 8. Emergent metric geometry

A D3-invariant metric must satisfy

$$
d(gx,gy)=d(x,y),\qquad d(x,x)=0.
$$

Since the group is transitive on unordered pairs of distinct vertices, any nondegenerate invariant metric has

$$
d(1,2)=d(2,3)=d(3,1)=a>0.
$$

This produces the equilateral metric up to the undetermined scale `a`. A Euclidean embedding may then be chosen, but coordinates and scale do not follow uniquely from the abstract group action.

## 9. RDGA -> SID -> PED -> Q -> MFE

**RDGA artifact:** `(V,E,{T},iota,D3,rho,A)`.

**SID:**

- `S=(V,E,T,orbits,stabilizers,invariants)`.
- `I=(iota,rho,A,relational couplings)`.
- `D=(group composition,closure,reconstruction kernel)`.

**PED:**

- `P=(P_g)_(g in D3)`.
- `Eeval=(AP_g-P_gA,r_sym)`.
- `D_PED=D_SID` is the shared-kernel interface requirement.

**Q:** `Q_sym=1` iff all adjacency commutator defects vanish; additional tests are required for other admissibility claims.

**MFE discrete proxy:** For a selected sequence `g_t in D3` and `x_t in C^V`, define

$$
x_{t+1}=P_{g_t}x_t,\qquad M_t=x_{t+1}-x_t,\qquad \Phi_t=M_{t+1}-M_t.
$$

The states `x_t` lie in one group orbit; their differences need not. These differences are formal dynamic proxies, not a derived physical momentum/flux law.

## 10. Quotient and reconstruction

Let `pi:V->V/D3` be the orbit projection. Since the action is transitive, `V/D3` has one element. The quotient records orbit identity but discards vertex distinctions and stabilizer detail unless explicitly retained.

For a compatible transformation `F:V->V`, the induced map `Fbar` exists exactly when

$$
\pi(x)=\pi(y)\Longrightarrow\pi(F(x))=\pi(F(y)),\qquad
\pi\circ F=\overline F\circ\pi.
$$

For the graph adjacency operator, use the linear orbit-incidence map `H`, not the set map `pi`:

$$
AH=HA_Q.
$$

For this single vertex orbit, `H=(1,1,1)^T` and `A_Q=(2)`. The quotient retains the degree-2 invariant but not the full `3 x 3` adjacency structure without reconstruction data.

## 11. Conformance checks

1. `|V|=3`, `|E|=3`, `|D3|=6`.
2. `P_r^3=P_s^2=I`, `P_sP_rP_s=P_r^(-1)`.
3. `A P_r=P_r A`, `A P_s=P_s A`.
4. Vertex, edge and triangle orbit counts are each 1.
5. Stabilizer orders are 2, 2 and 6; the full triangle's pointwise stabilizer has order 1.
6. `r_sym=0`.
7. `spec(A)={2,-1,-1}` and `C^3 ~= 1+2`.
8. `AH=HA_Q` with `H=(1,1,1)^T` and `A_Q=(2)`.
9. An invariant positive metric gives three equal nonzero pairwise distances.
10. Full reconstruction retains incidence, action, stabilizers and metric scale when needed.

## 12. Result and limits

The D3 action generates a finite, closed, symmetric relational triangle. Its vertex and edge distinctions form one orbit each, while the whole triangle is fixed setwise. A positive invariant metric produces equilateral geometry up to scale. The construction demonstrates relational symmetry closure without primitive coordinates, but does not prove that all dynamics or physical geometry arise uniquely from the group action.

## Appendix: Condensed Version
### RDG-MFE-Q: D₃ Equilateral Triangle Action

#### Distinction
```
V = {1,2,3}          # vertices
E = {e₁₂, e₂₃, e₃₁}  # edges
T = {1,2,3}          # triangle (as set)
```
#### Relation
```
G = D₃ ≅ S₃  (|G|=6)
Generators: r₀, r₁₂₀°, r₂₄₀° (rotations)
            s₁, s₂, s₃ (reflections)
```
Action maps:
```
G × V → V
G × E → E
G × T → T
```
#### Dynamics
```
Identity:     r₀ · x = x
Compatibility: g · (h · x) = (gh) · x
(Composition matches D₃ Cayley table)
```
#### Invariants (Orbits)
```
Orb(v) = {1,2,3}          ∀ v ∈ V   → vertex-transitive
Orb(e) = {e₁₂,e₂₃,e₃₁}    ∀ e ∈ E   → edge-transitive
Orb(T) = {T}                         → triangle fixed
```
#### Geometry
```
Single closed RDG:
G_△ = (V ∪ E ∪ {T}, D₃-action relations)
All SID layers transitive → trivial residual under Q
```
#### Projection
```
| Type     | Orbit              | # |
|----------|--------------------|---|
| Vertices | {1,2,3}            | 1 |
| Edges    | {e₁₂,e₂₃,e₃₁}      | 1 |
| Triangle | {{1,2,3}}          | 1 |
```
**Statement**: Distinctions → relations (D₃) → dynamics → unique invariants → emergent equilateral triangle. Geometry derived; dynamics fundamental.

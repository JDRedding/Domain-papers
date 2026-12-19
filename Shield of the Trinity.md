# Shield of the Trinity 
Signed K4 graph with automorphism group S3

## Scutum Fidei

The diagram distinguishes affirmative predication, personal distinction, and common essence. Its graph structure survives changes in geometric embedding. The mathematical reconstruction establishes signed relations, invariants, symmetry, and logical consistency under explicit typing, without claiming to establish theological truth.

$$
\boxed{\text{Shared relation}\not\Rightarrow\text{identical relata}}
$$

The archaeological sequence is: artifact → transcription → typed relations → graph → matrices → invariants → interpretation. Structural closure of a representation must not be confused with metaphysical closure of its subject.

### Artifact and Historical Context
**Classification:** Theology, relational logic, signed graph theory, algebraic structure, symmetry, topology.

The *Scutum Fidei* (Shield of the Trinity) is a medieval Christian relational diagram, attested by the early thirteenth century, representing Trinitarian propositions through four vertices and six connections. Its central inscription expresses unity in Trinity and Trinity in unity. The following mathematics is a modern reconstruction, not mathematics attributed to the historical author.

### Relational Structure Extraction

**S: Structural invariants**

$$
S=(|V|=4,|R_+|=3,|R_-|=3,{Aut}(\mathcal G)\cong S_3)
$$

**I: Relational couplings**

$$
I=(R_+,R_-),\quad R_+\cap R_-=\varnothing
$$

**D: Composition and closure** (reconstruction component, distinct from the *Deus* vertex)

$$
D_{\mathrm{SID}}=(\mathcal G,A_++A_-=J_4-I_4,M=A_+-A_-)
$$

The artifact provides a static relational structure, not a temporal evolution, flux, or phase law. Field dynamics and admissibility would require separately specified assumptions.

## Types and Notation

- `Person = {P,F,S}`: three distinct persons.
- `Essence = {d}`: singleton divine-essence domain in the illustrative typed model.
- `Vertex = Person ⊔ {D}`: four graph vertices, with `D` representing *Deus*.
- `P`: *Pater*, Father; `F`: *Filius*, Son; `S`: *Spiritus Sanctus*, Holy Spirit; `D`: *Deus*, God.
- `R+`: symmetric affirmative edge relation (*EST*).
- `R-`: symmetric distinction edge relation (*NON EST*).
- `A+`, `A-`: binary adjacency matrices; `M`: signed adjacency matrix.
- `I4`: 4×4 identity matrix; `J4`: 4×4 all-ones matrix.
- `e: Person → Essence`: shared-essence assignment.
- `~`: equivalence induced by `e`; `S3`: permutation group on three elements.
- `V,E,F_faces`: vertex, edge, and planar-face counts; `β1`: graph cycle rank.

## Relational Extraction

The diagram asserts three affirmative links to *Deus* and three negative links among the persons. Its edge labels are traditionally bidirectional.

$$
V=\{P,F,S,D\}
$$

$$
R_+=\{\{P,D\},\{F,D\},\{S,D\}\}
$$

$$
R_-=\{\{P,F\},\{F,S\},\{S,P\}\}
$$

$$
\mathcal G=(V,R_+,R_-)
$$

$$
|V|=4,\quad |R_+|=|R_-|=3
$$

Ignoring edge signs gives the complete graph `K4`; the outer persons form `K3`.

## Matrix Reconstruction

Use vertex order `(P,F,S,D)`.

$$
A_+=\begin{pmatrix}
0&0&0&1\\ 
0&0&0&1\\
0&0&0&1\\
1&1&1&0
\end{pmatrix}
$$

$$
A_-=\begin{pmatrix}
0&1&1&0\\
1&0&1&0\\
1&1&0&0\\
0&0&0&0
\end{pmatrix}
$$

$$
A_++A_-=J_4-I_4
$$

$$
M=A_+-A_-=\begin{pmatrix}
0&-1&-1&1\\
-1&0&-1&1\\
-1&-1&0&1\\
1&1&1&0
\end{pmatrix}
$$

$$
M=M^T,\quad {tr}(M)=0
$$

$$
{spec}(M)=\{1,1,1,-3\}
$$

$$
\det(M)=-3,\quad {rank}(M)=4
$$

For vectors `(a,a,a,b)`, the reduced operator is

$$
B=\begin{pmatrix}
-2&1\\
3&0
\end{pmatrix},\quad \det(\lambda I-B)=(\lambda-1)(\lambda+3)
$$

The orthogonal two-dimensional subspace `(x,y,z,0)` with `x+y+z=0` has eigenvalue `1`, completing the spectrum.

## Logical Typing and Identity

Interpreting *EST* as ordinary equality yields `P=D=F=S`, contradicting the three *NON EST* distinctions. Therefore, affirmative predication and numerical identity must be separated.

A consistent illustrative typed model is:

$$
e:\mathrm{Person}\to\mathrm{Essence}
$$

$$
e(P)=e(F)=e(S)=d
$$

$$
P\ne F,\quad F\ne S,\quad S\ne P
$$

Define equivalence by shared essence:

$$
x\sim y\iff e(x)=e(y)
$$

$$
\mathrm{Person}/\sim=\{\{P,F,S\}\}
$$

$$
|\mathrm{Person}|=3,\quad |\mathrm{Person}/\sim|=1
$$

This models three distinct persons sharing one essence classification; it does not prove the complete theological doctrine.

## Symmetry and Topology

The center is fixed while the three outer vertices may be permuted without changing edge types.

$$
{Aut}(\mathcal G)\cong S_3,\quad |S_3|=3!=6
$$

For the connected underlying graph:

$$
\beta_1=E-V+1=6-4+1=3
$$

For its planar embedding:

$$
V-E+F_{\mathrm{faces}}=2
$$

$$
F_{\mathrm{faces}}=2-4+6=4
$$

These are graph-theoretic properties, not historical theological claims.

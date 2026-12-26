# Prime-Product Threshold Graph Spectra
## Mathematical Archaeology, Relational Reconstruction, and Spectral Evolution

## 1. Artifact and Provenance

- **Artifact:** Gemini threshold-graph discussion and spectral diagrams
- **Date:** December 25, 2026
- **Model:** Prime-product threshold graph $G_M$
- **Vertex set:** $V=\{2,3,5\}$
- **Reference threshold:** $M=6$
- **Method:** Mathematical Archaeology, RDGA, SID, Gamma, and Q
- **Scope:** Verified mathematical constructions and conditional relational extensions

The artifact defines a graph through prime-product admissibility and derives its adjacency, degree structure, Laplacian, and spectrum. The threshold parameter generates a discrete family of graphs.

## 2. Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $P$ | Set | Prime numbers |
| $V$ | Finite set | Prime vertices $\{2,3,5\}$ |
| $p,q$ | Prime | Distinct vertices in $V$ |
| $M$ | Positive real | Prime-product threshold |
| $G_M$ | Simple graph | Graph generated at threshold $M$ |
| $R_M$ | Binary relation | Admissible ordered prime pairs |
| $R_M^{\mathrm T}$ | Relation | Converse of $R_M$ |
| $R_M^+$ | Relation | Positive-length path closure |
| $A$ | Matrix | Symmetric adjacency matrix |
| $D_g$ | Matrix | Diagonal degree matrix |
| $L$ | Matrix | Graph Laplacian |
| $d_p$ | Nonnegative integer | Degree of vertex $p$ |
| $d^*$ | Integer sequence | Conjugate degree sequence |
| $\lambda$ | Real | Laplacian eigenvalue |
| $\mathbf v$ | Vector | Laplacian eigenvector |
| $m(\lambda)$ | Integer | Eigenvalue multiplicity |
| $t$ | Index | Discrete threshold-evolution step |
| $E(G)$ | Set | Undirected edges of graph $G$ |
| $\Gamma$ | Transformation | Conditional threshold update |
| $T_Q$ | Predicate | Conditional source-level admissibility |
| $\widehat A,\widehat L$ | Matrices | Reconstructed adjacency and Laplacian |

## 3. Conventional Mathematical Model [VERIFIED]

For $p,q\in V$:

$$
pR_Mq\iff p\ne q\land pq\le M
$$

The adjacency generator is:

$$
A_{pq}=\begin{cases}
1,&p\ne q\land pq\le M\\
0,&\text{otherwise}
\end{cases}
$$

Vertex degrees and the graph Laplacian are:

$$
d_p=\sum_{q\in V}A_{pq}
$$

$$
D_g={diag}(d_p),\qquad L=D_g-A
$$

The Laplacian eigenvalue equation is:

$$
L\mathbf v=\lambda\mathbf v
$$

### 3.1. Graph at $M=6$

```text
2*3=6  <=6 : edge
2*5=10 >6  : no edge
3*5=15 >6  : no edge

2 ----- 3       5
    K2          K1

G(6)=K2 union K1
```

The graph contains three vertices, one edge, and two connected components.

### 3.2. Matrix Construction

With vertex order $(2,3,5)$:

$$
A=\begin{pmatrix}
0&1&0\\
1&0&0\\
0&0&0
\end{pmatrix}
$$

$$
D_g=\begin{pmatrix}
1&0&0\\
0&1&0\\
0&0&0
\end{pmatrix}
$$

$$
L=D_g-A=
\begin{pmatrix}
1&-1&0\\
-1&1&0\\
0&0&0
\end{pmatrix}
$$

The characteristic polynomial is:

$$
\det(\lambda I-L)=\lambda^2(\lambda-2)
$$

Therefore:

$$
{Spec}(L)=\{0,0,2\}
$$

$$
m(0)=2,\qquad m(2)=1
$$

An eigenbasis is:

$$
\lambda=0:\quad (1,1,0)^T,\ (0,0,1)^T
$$

$$
\lambda=2:\quad (1,-1,0)^T
$$

### 3.3. Spectral Representation

```text
Multiplicity
2 | *
  |
1 |                         *
  |
0 +-----------------------------
    0           1             2
             Eigenvalue

lambda=0 : multiplicity 2
lambda=2 : multiplicity 1
```

The two zero eigenvalues correspond to the two connected components. The nonzero eigenvalue represents the internal Laplacian mode of $K_2$.

## 4. Relational Generators [VERIFIED]

At $M=6$:

$$
R_6=\{(2,3),(3,2)\}
$$

The relation is symmetric:

$$
R_6^{\mathrm T}=R_6
$$

Its relational domain and codomain identities are:

$$
{dom}(R_6)={cod}(R_6)
=\{(2,2),(3,3)\}
$$

Relational composition produces return paths:

$$
R_6\cdot R_6=\{(2,2),(3,3)\}
$$

The positive-length path closure is:

$$
R_6^+=R_6\cup R_6^2
$$

$$
R_6^+=\{(2,3),(3,2),(2,2),(3,3)\}
$$

```text
Original relation:
2 <----> 3       5

Completed paths:
2 ----> 3
3 ----> 2
2 ----> 2
3 ----> 3

5 remains isolated.
```

The diagonal relations arise from two-step paths, not self-loop edges in the original graph.

## 5. RDGA Finite Algebraic Carrier [VERIFIED]

For $p,q\in V$, introduce Boolean adjacency variables $a_{pq}$:

$$
a_{pq}\in\{0,1\},\qquad a_{pq}=a_{qp}
$$

$$
a_{pp}=0,\qquad a_{pq}^2-a_{pq}=0
$$

At $M=6$:

$$
a_{23}=a_{32}=1
$$

$$
a_{25}=a_{52}=a_{35}=a_{53}=0
$$

The defining constraint is:

$$
a_{pq}=1\iff p\ne q\land pq\le M
$$

The Boolean carrier preserves exact finite adjacency. The threshold inequality remains an explicit admissibility constraint.

## 6. SID Relational Construction [CONDITIONAL]

Declare $V\times V$ as the ambient relational universe.

### 6.1. SID.S: Structure

- Prime vertex identities
- Structural and definitional invariants
- Symmetry $A=A^{\mathrm T}$
- Zero diagonal
- Degree and connectivity structure

### 6.2. SID.I: Interaction

- Threshold-generated adjacency
- Prime-product admissibility
- Operational relation $R_M$
- Relational dependencies among prime vertices

### 6.3. SID.D: Path Completion

$$
R_6\subseteq R_6^+\subseteq V\times V
$$

$$
R_6^+=R_6\cup R_6^2
$$

This construction generates the minimal transitive closure under relational composition. The original adjacency relation remains distinct from its completed path relation.

## 7. Threshold Evolution [VERIFIED]

For fixed $V=\{2,3,5\}$, varying $M$ generates discrete edge transitions.

$$
A_{t,pq}=\mathbf1_{p\ne q}\mathbf1_{pq\le M_t}
$$

For nondecreasing thresholds:

$$
M_{t+1}\ge M_t
\Rightarrow
E(G_{M_t})\subseteq E(G_{M_{t+1}})
$$

### 7.1. Edge Activation

$$
6\mapsto(2,3),\qquad
10\mapsto(2,5),\qquad
15\mapsto(3,5)
$$

### 7.2. Graph and Spectral Transitions

```text
M<6          6<=M<10       10<=M<15       M>=15

2  3  5      2---3   5     3---2---5       2
                                            / \
                                           3---5

{0,0,0}      {0,0,2}       {0,1,3}        {0,3,3}
```

The exact Laplacian spectral sequence is:

$$
{Spec}(L_M)=
\begin{cases}
\{0,0,0\},&M<6\\
\{0,0,2\},&6\le M<10\\
\{0,1,3\},&10\le M<15\\
\{0,3,3\},&M\ge15
\end{cases}
$$

The transitions depend on the fixed vertex set. Adding more primes changes the graph family and its spectra.

## 8. Gamma Threshold Transformation [CONDITIONAL]

Define a fixed-vertex threshold transformation:

$$
\Gamma_{M\to M'}(G_M)=G_{M'}
$$

For $M'\ge M$:

$$
E(G_M)\subseteq E(G_{M'})
$$

Gamma changes the threshold horizon while preserving existing edges under nondecreasing thresholds.

This is a conditional Gamma interpretation of the exact graph transformation.

## 9. Q Source Admissibility [CONDITIONAL]

Define the source-level admissibility predicate:

$$
T_Q(A;M)=
\begin{cases}
1,&A_{pq}=\mathbf1_{p\ne q}\mathbf1_{pq\le M}\quad\forall p,q\in V\\
0,&\text{otherwise}
\end{cases}
$$

This evaluates whether a candidate adjacency matrix satisfies the declared prime-product threshold.

The predicate is a conditional source-level Q construction, distinct from a full MFE-state admissibility controller.

## 10. Structural and Spectral Invariants [VERIFIED]

For $G(6)$:

$$
|V|=3,\qquad |E|=1
$$

$$
{rank}(L)=1,\qquad
{nullity}(L)=2
$$

$$
{tr}(L)=\sum_i\lambda_i=2|E|=2
$$

$$
\det(L)=0
$$

The degree sequence is:

$$
d=(1,1,0)
$$

Its conjugate degree sequence is:

$$
d^*=(2,0,0)
$$

For threshold graphs, the Laplacian spectrum equals the conjugate degree sequence, including multiplicities.

Vertex relabeling preserves:

- Degree multiset
- Laplacian spectrum
- Connected-component count
- Graph isomorphism class

Threshold graphs exclude induced $P_4$, $C_4$, and $2K_2$.

## 11. Reverse Reconstruction [VERIFIED]

Recover adjacency from the relational carrier:

$$
\widehat A_{pq}=\mathbf1_{(p,q)\in R_6}
$$

$$
\widehat A=A
$$

Recover the Laplacian:

$$
\widehat L={diag}(\widehat A\mathbf1)-\widehat A
$$

$$
\widehat L=L
$$

Recover the spectrum:

$$
{Spec}(\widehat L)
={Spec}(L)
=\{0,0,2\}
$$

Verified recovery includes:

1. Finite adjacency relation
2. Adjacency matrix
3. Degree sequence
4. Laplacian matrix
5. Laplacian spectrum
6. Connected components

## 12. Artifact Corrections [VERIFIED]

The supplied Gemini discussion and earlier diagrams contain several inconsistencies:

1. The correct Laplacian has diagonal entries $(1,1,0)$ and off-diagonal entries $L_{23}=L_{32}=-1$, where subscripts denote prime labels.
2. The correct spectrum is $\{0,0,2\}$, not $\{0,2,3\}$.
3. Adjacency rows and Laplacian eigenvectors are distinct mathematical constructions.
4. The forbidden induced subgraphs for threshold graphs are $P_4$, $C_4$, and $2K_2$.

## 13. Reconstruction Certificate

| Construction | Status |
|---|---|
| Prime-product adjacency | VERIFIED |
| Conventional equations | VERIFIED |
| Graph structure | VERIFIED |
| Relational generators | VERIFIED |
| Relational composition | VERIFIED |
| Positive-length path closure | VERIFIED |
| Finite RDGA carrier | VERIFIED |
| Laplacian matrix | VERIFIED |
| Laplacian spectrum | VERIFIED |
| Structural invariants | VERIFIED |
| Threshold evolution | VERIFIED |
| SID construction | CONDITIONAL |
| Gamma threshold transformation | CONDITIONAL |
| Q source admissibility | CONDITIONAL |
| Finite adjacency reconstruction | VERIFIED |
| Laplacian reconstruction | VERIFIED |
| Spectral reconstruction | VERIFIED |

## 14. Core Generative Fundamentals

1. The inequality $pq\le M$ generates graph adjacency.
2. Adjacency generates vertex degrees.
3. Degrees and adjacency determine the Laplacian.
4. The Laplacian determines its spectral representation.
5. Threshold graphs have integer Laplacian eigenvalues.
6. Their Laplacian spectra equal their conjugate degree sequences.
7. The degree sequence determines a threshold graph up to isomorphism.
8. The Laplacian spectrum determines a threshold graph up to isomorphism.
9. Increasing $M$ generates discrete edge transitions.
10. Fixed-$V$ edge activation occurs at products of distinct primes.
11. Relational composition generates return paths and path closure.
12. The original graph and its completed path relation remain distinct.
13. Exact finite adjacency and spectral reconstruction are demonstrated.
14. Gamma and Q are conditional typed extensions.
15. The spectrum is a derived representation, not the original generator.

## 15. Generative Research Direction

Investigate the family $G_M$ as $M$ varies:

1. Identify prime-product edge-activation thresholds.
2. Track degree profiles and Laplacian spectral transitions.
3. Determine which invariants persist under threshold changes.
4. Compare relational closures across successive graphs.
5. Test reconstruction-preserving threshold transformations.
6. Examine larger prime vertex sets and their spectral structure.

### Generative Construction

```text
Prime-product inequality
          |
          v
   Adjacency relation
          |
          v
     Graph structure
          |
          v
     Degree matrix
          |
          v
       Laplacian
          |
          v
    Spectral projection
```

## Conclusion

The prime-product inequality generates a discrete family of threshold graphs whose adjacency, degree structure, relational composition, and Laplacian spectra can be reconstructed exactly for a fixed finite prime vertex set.

The $M=6$ example yields $G(6)=K_2\cup K_1$ with Laplacian spectrum $\{0,0,2\}$. Increasing the threshold produces discrete edge-activation and spectral transitions at products of distinct primes.

Conditional SID, Gamma, and Q constructions provide additional relational interpretations while preserving the original graph-generating rule.

**The inequality is the generator; the graph is the construction; the spectrum is its projection.**

## External articles 
- [Threshold Graph Spectra - Google Gemini](https://gemini.google.com/share/fb77a8e17ad7e54398c3639ad82b3b9c?skid=683f9fcc-5162-4681-9365-28b48cab4667)
- Mike Dupont on X: ["need help understanding this https://t.co/K1iOXByFGx https://t.co/fm7r9wXFzf" / X](https://x.com/introsp3ctor/status/2136617060704686565)

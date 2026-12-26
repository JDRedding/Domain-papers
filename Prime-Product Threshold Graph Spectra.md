# Prime-Product Threshold Graph Spectra

## 1. Artifact and Provenance
- **Artifact:** Gemini threshold-graph discussion and spectral diagrams
- **Model:** Prime-product threshold graph $G(6)$
- **Vertex set:** $V=\{2,3,5\}$
- **Threshold:** $M=6$

## 2. Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $P$ | Set | Prime numbers |
| $V$ | Finite set | Graph vertices, $\{2,3,5\}$ |
| $p,q$ | Prime | Distinct vertices |
| $M$ | Positive real | Product threshold |
| $R_M$ | Binary relation | Prime-product adjacency |
| $G_M$ | Graph | Threshold graph at bound $M$ |
| $A$ | Matrix | Symmetric adjacency matrix |
| $D_g$ | Matrix | Diagonal degree matrix |
| $L$ | Matrix | Graph Laplacian |
| $d_p$ | Nonnegative integer | Degree of vertex $p$ |
| $\lambda$ | Real | Laplacian eigenvalue |
| $\mathbf v$ | Vector | Laplacian eigenvector |
| $t$ | Index | Discrete threshold-evolution step |
| $\Gamma$ | Transformation | Conditional threshold update |
| $T_Q$ | Predicate | Conditional source-level admissibility |

## 3. Conventional Mathematical Model [VERIFIED]

For distinct primes $p,q\in V$:

$$
pR_Mq\iff p\ne q\land pq\le M
$$

$$
A_{pq}=\begin{cases}1,&p\ne q\land pq\le M\\0,&\text{otherwise}\end{cases}
$$

$$
d_p=\sum_{q\in V}A_{pq},\qquad L=D_g-A
$$

$$
L\mathbf v=\lambda\mathbf v
$$

For $M=6$:

```text
2*3=6  -> edge
2*5=10 -> no edge
3*5=15 -> no edge

2 ----- 3     5
   K2        K1

G(6)=K2 union K1
```

$$
A=\begin{pmatrix}0&1&0\\1&0&0\\0&0&0\end{pmatrix}
$$

$$
D_g=\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}
$$

$$
L=\begin{pmatrix}1&-1&0\\-1&1&0\\0&0&0\end{pmatrix}
$$

$$
\det(\lambda I-L)=\lambda^2(\lambda-2)
$$

**Spectral results:**
- Laplacian spectrum: $\{0,0,2\}$
- Multiplicities: $m(0)=2$, $m(2)=1$
- Degree sequence: $(1,1,0)$
- Conjugate degree sequence: $(2,0,0)$
- Vertices: $3$
- Edges: $1$
- Connected components: $2$

**Eigenvectors:**

$$
\lambda=0:\quad (1,1,0),\ (0,0,1)
$$

$$
\lambda=2:\quad (1,-1,0)
$$

## 4. Relational Generators [VERIFIED]

$$
R_6=\{(2,3),(3,2)\}
$$

$$
R_6^{\mathrm T}=R_6
$$

$$
{dom}(R_6)={cod}(R_6)=\{(2,2),(3,3)\}
$$

$$
R_6\cdot R_6=\{(2,2),(3,3)\}
$$

$$
R_6^+=R_6\cup R_6^2
$$

$$
R_6^+=\{(2,3),(3,2),(2,2),(3,3)\}
$$

Relational composition generates return paths. Vertex $5$ remains isolated. Path completion introduces diagonal relations absent from the adjacency matrix.

## 5. RDGA Finite Algebraic Carrier [VERIFIED]

For $p,q\in V$:

$$
a_{pq}\in\{0,1\},\qquad a_{pq}=a_{qp}
$$

$$
a_{pp}=0,\qquad a_{pq}^2-a_{pq}=0
$$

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

The finite Boolean carrier preserves exact adjacency. The threshold inequality remains an explicit constraint.

## 6. SID Construction [CONDITIONAL]

Declare the ambient relational universe $V\times V$.

### SID.S: Structure
- Prime vertex identities
- Structural and definitional invariants
- Symmetry $A=A^{\mathrm T}$
- Zero diagonal
- Degree and connectivity structure

### SID.I: Interaction
- Threshold-generated adjacency
- Prime-product admissibility
- Operational relation $R_6$

### SID.D: Dynamic Path Completion

$$
R_6^+=R_6\cup R_6^2\subseteq V\times V
$$

This is the minimal transitive closure of $R_6$ under relational composition. The original adjacency relation is preserved separately.

## 7. Threshold Evolution [VERIFIED]

For a fixed vertex set $V$ and changing threshold $M_t$:

$$
A_{t,pq}=\mathbf1_{p\ne q}\mathbf1_{pq\le M_t}
$$

$$
M_{t+1}\ge M_t\Rightarrow E(G_{M_t})\subseteq E(G_{M_{t+1}})
$$

Here $E(G)$ denotes the graph's edge set.

**Edge activation sequence:**

```text
M=6  -> (2,3)
M=10 -> (2,5)
M=15 -> (3,5)
```

**Laplacian spectral transitions:**

```text
M<6       {0,0,0}
6<=M<10   {0,0,2}
10<=M<15  {0,1,3}
M>=15     {0,3,3}
```

These transitions are exact for $V=\{2,3,5\}$.

## 8. Gamma Threshold Transformation [CONDITIONAL]

Define the threshold transformation on the fixed vertex set:

$$
\Gamma_{M\to M'}(G_M)=G_{M'}
$$

For $M'\ge M$:

$$
E(G_M)\subseteq E(G_{M'})
$$

Increasing the threshold preserves existing edges and may generate additional edges.

## 9. Q Source Admissibility [CONDITIONAL]

Define the source-level admissibility predicate:

$$
T_Q(A;M)=\begin{cases}
1,&A_{pq}=\mathbf1_{p\ne q}\mathbf1_{pq\le M}\ \forall p,q\in V\\
0,&\text{otherwise}
\end{cases}
$$

This tests whether a candidate adjacency matrix satisfies the prime-product threshold rule. It is a source-level Q construction, not an independently established MFE-state controller.

## 10. Reverse Reconstruction [VERIFIED]

Recover adjacency from the finite relational carrier:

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
{Spec}(\widehat L)={Spec}(L)=\{0,0,2\}
$$

**Verified recovery:**
- Finite adjacency relation
- Adjacency matrix
- Degree sequence
- Laplacian matrix
- Laplacian spectrum
- Connected components

## 11. Structural and Spectral Invariants [VERIFIED]

For $G(6)$:

$$
|V|=3,\qquad |E|=1
$$

$$
{rank}(L)=1,\qquad {nullity}(L)=2
$$

$$
{tr}(L)=\sum_i\lambda_i=2|E|=2
$$

$$
\det(L)=0
$$

Vertex relabeling preserves:
- Degree multiset
- Laplacian spectrum
- Component count
- Graph isomorphism class

For threshold graphs, the Laplacian spectrum equals the conjugate degree sequence, including multiplicities.

## 12. Artifact Corrections [VERIFIED]

- Correct Laplacian: diagonal entries $(1,1,0)$ with off-diagonal entries $L_{23}=L_{32}=-1$.
- Correct spectrum: $\{0,0,2\}$, not $\{0,2,3\}$.
- Adjacency rows and Laplacian eigenvectors are distinct constructions.
- Threshold graphs exclude induced $P_4$, $C_4$, and $2K_2$.

## 13. Reconstruction Certificate

| Construction | Status |
|---|---|
| Conventional equations | VERIFIED |
| Relational generators | VERIFIED |
| Finite RDGA carrier | VERIFIED |
| SID structural construction | CONDITIONAL |
| Threshold evolution | VERIFIED |
| Gamma threshold transformation | CONDITIONAL |
| Q source admissibility | CONDITIONAL |
| Adjacency reconstruction | VERIFIED |
| Laplacian reconstruction | VERIFIED |
| Spectral reconstruction | VERIFIED |
| Structural invariants | VERIFIED |

## 14. Core Generative Fundamentals

1. The inequality $pq\le M$ generates adjacency.
2. Adjacency generates vertex degrees.
3. Degrees and adjacency generate the Laplacian.
4. The Laplacian determines its spectral representation.
5. The degree sequence determines a threshold graph up to isomorphism.
6. The Laplacian spectrum determines a threshold graph up to isomorphism.
7. Increasing $M$ generates discrete edge transitions.
8. Fixed-$V$ edge activation occurs at prime products.
9. Relational composition generates completed paths.
10. Exact finite adjacency and spectral reconstruction are demonstrated.
11. Relational generation and spectral representation remain distinct.
12. Gamma and Q are conditional typed extensions.

## 15. Generative Research Direction

Investigate the family $G_M$ as $M$ varies:

1. Identify prime-product edge-activation thresholds.
2. Track degree profiles and spectral transitions.
3. Determine invariant persistence under threshold changes.
4. Compare relational closures across successive graphs.
5. Test reconstruction-preserving threshold transformations.

**Fundamental distinction:**

```text
Prime-product inequality
         |
         v
   Adjacency graph
         |
         v
  Degree structure
         |
         v
      Laplacian
         |
         v
  Spectral projection
```

The inequality is the graph generator. The spectrum is a derived representation, not the original generator.

# Appendix A: Prime-Product Threshold Graph Spectra

## A.1. Artifact and Provenance

- **Artifact:** Prime-Product Threshold Graph Spectra
- **Source:** Gemini-generated mathematical illustration, December 25, 2026
- **Model:** $G(M)$ with prime vertices $V=\{2,3,5\}$
- **Example:** $M=6$
- **Method:** Mathematical Archaeology, relational graph reconstruction
- **Scope:** Verified mathematical structures and conditional generative extensions

## A.2. Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $V$ | Finite set | Prime vertices $\{2,3,5\}$ |
| $p,q$ | Prime | Distinct vertices |
| $M$ | Positive real | Prime-product threshold |
| $G(M)$ | Simple graph | Graph generated by $pq\le M$ |
| $R_M$ | Binary relation | Admissible prime pairs |
| $A$ | Matrix | Adjacency matrix |
| $D_g$ | Matrix | Diagonal degree matrix |
| $L$ | Matrix | Laplacian $D_g-A$ |
| $d_p$ | Integer | Degree of vertex $p$ |
| $\lambda$ | Real | Laplacian eigenvalue |
| $\mathbf v$ | Vector | Laplacian eigenvector |
| $m(\lambda)$ | Integer | Eigenvalue multiplicity |
| $R_M^+$ | Relation | Positive-length path closure |
| $\Gamma$ | Transformation | Conditional threshold update |
| $T_Q$ | Predicate | Conditional source admissibility |

## A.3. Threshold Graph Construction [VERIFIED]

For distinct primes $p,q\in V$:

$$
pR_Mq\iff p\ne q\land pq\le M
$$

$$
A_{pq}=\begin{cases}1,&p\ne q\land pq\le M\\0,&\text{otherwise}\end{cases}
$$

For $M=6$:

```text
2*3=6  <=6 : edge
2*5=10 >6  : no edge
3*5=15 >6  : no edge

2 ----- 3       5
    K2          K1

G(6)=K2 union K1
```

The graph contains three vertices, one edge, and two connected components.

## A.4. Matrix Reconstruction [VERIFIED]

With vertex order $(2,3,5)$:

$$
A=\begin{pmatrix}0&1&0\\1&0&0\\0&0&0\end{pmatrix}
$$

$$
D_g=\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}
$$

$$
L=D_g-A=\begin{pmatrix}1&-1&0\\-1&1&0\\0&0&0\end{pmatrix}
$$

The characteristic equation is:

$$
\det(\lambda I-L)=\lambda^2(\lambda-2)=0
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

## A.5. Spectral Representation [VERIFIED]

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

The two zero eigenvalues correspond to the two connected components. The nonzero eigenvalue describes the internal Laplacian mode of $K_2$.

## A.6. Threshold Evolution [VERIFIED]

For fixed $V=\{2,3,5\}$, increasing $M$ activates edges at their prime products.

```text
M<6          6<=M<10       10<=M<15       M>=15

2  3  5      2---3   5     3---2---5       2
                                            / \
                                           3---5

{0,0,0}      {0,0,2}       {0,1,3}        {0,3,3}
```

The spectral transitions are:

$$
{Spec}(L_M)=
\begin{cases}
\{0,0,0\},&M<6\\
\{0,0,2\},&6\le M<10\\
\{0,1,3\},&10\le M<15\\
\{0,3,3\},&M\ge15
\end{cases}
$$

The edge-activation sequence is:

$$
6\mapsto(2,3),\qquad10\mapsto(2,5),\qquad15\mapsto(3,5)
$$

For nondecreasing thresholds:

$$
M'\ge M\Rightarrow E(G(M))\subseteq E(G(M'))
$$

Here $E(G)$ denotes the edge set.

## A.7. Relational Generators [VERIFIED]

At $M=6$:

$$
R_6=\{(2,3),(3,2)\}
$$

$$
R_6^{\mathrm T}=R_6
$$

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
2 ----> 3
2 <---- 3
2 ----> 2
3 ----> 3

5: isolated
```

The diagonal relations arise from two-step return paths, not self-loop edges in the original graph.

## A.8. Structural Invariants [VERIFIED]

For $G(6)$:

$$
|V|=3,\qquad |E|=1
$$

$$
{rank}(L)=1,\qquad{nullity}(L)=2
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

## A.9. Conditional RDG-MFE-Q Extensions

### SID Construction

Using $V\times V$ as the ambient relational universe:

- **SID.S:** Prime identities, symmetry, degree and connectivity invariants.
- **SID.I:** Threshold-generated adjacency and admissible prime products.
- **SID.D:** Relational path completion under composition.

$$
R_6\subseteq R_6^+\subseteq V\times V
$$

The original adjacency relation remains distinct from its completed path relation.

### Gamma Transformation

Define a fixed-vertex threshold transformation:

$$
\Gamma_{M\to M'}(G(M))=G(M')
$$

For $M'\ge M$, existing edges persist.

### Q Source Admissibility

Define:

$$
T_Q(A;M)=1\iff
A_{pq}=\mathbf1_{p\ne q}\mathbf1_{pq\le M}
\quad\forall p,q\in V
$$

This is a conditional source-level admissibility predicate, not an independently established full MFE-state Q controller.

## A.10. Reverse Reconstruction [VERIFIED]

Recover adjacency from the relational carrier:

$$
\widehat A_{pq}=\mathbf1_{(p,q)\in R_6}
$$

$$
\widehat A=A
$$

Recover the Laplacian:

$$
\widehat L={diag}(\widehat A\mathbf1)-\widehat A=L
$$

Recover the spectrum:

$$
{Spec}(\widehat L)={Spec}(L)=\{0,0,2\}
$$

The finite graph, Laplacian, and spectrum are recovered exactly from the retained relational construction.

## A.11. Reconstruction Certificate

| Construction | Status |
|---|---|
| Prime-product adjacency | VERIFIED |
| Graph structure | VERIFIED |
| Laplacian matrix | VERIFIED |
| Laplacian spectrum | VERIFIED |
| Relational composition | VERIFIED |
| Positive-length path closure | VERIFIED |
| Structural invariants | VERIFIED |
| SID interpretation | CONDITIONAL |
| Gamma threshold transformation | CONDITIONAL |
| Q source admissibility | CONDITIONAL |
| Finite graph reconstruction | VERIFIED |

## A.12. Core Fundamentals

1. Prime-product inequalities generate graph adjacency.
2. Adjacency generates vertex degrees.
3. Degrees and adjacency determine the Laplacian.
4. The Laplacian determines its spectral representation.
5. Threshold graphs have integer Laplacian eigenvalues.
6. Their Laplacian spectra equal their conjugate degree sequences.
7. Increasing the threshold generates discrete edge transitions.
8. Edge activation occurs at products of distinct primes.
9. Relational composition generates return paths and path closure.
10. The original graph and its completed path relation are distinct.
11. The retained relational carrier permits exact finite reconstruction.
12. The spectrum is a derived representation, not the original generator.

**Conclusion:** The prime-product inequality generates a discrete family of threshold graphs whose structural, relational, and Laplacian spectral properties can be reconstructed exactly for a fixed finite prime vertex set. Conditional SID, Gamma, and Q constructions provide additional relational interpretations without replacing the original mathematical generator.

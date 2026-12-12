# Boolean Logic Gates and Ladder Logic
## Relational Foundations 

Boolean gates, truth tables, and ladder diagrams are distinct representations of the same combinational functions.

- **Structure:** Preserves Boolean domains, functions, and invariants.
- **Interaction:** Defines logical operators and contact relationships.
- **Dynamics:** Evaluates inputs and updates outputs.
- **Q:** Tests whether a translation preserves the specified semantics.
- **Residual:** Measures disagreement between representations.

The central preservation condition is:

$$
\boxed{\operatorname{Sem}_G=\operatorname{Sem}_L\circ\operatorname{Compile}}
$$

The corresponding admissibility condition is:

$$
\boxed{Q(g,\operatorname{Compile}(g))=1\iff R(g,\operatorname{Compile}(g))=0}
$$

**Fundamental principle:** Distinct representations may preserve identical relational behavior without sharing notation, geometry, or execution mechanisms. Equivalence is established relative to explicitly defined semantics and observational constraints.

### 1. Types, Variables, and Notation

```text
Types:
Bool := {0,1}
X := Bool^2
Y := Bool
F := X -> Y
G := BooleanGate
L := LadderDiagram
N := {0,1,2,...}

Variables:
A,B,C : Bool
x := (A,B) in X
f : F
g : G
l : L
n : N
A_n,B_n,C_n : Bool

Operators:
!A := NOT A = 1-A
A & B := AND = A*B
A | B :=*OR = A+B-A*B
A ^ B := XOR = A+B-2*A*B
A == B := Boolean equivalence
A != B := Boolean inequality
A -> B := Logical implication
o := Function composition
```

### 2. Fundamental Boolean Equations

For $A,B\in\{0,1\}$:

**AND**

$$
C_{\mathrm{AND}}=A\land B=AB
$$

**OR**

$$
C_{\mathrm{OR}}=A\lor B=A+B-AB
$$

**XOR**

$$
C_{\mathrm{XOR}}=A\oplus B=A(1-B)+(1-A)B=A+B-2AB
$$

**NAND**

$$
C_{\mathrm{NAND}}=\neg(A\land B)=1-AB
$$

**NOR**

$$
C_{\mathrm{NOR}}=\neg(A\lor B)=(1-A)(1-B)=1-A-B+AB
$$

### 3. Truth-Table Invariants

```text
A B | AND OR XOR NAND NOR
0 0 |  0   0   0    1    1
0 1 |  0   1   1    1    0
1 0 |  0   1   1    1    0
1 1 |  1   1   0    0    0
```

For each Boolean function $f:X\to Y$, its truth table uniquely determines its combinational input-output behavior.

### 4. Ladder Logic Translation

Define contact and composition operators:

$$
NO(A)=A
$$

$$
NC(A)=1-A
$$

$$
SERIES(X,Y)=X\land Y=XY
$$

$$
PARALLEL(X,Y)=X\lor Y=X+Y-XY
$$

Ladder representations:

```text
L_AND  = SERIES(NO(A),NO(B))
L_OR   = PARALLEL(NO(A),NO(B))
L_XOR  = PARALLEL(
           SERIES(NO(A),NC(B)),
           SERIES(NC(A),NO(B)))
L_NAND = PARALLEL(NC(A),NC(B))
L_NOR  = SERIES(NC(A),NC(B))
```

### 5. Semantic Preservation

Define:

```text
Compile : G -> L
Sem_G : G -> F
Sem_L : L -> F
```

A correct combinational translation satisfies:

$$
\forall g\in G,\ \forall x\in X:
\operatorname{Sem}_G(g)(x)=\operatorname{Sem}_L(\operatorname{Compile}(g))(x)
$$

Equivalently:

$$
\operatorname{Sem}_G=\operatorname{Sem}_L\circ\operatorname{Compile}
$$

This establishes truth-table equivalence between Boolean gates and their ladder representations.

### 6. RDGMFEQ: SID Decomposition

Define:

```text
SID := (S,I,D)
S := Structure / invariants
I := Interaction / relational operators
D := Dynamics / evaluation and reconstruction
```

**Structure**

$$
S=\{X=\mathrm{Bool}^2,\ Y=\mathrm{Bool},\ f:X\to Y\}
$$

**Interaction**

$$
I=\{\neg,\land,\lor,\oplus,SERIES,PARALLEL\}
$$

**Dynamics**

$$
D(x)=f(x)
$$

Translation closure:

$$
\operatorname{Sem}_L(\operatorname{Compile}(g))=\operatorname{Sem}_G(g)
$$

The invariant Boolean function is preserved across distinct representations.

### 7. PED Dynamic Projection

Define an idealized discrete-time execution model:

```text
PED := (P,E,D)
P := Power / input influences
E := Evaluation / computed output
D := Dynamic slice / state update

n : N
x_n := (A_n,B_n)
f : X -> Y
```

$$
P_n=(A_n,B_n)
$$

$$
E_n=f(P_n)
$$

$$
D_n=C_{n+1}=E_n
$$

Therefore:

$$
C_{n+1}=f(A_n,B_n)
$$

This models sampled combinational evaluation with a one-step output update. Actual PLC execution may require additional scan, timing, and state semantics.

### 8. Q Admissibility and Translation Residual

Define:

```text
Q : G x L -> Bool
R : G x L -> {0,1,2,3,4}
```

Translation residual:

$$
R(g,l)=\sum_{x\in X}\left|\operatorname{Sem}_G(g)(x)-\operatorname{Sem}_L(l)(x)\right|
$$

Admissibility predicate:

$$
Q(g,l)=
\begin{cases}
1,&R(g,l)=0\\
0,&R(g,l)>0
\end{cases}
$$

Equivalent multiplicative form:

$$
Q(g,l)=\prod_{x\in X}\left(1-\left|\operatorname{Sem}_G(g)(x)-\operatorname{Sem}_L(l)(x)\right|\right)
$$

Thus:

$$
Q(g,l)=1\iff R(g,l)=0
$$

Here $Q$ is a restricted combinational-equivalence test, not the complete RDGMFEQ Quality Factor.

### 9. Reconstructed Equations

```text
Bool = {0,1}
X = Bool^2
Y = Bool
F = X -> Y

AND(A,B)  = A*B
OR(A,B)   = A+B-A*B
XOR(A,B)  = A+B-2*A*B
NAND(A,B) = 1-A*B
NOR(A,B)  = 1-A-B+A*B

NO(A) = A
NC(A) = 1-A
SERIES(X,Y) = X*Y
PARALLEL(X,Y* = X+Y-X*Y

Sem_G(g)(x) = Sem_L(Compile(g))(x)

R(g,l) = SUM_x |Sem_G(g)(x)-Sem_L(l)(x)|
Q(g,l) = 1 iff R(g,l) = 0

SID = (S,I,D)
PED = (P,E,D)

P_n = (A_n,B_n)
E_n = f(P_n)
D_n = C_(n+1) = E_n

C_(n+1) = f(A_n,B_n)
```

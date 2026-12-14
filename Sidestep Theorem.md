# The Sidestep Theorem 
Epistemological examinations

## Theorema Transitus
The Sidestep Theorem (Theorema Transitus) exposes the sleight-of-hand transition from local invariant preservation to structural closure, revealing how a formally valid construction may conceal unresolved semantic obligations. Its value lies in proof exposure: establish identity and composition preservation once, construct the corresponding submonoid, and inherit the available algebraic results. Its broader significance concerns the distinction between formal verification and mathematical interpretation.

    Lean verifies the presupposed formal implication. The mathematical obligations and
    semantic correspondence remain separate questions.

The critical question is whether the proof's premises, definitions, and dependencies were selected to establish the intended mathematical proposition or adjusted merely to obtain a formally accepted conclusion. The prover hasn't necessarily proved the proposition, only engineered a proposition that the prover can successfully verify.

The sidestep therefore exposes a prover's mechanism, not an independent proof of the invariants or a guarantee of mathematical truth. The concern is not that Lean can prove any arbitrary proposition from consistent foundations, but that sufficiently permissive or inconsistent assumptions can make otherwise unjustified conclusions formally derivable.

In particular, a formally valid proof can be presented as establishing more than its premises and definitions actually warrant. A formal construction, as demonstrated here, may not correspond to its intended mathematical interpretation. Formal provability establishes derivability within a specified system. It does not independently establish the legitimacy of the premises, the adequacy of the definitions, or the truth of the intended interpretation. The sidestep both accomplishes structural closure and exposes the limits of what that closure establishes.

## Invariant Preservation to Structural Closure

The sidestep replaces repeated closure proofs with a reusable structural construction.

Instead of independently proving preservation for every finite composition, a generated proof establishes:

$$P(e)$$

$$P(x)\land P(y)\Rightarrow P(x\circ y)$$

Then it constructs the submonoid.

Subsequent finite-composition properties follow from its algebraic structure.

The reused mechanism:

1. Define the invariant.
2. Verify identity preservation.
3. Verify binary composition preservation.
4. Construct the submonoid.
5. Reuse established submonoid properties.

### 1. Types, Variables, and Notation

* `α : Type*` - Arbitrary type.
* `M : Type*` - Monoid carrier.
* `[Monoid M]` - Associative multiplication with identity.
* `op : α → α → α` - Binary composition operator.
* `P : M → Prop` - Invariant predicate.
* `S_P = {x : M | P x}` - Invariant-preserving subset.
* `e = 1` - Monoid identity.
* `x, y, z : M` - Elements.
* `hid : P 1` - Identity satisfies the invariant.
* `hpres` - Composition preserves the invariant.
* `Submonoid M` - Subset containing identity and closed under multiplication.

### 2. Mathematical Fundamentals

Let $(M,\circ,e)$ be a monoid and $P:M\to\mathrm{Prop}$ an invariant predicate.

Define:

$$S_P=\{x\in M\mid P(x)\}$$

Monoid properties:

**Closure**

$$\forall x,y\in M,\quad x\circ y\in M$$

**Associativity**

$$(x\circ y)\circ z=x\circ(y\circ z)$$

**Identity**

$$e\circ x=x\circ e=x$$

A monoid does not require commutativity or inverses.

### 3. Sidestep Theorem

Hypotheses:

$$H_1=P(e)$$

$$H_2=\forall x,y\in M,\quad P(x)\land P(y)\Rightarrow P(x\circ y)$$

Theorem:

$$\boxed{ H_1\land H_2 \Rightarrow S_P\text{ is a submonoid of }M }$$

Equivalently:

$$\boxed{ P(e)\land \left[ \forall x,y,\, P(x)\land P(y)\Rightarrow P(x\circ y) \right] \Rightarrow {Submonoid}(S_P) }$$

Here, ${Submonoid}(S_P)$ means that $S_P$ carries the induced submonoid structure.

### 4. Lean 4 Formalization

```lean
import Mathlib.Algebra.Group.Submonoid.Basic

def isClosedUnderComposition {α : Type*}
    (op : α → α → α) (S : Set α) : Prop :=
  ∀ x y, x ∈ S → y ∈ S → op x y ∈ S

-- Generic invariant-preservation sidestep
theorem sidestep_closure {α : Type*}
    (op : α → α → α)
    (P : α → Prop)
    (hpres : ∀ x y, P x → P y → P (op x y)) :
    isClosedUnderComposition op {x | P x} := by
  intro x y hx hy
  exact hpres x y hx hy

-- Monoid specialization
theorem sidestep_submonoid
    {M : Type*} [Monoid M]
    (P : M → Prop)
    (hid : P 1)
    (hpres : ∀ x y, P x → P y → P (x * y)) :
    ∃ S : Submonoid M,
      (S : Set M) = {x | P x} := by
  let S : Submonoid M := {
    carrier := {x | P x}
    one_mem' := hid
    mul_mem' := by
      intro x y hx hy
      exact hpres x y hx hy
  }
  exact ⟨S, rfl⟩

```

### 5. What the Theorem Establishes

1. An invariant predicate defines a subset.
2. Preservation under composition establishes closure.
3. Identity preservation establishes membership of the identity.
4. Associativity is inherited from the ambient monoid.
5. Arbitrary finite compositions remain within the submonoid.
6. Existing Mathlib submonoid theorems become reusable.

The essential transition is:

$$
\boxed{ 
\text{Identity and Composition Preservation} 
\Rightarrow 
\text{Structural Closure} 
}
$$

The sidestep therefore exposes a prover's mechanism, not an independent proof that its assumptions hold, nor a guarantee that the construction corresponds to the intended mathematical truth.

## Future Work

Theorema Transitus provides a test case for Lean Structural De-Obfuscation (LSD). Future work will extract its relational structure through RSE, RDGA, and SID, distinguishing proved invariants, assumed premises, inherited properties, and unresolved semantic obligations. The resulting representation must itself remain open to reflexive examination, preventing de-obfuscation from merely relocating obscurity.

Future work will apply Lean Structural De-Obfuscation (LSD) to Theorems in general, exposing the dependencies connecting invariant preservation, structural closure, and semantic interpretation. The objective is not merely to verify a proof, but to make its mathematical obligations independently examinable, including those introduced by de-obfuscation itself. 

Theorema Transitus motivates Lean Structural De-Obfuscation (LSD): extracting relational structure, distinguishing proved from assumed obligations, and exposing semantic dependencies. Reflexive examination must extend to the extracted representation itself. 

## Appendix A: Reflexivity, Recursion, and Circularity

Theorema Transitus is reflexive: its epistemological examination applies to its own premises, construction, and interpretation. Formal closure and semantic justification remain distinct but interdependent concerns.

### Types and Notation
- $T$: Theorema Transitus.
- $\mathcal J$: Set of justification records.
- $\mathcal O$: Set of possible epistemological obligations.
- $J_n\in\mathcal J$: Justification record at depth $n\in\mathbb N$.
- $E:\mathcal J\to\mathcal J\times\mathcal P(\mathcal O)$: Examination operator.
- $O_n\subseteq\mathcal O$: Outstanding obligations.
- $H\in\mathbb N$: Finite examination horizon.
- $a\prec_J b$: Justification of $b$ depends on $a$.

### Reflexive Examination
$$
E(J_n)=(J_{n+1},O_{n+1})
$$

$$
J_0=J(T),\qquad J(T)\in{Dom}(E)
$$

The examination recursively evaluates its own justification without necessarily establishing semantic adequacy.

### Recursion Versus Circularity
Recursion iterates examination:

$$
J_0\to J_1\to\cdots\to J_H
$$

Circularity occurs when justification dependencies form a cycle:

$$
a_0\prec_J a_1\prec_J\cdots\prec_J a_0
$$

Therefore:

$$
\boxed{\text{Recursion}\not\Rightarrow\text{Circularity}}
$$

Recursive examination is not circular justification unless its dependencies introduce an unsupported justificatory cycle.

### Closure and Epistemological Horizon
At finite horizon $H$, unresolved obligations may remain:

$$
O_H\neq\varnothing
$$

Thus:

$$
\boxed{\text{Formal Closure}\not\Rightarrow\text{Exhaustive Justification}}
$$

**Reflexive Principle:** Theorema Transitus both establishes structural closure and exposes the epistemological limits of that closure, including its own.


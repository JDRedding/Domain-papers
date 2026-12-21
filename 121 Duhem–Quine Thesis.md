# The Duhem–Quine Thesis
- 121	Epistemology, philosophy of scientific knowledge

The Duhem–Quine thesis states that no scientific hypothesis can be tested in isolation. Every empirical test relies on auxiliary assumptions, so a failed prediction is ambiguous: it shows only that something in the overall theoretical bundle is wrong, not which specific part is at fault. Also known as the Duhem–Quine problem, the thesis holds that an empirical test confronts a network rather than a single hypothesis. That network includes the hypothesis under scrutiny plus background assumptions about instruments, initial conditions, idealizations, and supporting theories. When observation conflicts with prediction, logic establishes only that at least one element of the bundle is false. It does not identify which element.

The Duhem–Quine thesis emphasizes that scientific testing is holistic. Evidence confronts networks of assumptions rather than isolated hypotheses, so theory evaluation ultimately involves judgment rather than pure logical deduction.

## Core Ideas

### Underdetermination
Evidence alone cannot uniquely determine which theory is correct. Multiple theories, paired with suitably adjusted auxiliary assumptions, can accommodate the same data.

### Confirmational Holism
Hypotheses gain or lose empirical support only as members of a wider network of beliefs. No individual statement meets experience in isolation.

### Auxiliary Assumptions
Typical auxiliaries include:
- Calibration constants
- Boundary and initial conditions
- Idealizations and approximations
- Assumptions about instruments and measurement procedures
- Background physical laws

A failed prediction may therefore reflect an error in any of these auxiliaries rather than in the main theory.

## Duhem vs. Quine

| Aspect | Duhem | Quine |
|--------|-------|-------|
| **Scope** | Physical theories only | The entire web of human knowledge |
| **Key work** | *La Théorie Physique* (1906) | “Two Dogmas of Empiricism” (1951) |
| **Central claim** | Experiments test whole theoretical systems | No sharp analytic–synthetic distinction; all knowledge faces experience corporately |

Duhem restricted the thesis to physics. Quine radicalized it into a global holism in which even logic or mathematics can be retained by adjusting other beliefs elsewhere in the web.

## Implications

**Falsification.** The thesis undermines the notion of a “crucial experiment” that decisively refutes a theory. Scientists can always revise auxiliary assumptions instead of abandoning the core hypothesis. This challenges naïve falsificationism (associated with Popper).

**Scientific realism.** Because evidence underdetermines theory, theory choice necessarily involves non-empirical virtues such as simplicity, coherence, and explanatory power.

**Economics and other fields.** The same logic applies outside physics. Economic theories, for example, also depend on auxiliary assumptions, making single, decisive refutations rare.

### Core Logical Formulation

Let  
- $H$ = the target hypothesis,  
- $A_1, A_2, \dots, A_n$ = the auxiliary assumptions (instrument calibration, boundary conditions, background theories, idealizations, etc.),  
- $O$ = a specific observational prediction (or a finite set of such predictions).

**Naïve (isolated) falsification** (the pattern the thesis rejects) is ordinary modus tollens:

$$
\frac{(H \to O) \quad \neg O}{\neg H}
$$

or, in one line,

$$
[(H \to O) \land \neg O] \vdash \neg H.
$$

**Actual scientific testing** (Duhem–Quine) replaces the isolated implication by a conjunction:

$$
(H \land A_1 \land A_2 \land \dots \land A_n) \to O.
$$

Observing $\neg O$ then yields only

$$
\neg (H \land A_1 \land \dots \land A_n),
$$

which is logically equivalent to the disjunction

$$
\neg H \lor \neg A_1 \lor \neg A_2 \lor \dots \lor \neg A_n.
$$

Logic alone does not decide which disjunct is true. Any of the auxiliaries (or the target hypothesis itself) may be the locus of the failure. This is the formal content of confirmational holism and of the ambiguity of “crucial experiments.”

### Underdetermination

Empirical underdetermination can be expressed as the existence of distinct theoretical bundles that are observationally equivalent:

$$
\begin{align*}
T \cup A &\models E,\\
T' \cup A' &\models E,
\end{align*}
$$

where $T$ and $T'$ are incompatible (or at least non-equivalent) theories, $A$ and $A'$ are suitable sets of auxiliary assumptions, and $E$ is the same body of evidence. In the strongest (Quinean) reading, one can always find such $A'$ for any $T'$, so that evidence never forces a unique theory choice.

### Probabilistic / Bayesian Extension

When predictions are probabilistic rather than deductive, the same holism appears in the likelihood of the conjunction:

$$
P(O \mid H, A_1, \dots, A_n).
$$

A low value of this conditional probability (or of the posterior of the whole conjunction) does not by itself determine how the blame should be distributed among $H$ and the $A_i$. Bayes’ theorem updates the joint posterior; any further allocation of probability mass among the conjuncts requires additional, non-empirical criteria (simplicity, coherence, etc.).

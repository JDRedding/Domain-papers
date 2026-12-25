# 005 Programming, Programs, and Data

**DDC:** 005 Computer Programming, Programs, and Data  
**Domain:** 000–099 Knowledge / 000 General  
**Repository:** JDRedding/Domain-papers  
**Type:** General Programming Reference  
**Status:** Supporting Collection / Living Document

## 1. Introduction

Programming concerns the construction, execution, testing, verification, maintenance, and evolution of computational systems.

This directory provides introductory programming principles, practical examples, relational declarations, and software-quality fundamentals.

It is a supporting reference collection, not the primary programming index.

### Primary Programming Collection

[../../005 Programming/](https://github.com/JDRedding/Domain-papers/tree/main/000%E2%80%93099%20Knowledge/005%20Programming)

`000–099 Knowledge/005 Programming/`

The primary collection contains:
- Programming languages and implementations
- Compilers and formal semantics
- Generative functions and reconstruction
- Typed relational exchange
- Verification and testing
- Historical programming artifacts
- Operating systems and utilities
- Data structures and information organization
- Security, privacy, and AI

### Related Computing Collection

[004 Computing](../004%20Computing/edge/000 General/004 Computing/`

Contains computer architecture, hardware, computing history, automata, networking, and system design.

**Directory policy:** Maintain these collections separately and use reciprocal links rather than relocating or duplicating documents.


## Directory Organization

Three related collections are maintained separately within the Domain-papers repository. Each serves a distinct purpose while providing cross-references to the others.

### Primary Programming Collection

[000–099 Knowledge/005 Programming](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/005%20Programming)

The authoritative navigation and research index for programming-related materials.

**Coverage:**
- Programming languages and implementations
- Generative functions and reconstruction
- Compiler architecture
- Formal semantics and verification
- Historical programming artifacts
- Operating systems and utilities
- Data structures and information organization
- Security and privacy
- Artificial intelligence and machine learning
- Graphics and media programming

**Related directories:**
- [General Programming Reference](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/000%20General/005%20Programming,%20programs,%20data)
- [Computing and Architecture](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/000%20General/004%20Computing)

### General Programming Reference

[000–099 Knowledge/000 General/005 Programming, programs, data](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/000%20General/005%20Programming,%20programs,%20data)

An independent general-reference collection focused on foundational programming concepts, examples, and specifications.

**Coverage:**
- Programming fundamentals
- Relational declaration specifications
- BASIC programming examples
- Quadratic analysis implementations

This directory remains independent while directing readers to the [Primary Programming Collection](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/005%20Programming) for comprehensive navigation and research.

### Computing and Architecture

[000–099 Knowledge/000 General/004 Computing](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/000%20General/004%20Computing)

A complementary collection covering computing systems, hardware, architecture, and historical developments.

**Coverage:**
- Computing history
- Hardware and processors
- Computer architecture
- System design
- Automata and process algebra
- Networking and protocols
- APIs and interfaces
- Historical and experimental computing systems

**Related directories:**
- [Primary Programming Collection](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/005%20Programming)
- [General Programming Reference](https://github.com/JDRedding/Domain-papers/tree/f6d052dbce9df640048aa3f7e538148107e06739/000%E2%80%93099%20Knowledge/000%20General/005%20Programming,%20programs,%20data)

### Directory Policy

1. **Preserve independence:** Maintain all three collections as separate directories.
2. **Establish authority:** Use `005 Programming` as the primary programming navigation and research index.
3. **Maintain reciprocal navigation:** Include cross-references in each directory's README.
4. **Avoid duplication:** Link to existing materials rather than copying or relocating them.
5. **Preserve classification:** Retain each directory's original organizational scope and historical context.
6. **Support cross-domain research:** Allow related subjects to connect through hyperlinks without merging their classifications.

**Principle:** Separate classification, shared navigation, and reciprocal references.

## 2. Local Document Index

### 005.1 Programming Fundamentals

- `005.1 Programming, one-page core.md`
  - Clean-code principles
  - Readability and maintainability
  - Naming and function design
  - SOLID, KISS, DRY, and YAGNI
  - Software-quality metrics

### 005.1 Relational Declarations

- `005.1 RELATIONAL DECLARATION SPEC`
  - Relational specification
  - Declarative structures
  - Constraints and admissibility
  - Generative construction

## 3. Core Programming Principles

### Understandability

Code should communicate its purpose, assumptions, and behavior clearly enough to be maintained by someone other than its original author.

Recommended practices:
- Use consistent conventions.
- Choose descriptive names.
- Keep related logic together.
- Encapsulate boundary conditions.
- Prefer explicit dependencies.
- Avoid unnecessary nesting.
- Use guard clauses where appropriate.
- Keep abstractions understandable.

### KISS — Keep It Simple

Prefer the simplest implementation that satisfies the requirements without hiding important behavior.

### DRY — Don't Repeat Yourself

Avoid duplicating knowledge or logic that must remain synchronized.

Not all repeated syntax represents duplicated knowledge.

### YAGNI — You Aren't Gonna Need It

Avoid implementing speculative features without demonstrated requirements.

### Single Responsibility

Organize modules around coherent responsibilities and reasons for change.

### Separation of Concerns

Separate distinct responsibilities such as:
- Data representation
- Business or mathematical logic
- User interaction
- Persistence
- Communication
- Diagnostics

### SOLID

- **S:** Single Responsibility Principle
- **O:** Open/Closed Principle
- **L:** Liskov Substitution Principle
- **I:** Interface Segregation Principle
- **D:** Dependency Inversion Principle

These are design guidelines, not universal mathematical laws.

### Composition and Polymorphism

Prefer composition when it reduces coupling and improves flexibility.

Use polymorphism when behavior varies naturally by type or interface. Simple conditionals may remain preferable for small, explicit decisions.

## 4. Naming and Documentation

### Naming

- Use descriptive, unambiguous names.
- Preserve meaningful distinctions.
- Prefer searchable identifiers.
- Replace unexplained constants with named values.
- Avoid unnecessary abbreviations.
- Follow language conventions.

### Documentation

Document:
- Intent
- Assumptions
- Constraints
- Non-obvious behavior
- Interface contracts
- Failure conditions
- Design decisions

Comments should explain information not already evident from the code.

### Source Organization

- Keep related functions near one another.
- Declare variables near their use.
- Use consistent indentation.
- Keep functions focused.
- Avoid unnecessary coupling.
- Separate concurrency concerns where useful.
- Preserve readable structure.

## 5. Fundamental Computational Types

- **Value:** Data represented within a computational type.
- **Variable:** Named binding or storage location.
- **Constant:** Value or binding restricted against modification.
- **Function:** Mapping or executable abstraction.
- **Generator:** Construction producing admissible values, states, or transformations.
- **Object:** Encapsulated state and behavior.
- **Record:** Collection of named fields.
- **Array:** Indexed collection.
- **Interface:** Contract defining supported interactions.
- **State:** Computational configuration.
- **Transition:** Change between states.
- **Invariant:** Property preserved under specified transitions.
- **Constraint:** Condition restricting admissible states.
- **Dependency:** Relationship between components.
- **Side effect:** Observable interaction beyond a function's returned value.
- **Test:** Procedure checking specified behavior.
- **Metric:** Quantitative measurement of selected software properties.

## 6. Notation

| Symbol | Meaning |
|---|---|
| $G=(N,E)$ | Control-flow graph |
| $n$ | Number of graph nodes |
| $e$ | Number of graph edges |
| $p$ | Number of connected components |
| $v(G)$ | Cyclomatic complexity |
| $\pi$ | Number of binary decision nodes |
| $\eta_1,\eta_2$ | Distinct operators and operands |
| $N_1,N_2$ | Total operator and operand occurrences |
| $V_H$ | Halstead volume |
| $D_H$ | Halstead difficulty |
| $E_H$ | Halstead effort |
| $\mathrm{LOC}$ | Lines of code |
| $C_a$ | Afferent coupling |
| $C_e$ | Efferent coupling |
| $I$ | Package instability |
| $A$ | Package abstractness |
| $\mathrm{CBO}$ | Coupling between object classes |
| $\mathrm{WMC}$ | Weighted methods per class |
| $\mathrm{LCOM}$ | Lack of cohesion in methods |
| $\mathrm{MI}$ | Maintainability Index |
| $\mathcal{G}$ | Generative construction |
| $\mathcal{C}$ | Constraint set |

Notation is local to each model. Identical symbols do not imply identical types or meanings.

## 7. Complexity Metrics

### 7.1 Cyclomatic Complexity

For a control-flow graph:

$$
v(G)=e-n+2p
$$

For a single connected module:

$$
v(G)=e-n+2
$$

Under the conventional binary-decision graph model:

$$
v(G)=\pi+1
$$

Cyclomatic complexity measures independent control-flow paths under the specified graph construction.

It does not directly measure readability, correctness, or maintainability.

### 7.2 Halstead Metrics

Vocabulary:

$$
\eta=\eta_1+\eta_2
$$

Program length:

$$
N=N_1+N_2
$$

Estimated length:

$$
\hat N=\eta_1\log_2\eta_1+\eta_2\log_2\eta_2
$$

Volume:

$$
V_H=N\log_2\eta
$$

Difficulty:

$$
D_H=\frac{\eta_1}{2}\frac{N_2}{\eta_2}
$$

Effort:

$$
E_H=D_HV_H
$$

These metrics are heuristic measurements based on operator and operand counts.

They are not proofs of program quality or reliable predictions of development effort.

## 8. Maintainability

A common Maintainability Index family is:

$$
\mathrm{MI}=171-5.2\ln\bar V_H-0.23\overline{v(G)}-16.2\ln\overline{\mathrm{LOC}}+50\sin\sqrt{2.46\,\mathrm{CM}}
$$

Where:
- $\bar V_H$: Average Halstead volume
- $\overline{v(G)}$: Average cyclomatic complexity
- $\overline{\mathrm{LOC}}$: Average lines of code
- $\mathrm{CM}$: Comment ratio

Constants, normalization, scaling, and thresholds vary among implementations.

Maintainability Index is a proxy and should be interpreted alongside code review, test results, dependency structure, and change history.

## 9. Coupling and Cohesion

### 9.1 Information-Flow Complexity

Henry–Kafura model:

$$
C=L(\mathrm{fan\text{-}in}\cdot\mathrm{fan\text{-}out})^2
$$

Where:
- $L$: Module length or complexity measure
- $\mathrm{fan\text{-}in}$: Incoming information flow
- $\mathrm{fan\text{-}out}$: Outgoing information flow

### 9.2 Package Instability

$$
I=\frac{C_e}{C_a+C_e}
$$

Where the denominator is nonzero.

### 9.3 Package Abstractness

$$
A=\frac{N_A}{N_A+N_C}
$$

Where:
- $N_A$: Abstract classes or interfaces
- $N_C$: Concrete classes

### 9.4 Distance from the Main Sequence

$$
D=|A+I-1|
$$

These package metrics describe selected dependency relationships, not universal quality judgments.

### 9.5 Lack of Cohesion

Let $M_i$ denote method $i$, and let $I_i$ be the set of instance variables accessed by that method.

Define the sets of distinct method pairs:

$$
P = \{(i,j) \mid i < j,\ I_i \cap I_j = \varnothing\}
$$

$$
Q = \{(i,j) \mid i < j,\ I_i \cap I_j \neq \varnothing\}
$$

The Chidamber–Kemerer Lack of Cohesion in Methods (LCOM) metric is:

$$
\mathrm{LCOM} = \max(0, |P| - |Q|)
$$

Where:
- $P$: Method pairs sharing no instance variables.
- $Q$: Method pairs sharing at least one instance variable.
- $|P|, |Q|$: Cardinalities of the respective sets.

Higher LCOM may indicate weaker cohesion, but interpretation depends on class structure and the metric variant.

### 9.6 Weighted Methods per Class

$$
\mathrm{WMC} = \sum_{i=1}^{k} c_i
$$

Where:
- $k$: Number of methods in the class.
- $c_i$: Complexity measure assigned to method $i$.
- $\mathrm{WMC}$: Total weighted method complexity.

When each method has unit weight, $\mathrm{WMC}=k$. Alternatively, $c_i$ may represent cyclomatic complexity.

## 10. Testing and Verification

### Testing Principles

Tests should be:
- Readable
- Repeatable
- Independent where practical
- Focused on observable behavior
- Designed around explicit requirements
- Capable of detecting regressions

One assertion per test is a possible style preference, not a universal requirement.

### Basis-Path Testing

Cyclomatic complexity gives the dimension of a basis of independent paths under the selected control-flow graph model.

$$
B_{\mathrm{paths}}=v(G)
$$

This does not establish a universal minimum test count for all coverage criteria.

### Defect Density

$$
\mathrm{DD}=\frac{N_{\mathrm{defects}}}{\mathrm{KLOC}}
$$

Where:
- $N_{\mathrm{defects}}$: Defined defect count
- $\mathrm{KLOC}$: Thousands of lines of code

Defect density depends on the counting convention, testing process, and codebase context.

## 11. Runtime and Optimization

### Asymptotic Complexity

$$
T(n)\in\Theta(f(n))
$$

Where:
- $T(n)$: Runtime cost
- $n$: Input size
- $f(n)$: Asymptotic growth function

### Amdahl's Law

$$
\mathrm{Speedup}=\frac{1}{(1-P)+P/S}
$$

Where:
- $P$: Fraction of runtime affected by optimization
- $S$: Speedup of the optimized portion

Optimization should be guided by measurement and requirements rather than speculation.

## 12. Generative Programming

Generators produce admissible values, states, or transformations.

A general schema is:

$$
x_{n+1}\in\mathcal{G}(x_n,\mathcal{C}_n)
$$

Where:
- $x_n$: Current configuration
- $\mathcal{G}$: Generator
- $\mathcal{C}_n$: Active constraints
- $x_{n+1}$: Generated admissible successor

The inclusion permits multiple admissible successors.

### Generative Design Principles

- Define admissible inputs and outputs.
- Specify constraints explicitly.
- Distinguish generation from evaluation.
- Preserve invariants where required.
- Make side effects inspectable.
- Document failure and boundary conditions.
- Test generated behavior across representative cases.

Generative semantics must be established before evaluating or verifying a construction.

## 13. Programming Quality Map

```text
Understandability
  -> Naming
  -> Readability
  -> Explicit dependencies
  -> Documentation

Maintainability
  -> Cohesion
  -> Controlled coupling
  -> Modularity
  -> Tests
  -> Refactoring

Correctness
  -> Requirements
  -> Types
  -> Constraints
  -> Invariants
  -> Verification

Performance
  -> Measurement
  -> Complexity analysis
  -> Bottleneck identification
  -> Optimization

Generative programming
  -> State
  -> Constraints
  -> Generator
  -> Admissible successors
  -> Evaluation
```

## 14. Common Code Smells

| Smell | Possible Indicators |
|---|---|
| Rigidity | High dependency impact, difficult changes |
| Fragility | Regressions following small modifications |
| Immobility | Strong environmental or component dependencies |
| Needless complexity | High branching, unnecessary abstractions |
| Needless repetition | Duplicated knowledge or logic |
| Opacity | Unclear names, long functions, hidden assumptions |

Metrics can support investigation but cannot independently establish these conditions.

## 15. Classifications

| Classification | State | Cross-link |
|---|---|---|
| 005 | Programming, programs, and data |  |
| 004 Computing | Independent computing collection | Cross-reference |
| Primary 005 Programming | Main programming index | Cross-reference |
| Relational declarations | Specialized research | Cross-reference generative programming |

1. Preserve this directory as a general programming reference.
2. Maintain the primary `005 Programming/` directory separately.
3. Link to 004 Computing for hardware and system architecture.

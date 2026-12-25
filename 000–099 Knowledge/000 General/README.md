# 000–006 Computer Science, Information & General Works

**Dewey Decimal Classification:** 000–006  
**Domain:** 000–099 Knowledge  
**Repository:** JDRedding/Domain-papers  
**Scope:** Knowledge theory, systems, computing, programming, information representation, data processing, knowledge systems, artificial intelligence, and meta-writing.

The collection catalogs knowledge systems, computational structures, historical artifacts, mathematical constructions, and proposed relational models without assuming that every representation describes an identical underlying structure.

## 1. Introduction

Computer science investigates computation, algorithms, data structures, programming languages, information representation, and computational systems.

Information science examines how information is organized, represented, retrieved, interpreted, and communicated. Knowledge systems connect these disciplines by organizing information for reasoning, decision-making, learning, and problem-solving.

Meta-writing documents the construction, assumptions, limitations, and interpretation of these processes.

**Organizing principle:**

```text
Data -> Representation -> Processing -> Information
     -> Interpretation -> Knowledge -> Application
     -> Reflection -> New distinctions
```

Processing does not automatically produce meaning, nor does information automatically constitute knowledge. Interpretation depends on context, conventions, relationships, and evidence.

## 2. Dewey Classification

| Number | Heading |
|---|---|
| 000 | Computer science, information & general works |
| 001 | Knowledge |
| 002 | The book |
| 003 | Systems |
| 004 | Data processing & computer science |
| 005 | Computer programming, programs & data |
| 006 | Special computer methods |
| 007–009 | Unassigned |

Repository-specific subdivisions must be distinguished from official Dewey assignments.

## 3. Categorized Directory Index

### 000 General

**Directory:** `000 General/`

General works, knowledge theory, information systems, computing, and foundational computational concepts.

### 000.01 Knowledge Theory

**Directory:** `000.01 Knowledge Theory/`

Knowledge, evidence, interpretation, representation, and epistemological structures.

### 001 Knowledge and Paranormal Research

**Directory:** `001 Paranormal/`

Repository-specific organization for paranormal subjects and related investigations.

**Classification note:** Standard DDC 001 concerns knowledge. The paranormal designation is a local organizational choice.

### 002 The Book and Meta-Writing

**Directory:** `002 The book (meta-writings)/`

Books, nonlinear digital texts, hypertext, publishing structures, and writing about document construction.

### 003 Systems

**Directory:** `003 Systems/`

General systems theory, relational models, system organization, interactions, and structural representations.

### 004 Computing

**Directory:** `004 Computing/`

Computer architecture, computational systems, hardware, data processing, and computing history, including experimental systems research.

### 005 Programming, Programs, and Data

**Directory:** `005 Programming, programs, data/`

General programming references, algorithms, software development, data structures, executable constructions, and computational analysis.

**Primary programming collection:** `000–099 Knowledge/005 Programming/`

The primary collection maintains the broader programming, compiler, verification, security, and generative reconstruction index. Both directories remain separate and cross-referenced.

### 006 Special Computer Methods

**Directory:** `006 Special Computer Methods/`

Specialized computational methods, artificial intelligence, and related research.

### 006.74 Knowledge Graphs

**Directory:** `006.74 Knowledge Graphs/`

Knowledge representation, graph structures, semantic relationships, linked data, and computational knowledge organization.

The exact decimal assignment requires verification against the adopted DDC edition.

### General Reference Documents

- `* 000–006 Computer science, information & general works.md`
- `*001 Things You'll Hear About.md`
- `*Information Table.md`
- `000–999 Cross-Domain Lattice.md`
- `000–999 UML DIAGRAM`
- `000–999 UML PACKAGE HIERARCHY`

These documents provide classification references, conceptual indexes, system representations, and cross-domain structures.

## 4. Fundamental Information Types

- **Data:** Recorded symbols, measurements, values, or observations.
- **Information:** Data interpreted within a defined context.
- **Knowledge:** Information integrated with justified claims, relationships, experience, or usable understanding.
- **Metadata:** Information describing another artifact or dataset.
- **Identifier:** Reference distinguishing an entity.
- **Relation:** Association among elements or configurations.
- **Graph:** Vertices connected by specified edges.
- **Function:** Mapping between defined domains and codomains.
- **Generator:** Construction producing admissible objects, states, relations, or transformations.
- **Algorithm:** Finite, specified computational procedure.
- **Program:** Executable representation of computational instructions.
- **State:** Configuration of a computational or informational system.
- **Invariant:** Property preserved under specified transformations.
- **Constraint:** Condition restricting admissible configurations.
- **Projection:** Representation retaining selected information.
- **Observable:** Quantity or property available through a defined observation procedure.
- **Residual:** Information not preserved or explained by a selected representation.
- **Artifact:** Document, program, record, model, or generated construction.
- **Provenance:** Recorded origin and transformation history of an artifact.

## 5. Shared Notation

| Symbol | Definition |
|---|---|
| $X,Y$ | Sets, spaces, or domains |
| $x,y$ | Elements, records, or states |
| $D$ | Dataset or data domain |
| $I$ | Information quantity |
| $K$ | Knowledge representation |
| $R$ | Relation |
| $R^+$ | Transitive closure |
| $R^*$ | Reflexive-transitive closure |
| $G=(V,E)$ | Graph with vertices and edges |
| $f:X\to Y$ | Function |
| $\mathcal{G}$ | Generative construction |
| $\mathcal{C}$ | Constraint set |
| $\sim$ | Equivalence relation |
| $X/{\sim}$ | Quotient structure |
| $P(x)$ | Probability of $x$ |
| $H(X)$ | Entropy of random variable $X$ |
| $M$ | Model or representation |
| $\Pi$ | Projection |
| $\epsilon$ | Residual or error |
| $\Gamma$ | RDG refinement/coarse-graining generator |
| $Q_{\mathrm{RDG}}$ | RDG admissibility mechanism |
| $\Xi$ | Signature transformation/admission construction |

Symbols are context-dependent. Identical notation does not imply identical mathematical types or meanings.

## 6. Information Representation

### 6.1 Binary Encoding

Digital information is commonly represented through binary sequences.

$$
b_i\in\{0,1\}
$$

An unsigned $n$-bit integer is represented by:

$$
N=\sum_{i=0}^{n-1}b_i2^i
$$

Where:
- $b_i$: Binary digit.
- $n$: Number of bits.
- $N$: Encoded unsigned integer.

Character encodings, images, audio, and structured data require additional representation conventions.

### 6.2 Data Structures

Common computational structures include:
- Arrays and linked lists
- Trees and graphs
- Hash tables
- Queues and stacks
- Relational tables

Each structure establishes relationships among stored elements and affects computational costs.

### 6.3 Relations and Graphs

Binary relation:

$$
R\subseteq X\times X
$$

Directed graph:

$$
G=(V,E),\qquad E\subseteq V\times V
$$

Transitive closure:

$$
R^+=\bigcup_{n=1}^{\infty}R^n
$$

Reflexive-transitive closure:

$$
R^*=\operatorname{Id}_X\cup R^+
$$

Where $\operatorname{Id}_X$ is the identity relation on $X$.

## 7. Information Theory

### 7.1 Self-Information

$$
I(x)=-\log_2P(x),\qquad P(x)>0
$$

### 7.2 Shannon Entropy

$$
H(X)=-\sum_xP(x)\log_2P(x)
$$

Using the convention $0\log_2 0=0$.

### 7.3 Conditional Entropy

$$
H(X\mid Y)=H(X,Y)-H(Y)
$$

### 7.4 Mutual Information

$$
I(X;Y)=H(X)+H(Y)-H(X,Y)
$$

Where $X,Y$ are discrete random variables with well-defined probability distributions.

Shannon information quantifies uncertainty and statistical dependence. It does not independently establish semantic meaning or factual truth.

## 8. Data Processing

### 8.1 Processing Pipeline

```text
Raw data
  -> Collection
  -> Preparation
  -> Validation
  -> Encoding
  -> Processing
  -> Output
  -> Storage
  -> Retrieval
  -> Interpretation
```

The pipeline is iterative; validation and correction may occur at multiple stages.

### 8.2 Processing Methods

- **Manual:** Human sorting, calculation, and recording.
- **Mechanical:** Physical calculating and tabulating devices.
- **Batch:** Processing grouped transactions or records.
- **Real-time:** Processing within specified response deadlines.
- **Transactional:** Database operations with consistency requirements.
- **Distributed:** Processing across computational nodes.
- **Automated:** Execution with limited direct human intervention.

### 8.3 Programming Applications

Programming supports:
- Data cleaning, normalization, and integration.
- Searching, sorting, filtering, and classification.
- Statistical analysis and numerical computation.
- Machine learning and visualization.
- Database operations.
- System monitoring and automation.

Common tools include Python, R, SQL, Java, JavaScript, spreadsheets, and cloud computing platforms.

## 9. Knowledge Systems

Knowledge systems organize and apply information to support reasoning, decision-making, learning, and problem-solving.

### Core Components

- **Knowledge base:** Facts, rules, documents, models, and relationships.
- **Reasoning mechanism:** Procedures for inference, comparison, and evaluation.
- **Acquisition mechanism:** Methods for incorporating information.
- **Interface:** Querying, inspection, and updating.
- **Maintenance:** Revision, validation, and provenance tracking.

### System Types

- Expert systems
- Decision-support systems
- Knowledge-management systems
- Knowledge graphs
- Intelligent and AI-assisted systems
- Learning and educational systems

### Knowledge Processing

```text
Evidence and source artifacts
  -> Identification
  -> Representation
  -> Classification
  -> Relational indexing
  -> Retrieval
  -> Reasoning
  -> Evaluation
  -> Application
  -> Revision
```

Evidence, inference, and interpretation remain distinct stages.

## 10. Core Computer Science Domains

- **Algorithms and Data Structures:** Computation, searching, sorting, storage, and complexity.
- **Programming and Software Engineering:** Languages, design, testing, debugging, version control, and maintenance.
- **Computer Architecture:** Processors, memory, instruction systems, and hardware interfaces.
- **Operating Systems and Databases:** Resource management, persistence, concurrency, storage, and querying.
- **Networking:** Protocols, packets, addressing, routing, and distributed communication.
- **Artificial Intelligence:** Machine learning, knowledge representation, language processing, search, and reasoning.
- **Cybersecurity:** Confidentiality, integrity, availability, authentication, authorization, and secure design.
- **Theoretical Computer Science:** Computability, formal languages, automata, algorithms, and complexity.

## 11. Meta-Writing

Meta-writing examines its own construction, assumptions, methods, purpose, or interpretation.

In computing and information science, it includes:
- README documentation
- Design rationale
- Program comments
- Technical specifications
- Research methods and experiment logs
- Reflective educational writing
- Documentation of assumptions and limitations

### Meta-Writing Pipeline

```text
Artifact
  -> Construction history
  -> Documentation
  -> Assumptions
  -> Design rationale
  -> Interpretation
  -> Critical review
  -> Revision
```

Meta-writing makes an artifact's contents, construction, representational choices, and unresolved questions inspectable.

### Educational Applications

- Writing to Learn (WTL)
- Writing in the Disciplines (WID)
- Reflective technical journals
- Design documentation
- Research reports
- Code explanation and review

## 12. Relational-Generative Research

The repository includes proposed RDG-MFE-Q constructions investigating relational dynamics, admissibility, generated structures, and representation.

### 12.1 Generative Principle

Within the proposed framework:
- Distinctions and relations are foundational.
- Generators produce admissible configurations and transformations.
- Representations preserve selected aspects of generated structures.
- Projection and reconstruction may introduce residual information.
- Admissibility and interpretation remain distinct from formal execution.

### 12.2 General Generative Schema

$$
x_{n+1}\in\mathcal{G}(x_n,\mathcal{C}_n)
$$

Where:
- $x_n$: Current configuration.
- $\mathcal{G}$: Generative construction.
- $\mathcal{C}_n$: Active constraints.
- $x_{n+1}$: Generated admissible successor.

The inclusion permits multiple admissible successors.

This is a general mathematical construction, not a universal empirical law.

### 12.3 SID/PED Construction

**SID:**
- S: Structural invariants.
- I: Relational couplings.
- D: Shared generative/reconstruction kernel.

**PED:**
- P: Influence parameters.
- E: Evaluated invariants.
- D: Shared generative/reconstruction kernel.

Shared-kernel condition:

$$
D_{\mathrm{SID}}=D_{\mathrm{PED}}
$$

Q chooses, filters, holds, and seals admissible projections.

Gamma governs refinement, coarse-graining, and horizon-dependent re-stabilization.

### 12.4 Research Pipeline

```text
Source artifact
  -> Structural extraction
  -> Relational representation
  -> RDGA
  -> SID
  -> PED
  -> Q admissibility
  -> Gamma refinement
  -> MFE dynamics
  -> Generated projections
  -> Reconstruction
  -> Comparison
  -> Revision
```

This is a proposed research architecture. Exact reconstruction, preservation of meaning, and empirical correspondence require separate demonstrations.

## 13. Cross-Domain Connection Map

```text
Knowledge theory
  -> Epistemology
  -> Evidence
  -> Interpretation
  -> Scientific methodology

Systems
  -> Relations
  -> Interactions
  -> Constraints
  -> Dynamical models

Computing
  -> Hardware
  -> Architecture
  -> Data processing
  -> Networks

Programming
  -> Algorithms
  -> Data structures
  -> Executable models
  -> Software systems

Knowledge graphs
  -> Entities
  -> Relations
  -> Metadata
  -> Semantic representation

Artificial intelligence
  -> Search
  -> Learning
  -> Reasoning
  -> Decision support

Meta-writing
  -> Documentation
  -> Design rationale
  -> Interpretation
  -> Critical review

Cross-domain lattice
  -> Classification
  -> Structural comparison
  -> Relational mapping
  -> Knowledge navigation
```

These connections identify research relationships, not automatic mathematical or semantic equivalences.

## 14. Cross-Disciplinary Index

```text
000 Knowledge and Computing
  001 Knowledge
  002 The Book
  003 Systems
  004 Computing
  005 Programming
  006 Special Computer Methods
  006.3 Artificial Intelligence

020 Library and Information Science
  -> Classification
  -> Metadata
  -> Retrieval

100 Philosophy
  -> Epistemology
  -> Logic
  -> Interpretation

300 Social Sciences
  -> Communication
  -> Organizations
  -> Information systems

500 Natural Sciences
  -> Scientific methodology
  -> Mathematics
  -> Empirical research

600 Technology
  -> Applied computing
  -> Engineering
  -> Information technology

900 History
  -> Computing history
  -> Historical records
  -> Source criticism
```

## 15. Research Interpretation

The collection supports four complementary investigative approaches.

**Historical:** Recover computing artifacts, terminology, technical practices, provenance, and changes in interpretation.

**Structural:** Identify data types, relations, constraints, dependencies, and computational representations.

**Generative:** Investigate how computational and mathematical generators produce admissible structures and transformations.

**Critical:** Evaluate claims against source artifacts, formal assumptions, interpretive conventions, and available evidence.

Formal verification, semantic preservation, and empirical validation are distinct requirements.

## 16. Cataloging Principle

```text
Take Note
  -> Catalog
  -> Compare
  -> Cross-reference
  -> Extract Structure
  -> Interpret
  -> Verify
  -> Revise
```

- **Classification:** Identifies the primary subject.
- **Metadata:** Describes the source artifact.
- **Cross-references:** Preserve relationships across domains.
- **Generators:** Produce admissible structures and transformations.
- **Invariants:** Identify preserved properties.
- **Provenance:** Records origin and transformation history.
- **Verification:** Tests formal claims under stated assumptions.
- **Interpretation:** Connects representations to intended meaning.
- **Revision:** Incorporates evidence while preserving historical context.

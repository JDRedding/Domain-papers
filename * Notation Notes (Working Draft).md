# Notation Notes (Working Draft)

## Purpose

This document records working notation conventions. It is a development reference, not a formal standard. The goal is to:

- reduce terminology drift
- preserve semantic meaning
- support cross-domain translation
- provide compact symbolic forms
- document notation choices
- support future revision

Nothing here is fixed. All notation remains subject to refinement. Notation functions as a semantic bytecode.

```text
Artifact
    ↓
Notation
    ↓
Analysis
    ↓
Representation
```

The notation serves the concept. The concept does not serve the notation.

---

# Core Philosophy

Notation is a translation layer.

```text
Artifact
    ↓
Notation (Bytecode)
    ↓
Analysis
    ↓
Representation
```

Notation is not the theory. Notation is the intermediate representation used to move between:

- concepts
- documents
- domains
- mathematical structures

---

# Working Notes Principle

Notation notes may contain:

- candidate notation
- historical notation
- translation notes
- change notes
- unresolved questions
- alternative spellings
- alternative symbols
- future revisions

Notation notes are development tools.

They preserve reasoning while ideas evolve.

They are not necessarily part of the final document.

---

# Working Rule

Use as much notation as needed.

Use as little notation as possible.

Prefer:

```text
defined
readable
consistent
```

over:

```text
dense
clever
unexplained
```

---

# Fundamental Principle

Meaning comes first.

```text
Meaning
    ↓
Notation
    ↓
Analysis
```

not

```text
Notation
    ↓
Guess Meaning
```

---

# Types

## Object Type

Represents a thing.

Examples:

```text
Voltage
Electric
Tensor
Relation
Geometry
Field
```

---

## Qualified Object Type

Represents an object specialized by context.

General form:

```text
Object_Qualifier
```

Examples:

```text
Voltage_field
Electric_field
Tensor_index
Relational_geometry
```

Compressed:

```text
V_f
E_f
R_g
```

---

## Mode Type

Represents a state, mode, operation, perspective, or context.

General form:

```text
Object^Mode
```

Examples:

```text
V_f^DC
V_f^AC

E_f^DC
E_f^AC

V_f^electromotive

X_tensor^index
```

Interpretation:

```text
same object
different context
```

---

# Variables

Examples:

```text
X
Y
Z

R
S
T

G
M
Q
Γ
```

Variable meanings are local to each document and should be defined before use.

---

# Long Form → Semantic Form → Compact Form

Examples:

```text
Relational_Dynamic_Geometry
    ↓
R_G^D
    ↓
RDG
```

```text
Electric_Field
    ↓
E_field
    ↓
E_f
```

```text
Voltage_Field
    ↓
V_field
    ↓
V_f
```

```text
Tensor_Index
    ↓
X_tensor^index
    ↓
X^μ
```

---

# Underscore (_) Rules

General purpose:

```text
qualification
typing
attachment
specialization
```

Pattern:

```text
noun_qualifier
```

Examples:

```text
Voltage_field

Electric_field

Relational_geometry

Christian_iconography

Bible_scripture
```

Interpretation:

```text
base object
+
type/context
```

---

# Caret (^) Rules

General purpose:

```text
mode
state
operation
view
perspective
context
```

Pattern:

```text
object^modifier
```

Examples:

```text
V_f^DC

V_f^AC

E_f^DC

E_f^AC

V_f^electromotive

X_tensor^index
```

Interpretation:

```text
same object
different mode
```

---

# Parentheses ()

Use standard mathematical precedence.

Examples:

```text
Ξ(X)

f(g(x))

T(M(v))
```

Purpose:

```text
evaluation
application
grouping
```

---

# Brackets []

Reserved for:

```text
indexing
selection
projection
```

Examples:

```text
X[i]

T[i,j]
```

No fixed global rule.

---

# Braces {}

Reserved for:

```text
collections
sets
groupings
```

Examples:

```text
{A,B,C}

{E_f,V_f}
```

No fixed global rule.

---

# Standard Notation Principle

If established notation already exists:

```text
define it
use it
```

Examples:

```text
X^μ

Γ

Aut(G)

⊗

∩

∪

∘
```

Expanded notation may be used during introduction:

```text
X_tensor^index = X^μ
```

After introduction:

```text
use X^μ
```

There is no requirement to replace standard notation.

---

# Bytecode Principle

Different domains often describe the same concept using different language.

Example:

```text
Electromotive Force
Electrical Tension
Voltage Potential
```

may normalize to:

```text
V_f
```

Example:

```text
Current
Electrical Flow
Ampere
```

may normalize to:

```text
E_f
```

Additional specialization:

```text
V_f^DC

V_f^AC

E_f^DC

E_f^AC

V_f^electromotive
```

Notation provides a stable representation when language changes across:

- patents
- textbooks
- scientific eras
- disciplines
- historical artifacts

---

# Documentation Principle

1. Define symbols.
2. Provide notation tables.
3. Show semantic expansion when useful.
4. Introduce compact notation.
5. Use compact notation consistently.

Readers should never be required to guess meaning.

---





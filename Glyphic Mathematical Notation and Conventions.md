# Glyphic Mathematical Notation and Conventions

## A.1. Purpose

This appendix defines a reusable glyphic notation system for mathematical archaeology, historical mathematics, and relational analysis.

The notation provides compact identifiers for mathematical relationships extracted from historical, textual, architectural, scientific, and symbolic artifacts.

Its objectives are:

1. Reduce repetitive mathematical descriptions.
2. Preserve the identity of source artifacts.
3. Distinguish mathematical fields from specific relationships.
4. Minimize notational collisions.
5. Preserve reconstructibility from abbreviated expressions.
6. Maintain independence between historical evidence and mathematical interpretation.
7. Support comparison across different historical and mathematical traditions.
8. Permit alternative notation without changing the underlying mathematics.

The notation is a proposed modern convention, not a claim that the historical subjects used these mathematical symbols.

## A.2. General Notational Structure

The general form is:

$$
\mathcal{G}[\mathcal{A}]_{\mathcal{R}}^{\mathcal{F}}
$$

Where:

- $\mathcal{G}$ = Glyph identifying the mathematical family.
- $\mathcal{A}$ = Source artifact or mathematical construct.
- $\mathcal{F}$ = Mathematical field or domain.
- $\mathcal{R}$ = Specific mathematical relationship.

ASCII-stable representation:

```text
Glyph[Artifact]_Relationship^Field
```

### Reading Convention

The notation is read in the following order:

1. Base glyph.
2. Artifact identifier.
3. Superscript.
4. Subscript.

Thus:

```text
Glyph[Artifact]_Relationship^Field
```

is read as:

```text
Family -> Artifact -> Field -> Relationship
```

The reading order is a declared convention of this notation system.

It does not imply that conventional mathematical notation universally follows this order.

## A.3. Glyph Selection Principles

Glyphs should be selected according to the following preferences.

### Historical Association

Prefer symbols with documented historical associations to the subject under investigation.

### Quantitative Prevalence

Where sufficient evidence exists, prefer symbols demonstrably prevalent within the relevant historical corpus.

### Qualitative Recognition

Where quantitative evidence is unavailable, evaluate:

- Historical prominence.
- Continuity of association.
- Cultural recognition.
- Contextual relevance.
- Distinctiveness.
- Availability in modern character encodings.

### Collision Minimization

Prefer symbols that minimize ambiguity with established mathematical notation.

Collision avoidance is a preference, not an absolute requirement.

### Explicit Declaration

Every selected glyph must be defined within the paper or its accompanying notation reference.

### Nonexclusive Usage

The notation does not assert ownership over historical symbols or require adoption by other researchers.

## A.4. Solomonic Glyph Assignment

The hexagram is assigned as the identifying glyph for the Solomonic mathematical family.

$$
\text{✡} \coloneqq \text{Solomonic Mathematical Family}
$$

Unicode:

```text
✡ = U+2721
```

The hexagram is historically associated with Solomon through later symbolic traditions.

Its adoption here does not imply that Solomon or the biblical authors employed the hexagram as mathematical notation.

## A.5. Artifact Identification

Square brackets identify the artifact or construct being examined.

General form:

```text
Glyph[Artifact]
```

Examples:

```text
✡[Temple]
✡[Temple.Dimensions]
✡[Temple.Pillars]
✡[Temple.Furnishings]
```

The period separates an artifact identifier from a more specific component.

These identifiers are descriptive labels, not claims about historical terminology.

## A.6. Mathematical Classification

Superscripts identify mathematical fields.

Subscripts identify relationships within those fields.

Examples:

```text
✡[Temple.Dimensions]_Ratio^Geometry

✡[Temple.Dimensions]_Mean^Harmonics

✡[Temple.Dimensions]_PF^NumberTheory

✡[Temple.Dimensions]_Residue^ModularArithmetic
```

These expressions are read as:

```text
Solomonic Temple Dimensions Geometry Ratio

Solomonic Temple Dimensions Harmonics Mean

Solomonic Temple Dimensions Number Theory
Prime Factorization

Solomonic Temple Dimensions Modular Arithmetic
Residue
```

## A.7. Local Abbreviation

A complete identifier may be abbreviated after its scope has been declared.

The definitional operator is:

$$
\coloneqq
$$

Meaning:

```text
:=  Is defined as
```

Example:

$$
\text{✡}_{R}^{G}
\coloneqq
\text{✡}[\mathrm{Temple.Dimensions}]_{\mathrm{Ratio}}^{\mathrm{Geometry}}
$$

Where:

```text
R = Ratio
G = Geometry
```

Subsequent expressions may use:

$$
\text{✡}_{R}^{G}=6:2:3
$$

The abbreviated expression inherits its artifact context from the declared local scope.

An abbreviation must be redefined when its scope changes.

## A.8. Source Attribution

Mathematical notation and source attribution are maintained separately.

For the present study:

```text
Artifact: Temple.Dimensions

Primary textual source: 1 Kings 6:2

Length: 60 cubits
Width: 20 cubits
Height: 30 cubits

Normalized dimensions:

L:W:H = 6:2:3
```

The textual measurements constitute the source data.

The normalized ratios and mathematical identities are derived from those measurements.

The glyph provides a modern classification identifier.

## A.9. Mathematical Field Registry

The following abbreviations are available for local use.

| Field | Abbreviation |
|---|---|
| Geometry | GEO |
| Number Theory | NT |
| Harmonic Mathematics | HM |
| Modular Arithmetic | MOD |
| Algebra | ALG |
| Arithmetic | AR |
| Topology | TOP |
| Combinatorics | COMB |
| Graph Theory | GT |
| Measurement Theory | MT |

These abbreviations are local conventions.

They are not asserted to be universally standardized mathematical symbols.

## A.10. Relationship Registry

| Relationship | Abbreviation |
|---|---|
| Ratio | R |
| Prime Factorization | PF |
| Harmonic Mean | Mean |
| Harmonic Progression | HP |
| Multiplication | Product |
| Reciprocal Identity | Rec |
| Perfect Number | Perfect |
| Factorial | Fact |
| Triangular Number | Tri |
| Modular Residue | Residue |
| Prime Residue Condition | Prime |
| Dimensional Proportion | DP |

The registry may be extended as additional mathematical structures are extracted.

## A.11. Solomonic Geometry

Source dimensions:

$$
L=60,\qquad W=20,\qquad H=30
$$

Normalized ratio:

$$
L:W:H=6:2:3
$$

Local notation:

$$
\text{✡}_{R}^{G}=6:2:3
$$

Individual relationships:

$$
\frac{L}{W}=3
$$

$$
\frac{H}{W}=\frac32
$$

$$
\frac{L}{H}=2
$$

Relational identity:

$$
\frac{L}{W}
=
\frac{L}{H}\frac{H}{W}
$$

## A.12. Solomonic Harmonics

The harmonic mean of two positive quantities is:

$$
HM(a,b)=\frac{2ab}{a+b}
$$

For the temple dimensions:

$$
HM(60,20)=30
$$

Therefore:

$$
H=HM(L,W)
$$

Normalized:

$$
HM(2,6)=3
$$

The ordered dimensions:

$$
(W,H,L)=(20,30,60)
$$

form a harmonic progression because their reciprocals form an arithmetic progression.

## A.13. Solomonic Number Theory

Prime factorization:

$$
6=2\times3
$$

Perfect number identity:

$$
6=1+2+3
$$

Factorial identity:

$$
6=3!
$$

Triangular number identity:

$$
6=\frac{3(3+1)}2
$$

Reciprocal unity:

$$
\frac16+\frac13+\frac12=1
$$

Egyptian fraction identity:

$$
\frac12=\frac13+\frac16
$$

These are established mathematical identities involving the normalized dimensions.

They do not independently establish historical design intention.

## A.14. Solomonic Modular Arithmetic

The modulus is:

$$
m=6
$$

Residue classes:

$$
\mathbb{Z}/6\mathbb{Z}
$$

For every prime $p>3$:

$$
p\equiv1\pmod6
$$

or:

$$
p\equiv5\pmod6
$$

Equivalently:

$$
p\equiv\pm1\pmod6
$$

This is a necessary condition for primality, not a sufficient condition.

## A.15. Hexagram Geometry

The regular hexagram may be represented by the star-polygon notation:

$$
\{6/2\}
$$

It consists of two overlapping equilateral triangles.

The construction contains six outer points.

The numerical identity:

$$
6=2\times3
$$

provides a mathematical correspondence between the construction counts and the normalized temple dimensions.

This correspondence does not establish that the hexagram was used in the temple's original design.

## A.16. Historical and Mathematical Separation

The following categories must remain distinct:

1. Source measurements.
2. Mathematical extraction.
3. Derived mathematical identities.
4. Historical symbolic associations.
5. Modern notational assignments.
6. Interpretive hypotheses.

Mathematical validity does not establish historical intention.

Historical symbolic association does not establish mathematical equivalence.

A modern glyph assignment does not imply ancient usage.

## A.17. Notational Scope and Collision Management

Glyph assignments should remain stable within a declared mathematical namespace.

Different mathematical families should preferably use distinct glyphs.

Where collisions are unavoidable, the paper must provide explicit definitions and scope boundaries.

Local abbreviations may be reused only when their meanings are unambiguous within the relevant scope.

The same glyph may appear in other mathematical literature with different meanings.

Such external usage does not invalidate the present convention.

## A.18. Reconstructibility

Every abbreviated mathematical expression should be reconstructible from:

1. The glyph registry.
2. The artifact registry.
3. The field registry.
4. The relationship registry.
5. The local abbreviation declarations.
6. The source attribution record.

A reader should be able to recover the complete mathematical classification without relying on unstated assumptions.

## A.19. Extension to Other Historical Subjects

The general structure remains:

$$
\mathcal{G}[\mathcal{A}]_{\mathcal{R}}^{\mathcal{F}}
$$

The glyph may change according to the historical subject.

The artifact identifier changes according to the source.

The mathematical field and relationship retain their defined roles.

Future studies may introduce additional glyphs without modifying the underlying classification structure.

## A.20. Adoption and Interoperability

This notation is offered as an optional mathematical convention.

Researchers may:

- Use the complete notation.
- Use locally abbreviated forms.
- Translate expressions into conventional mathematical notation.
- Replace the identifying glyph.
- Omit the glyph and retain the underlying equations.

The mathematical relationships remain independent of the selected symbolic representation.

The purpose of the notation is compression, classification, and clarity, not exclusive control over mathematical expression.

## A.21. Summary

The proposed glyphic notation follows:

$$
\boxed{
\mathcal{G}[\mathcal{A}]_{\mathcal{R}}^{\mathcal{F}}
}
$$

Its reading order is:

```text
Glyph -> Artifact -> Field -> Relationship
```

Its principal commitments are:

1. Historical grounding.
2. Explicit mathematical definitions.
3. Collision minimization.
4. Independent source attribution.
5. Local abbreviation.
6. Reconstructibility.
7. Extensibility.
8. Voluntary adoption.

The notation provides a compact symbolic reference to mathematical structures while preserving the distinction between source artifacts, mathematical relationships, and historical interpretations.

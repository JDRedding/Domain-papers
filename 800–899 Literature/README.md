# 800–899 Literature
- Format: Markdown (.md)
- Primary directory: 800–899 Literature

Literature collection within [Domain-papers](https://github.com/JDRedding/Domain-papers/tree/main), organized by literary classification, language, tradition, genre, and reference material. The 800–899 Literature directory contains Markdown documents covering literary works, rhetoric, quotations, literary traditions, and thematic collections.

## Directory Structure
```
800–899 Literature/
├── 800 Literature rhetoric/
├── 808.8x Quotations Index/
├── 810 American literature/
├── 820 English literatures/
├── 830 Germanic literatures/
├── 840 Romance language literatures/
├── 850 Italian related literatures/
├── 860 Spanish and Portuguese Literatures/
├── 880 Classical literatures/
├── * Big Sci-Fi Literature.md
├── * Relational literature.md
└── *800–899 Literature Folders.md
```

## Classifications
The directory follows a numeric literary classification structure with additional thematic collections. Category descriptions and metadata conventions are intended as organizational guidance.

| Code | Category | Scope |
|---|---|---|
| 800 | Literature and rhetoric | Literary studies, rhetoric, criticism |
| 808.8x | Quotations Index | Literary quotations and excerpts |
| 810 | American literature | American literary works |
| 820 | English literatures | English-language literary traditions |
| 830 | Germanic literatures | Germanic-language literary works |
| 840 | Romance language literatures | Romance-language literary traditions |
| 850 | Italian related literatures | Italian literary works and related traditions |
| 860 | Spanish and Portuguese literatures | Spanish- and Portuguese-language works |
| 880 | Classical literatures | Classical literary traditions |

## Fundamentals
- Literature: Written or recorded works studied for artistic, cultural, intellectual, or historical significance.
- Rhetoric: The study and practice of effective communication and persuasion.
- Genre: A category of literature defined by shared forms, conventions, or themes.
- Poetry: Literary expression emphasizing language, rhythm, imagery, and form.
- Prose: Language organized in sentences and paragraphs rather than verse.
- Fiction: Narrative literature involving imagined characters, events, or settings.
- Nonfiction: Writing presenting factual, analytical, historical, or interpretive material.
- Literary criticism: Analysis and interpretation of literary works.
- Quotation: A reproduced passage attributed to an original source.
- Literary tradition: A body of works connected by language, culture, history, or form.
- Comparative literature: Study of literature across languages, cultures, and traditions.
- Science fiction: Speculative literature exploring scientific, technological, or imagined possibilities.

## Types and Variables
| Term | Definition |
|---|---|
| Classification code | Numeric identifier for a literary category |
| Category | Broad organizational grouping |
| Subcategory | More specific classification within a category |
| Author | Creator of a literary work |
| Title | Name of a work or document |
| Language | Language associated with the work |
| Genre | Literary form or thematic classification |
| Period | Historical era associated with a work |
| Source | Original publication or reference |
| Citation | Information identifying a source |
| Theme | Central subject or recurring idea |
| Collection | Group of related documents or works |
| Index | Organized reference for locating material |

## Special Collections
- Big Sci-Fi Literature: Thematic science-fiction collection.
- Relational literature: Thematic literary collection.
- Literature Folders: Directory organization reference.

## Organization Principles
1. Group works by their most relevant literary classification.
2. Preserve existing directory names and numeric prefixes.
3. Use descriptive Markdown filenames.
4. Maintain consistent author and title references.
5. Distinguish primary works from commentary and quotations.
6. Record source information when available.
7. Cross-reference works spanning multiple classifications.
8. Avoid unnecessary duplicate documents.

## Document Metadata

These fields are recommended metadata conventions, not required repository variables.
```
title: Work title
author: Author name
classification: 800–899
language: Original language
genre: Literary genre
period: Historical period
source: Publication or reference
themes: Major themes
related: Related documents
```

## Appendix A: Mathematical Foundations of Literary Analysis

Quantitative methods for literary classification, corpus analysis, vocabulary, quotations, thematic relationships, and historical comparison. These are analytical constructions, not equations inherent to Dewey Decimal Classification. 

```text
Literary Sources
  -> Provenance and Cataloging
  -> Classification and Metadata
  -> Tokenization and Feature Extraction
  -> Frequency and Distribution
  -> Similarity and Relational Structure
  -> Historical Comparison
  -> Interpretation and Evaluation
```

These equations provide reproducible descriptive methods for organizing and comparing literary collections. Their validity depends on explicit definitions, consistent measurement procedures, and stated assumptions. Quantitative textual structure, documented historical relationships, and literary interpretation remain distinct analytical levels.

### Core Fundamentals and Constraints

1. Classification numbers are identifiers, not measurements of literary distance.
2. Corpus selection and tokenization influence numerical results.
3. Vocabulary similarity does not establish historical influence.
4. Frequency does not establish literary quality or significance.
5. Quotations require provenance and attribution verification.
6. Historical relationships require documentary evidence.
7. Graph relations must be explicitly defined before measurement.
8. Descriptive statistics and causal explanations remain distinct.
9. Mathematical representations are partial models of literary artifacts.
10. Interpretation follows source identification, cataloging, and comparison.

### Types and Notation

- `D_i`: Document or literary work.
- `C = {D_1,...,D_N}`: Finite document corpus.
- `N = |C|`: Number of documents.
- `V`: Set of distinct vocabulary tokens.
- `V_i`: Vocabulary set of document `D_i`.
- `V_theta`: Vocabulary associated with theme `theta`.
- `T`: Total corpus token count.
- `L(D)`: Document length in tokens.
- `w`: Word or vocabulary token.
- `f(w,D)`: Frequency of word `w` in document `D`.
- `df(w)`: Number of documents containing `w`.
- `c(D)`: Primary classification identifier.
- `k`: Classification category index.
- `K`: Number of categories.
- `n_k`: Documents assigned to category `k`.
- `p_k`: Proportion assigned to category `k`.
- `x_i`: Numerical feature vector of document `D_i`.
- `t_i`: Date associated with document `D_i`.
- `A_ij`: Binary relation between documents `i,j`.
- `W_ij`: Nonnegative weighted relation.
- `E`: Number of undirected graph edges.
- `theta`: Literary theme.
- `1[P]`: Indicator function, equal to 1 if proposition `P` is true, otherwise 0.
- `ln`: Natural logarithm.
- `||x||`: Euclidean vector norm.
- `|S|`: Cardinality of set `S`.

### Classification and Distribution

Category count:

$$
n_k=\sum_{i=1}^{N}\mathbf{1}[c(D_i)=k]
$$

Category proportion:

$$
p_k=\frac{n_k}{N},\qquad \sum_{k=1}^{K}p_k=1
$$

Shannon classification entropy:

$$
H(C)=-\sum_{k:p_k>0}p_k\ln p_k
$$

Normalized diversity:

$$
H_{\mathrm{norm}}=\frac{H(C)}{\ln K},\qquad K>1
$$

$$
0\le H_{\mathrm{norm}}\le1
$$

Assumptions: `N > 0`, finite categories, and exactly one primary classification per document.

### Corpus and Vocabulary

Total token count:

$$
T=\sum_{i=1}^{N}L(D_i)
$$

Average document length:

$$
\bar L=\frac{T}{N}
$$

Type-token ratio:

$$
R_{\mathrm{TTR}}=\frac{|V|}{T}
$$

Relative word frequency:

$$
P(w\mid D)=\frac{f(w,D)}{L(D)}
$$

Term frequency:

$$
TF(w,D)=\frac{f(w,D)}{L(D)}
$$

Inverse document frequency:

$$
IDF(w)=\ln\left(\frac{N+1}{df(w)+1}\right)+1
$$

TF-IDF weighting:

$$
TFIDF(w,D)=TF(w,D)\cdot IDF(w)
$$

Assumptions: Nonempty corpus, positive token counts for relevant documents, consistent tokenization. The displayed IDF is a smoothed convention.

### Literary Similarity

Cosine similarity:

$$
S_{\mathrm{cos}}(D_i,D_j)=\frac{x_i\cdot x_j}{\|x_i\|\|x_j\|}
$$

Jaccard similarity:

$$
J(D_i,D_j)=\frac{|V_i\cap V_j|}{|V_i\cup V_j|}
$$

Jaccard distance:

$$
d_J(D_i,D_j)=1-J(D_i,D_j)
$$

Constraints: Cosine similarity requires nonzero vectors. Jaccard similarity requires a nonempty union unless an explicit empty-set convention is adopted.

### Quotations and Attribution

Quotation density:

$$
Q_D=\frac{n_q(D)}{L(D)}
$$

Verified attribution ratio:

$$
A_q=\frac{n_{\mathrm{verified}}}{n_{\mathrm{total}}}
$$

Variables:
- `n_q(D)`: Number of identified quotations in document `D`.
- `n_verified`: Quotations with independently verified attribution.
- `n_total`: Total quotations examined.

Constraints: `L(D) > 0`, `n_total > 0`. Attribution verification requires identifiable source evidence.

### Historical Literary Analysis
Date conventions must distinguish composition, publication, revision, and edition dates. Chronological proximity does not independently establish influence.

Chronological separation:

$$
\Delta t_{ij}=|t_i-t_j|
$$

Works within historical interval:

$$
n_{[a,b)}=\sum_{i=1}^{N}\mathbf{1}[a\le t_i<b]
$$

Relative interval frequency:

$$
p_{[a,b)}=\frac{n_{[a,b)}}{N}
$$

Variables:
- `a,b`: Interval boundaries, with `a < b`.
- `t_i`: Consistently defined document date.
- `Delta t_ij`: Absolute chronological separation.

### Relational Literary Analysis
The degree and density equations describe a simple undirected graph without self-loops. Directed relationships require separate in-degree and out-degree definitions. Relations may represent citations, shared themes, common authorship, or documented influence. These relation types must not be conflated.

Binary document relation:

$$
A_{ij}=
\begin{cases}
1 & \text{if a defined relation exists}\\
0 & \text{otherwise}
\end{cases}
$$

Document degree:

$$
k_i=\sum_j A_{ij}
$$

Weighted relational strength:

$$
s_i=\sum_j W_{ij}
$$

Undirected graph density:

$$
\rho=\frac{2E}{N(N-1)},\qquad N>1
$$

Variables:
- `k_i`: Degree of document `i`.
- `s_i`: Weighted relational strength.
- `E`: Number of unique undirected edges.
- `rho`: Graph density.

### Thematic Analysis
This is a lexical frequency measure, not an independently established probability of genuine thematic expression. Context, ambiguity, and figurative language require additional interpretation.

Theme frequency:

$$
F(\theta,D)=\sum_{w\in V_\theta}f(w,D)
$$

Normalized theme frequency:

$$
P(\theta\mid D)=\frac{F(\theta,D)}{L(D)}
$$

Variables:
- `theta`: Defined literary theme.
- `V_theta`: Vocabulary assigned to that theme.
- `F(theta,D)`: Total occurrences of associated terms.
- `P(theta|D)`: Normalized thematic term frequency.

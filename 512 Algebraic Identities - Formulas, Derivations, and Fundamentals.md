# Algebraic Identities 
- 512	Algebraic identities
## Formulas, Derivations, and Fundamentals
The formulas are algebraically related identities rather than 14 independent constructions. Their relationships arise through expansion, factorization, substitution, rearrangement, and composition. The binomial identities provide a common generating basis. Higher-power identities follow through substitution, while rational identities follow through common-denominator operations. Different expressions can preserve the same algebraic value, provided their variable assignments satisfy the relevant domain restrictions.

### Structural Dependencies

- **01–02:** Binomial expansion.
- **03:** Difference-of-squares factorization.
- **04–09:** Rearrangements and combinations of 01–02.
- **10–12:** Substitution $a\mapsto a^2$, $b\mapsto b^2$ into square identities.
- **13–14:** Rational combinations using identities 03, 05, and 06.

### Fundamental Transformations

- **Expansion:** Products $\rightarrow$ Sums.
- **Factorization:** Sums $\rightarrow$ Products.
- **Substitution:** Variables $\rightarrow$ Expressions.
- **Rearrangement:** Equivalent algebraic forms.
- **Composition:** Combining identities to derive others.
- **Generalization:** Specific identities $\rightarrow$ Parameterized families.

**Core principle:** Algebraic identities express invariant relationships under admissible symbolic transformations.

## 1. Types and Notation

- $a,b\in\mathbb{R}$: Real-valued variables.
- $n\in\mathbb{N}_0$: Nonnegative integer exponent.
- $k\in\{0,\ldots,n\}$: Summation index.
- $+,-,\times,\div$: Arithmetic operations.
- $ab=a\times b$: Multiplication.
- $a^n$: Exponentiation.
- $(a\pm b)$: Binomial expression.
- $=$: Equality.
- $\equiv$: Identity valid for all admissible values.
- $\sum$: Summation.
- $n!$: Factorial, with $0!=1$.
- $\binom{n}{k}$: Binomial coefficient.
- **Domain restriction:** Denominators must be nonzero.

## 2. Algebraic Fundamentals

**Distributive law:**

$$
a(b+c)=ab+ac
$$

**Commutative laws:**

$$
ab=ba,\qquad a+b=b+a
$$

**Associative laws:**

$$
(ab)c=a(bc),\qquad (a+b)+c=a+(b+c)
$$

**Exponent law:**

$$
a^ma^n=a^{m+n}
$$

**Identity:** An equality holding for every admissible assignment of its variables.

## 3. Fourteen Algebraic Identities

### 01. Square of a Sum

$$
(a+b)^2=a^2+2ab+b^2
$$

Derivation:

$$
(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2
$$

### 02. Square of a Difference

$$
(a-b)^2=a^2-2ab+b^2
$$

Derivation:

$$
(a-b)(a-b)=a^2-ab-ba+b^2=a^2-2ab+b^2
$$

### 03. Difference of Squares

$$
a^2-b^2=(a+b)(a-b)
$$

Derivation:

$$
(a+b)(a-b)=a^2-ab+ab-b^2=a^2-b^2
$$

### 04. Twice the Product

$$
2ab=(a+b)^2-(a^2+b^2)
$$

Derivation:

$$
(a^2+2ab+b^2)-(a^2+b^2)=2ab
$$

### 05. Four Times the Product

$$
4ab=(a+b)^2-(a-b)^2
$$

Derivation:

$$
(a^2+2ab+b^2)-(a^2-2ab+b^2)=4ab
$$

### 06. Twice the Sum of Squares

$$
2(a^2+b^2)=(a+b)^2+(a-b)^2
$$

Derivation:

$$
(a^2+2ab+b^2)+(a^2-2ab+b^2)=2(a^2+b^2)
$$

### 07. Sum Square from Difference Square

$$
(a+b)^2=(a-b)^2+4ab
$$

Derivation:

$$
a^2-2ab+b^2+4ab=a^2+2ab+b^2
$$

### 08. Difference Square from Sum Square

$$
(a-b)^2=(a+b)^2-4ab
$$

Derivation:

$$
a^2+2ab+b^2-4ab=a^2-2ab+b^2
$$

### 09. Sum of Squares

$$
a^2+b^2=(a+b)^2-2ab=(a-b)^2+2ab
$$

### 10. Sum of Fourth Powers

$$
a^4+b^4=(a^2+b^2)^2-2a^2b^2
$$

Derivation:

$$
(a^2+b^2)^2=a^4+2a^2b^2+b^4
$$

### 11. Fourth Powers from Squared Differences

$$
a^4+b^4=(a^2-b^2)^2+2a^2b^2
$$

Derivation:

$$
(a^2-b^2)^2=a^4-2a^2b^2+b^4
$$

### 12. Square of the Difference of Squares

$$
(a^2-b^2)^2=a^4+b^4-2a^2b^2
$$

Derivation:

$$
(a^2-b^2)(a^2-b^2)=a^4-2a^2b^2+b^4
$$

### 13. Sum of Rational Expressions

$$
\frac{a+b}{a-b}+\frac{a-b}{a+b}=\frac{2(a^2+b^2)}{a^2-b^2}
$$

Derivation:

$$
\frac{(a+b)^2+(a-b)^2}{(a-b)(a+b)}=\frac{2(a^2+b^2)}{a^2-b^2}
$$

Conditions: $a\neq b$ and $a\neq-b$.

### 14. Difference of Rational Expressions

$$
\frac{a+b}{a-b}-\frac{a-b}{a+b}=\frac{4ab}{a^2-b^2}
$$

Derivation:

$$
\frac{(a+b)^2-(a-b)^2}{(a-b)(a+b)}=\frac{4ab}{a^2-b^2}
$$

Conditions: $a\neq b$ and $a\neq-b$.

## 4. Generalization: Binomial Theorem

For $n\in\mathbb{N}_0$:

$$
(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k
$$

$$
(a-b)^n=\sum_{k=0}^{n}(-1)^k\binom{n}{k}a^{n-k}b^k
$$

Where:

$$
\binom{n}{k}=\frac{n!}{k!(n-k)!}
$$

For $n=2$:

$$
(a+b)^2=a^2+2ab+b^2
$$

$$
(a-b)^2=a^2-2ab+b^2
$$

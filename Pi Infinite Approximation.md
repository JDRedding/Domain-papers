**# $\pi_{\text{Infinite}}$ Approximation**

- 511 Mathematics — General Principles and History of Mathematics  
- Projection, Structure, Residual, and Closure  
- Topic: Geometric Interpretation of Pi Approximations  
- Status: Expository Mathematical Note  

---

## Introduction

Many historical approximations of $\pi$ are numerical projections of an exact geometric relationship. While decimal forms such as $3.14$, $22/7$, or $355/113$ improve numerical accuracy, the underlying structure is an exact ratio.

On the unit circle a $60^\circ$ central angle yields:

- Arc length $= \pi/3$  
- Chord length $= 1$  

This gives the exact decomposition

```text
Arc = Chord + Residual
```

or equivalently

```text
π/3 = 1 + λ
```

where the residual (curvature excess) is

```text
λ = π/3 − 1
```

Multiplying through by 12 recovers the closed identity

```text
12(1 + λ) = 12(π/3) = 4π
```

The decimal is a projection. The ratio is the structure. The residual is the exact curvature excess. The closure is exact.

---

## Types

```text
R        := Real number
Circle   := Unit circle (unless otherwise stated)
Arc      := Circular arc length
Chord    := Straight-line distance between arc endpoints
Residual := Arc − Chord
λ        := Residual
π        := Circular constant
θ        := Central angle
```

---

## Fundamental Definitions

For a unit circle and central angle $\theta = \pi/3$:

```text
Arc   = θ = π/3
Chord = 2 sin(θ/2) = 2 sin(π/6) = 1
```

Define the residual

```text
λ = Arc − Chord = π/3 − 1
```

Hence the exact identity

```text
π/3 = 1 + λ
```

---

## Projection, Structure, Residual, Closure

**Projection** (numerical continuum)  
```text
π/3 ≈ 1.0471975511965977… ≈ 1.0472
```

**Structure** (exact ratio)  
```text
π/3
```

**Residual** (exact geometric excess)  
```text
λ = π/3 − 1 ≈ 0.0471975511965977…
```
Unlike approximation error, $\lambda$ is an exact geometric quantity.

**Closure**  
```text
12(1 + λ) = 12(π/3) = 4π
```
(The earlier symbolic remark “$12 = 0$” can be read as modular return: $12 \bmod 12 = 0$.)

---

## Historical Context

Successive civilizations produced increasingly accurate projections of the same irrational structure:

```text
Hebrew (Biblical)     π ≈ 3
Babylonian            π ≈ 25/8 = 3.125
Egyptian              π ≈ 256/81 ≈ 3.16049…
Archimedes            223/71 < π < 22/7
Ptolemy               π ≈ 377/120
Zu Chongzhi           π ≈ 355/113
Aryabhata             π ≈ 62832/20000
Modern computation    trillions of digits
```

Each is a projection toward the exact ratio.

---

## Four-Fold Principle

```text
Projection  : Numerical representation     →  1.0472
Structure   : Exact ratio                  →  π/3
Residual    : Exact geometric excess       →  λ = π/3 − 1
Closure     : Exact identity recovered     →  12(π/3) = 4π
```

---

## External Links

- JD Redding, “Pi Approximations”, https://github.com/JDRedding/Domain-papers/blob/main/500-599%20Science/511%20pi%20approximations.md  
- Infinite Space Mechanic (@rslaakkonen), “They chased Pi for centuries”, https://x.com/rslaakkonen/status/2130483798580384004

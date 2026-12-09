# $\Pi_{Infinite}$ Approximation
- 511 Mathematics, General Principles and History of Mathematics
- Projection, Structure, Residual, and Closure
- Topic: Geometric Interpretation of Pi Approximations
- Status: Expository Mathematical Note

---

# Introduction

Many historical approximations of pi are numerical projections of deeper geometric relationships. While decimal approximations such as 3.14, 22/7, or 355/113 provide increasingly accurate numerical values, the underlying structure resides in exact geometric ratios.

The decomposition

```text
pi/3 = 1 + lambda
```

with

```text
lambda = pi/3 - 1
```

yields the exact geometric identity

```text
Arc = Chord + Residual
```

and the closure relation

```text
12*(1 + lambda) = 12*(pi/3) = 4*pi
```

The decimal is a projection. The ratio is the structure. The residual is the curvature excess.  The closure is exact. A particularly simple example occurs in the unit circle at an angle of 60 degrees. The corresponding arc length is:

```text
Arc = pi/3
```

The corresponding chord length is:

```text
Chord = 1
```

This permits an exact decomposition:

```text
Arc = Chord + Residual
```

which separates the straight-line component from the curvature contribution.

The decomposition may also be expressed as:

```text
pi/3 = 1 + lambda
```

where the residual term represents the excess of the arc over the chord.

---

# Interpretation

The decomposition

```text
pi/3 = 1 + lambda
```

separates circular motion into a straight component and a curvature excess.

```text
Arc = Chord + Residual
```

The decimal is a projection.

The ratio is the structure.

The residual is the curvature excess.

The closure is exact.

---

# Types

```text
R        := Real number

Circle   := Unit circle unless otherwise stated

Arc      := Circular arc length

Chord    := Straight-line distance between arc endpoints

Residual := Arc - Chord

lambda   := Residual

pi       := Circular constant

theta    := Central angle
```

---

# Fundamental Definitions

For a unit circle and central angle:

```text
theta = pi/3
```

the arc length is:

```text
Arc = theta
    = pi/3
```

The corresponding chord length is:

```text
Chord = 2*sin(theta/2)
      = 2*sin(pi/6)
      = 1
```

Define the residual as:

```text
Residual = Arc - Chord
```

or

```text
lambda = pi/3 - 1
```

Therefore:

```text
Arc = Chord + Residual
```

and consequently:

```text
pi/3 = 1 + lambda
```

where

```text
lambda = pi/3 - 1
```

---

# Projection

The decimal representation is an approximation:

```text
pi/3 ~= 1.0471975511965977...
```

or, rounded,

```text
1.0472
```

This decimal value is a projection onto the numerical continuum.

```text
Projection:
    1.0472
```

---

# Structure

The exact geometric relationship is:

```text
Structure:
    pi/3
```

The ratio exists independently of any decimal expansion.

All decimal representations are projections of this exact relation.

---

# Residual

The residual is the curvature excess:

```text
lambda = Arc - Chord
```

which for the 60-degree unit-circle case becomes:

```text
lambda = pi/3 - 1
```

Numerically:

```text
lambda ~= 0.0471975511965977...
```

The residual measures the excess of the curved path over the straight path.

```text
Residual:
    lambda = pi/3 - 1
```

Unlike a numerical approximation error, this residual is an exact geometric quantity.

---

# Closure

Multiplying the decomposition by twelve yields:

```text
12*(1 + lambda)
=
12*(pi/3)
=
4*pi
```

Equival*ntly:

```text
12*Arc = 12*(Chord + Resid*al) = 12*(1 + lambda) = 12*(pi/3) = 4*pi
```

This forms an exact closure identity.

```text
Closure:     12*(pi/3) = 4*pi
```

In the motivating discussion, the symbolic statement

```text
12 = 0
```

may be interpreted as cyclical closure:

```text
12 mod 12 = 0
```

representing a return to the origin after a complete cycle.

---

# Historical Context

Throughout history, civilizations developed increasingly accurate projections of pi.

Examples include:

```text
Hebrew Biblical Approximation:
    pi ~= 3

Babylonian Approximation:
    pi ~= 25/8
         = 3.125

Egyptian Approximation:
    pi ~= 256/81
         = 3.16049...

Archimedes:
    223/71 < pi < 22/7

Ptolemy:
    pi ~= 377/120

Zu Chongzhi:
    pi ~= 355/113

Aryabhata:
    pi ~= 62832/20000

Modern Computation:
    Trillions of digits
```

Each approximation is a projection toward an exact but irrational structure.

---

# Four-Fold Principle

```text
Projection:
    Numerical representation

Structure:
    Exact ratio

Residual:
    Exact geometric excess

Closure:
    Exact identity recovered from the structure
```

Applied to the present example:

```text
Projection:
    1.0472

Structure:
    pi/3

Residual:
    lambda = pi/3 - 1

Decomposition:
    pi/3 = 1 + lambda

Closure:
    12*(pi/3) = 4*pi
```

---

# External Links

- JD Redding, "Pi Appr*ximations", https://github.com/JDRedding/Domain-papers/blob/main/500-599%20Science/511%20pi%20approximations.md
- Infinite Space Mechanic (@rslaakkonen) "They chased Pi for centuries".https://x.com/rslaakkonen/status/2130483798580384004

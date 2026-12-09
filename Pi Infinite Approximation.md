# Pi Infinite Approximation
- Projection, Structure, Residual, and Closure
- 511 Mathematics, General Principles and History of Mathematics
- Topic: Geometric Interpretation of Pi Approximations
- Status: Expository Mathematical Note

---

# Introduction

Many historical approximations of pi are numerical projections of deeper geometric relationships. While decimal approximations such as 3.14, 22/7, or 355/113 provide increasingly accurate numerical values, the underlying structure resides in exact geometric ratios. A particularly simple example occurs in the unit circle at an angle of 60 degrees.  The corresponding arc length is:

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

---

# Interpretation

The decomposition

```text
pi/3 = 1 + epsilon
```

separates circular motion into a straight component and a curvature excess.

```text
Arc      = Chord + Residual
Structure = Projection + Residual
```

The decimal is a projection. The ratio is the structure. The residual is the curvature excess. The closure is exact.

# Types

```text
R        := Real number
Circle   := Unit circle unless otherwise stated
Arc      := Circular arc length
Chord    := Straight-line distance between arc endpoints
Residual := Arc minus Chord
epsilon  := Residual
pi       := Circular constant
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
     *= 2*sin(pi/6)
      = 1
```

Define the residual as:

```text
Residual = Arc - Chord
```

or

```text
epsilon = pi/3 - 1
```

Therefore:

```text
Arc = Chord + Residual
```

and consequently:

```text
pi/3 = 1 + epsilon
```

where

```text
epsilon = pi/3 - 1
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
Projection: 1.0472
```

---

# Structure

The exact geometric relationship is:

```text
Structure:  pi/3
```

The ratio exists independently of any decimal expansion. All decimal representations are projections of this exact relation.

---

# Residual

The residual is the curvature excess:

```text
epsilon = Arc - Chord
```

which for the 60-degree unit-circle case becomes:

```text
epsilon = pi/3 - 1
```

Numerically:

```text
epsilon ~= 0.0471975511965977...
```

The residual measures the excess of the curved path over the straight path.

```text
Residual: epsilon = pi/3 - 1
```

---

# Closure

Multiplying the decomposition by twelve yields:

```text
12*(1 + epsilon) = 12*(pi/3) = 4*pi
```

Equivalently:

```text
12*Arc = 12*(Chord + Residual) = 4*pi
```

This forms an exact closure identity.

```text
Closure: 12*(pi/3) = 4*pi
```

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
    Difference between projection components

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
    epsilon = pi/3 - 1

Closure:
    12*(pi/3) = 4*pi
```

---

# External Links

- JD Redding, "Pi Approximations", https://github.com/JDRedding/Domain-papers/blob/main/500-599%20Science/511%20pi%20approximations.md
- Infinite Space Mechanic (@rslaakkonen), "pi = 3*(1 + 0.0472), 12*1.0472 ~= 4*pi" https://x.com/rslaakkonen/status/2130483798580384004

# Four-Quadrant Decomposition
## Local Charts, Global Manifold

A global state space may be decomposed into four local domains determined by the signs of two coordinates. Each quadrant acts as an independent local chart. Together the charts form a complete atlas over the manifold. The decomposition supports local analysis, local dynamics, local energy measures, and global reconstruction through boundary relations.

# Minimal Core

Global State = Local States + Boundary Relations

Manifold = Quadrant Charts + Atlas Structure

Dynamics = Local Evolution + Cross-Quadrant Coupling

MFE State = (M,F) = Quadrant Position + Interface Relations

```text
S = R²

S = Q1 ∪ Q2 ∪ Q3 ∪ Q4

Phi
=
{
 Phi1,
 Phi2,
 Phi3,
 Phi4
}

Ei
=
Integral_Qi ui dA

E
=
E1 + E2 + E3 + E4

dXi/dt
=
Fi(Xi)

dX/dt
=
A X

Q1 = (M+,F+)

Q2 = (M-,F+)

Q3 = (M-,F-)

Q4 = (M+,F-)

A
=
{
 Q1,
 Q2,
 Q3,
 Q4
}
```

---

# Types

## Sets

```text
R           = real numbers

R²          = planar state space

S           = global state space

Qi          = local quadrant domain

A           = atlas
```

## Scalars

```text
x           = M-coordinate
y           = F-coordinate

r           = radius

theta       = polar angle

zi          = local state value

Ei          = quadrant energy

E           = total energy
```

## Vectors

```text
p           = state point

Xi          = local state vector

X           = global state vector
```

## Functions

```text
Phi         = global state function

Phi1        = quadrant-1 function

Phi2        = quadrant-2 function

Phi3        = quadrant-3 function

Phi4        = quadrant-4 function

Fi          = local evolution operator
```

## Operators

```text
grad(.)

div(.)

d/dt

integral
```

---

# Foundation

## Global Space

```text
S = R²
```

## State

```text
p = (x,y)
```

## Coordinates

```text
x ∈ R

y ∈ R
```

## Origin

```text
O = (0,0)
```

---

# Quadrants

## Quadrant 1

```text
Q1

x > 0
y > 0
```

## Quadrant 2

```text
Q2

x < 0
y > 0
```

## Quadrant 3

```text
Q3

x < 0
y < 0
```

## Quadrant 4

```text
Q4

x > 0
y < 0
```

---

# Global Partition

```text
S
=
Q1 ∪ Q2 ∪ Q3 ∪ Q4
```

with

```text
Qi ∩ Qj = ∅

for i ≠ j
```

except along shared boundaries.

---

# State Map

```text
               y+

                |

         Q2     |     Q1

                |

--------------- O ---------------- x+

                |

         Q3     |     Q4

                |

                |

               y-
```

---

# Local Charts

Each quadrant defines a local chart.

```text
Q1 -> Phi1(x,y)

Q2 -> Phi2(x,y)

Q3 -> Phi3(x,y)

Q4 -> Phi4(x,y)
```

Each local chart may be analyzed independently.

---

# Piecewise Global Function

```text
Phi(x,y)

=

Phi1(x,y)    for p ∈ Q1

Phi2(x,y)    for p ∈ Q2

Phi3(x,y)    for p ∈ Q3

Phi4(x,y)    for p ∈ Q4
```

---

# Local Geometry

Each quadrant possesses independent geometric structure.

```text
gradi

Hi

Ki
```

where

```text
gradi     = local gradient

Hi        = local mean curvature

Ki        = local Gaussian curvature
```

---

# Local Gradients

## Q1

```text
grad1(Phi1)

=
(
 dPhi1/dx,
 dPhi1/dy
)
```

## Q2

```text
grad2(Phi2)

=
(
 dPhi2/dx,
 dPhi2/dy
)
```

## Q3

```text
grad3(Phi3)

=
(
 dPhi3/dx,
 dPhi3/dy
)
```

## Q4

```text
grad4(Phi4)

=
(
 dPhi4/dx,
 dPhi4/dy
)
```

---

# Local Curvature

## Hessian

For quadrant i:

```text
Hi

=

| d²Phii/dx²    d²Phii/dxdy |
|                            |
| d²Phii/dydx   d²Phii/dy²  |
```

Local charts may contain:

```text
peaks

valleys

ridges

saddles
```

independently of neighboring charts.

---

# Local Energy

## Energy Density

```text
ui(x,y)
```

## Quadrant Energy

```text
Ei

=
Integral_Qi ui dA
```

## Total Energy

```text
E

=
E1 + E2 + E3 + E4
```

---

# Local State Vectors

```text
X1 = (x1,y1)

X2 = (x2,y2)

X3 = (x3,y3)

X4 = (x4,y4)
```

---

# Local Dynamics

## General Form

```text
dX1/dt = F1(X1)

dX2/dt = F2(X2)

dX3/dt = F3(X3)

dX4/dt = F4(X4)
```

Each quadrant may possess:

```text
unique attractors

unique stability

unique evolution

unique equilibria
```

---

# Linear Dynamics

```text
dX1/dt = A1 X1

dX2/dt = A2 X2

dX3/dt = A3 X3

dX4/dt = A4 X4
```

where:

```text
Ai

=

|a11  a12|
|a21  a22|
```

for each local chart.

---

# Boundary Interfaces

## Vertical Interface

```text
x = 0
```

## Horizontal Interface

```text
y = 0
```

---

# Continuity Conditions

```text
Phi_left

=

Phi_right
```

---

# Derivative Matching

```text
dPhi_left/dn

=

dPhi_right/dn
```

where

```text
n
=
boundary normal direction
```

---

# Global Reconstruction

The complete state is reconstructed from all local charts:

```text
Phi

=
Phi1 + Phi2 + Phi3 + Phi4
```

subject to:

```text
continuity constraints

boundary constraints

matching conditions
```

---

# MFE Coordinates

Define:

```text
M = x

F = y
```

Then:

```text
Q1 = (M+,F+)

Q2 = (M-,F+)

Q3 = (M-,F-)

Q4 = (M+,F-)
```

---

# Local MFE States

```text
X1 = (M+,F+)

X2 = (M-,F+)

X3 = (M-,F-)

X4 = (M+,F-)
```

---

# Global MFE Vector

```text
X

=
(
 X1,
 X2,
 X3,
 X4
)^T
```

State space:

```text
X ∈ R⁴
```

or more generally:

```text
X ∈ Q1 × Q2 × Q3 × Q4
```

---

# Interaction Matrix

```text
      |A11 A12 A13 A14|
      |A21 A22 A23 A24|
A  =  |A31 A32 A33 A34|
      |A41 A42 A43 A44|
```

Evolution law:

```text
dX/dt

=
A X
```

---

# Matrix Interpretation

## Diagonal Entries

```text
Aii
```

Represent:

```text
self-dynamics

local persistence

local feedback
```

## Off-Diagonal Entries

```text
Aij

i ≠ j
```

Represent:

```text
cross-quadrant coupling

boundary influence

state transfer

interaction effects
```

---

# Atlas Interpretation

## Global Manifold

```text
S
```

## Local Charts

```text
Q1

Q2

Q3

Q4
```

## Atlas

```text
A

=
{
 Q1,
 Q2,
 Q3,
 Q4
}
```

Each quadrant is a local chart.

Together they form one global manifold.

---

# SID Decomposition

## S : Structure

```text
Global Space S

Quadrants Q1,Q2,Q3,Q4

Atlas A

Local Charts

State Vectors
```

Mathematically:

```text
S

=
{
 R²,
 Q1,
 Q2,
 Q3,
 Q4,
 A
}
```

---

## I : Interaction

```text
Boundary Relations

Interface Constraints

Coupling Matrix

Cross-Quadrant Influence
```

Mathematically:

```text
I

=
{
 Aij,
 Boundary Maps,
 Matching Conditions
}
```

---

## D : Dynamics

```text
dXi/dt = Fi(Xi)

dX/dt = AX

Local Evolution

Global Evolution
```

Mathematically:

```text
D

=
{
 Fi,
 A,
 X
}
```

---

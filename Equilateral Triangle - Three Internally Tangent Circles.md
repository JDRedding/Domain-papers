# Equilateral Triangle 
## Three Internally Tangent Circles
**Fundamental principle:** Internal tangency requires the center separation to equal the difference between radii. Equilateral symmetry makes the circumcenter equidistant from all three vertices, satisfying all three tangency conditions simultaneously.

For congruent $n$-dimensional spheres centered at the vertices of a regular $n$-simplex with edge length $a$, the simplex circumradius is:

$$
R_c=a\sqrt{\frac{n}{2(n+1)}}
$$

The radius of the centrally located internally tangent $n$-ball is:

$$
r=R-R_c
$$

Therefore:

$$
\boxed{r=R-a\sqrt{\frac{n}{2(n+1)}}}
$$

Existence condition:

$$
R>a\sqrt{\frac{n}{2(n+1)}}
$$

For $n=2$:

$$
R_c=a\sqrt{\frac{2}{2(3)}}=\frac{a}{\sqrt{3}}
$$

Recovering the original equation:

$$
r=R-\frac{a}{\sqrt{3}}
$$

**General equation:**

$$
\boxed{r=R-\frac{a}{\sqrt{3}}}
$$

**Specific solution:**

$$
\boxed{r=6-2\sqrt{3}\approx2.535898}
$$

## 1. Problem Definition

Given an equilateral triangle $\triangle ABC$ with side length $a=6$, three circles of radius $R=6$ are centered at vertices $A$, $B$, and $C$.

Determine the radius $r$ of a fourth circle centered at the triangle's center $O$, internally tangent to all three larger circles and contained within their intersection.

## 2. Types and Variables

- $A,B,C,O\in\mathbb{R}^2$: Points in the Euclidean plane.
- $a\in\mathbb{R}_{>0}$: Equilateral triangle side length.
- $R\in\mathbb{R}_{>0}$: Radius of each larger circle.
- $r\in\mathbb{R}_{>0}$: Radius of the internally tangent circle.
- $h\in\mathbb{R}_{>0}$: Triangle altitude.
- $d\in\mathbb{R}_{\geq0}$: Distance from $O$ to each vertex.
- $x,y\in\mathbb{R}$: Cartesian coordinates.
- $n\in\mathbb{Z}_{\geq1}$: Dimension of a regular simplex.
- $R_c\in\mathbb{R}_{>0}$: Circumradius of a regular simplex.
- $\pi$: Circle constant.
- $\sqrt{\cdot}$: Principal square root.

## 3. Geometric Fundamentals

### Equilateral Triangle

$$
AB=BC=CA=a
$$

The centroid, circumcenter, and incenter coincide:

$$
O=G=O_c=I
$$

Consequently:

$$
OA=OB=OC=d
$$

### Pythagorean Theorem

The altitude bisects the opposite side:

$$
h^2=a^2-\left(\frac{a}{2}\right)^2
$$

$$
h=\frac{a\sqrt{3}}{2}
$$

### Centroid Relation

The centroid divides each median in a $2:1$ ratio:

$$
d=\frac{2h}{3}
$$

Substituting the altitude:

$$
d=\frac{a}{\sqrt{3}}
$$

### Internal Circle Tangency

For internally tangent circles, the center separation equals the difference between their radii:

$$
d=R-r
$$

Therefore:

$$
r=R-d
$$

## 4. General Solution

Substituting the equilateral triangle's circumradius:

$$
\boxed{r=R-\frac{a}{\sqrt{3}}}
$$

### Existence Conditions

Positive-radius solution:

$$
R>\frac{a}{\sqrt{3}}
$$

Degenerate point solution:

$$
R=\frac{a}{\sqrt{3}}
$$

No centered interior solution:

$$
R<\frac{a}{\sqrt{3}}
$$

## 5. Specific Solution

Given:

$$
a=6,\qquad R=6
$$

Altitude:

$$
h=\frac{6\sqrt{3}}{2}=3\sqrt{3}
$$

Circumradius:

$$
d=\frac{2(3\sqrt{3})}{3}=2\sqrt{3}
$$

Internally tangent radius:

$$
r=6-2\sqrt{3}
$$

Numerically:

$$
\boxed{r\approx2.535898}
$$

## 6. Cartesian Representation

Choose coordinates:

$$
A=(3,3\sqrt{3})
$$

$$
B=(0,0)
$$

$$
C=(6,0)
$$

The centroid is:

$$
O=\left(\frac{x_A+x_B+x_C}{3},\frac{y_A+y_B+y_C}{3}\right)
$$

Therefore:

$$
O=(3,\sqrt{3})
$$

### Euclidean Distance

For points $P,Q\in\mathbb{R}^2$:

$$
d(P,Q)=\sqrt{(x_P-x_Q)^2+(y_P-y_Q)^2}
$$

Verification:

$$
OA=OB=OC=2\sqrt{3}
$$

### Larger Circle Equations

Circle centered at $A$:

$$
(x-3)^2+(y-3\sqrt{3})^2=36
$$

Circle centered at $B$:

$$
x^2+y^2=36
$$

Circle centered at $C$:

$$
(x-6)^2+y^2=36
$$

### Internally Tangent Circle

General circle equation:

$$
(x-x_O)^2+(y-y_O)^2=r^2
$$

Substitution:

$$
(x-3)^2+(y-\sqrt{3})^2=(6-2\sqrt{3})^2
$$

Expanding:

$$
r^2=48-24\sqrt{3}
$$

Therefore:

$$
\boxed{(x-3)^2+(y-\sqrt{3})^2=48-24\sqrt{3}}
$$

## 7. Area and Circumference

### Area

$$
A_{\text{circle}}=\pi r^2
$$

$$
A_{\text{circle}}=\pi(6-2\sqrt{3})^2
$$

$$
\boxed{A_{\text{circle}}=\pi(48-24\sqrt{3})\approx20.204}
$$

### Circumference

$$
C_{\text{circle}}=2\pi r
$$

$$
C_{\text{circle}}=2\pi(6-2\sqrt{3})
$$

$$
\boxed{C_{\text{circle}}=12\pi-4\pi\sqrt{3}\approx15.933}
$$

# SPATIAL MODES
516	Geometry and spatial structure

$$
\psi_{N,\rho}(r,\theta) =
\rho\,J_N(kr)
\left[
A\cos(N\theta)+B\sin(N\theta)
\right]
$$

$$
\text{ObservedStructure} =
\Gamma(D(C(\psi_{N,\rho})))
$$

$$
\text{Distinction}
\rightarrow
\text{Relation}
\rightarrow
\text{Dynamics}
\rightarrow
\text{Constraint}
\rightarrow
\text{Closure}
\rightarrow
\text{Geometry}
$$


## Types

$$
r\in\mathbb{R}^+,\quad
\theta\in[0,2\pi),\quad
t\in\mathbb{R}
$$

$$
N\in\mathbb{N}^+,\quad
\rho\in[0,1],\quad
\lambda\in\mathbb{R}^+
$$

$$
\Omega\subset\mathbb{R}^2,\quad
\psi:\Omega\rightarrow\mathbb{R}
$$

$$
D_N=\text{Dihedral Group}
$$

## Variables

$$
N=\text{symmetry order}
$$

$$
\rho=\text{coherence factor}
$$

$$
\lambda=\text{eigenvalue}
$$

$$
k=\sqrt{\lambda}
$$

$$
\omega=\text{temporal frequency}
$$

$$
S=\text{distinction/source}
$$

$$
I=\text{relation/coupling}
$$

$$
C=\text{constraint operator}
$$

$$
D=\text{closure operator}
$$

$$
\Gamma=\text{projection operator}
$$

## Fundamental Field Equation

$$
\nabla^2\psi+\lambda\psi=0
$$

$$
\psi(r,\theta)=R(r)\Theta(\theta)
$$

Angular:

$$
\Theta(\theta)=A\cos(N\theta)+B\sin(N\theta)
$$

Radial:

$$
r^2R''+rR'+(\lambda r^2-N^2)R=0
$$

Bounded Solution:

$$
R(r)=J_N(kr)
$$

Mode Field:

$$
\psi_N(r,\theta) =
J_N(kr)\left[A\cos(N\theta)+B\sin(N\theta)\right]
$$

## Boundary Constraints

Dirichlet:

$$
\psi|_{\partial\Omega}=0
$$

Neumann:

$$
\frac{\partial\psi}{\partial n}\Big|_{\partial\Omega}=0
$$

Admissible Space:

$$
\Psi_A =
\{\psi:B(\psi)=0,\;S_N(\psi)=\psi\}
$$

## Symmetry

Rotational Closure:

$$
\Theta\!\left(\theta+\frac{2\pi}{N}\right) =
\Theta(\theta)
$$

Invariant State:

$$
S_N[\psi]=\psi
$$

Dihedral Order:

$$
|D_N|=2N
$$

Orbit Form:

$$
\text{Mode}(N)=\text{Orbit}(D_N)
$$

## Coherence

$$
0\le\rho\le1
$$

$$
\rho =
\frac{|\langle\psi,\psi_{sym}\rangle|}
{\|\psi\|\,\|\psi_{sym}\|}
$$

## Energy

$$
E =
\frac12
\int_\Omega
\left(
|\nabla\psi|^2+\lambda\psi^2
\right)
d\Omega
$$

Eigenmode Reduction:

$$
E =
\lambda
\int_\Omega
\psi^2\,d\Omega
$$

## Standing Wave

$$
\psi(r,\theta,t) =
\psi(r,\theta)\cos(\omega t)
$$

$$
\omega^2=c^2\lambda
$$

## RDG Operators

Relation:

$$
I(S)=\nabla S
$$

Constraint:

$$
\psi_A=C(\psi)
$$

Closure:

$$
\psi_C=D(\psi_A)
$$

Projection:

$$
G=\Gamma(\psi_C)
$$

Pipeline:

$$
S\rightarrow I\rightarrow M\rightarrow C\rightarrow D\rightarrow\Gamma
$$

Recomposition:

$$
G =
\Gamma\circ D\circ C\circ M\circ I(S)
$$

## SID

$$
S=\{N,\lambda,\text{source}\}
$$

$$
I=\{\nabla,\nabla^2,D_N\}
$$

$$
D=\{C,D,\Gamma\}
$$

## PED

$$
P=\{\lambda,k,\omega,\rho\}
$$

$$
E=\{E,\langle\cdot,\cdot\rangle,\psi\}
$$

$$
D=\{\text{closure, orbit, projection}\}
$$

## Universal Form

$$
\text{Structure} =
\Gamma
\Big(
D\big(
C(
\text{Dynamics}(
\text{Relations}(
\text{Distinctions}
))
)
\big)
\Big)
$$

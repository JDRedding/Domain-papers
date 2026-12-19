# Nikola Tesla's Electric Arc Lamp
## US335786 (1886)

The central relationship is the position dependence of magnetic inductance. A changing current modifies magnetic flux linkage, while armature movement modifies the magnetic geometry. Both effects contribute to induced EMF. The same inductance gradients determine electromagnetic force through magnetic co-energy.

Thus, the reconstructed system connects:

1. Electrical current variation.
2. Magnetic flux variation.
3. Position-dependent induction.
4. Electromagnetic force.
5. Mechanical displacement.
6. Electromechanical energy conversion.

**Central finding:** Position-dependent inductance provides a common structure connecting electromagnetic induction and mechanical actuation.

$$
\boxed{\boldsymbol{\mathcal E}_{\mathrm{ind}}=-\frac{d}{dt}\bigl(\mathbf L(x)\mathbf i\bigr)}
$$

$$
\boxed{F_x=\frac12\mathbf i^T\mathbf L'(x)\mathbf i}
$$

$$
\boxed{P_e=\dot W_m+F_x\dot x}
$$

This reconstruction establishes an idealized electromechanical foundation for analyzing Tesla's two-coil regulator. It does not independently establish the precise friction-clamp switching sequence, arc stability, or complete closed-loop behavior.

Historical components:
- MM: Low-resistance main-circuit electromagnet.
- NN: High-resistance shunt electromagnet.
- Armature: Mechanical element responding to magnetic forces.
- Regulator: Mechanical mechanism controlling arc operation.

The equations constitute a modern electromechanical reconstruction, not equations explicitly supplied by Tesla.

**Fundamentals:** Electromotive force (EMF) is measured in volts (V), while electromagnetic force is measured in newtons (N).

### 2. Types and Variables
- `E, E_ind, E_M, E_N`: Electromotive force [V].
- `V_s, V_a`: Supply and arc voltages [V].
- `I_M, I_N`: Main and shunt currents [A].
- `R_M, R_N`: Main and shunt resistances [Ω].
- `L_M, L_N`: Self-inductances [H].
- `M_c`: Mutual inductance [H].
- `L(x)`: Position-dependent inductance matrix [H].
- `Phi`: Magnetic flux [Wb].
- `lambda`: Magnetic flux linkage [Wb-turn].
- `B`: Magnetic flux density [T].
- `H`: Magnetic field intensity [A/m].
- `n`: Number of turns [dimensionless].
- `A`: Magnetic cross-sectional area [m²].
- `x`: Armature displacement [m].
- `v = dx/dt`: Armature velocity [m/s].
- `F_x`: Electromagnetic force [N].
- `W_m, W_m'`: Magnetic energy and co-energy [J].
- `P_e, P_m`: Electrical and mechanical power [W].
- `m`: Effective moving mass [kg].
- `b`: Mechanical damping coefficient [N·s/m].
- `k`: Effective restoring stiffness [N/m].
- `x_0`: Reference displacement [m].
- `t`: Time [s].
- `q`: Electric charge [C].
- `l`: Conductor length [m].
- `i`: Coil-current vector [A].
- `E_field`: Electric field [V/m].
- `F_ext`: External mechanical force [N].

Notation:
- `d/dt`: Time derivative.
- `d/dx`: Position derivative.
- `L' = dL/dx`: Inductance gradient [H/m].
- `i^T`: Transpose of current vector.
- `∇×`: Curl operator.
- `∂`: Partial derivative.

### 3. Fundamental Electromotive Equations
Electromotive force is electrical work per unit charge:

$$
\mathcal E=\frac{dW}{dq}
$$

Faraday's induction law:

$$
\mathcal E_{\mathrm{ind}}=-\frac{d\Phi}{dt}
$$

For a stationary coil of `n` identical turns:

$$
\mathcal E_{\mathrm{ind}}=-n\frac{d\Phi}{dt}
$$

Maxwell-Faraday equation:

$$
\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}
$$

Integral form for a stationary surface:

$$
\oint_{\partial S}\mathbf E\cdot d\mathbf l=-\frac{d}{dt}\int_S\mathbf B\cdot d\mathbf A
$$

Magnetic flux:

$$
\Phi=\int_S\mathbf B\cdot d\mathbf A
$$

The negative sign expresses Lenz's law.

### 4. Flux Linkage and Self-Induction
For identical turns linking the same flux:

$$
\lambda=n\Phi
$$

For a linear magnetic circuit:

$$
\lambda=LI
$$

Induced EMF:

$$
\mathcal E_{\mathrm{ind}}=-\frac{d\lambda}{dt}=-\frac{d(LI)}{dt}
$$

Expanding:

$$
\boxed{\mathcal E_{\mathrm{ind}}=-L\frac{dI}{dt}-I\frac{dL}{dt}}
$$

For position-dependent inductance:

$$
L=L(x),\qquad \frac{dL}{dt}=\frac{dL}{dx}\dot x
$$

Therefore:

$$
\boxed{\mathcal E_{\mathrm{ind}}=-L\dot I-I L'(x)\dot x}
$$

Components:
- `-L*dI/dt`: Current-dependent induction.
- `-I*L'(x)*dx/dt`: Motion-dependent induction.

### 5. Tesla's Two-Coil Magnetic System
Assume linear, reciprocal magnetic coupling with one effective mechanical coordinate.

Flux linkages:

$$
\lambda_M=L_M(x)I_M+M_c(x)I_N
$$

$$
\lambda_N=L_N(x)I_N+M_c(x)I_M
$$

Induced EMFs:

$$
\mathcal E_M=-\frac{d\lambda_M}{dt}
$$

$$
\mathcal E_N=-\frac{d\lambda_N}{dt}
$$

Expanded main-coil equation:

$$
\boxed{\mathcal E_M=-L_M\dot I_M-M_c\dot I_N-(I_ML_M'+I_NM_c')\dot x}
$$

Expanded shunt-coil equation:

$$
\boxed{\mathcal E_N=-L_N\dot I_N-M_c\dot I_M-(I_NL_N'+I_MM_c')\dot x}
$$

Three induction mechanisms:
1. Self-induction.
2. Mutual induction.
3. Motion-dependent induction.

**Historical constraint:** The patent identifies two electromagnets but does not establish a numerical mutual inductance. Mechanical opposition does not require substantial magnetic coupling.

### 6. Electrical Circuit Equations
Assume an ideal voltage source, a main branch containing the arc, and a parallel shunt branch.

Main circuit:

$$
V_s=R_MI_M+\frac{d\lambda_M}{dt}+V_a
$$

Shunt circuit:

$$
V_s=R_NI_N+\frac{d\lambda_N}{dt}
$$

Expanded main circuit:

$$
\boxed{V_s=R_MI_M+V_a+L_M\dot I_M+M_c\dot I_N+(I_ML_M'+I_NM_c')\dot x}
$$

Expanded shunt circuit:

$$
\boxed{V_s=R_NI_N+L_N\dot I_N+M_c\dot I_M+(I_NL_N'+I_MM_c')\dot x}
$$

These equations describe the idealized coupled electrical subsystem. Additional circuit elements and switching conditions may be required to reproduce the historical regulator.

### 7. Magnetic Co-Energy and Force
For a linear magnetic system:

$$
W_m'=\frac12L_MI_M^2+\frac12L_NI_N^2+M_cI_MI_N
$$

Electromagnetic force at fixed currents:

$$
F_x=\left.\frac{\partial W_m'}{\partial x}\right|_{I_M,I_N}
$$

Therefore:

$$
\boxed{F_x=\frac12I_M^2L_M'+\frac12I_N^2L_N'+I_MI_NM_c'}
$$

Force components:
- Main-coil contribution.
- Shunt-coil contribution.
- Mutual-coupling contribution.

For negligible mutual coupling:

$$
M_c\rightarrow0
$$

$$
\lambda_M=L_MI_M,\qquad \lambda_N=L_NI_N
$$

$$
\boxed{F_x=\frac12I_M^2L_M'+\frac12I_N^2L_N'}
$$

Opposing mechanical forces can arise when the inductance gradients have opposite signs relative to the chosen displacement coordinate.

### 8. Matrix Representation
Current vector:

$$
\mathbf i=\begin{bmatrix}I_M\\I_N\end{bmatrix}
$$

Inductance matrix:

$$
\mathbf L(x)=
\begin{bmatrix}L_M&M_c
\\M_c&L_N
\end{bmatrix}
$$

Flux linkage:

$$
\boldsymbol\lambda=\mathbf L(x)\mathbf i
$$

Induced EMF:

$$
\boxed{\boldsymbol{\mathcal E}_{\mathrm{ind}}=-\mathbf L(x)\dot{\mathbf i}-\mathbf L'(x)\mathbf i\dot x}
$$

Magnetic energy:

$$
W_m=\frac12\mathbf i^T\mathbf L(x)\mathbf i
$$

Electromagnetic force:

$$
\boxed{F_x=\frac12\mathbf i^T\mathbf L'(x)\mathbf i}
$$

For a passive linear magnetic model, the inductance matrix is symmetric and positive semidefinite.

### 9. Electromechanical Energy Conversion
Electrical power entering the ideal magnetic subsystem:

$$
P_e=\mathbf i^T\dot{\boldsymbol\lambda}
$$

Magnetic energy derivative:

$$
\dot W_m=\mathbf i^T\mathbf L\dot{\mathbf i}+\frac12\mathbf i^T\mathbf L'\mathbf i\dot x
$$

Electrical magnetic-port power:

$$
P_e=\mathbf i^T\mathbf L\dot{\mathbf i}+\mathbf i^T\mathbf L'\mathbf i\dot x
$$

Subtracting:

$$
P_e-\dot W_m=\frac12\mathbf i^T\mathbf L'\mathbf i\dot x
$$

Since:

$$
F_x=\frac12\mathbf i^T\mathbf L'\mathbf i
$$

The energy-conversion identity becomes:

$$
\boxed{P_e=\dot W_m+F_x\dot x}
$$

Mechanical power:

$$
P_m=F_x\dot x
$$

This identity applies to the idealized lossless magnetic subsystem. Coil resistance, arc dissipation, friction, and magnetic losses are accounted for separately.

### 10. Mechanical Dynamics
A proposed lumped mechanical approximation is:

$$
\boxed{m\ddot x+b\dot x+k(x-x_0)=F_x+F_{\mathrm{ext}}}
$$

Substituting electromagnetic force:

$$
\boxed{m\ddot x+b\dot x+k(x-x_0)=\frac12I_M^2L_M'+\frac12I_N^2L_N'+I_MI_NM_c'+F_{\mathrm{ext}}}
$$

This model connects:
- Electromagnetic attraction.
- Armature displacement.
- Mechanical inertia.
- Damping.
- Restoring force.

The historical friction-clamp mechanism requires additional engagement, release, and contact conditions. A smooth mass-spring-damper model alone does not reproduce its switching behavior.

### 11. General Motional EMF
For a moving material circuit:

$$
\mathcal E=\oint_C(\mathbf E+\mathbf v\times\mathbf B)\cdot d\mathbf l
$$

For a straight conductor moving perpendicular to a uniform magnetic field:

$$
|\mathcal E_{\mathrm{motion}}|=B\ell v
$$

This describes general electromagnetic motion-induced voltage, not necessarily the specific mechanism governing Tesla's arc lamp.

### 12. Final Reconstructed Equation Set
Fundamental induction:

$$
\mathcal E_{\mathrm{ind}}=-\frac{d\lambda}{dt}
$$

Position-dependent self-induction:

$$
\mathcal E_{\mathrm{ind}}=-L\dot I-IL'\dot x
$$

Two-coil flux linkage:

$$
\lambda_M=L_MI_M+M_cI_N
$$

$$
\lambda_N=L_NI_N+M_cI_M
$$

Electrical circuits:

$$
V_s=R_MI_M+\dot\lambda_M+V_a
$$

$$
V_s=R_NI_N+\dot\lambda_N
$$

Magnetic co-energy:

$$
W_m'=\frac12L_MI_M^2+\frac12L_NI_N^2+M_cI_MI_N
$$

Electromagnetic force:

$$
F_x=\frac12I_M^2L_M'+\frac12I_N^2L_N'+I_MI_NM_c'
$$

Mechanical dynamics:

$$
m\ddot x+b\dot x+k(x-x_0)=F_x+F_{\mathrm{ext}}
$$

Energy conversion:

$$
P_e=\dot W_m+F_x\dot x
$$

### External Articles and References 
1. Nikola Tesla, *Electric Arc Lamp*, US335786A (1886).
2. Markus Zahn, *Electromagnetic Field Theory*, Faraday's Law.
3. OpenStax, *University Physics*, Faraday's Law.

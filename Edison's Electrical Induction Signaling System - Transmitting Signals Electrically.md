# Means for Transmitting Signals Electrically  
## Edison's Electrical Induction Signaling System

**Inventor:** Thomas Alva Edison  
**Patent:** Means for Transmitting Signals Electrically  
**Filed:** May 23, 1885  
**Issued:** December 29, 1891  
**Classification:** Electromagnetism, electrostatic induction, wireless signaling, electromagnetic coupling.  
**Source:** [U.S. Patent 465,971](https://earlyradiohistory.us/465971.htm)

## Abstract

Edison's patent provides a construction for wireless electrical signaling through elevated conductors and electrostatic induction. Modern electromagnetic theory permits reconstruction of its capacitance relationships, induction dynamics, field geometry, and propagation constraints. The mathematical reconstruction establishes possible coupling mechanisms but does not independently validate the patent's claimed transmission range.

The reconstruction identifies four related structures:

1. **Geometry:** Conducting surfaces and environmental boundaries determine capacitance.
2. **Coupling:** Electrical potentials and charge distributions interact through electromagnetic fields.
3. **Dynamics:** Changing potentials generate currents and induce receiver responses.
4. **Evolution:** Changing geometry modifies coupling and electrical behavior.

The central relationship is:

$$
\boxed{\mathbf Q=\mathbf C(\mathcal G)\mathbf V}
$$

Its dynamical extension is:

$$
\boxed{\dot{\mathbf Q}=\mathbf C(\mathcal G)\dot{\mathbf V}+\dot{\mathbf C}(\mathcal G)\mathbf V}
$$

These equations show that electrical behavior depends on both electrical state and conductor geometry.


## 1. Introduction

Edison's patent describes wireless electrical signaling through elevated conducting surfaces, induction coils, electrical grounds, and electrostatic coupling. The intervening air acts as a dielectric, allowing changing electrical potentials at one station to influence another without a direct connecting wire. The following equations reconstruct the system using conventional electromagnetic theory. They distinguish Edison's historical apparatus from subsequent mathematical interpretation.

## 2. Types and Notation

## Types and Notation

| Symbol | Type / Domain | Definition | Unit |
|---|---|---|---|
| $t$ | $\mathbb{R}_{\geq 0}$ | Time | s |
| $r$ | $\mathbb{R}_{>0}$ | Station separation | m |
| $h_T,h_R$ | $\mathbb{R}_{\geq 0}$ | Conductor elevations | m |
| $A_T,A_R$ | $\mathbb{R}_{>0}$ | Conductor areas | m² |
| $V_T,V_R$ | $\mathbb{R}$ | Electrical potentials | V |
| $Q_T,Q_R$ | $\mathbb{R}$ | Electrical charges | C |
| $I_T,I_R$ | $\mathbb{R}$ | Electrical currents | A |
| $C_T,C_R$ | $\mathbb{R}_{>0}$ | Capacitances to reference | F |
| $C_m$ | $\mathbb{R}_{\geq 0}$ | Mutual capacitance | F |
| $R_T,R_R$ | $\mathbb{R}_{>0}$ | Electrical resistances | Ω |
| $L_1,L_2$ | $\mathbb{R}_{>0}$ | Winding inductances | H |
| $M$ | $\mathbb{R}$ | Signed mutual inductance | H |
| $k$ | $[-1,1]$ | Signed inductive coupling coefficient | Dimensionless |
| $\epsilon$ | $\mathbb{R}_{>0}$ | Permittivity | F/m |
| $\mu$ | $\mathbb{R}_{>0}$ | Permeability | H/m |
| $\sigma$ | $\mathbb{R}_{\geq 0}$ | Electrical conductivity | S/m |
| $\rho$ | $\mathbb{R}$ | Volume charge density | C/m³ |
| $\mathbf{E}$ | Vector field | Electric field | V/m |
| $\mathbf{B}$ | Vector field | Magnetic flux density | T |
| $\mathbf{D}$ | Vector field | Electric displacement field | C/m² |
| $\mathbf{H}$ | Vector field | Magnetic field intensity | A/m |
| $\mathbf{J}_f$ | Vector field | Free-current density | A/m² |
| $f$ | $\mathbb{R}_{\geq 0}$ | Frequency | Hz |
| $\omega$ | $\mathbb{R}_{\geq 0}$ | Angular frequency | rad/s |
| $\lambda$ | $\mathbb{R}_{>0}$ | Wavelength | m |
| $R_E$ | $\mathbb{R}_{>0}$ | Earth's radius | m |
| $\mathcal{G}$ | Geometric configuration | Conductor geometry and environmental boundaries | Dimensionless |
| $\mathbf{C}$ | $\mathbb{R}^{2\times 2}$ | Capacitance matrix | F |
| $\mathbf{G}$ | $\mathbb{R}^{2\times 2}$ | Conductance matrix | S |
| $\mathbf{x}$ | $\mathbb{R}^2$ | Electrical state vector | V |
| $\mathbf{u}$ | $\mathbb{R}^2$ | Injected-current vector | A |
| $s$ | $\mathbb{C}$ | Laplace variable | s⁻¹ |
| $j$ | $j^2=-1$ | Imaginary unit | Dimensionless |
| $\dot{x}$ | $dx/dt$ | Time derivative | Variable-dependent |
| $\nabla$ | Differential operator | Gradient | m⁻¹ |
| $\nabla\cdot$ | Differential operator | Divergence | m⁻¹ |
| $\nabla\times$ | Differential operator | Curl | m⁻¹ |
| $\nabla^2$ | Differential operator | Laplacian | m⁻² |
## 3. Electromagnetic Fundamentals

### 3.1 Maxwell's Equations

$$
\nabla\cdot\mathbf D=\rho
$$

$$
\nabla\cdot\mathbf B=0
$$

$$
\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}
$$

$$
\nabla\times\mathbf H=\mathbf J_f+\frac{\partial\mathbf D}{\partial t}
$$

For linear, isotropic media:

$$
\mathbf D=\epsilon\mathbf E,\qquad
\mathbf B=\mu\mathbf H,\qquad
\mathbf J_f=\sigma\mathbf E
$$

Charge conservation:

$$
\boxed{\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J_f=0}
$$

### 3.2 Electrostatic Potential

$$
\mathbf E=-\nabla V
$$

$$
\boxed{\nabla\cdot(\epsilon\nabla V)=-\rho}
$$

For uniform permittivity:

$$
\nabla^2V=-\frac{\rho}{\epsilon}
$$

In charge-free regions:

$$
\boxed{\nabla^2V=0}
$$

## 4. Electrostatic Coupling

### 4.1 Capacitance

$$
\boxed{Q=CV}
$$

Parallel-plate approximation:

$$
C=\frac{\epsilon A}{d}
$$

Here $d$ is conductor separation. This approximation requires separation small relative to conductor dimensions and is generally unsuitable for Edison's distant elevated conductors.

### 4.2 Capacitance Matrix

For two conductors referenced to a common electrical potential:

$$
\boxed{
\begin{bmatrix}Q_T\\Q_R\end{bmatrix} =
\begin{bmatrix}
C_T+C_m&-C_m\\
-C_m&C_R+C_m
\end{bmatrix}
\begin{bmatrix}V_T\\V_R\end{bmatrix}
}
$$

Expanded:

$$
Q_T=(C_T+C_m)V_T-C_mV_R
$$

$$
Q_R=(C_R+C_m)V_R-C_mV_T
$$

For fixed geometry and receiver potential:

$$
\boxed{\Delta Q_R=-C_m\Delta V_T}
$$

This represents induced charge redistribution without a direct metallic connection.

## 5. Dynamic Capacitive Coupling

For fixed capacitances:

$$
I_T=(C_T+C_m)\dot V_T-C_m\dot V_R
$$

$$
I_R=(C_R+C_m)\dot V_R-C_m\dot V_T
$$

Mutual capacitive current, positive from transmitter to receiver:

$$
\boxed{I_m=C_m\frac{d(V_T-V_R)}{dt}}
$$

### 5.1 Receiver Dynamics

For a simplified receiver with resistance $R_R$ and capacitance $C_R$ to ground:

$$
C_R\dot V_R+\frac{V_R}{R_R}+C_m(\dot V_R-\dot V_T)=0
$$

Therefore:

$$
\boxed{(C_R+C_m)\dot V_R+\frac{V_R}{R_R}=C_m\dot V_T}
$$

### 5.2 Transfer Function

Assuming zero initial conditions:

$$
\boxed{H(s)=\frac{V_R(s)}{V_T(s)}=\frac{sR_RC_m}{1+sR_R(C_R+C_m)}}
$$

Define the time constant:

$$
\tau=R_R(C_R+C_m)
$$

Then:

$$
\boxed{H(s)=\frac{C_m}{C_R+C_m}\frac{s\tau}{1+s\tau}}
$$

The simplified receiver exhibits high-pass behavior.

## 6. Induction-Coil Dynamics

Edison's transmitter uses a rapidly interrupted primary current to induce secondary voltage impulses.

For coupled inductors with a consistent winding orientation:

$$
V_1=L_1\frac{dI_1}{dt}+M\frac{dI_2}{dt}
$$

$$
V_2=M\frac{dI_1}{dt}+L_2\frac{dI_2}{dt}
$$

Mutual inductance:

$$
\boxed{M=k\sqrt{L_1L_2}}
$$

For a lightly loaded secondary, the induced contribution is approximately:

$$
\boxed{V_2\approx M\frac{dI_1}{dt}}
$$

The approximation neglects secondary self-induction and other terminal-voltage contributions.

## 7. Geometry and Field Energy

### 7.1 Geometric Coupling

$$
\boxed{C_m=F(\mathcal G,\epsilon)}
$$

The geometry $\mathcal G$ includes conductor area, shape, orientation, elevation, separation, ground connections, and environmental boundaries.

Capacitance must be obtained from the relevant electrostatic boundary-value problem.

### 7.2 Electric-Field Energy

For a linear dielectric occupying region $\Omega$:

$$
\boxed{U_E=\frac12\int_\Omega\mathbf E\cdot\mathbf D\,d^3x}
$$

For the simplified two-conductor network:

$$
\boxed{U_E=\frac12C_TV_T^2+\frac12C_RV_R^2+\frac12C_m(V_T-V_R)^2}
$$

## 8. Time-Dependent Geometry

If conductor geometry changes:

$$
\mathbf Q(t)=\mathbf C(t)\mathbf V(t)
$$

Differentiation gives:

$$
\boxed{\dot{\mathbf Q}=\mathbf C\dot{\mathbf V}+\dot{\mathbf C}\mathbf V}
$$

For a single capacitor:

$$
\boxed{I=C\dot V+V\dot C}
$$

If capacitance depends on mechanical coordinate $x$:

$$
\dot C=\frac{\partial C}{\partial x}\dot x
$$

Therefore:

$$
\boxed{I=C\dot V+V\frac{\partial C}{\partial x}\dot x}
$$

The first term describes electrical variation at fixed geometry; the second describes variation resulting from geometric change.

This is a modern electromechanical extension, not an explicitly claimed operating mechanism in the patent.

## 9. Propagation and Range

### 9.1 Geometric Horizon

For a spherical Earth:

$$
d_h=\sqrt{(R_E+h)^2-R_E^2}
$$

$$
\boxed{d_h=\sqrt{2R_Eh+h^2}}
$$

For $h\ll R_E$:

$$
\boxed{d_h\approx\sqrt{2R_Eh}}
$$

For two elevated stations:

$$
\boxed{d_{\max}\approx\sqrt{2R_Eh_T}+\sqrt{2R_Eh_R}}
$$

This is a geometric line-of-sight estimate, not a guarantee of signal reception.

### 9.2 Electromagnetic Propagation

For a homogeneous, source-free, lossless medium:

$$
\boxed{\nabla^2\mathbf E-\mu\epsilon\frac{\partial^2\mathbf E}{\partial t^2}=0}
$$

Propagation speed:

$$
\boxed{v=\frac1{\sqrt{\mu\epsilon}}}
$$

Frequency and wavelength:

$$
\boxed{\omega=2\pi f,\qquad\lambda=\frac vf}
$$

### 9.3 Propagation Regime

Define the dimensionless parameter:

$$
\boxed{\eta=\frac{\omega r}{v}=\frac{2\pi r}{\lambda}}
$$

- $\eta\ll1$: Quasistatic coupling may be appropriate.
- $\eta\sim1$: Propagation effects become important.
- $\eta\gg1$: Full electromagnetic-wave treatment is generally required.

Conductor dimensions and environmental conditions also influence the applicable approximation.

## 10. Signal Detection and Power

For sinusoidal excitation:

$$
V_T(t)=V_0\cos(\omega t)
$$

Mutual capacitive current in phasor notation:

$$
\boxed{I_m=j\omega C_m(V_T-V_R)}
$$

Capacitive reactance magnitude:

$$
\boxed{|X_C|=\frac1{\omega C_m}}
$$

Receiver power:

$$
\boxed{P_R=\frac{V_{R,\mathrm{rms}}^2}{R_R}}
$$

Using the simplified transfer function:

$$
\boxed{P_R=\frac{|H(j\omega)|^2V_{T,\mathrm{rms}}^2}{R_R}}
$$

where:

$$
\boxed{|H(j\omega)|^2=\frac{\omega^2R_R^2C_m^2}{1+\omega^2R_R^2(C_R+C_m)^2}}
$$

This estimate excludes radiation losses, detailed environmental coupling, and nonlinear receiver behavior.

## 11. Generalized Dynamical System

Define:

$$
\mathbf x=\begin{bmatrix}V_T\\V_R\end{bmatrix}
$$

$$
\mathbf C=
\begin{bmatrix}
C_T+C_m&-C_m\\
-C_m&C_R+C_m
\end{bmatrix}
$$

$$
\mathbf G=
\begin{bmatrix}
1/R_T&0\\
0&1/R_R
\end{bmatrix}
$$

Let $\mathbf u(t)$ represent externally injected node currents.

Charge conservation gives:

$$
\boxed{\frac{d}{dt}(\mathbf C\mathbf x)+\mathbf G\mathbf x=\mathbf u}
$$

For fixed geometry:

$$
\boxed{\mathbf C\dot{\mathbf x}+\mathbf G\mathbf x=\mathbf u}
$$

For evolving geometry:

$$
\boxed{\mathbf C\dot{\mathbf x}+\dot{\mathbf C}\mathbf x+\mathbf G\mathbf x=\mathbf u}
$$

For invertible $\mathbf C$:

$$
\boxed{\dot{\mathbf x}=\mathbf C^{-1}(\mathbf u-\mathbf G\mathbf x-\dot{\mathbf C}\mathbf x)}
$$

This is a lumped capacitive reconstruction, not a complete model of the patent's induction coils, receiver, and distributed electromagnetic fields.

## 12. Principal Reconstructed Equations

**Electrostatic coupling:**

$$
\boxed{\mathbf Q=\mathbf C(\mathcal G)\mathbf V}
$$

**Capacitive current:**

$$
\boxed{\mathbf I_C=\mathbf C\dot{\mathbf V}}
$$

**Dynamic geometric coupling:**

$$
\boxed{\mathbf I_C=\mathbf C(\mathcal G)\dot{\mathbf V}+\dot{\mathbf C}(\mathcal G)\mathbf V}
$$

**Inductive excitation:**

$$
\boxed{V_2\approx M\dot I_1}
$$

**Electrostatic field:**

$$
\boxed{\nabla\cdot(\epsilon\nabla V)=-\rho}
$$

**Electromagnetic propagation:**

$$
\boxed{v=\frac1{\sqrt{\mu\epsilon}}}
$$

**Generalized circuit dynamics:**

$$
\boxed{\mathbf C\dot{\mathbf x}+\dot{\mathbf C}\mathbf x+\mathbf G\mathbf x=\mathbf u}
$$

## External Articles and References

1. Edison, Thomas A. (1891). *Means for Transmitting Signals Electrically*. U.S. Patent 465,971. [Patent specification](https://earlyradiohistory.us/465971.htm).
2. Thomas A. Edison Papers Digital Edition. [Patent archival record](https://edisondigital.rutgers.edu/patents/document/PAT465971).

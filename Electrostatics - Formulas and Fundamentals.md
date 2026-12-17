# Electrostatics - Formulas and Fundamentals
Electrostatics describes the relationships among electric charge, electric force, electric field, potential, and stored energy under time-independent conditions.

The principal relationships are:

$$
\vec F = q\vec E
$$

$$
\vec E = -\nabla V
$$

$$
\Delta U = q\Delta V
$$

$$
\oint_S\vec E\cdot d\vec A = \frac{Q_{\mathrm{enclosed}}}{\varepsilon_0}
$$

These equations connect charge distributions, forces, fields, potentials, and energy through a common mathematical framework.

## Fundamental Constants and Units

$$
\begin{aligned}
\varepsilon_0 &\approx 8.8541878128\times10^{-12}\ \mathrm{F/m}\\
k &= \frac{1}{4\pi\varepsilon_0}\approx8.99\times10^9\ \mathrm{N\,m^2/C^2}\\
e &= 1.602176634\times10^{-19}\ \mathrm{C}\quad\text{(exact)}
\end{aligned}
$$

- $\varepsilon_0$: Vacuum permittivity.
- $k$: Coulomb constant.
- $e$: Elementary charge magnitude.
- $1\ \mathrm{N/C}=1\ \mathrm{V/m}$
- $1\ \mathrm{V}=1\ \mathrm{J/C}$
- $1\ \mathrm{F}=1\ \mathrm{C/V}$
- $1\ \mathrm{A}=1\ \mathrm{C/s}$
- $1\ \mathrm{W}=1\ \mathrm{J/s}$

## Fundamental Principles

1. **Charge conservation:** Total electric charge is conserved.
2. **Superposition:** Electric fields from multiple sources add vectorially.
3. **Conservative fields:** Electrostatic work is path-independent.
4. **Potential reference:** Electric potential is defined up to an additive constant.
5. **Field direction:** The electric field points in the direction of force on a positive test charge.
6. **Conductors:** The internal electric field of a conductor in electrostatic equilibrium is zero.
7. **Surface charge:** Excess charge on an isolated conductor in electrostatic equilibrium resides on its surface.
8. **Gauss's law:** Net electric flux through a closed surface depends on the net enclosed charge.
9. **Scalar and vector quantities:** Electric potential is scalar; electric field is vectorial.
10. **Electrostatic approximation:** Charge distributions and electric fields are time-independent.

## 1. Coulomb's Law

$$
F = k\frac{|q_1q_2|}{r^2}
$$

$$
k = \frac{1}{4\pi\varepsilon_0}
$$

**Notation**
- $F$: Electric force magnitude (N).
- $q_1,q_2$: Electric charges (C).
- $r$: Separation distance (m).
- $k$: Coulomb constant ($\mathrm{N\,m^2/C^2}$).

**Fundamental:** Like charges repel; opposite charges attract. The force acts along the line connecting the charges.

## 2. Electric Field

$$
\vec E = \frac{\vec F}{q_0}
$$

$$
\vec E = k\frac{q}{r^2}\hat r
$$

**Notation**
- $\vec E$: Electric field (N/C or V/m).
- $\vec F$: Force on the test charge (N).
- $q_0$: Nonzero test charge (C).
- $q$: Source charge (C).
- $r$: Distance from source charge (m).
- $\hat r$: Outward radial unit vector.

**Fundamental:** Electric field is force per unit positive test charge. A negative source charge produces an inward-directed field.

## 3. Electric Potential

$$
V = \frac{U}{q_0}
$$

$$
V_{\mathrm{point}} = k\frac{q}{r}
$$

$$
V_{\mathrm{multiple}} = \sum_i k\frac{q_i}{r_i}
$$

**Notation**
- $V$: Electric potential (V = J/C).
- $U$: Potential energy relative to the chosen reference (J).
- $q_0$: Nonzero test charge (C).
- $q,q_i$: Source charges (C).
- $r,r_i$: Distances from source charges (m).

**Fundamental:** Electric potential is scalar and obeys superposition. For localized charge distributions, the reference is commonly $V(\infty)=0$.

For quasistatic displacement from a reference point:

$$
V-V_{\mathrm{ref}} = \frac{W_{\mathrm{ext}}}{q_0}
$$

where $W_{\mathrm{ext}}$ is the external work required to move the test charge from the reference point.

## 4. Electric Potential Energy

$$
U = k\frac{q_1q_2}{r}
$$

$$
U_{\mathrm{dipole}} = -\vec p\cdot\vec E=-pE\cos\theta
$$

$$
\Delta U = -W_{\mathrm{electric}}=W_{\mathrm{ext}}
$$

**Notation**
- $U$: Electric potential energy (J).
- $q_1,q_2$: Electric charges (C).
- $r$: Charge separation (m).
- $\vec p$: Electric dipole moment (C·m).
- $\vec E$: Uniform external electric field (N/C).
- $\theta$: Angle between $\vec p$ and $\vec E$.
- $W_{\mathrm{electric}}$: Work performed by the electric force (J).
- $W_{\mathrm{ext}}$: Quasistatic external work (J).

**Fundamental:** Electric forces convert potential energy into kinetic energy. The dipole expression assumes a uniform external field.

## 5. Electric Dipole

$$
\vec p = q\vec d
$$

$$
p = qd
$$

$$
V_{\mathrm{dipole}} = k\frac{p\cos\theta}{r^2}
$$

$$
E_{\mathrm{axial}} = \frac{2kp}{r^3}
$$

$$
E_{\mathrm{equatorial}} = \frac{kp}{r^3}
$$

$$
\vec\tau = \vec p\times\vec E
$$

$$
\tau = pE\sin\theta
$$

**Notation**
- $\vec p$: Electric dipole moment (C·m).
- $q$: Positive charge magnitude (C).
- $\vec d$: Displacement from negative to positive charge (m).
- $r$: Distance from dipole center (m).
- $\theta$: Angle relative to dipole axis.
- $\vec\tau$: Torque (N·m).
- $E_{\mathrm{axial}}$: Axial field magnitude (N/C).
- $E_{\mathrm{equatorial}}$: Equatorial field magnitude (N/C).

**Fundamentals**
- Dipole field formulas assume an ideal dipole or $r\gg d$.
- The equatorial field points opposite $\vec p$.
- A uniform external field produces torque but no net force on an ideal dipole.

## 6. Charge Density

$$
\lambda = \frac{dQ}{dl}
$$

$$
\sigma = \frac{dQ}{dA}
$$

$$
\rho = \frac{dQ}{d\mathcal V}
$$

For uniform charge distributions:

$$
\lambda = \frac{Q}{L}
$$

$$
\sigma = \frac{Q}{A}
$$

$$
\rho = \frac{Q}{\mathcal V}
$$

**Notation**
- $\lambda$: Linear charge density (C/m).
- $\sigma$: Surface charge density (C/m²).
- $\rho$: Volume charge density (C/m³).
- $Q$: Electric charge (C).
- $l,L$: Length coordinates and total length (m).
- $A$: Surface area (m²).
- $\mathcal V$: Volume (m³).

**Fundamental:** Charge density describes how electric charge is distributed over length, area, or volume.

## 7. Gauss's Law

$$
\Phi_E = \oint_S \vec E\cdot d\vec A
$$

$$
\Phi_E = \frac{Q_{\mathrm{enclosed}}}{\varepsilon_0}
$$

**Notation**
- $\Phi_E$: Electric flux (N·m²/C).
- $\vec E$: Electric field (N/C).
- $d\vec A$: Outward-oriented surface element (m²).
- $S$: Closed surface.
- $Q_{\mathrm{enclosed}}$: Net enclosed charge (C).
- $\varepsilon_0$: Vacuum permittivity (F/m).

**Fundamental:** Net electric flux through a closed surface depends only on its net enclosed charge. External charges can affect the local field but contribute zero net flux through that surface.

## 8. Electric Field and Potential

$$
\vec E = -\nabla V
$$

$$
E_x = -\frac{dV}{dx}
$$

$$
V_B-V_A = -\int_A^B \vec E\cdot d\vec l
$$

**Notation**
- $\vec E$: Electric field (V/m).
- $V$: Electric potential (V).
- $\nabla V$: Spatial potential gradient (V/m).
- $E_x$: Electric field component along $x$.
- $d\vec l$: Differential displacement (m).
- $A,B$: Initial and final positions.

**Fundamental:** Electrostatic fields point toward decreasing electric potential. The potential difference is independent of the integration path.

## 9. Continuous Charge Distributions

$$
dq_{\mathrm{line}} = \lambda\,dl
$$

$$
dq_{\mathrm{surface}} = \sigma\,dA
$$

$$
dq_{\mathrm{volume}} = \rho\,d\mathcal V
$$

$$
V(\vec r) = k\int\frac{dq}{R}
$$

$$
\vec E(\vec r) = k\int\frac{\hat R}{R^2}\,dq
$$

**Notation**
- $dq$: Differential charge element (C).
- $\lambda$: Linear charge density (C/m).
- $\sigma$: Surface charge density (C/m²).
- $\rho$: Volume charge density (C/m³).
- $\vec r$: Observation position (m).
- $R$: Distance from source element to observation point (m).
- $\hat R$: Unit vector from source to observation point.

**Fundamental:** Continuous distributions are evaluated by integrating contributions from differential charge elements. The integrals extend over the entire source distribution.

## 10. Work, Energy, and Power

$$
W_{\mathrm{electric}} = -q\Delta V
$$

$$
\Delta U = q\Delta V
$$

$$
U_C = \frac12 CV^2
$$

$$
U_C = \frac{Q^2}{2C}=\frac12 QV
$$

$$
P = \frac{dW}{dt}
$$

$$
P = VI
$$

**Notation**
- $W$: Work or transferred energy (J).
- $U_C$: Stored capacitor energy (J).
- $P$: Power (W).
- $q$: Moving charge (C).
- $C$: Capacitance (F).
- $Q$: Capacitor charge magnitude (C).
- $V$: Capacitor voltage or circuit potential difference (V).
- $I$: Electric current (A).
- $\Delta V$: Final minus initial electric potential (V).

**Fundamentals**
- Electric work equals the negative change in potential energy.
- Ideal capacitors store energy in their electric fields.
- $P=VI$ gives instantaneous electrical power under the passive sign convention.

## 11. Capacitors

$$
C = \frac{Q}{\Delta V}
$$

$$
C_{\mathrm{parallel\ plate}} = \frac{\varepsilon A}{d}
$$

$$
C_{\mathrm{parallel}} = \sum_i C_i
$$

$$
\frac{1}{C_{\mathrm{series}}} = \sum_i\frac{1}{C_i}
$$

$$
C_{\mathrm{sphere}} = 4\pi\varepsilon_0R
$$

$$
u_E = \frac12\varepsilon E^2
$$

**Notation**
- $C$: Capacitance (F).
- $Q$: Charge magnitude on either capacitor plate (C).
- $\Delta V$: Potential difference (V).
- $\varepsilon$: Medium permittivity (F/m).
- $A$: Plate area (m²).
- $d$: Plate separation (m).
- $R$: Isolated conducting sphere radius (m).
- $u_E$: Electric energy density (J/m³).

**Fundamentals**
- Parallel capacitors share voltage; capacitances add.
- Series capacitors carry equal charge magnitudes; reciprocal capacitances add.
- The parallel-plate formula neglects fringing and assumes a uniform dielectric.
- The isolated-sphere formula assumes vacuum surroundings.
- The energy-density expression assumes a linear, isotropic dielectric.

## 12. Common Electric Fields

$$
E_{\mathrm{conductor\ surface}} = \frac{|\sigma|}{\varepsilon_0}
$$

$$
E_{\mathrm{infinite\ sheet}} = \frac{|\sigma|}{2\varepsilon_0}
$$

$$
E_{\mathrm{infinite\ line}} = \frac{|\lambda|}{2\pi\varepsilon_0r}
$$

$$
E_{\mathrm{outside\ sphere}} = k\frac{|Q|}{r^2}
$$

$$
E_{\mathrm{inside\ conductor}} = 0
$$

**Notation**
- $E$: Electric field magnitude (N/C).
- $\sigma$: Surface charge density (C/m²).
- $\lambda$: Linear charge density (C/m).
- $Q$: Total spherical charge (C).
- $r$: Radial distance (m).

**Fundamentals**
- Conductor formulas assume electrostatic equilibrium.
- The conductor surface formula gives the field immediately outside the surface in vacuum.
- Infinite sheet and line formulas assume ideal infinite geometries in vacuum.
- The spherical formula assumes spherical symmetry and applies outside the charge distribution.
- The internal field of a conductor in electrostatic equilibrium is zero.

## 13. Potential Gradient

$$
E_x = -\frac{dV}{dx}
$$

$$
E_{\mathrm{avg},x} = -\frac{\Delta V}{\Delta x}
$$

$$
\vec E = -\left(\frac{\partial V}{\partial x},\frac{\partial V}{\partial y},\frac{\partial V}{\partial z}\right)
$$

**Notation**
- $E_x$: Electric field component along $x$ (V/m).
- $E_{\mathrm{avg},x}$: Average field component along $x$ (V/m).
- $V$: Electric potential (V).
- $\Delta V$: Potential difference (V).
- $\Delta x$: Displacement along $x$ (m).

**Fundamental:** Electric field is the negative spatial gradient of electric potential. The average-field expression applies along a one-dimensional path.

## 14. Motion of a Charge

$$
\vec F = q\vec E
$$

$$
\vec a = \frac{q\vec E}{m}
$$

$$
\vec v(t) = \vec v_0+\vec a t
$$

$$
\vec r(t) = \vec r_0+\vec v_0t+\frac12\vec a t^2
$$

**Notation**
- $\vec F$: Electric force (N).
- $q$: Particle charge (C).
- $\vec E$: Electric field (N/C).
- $m$: Particle mass (kg).
- $\vec a$: Acceleration (m/s²).
- $\vec v_0$: Initial velocity (m/s).
- $\vec r_0$: Initial position (m).
- $t$: Elapsed time (s).

**Fundamentals**
- Positive charges accelerate along the electric field.
- Negative charges accelerate opposite the electric field.
- The kinematic equations assume a constant, uniform field and negligible additional forces.
- The model uses nonrelativistic mechanics.

## 15. Current and Resistance

$$
I = \frac{dQ}{dt}
$$

$$
V = IR
$$

$$
R = \rho_R\frac{L}{A}
$$

$$
P = VI=I^2R=\frac{V^2}{R}
$$

**Notation**
- $I$: Electric current (A).
- $Q$: Transferred charge (C).
- $V$: Potential difference (V).
- $R$: Electrical resistance (Ω).
- $\rho_R$: Electrical resistivity (Ω·m).
- $L$: Conductor length (m).
- $A$: Conductor cross-sectional area (m²).
- $P$: Electrical power (W).

**Fundamentals**
- Current is the rate of electric charge transfer.
- Conventional current follows positive-charge motion.
- Electron drift in metallic conductors is opposite conventional current.
- Ohm's law assumes ohmic behavior.
- The resistance formula assumes a uniform conductor.
- The resistive power identities assume the passive sign convention.

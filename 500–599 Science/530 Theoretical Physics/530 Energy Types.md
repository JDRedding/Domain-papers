# Types of Energy
- 530	Physics, forms of energy
## Equations and Notation

Energy is represented mathematically through system states, motion, configurations, fields, interactions, and transfer processes. The ten conventional categories describe overlapping physical manifestations rather than ten independent conserved quantities.

The common mathematical foundation is:

$$
\boxed{E_{\mathrm{total}}=\sum_iE_i}
$$

$$
\boxed{\frac{dE_{\mathrm{total}}}{dt}=0}
$$

$$
\boxed{\frac{\partial u}{\partial t}+\nabla\cdot\mathbf J_E=0}
$$

These equations express total energy accounting, isolated-system conservation, and local energy continuity, respectively, subject to defined system boundaries and nonoverlapping energy contributions.

## Fundamentals

Energy is a conserved physical quantity measured in joules (J). Its mathematical descriptions depend on the physical system, interactions, and reference conditions.

$$
E\,[J]=kg\cdot m^2/s^2
$$

**Work, power, and conservation:**

$$
W=\int_A^B\mathbf F\cdot d\mathbf r
$$

$$
P=\frac{dE_{\mathrm{transferred}}}{dt}
$$

$$
\frac{dE_{\mathrm{total}}}{dt}=0
$$

The conservation equation applies to an isolated system.

**Notation:**
- $E$: energy (J).
- $W$: work (J).
- $P$: power (W).
- $\mathbf F$: force vector (N).
- $d\mathbf r$: infinitesimal displacement (m).
- $t$: time (s).
- $A,B$: initial and final positions.

## 1. Kinetic Energy

Energy associated with motion.

**Translational:**

$$
E_k=\frac12 mv^2
$$

**Momentum:**

$$
p=mv,\qquad E_k=\frac{p^2}{2m}
$$

**Rotational:**

$$
E_{\mathrm{rot}}=\frac12 I_m\omega^2
$$

**Relativistic:**

$$
E_k=(\gamma-1)mc^2
$$

$$
\gamma=\frac{1}{\sqrt{1-v^2/c^2}}
$$

**Notation:**
- $E_k$: kinetic energy (J).
- $m$: mass (kg).
- $v$: speed (m/s).
- $p$: momentum (kg·m/s).
- $I_m$: moment of inertia (kg·m²).
- $\omega$: angular velocity (rad/s).
- $c$: speed of light (m/s).
- $\gamma$: Lorentz factor (dimensionless).

Classical kinetic energy assumes $v\ll c$.

## 2. Potential Energy

Energy associated with position or configuration.

**Gravitational, near Earth's surface:**

$$
U_g=mgh
$$

**Newtonian gravitational:**

$$
U_g=-\frac{GMm}{r}
$$

**Conservative force:**

$$
\mathbf F=-\nabla U
$$

$$
\Delta U=-\int_A^B\mathbf F\cdot d\mathbf r
$$

**Notation:**
- $U,U_g$: potential and gravitational potential energy (J).
- $G$: gravitational constant (N·m²/kg²).
- $M,m$: interacting masses (kg).
- $g$: gravitational acceleration (m/s²).
- $h$: height relative to reference (m).
- $r$: separation (m).
- $\nabla$: spatial gradient operator.
- $\Delta U$: potential-energy change (J).

The $mgh$ approximation assumes approximately constant $g$.

## 3. Heat and Thermal Energy

Thermal energy is associated with microscopic states; heat is energy transferred because of a temperature difference.

**Sensible heat:**

$$
Q=mc_p\Delta T
$$

**Phase change:**

$$
Q=mL
$$

**Monatomic ideal-gas internal energy:**

$$
U_{\mathrm{th}}=\frac32Nk_BT=\frac32nRT
$$

**First law of thermodynamics:**

$$
\Delta U=Q-W_{\mathrm{by}}
$$

**Notation:**
- $Q$: heat transferred into the system (J).
- $U,U_{\mathrm{th}}$: internal energy (J).
- $m$: mass (kg).
- $c_p$: specific heat at constant pressure (J/kg·K).
- $\Delta T$: temperature change (K).
- $L$: specific latent heat (J/kg).
- $N$: particle count.
- $k_B$: Boltzmann constant (J/K).
- $T$: absolute temperature (K).
- $n$: amount of substance (mol).
- $R$: ideal gas constant (J/mol·K).
- $W_{\mathrm{by}}$: work performed by the system (J).

The sensible-heat equation assumes constant-pressure heating, approximately constant $c_p$, and no phase change.

## 4. Light and Electromagnetic Energy

Energy carried by electromagnetic radiation.

**Photon energy:**

$$
E_\gamma=hf=\frac{hc}{\lambda}
$$

**Wave relation:**

$$
c=\lambda f
$$

**Photon momentum:**

$$
p_\gamma=\frac{h}{\lambda}=\frac{E_\gamma}{c}
$$

**Electromagnetic energy density in vacuum:**

$$
u_{\mathrm{EM}}=\frac12\varepsilon_0|\mathbf E|^2+\frac{|\mathbf B|^2}{2\mu_0}
$$

**Total electromagnetic field energy:**

$$
E_{\mathrm{EM}}=\int_Vu_{\mathrm{EM}}\,dV
$$

**Notation:**
- $E_\gamma$: photon energy (J).
- $h$: Planck constant (J·s).
- $f$: frequency (Hz).
- $\lambda$: wavelength (m).
- $c$: vacuum light speed (m/s).
- $p_\gamma$: photon momentum (kg·m/s).
- $u_{\mathrm{EM}}$: electromagnetic energy density (J/m³).
- $\varepsilon_0$: vacuum permittivity (F/m).
- $\mu_0$: vacuum permeability (H/m).
- $\mathbf E$: electric field (V/m).
- $\mathbf B$: magnetic flux density (T).
- $V$: integration volume (m³).

## 5. Sound Energy

Energy transmitted through mechanical disturbances in a medium.

**Wave propagation:**

$$
v_s=f\lambda
$$

**Intensity:**

$$
I_s=\frac{P_s}{A}
$$

**Sinusoidal traveling plane wave:**

$$
I_s=\frac{p_{\mathrm{rms}}^2}{\rho v_s}
$$

**Energy density:**

$$
u_s=\frac{I_s}{v_s}
$$

**Total acoustic energy:**

$$
E_s=\int_Vu_s\,dV
$$

**Notation:**
- $E_s$: acoustic energy (J).
- $v_s$: sound speed (m/s).
- $f$: frequency (Hz).
- $\lambda$: wavelength (m).
- $I_s$: acoustic intensity (W/m²).
- $P_s$: acoustic power (W).
- $A$: area perpendicular to propagation (m²).
- $p_{\mathrm{rms}}$: RMS acoustic pressure (Pa).
- $\rho$: medium density (kg/m³).
- $u_s$: acoustic energy density (J/m³).
- $V$: integration volume (m³).

Plane-wave energy relations assume a lossless fluid and traveling-wave propagation.

## 6. Electrical Energy

Energy associated with electric charges, potentials, currents, and electromagnetic fields.

**Electric potential energy:**

$$
\Delta U_e=q\Delta V
$$

**Electrical power:**

$$
P_e=VI
$$

**Constant-voltage/current energy transfer:**

$$
E_e=VIt
$$

**Resistive power:**

$$
P_R=I^2R_e=\frac{V^2}{R_e}
$$

**Capacitor energy:**

$$
U_C=\frac12CV^2=\frac{Q_c^2}{2C}=\frac12Q_cV
$$

**Inductor energy:**

$$
U_L=\frac12LI^2
$$

**Notation:**
- $E_e$: transferred electrical energy (J).
- $U_e,U_C,U_L$: stored energy (J).
- $q,Q_c$: electric charge (C).
- $V,\Delta V$: voltage or potential difference (V).
- $I$: electric current (A).
- $t$: time (s).
- $P_e,P_R$: electrical power (W).
- $R_e$: resistance (Ω).
- $C$: capacitance (F).
- $L$: inductance (H).

Electrical power signs depend on the circuit convention.

## 7. Chemical Energy

Energy associated with chemical configurations, reactions, and molecular interactions.

**Standard reaction enthalpy:**

$$
\Delta_rH^\circ=\sum_i\nu_i\Delta_fH_i^\circ
$$

**Gibbs free energy at constant temperature:**

$$
\Delta G=\Delta H-T\Delta S
$$

**Reaction enthalpy:**

$$
\Delta H=\xi\Delta_rH
$$

**Electrochemical free energy:**

$$
\Delta_rG=-n_eFE_{\mathrm{cell}}
$$

**Notation:**
- $\Delta_rH^\circ$: standard molar reaction enthalpy (J/mol).
- $\nu_i$: signed stoichiometric coefficient.
- $\Delta_fH_i^\circ$: standard molar formation enthalpy (J/mol).
- $\Delta G$: Gibbs energy change (J).
- $\Delta H$: enthalpy change (J).
- $\Delta S$: entropy change (J/K).
- $T$: absolute temperature (K).
- $\xi$: reaction extent (mol).
- $\Delta_rH$: molar reaction enthalpy (J/mol).
- $\Delta_rG$: molar Gibbs reaction energy (J/mol).
- $n_e$: electron-transfer stoichiometric number.
- $F$: Faraday constant (C/mol).
- $E_{\mathrm{cell}}$: reversible cell potential (V).

The reaction-extent expression assumes constant molar reaction enthalpy.

## 8. Nuclear Energy

Energy associated with nuclear binding, reactions, and mass differences.

**Mass-energy equivalence:**

$$
E=mc^2
$$

**Binding energy:**

$$
E_b=\Delta mc^2
$$

**Mass defect:**

$$
\Delta m=Zm_p+N_nm_n-m_{\mathrm{nuc}}
$$

**Nuclear reaction energy:**

$$
Q_{\mathrm{nuc}}=(m_{\mathrm{initial}}-m_{\mathrm{final}})c^2
$$

**Radioactive decay:**

$$
N_d(t)=N_0e^{-\lambda_dt}
$$

**Activity:**

$$
A_d=\lambda_dN_d
$$

**Half-life:**

$$
t_{1/2}=\frac{\ln2}{\lambda_d}
$$

**Notation:**
- $E$: rest energy (J).
- $E_b$: nuclear binding energy (J).
- $\Delta m$: mass defect (kg).
- $Z$: proton number.
- $N_n$: neutron number.
- $m_p,m_n$: proton and neutron masses (kg).
- $m_{\mathrm{nuc}}$: nuclear mass (kg).
- $Q_{\mathrm{nuc}}$: nuclear reaction energy (J).
- $N_d,N_0$: remaining and initial radioactive nuclei.
- $\lambda_d$: decay constant (s⁻¹).
- $A_d$: radioactive activity (Bq).
- $t_{1/2}$: half-life (s).

Positive $Q_{\mathrm{nuc}}$ indicates energy release.

## 9. Elastic Energy

Potential energy stored through reversible deformation.

**Hooke's law:**

$$
F=-kx
$$

**Elastic potential energy:**

$$
U_{\mathrm{el}}=\frac12kx^2
$$

**Derivation:**

$$
U_{\mathrm{el}}=\int_0^xkx'\,dx'=\frac12kx^2
$$

**Linear elastic strain-energy density:**

$$
u_{\mathrm{el}}=\frac12\sigma\varepsilon
$$

$$
\sigma=Y\varepsilon
$$

$$
u_{\mathrm{el}}=\frac12Y\varepsilon^2
$$

**Notation:**
- $F$: restoring force (N).
- $k$: spring constant (N/m).
- $x$: displacement from equilibrium (m).
- $x'$: integration variable (m).
- $U_{\mathrm{el}}$: elastic potential energy (J).
- $u_{\mathrm{el}}$: elastic energy density (J/m³).
- $\sigma$: normal stress (Pa).
- $\varepsilon$: longitudinal strain (dimensionless).
- $Y$: Young's modulus (Pa).

Assumes linear, reversible elasticity.

## 10. Mechanical Energy

Combined kinetic and potential energy.

**General:**

$$
E_m=E_k+U
$$

**Gravitational:**

$$
E_m=\frac12mv^2+mgh
$$

**Mass-spring oscillator:**

$$
E_m=\frac12mv^2+\frac12kx^2
$$

**Conservative system:**

$$
E_{m,i}=E_{m,f}
$$

**Nonconservative work:**

$$
\Delta E_m=W_{\mathrm{nc}}
$$

**Notation:**
- $E_m$: mechanical energy (J).
- $E_k$: kinetic energy (J).
- $U$: potential energy (J).
- $m$: mass (kg).
- $v$: speed (m/s).
- $g$: gravitational acceleration (m/s²).
- $h$: height (m).
- $k$: spring constant (N/m).
- $x$: spring deformation (m).
- $W_{\mathrm{nc}}$: nonconservative work (J).
- $i,f$: initial and final states.

## 11. General Energy Dynamics

**Work-energy theorem:**

$$
W_{\mathrm{net}}=\Delta E_k
$$

**Conservative force:**

$$
\mathbf F=-\nabla U
$$

**Mechanical energy:**

$$
E_m=E_k+U
$$

**Isolated-system conservation:**

$$
\frac{dE_{\mathrm{total}}}{dt}=0
$$

**General system balance:**

$$
\frac{dE_{\mathrm{sys}}}{dt}=\dot E_{\mathrm{in}}-\dot E_{\mathrm{out}}
$$

**Local energy conservation:**

$$
\frac{\partial u}{\partial t}+\nabla\cdot\mathbf J_E=0
$$

**Local subsystem balance:**

$$
\frac{\partial u}{\partial t}+\nabla\cdot\mathbf J_E=s_E
$$

**Notation:**
- $E_{\mathrm{total}}$: total energy of an isolated system (J).
- $E_{\mathrm{sys}}$: system energy (J).
- $\dot E_{\mathrm{in}},\dot E_{\mathrm{out}}$: energy-transfer rates (W).
- $u$: energy density (J/m³).
- $\mathbf J_E$: energy-flux density (W/m²).
- $s_E$: local source or transfer rate (W/m³).
- $\partial/\partial t$: partial time derivative.
- $\nabla\cdot$: divergence operator.

The source term describes exchange with other subsystems or external contributions. Internal exchanges cancel when the complete isolated system is considered.

## 12. Unified Energy Accounting

For distinct, nonoverlapping energy contributions:

$$
E_{\mathrm{total}}=\sum_{i=1}^{n}E_i
$$

**Isolated system:**

$$
\frac{d}{dt}\sum_{i=1}^{n}E_i=0
$$

**Open system:**

$$
\frac{dE_{\mathrm{sys}}}{dt}=\dot E_{\mathrm{in}}-\dot E_{\mathrm{out}}
$$

**Notation:**
- $E_i$: individual energy contribution (J).
- $i$: component index.
- $n$: number of components.
- $E_{\mathrm{total}}$: total energy (J).
- $E_{\mathrm{sys}}$: energy within the system boundary (J).

## 13. Classification and Structural Relationships

1. **Kinetic:** energy associated with motion.
2. **Potential:** energy associated with configuration.
3. **Thermal:** internal energy associated with microscopic states.
4. **Light:** energy carried by electromagnetic radiation.
5. **Sound:** energy carried by mechanical waves.
6. **Electrical:** energy associated with charges and electromagnetic fields.
7. **Chemical:** energy associated with chemical states and reactions.
8. **Nuclear:** energy associated with nuclear states and reactions.
9. **Elastic:** potential energy associated with deformation.
10. **Mechanical:** combined kinetic and potential energy.

**Fundamental distinctions:**
- Storage: energy associated with a system state.
- Transfer: energy crossing a system boundary.
- Transformation: redistribution among energy contributions.
- Conservation: preservation of total energy in an isolated system.

**Relationships:**

$$
E_{\mathrm{mechanical}}=E_{\mathrm{kinetic}}+E_{\mathrm{potential}}
$$

$$
U_{\mathrm{elastic}}\subseteq U_{\mathrm{potential}}
$$

The subset notation expresses a classification relationship, not a numerical comparison.

**Interpretive constraints:**
- The ten categories are not mutually independent.
- Elastic energy is a form of potential energy.
- Mechanical energy includes kinetic and potential energy.
- Heat is a transfer mechanism, not an independently stored form.
- Light and electrical energy share electromagnetic foundations.
- Chemical and nuclear energy require appropriate state and reaction descriptions.
- Energy accounting must avoid overlapping contributions and double-counting.

## 14. Units and Constants

**SI units:**
- Energy: $J=kg\cdot m^2/s^2$.
- Power: $W=J/s$.
- Force: $N=kg\cdot m/s^2$.
- Pressure: $Pa=N/m^2$.
- Frequency: $Hz=s^{-1}$.
- Electric charge: $C=A\cdot s$.
- Voltage: $V=J/C$.
- Temperature: $K$.

**Physical constants:**

$$
c=299792458\ \mathrm{m/s}
$$

$$
h=6.62607015\times10^{-34}\ \mathrm{J\,s}
$$

$$
k_B=1.380649\times10^{-23}\ \mathrm{J/K}
$$

$$
N_A=6.02214076\times10^{23}\ \mathrm{mol^{-1}}
$$

$$
R=N_Ak_B
$$

$$
F=N_Ae
$$

where $N_A$ is the Avogadro constant, $e$ is the elementary charge, $R$ is the ideal gas constant, and $F$ is the Faraday constant.

## 15. Future Work

Future research will investigate the mathematical relationships among the ten conventional energy categories, emphasizing their shared structure, transformations, conservation laws, and physical constraints.

1. **Unified Representation:** Develop a consistent mathematical representation of energy storage, transfer, and transformation without double-counting overlapping categories.
2. **Relational Dynamics:** Examine how interactions, constraints, and changing configurations determine energy distributions and observable behavior.
3. **Energy Transformation:** Construct coupled differential equations describing exchanges among kinetic, potential, thermal, electromagnetic, chemical, and nuclear energy.
4. **Conservation and Closure:** Investigate conditions under which local energy exchanges produce globally conserved quantities and dynamically stable configurations.
5. **Field and Flux Analysis:** Extend energy continuity equations to spatially distributed systems, including electromagnetic, acoustic, and mechanical fields.
6. **Multiscale Dynamics:** Examine relationships between microscopic interactions, macroscopic energy descriptions, and coarse-grained representations.
7. **Mathematical Archaeology:** Compare historical formulations of energy, work, force, fields, and conservation to identify common invariants, differing assumptions, and representational transformations.
8. **Computational Verification:** Develop numerical models to test energy conservation, transformation efficiency, coupling behavior, and stability under specified boundary conditions.

### Generalized Energy Exchange
The objective is not to establish ten independent forms of energy, but to develop a consistent mathematical account of their relationships, transformations, and conservation across physical scales.

Let $E_i(t)$ denote the energy of component $i$, $J_{ij}$ the transfer rate from component $i$ to component $j$, and $P_i^{\mathrm{ext}}$ the external power supplied to component $i$.

$$
\frac{dE_i}{dt}=\sum_{j\ne i}(J_{ji}-J_{ij})+P_i^{\mathrm{ext}}
$$

For an isolated system with internally balanced exchanges:

$$
\frac{d}{dt}\sum_{i=1}^{n}E_i=0
$$

Future work will investigate admissible coupling functions, conservation constraints, and conditions for stable or evolving energy distributions.

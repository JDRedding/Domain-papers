# Single Electromotive-Electrostatic Formulation for an Asymmetric Spherical Anode
The asymmetric spherical anode supports two distinct electrical processes:

1. External shell charging through environmental charge transfer and electromagnetic coupling.
2. Internal shell-core charge separation through capacitive and nonlinear electrical interactions.

The governing distinction is:

$$
\text{External shell charging}\neq\text{Internal shell-core charge separation}
$$

The present equations describe an idealized floating-core configuration. They do not establish that environmental charging alone continuously accumulates negative-core charge.

A complete predictive model requires explicit atmospheric boundary conditions, charge-transfer laws, material properties, circuit parameters, and any additional internal electromagnetic coupling mechanisms.

The conventional mathematical formulation should be established before translation into SID/PED and subsequent RDG-MFE-Q representations.

## Introduction

This model couples distributed electromagnetic fields, atmospheric charge transfer, conductive shell dynamics, and nonlinear shell-to-core electrostatic storage. The reduced idealized floating-core model is:

$$
V_{\mathrm{SC}}=V_{\mathrm{shell}}-V_{\mathrm{core}}
$$

$$
C_{\mathrm{int}}=C_0+C_m
$$

$$
Q_{\mathrm{shell}}=C_{\mathrm{int}}V_{\mathrm{SC}}+C_{\mathrm{ext}}V_{\mathrm{shell}}+Q_{\mathrm{ind}}
$$

$$
Q_{\mathrm{core}}=-C_{\mathrm{int}}V_{\mathrm{SC}}
$$

$$
\frac{dV_{\mathrm{shell}}}{dt}=\frac{I_{\mathrm{env}}-dQ_{\mathrm{ind}}/dt}{C_{\mathrm{ext}}}
$$

$$
\frac{dV_{\mathrm{SC}}}{dt}=-\frac{I_D+I_{\mathrm{leak}}}{C_{\mathrm{int}}}
$$

$$
I_D=I_S\left[\exp\left(\frac{V_{\mathrm{SC}}}{nV_T}\right)-1\right]
$$

$$
U_{\mathrm{internal}}=\frac12C_{\mathrm{int}}V_{\mathrm{SC}}^2
$$

$$
\frac{dU_{\mathrm{capacitive}}}{dt}=V_{\mathrm{shell}}\left(I_{\mathrm{env}}-\frac{dQ_{\mathrm{ind}}}{dt}\right)-V_{\mathrm{SC}}(I_D+I_{\mathrm{leak}})
$$

### Physical Configuration

- Smooth aluminum sphere, 3 ft (0.9144 m) in diameter.
- Sphere electrically continuous with the capacitor's positive plate.
- Smaller enclosed negative core connected to the capacitor's negative plate.
- Diode anode connected to the positive shell.
- Diode cathode connected to the negative core.
- Environmental excitation from atmospheric fields, charged particles, UV photoemission, and electromagnetic radiation.
- Distributed, time-dependent electromotive-electrostatic formulation.

The objective is to derive charge, voltage, current, and energy relationships without assuming that environmental excitation necessarily produces internal charge accumulation.

## 1. Types, Variables, and Fundamentals

### Types

| Symbol | Type | Units |
|---|---|---|
| $\mathbf{r}$ | Spatial position | m |
| $t$ | Time | s |
| $R_s,R_c$ | Shell and core radii | m |
| $d_s$ | Shell thickness | m |
| $A_s,A_c$ | Shell and core surface areas | m² |
| $V,V_s,V_{\mathrm{SC}}$ | Electric potentials | V |
| $\mathbf{A}$ | Magnetic vector potential | Wb/m |
| $\mathbf{E}$ | Electric field | V/m |
| $\mathbf{D}$ | Electric displacement | C/m² |
| $\mathbf{B}$ | Magnetic flux density | T |
| $\sigma,\sigma_s$ | Bulk and shell conductivity | S/m |
| $\varepsilon$ | Permittivity | F/m |
| $\rho,\rho_s$ | Volume and surface charge densities | C/m³, C/m² |
| ${J}_{c}$ | Current densities | A/m² |
| ${J}_{\mathrm{total}}$ | Current densities total | A/m² |
| $\mathbf{K}_s$ | Tangential sheet current | A/m |
| $j_{\mathrm{env}},j_{\mathrm{terminal}}$ | Surface current fluxes | A/m² |
| $C_m,C_0,C_{\mathrm{int}},C_{\mathrm{ext}}$ | Capacitances | F |
| $Q_{\mathrm{shell}},Q_{\mathrm{core}},Q_{\mathrm{ind}}$ | Electric charges | C |
| $I_{\mathrm{env}},I_D,I_{\mathrm{leak}}$ | Electrical currents | A |
| $I_S$ | Diode saturation current | A |
| $n$ | Diode ideality factor | Dimensionless |
| $V_T$ | Thermal voltage | V |
| $k_B$ | Boltzmann constant | J/K |
| $T$ | Absolute temperature | K |
| $q_e$ | Elementary charge magnitude | C |
| $\Phi$ | Photoelectric work function | J |
| $h$ | Planck constant | J·s |
| $f$ | Frequency | Hz |
| $\omega$ | Angular frequency | rad/s |
| $U$ | Stored energy | J |
| $P$ | Power | W |

### Fundamentals

- The positive shell and capacitor positive plate form one electrical conductor.
- The negative core and capacitor negative plate form the second conductor.
- The diode connects between these conductors.
- Environmental charge transfer and electromagnetic induction are distinct mechanisms.
- External shell charging does not automatically produce internal charge separation.
- The shell-core system is modeled using distributed fields and reduced terminal equations.

## 2. Geometry

For the spherical shell:

$$
R_s = 0.4572\,\mathrm{m},\qquad d_{\mathrm{sphere}}=0.9144\,\mathrm{m}
$$

$$
A_s = 4\pi R_s^2 = 2.627\,\mathrm{m}^2
$$

For a smaller concentric spherical core:

$$
0<R_c<R_s
$$

$$
A_c = 4\pi R_c^2<A_s
$$

## 3. Electromotive-Electrostatic Field Equations

### Electromagnetic Potentials

$$
\mathbf{E}(\mathbf{r},t)=-\nabla V(\mathbf{r},t)-\frac{\partial\mathbf{A}(\mathbf{r},t)}{\partial t}
$$

$$
\mathbf{B}(\mathbf{r},t)=\nabla\times\mathbf{A}(\mathbf{r},t)
$$

### Constitutive Relations

$$
\mathbf{D}(\mathbf{r},t)=\varepsilon(\mathbf{r},t)\mathbf{E}(\mathbf{r},t)
$$

$$
\mathbf{J}_c(\mathbf{r},t)=\sigma(\mathbf{r},t)\mathbf{E}(\mathbf{r},t)
$$

### Current Conservation

$$
\mathbf{J}_{\mathrm{total}}=\mathbf{J}_c+\frac{\partial\mathbf{D}}{\partial t}
$$

$$
\nabla\cdot\mathbf{J}_{\mathrm{total}}=0
$$

$$
\nabla\cdot\mathbf{D}=\rho
$$

$$
\nabla\times\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t}
$$

### Field Decomposition

$$
\mathbf{E}(\mathbf{r},t)=\mathbf{E}_{\mathrm{DC}}(\mathbf{r})+\mathbf{E}_{\mathrm{AC}}(\mathbf{r},t)+\mathbf{E}_{\mathrm{TR}}(\mathbf{r},t)
$$

$$
\mathbf{E}_{\mathrm{AC}}(\mathbf{r},t)={Re}\left[\hat{\mathbf{E}}(\mathbf{r},\omega)e^{i\omega t}\right]
$$

For linear, time-invariant media:

$$
\hat{\mathbf{J}}=(\sigma+i\omega\varepsilon)\hat{\mathbf{E}}
$$

The DC, AC, and transient components must be defined without overlapping contributions.

## 4. Conductive Shell Transport

Tangential sheet current:

$$
\mathbf{K}_s=-\sigma_s d_s\nabla_TV_s
$$

Surface charge conservation:

$$
\frac{\partial\rho_s}{\partial t}+\nabla_T\cdot\mathbf{K}_s=j_{\mathrm{env}}-j_{\mathrm{terminal}}
$$

Total shell charge:

$$
Q_{\mathrm{shell}}=\int_S\rho_s\,dS
$$

For a closed shell:

$$
\frac{dQ_{\mathrm{shell}}}{dt}=I_{\mathrm{env}}-I_{\mathrm{terminal}}
$$

## 5. Environmental Charge Transfer

The environmental current density is decomposed into signed contributions:

$$
j_{\mathrm{env}}=j_{\mathrm{photo}}+j_{\mathrm{ion}}+j_{\mathrm{aerosol}}+j_{\mathrm{contact}}+j_{\mathrm{other}}
$$

$$
I_{\mathrm{env}}=\int_Sj_{\mathrm{env}}\,dS
$$

### Photoelectric Contribution

$$
E_{\mathrm{photon}}=hf
$$

$$
K_{\max}=hf-\Phi
$$

$$
V_{\mathrm{stop}}=\frac{K_{\max}}{q_e}
$$

$$
I_{\mathrm{photo}}=q_eN_{\mathrm{escape}}
$$

Here $N_{\mathrm{escape}}$ is the rate of electrons escaping the aluminum surface.

### Atmospheric Charge Transport

For charged species $i$:

$$
\mathbf{J}_i=q_in_i\mathbf{u}+q_in_i\mu_i\mathbf{E}-q_iD_i\nabla n_i
$$

Where:

- $q_i$: Signed particle charge [C].
- $n_i$: Particle number density [m⁻³].
- $\mathbf{u}$: Airflow velocity [m/s].
- $\mu_i$: Signed electrical mobility [m²/(V·s)].
- $D_i$: Diffusion coefficient [m²/s].

The collected current is:

$$
I_i=-\int_S\mathbf{J}_i\cdot\mathbf{n}_s\,dS
$$

### Electromagnetic Excitation

$$
\mathbf{E}_{\mathrm{incident}}=\mathbf{E}_{\mathrm{atmospheric}}+\mathbf{E}_{\mathrm{natural\,RF}}+\mathbf{E}_{\mathrm{other\,RF}}+\mathbf{E}_{\mathrm{transient}}
$$

For electroquasistatic coupling:

$$
\nabla\cdot\left[(\sigma+i\omega\varepsilon)\nabla\hat V\right]=0
$$

When magnetic induction is retained:

$$
\hat{\mathbf{E}}=-\nabla\hat V-i\omega\hat{\mathbf{A}}
$$

## 6. Asymmetric Capacitance

### Internal Mutual Capacitance

For ideal concentric spherical conductors:

$$
C_m=\frac{4\pi\varepsilon_{\mathrm{int}}}{1/R_c-1/R_s}
$$

### External Self-Capacitance

For an isolated sphere in a homogeneous medium:

$$
C_{\mathrm{ext}}=4\pi\varepsilon_{\mathrm{ext}}R_s
$$

In vacuum:

$$
C_{\mathrm{ext}}\approx50.9\,\mathrm{pF}
$$

### Total Internal Capacitance

If a separate conventional capacitor is connected between the same nodes:

$$
C_{\mathrm{int}}=C_0+C_m
$$

### Shell-Core Potential

$$
V_{\mathrm{SC}}=V_{\mathrm{shell}}-V_{\mathrm{core}}
$$

## 7. Charge Partitioning

For the idealized concentric system:

$$
Q_{\mathrm{shell}}=C_{\mathrm{int}}V_{\mathrm{SC}}+C_{\mathrm{ext}}V_{\mathrm{shell}}+Q_{\mathrm{ind}}
$$

$$
Q_{\mathrm{core}}=-C_{\mathrm{int}}V_{\mathrm{SC}}
$$

$Q_{\mathrm{ind}}$ is an external-field charge-offset term defined relative to a specified reference-field solution.

Local induced surface-charge redistribution does not necessarily imply nonzero total induced charge.

For more general geometries, replace these expressions with a Maxwell capacitance matrix.

## 8. Internal Diode

The specified orientation is:

- Anode: Positive aluminum shell.
- Cathode: Negative internal core.

Therefore:

$$
V_D=V_{\mathrm{SC}}
$$

$$
I_D=I_S\left[\exp\left(\frac{V_{\mathrm{SC}}}{nV_T}\right)-1\right]
$$

$$
V_T=\frac{k_BT}{q_e}
$$

Positive shell-to-core voltage forward-biases the diode.

## 9. Coupled Charge Conservation

Shell:

$$
\frac{dQ_{\mathrm{shell}}}{dt}=I_{\mathrm{env}}-I_D-I_{\mathrm{leak}}
$$

Core:

$$
\frac{dQ_{\mathrm{core}}}{dt}=I_D+I_{\mathrm{leak}}
$$

Total charge:

$$
\frac{d}{dt}(Q_{\mathrm{shell}}+Q_{\mathrm{core}})=I_{\mathrm{env}}
$$

The internal currents cancel because they transfer charge between the two conductors.

## 10. Coupled Voltage Evolution

Differentiate the charge-partition equations:

$$
\frac{dQ_{\mathrm{shell}}}{dt}=C_{\mathrm{int}}\frac{dV_{\mathrm{SC}}}{dt}+C_{\mathrm{ext}}\frac{dV_{\mathrm{shell}}}{dt}+\frac{dQ_{\mathrm{ind}}}{dt}
$$

$$
\frac{dQ_{\mathrm{core}}}{dt}=-C_{\mathrm{int}}\frac{dV_{\mathrm{SC}}}{dt}
$$

Substituting charge conservation:

$$
C_{\mathrm{int}}\frac{dV_{\mathrm{SC}}}{dt}+C_{\mathrm{ext}}\frac{dV_{\mathrm{shell}}}{dt}+\frac{dQ_{\mathrm{ind}}}{dt}=I_{\mathrm{env}}-I_D-I_{\mathrm{leak}}
$$

$$
-C_{\mathrm{int}}\frac{dV_{\mathrm{SC}}}{dt}=I_D+I_{\mathrm{leak}}
$$

Adding both equations eliminates internal transfer currents:

$$
C_{\mathrm{ext}}\frac{dV_{\mathrm{shell}}}{dt}+\frac{dQ_{\mathrm{ind}}}{dt}=I_{\mathrm{env}}
$$

Thus:

$$
\frac{dV_{\mathrm{shell}}}{dt}=\frac{I_{\mathrm{env}}-dQ_{\mathrm{ind}}/dt}{C_{\mathrm{ext}}}
$$

$$
\frac{dV_{\mathrm{SC}}}{dt}=-\frac{I_D+I_{\mathrm{leak}}}{C_{\mathrm{int}}}
$$

These are the reduced voltage-evolution equations for the idealized floating-core system.

## 11. Electrostatic Energy

Internal energy:

$$
U_{\mathrm{internal}}=\frac12C_{\mathrm{int}}V_{\mathrm{SC}}^2
$$

External capacitive energy:

$$
U_{\mathrm{external}}=\frac12C_{\mathrm{ext}}V_{\mathrm{shell}}^2
$$

Total reduced capacitive energy:

$$
U_{\mathrm{capacitive}}=\frac12C_{\mathrm{int}}V_{\mathrm{SC}}^2+\frac12C_{\mathrm{ext}}V_{\mathrm{shell}}^2
$$

For linear, nondispersive dielectrics, field energy is:

$$
U_{\mathrm{field}}=\frac12\int_\Omega\mathbf{E}\cdot\mathbf{D}\,d\mathcal V
$$

The reduced capacitor energy and full field energy are not generally identical unless their integration domains and boundary conditions correspond.

### Capacitive Energy Fraction

$$
\eta_U=\frac{C_{\mathrm{int}}V_{\mathrm{SC}}^2}{C_{\mathrm{int}}V_{\mathrm{SC}}^2+C_{\mathrm{ext}}V_{\mathrm{shell}}^2}
$$

This represents a modeled energy fraction, not conversion efficiency.

## 12. Power Balance

Differentiate stored capacitive energy:

$$
\frac{dU_{\mathrm{capacitive}}}{dt}=C_{\mathrm{int}}V_{\mathrm{SC}}\frac{dV_{\mathrm{SC}}}{dt}+C_{\mathrm{ext}}V_{\mathrm{shell}}\frac{dV_{\mathrm{shell}}}{dt}
$$

Substitute the voltage-evolution equations:

$$
\frac{dU_{\mathrm{capacitive}}}{dt}=-V_{\mathrm{SC}}(I_D+I_{\mathrm{leak}})+V_{\mathrm{shell}}\left(I_{\mathrm{env}}-\frac{dQ_{\mathrm{ind}}}{dt}\right)
$$

Define:

$$
P_{\mathrm{env}}=V_{\mathrm{shell}}I_{\mathrm{env}}
$$

$$
P_{\mathrm{ind}}=V_{\mathrm{shell}}\frac{dQ_{\mathrm{ind}}}{dt}
$$

$$
P_{\mathrm{dissipated}}=V_{\mathrm{SC}}(I_D+I_{\mathrm{leak}})
$$

Therefore:

$$
\frac{dU_{\mathrm{capacitive}}}{dt}=P_{\mathrm{env}}-P_{\mathrm{ind}}-P_{\mathrm{dissipated}}
$$

For passive diode and leakage paths:

$$
P_{\mathrm{dissipated}}\ge0
$$

The internal capacitive energy consequently decays unless an additional mechanism supplies charge-separation energy.

The $Q_{\mathrm{ind}}$ term represents external-field coupling under the specified charge-offset convention. A complete electromagnetic power balance must also include magnetic energy, radiation, and other relevant source and loss terms.

## 13. Physical Interpretation

### External Electrostatic Shielding

For a closed, highly conductive shell in the electrostatic limit, external fields redistribute charge on the outer surface without directly establishing an electric field across the enclosed cavity.

### Internal Diode Equilibrium

With the diode anode connected to the shell and cathode connected to the core:

$$
V_{\mathrm{SC}}>0\implies I_D>0
$$

For a floating core without additional internal excitation:

$$
\frac{dV_{\mathrm{SC}}}{dt}=-\frac{I_D+I_{\mathrm{leak}}}{C_{\mathrm{int}}}
$$

Forward diode conduction reduces positive shell-to-core voltage.

### Internal Charge-Separation Requirement

Sustained negative-core charge accumulation requires an internal charge-separation mechanism or an additional coupling path that supplies energy against the diode and leakage response.

Potential extensions include explicitly modeled electromagnetic feedthroughs, apertures, or other asymmetric excitation mechanisms.

## Appendix: Key Physical Takeaways of Model

This consolidated formulation effectively isolates the core electrodynamic bottleneck of an enclosed, shielded-core collector:

1. Faraday Cage Decoupling: Because $Q_{\text{core}} = -C_{\text{int}} V_{SC}$ depends only on the internal potential difference $V_{SC}$ and not on $V_{\text{shell}}$ relative to infinity, external charging ($I_{\text{env}}$) simply raises the common-mode potential of the entire assembly. Without an internal path to a separate reference ground or an internal EMF source, $V_{\text{shell}}$ and $V_{\text{core}}$ float upward together.

2. Diode Polarity & Equilibrium: With the diode anode on the outer shell and cathode on the inner core, any positive potential difference ($V_{SC} = V_{\text{shell}} - V_{\text{core}} > 0$) forward-biases the diode. This drives $V_{SC} \to 0$ rather than pumping charge separation. Conversely, if $V_{SC} < 0$ (core more positive than shell), the diode blocks conventional reverse current (up to $-I_{S}$), trapping a positive core charge rather than a negative one.
 
4. Power Balance: In the final power equation, $-V_{SC}(I_D + I_{\text{leak}})$ represents pure internal dissipation (Joule heating/recombination in the diode and dielectric leakage) whenever $V_{SC}$ and $(I_D + I_{\text{leak}})$ share the same sign, leaving $V_{\text{shell}}(I_{\text{env}} - \dot{Q}_{\text{ind}})$ as the only net power exchange with the environment.

## Appendix: Concentric Spherical Section with Diode and Capacitor
A concentric spherical section consists of two spherical surfaces sharing a common center. When the surfaces are conductive and separated by an insulating dielectric, they form a spherical capacitor.

This appendix establishes the idealized electrostatic geometry and component relationships. Distributed environmental coupling, time-dependent electromagnetic excitation, nonlinear threshold firing, and resonant system behavior are treated separately.

***Physical Interpretation***

**Geometry:**
The concentric spherical surfaces establish the capacitor's spatial configuration.

**Dielectric:**
The material between the conductors determines the permittivity and influences the electric field and capacitance.

**Capacitor:**
The conductive spheres store separated electric charge and electrostatic energy.

**Diode:**
An external diode introduces nonlinear current-voltage behavior and may regulate charge transfer. A diode may be incorporated into an external circuit connected to the capacitor, but it is not equivalent to the dielectric material between the spherical conductors.

### 1. Geometry: Concentric Spherical Section

A concentric spherical capacitor is defined by its geometry, conductor configuration, and dielectric properties.

Its capacitance is:

     C = 4 * pi * epsilon * a * b / (b - a)

A diode can be incorporated into the associated electrical circuit to introduce nonlinear charging or discharging behavior.

The spherical geometry determines the electrostatic capacitance, while the diode and external circuit determine aspects of the system's electrical dynamics.


Two concentric spheres have radii:

    a : Inner sphere radius (m)
    b : Outer sphere radius (m)

Constraints:

    0 < a < b

The volume between the spheres is:

    V_shell = (4/3) * pi * (b^3 - a^3)

For a spherical sector of radius r and half-aperture angle phi:

    V_sector = (2/3) * pi * r^3 * (1 - cos(phi))

Equivalently, using spherical-cap height h:

    h = r * (1 - cos(phi))
    V_sector = (2/3) * pi * r^2 * h

### 2. Dielectric and Electric Field

Assume the region between the spherical conductors contains a homogeneous, isotropic, linear dielectric.

Notation:

    Q       : Electric charge (C)
    r       : Radial coordinate (m)
    epsilon : Absolute permittivity (F/m)
    epsilon_0 : Vacuum permittivity (F/m)
    kappa   : Relative permittivity (dimensionless)
    E(r)    : Radial electric field magnitude (V/m)

Definitions:

    epsilon = kappa * epsilon_0

For charge +Q on the inner conductor and -Q on the outer conductor:

    E(r) = Q / (4 * pi * epsilon * r^2)

Domain:

    a < r < b

For the same free charge Q, a dielectric reduces the electric field relative to vacuum by the factor kappa.

### 3. Concentric Spherical Capacitor

The capacitance of two concentric spherical conductors is:

    C = 4 * pi * epsilon * a * b / (b - a)

Notation:

    C       : Capacitance (F)
    Delta_V : Potential difference (V)

The potential difference is:

    Delta_V = Q / (4 * pi * epsilon) * (1/a - 1/b)

Using:

    C = Q / Delta_V

Substitution gives:

    C = 4 * pi * epsilon * a * b / (b - a)

### 4. Special Cases

#### Isolated Sphere

As the outer conductor approaches infinity:

    b -> infinity
    C -> 4 * pi * epsilon * a

This is the capacitance of an isolated conducting sphere in an infinite, uniform dielectric medium.

#### Thin Spherical Shell

For a small separation:

    d = b - a
    d << a

The capacitance approaches:

    C ~ 4 * pi * epsilon * a^2 / d

Thus, capacitance increases as the separation between the spherical conductors decreases.

### 5. Diode and Capacitor Circuit

A diode is a nonlinear electrical component that permits current preferentially in one direction.

When connected to a spherical capacitor, it may control charging and discharging behavior depending on circuit configuration and applied voltage.

Notation:

    I_D : Diode current (A)
    V_D : Diode voltage (V)
    I_S : Reverse saturation current (A)
    n   : Diode ideality factor (dimensionless)
    V_T : Thermal voltage (V)
    t   : Time (s)

An idealized diode current relation is:

    I_D = I_S * (exp(V_D / (n * V_T)) - 1)

For a capacitor with constant capacitance:

    Q = C * V_C
    I_C = dQ/dt
    I_C = C * dV_C/dt

The diode and capacitor equations can be coupled through circuit constraints to describe charging, rectification, or controlled discharge.

The precise dynamics depend on the circuit topology, applied voltage, and component characteristics.

### 6. Numerical Example

Given:

    a = 0.05 m
    b = 0.10 m
    epsilon = 8.85e-12 F/m

The capacitance is:

    C = 4 * pi * epsilon * a * b / (b - a)
    C = 4 * pi * (8.85e-12) * (0.05 * 0.10) / 0.05
    C ~ 1.11e-11 F
    C ~ 11.1 pF

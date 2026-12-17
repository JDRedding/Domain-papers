# Tesla's Radiant Energy Apparatus, 685,957 (1901)
## Reconstruction and Formal Specification

**Artifact:** U.S. Patent 685,957 (1901)  
**Inventor:** Nikola Tesla  
**Subject:** Radiative excitation, electrostatic charge accumulation, energy storage, and controlled discharge.  
**Classification:** Historical electrical engineering, electrostatics, circuit theory, mathematical archaeology.  
**Source:** [US 685,957](https://patents.google.com/patent/US685957A/en)

Tesla's apparatus can be reconstructed as a radiation-coupled electrical system containing an exposed conductor, capacitive storage, an independent electrical reference, and an energy-utilization circuit.

Its central mathematical relationships are:

$$
q_C=CV_C
$$

$$
C\frac{dV_C}{dt}=I_{\mathrm{in}}-I_{\mathrm{load}}-I_{\mathrm{leak}}
$$

$$
U=\frac12 CV_C^2
$$

$$
\frac{dU}{dt}=V_C(I_{\mathrm{in}}-I_{\mathrm{load}}-I_{\mathrm{leak}})
$$

The principal unresolved physical relationship is:

$$
I_{\mathrm{in}}=\mathcal F(\Phi,V_C,\mathcal M,\mathcal G,\mathcal E)
$$

The recovered conceptual machinery consists of five coupled processes:

1. **Excitation:** Radiation interacts with an exposed conductor.
2. **Transfer:** Electrical charge is transferred or redistributed.
3. **Accumulation:** A condenser develops a potential difference.
4. **Storage:** Electrostatic energy accumulates.
5. **Utilization:** Stored energy is delivered to an external apparatus.

The reconstruction establishes conservation relationships and conditional circuit behavior. **Mathematical archaeology recovers the relational and operational structure first. Physical interpretation, experimental validation, and contemporary formal translation follow independently.**

## 1. Methodology

This recovers invariant relational, geometric, and operational structures from historical artifacts without requiring acceptance of their original physical interpretations.

Three independent streams are preserved:

- **S1:** Artifact-forced structure.
- **S2:** Authorial labels, descriptions, and operational claims.
- **S3:** Contemporary translation.

Reconstruction pipeline:

`Artifact → Geometry → Distinctions → Relations → Transformations → Invariants → Formal System`

The equations below are contemporary reconstructions, not expressions explicitly provided by Tesla.

## 2. Artifact Structure

The patent contains four related apparatus configurations.

- **Figure 1:** Exposed conductor, condenser, ground connection, utilization circuit.
- **Figure 2:** Similar configuration with an electromechanical mechanism.
- **Figure 3:** Artificial radiation source, exposed conductor, condenser, controlled discharge.
- **Figure 4:** Enclosed radiation source, condenser, switching and utilization apparatus.

### Historical Component Notation

| Symbol | Component |
|---|---|
| P | Insulated conducting plate exposed to radiation |
| P' | Grounded conducting plate |
| C | Condenser |
| T, T' | Condenser terminals |
| R | Receiving or utilization apparatus |
| S | Artificial radiation source |

### Recovered Structural Relations

1. Radiation interacts with an exposed conductor.
2. The conductor connects to one condenser terminal.
3. The opposite terminal connects to an independent electrical reference.
4. The condenser accumulates electrical energy.
5. A connected apparatus utilizes accumulated energy.
6. Source and utilization configurations vary while the principal storage arrangement persists.

These are candidate structural and operational invariants. Their preservation under arbitrary transformations is not assumed.

## 3. Types and Variables

### Types

| Type | Symbol | Definition |
|---|---|---|
| Artifact | A | Historical source |
| Geometry | G | Geometric skeleton |
| Distinction | D | Separable feature or region |
| Relation | R | Connection between features |
| Hierarchy | H | Ordering or containment |
| Transformation | T | Encoded operation |
| Invariant | I | Property preserved under specified transformations |
| Graph | G=(N,E) | Nodes and edges |
| Operator | Op | Formal transformation |
| Formal system | FS | Operators, relations, and constraints |

### Physical Variables

| Symbol | Definition | SI Unit |
|---|---|---|
| t | Time | s |
| q | Electric charge | C |
| I | Electric current | A |
| V | Electric potential difference | V |
| C | Capacitance | F |
| R | Resistance | Ω |
| G | Conductance | S |
| U | Stored energy | J |
| P | Power | W |
| E | Electric field | V/m |
| D | Electric displacement | C/m² |
| J | Current density | A/m² |
| ρ | Charge density | C/m³ |
| ε | Permittivity | F/m |
| Φ | Incident irradiance | W/m² |
| A_p | Exposed conductor area | m² |
| A_c | Capacitor electrode area | m² |
| d | Capacitor dielectric separation | m |
| η | Energy-conversion efficiency | Dimensionless |
| η_q | Effective charge-collection yield | Dimensionless |
| e | Elementary charge magnitude | C |
| h | Planck constant | J·s |
| f | Radiation frequency | Hz |
| τ | Circuit time constant | s |

### Subscripts

- `in`: Effective incoming charging current.
- `out`: Outgoing current.
- `load`: Utilization circuit.
- `leak`: Leakage.
- `rad`: Radiation.
- `d`: Discharge.
- `th`: Activation threshold.
- `H`: Upper voltage threshold.
- `L`: Lower voltage threshold.
- `0`: Initial value.
- `∞`: Equilibrium value.

Historical component labels and contemporary symbols are separate notation systems.

## 4. Electrostatic Fundamentals

### Coulomb's Law

For stationary point charges in a homogeneous medium:

$$
\mathbf F_{12}=\frac{q_1q_2}{4\pi\epsilon r^2}\hat{\mathbf r}_{12}
$$

Where $r$ is separation and $\hat{\mathbf r}_{12}$ points from charge 1 toward charge 2.

### Electric Field

$$
\mathbf E=\frac{\mathbf F}{q}
$$

For a point charge:

$$
\mathbf E=\frac{q}{4\pi\epsilon r^2}\hat{\mathbf r}
$$

### Electric Potential

$$
V_b-V_a=-\int_a^b\mathbf E\cdot d\boldsymbol{\ell}
$$

For the condenser:

$$
V_C=V_T-V_{T'}
$$

### Gauss's Law

$$
\nabla\cdot\mathbf D=\rho_f
$$

For a linear isotropic dielectric:

$$
\mathbf D=\epsilon\mathbf E
$$

For constant permittivity:

$$
\nabla\cdot\mathbf E=\frac{\rho_f}{\epsilon}
$$

## 5. Capacitance

For a linear capacitor:

$$
q_C=CV_C
$$

$$
V_C=\frac{q_C}{C}
$$

Ideal parallel-plate approximation:

$$
C=\frac{\epsilon A_c}{d}
$$

Capacitor current:

$$
I_C=\frac{dq_C}{dt}
$$

For constant capacitance:

$$
I_C=C\frac{dV_C}{dt}
$$

For variable capacitance:

$$
I_C=C\frac{dV_C}{dt}+V_C\frac{dC}{dt}
$$

## 6. Radiation-Induced Charging

### Incident Radiant Power

For uniform irradiance:

$$
P_{\mathrm{rad}}=\Phi A_p
$$

For nonuniform irradiance:

$$
P_{\mathrm{rad}}=\int_{A_p}\Phi(\mathbf x,t)\,dA
$$

### Photon Energy

$$
E_\gamma=hf
$$

Photon arrival rate for monochromatic radiation:

$$
\dot N_\gamma=\frac{P_{\mathrm{rad}}}{hf}
$$

### Conditional Charge-Collection Model

Assuming an effective yield $\eta_q$ elementary charges collected per incident photon:

$$
|I_{\mathrm{rad}}|=e\eta_q\frac{P_{\mathrm{rad}}}{hf}
$$

This expression models one possible charge-collection mechanism. It does not establish the actual mechanism operating in Tesla's apparatus.

### General Charge-Transfer Model

$$
I_{\mathrm{rad}}=\frac{dq_{\mathrm{rad}}}{dt}
$$

For charge-transfer events indexed by $k$:

$$
I_{\mathrm{rad}}=\sum_k\Delta q_k\dot N_k
$$

Where $\Delta q_k$ is signed transferred charge per event and $\dot N_k$ is its event rate.

## 7. Charge Conservation

Choose positive capacitor voltage and incoming current consistently.

Kirchhoff's current law:

$$
I_{\mathrm{in}}=I_C+I_{\mathrm{load}}+I_{\mathrm{leak}}
$$

For constant capacitance:

$$
C\frac{dV_C}{dt}=I_{\mathrm{in}}-I_{\mathrm{load}}-I_{\mathrm{leak}}
$$

Integral solution:

$$
V_C(t)=V_0+\frac{1}{C}\int_0^t[I_{\mathrm{in}}(\tau)-I_{\mathrm{load}}(\tau)-I_{\mathrm{leak}}(\tau)]\,d\tau
$$

The effective charging current is a terminal quantity and need not equal the physical current of particles incident on the exposed plate.

## 8. Ideal Constant-Current Charging

Assumptions:

- Constant capacitance.
- Constant effective charging current $I_0>0$.
- No connected load.
- Negligible leakage.

Then:

$$
C\frac{dV_C}{dt}=I_0
$$

Integrating:

$$
V_C(t)=V_0+\frac{I_0}{C}t
$$

Accumulated charge:

$$
q_C(t)=CV_0+I_0t
$$

For $V_0=0$:

$$
V_C(t)=\frac{I_0t}{C}
$$

Time to reach an upper threshold $V_{\mathrm{th}}>V_0$:

$$
t_{\mathrm{th}}=\frac{C(V_{\mathrm{th}}-V_0)}{I_0}
$$

This ideal model excludes physical voltage limits, breakdown, leakage, and source limitations.

## 9. Charging With Leakage

Represent leakage by parallel resistance $R_\ell$.

$$
I_{\mathrm{leak}}=\frac{V_C}{R_\ell}
$$

Charge balance:

$$
C\frac{dV_C}{dt}=I_0-\frac{V_C}{R_\ell}
$$

Define:

$$
\tau_\ell=R_\ell C
$$

$$
V_\infty=I_0R_\ell
$$

Solution:

$$
V_C(t)=V_\infty+(V_0-V_\infty)e^{-t/\tau_\ell}
$$

For $V_0=0$:

$$
V_C(t)=I_0R_\ell(1-e^{-t/\tau_\ell})
$$

Equilibrium voltage:

$$
V_\infty=I_0R_\ell
$$

Finite leakage prevents indefinite voltage accumulation under constant-current excitation.

## 10. Electrostatic Energy

Incremental charging work:

$$
dU=V_C\,dq_C
$$

For constant capacitance:

$$
U=\int_0^{q_C}\frac{q}{C}\,dq
$$

Therefore:

$$
U=\frac{q_C^2}{2C}
$$

Equivalent expressions:

$$
U=\frac12 CV_C^2
$$

$$
U=\frac12 q_CV_C
$$

Energy accumulation rate:

$$
\frac{dU}{dt}=CV_C\frac{dV_C}{dt}
$$

Substituting charge conservation:

$$
\frac{dU}{dt}=V_C(I_{\mathrm{in}}-I_{\mathrm{load}}-I_{\mathrm{leak}})
$$

Define:

$$
P_{\mathrm{in}}=V_CI_{\mathrm{in}}
$$

$$
P_{\mathrm{load}}=V_CI_{\mathrm{load}}
$$

$$
P_{\mathrm{leak}}=V_CI_{\mathrm{leak}}
$$

Then:

$$
\frac{dU}{dt}=P_{\mathrm{in}}-P_{\mathrm{load}}-P_{\mathrm{leak}}
$$

This is the capacitor-terminal energy balance, not a complete radiation-conversion model.

## 11. Capacitor Discharge

Assume discharge through resistance $R_d>0$, with charging neglected.

$$
R_dC\frac{dV_C}{dt}+V_C=0
$$

Solution:

$$
V_C(t)=V_0e^{-t/(R_dC)}
$$

Discharge-current magnitude:

$$
|I_d(t)|=\frac{|V_0|}{R_d}e^{-t/(R_dC)}
$$

Remaining stored energy:

$$
U(t)=\frac12 CV_0^2e^{-2t/(R_dC)}
$$

Energy released between voltage magnitudes $V_H>V_L\geq0$:

$$
\Delta U=\frac12 C(V_H^2-V_L^2)
$$

## 12. Repeated Accumulation and Discharge

A possible contemporary threshold-controlled reconstruction uses:

- $V_H$: Upper activation voltage.
- $V_L$: Lower reset voltage.
- $R_\ell$: Leakage resistance.
- $R_d$: Discharge resistance.
- $I_0$: Constant effective charging current.

During charging:

$$
C\frac{dV_C}{dt}=I_0-\frac{V_C}{R_\ell}
$$

With $V_\infty=I_0R_\ell$:

$$
t_{\mathrm{charge}}=R_\ell C\ln\left(\frac{V_\infty-V_L}{V_\infty-V_H}\right)
$$

Valid for:

$$
V_\infty>V_H>V_L>0
$$

For discharge through $R_d$, neglecting charging and leakage during discharge:

$$
t_{\mathrm{discharge}}=R_dC\ln\left(\frac{V_H}{V_L}\right)
$$

Cycle period:

$$
T=t_{\mathrm{charge}}+t_{\mathrm{discharge}}
$$

Cycle frequency:

$$
f_{\mathrm{cycle}}=\frac1T
$$

This describes an idealized relaxation cycle, not necessarily the operation of every patent configuration.

## 13. Radiation Conversion and Energy Conservation

Incident radiation energy over an observation interval:

$$
E_{\mathrm{rad}}=\int_{t_0}^{t_1}P_{\mathrm{rad}}(t)\,dt
$$

Useful electrical output:

$$
E_{\mathrm{useful}}=\int_{t_0}^{t_1}P_{\mathrm{useful}}(t)\,dt
$$

If radiation is the sole energy input, conversion efficiency is:

$$
\eta=\frac{E_{\mathrm{useful}}}{E_{\mathrm{rad}}}
$$

For multiple energy inputs:

$$
\Delta U=E_{\mathrm{rad}}+E_{\mathrm{aux}}-E_{\mathrm{useful}}-E_{\mathrm{loss}}
$$

Where:

- $E_{\mathrm{aux}}$: Additional supplied energy.
- $E_{\mathrm{loss}}$: Dissipated or otherwise unutilized energy.
- $\Delta U$: Change in stored energy.

All quantities must refer to the same system boundary and observation interval.

## 14. Field Conservation

### Electric Field Energy

For a linear dielectric:

$$
U_E=\frac12\int_\Omega\mathbf E\cdot\mathbf D\,d^3x
$$

For homogeneous isotropic permittivity:

$$
U_E=\frac12\int_\Omega\epsilon|\mathbf E|^2\,d^3x
$$

### Local Charge Conservation

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J=0
$$

### Integral Charge Conservation

$$
\frac{dQ_\Omega}{dt}=-\oint_{\partial\Omega}\mathbf J\cdot\hat{\mathbf n}\,dA
$$

Where:

- $\Omega$: Selected physical domain.
- $\partial\Omega$: Domain boundary.
- $\hat{\mathbf n}$: Outward unit normal.
- $Q_\Omega$: Total charge within the domain.

This formulation distinguishes charge entering a conductor from current flowing through the external circuit.

## 15. Relational Graph Reconstruction

Represent each circuit as a graph:

$$
G=(N,E)
$$

Where:

- $N$: Electrical nodes.
- $E$: Circuit branches.
- $B$: Oriented node-edge incidence matrix.
- $\mathbf i$: Branch-current vector.
- $\mathbf v$: Branch-voltage vector.
- $\boldsymbol\phi$: Node-potential vector.

Kirchhoff's current law:

$$
B\mathbf i=0
$$

Branch voltage relation:

$$
\mathbf v=B^\mathsf T\boldsymbol\phi
$$

Capacitor branches:

$$
\mathbf q_C=\mathbf C\mathbf v_C
$$

$$
\mathbf i_C=\frac{d\mathbf q_C}{dt}
$$

Resistive branches:

$$
\mathbf i_R=\mathbf G_R\mathbf v_R
$$

Here $\mathbf C$ and $\mathbf G_R$ are the corresponding branch-parameter matrices.

### Structural Equivalence

For two artifact graphs:

$$
G_A=(N_A,E_A)
$$

$$
G_B=(N_B,E_B)
$$

A graph isomorphism is a bijection:

$$
\varphi:N_A\rightarrow N_B
$$

Preserving adjacency:

$$
(u,v)\in E_A\iff(\varphi(u),\varphi(v))\in E_B
$$

For electrical equivalence, component types, terminal roles, and constitutive relationships must also be preserved.

The four patent configurations need not be completely isomorphic. Their common relational structure may instead be represented by corresponding labeled subnetworks.

## 16. Archaeological Invariants

| Invariant | Recovered Structure |
|---|---|
| I1 | Radiation interacts with an exposed conductor |
| I2 | Exposed conductor connects to a condenser terminal |
| I3 | Opposite condenser terminal has an independent electrical connection |
| I4 | Charge separation permits electrostatic energy accumulation |
| I5 | Connected apparatus provides an energy-utilization path |
| I6 | Different source and utilization configurations preserve a common subsystem |

These are candidate operational invariants across the drawings. Their precise preservation must be checked against each reconstructed circuit.

### Formal Reconstruction Criterion

Let $\mathcal I(A)$ denote the extracted invariant set of artifact $A$.

A reconstruction $FS$ is admissible when its predicted operations and constraints agree with the artifact's documented structure and behavior.

A suitable preservation requirement is:

$$
\mathcal I(FS)\supseteq\mathcal I(A)
$$

where the inclusion refers to the selected, explicitly defined invariant vocabulary.

Additional predictions made by $FS$ remain contemporary hypotheses until independently supported.

## 17. Generalized Charging Law

The unresolved physical component is the constitutive relationship between incident radiation and effective charging current.

Represent it as:

$$
I_{\mathrm{in}}=\mathcal F(\Phi,V_C,\mathcal M,\mathcal G,\mathcal E)
$$

Where:

- $\Phi$: Incident irradiance.
- $V_C$: Capacitor voltage.
- $\mathcal M$: Material properties.
- $\mathcal G$: Geometric configuration.
- $\mathcal E$: Environmental conditions.
- $\mathcal F$: Mechanism-dependent charging law.

Substitution into charge conservation gives:

$$
C\frac{dV_C}{dt}=\mathcal F(\Phi,V_C,\mathcal M,\mathcal G,\mathcal E)-I_{\mathrm{load}}-I_{\mathrm{leak}}
$$

The corresponding energy equation is:

$$
\frac{dU}{dt}=V_C[\mathcal F(\Phi,V_C,\mathcal M,\mathcal G,\mathcal E)-I_{\mathrm{load}}-I_{\mathrm{leak}}]
$$

These equations define a general lumped-parameter reconstruction for constant capacitance.

## 19. Future Work

### Policy
1. Preserve original patent drawings, labels, descriptions, and claims.
2. Distinguish historical equations from contemporary derivations.
3. Attribute each reconstructed equation to its mathematical foundationsresolved interpretations and reconstruction residuals.
8. Do not attribute modern operators or terminology to historical authors without documentary evidence.
9. Treat structural equivalence as a finding, not proof of transmission.
10. Maintain traceability from artifact to extracted structure, reconstruction, and subsequent evaluation.

### Goals
1. Reconstruct all four patent figures as labeled electrical networks.
2. Preserve original component labels and connections.
3. Extract shared subnetworks and figure-specific residuals.
4. Determine circuit boundary conditions and current orientations.
5. Derive constitutive charging laws for candidate physical mechanisms.
6. Model dielectric leakage, breakdown, and environmental effects.
7. Compare predicted voltage, current, and discharge behavior with measurements.
8. Establish structural equivalence classes under explicit transformations.
9. Translate validated equations into SID/PED and RDG/MFE representations.
10. Preserve unlimited energy accumulation.
11. Establish particular microscopic charging mechanism.
12. Identify performance across all four configurations.
14. Establish production model with an external source.
15. Reconstruct experimental validation of every historical claim.
16. Translate historical useage into contemporary generators.

## 20. External Links and References

### Primary Historical Sources

1. **Tesla, Nikola (1901).** *Apparatus for the Utilization of Radiant Energy.* U.S. Patent No. 685,957. Filed March 21, 1901; patented November 5, 1901.
   - [Google Patents: US685957A](https://patents.google.com/patent/US685957A/en)
   - [Original Patent PDF](https://patentimages.storage.googleapis.com/5c/16/3c/d334ee4f32dd50/US685957.pdf)

2. **Tesla, Nikola (1901).** *Method of Utilizing Radiant Energy.* U.S. Patent No. 685,958.
   - [Google Patents: US685958A](https://patents.google.com/patent/US685958A/en)

### Mathematical and Physical Foundations

3. **Maxwell, James Clerk (1873).** *A Treatise on Electricity and Magnetism.* Oxford: Clarendon Press.
   - [Internet Archive: A Treatise on Electricity and Magnetism](https://archive.org/search?query=James+Clerk+Maxwell+A+Treatise+on+Electricity+and+Magnetism)

4. **Heaviside, Oliver (1893–1912).** *Electromagnetic Theory.* Three volumes. London: The Electrician Printing and Publishing Company.
   - [Internet Archive: Electromagnetic Theory](https://archive.org/search?query=Oliver+Heaviside+Electromagnetic+Theory)

5. **Jackson, John David (1999).** *Classical Electrodynamics.* 3rd edition. Wiley.
   - Reference for electrostatic fields, boundary conditions, charge distributions, and electromagnetic energy conservation.

6. **Griffiths, David J. (2017).** *Introduction to Electrodynamics.* 4th edition. Cambridge University Press.
   - Reference for Coulomb's law, Gauss's law, capacitance, current continuity, and electromagnetic energy.

7. **Halliday, David; Resnick, Robert; Walker, Jearl (2018).** *Fundamentals of Physics.* 11th edition. Wiley.
   - Reference for capacitance, electrostatic energy, resistance, RC circuits, and circuit conservation laws.

### Radiation and Charge-Transfer Physics

8. **Einstein, Albert (1905).** *Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt.* Annalen der Physik, 17, 132–148.
   - Historical foundation for photon-energy and photoelectric-effect models.
   - [Original Publication Search](https://scholar.google.com/scholar?q=Einstein+1905+heuristischen+Gesichtspunkt)

9. **Millikan, Robert A. (1916).** *A Direct Photoelectric Determination of Planck's h.* Physical Review, 7, 355–388.
   - Experimental investigation of the photoelectric relationship.
   - [DOI: 10.1103/PhysRev.7.355](https://doi.org/10.1103/PhysRev.7.355)

### Circuit Theory and Network Reconstruction

10. **Kirchhoff, Gustav (1845).** *Über den Durchgang eines elektrischen Stromes durch eine Ebene, insbesondere durch eine kreisförmige.* Annalen der Physik und Chemie.
    - Historical foundation for electrical network analysis.

11. **Van Valkenburg, M. E. (1982).** *Network Analysis.* 3rd edition. Prentice-Hall.
    - Reference for circuit graphs, network equations, and electrical-system reconstruction.

12. **Chua, Leon O.; Desoer, Charles A.; Kuh, Ernest S. (1987).** *Linear and Nonlinear Circuits.* McGraw-Hill.
    - Reference for constitutive relationships, network dynamics, and nonlinear circuit models.

### Mathematical Structure and Topology

13. **Euler, Leonhard (1736).** *Solutio problematis ad geometriam situs pertinentis.*
    - Historical foundation of graph-theoretic reasoning.

14. **Diestel, Reinhard.** *Graph Theory.* Springer.
    - [Graph Theory: Author's Website](https://diestel-graph-theory.com/)
    - Reference for graph isomorphisms, connectivity, paths, cycles, and structural equivalence.

15. **Munkres, James R. (2000).** *Topology.* 2nd edition. Prentice Hall.
    - Reference for topological spaces, continuity, connectedness, and invariants.

### Reference Classification

| Class | References | Purpose |
|---|---|---|
| S1: Artifact Evidence | 1–2 | Original diagrams, apparatus, and patent claims |
| S2: Historical Context | 3–4, 8–10, 13 | Historical mathematical and physical formulations |
| S3: Physical Reconstruction | 5–9, 16–18 | Contemporary electrodynamics and radiation models |
| S3: Circuit Reconstruction | 10–12 | Electrical networks and dynamic circuit equations |
| S3: Structural Reconstruction | 13–15 | Graph theory, topology, and invariant analysis |

Historical sources establish what was documented or proposed. Contemporary sources provide mathematical tools for reconstruction. 


## Appendix: Consolidated Equation Set
```text
ELECTROSTATICS
F12 = (q1*q2/(4*pi*epsilon*r^2))*r_hat
E = F/q
div(D) = rho_free
D = epsilon*E

CAPACITANCE
qC = C*VC
C = epsilon*Ac/d
IC = dqC/dt
IC = C*dVC/dt                  [constant C]

RADIATION
Prad = Phi*Ap                  [uniform irradiance]
Ephoton = h*f
Ndot_photon = Prad/(h*f)
|Irad| = e*eta_q*Prad/(h*f)    [conditional model]

CHARGE CONSERVATION
C*dVC/dt = Iin-Iload-Ileak

IDEAL CHARGING
VC(t) = V0+(I0/C)*t
qC(t) = C*V0+I0*t
tth = C*(Vth-V0)/I0

LEAKAGE
tau = Rleak*C
Vinf = I0*Rleak
VC(t) = Vinf+(V0-Vinf)*exp(-t/tau)

STORED ENERGY
U = qC^2/(2*C)
U = (1/2)*C*VC^2
U = (1/2)*qC*VC

ENERGY BALANCE
dU/dt = VC*(Iin-Iload-Ileak)

DISCHARGE
VC(t) = V0*exp(-t/(Rd*C))
|Id(t)| = |V0|/Rd*exp(-t/(Rd*C))
U(t) = (1/2)*C*V0^2*exp(-2*t/(Rd*C))
DeltaU = (1/2)*C*(VH^2-VL^2)

REPEATED OPERATION
tcharge = Rleak*C*ln((Vinf-VL)/(Vinf-VH))
tdischarge = Rd*C*ln(VH/VL)
T = tcharge+tdischarge
fcycle = 1/T

FIELD CONSERVATION
partial(rho)/partial(t)+div(J) = 0
UE = (1/2)*integral(E dot D, volume)

NETWORK RECONSTRUCTION
G = (N,E)
B*i = 0
v = transpose(B)*phi
qC = C*vC
iC = dqC/dt
```

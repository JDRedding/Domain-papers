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

Let $\mathcal I(A)$ denote the extracted invariant set of artifact $A$. A reconstruction $FS$ is admissible when its predicted operations and constraints agree with the artifact's documented structure and behavior. A suitable preservation requirement is:

$$
\mathcal I(FS)\supseteq\mathcal I(A)
$$

where the inclusion refers to the selected, explicitly defined invariant vocabulary. Additional predictions made by $FS$ remain contemporary hypotheses until independently supported.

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

Tesla's Figure 2 describes an intended mechanism combining:

1. Radiation-associated electrical charging.
2. Capacitive energy accumulation.
3. Electrostatic contact attraction.
4. Threshold-dependent circuit closure.
5. Electromagnetic armature actuation.
6. Pawl-driven incremental rotation.
7. Spring-powered mechanical reset.
8. Repeated accumulation and actuation.

The recovered operational structure is a candidate electrostatically triggered electromechanical relaxation mechanism. The historical description supports the sequence of operations, while the mathematical equations provide contemporary models requiring appropriate assumptions and experimental validation.

## 19. Future Work

### Policy
1. Preserve original patent drawings, labels, descriptions, and claims.
2. Distinguish historical equations from contemporary derivations.
3. Do not attribute modern operators or terminology without evidence or explinations.
4. Treat structural equivalence as a finding, not proof of transmission.
5. Maintain traceability from artifact to extracted structure, reconstruction, and subsequent evaluation.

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
17. Reconstruct the exact circuit connectivity.
18. Determine the effective voltage across the switching contacts.
19. Model contact flexibility, electrostatic pull-in, and release.
20. Evaluate vacuum effects on damping, arcing, and contact behavior.
21. Derive coil inductance as a function of armature displacement.
22. Model transient current during contact closure and separation.
23. Determine the pawl engagement geometry and ratchet tooth count.
24. Calculate energy transferred per successful mechanical step.
25. Investigate operating thresholds, hysteresis, and cycle stability.
26. Compare predicted behavior with controlled physical measurements.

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

### Switching and Electromechanical Ratchet Mechanism

16. Tesla, Nikola (1901). *Apparatus for the Utilization of Radiant Energy.* U.S. Patent 685,957.
   - [Original Patent](https://patents.google.com/patent/US685957A/en)

17 Maxwell, James Clerk (1873). *A Treatise on Electricity and Magnetism.*
   - https://archive.org/search?query=Maxwell+Treatise+Electricity+Magnetism

18. Jackson, John David (1999). *Classical Electrodynamics.* 3rd edition. Wiley.

19.. Griffiths, David J. (2017). *Introduction to Electrodynamics.* 4th edition. Cambridge University Press.

20. Chua, Leon O.; Desoer, Charles A.; Kuh, Ernest S. (1987). *Linear and Nonlinear Circuits.* McGraw-Hill.

21. OpenStax. *University Physics, Volume 2.*
   - [OpenStax](https://openstax.org/details/books/university-physics-volume-2)

22. NIST. *CODATA Recommended Values of the Fundamental Physical Constants.*
   - [NIST Physical Constants](https://physics.nist.gov/cuu/Constants/)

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


















## Appendix: Electrostatic Switching and Electromechanical Ratchet Mechanism
Tesla's Figure 2 provides a historical example of an intended electrically accumulated, threshold-triggered, electromechanical system. Its essential mathematical relationships are:

$$
q_C=CV_C
$$

$$
U_C=\frac12CV_C^2
$$

$$
F_e=\frac{\epsilon A_sV_s^2}{2d_s^2}
$$

$$
V_C=R_MI_M+\frac{d}{dt}[L_M(x)I_M]
$$

$$
F_m=\frac12I_M^2\frac{dL_M}{dx}
$$

$$
m\ddot x+c\dot x+k_sx=F_m-F_{\mathrm{load}}
$$

$$
\theta_{n+1}=\theta_n+\frac{2\pi}{N}
$$

The central recovered mechanism is the conversion of accumulated electrical energy into intermittent mechanical action, with a ratchet preserving incremental rotation between cycles. **The conceptual machine is reconstructed from the historical artifact. Its physical performance remains a separate question requiring experimental investigation.**

### Historical Description

Tesla describes an apparatus in which radiation incident upon an insulated conducting plate produces electrical accumulation in a condenser. When the condenser voltage becomes sufficient, two closely spaced, mobile conducting plates attract one another and make electrical contact. This closes a working circuit containing an electromagnet. The energized electromagnet attracts a movable armature, advancing a ratchet wheel through a spring-loaded pawl.

As the current diminishes, the armature returns under spring force. The ratchet wheel retains its advancement while the conducting plates separate, reopening the circuit. The apparatus is therefore intended to convert intermittent electrical accumulation into incremental mechanical motion.

### Component Inventory

| Symbol | Component | Function |
|---|---|---|
| P | Exposed conducting plate | Receives incident radiation |
| P' | Grounded conducting plate | Provides independent electrical connection |
| C | Condenser | Accumulates electrical energy |
| T, T' | Condenser terminals | Electrical connection points |
| t, t' | Mobile conducting contacts | Electrostatic switching |
| M | Electromagnet | Converts current into magnetic force |
| a | Movable armature | Converts magnetic attraction into displacement |
| b | Retractile spring | Returns the armature |
| w | Ratchet wheel | Receives incremental rotation |
| p | Spring pawl | Couples armature motion to ratchet advancement |

Historical component labels are preserved separately from contemporary mathematical variables.

## Types and Variables

### Mathematical Types

| Type | Symbol | Definition |
|---|---|---|
| Electrical state | E | Charge, voltage, and current |
| Mechanical state | X | Position, velocity, and rotation |
| Switch state | S | Open or closed |
| Transformation | T | State transition |
| Invariant | I | Preserved structural or operational relation |
| Threshold | Θ | Condition initiating a transition |
| Cycle | Γ | Repeated accumulation, actuation, and reset |

### Physical Variables

| Symbol | Definition | SI Unit |
|---|---|---|
| t | Time | s |
| q_C | Condenser charge | C |
| C | Condenser capacitance | F |
| V_C | Condenser voltage | V |
| I_in | Effective charging current | A |
| I_M | Electromagnet current | A |
| R_M | Electromagnet circuit resistance | Ω |
| L_M | Electromagnet inductance | H |
| U_C | Stored capacitor energy | J |
| A_s | Effective switch electrode area | m² |
| d_s | Switch electrode separation | m |
| ε | Permittivity | F/m |
| F_e | Electrostatic attraction | N |
| F_m | Electromagnetic attraction | N |
| F_s | Spring restoring force | N |
| k_s | Spring stiffness | N/m |
| x | Armature displacement | m |
| m | Effective moving mass | kg |
| c | Mechanical damping coefficient | N·s/m |
| θ | Ratchet-wheel angle | rad |
| Δθ | Angular advancement per successful stroke | rad |
| N | Number of ratchet teeth | Dimensionless |
| τ_m | Mechanical torque | N·m |
| J_w | Wheel moment of inertia | kg·m² |
| V_H | Switch-closing voltage | V |
| V_L | Switch-release voltage | V |

## Electrostatic Charge Accumulation

For constant capacitance:

$$
q_C=CV_C
$$

The charging balance is:

$$
C\frac{dV_C}{dt}=I_{\mathrm{in}}-I_{\mathrm{leak}}-I_M
$$

While the switch is open:

$$
I_M=0
$$

Therefore:

$$
C\frac{dV_C}{dt}=I_{\mathrm{in}}-I_{\mathrm{leak}}
$$

For constant charging current and negligible leakage:

$$
V_C(t)=V_0+\frac{I_{\mathrm{in}}}{C}t
$$

The accumulated energy is:

$$
U_C=\frac12 CV_C^2
$$

The charging process continues until electrostatic attraction becomes sufficient to close the contacts.

## F.6. Electrostatic Contact Attraction

Approximate the mobile contacts as parallel conducting plates.

Assume:

- Effective overlapping area $A_s$.
- Instantaneous separation $d_s$.
- Approximately uniform electric field.
- Negligible fringing.
- A voltage $V_s$ across the open contacts.

The electric field magnitude is:

$$
E_s\approx\frac{|V_s|}{d_s}
$$

The attractive pressure is:

$$
p_e=\frac12\epsilon E_s^2
$$

Therefore:

$$
F_e=p_eA_s
$$

Substituting:

$$
F_e=\frac{\epsilon A_sV_s^2}{2d_s^2}
$$

This is the ideal parallel-plate electrostatic force magnitude.

### Contact-Closure Condition

Let $F_{\mathrm{res}}$ represent the total mechanical resistance to contact closure.

The approximate closure condition is:

$$
F_e\geq F_{\mathrm{res}}
$$

Thus:

$$
\frac{\epsilon A_sV_s^2}{2d_s^2}\geq F_{\mathrm{res}}
$$

Solving for voltage:

$$
V_s^2\geq\frac{2F_{\mathrm{res}}d_s^2}{\epsilon A_s}
$$

Therefore:

$$
V_H\approx d_s\sqrt{\frac{2F_{\mathrm{res}}}{\epsilon A_s}}
$$

This is a simplified force-balance threshold. Actual switching depends on contact geometry, mechanical stiffness, displacement, surface forces, and electrical conditions.

## Electromechanical Switch Dynamics

Let $y$ denote switch-contact displacement toward closure.

The remaining gap is:

$$
d_s(y)=d_0-y
$$

where $d_0$ is the initial separation.

For an idealized moving electrode:

$$
F_e(y,V_s)=\frac{\epsilon A_sV_s^2}{2(d_0-y)^2}
$$

Let:

- $m_s$: Effective moving contact mass.
- $c_s$: Contact damping.
- $k_c$: Contact restoring stiffness.
- $F_0$: Initial restoring force.

The contact dynamics can be approximated by:

$$
m_s\ddot y+c_s\dot y+k_cy+F_0=F_e(y,V_s)
$$

The open-contact equilibrium satisfies:

$$
k_cy+F_0=\frac{\epsilon A_sV_s^2}{2(d_0-y)^2}
$$

A stable equilibrium additionally requires the net restoring stiffness to remain positive. For a simplified unbiased spring-supported parallel-plate actuator with $F_0=0$:

$$
k_c=\frac{\epsilon A_sV_s^2}{(d_0-y)^3}
$$

Combining equilibrium and stability-limit conditions gives:

$$
y_{\mathrm{PI}}=\frac{d_0}{3}
$$

and:

$$
V_{\mathrm{PI}}=\sqrt{\frac{8k_cd_0^3}{27\epsilon A_s}}
$$

where PI denotes electrostatic pull-in.

This result applies only to the specified idealized actuator geometry.

## F.8. Switch-State Model

Define the switching state:

$$
S(t)\in\{0,1\}
$$

where:

- $S=0$: Contacts open.
- $S=1$: Contacts closed.

A simplified threshold model is:

$$
S:0\rightarrow1\quad\text{when }V_C\geq V_H
$$

$$
S:1\rightarrow0\quad\text{when }V_C\leq V_L
$$

with:

$$
V_H>V_L
$$

This introduces hysteresis as a contemporary modeling approximation. Tesla describes contact closure and separation, but the patent passage does not establish numerical switching thresholds or a particular hysteresis law.

## F.9. Electromagnet Circuit

When the contacts close, the condenser supplies current to the electromagnet. Approximate the coil using series resistance $R_M$ and inductance $L_M$. Kirchhoff's voltage law gives:

$$
V_C=L_M\frac{dI_M}{dt}+R_MI_M
$$

For constant inductance and approximately constant applied voltage $V_0$:

$$
I_M(t)=\frac{V_0}{R_M}\left(1-e^{-R_Mt/L_M}\right)
$$

The electrical time constant is:

$$
\tau_M=\frac{L_M}{R_M}
$$

For a discharging condenser, however, the applied voltage is not constant. The coupled circuit equations are:

$$
C\frac{dV_C}{dt}=I_{\mathrm{in}}-I_{\mathrm{leak}}-I_M
$$

$$
L_M\frac{dI_M}{dt}=V_C-R_MI_M
$$

These equations apply while the contacts are closed, assuming constant inductance and a consistent current orientation.

## Magnetic Force and Armature Motion

For a magnetic actuator whose inductance depends on armature displacement:

$$
L_M=L_M(x)
$$

Under a linear magnetic approximation, magnetic co-energy is:

$$
W_m'=\frac12L_M(x)I_M^2
$$

The electromagnetic force at fixed current is:

$$
F_m=\frac12I_M^2\frac{dL_M}{dx}
$$

The sign depends on the chosen displacement direction.

A more complete coil-voltage equation is:

$$
V_C=R_MI_M+\frac{d}{dt}[L_M(x)I_M]
$$

Expanding:

$$
V_C=R_MI_M+L_M(x)\frac{dI_M}{dt}+I_M\frac{dL_M}{dx}\dot x
$$

The final term represents electromechanical coupling associated with armature movement.

## F.11. Armature Dynamics

Model the armature as a damped spring-mass system. 

Newton's second law gives:

$$
m\ddot x=F_m-F_s-F_d-F_{\mathrm{load}}
$$

Assume linear spring restoration:

$$
F_s=k_sx
$$

And viscous damping:

$$
F_d=c\dot x
$$

Therefore:

$$
m\ddot x+c\dot x+k_sx=F_m-F_{\mathrm{load}}
$$

Substituting magnetic force:

$$
m\ddot x+c\dot x+k_sx=\frac12I_M^2\frac{dL_M}{dx}-F_{\mathrm{load}}
$$

The armature advances when electromagnetic attraction overcomes the opposing mechanical forces.

## Ratchet-Wheel Advancement

Let the ratchet contain $N$ equally spaced teeth.

The angular pitch is:

$$
\Delta\theta=\frac{2\pi}{N}
$$

For one successful tooth advancement per actuation:

$$
\theta_n=\theta_0+n\Delta\theta
$$

Therefore:

$$
\theta_n=\theta_0+\frac{2\pi n}{N}
$$

where $n$ is the number of successful advancement events.

If the mean successful actuation frequency is $f_a$:

$$
\overline{\omega}=f_a\Delta\theta
$$

Thus:

$$
\overline{\omega}=\frac{2\pi f_a}{N}
$$

This assumes one tooth of net advancement per successful actuation.

### Wheel Dynamics

Between pawl engagement events:

$$
J_w\ddot\theta=\tau_m-\tau_{\mathrm{load}}-\tau_f
$$

where:

- $\tau_m$: Applied pawl torque.
- $\tau_{\mathrm{load}}$: External load torque.
- $\tau_f$: Frictional torque.

The ratchet constrains reverse motion through its pawl-and-tooth geometry.

Idealized directional constraint:

$$
\Delta\theta_{\mathrm{net}}\geq0
$$

Actual backlash, slipping, and mechanical losses require additional modeling.

## F.13. Mechanical Reset

When the condenser voltage decreases sufficiently, the contacts separate and interrupt the working circuit. The electromagnet current subsequently decays through an available electrical path. The armature returns under spring force. For a simplified unforced return:

$$
m\ddot x+c\dot x+k_sx=0
$$

Define natural angular frequency:

$$
\omega_n=\sqrt{\frac{k_s}{m}}
$$

Define damping ratio:

$$
\zeta=\frac{c}{2\sqrt{mk_s}}
$$

For underdamped motion:

$$
0\leq\zeta<1
$$

The damped frequency is:

$$
\omega_d=\omega_n\sqrt{1-\zeta^2}
$$

The return displacement is:

$$
x(t)=e^{-\zeta\omega_nt}[A\cos(\omega_dt)+B\sin(\omega_dt)]
$$

Constants $A$ and $B$ depend on initial displacement and velocity.

The ratchet mechanism permits armature reset without requiring an equivalent reverse rotation of the wheel.

## Energy Conversion

The intended conversion sequence is:

`Incident Radiation → Electrical Charging → Capacitor Storage → Coil Excitation → Armature Motion → Ratchet Rotation`

### Capacitor Energy

$$
U_C=\frac12CV_C^2
$$

### Magnetic Energy

For a linear inductor:

$$
U_M=\frac12L_M(x)I_M^2
$$

### Spring Energy

$$
U_s=\frac12k_sx^2
$$

### Translational Kinetic Energy

$$
K_a=\frac12m\dot x^2
$$

### Rotational Kinetic Energy

$$
K_w=\frac12J_w\dot\theta^2
$$

### Mechanical Work

$$
W_{\mathrm{mech}}=\int F\,dx
$$

For rotational motion:

$$
W_{\mathrm{rot}}=\int\tau_m\,d\theta
$$

A complete cycle must satisfy energy conservation:

$$
E_{\mathrm{input}}=\Delta U_C+\Delta U_M+\Delta U_s+\Delta K_a+\Delta K_w+W_{\mathrm{useful}}+E_{\mathrm{loss}}
$$

This expression assumes all terms use the same system boundary and interval.

## Coupled Dynamic Reconstruction

A compact hybrid model combines electrical accumulation, switch state, electromagnetic actuation, and mechanical motion.

### Open State

$$
S=0
$$

$$
C\dot V_C=I_{\mathrm{in}}-I_{\mathrm{leak}}
$$

$$
I_M=0
$$

The condenser accumulates charge while the utilization circuit is open.

### Closed State

$$
S=1
$$

$$
C\dot V_C=I_{\mathrm{in}}-I_{\mathrm{leak}}-I_M
$$

$$
V_C=R_MI_M+\frac{d}{dt}[L_M(x)I_M]
$$

$$
m\ddot x+c\dot x+k_sx=\frac12I_M^2\frac{dL_M}{dx}-F_{\mathrm{load}}
$$

### Switching Conditions

$$
S:0\rightarrow1\quad\text{when }V_C\geq V_H
$$

$$
S:1\rightarrow0\quad\text{when }V_C\leq V_L
$$

### Ratchet Update

For one successful tooth advancement:

$$
\theta_{n+1}=\theta_n+\frac{2\pi}{N}
$$

These equations define a simplified hybrid electromechanical system. A complete implementation must also specify contact dynamics, coil-current interruption, pawl engagement, mechanical stops, and losses.

## F Operational Invariants

| Invariant | Description |
|---|---|
| I1 | Electrical accumulation precedes threshold-triggered contact closure |
| I2 | Contact closure connects the condenser to the working circuit |
| I3 | Coil current produces electromagnetic attraction |
| I4 | Armature movement drives the pawl mechanism |
| I5 | Successful pawl engagement produces incremental wheel rotation |
| I6 | Spring restoration returns the armature |
| I7 | Ratchet geometry inhibits reverse wheel rotation during reset |
| I8 | Contact separation restores the open-circuit configuration |

These are operational relationships described by Tesla and represented in the contemporary model. They do not establish numerical efficiency, operating frequency, or mechanical output.

## FRelational Interpretation

The mechanism contains three coupled functional subsystems.

### Electrical Accumulation

$$
q_C=CV_C
$$

### Electromechanical Transformation

$$
F_m=\frac12I_M^2\frac{dL_M}{dx}
$$

### Mechanical Persistence

$$
\theta_{n+1}=\theta_n+\Delta\theta
$$

The ratchet introduces an important distinction between reversible armature motion and persistent mechanical displacement. The armature returns toward its initial position after each successful cycle, while the wheel retains its incremental advancement.

Thus:

$$
x_{\mathrm{final}}\approx x_{\mathrm{initial}}
$$

while:

$$
\theta_{\mathrm{final}}>\theta_{\mathrm{initial}}
$$

for at least one successful advancement.

This represents mechanical accumulation across repeated electrical events.

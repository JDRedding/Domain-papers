# Tesla's Commutator (1886)
## US Patent 334,823: Relational Structure and Controlled Discontinuity

**Classification:** Electrical Engineering / Rotating Machinery / Commutation  
**Inventor:** Nikola Tesla  
**Filed:** May 6, 1885  
**Patented:** January 26, 1886  
**Source:** [US Patent 334,823](https://patents.google.com/patent/US334823A/en)

Tesla's 1886 commutator demonstrates a mechanical method for controlling the consequences of changing electrical connectivity.

Its mathematical structure combines:
- Rotational dynamics
- Position-dependent contact relations
- Variable electrical conductance
- Inductive energy storage
- Mechanical force regulation
- Insulating boundary constraints
- Controlled electrical transitions

***Fundamental Pattern***

$$
\text{Changing Relation}\rightarrow\text{Dynamic Response}\rightarrow\text{Boundary Constraint}
$$

The essential distinction is between maintaining electrical continuity and regulating the consequences of its interruption.

The artifact provides a candidate for conventional mathematical reconstruction, followed by translation into RDGA, SID/PED, Q admissibility, and MFE dynamics. Historical engineering claims, reconstructed equations, and RDG-MFE-Q interpretations remain separate until their relationships are independently demonstrated.

## 1. Introduction
Tesla's commutator addresses electrical sparking caused by interrupted contact between rotating commutator segments and stationary brushes. His solution places insulating material behind the brushes to suppress arc formation during separation.

The mathematical problem combines rotational motion, changing electrical connectivity, inductive energy storage, mechanical pressure, and constrained transitions.

## 2. Historical Significance
The invention addresses a limitation of high-electromotive-force dynamo-electric machines, particularly those used for arc lighting. Its significance lies in regulating electrical interruption rather than simply maintaining continuous conduction.

## 3. Original Artifact
### Patent Notation
- `C`: Commutator and intervening insulation
- `B`: Electrical collecting brushes
- `d`: Insulating sheets or plates
- `f`: Springs
- `g`: Pressure-adjustment screws

**Figure 1:** Spring-supported insulating sheets.  
**Figure 2:** Mica insulating plates.

### Observed Structure
- Rotating segmented commutator
- Two brush assemblies
- Conductive and insulating surfaces
- Adjustable mechanical pressure
- Position-dependent electrical contact
- Insulation positioned behind the brushes

The drawing specifies mechanical arrangements, not a complete electrical circuit.

## 4. Mathematical Fundamentals
### Types
- $T$: Time domain
- $\Theta$: Angular-position domain
- $\mathbb{R}$: Real numbers
- $N$: Commutator segment index set
- $J$: Brush index set
- $\mathrm{Bool}=\{0,1\}$: Binary contact states
- $\mathrm{Rel}$: Electrical contact relations

### Variables
- $t\in T$: Time
- $\theta:T\to\Theta$: Angular position
- $\omega:T\to\mathbb{R}$: Angular velocity
- $r\in\mathbb{R}_{>0}$: Commutator radius
- $v:T\to\mathbb{R}$: Tangential velocity
- $i\in N$: Segment index
- $j\in J$: Brush index
- $c_{ij}:\Theta\to\mathrm{Bool}$: Contact indicator
- $G_{ij}:\Theta\to\mathbb{R}_{\geq0}$: Contact conductance
- $G_{\mathrm{on}}\in\mathbb{R}_{>0}$: Conductive-contact conductance
- $V:T\to\mathbb{R}$: Applied voltage
- $V_L:T\to\mathbb{R}$: Inductive voltage
- $I:T\to\mathbb{R}$: Electrical current
- $L\in\mathbb{R}_{>0}$: Inductance
- $R_e\in\mathbb{R}_{\geq0}$: Electrical resistance
- $E_L:T\to\mathbb{R}_{\geq0}$: Stored magnetic energy
- $F_s,F_n\in\mathbb{R}$: Spring and normal contact forces
- $k\in\mathbb{R}_{>0}$: Spring stiffness
- $x\in\mathbb{R}$: Spring displacement
- $P\in\mathbb{R}_{\geq0}$: Average contact pressure
- $A\in\mathbb{R}_{>0}$: Effective contact area

### Assumptions
- Simplified rotational and electrical models
- Constant angular velocity where specified
- Linear inductance and spring behavior
- Binary electrical contact approximation
- Positive physical parameters where required
- Equations are modern reconstructions, not original patent formulas

## 5. Rotational Dynamics
Angular velocity:

$$
\omega(t)=\frac{d\theta}{dt}
$$

Tangential velocity:

$$
v(t)=r\omega(t)
$$

Constant angular velocity:

$$
\theta(t)=\theta_0+\omega t
$$

Rotation changes the relationship between commutator segments and brushes.

## 6. Electrical Contact Relations
Contact indicator:

$$
c_{ij}(\theta)=
\begin{cases}
1 & \text{conductive contact}\\
0 & \text{no conductive contact}
\end{cases}
$$

Idealized contact conductance:

$$
G_{ij}(\theta)=G_{\mathrm{on}}c_{ij}(\theta)
$$

Contact transition:

$$
c_{ij}:1\rightarrow0
$$

Mechanical rotation changes electrical connectivity. Actual contact resistance also depends on pressure, material, surface condition, and current.

## 7. Electromagnetic Dynamics
Simplified inductive circuit:

$$
V=L\frac{dI}{dt}+R_eI
$$

Stored magnetic energy:

$$
E_L=\frac{1}{2}LI^2
$$

Inductive voltage magnitude:

$$
|V_L|=L\left|\frac{dI}{dt}\right|
$$

Rapid current changes can generate substantial inductive voltage. Electrical interruption does not eliminate stored magnetic energy.

Arc formation additionally depends on voltage, current, contact separation, and surrounding conditions.

## 8. Insulating Boundary
### Variables
- $b:\Theta\to\mathrm{Bool}$: Conductive brush-contact indicator
- $d:\Theta\to\mathrm{Bool}$: Insulating-contact indicator

### Idealized Transition

$$
b(\theta):1\rightarrow0
$$

$$
d(\theta):0\rightarrow1
$$

### States
- $S_1$: Conductive contact
- $S_2$: Contact separation
- $S_3$: Insulating boundary engagement

The insulating material modifies conditions at the contact boundary, suppressing unwanted discharge without eliminating stored electromagnetic energy.

## 9. Mechanical Pressure
Linear spring approximation:

$$
F_s=kx
$$

Average contact pressure:

$$
P=\frac{F_n}{A}
$$

### Coupled Relationships
1. Spring adjustment determines contact force.
2. Contact force influences contact conditions.
3. Contact conditions influence electrical transitions.

Exact dependencies require mechanical and electrical measurements.

## 10. Structural Extraction
### Fundamental Relations
Rotation:

$$
\omega=\frac{d\theta}{dt}
$$

Connectivity:

$$
c_{ij}(\theta)\in\{0,1\}
$$

Conductance:

$$
G_{ij}(\theta)=G_{\mathrm{on}}c_{ij}(\theta)
$$

Electrical dynamics:

$$
V=L\frac{dI}{dt}+R_eI
$$

Energy:

$$
E_L=\frac{1}{2}LI^2
$$

Mechanical regulation:

$$
F_s=kx
$$

### Relational Sequence
1. Mechanical state determines contact relations.
2. Contact relations determine electrical connectivity.
3. Electrical connectivity constrains current dynamics.
4. Current dynamics influence discharge conditions.
5. Insulating boundaries regulate contact separation.

The complete system also contains feedback through heating, wear, and changing contact conditions.

## 11. SID Reconstruction
### S: Structure
Define:

$$
C=\{c_1,\ldots,c_n\}
$$

$$
B=\{b_1,b_2\}
$$

$$
D_{\mathrm{ins}}=\{d_1,d_2\}
$$

Where:
- $C$: Commutator segments
- $B$: Conductive brushes
- $D_{\mathrm{ins}}$: Insulating elements

### I: Interaction
Segment-brush contact relation:

$$
R_{cb}(\theta)=\{(i,j)\in N\times J\mid c_{ij}(\theta)=1\}
$$

Contact constraint:

$$
c_{ij}(\theta)\in\{0,1\}
$$

Conductance:

$$
G_{ij}(\theta)=G_{\mathrm{on}}c_{ij}(\theta)
$$

### D: Dynamics
Rotation:

$$
\omega=\frac{d\theta}{dt}
$$

Electrical response:

$$
V=L\frac{dI}{dt}+R_eI
$$

Energy:

$$
E_L=\frac{1}{2}LI^2
$$

Mechanical regulation:

$$
F_s=kx
$$

This SID reconstruction captures selected relationships but is not yet a lossless representation of the complete electromechanical system.

## 12. RDG-MFE-Q Interpretation
### Structure
Conductive and insulating regions establish distinguishable electrical and mechanical relations.

### Interaction
Rotation changes contact relations while spring pressure regulates the mechanical interface.

### Dynamics
Changing connectivity interacts with current flow and stored electromagnetic energy.

### Q: Admissibility
The insulating boundary restricts conditions supporting unwanted electrical discharge.

### Interpretive Notation
- $R_c(t)$: Active conductive relation
- $\Delta R$: Change in electrical connectivity
- $E_L(t)$: Stored electromagnetic energy
- $Q_{\mathrm{boundary}}$: Proposed boundary-admissibility constraint

Transition:

$$
R_{\mathrm{active}}\rightarrow R_{\mathrm{inactive}}
$$

Desired constraint:

$$
Q_{\mathrm{boundary}}:\text{Suppress unwanted discharge during separation}
$$

$Q_{\mathrm{boundary}}$ is an RDG-MFE-Q interpretive construct, not an original Tesla patent variable. No equivalence between the patent mechanism and RDG-MFE-Q is assumed.

## 13. Mathematical Residuals
Unresolved:
- Exact angular timing of insulating engagement
- Contact resistance under varying pressure
- Arc inception and extinction conditions
- Electromagnetic behavior under different loads
- Contact wear and thermal feedback
- Complete hybrid dynamical switching model
- Exact reconstruction through SID/PED
- Admissibility conditions and projection residuals

These residuals remain available for subsequent mathematical investigation.


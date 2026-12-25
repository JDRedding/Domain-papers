# Types of Radiation
**Classification:** 530 Physics / 539 Modern Physics  

The *Types of Radiation* artifact can be represented as a family of typed, interaction-dependent generators.

Structure preserves structural invariants, relational couplings, and reconstruction machinery. Power preserves influence parameters, evaluated consequences, and the shared dynamic kernel. Q-faqctor constrains admissible generation, comparison, and reconstruction.

***Equations***
```text
ALPHA
dE/dx = -S_alpha(E,m)
R_alpha = integral[0,E0] dE/S_alpha(E,m)

BETA
dE/dx = -(S_collision + S_radiative)
Full transport requires scattering terms.

GAMMA
dI/dx = -mu_gamma*I
I(x) = I0*exp(-mu_gamma*x)

X-RAY
I(x) = integral I0(E)*exp(-mu_X(E,m)*x) dE

NEUTRON
Omega.grad(psi_n) + Sigma_t,n*psi_n
  = K_n[psi_n] + q_n

MULTISPECIES TRANSPORT
Omega.grad(psi_r) + Sigma_t,r*psi_r
  = sum_s K_(r<-s)[psi_s] + q_r

SID/PED
SID_r = (S_r,I_r,D_r)
PED_r = (P_r,E_r,D_r)
D_SID,r = D_PED,r

GENERATION
(Rs',Ms',O) = G_r(Rs,Ms,C)

RECONSTRUCTION
F_r = R(SID_r,PED_r,Q)
epsilon_r = F_r - R(SID_r,PED_r,Q)
epsilon_r = 0 for exact reconstruction
```

The resulting representation allows radiation mechanisms to be compared and recombined where physically admissible without collapsing charged-particle stopping, photon transport, and neutron transport into one universal attenuation law. 

## ABSTRACT

**Conceptual machinery:** Radiation transport as a constrained generative interaction system.

This not merely a hierarchy of shielding materials. It represents physical state transformations arising from interactions between radiation and matter.

### Observable Projection
Radiation species exhibit different penetration and interaction patterns across materials.

### Extracted Structure
Attenuation, stopping, scattering, absorption, moderation, and secondary production are distinct but potentially composable physical mechanisms.

### Generative Reconstruction
Radiation and material states jointly participate in interactions that generate transmitted, redistributed, absorbed, or secondary states.

### Invariant
The central recoverable structure is interaction-dependent state transformation. Exponential attenuation is one restricted mathematical projection of that broader process.

| Invariant | Details |
|---|---|
| Radiation identity | Preserve species and physical type |
| Dimensional structure | Preserve units and mathematical types |
| Source equations | Reconstruct under retained assumptions |
| Boundary conditions | Preserve initial and boundary data |
| Interaction structure | Preserve relevant physical couplings |
| Generator semantics | Preserve admissible state transitions |
| Observable equivalence | Preserve selected measurable outcomes |
| Residual accounting | Record discarded or unresolved structure |

### Residual
The diagrams compresses energy dependence, scattering, secondary production, detector response, material evolution, and geometry into simplified penetration trajectories.

## Inventory

| Radiation | Type | Illustrated Interaction |
|---|---|---|
| Alpha (α) | Helium nucleus | Stopped near paper |
| Beta (β) | Electron/positron | Attenuated by aluminium |
| Gamma (γ) | Photon | Attenuated by lead |
| X-ray (X) | Photon | Attenuated by lead |
| Neutron (n) | Neutral nucleon | Penetrates barriers; interacts in water |

**Materials:** Paper (0.1 mm), aluminium (3 mm), lead (5 cm), water (1 m).

These values are illustrative, not universal stopping thresholds. Penetration depends on radiation energy, material composition, geometry, and measurement conditions.

## Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $r$ | RadiationSpecies | α, β, γ, X, n |
| $E,E_0$ | Energy | Current and initial radiation energy |
| $m$ | Material | Interaction medium |
| $x,y,R$ | Length | Depths and particle range |
| $I,I_0$ | Intensity | Transmitted and initial intensity |
| $T$ | Dimensionless | Transmission fraction |
| $\mu$ | InverseLength | Linear attenuation coefficient |
| $S(E,m)$ | Energy/Length | Charged-particle stopping power |
| $\Sigma_t$ | InverseLength | Total macroscopic interaction coefficient |
| $\psi$ | AngularFlux | Radiation distribution |
| $\boldsymbol{\Omega}$ | UnitVector | Propagation direction |
| $\mathcal K$ | TransportOperator | Scattering and redistribution |
| $q$ | SourceTerm | Primary or secondary radiation source |
| $R_s,M_s$ | State | Radiation and material states |
| $C$ | ConstraintSet | Interaction and boundary conditions |
| $O$ | Observable | Measured interaction outcome |
| $\mathcal G$ | Generator | Interaction-state transformation |

## Fundamental Structures

### Exponential Attenuation

For a homogeneous medium, constant attenuation coefficient, and narrow uncollided beam:

$$
\frac{dI}{dx}=-\mu I
$$

$$
I(x)=I_0e^{-\mu x}
$$

$$
T(x)=\frac{I(x)}{I_0}=e^{-\mu x}
$$

**Compositional invariant:**

$$
T(x+y)=T(x)T(y)
$$

Successive independent attenuation intervals compose multiplicatively.

### Half-Value Layer

$$
x_{1/2}=\frac{\ln 2}{\mu}
$$

$$
I(nx_{1/2})=I_0 2^{-n}
$$

```text
HVL   I/I0    Percent
0     1       100%
1     1/2      50%
2     1/4      25%
3     1/8      12.5%
4     1/16      6.25%

I/I0
1.00 |*
0.75 | \
0.50 |  *
0.25 |    *
0.125|      *
0.063|        *
0.00 +----------------
      0  1  2  3  4
        Half-value layers
```

This does not independently establish experimental attenuation coefficients.

### Layered Materials

For sequential homogeneous layers under the same uncollided-beam assumptions:

$$
T_{\mathrm{total}}=\prod_{j=1}^{N}e^{-\mu_jx_j}
$$

$$
T_{\mathrm{total}}=\exp\left(-\sum_{j=1}^{N}\mu_jx_j\right)
$$

For spatially varying attenuation:

$$
T(x)=\exp\left(-\int_0^x\mu(s)\,ds\right)
$$

Transmission is determined by accumulated interaction probability, not thickness alone.

### Charged-Particle Energy Loss

Under the continuous-slowing-down approximation:

$$
\frac{dE}{dx}=-S(E,m)
$$

$$
R(E_0,m)=\int_0^{E_0}\frac{dE}{S(E,m)}
$$

Alpha and beta particles require energy-loss and scattering models rather than a universal exponential stopping law.

### Radiation Transport

A stationary, monoenergetic transport representation is:

$$
\boldsymbol{\Omega}\cdot\nabla\psi+\Sigma_t\psi=\mathcal K[\psi]+q
$$

This incorporates:
- Propagation through matter.
- Removal from the incident direction or state.
- Scattering and redistribution.
- Primary and secondary radiation production.

Energy-dependent and multispecies transport require corresponding extensions of $\psi$, $\Sigma_t$, and $\mathcal K$.

## Recovered Relational Structure

```text
Radiation State (Rs)
        |
        v
Interaction Generator G <--- Material State (Ms)
        ^                         |
        |                         |
Constraints (C) ------------------+
        |
        v
Generated Interaction
        |
        +--> Transmitted radiation
        +--> Absorbed energy
        +--> Scattered radiation
        +--> Secondary radiation
        +--> Modified material state
        |
        v
Observable (O)
```

General generative construction:

$$
\mathcal G:(R_s,M_s,C)\longmapsto(R_s',M_s',O)
$$

The generator represents an interaction-dependent state transformation. Its output may be a distribution of possible outcomes rather than a unique deterministic state.

## Mechanism Comparison

| Radiation | Primary Mathematical Description |
|---|---|
| Alpha | Charged-particle stopping and range |
| Beta | Stopping, scattering, bremsstrahlung |
| Gamma | Photon absorption and scattering transport |
| X-ray | Photon absorption and scattering transport |
| Neutron | Nuclear scattering, moderation, absorption |

Gamma rays and X-rays are both photons; their conventional distinction concerns origin rather than fundamentally different transport laws. Neutron moderation changes energy through scattering. It must not be equated automatically with neutron absorption or complete removal.

## Invariants and Residuals

| Structure | Status |
|---|---|
| Multiplicative transmission | Exact within exponential attenuation assumptions |
| Half-value relationship | Exact for constant positive $\mu$ |
| Layer composition | Valid for independent uncollided attenuation |
| Energy-dependent interaction | Required for general transport |
| Scattering redistribution | Omitted by simple attenuation |
| Secondary radiation | Requires additional source terms |
| Detector response | Not specified |
| Material-state evolution | Not represented |
| Boundary and geometry effects | Not fully represented |

Spectrum, geometry, detector response, and counting conditions are unspecified.

## Generative System

```text
INPUT:
  Radiation state Rs
  Material state Ms
  Constraints C

GENERATORS:
  G_stop    : charged-particle energy loss
  G_absorb  : absorption and removal
  G_scatter : direction/energy redistribution
  G_emit    : secondary radiation production
  G_modify  : material-state modification

COMPOSITION:
  G_total = admissible composition of generators

OUTPUT:
  (Rs', Ms', O) = G_total(Rs, Ms, C)

RESTRICTED PROJECTION:
  dI/dx = -mu*I
  I(x) = I0*exp(-mu*x)
  T(x+y) = T(x)*T(y)

GENERAL TRANSPORT:
  Omega.grad(psi) + Sigma_t*psi = K[psi] + q
```

Generator composition is constrained by conservation laws, interaction probabilities, particle identity, energy, material properties, and boundary conditions.

## Radiation Structure/Power

Types of Radiation's structural (Structure) and dynamic (Power) representations. The  must preserve radiation identity, physical interactions, dimensional types, boundary conditions, mathematical invariants, and reconstruction semantics.

```text
Radiation Artifact
       |
       v
Physical Classification
       |
       v
Source Equations
       |
       v
Canonical RDGA
       |
       +------ Structure(S,I,D)
       |          |
       +------ PED(P,E,D)
                  |
                  v
             Q Admissibility
                  |
                  v
           RDG/MFE Projection
                  |
                  v
             Reconstruction
                  |
                  v
           Source Equations
```

Structure and Power are generative decomposition layers, not merely fixed coordinate transformations.

### Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $r$ | RadiationSpecies | α, β, γ, X, n |
| $E,E_0$ | Energy | Current and initial energy |
| $m$ | Material | Interaction medium |
| $x$ | Length | Traversed depth |
| $I,I_0$ | Intensity | Current and initial beam intensity |
| $T$ | Dimensionless | Transmission |
| $\mu$ | InverseLength | Linear attenuation coefficient |
| $S_r(E,m)$ | Energy/Length | Charged-particle stopping power |
| $R_r(E_0,m)$ | Length | Continuous-slowing-down range |
| $\psi_r$ | AngularFlux | Radiation distribution |
| $\Sigma_{t,r}$ | InverseLength | Total macroscopic interaction coefficient |
| $\mathcal K_r$ | TransportOperator | Scattering and redistribution |
| $q_r$ | SourceTerm | Radiation production |
| $S$ | StructuralSlice | Invariants and structural definitions |
| $I_{\mathrm{SID}}$ | InteractionSlice | Couplings and relational operators |
| $P$ | PowerSlice | Influence parameters |
| $E_{\mathrm{PED}}$ | EvaluationSlice | Evaluated states and invariants |
| $D$ | DynamicKernel | Shared reconstruction machinery |
| $Q$ | AdmissibilityController | Selects, holds, rejects, or seals |
| $\Gamma$ | CoarseGrainingMap | Changes relational resolution |
| $\Xi$ | SignatureTransformer | Transforms and admits signatures |
| $\mathcal R$ | Reconstructor | Recreates source expressions |

### Canonical Source Equations

#### Charged Particles: Alpha and Beta

$$
\frac{dE}{dx}=-S_r(E,m)
$$

$$
R_r(E_0,m)=\int_0^{E_0}\frac{dE}{S_r(E,m)}
$$

These describe continuous energy loss and approximate range. Beta transport additionally requires scattering and, where relevant, bremsstrahlung.

#### Photons: Gamma and X-ray

$$
\frac{dI}{dx}=-\mu_r(E,m)I
$$

For constant energy and homogeneous material:

$$
I(x)=I_0e^{-\mu_r x}
$$

$$
T_r(x)=e^{-\mu_r x}
$$

Gamma and X-ray photons share electromagnetic interaction machinery. Their different origins do not require separate fundamental photon transport equations.

#### Neutrons

A stationary neutron transport equation is:

$$
\boldsymbol{\Omega}\cdot\nabla\psi_n+\Sigma_{t,n}\psi_n
=\mathcal K_n[\psi_n]+q_n
$$

The scattering kernel may redistribute neutron energy and direction. Absorption and secondary production require their corresponding interaction channels.

### Alpha 

**Source:** Charged helium nucleus with relatively short range in matter.

```text
SID_ALPHA
S:
  r = alpha
  charge = +2e
  mass ~= 4u
  E >= 0
  x >= 0
I:
  coupling = S_alpha(E,m)
  relation = dE/dx
D:
  dE/dx = -S_alpha(E,m)
  R_alpha = integral[0,E0] dE/S_alpha(E,m)

PED_ALPHA
P:
  E0, m, S_alpha
E:
  E(x), R_alpha
D:
  shared with SID_ALPHA
```

Reconstructed equations:

$$
\frac{dE}{dx}=-S_\alpha(E,m)
$$

$$
R_\alpha(E_0,m)=\int_0^{E_0}\frac{dE}{S_\alpha(E,m)}
$$

### Beta 

**Source:** Electron or positron radiation with energy loss and substantial scattering.

```text
SID_BETA
S:
  r = beta
  charge = +/-e
  E >= 0
  x >= 0
I:
  collisional stopping
  radiative stopping
  angular redistribution
D:
  dE/dx = -S_beta(E,m)
  S_beta = S_collision + S_radiative

PED_BETA
P:
  E0, m, S_collision, S_radiative
E:
  E(x), approximate range
  angular distribution
D:
  shared with SID_BETA
```

Reconstructed stopping equation:

$$ 
\frac{dE}{dx}=-\left[S_{\mathrm{collision}}(E,m)+S_{\mathrm{radiative}}(E,m)\right]
$$

The stopping equation alone does not reconstruct beta angular scattering. A complete  must retain the relevant transport kernel.

### Gamma 

**Source:** High-energy electromagnetic radiation.

```text
SID_GAMMA
S:
  r = gamma
  charge = 0
  photon rest mass = 0
  T(0) = 1
I:
  photon-material coupling = mu_gamma
  depth coupling = mu_gamma*x
D:
  dI/dx = -mu_gamma*I
  I(x) = I0*exp(-mu_gamma*x)

PED_GAMMA
P:
  E, m, mu_gamma, I0
E:
  T(x) = exp(-mu_gamma*x)
  HVL = ln(2)/mu_gamma
D:
  shared with SID_GAMMA
```

Equations:

$$
I_\gamma(x)=I_{\gamma,0}e^{-\mu_\gamma x}
$$

$$
x_{1/2,\gamma}=\frac{\ln 2}{\mu_\gamma}
$$

These apply to the specified uncollided-beam approximation.

### X-ray 

**Source:** Electromagnetic radiation, typically distinguished from gamma radiation by production mechanism.

```text
SID_XRAY
S:
  r = X-ray
  charge = 0
  photon rest mass = 0
  T(0) = 1
I:
  photon-material coupling = mu_X
  spectral dependence = mu_X(E,m)
D:
  dI/dx = -mu_X*I
  I(x) = I0*exp(-mu_X*x)

PED_XRAY
P:
  E, m, mu_X, I0
E:
  T(x), transmitted intensity
D:
  shared with SID_XRAY
```

For monoenergetic photons:

$$
I_X(x)=I_{X,0}e^{-\mu_Xx}
$$

For a polychromatic spectrum, with spectral incident intensity $I_0(E)$:

$$
I_X(x)=\int I_0(E)e^{-\mu_X(E,m)x}\,dE
$$

The second expression represents energy-integrated uncollided intensity under the specified measurement convention.

### Neutron 

**Source:** Neutral nucleon radiation interacting through nuclear processes.

```text
SID_NEUTRON
S:
  r = neutron
  charge = 0
  E >= 0
I:
  nuclear scattering
  absorption
  energy redistribution
  secondary production
D:
  Omega.grad(psi_n) + Sigma_t,n*psi_n
    = K_n[psi_n] + q_n

PED_NEUTRON
P:
  E, m, Sigma_t,n
  scattering and absorption coefficients
E:
  psi_n
  energy spectrum
  angular distribution
D:
  shared with SID_NEUTRON
```

Equation:

$$
\boldsymbol{\Omega}\cdot\nabla\psi_n+\Sigma_{t,n}\psi_n
=\mathcal K_n[\psi_n]+q_n
$$

Neutron moderation, absorption, and shielding effectiveness remain distinct physical processes.

### Shared Structure/Power Kernel

Each radiation-specific decomposition uses a shared reconstruction kernel within its corresponding model.

$$
D_{\mathrm{SID},r}=D_{\mathrm{Power},r}=D_r
$$

```text
RADIATION      SHARED KERNEL
alpha          charged-particle stopping
beta           stopping + transport
gamma          photon attenuation/transport
X-ray          photon attenuation/transport
neutron        nuclear transport
```

A common typed generator interface is:

$$
\mathcal G_r:(R_s,M_s,C)\longmapsto(R_s',M_s',O)
$$

The interface is shared, but the physical generators are not assumed identical.

### Q Admissibility

Q evaluates whether a generated or reconstructed expression preserves the selected source semantics.

```text
Q CHECKS
  radiation identity
  dimensional consistency
  conservation constraints
  initial/boundary conditions
  energy dependence
  interaction mechanisms
  operator compatibility
  source reconstruction
  observable equivalence

Q STATES
  ADMIT  : permitted transformation
  HOLD   : unresolved conditions
  REJECT : violated constraints
  SEAL   : validated reconstruction
```

Define:

$$
Q(\mathcal G_r,C)\in
\{\mathrm{admit},\mathrm{hold},\mathrm{reject},\mathrm{seal}\}
$$

This is a proposed compiler-level admissibility convention, not a physical interaction law.

### Radiation Composition

The system permits comparison of distinct generators without forcing them into one attenuation model.

```text
G_alpha   -> stopping/range
G_beta    -> stopping/scattering
G_gamma   -> photon transport
G_X       -> photon transport
G_neutron -> nuclear transport
                |
                v
        Shared Typed Interface
                |
                v
         Q Admissibility
                |
                v
      Comparative RDG Projection
                |
                v
        MFE Dynamic Analysis
```

For coupled radiation fields, secondary production may connect species:

$$
\boldsymbol{\Omega}\cdot\nabla\psi_r+\Sigma_{t,r}\psi_r=\sum_s\mathcal K_{r\leftarrow s}[\psi_s]+q_r
$$

Here $\mathcal K_{r\leftarrow s}$ represents production or redistribution into radiation species $r$ from species $s$.

This supplies a general multispecies transport structure rather than asserting that every radiation type obeys the same scalar attenuation equation.

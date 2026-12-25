# Types of Radiation
**Classification:** 530 Physics / 539 Modern Physics  

## 0. ABSTRACT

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

### Residual
The diagrams compresses energy dependence, scattering, secondary production, detector response, material evolution, and geometry into simplified penetration trajectories.

## 1. Inventory

| Radiation | Type | Illustrated Interaction |
|---|---|---|
| Alpha (α) | Helium nucleus | Stopped near paper |
| Beta (β) | Electron/positron | Attenuated by aluminium |
| Gamma (γ) | Photon | Attenuated by lead |
| X-ray (X) | Photon | Attenuated by lead |
| Neutron (n) | Neutral nucleon | Penetrates barriers; interacts in water |

**Materials:** Paper (0.1 mm), aluminium (3 mm), lead (5 cm), water (1 m).

These values are illustrative, not universal stopping thresholds. Penetration depends on radiation energy, material composition, geometry, and measurement conditions.

## 2. Types and Variables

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

## 3. Fundamental Structures

### 3.1 Exponential Attenuation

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

### 3.2 Half-Value Layer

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

### 3.3 Layered Materials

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

### 3.4 Charged-Particle Energy Loss

Under the continuous-slowing-down approximation:

$$
\frac{dE}{dx}=-S(E,m)
$$

$$
R(E_0,m)=\int_0^{E_0}\frac{dE}{S(E,m)}
$$

Alpha and beta particles require energy-loss and scattering models rather than a universal exponential stopping law.

### 3.5 Radiation Transport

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

## 4. Recovered Relational Structure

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

## 5. Mechanism Comparison

| Radiation | Primary Mathematical Description |
|---|---|
| Alpha | Charged-particle stopping and range |
| Beta | Stopping, scattering, bremsstrahlung |
| Gamma | Photon absorption and scattering transport |
| X-ray | Photon absorption and scattering transport |
| Neutron | Nuclear scattering, moderation, absorption |

Gamma rays and X-rays are both photons; their conventional distinction concerns origin rather than fundamentally different transport laws. Neutron moderation changes energy through scattering. It must not be equated automatically with neutron absorption or complete removal.

## 6. Invariants and Residuals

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

## 7. Generative System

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

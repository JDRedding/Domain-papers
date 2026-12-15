# Nikola Tesla's Dynamo Regulator (1886)

## 1. Artifact Identification
- **Inventor:** Nikola Tesla
- **Patent:** US 336,961
- **Title:** Regulator for Dynamo-Electric Machines
- **Filed:** May 18, 1885
- **Patented:** March 2, 1886
- **Classification:** Electrical engineering, electromagnetic regulation, electromechanical feedback.
- **Source:** [US Patent 336,961](https://patents.google.com/patent/US336961A/en)

Tesla's 1886 dynamo regulator provides an early example of electromechanical regulation through variable electrical coupling. Its central mathematical structure is the dependence of excitation current, magnetic flux, and generated EMF on relative brush configuration. The patent establishes the mechanism; quantitative stability and performance require further reconstruction.

The patent establishes operating principles and mechanical arrangements but does not supply a complete quantitative dynamical model. The reconstruction requires assumptions concerning resistance, magnetic saturation, commutator potentials, mechanical response, and operating speed. The drawings alone cannot establish stability, response time, efficiency, or a unique feedback law.

## 2. Introduction
Tesla's invention regulates dynamo output by changing the relative positions of three commutator brushes. Two main brushes connect to the working circuit and field windings. An auxiliary brush connects through a shunt to an intermediate field-winding point.

Changing brush positions alters electrical potentials, redistributes excitation current, modifies magnetic flux, and changes generated electromotive force (EMF). Regulation therefore depends on changing electrical relationships rather than merely inserting external resistance.

## 3. Original Notation
- $H$: Commutator.
- $a,b$: Positive and negative main brushes.
- $c$: Auxiliary brush.
- $c'$: Auxiliary shunt conductor.
- $M,M'$: Field-magnet windings.
- $x$: Intermediate field-winding connection.
- $D$: Working circuit.
- $D'$: Electrical loads.

## 4. Figure Reconstruction
1. **Figure 1:** Three-brush arrangement with auxiliary field connection.
2. **Figure 2:** Alternative configuration with opposing winding directions.
3. **Figure 3:** Additional opposing-winding configuration.
4. **Figure 4:** Automatic mechanical brush adjustment.
5. **Figure 5:** Alternative automatic adjustment mechanism.
6. **Figure 6:** Brush configuration during initial energization.

## 5. Mathematical Reconstruction
The following equations are modern analytical reconstructions, not equations explicitly supplied by Tesla. Tesla's regulator uses relative brush positioning to redistribute excitation current, modifying the magnetic conditions responsible for electrical generation. The invention demonstrates coupled electrical, magnetic, and mechanical regulation. Its significance lies in the coordinated interaction of these mechanisms rather than any isolated component.

### 5.1 Types and Variables
- $\theta\in\mathbb R$: Auxiliary brush angular position [rad].
- $V_c,V_x\in\mathbb R$: Auxiliary brush and intermediate field potentials [V].
- $R_s\in\mathbb R_{>0}$: Effective shunt resistance [$\Omega$].
- $I_s,I_1,I_2\in\mathbb R$: Shunt and field-winding currents [A].
- $N_1,N_2\in\mathbb N_{>0}$: Winding turn counts.
- $\sigma_1,\sigma_2\in\{-1,+1\}$: Winding orientations.
- $\mathcal F\in\mathbb R$: Magnetomotive force [A-turn].
- $\Phi\in\mathbb R$: Magnetic flux [Wb].
- $\omega\in\mathbb R$: Angular velocity [rad/s].
- $k_e\in\mathbb R_{>0}$: Machine constant.
- $E_g\in\mathbb R$: Generated EMF [V].
- $t\in\mathbb R_{\ge0}$: Time [s].

### 5.2 Auxiliary Current
Assuming a resistive auxiliary branch:

$$
I_s=\frac{V_c-V_x}{R_s}
$$

Electrical balance:

$$
V_c=V_x\implies I_s=0
$$

### 5.3 Brush-Position Dependence
$$
V_c=V_c(\theta),\qquad V_x=V_x(\theta)
$$

$$
I_s(\theta)=\frac{V_c(\theta)-V_x(\theta)}{R_s}
$$

Brush displacement changes auxiliary current through changes in potential difference.

### 5.4 Magnetic Excitation

$$
\mathcal F=\sigma_1N_1I_1+\sigma_2N_2I_2
$$

For opposing winding orientations:

$$
\mathcal F=N_1I_1-N_2I_2
$$

Magnetic excitation depends on winding orientation, turn count, and current.

### 5.5 Magnetic Flux

$$
\Phi=\Phi(\mathcal F)
$$

The constitutive relation depends on magnetic material, geometry, and saturation.

### 5.6 Generated Electromotive Force

Under a simplified DC dynamo model:

$$
E_g=k_e\Phi\omega
$$

Substitution gives:

$$
E_g=k_e\omega\Phi(\mathcal F)
$$

Changing field excitation can therefore change generated voltage.

## 6. Coupled System
The reconstructed functional dependencies are:

$$
I_s=f(\theta,V_c,V_x)
$$

$$
\mathcal F=g(I_1,I_2,N_1,N_2,\sigma_1,\sigma_2)
$$

$$
\Phi=h(\mathcal F)
$$

$$
E_g=k_e\omega\Phi
$$

A possible simplified mechanical regulator model is:

$$
J\ddot{\theta}+B\dot{\theta}+K(\theta-\theta_0)=T_e
$$

Additional variables:
- $J\in\mathbb R_{>0}$: Rotational inertia [$\mathrm{kg\,m^2}$].
- $B\in\mathbb R_{\ge0}$: Mechanical damping [$\mathrm{N\,m\,s/rad}$].
- $K\in\mathbb R_{\ge0}$: Restoring stiffness [$\mathrm{N\,m/rad}$].
- $\theta_0\in\mathbb R$: Reference angle [rad].
- $T_e\in\mathbb R$: Electromagnetic actuator torque [$\mathrm{N\,m}$].
- $\dot{\theta},\ddot{\theta}$: Angular velocity and acceleration of the brush-adjustment mechanism.

This mechanical equation is illustrative, not Tesla's explicitly specified regulator law.

## 7. Structural Extraction
### Electrical
- Main working circuit.
- Field-winding circuit.
- Auxiliary shunt.
- Potential-dependent current redistribution.

### Magnetic
- Winding orientation.
- Reinforcing or opposing excitation.
- Magnetic flux generation.
- Electromechanical coupling.

### Mechanical
- Relative brush displacement.
- Automatic or manual adjustment.
- Electrical conditions influencing regulation.
- Mechanical adjustment influencing electrical conditions.

## 8. Relational Interpretation
The system contains three coupled domains:

1. **Electrical:** Current distribution and potential differences.
2. **Magnetic:** Field excitation and generated flux.
3. **Mechanical:** Brush displacement and regulation.

The auxiliary brush changes electrical configuration without replacing the principal machine components. Regulation depends on the relationships among brush positions, field currents, magnetic excitation, and generated output.

## 9. Structural principles
The final expression assumes fixed operating speed and a field excitation representable as a function of brush position. Together, these equations describe electrical equilibrium, opposing magnetic contributions, and configuration-dependent generation.

Three structural principles emerge.

**Electrical balance:**

$$
V_c=V_x\implies I_s=0
$$

**Differential excitation:**

$$
\mathcal F=N_1I_1-N_2I_2
$$

**Position-dependent generation:**

$$
E_g(\theta)=k_e\omega\Phi(\mathcal F(\theta))
$$

## 12. Future Work
1. Reconstruct the complete electrical circuit topology.
2. Derive branch currents using Kirchhoff's laws.
3. Model commutator potential as a function of brush position.
4. Derive magnetic excitation for each winding configuration.
5. Couple electrical dynamics to mechanical brush adjustment.
6. Identify equilibria and linearize the resulting system.
7. Evaluate stability, transient response, and regulation limits.
8. Compare the reconstructed model against Tesla's patent claims.

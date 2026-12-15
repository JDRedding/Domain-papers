# Tesla'S Electro-Magnetic Motor, US 381,968
## Electro-Magnetic Motor (1888)
Relational Extraction, Rotational Closure, Dynamic Coupling, and Geometric Reconstruction

**Inventor:** Nikola Tesla  
**Patent:** US 381,968  
**Filed:** October 12, 1887  
**Patented:** May 1, 1888  
**Source:** [US 381,968, Complete Patent and Drawings](https://patents.google.com/patent/US381968A/en)  
**Artifacts:** Four sheets, Figs. 1–19.

The complete four-sheet artifact supports a mathematical reconstruction centered on phase-organized electromagnetic evolution rather than any particular motor geometry.

The eight-position diagrams provide a finite observational sequence. The subsequent machine figures illustrate alternative physical implementations of the underlying rotating-field principle.

The principal reconstructed relation is:

$$
\boxed{\psi(\theta,t)=\psi_0(\theta-\Omega t)}
$$

Its evolution equation is:

$$
\boxed{\partial_t\psi+\Omega\partial_\theta\psi=0}
$$

Its discrete observational closure is:

$$
\boxed{R_{\pi/4}^{8}=\mathrm{id}}
$$

Its generalized pole-pair representation is:

$$
\boxed{\psi(\theta,t)=A\cos(p\theta-\omega t),\qquad\Omega=\frac{\omega}{p}}
$$

The archaeological result is not that Tesla explicitly formulated these equations, but that his drawings and specification provide a historical artifact from which the mathematical structure can be reconstructed, compared, and tested.


## 1. Introduction

Tesla's patent describes electromagnetic rotation produced by phase-offset alternating currents in independent circuits. The drawings distinguish the progressive movement of magnetic poles from the physical machines realizing that movement.

**Central hypothesis:** The primary mathematical object is the evolving electromagnetic relation. The machines are material realizations constrained by winding geometry, electrical connectivity, and mechanical response.

Mathematical archaeology extracts the distinctions, relations, transformations, invariants, closures, and residuals represented by the artifact before interpreting them through a modern mathematical framework.

The reconstruction proceeds:

1. Identify electrical, magnetic, and mechanical distinctions.
2. Extract phase and spatial relationships.
3. Reconstruct the discrete rotational sequence.
4. Derive its continuous idealization.
5. Identify invariant structures across implementations.
6. Separate field evolution from mechanical response.
7. Translate the resulting structure into a relational representation.

The equations are modern reconstructions, not equations explicitly written by Tesla.

## 2. Artifact Classification

- **Sheet 1, Figs. 1–8 and 1a–8a:** Eight successive configurations illustrating progressive magnetic displacement.
- **Sheet 2, Figs. 9–12:** Two-circuit motor configurations, windings, and electrical connections.
- **Sheet 3, Figs. 13–16:** Additional circuit arrangements and alternative electromagnetic constructions.
- **Sheet 4, Figs. 17–19:** Distributed windings, armature geometry, contact rings, and electrical connections.

The figures distinguish the generating principle from its physical implementations.

### Fundamental Distinctions

- Generator versus motor.
- Electrical circuit versus magnetic circuit.
- Electrical phase versus spatial angle.
- Magnetic-field rotation versus mechanical rotation.
- Stationary winding versus evolving magnetic configuration.
- Discrete observation versus continuous dynamics.
- Ideal electromagnetic evolution versus material response.
- Geometric closure versus electromechanical residual.

## 3. Types and Notation

| Symbol | Type | Definition |
|---|---|---|
| $t$ | $\mathbb R_{\geq0}$ | Time |
| $\theta$ | $S^1$ | Angular coordinate |
| $k$ | $\mathbb Z_8$ | Eight-position sampling index |
| $m$ | $\mathbb N^+$ | Number of electrical phases |
| $p$ | $\mathbb N^+$ | Magnetic pole-pair count |
| $\phi_j$ | $S^1$ | Electrical phase offset |
| $\alpha_j$ | $S^1$ | Spatial winding orientation |
| $i_j(t)$ | $\mathbb R$ | Current in circuit $j$ |
| $I_j$ | $\mathbb R_{\geq0}$ | Current amplitude |
| $A_j$ | $\mathbb R$ | Magnetic contribution amplitude |
| $\psi(\theta,t)$ | $\mathcal F(S^1)$ | Scalar magnetic-field representation |
| $\mathbf B$ | Vector field | Magnetic flux density |
| $R_\beta$ | Operator | Angular rotation by $\beta$ |
| $\Gamma_t$ | Operator | Temporal evolution |
| $\omega$ | $\mathbb R$ | Electrical angular frequency |
| $\Omega$ | $\mathbb R$ | Magnetic-pattern angular velocity |
| $\theta_r$ | $S^1$ | Rotor angular position |
| $\omega_r$ | $\mathbb R$ | Rotor angular velocity |
| $\delta$ | $S^1$ | Field–rotor angular displacement |
| $J$ | $\mathbb R_{>0}$ | Rotor moment of inertia |
| $\tau_e$ | $\mathbb R$ | Electromagnetic torque |
| $\tau_L$ | $\mathbb R$ | Load torque |
| $b$ | $\mathbb R_{\geq0}$ | Mechanical damping |
| $s$ | $\mathbb R$ | Slip |
| $\varepsilon$ | Field | Deviation from ideal field |
| $\rho$ | $[0,1]$ | Normalized field coherence |

Here $S^1=\mathbb R/(2\pi\mathbb Z)$, and $\mathcal F(S^1)$ denotes an appropriate space of angular fields.

## 4. Discrete Rotational Extraction

The eight configurations on Sheet 1 represent successive angular states of a progressively shifting magnetic pattern.

Define the rotation operator:

$$
(R_\beta f)(\theta)=f(\theta-\beta)
$$

For eight equally spaced samples:

$$
\Delta\theta=\frac{2\pi}{8}=\frac{\pi}{4}
$$

The ideal discrete evolution is:

$$
\psi_{k+1}=R_{\pi/4}\psi_k
$$

$$
\psi_k=R_{k\pi/4}\psi_0
$$

After eight transformations:

$$
R_{\pi/4}^{8}=R_{2\pi}=\mathrm{id}
$$

The rotational sampling generates:

$$
C_8=\langle r\mid r^8=e\rangle
$$

with orbit:

$$
\mathcal O(\psi_0)=\{R_{k\pi/4}\psi_0:k=0,\ldots,7\}
$$

The transformation group has order eight, although the orbit of a particular field may contain fewer distinct configurations when additional symmetries are present.

### Dihedral Extension

Introducing reflection:

$$
(Ff)(\theta)=f(-\theta)
$$

gives:

$$
F^2=e,\qquad FR_\beta F=R_{-\beta}
$$

and:

$$
D_8=\langle r,s\mid r^8=s^2=e,\;srs=r^{-1}\rangle
$$

The figure sequence directly motivates cyclic rotation $C_8$. The dihedral extension $D_8$ additionally requires reflection to be admitted as a symmetry.

## 5. Two-Circuit Phase Decomposition

For ideal quadrature excitation:

$$
i_1(t)=I_0\cos(\omega t)
$$

$$
i_2(t)=I_0\sin(\omega t)
$$

The electrical phase separation is:

$$
\phi=\frac{\pi}{2}
$$

For equal magnetic amplitudes and orthogonal spatial winding axes:

$$
\psi_1(\theta,t)=A\cos(\omega t)\cos\theta
$$

$$
\psi_2(\theta,t)=A\sin(\omega t)\sin\theta
$$

Superposition gives:

$$
\psi(\theta,t)=\psi_1+\psi_2
$$

$$
\psi(\theta,t)=A[\cos(\omega t)\cos\theta+\sin(\omega t)\sin\theta]
$$

Therefore:

$$
\boxed{\psi(\theta,t)=A\cos(\theta-\omega t)}
$$

The equivalent complex representation is:

$$
\Psi(\theta,t)=Ae^{i(\theta-\omega t)}
$$

$$
\psi(\theta,t)={Re}\Psi(\theta,t)
$$

The individual winding contributions oscillate along fixed axes, while their resultant magnetic configuration rotates.

The field maximum satisfies:

$$
\theta_{\max}(t)=\omega t\pmod{2\pi}
$$

$$
\frac{d\theta_{\max}}{dt}=\omega
$$

Thus, continuous angular displacement emerges from coordinated electrical phase relations.

## 6. Continuous Reconstruction

Let the electrical period be:

$$
T=\frac{2\pi}{\omega}
$$

For eight equal samples:

$$
t_k=\frac{kT}{8}
$$

Then:

$$
\psi(\theta,t_k)=A\cos\left(\theta-\frac{k\pi}{4}\right)
$$

and:

$$
\psi(\theta,t_{k+1})=R_{\pi/4}\psi(\theta,t_k)
$$

The continuous idealization is:

$$
\boxed{\psi(\theta,t)=\psi_0(\theta-\Omega t)}
$$

Define the evolution operator:

$$
\Gamma_t\psi_0=R_{\Omega t}\psi_0
$$

It satisfies:

$$
\Gamma_0=\mathrm{id}
$$

$$
\boxed{\Gamma_{t+s}=\Gamma_t\Gamma_s}
$$

Differentiating the field:

$$
\frac{\partial\psi}{\partial t}=-\Omega\frac{\partial\psi}{\partial\theta}
$$

Therefore:

$$
\boxed{\frac{\partial\psi}{\partial t}+\Omega\frac{\partial\psi}{\partial\theta}=0}
$$

This angular transport equation describes an ideal field pattern rotating without changing shape.

### Rotational Invariants

For rigid rotation:

$$
\int_0^{2\pi}|\psi(\theta,t)|^2\,d\theta=\int_0^{2\pi}|\psi_0(\theta)|^2\,d\theta
$$

More generally:

$$
\int_0^{2\pi}F(\psi(\theta,t))\,d\theta=\int_0^{2\pi}F(\psi_0(\theta))\,d\theta
$$

for suitable $F$.

These invariants characterize the ideal mathematical reconstruction, not necessarily the measured behavior of the historical apparatus.

## 7. Higher-Order Circuit Realizations

For $m$ circuits, let:

$$
i_j(t)=I_j\cos(\omega t+\phi_j)
$$

A generalized angular field model is:

$$
\psi(\theta,t)=\sum_{j=0}^{m-1}A_j\cos(\omega t+\phi_j)\cos[p(\theta-\alpha_j)]
$$

For balanced amplitudes, suitable spatial winding distributions, and phase relationships that cancel unwanted harmonics:

$$
\boxed{\psi(\theta,t)=K\cos(p\theta-\omega t)}
$$

where $K$ is the resultant amplitude.

The magnetic-pattern angular velocity is:

$$
\boxed{\Omega=\frac{\omega}{p}}
$$

The number of electrical phases $m$, magnetic pole pairs $p$, and angular sampling positions are distinct quantities.

Consequently, three circuits do not automatically imply three pole pairs or a six-position rotational orbit.

### Angular Harmonics

A general periodic field admits the Fourier representation:

$$
\psi(\theta,t)=\sum_{n\in\mathbb Z}c_n(t)e^{in\theta}
$$

For rigid rotation:

$$
c_n(t)=c_n(0)e^{-in\Omega t}
$$

Therefore:

$$
\boxed{\psi(\theta,t)=\sum_{n\in\mathbb Z}c_n(0)e^{in(\theta-\Omega t)}}
$$

This permits reconstruction of non-sinusoidal fields generated by finite winding distributions.

## 8. Electromechanical Coupling

Magnetic-field rotation and rotor rotation are distinct dynamical processes.

Define:

$$
\theta_f(t)=\Omega t
$$

$$
\delta(t)=\theta_f(t)-\theta_r(t)
$$

Then:

$$
\boxed{\dot\delta=\Omega-\omega_r}
$$

The rotor follows the mechanical equation:

$$
\boxed{J\dot\omega_r=\tau_e-\tau_L-b\omega_r}
$$

For an induction-type rotor, define slip:

$$
\boxed{s=\frac{\Omega-\omega_r}{\Omega}},\qquad \Omega\neq0
$$

Electromagnetic torque depends on slip and the electrical and material parameters:

$$
\tau_e=\mathcal T(s,\mathbf q)
$$

where $\mathbf q$ contains resistance, reactance, flux, and geometric parameters.

The patent's discussion of resistance to rapidly shifting magnetic lines is consistent with examining induced-current response, but the exact torque law cannot be reconstructed from the drawings alone.

## 9. Closure and Residual

Three closures must be distinguished.

### Electrical Closure

$$
i_j(t+T)=i_j(t)
$$

The driving currents recover their initial phase relationships.

### Magnetic Closure

$$
\psi(\theta,t+T_f)=\psi(\theta,t)
$$

For:

$$
\psi=A\cos(p\theta-\omega t)
$$

the temporal period is:

$$
T_f=\frac{2\pi}{|\omega|}
$$

for $\omega\neq0$.

### Mechanical Displacement

$$
\Delta\theta_r=\int_t^{t+T_f}\omega_r(u)\,du
$$

The rotor need not return to its original position after one electrical period.

### Field Residual

Define:

$$
\boxed{\varepsilon(\theta,t)=\psi_{\mathrm{real}}(\theta,t)-\psi_{\mathrm{ideal}}(\theta,t)}
$$

A normalized field coherence measure is:

$$
\boxed{\rho(t)=\frac{|\langle\psi_{\mathrm{real}},\psi_{\mathrm{ideal}}\rangle|}{\|\psi_{\mathrm{real}}\|\|\psi_{\mathrm{ideal}}\|}}
$$

provided both norms are nonzero.

Then:

$$
0\leq\rho\leq1
$$

This measures field alignment, not mechanical slip or torque.

A perfectly rotating magnetic field can have $\rho=1$ while producing torque through its interaction with a conductive rotor.

**Geometric closure, field coherence, mechanical slip, and torque-producing coupling are related but distinct quantities.**

## 10. Relational Skeleton

Define the abstract electromagnetic system:

$$
\mathcal S=(X,\mathcal R,\Gamma,\mathcal C)
$$

where:

- $X$: Electrical and magnetic state space.
- $\mathcal R$: Relations among currents, winding axes, and magnetic effects.
- $\Gamma$: Temporal evolution.
- $\mathcal C$: Material and geometric constraints.

Define excitation and field-realization maps:

$$
E:\mathbb R^m\rightarrow X
$$

$$
M:X\rightarrow\mathcal F(S^1)
$$

Then:

$$
\boxed{\psi_t=M(E(\mathbf i(t)))}
$$

Let $x_r$ denote the rotor's mechanical and electromagnetic state.

The electromechanical coupling is:

$$
\boxed{\tau_e=\mathcal K(\psi_t,x_r)}
$$

The reconstructed system is:

$$
\boxed{\mathbf i(t)\xrightarrow{E}X\xrightarrow{M}\psi_t\xrightarrow{\mathcal K}\tau_e\xrightarrow{\mathrm{mechanics}}x_r(t)}
$$

This separates the common rotating-field principle from implementation-specific electromagnetic and mechanical equations.

## 11. Relational Reconstruction

Let:

- $X_0$: Initial relational state.
- $\Gamma_{t_k}$: Evolution to observation time $t_k$.
- $\mathcal M$: Electromagnetic realization.
- $\mathcal C$: Physical constraints.
- $\Pi_k$: Observational projection.
- $\mathcal O_k$: Observed configuration.

Then:

$$
\boxed{\mathcal O_k=\Pi_k[\mathcal M(\Gamma_{t_k}(X_0),\mathcal C)]}
$$

The interpretation distinguishes:

1. **Relations:** Electrical phase and winding coupling.
2. **Dynamics:** Progressive evolution of magnetic configurations.
3. **Structure:** Constraints preserving coherent field organization.
4. **Geometry:** Angular organization of the resultant field.
5. **Projection:** Finite observations of the evolving structure.
6. **Carrier:** Material apparatus realizing the electromagnetic relations.
7. **Residual:** Deviations and responses introduced by physical coupling.

The eight drawings are therefore modeled as samples of a shared evolution rather than unrelated configurations.

## 12. Reconstruction Tests

### A. Discrete Closure

$$
\psi_0(\theta)=A\cos\theta
$$

$$
\psi_{k+1}=R_{\pi/4}\psi_k
$$

Verify:

$$
\boxed{\psi_8=\psi_0}
$$

### B. Continuous Sampling

$$
\psi(\theta,t)=A\cos(\theta-\omega t)
$$

$$
t_k=\frac{kT}{8}
$$

Verify agreement between the sampled continuous field and the discrete rotational orbit.

### C. Phase-Amplitude Imbalance

For unequal amplitudes:

$$
\psi=A\cos(\omega t)\cos\theta+B\sin(\omega t)\sin\theta
$$

The resultant angular orientation is:

$$
\boxed{\theta_{\max}(t)={atan2}(B\sin(\omega t),A\cos(\omega t))}
$$

For $A\neq B$, angular progression is generally nonuniform.

Uniform rotation therefore depends on the excitation relationships, not merely the presence of multiple circuits.

### D. Mechanical Response

Compare:

$$
\Omega=\frac{\omega}{p}
$$

with:

$$
\omega_r(t)=\dot\theta_r(t)
$$

and evaluate:

$$
s(t)=\frac{\Omega-\omega_r(t)}{\Omega}
$$

This distinguishes electromagnetic field evolution from mechanical tracking.

## 13. Historical Significance

Tesla's drawings provide a historical representation of electromagnetic rotation generated through coordinated phase relationships.

The mathematical reconstruction identifies the following progression:

1. Electrical phase relations constrain excitation.
2. Excitation generates magnetic configurations.
3. Magnetic configurations undergo angular evolution.
4. The evolution exhibits periodic closure.
5. Magnetic fields interact with material systems.
6. Material responses produce mechanical motion.

The rotating-field principle is common to several implementations, but their detailed field distributions, losses, torque laws, and stability properties need not be identical.

The drawings establish a basis for reconstructing the principle, while complete electromagnetic and mechanical models require additional physical assumptions and parameters.

**Central distinction:** The evolving electromagnetic relation is the reconstructed mathematical object; the machines are constrained physical realizations of it.

## 14. Future Work

1. **Circuit topology:** Extract the independent electrical loops, winding connections, contact rings, and brushes as explicit graphs.
2. **Field reconstruction:** Determine the spatial harmonics permitted by each winding arrangement.
3. **Carrier equivalence:** Identify transformations preserving the rotating-field structure and distinguish them from changes in physical coupling.
4. **Residual analysis:** Separate magnetic distortion, induced-current delay, slip, and energy dissipation.
5. **Reverse reconstruction:** Derive the rotating magnetic configuration directly from circuit topology, excitation phases, and electromagnetic coupling without prescribing rotation in advance.
6. **Formal verification:** Test discrete closure, continuous reconstruction, harmonic decomposition, and carrier equivalence as separate mathematical propositions.

## External Articles and References
- **Primary source:** Nikola Tesla, *Electro-Magnetic Motor*, US Patent 381,968, May 1, 1888. [Complete Patent and Drawings](https://patents.google.com/patent/US381968A/en).

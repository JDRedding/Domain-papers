# Tesla's System of Electrical Distribution
## Patent US381970 (1888)

**Inventor:** Nikola Tesla  
**Filed:** December 23, 1887  
**Patented:** May 1, 1888  
**Source:** [U.S. Patent 381,970](https://patents.google.com/patent/US381970A/en)  

Methodological system analysis of the raw object (data artifact) to a meaningful, verified interpretation.

**Method:** Artifact → Structure → Relations → Equations → Invariants → Interpretation

## Abstract

Tesla's 1888 electrical distribution system demonstrates how independently controlled electrical excitations can produce continuous magnetic evolution within a stationary structure. Its reconstructed mathematical structure combines closed magnetic topology, coupled excitation, rotational dynamics, conserved magnitude, and changing inductive projections. The essential distinction is between **the stationary physical structure, the evolving magnetic configuration, and the induced electrical response**.

## 1. Introduction

Tesla's electrical distribution system uses independently energized windings to produce a rotating magnetic configuration within a stationary annular core. The central mathematical distinction is between mechanical stationarity, magnetic evolution, conserved excitation magnitude, and changing secondary flux linkage. The analysis reconstructs the patent's mathematical structure using modern notation. These equations are interpretive reconstructions, not equations explicitly presented by Tesla.

## 2. Artifact Inventory

**Figure 1:** Annular magnetic core with distributed primary and secondary windings.  
**Figure 2:** Cross-section showing the core and winding arrangement.  
**Figure 3:** Generator, transmission conductors, converter, and electrical loads.

### Original Notation

- `A`: Closed annular magnetic core.
- `B, B'`: Primary inducing windings.
- `C, C'`: Secondary induced windings.
- `1-4`: Primary terminals.
- `D`: Incandescent lamps.
- `E`: Generator field magnets.
- `F`: Generator shaft.
- `G`: Generator armature coils.
- `H`: Insulated collecting rings.
- `K`: Electrical brushes.
- `L`: Transmission conductors.

### Extracted Structure

1. Closed magnetic path.
2. Two independently energized primary winding systems.
3. Distinct magnetic excitation axes.
4. Electrically separate primary and secondary circuits.
5. Magnetic coupling through changing flux linkage.
6. Stationary core supporting rotating magnetic excitation.

## 3. Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $A$ | Physical structure | Stationary annular magnetic core |
| $S^1$ | Topological space | Idealized core centerline |
| $\mathbb{R}^2$ | Vector space | Two-dimensional excitation state space |
| $t$ | $\mathbb{R}_{\geq0}$ | Time |
| $I_x,I_y$ | $\mathbb{R}$ | Primary currents |
| $I_0$ | $\mathbb{R}_{\geq0}$ | Peak primary current |
| $N,N_s$ | $\mathbb{N}_{>0}$ | Effective primary and secondary turns |
| $\omega$ | $\mathbb{R}_{>0}$ | Angular frequency |
| $\theta,\alpha$ | $S^1$ | Excitation orientation and secondary axis angle |
| $\mathbf e_x,\mathbf e_y$ | $\mathbb{R}^2$ | Orthogonal excitation axes |
| $\mathbf F(t)$ | $\mathbb{R}^2$ | Effective magnetic excitation |
| $F_0$ | $\mathbb{R}_{\geq0}$ | Constant excitation magnitude |
| $J$ | $\mathbb{R}^{2\times2}$ | Rotation generator |
| $\Phi_s,\Phi_0$ | $\mathbb{R}$ | Secondary flux and peak flux |
| $v_s$ | $\mathbb{R}$ | Induced secondary voltage |
| $\mathcal R_m$ | $\mathbb{R}_{>0}$ | Magnetic reluctance |
| $\ell_m$ | $\mathbb{R}_{>0}$ | Effective magnetic path length |
| $\mu$ | $\mathbb{R}_{>0}$ | Magnetic permeability |
| $A_c$ | $\mathbb{R}_{>0}$ | Core cross-sectional area |

## 4. Magnetic Circuit Fundamentals

Magnetomotive force:

$$
\mathcal F=NI
$$

Magnetic reluctance:

$$
\mathcal R_m=\frac{\ell_m}{\mu A_c}
$$

Magnetic flux:

$$
\Phi=\frac{\mathcal F}{\mathcal R_m}
$$

Faraday induction:

$$
v_s=-N_s\frac{d\Phi_s}{dt}
$$

These conventional magnetic-circuit approximations do not fully resolve the distributed magnetic field.

## 5. Two-Phase Excitation

Assume balanced sinusoidal currents, equal effective winding strengths, orthogonal excitation axes, linear magnetic response, and negligible harmonics and saturation.

Primary currents:

$$
I_x(t)=I_0\cos(\omega t)
$$

$$
I_y(t)=I_0\sin(\omega t)
$$

Phase difference:

$$
\Delta\phi=\frac{\pi}{2}
$$

Combined magnetic excitation:

$$
\mathbf F(t)=NI_x(t)\mathbf e_x+NI_y(t)\mathbf e_y
$$

Therefore:

$$
\boxed{\mathbf F(t)=NI_0
\begin{bmatrix}
\cos(\omega t)\\
\sin(\omega t)
\end{bmatrix}}
$$

The magnetic excitation rotates while the physical core remains stationary.

## 6. Rotational Dynamics

Define the antisymmetric rotation generator:

$$
J=
\begin{bmatrix}
0&-1\\
1&0
\end{bmatrix}
$$

Its properties are:

$$
J^T=-J,\qquad J^2=-I
$$

The evolution equation is:

$$
\boxed{\frac{d\mathbf F}{dt}=\omega J\mathbf F}
$$

Its solution is:

$$
\mathbf F(t)=e^{\omega Jt}\mathbf F(0)
$$

where:

$$
e^{\omega Jt}=
\begin{bmatrix}
\cos(\omega t)&-\sin(\omega t)\\
\sin(\omega t)&\cos(\omega t)
\end{bmatrix}
$$

The orientation evolves according to:

$$
\theta(t)=\omega t\pmod{2\pi}
$$

$$
\boxed{\frac{d\theta}{dt}=\omega}
$$

## 7. Dynamical Invariants

The excitation magnitude satisfies:

$$
|\mathbf F(t)|^2=N^2I_0^2
$$

Therefore:

$$
\boxed{|\mathbf F(t)|=F_0=NI_0}
$$

Its time derivative vanishes:

$$
\boxed{\frac{d}{dt}|\mathbf F|^2=0}
$$

Since:

$$
\frac{d\mathbf F}{dt}=\omega J\mathbf F
$$

and $J^T=-J$:

$$
\begin{aligned}
\frac{d}{dt}(\mathbf F^T\mathbf F)
&=\dot{\mathbf F}^T\mathbf F+\mathbf F^T\dot{\mathbf F}\\
&=\omega\mathbf F^T(J^T+J)\mathbf F\\
&=0
\end{aligned}
$$

Consequently:

$$
\boxed{\mathbf F\cdot\dot{\mathbf F}=0}
$$

**Result:** Excitation magnitude remains constant while orientation changes continuously. The state traces a circular orbit in excitation space. These invariants apply to the ideal balanced reconstruction, not necessarily every physical implementation.

## 8. Secondary Induction

For sinusoidal flux linkage along a secondary magnetic axis $\alpha$:

$$
\Phi_s(t)=\Phi_0\cos(\omega t-\alpha)
$$

Faraday's law gives:

$$
v_s(t)=-N_s\frac{d\Phi_s}{dt}
$$

Therefore:

$$
\boxed{v_s(t)=N_s\omega\Phi_0\sin(\omega t-\alpha)}
$$

This establishes four distinctions:

1. Constant excitation magnitude does not imply constant secondary flux linkage.
2. Changing magnetic orientation changes flux projection.
3. Changing flux linkage produces induced voltage.
4. Output depends on frequency, flux amplitude, winding orientation, and effective turns.

Actual distributed windings require spatial integration of magnetic flux linkage.

## 9. Structural and Dynamical Analysis

### Structure

The idealized annular core centerline has circle topology:

$$
A\simeq S^1
$$

Here $A$ denotes the idealized centerline, not the complete three-dimensional core.

### Power

Independent electrical currents establish coupled magnetic excitation:

$$
\mathbf F=NI_x\mathbf e_x+NI_y\mathbf e_y
$$

### Quality

Balanced excitation preserves magnitude:

$$
|\mathbf F|^2=F_0^2
$$

### Interpretation

The excitation evolves through rotation:

$$
\dot{\mathbf F}=\omega J\mathbf F
$$

### Relational Perspectives
The magnetic configuration depends jointly on electrical excitation, winding geometry, and material properties. The physical geometry is prescribed; the rotating magnetic configuration is dynamically generated. The patent does not establish that the physical core geometry emerges from unconstrained relational dynamics.

- **Mechanical:** Stationary magnetic core.
- **Electrical:** Independent phase-displaced currents.
- **Magnetic:** Continuously rotating excitation.
- **Geometrical:** Circular excitation-state orbit.
- **Dynamical:** Conserved magnitude under rotational evolution.
- **Inductive:** Changing secondary flux linkage generates voltage.


## 10. Reconstruction

The principal equations are:

$$
I_x(t)=I_0\cos(\omega t)
$$

$$
I_y(t)=I_0\sin(\omega t)
$$

$$
\mathbf F(t)=NI_0
\begin{bmatrix}
\cos(\omega t)\\
\sin(\omega t)
\end{bmatrix}
$$

$$
\boxed{\dot{\mathbf F}=\omega J\mathbf F}
$$

$$
\boxed{|\mathbf F|^2=F_0^2}
$$

$$
\boxed{\mathbf F\cdot\dot{\mathbf F}=0}
$$

$$
\Phi_s(t)=\Phi_0\cos(\omega t-\alpha)
$$

$$
\boxed{v_s(t)=N_s\omega\Phi_0\sin(\omega t-\alpha)}
$$

## 11. Historical Significance

Tesla's system separates mechanical movement from magnetic evolution. Phase-displaced electrical currents generate a rotating magnetic configuration within a stationary converter.

The ideal reconstruction demonstrates:

1. Stationary physical structure.
2. Coupled independent excitations.
3. Continuous rotational dynamics.
4. Conserved excitation magnitude.
5. Changing secondary flux linkage.
6. Induction between electrically separate circuits.

The central mathematical finding is:

$$
\boxed{
\dot{\mathbf F}\neq0,\qquad
\frac{d}{dt}|\mathbf F|^2=0,\qquad
\dot{\Phi}_s\neq0
}
$$

**Continuous magnetic evolution can coexist with conserved excitation magnitude while producing secondary induction.**

## 12. Future Work

1. Reconstruct the complete winding connection graph.
2. Extract distributed winding functions and spatial relationships.
3. Derive magnetic flux and mutual inductance matrices.
4. Model nonlinear magnetic response, leakage, losses, and harmonics.
5. Reconstruct electromagnetic energy transfer.
6. Compare theoretical predictions against physical measurements.
7. Distinguish prescribed physical geometry from dynamically generated magnetic configurations.

## External Articles and References

- Nikola Tesla, *System of Electrical Distribution*, U.S. Patent 381,970, May 1, 1888.
[Original Patent and Drawings](https://patents.google.com/patent/US381970A/en)

# BEAMbot Locomotion Mechanisms

Locomotion behaviors can emerge from local mechanical interactions, distributed feedback, and coupled oscillations, and which require additional sensing, computation, or active stabilization. The long-term objective is a modular mathematical and experimental framework capable of comparing, generating, and evaluating locomotion architectures across different physical environments.

The mechanisms share recurring structures:
1. **Kinematics:** Maps actuator or joint motion into body motion.
2. **Dynamics:** Relates mass, forces, torques, and acceleration.
3. **Constraints:** Restricts motion through contact, geometry, and traction.
4. **Coordination:** Organizes actuator timing and relative phase.
5. **Feedback:** Adjusts actuation in response to measured states.
6. **Hybrid transitions:** Handles contact, flight, stance, and swing.

### Research dynamics 

General state-space representation:

$$
\dot{\mathbf x}=f(\mathbf x,\mathbf u,\mathbf d)
$$

$$
\mathbf y=h(\mathbf x)
$$

$$
\mathbf u=\pi(\mathbf y,\mathbf x_{\mathrm{ref}})
$$

- $\mathbf x\in\mathbb R^n$: System state.
- $\mathbf u\in\mathbb R^m$: Control input.
- $\mathbf d$: External disturbances.
- $\mathbf y$: Measured output.
- $\mathbf x_{\mathrm{ref}}$: Reference state.
- $f$: State evolution function.
- $h$: Measurement function.
- $\pi$: Feedback control law.

Fundamental relationship:

$$
\boxed{
\text{Actuation}\rightarrow
\text{Forces/Constraints}\rightarrow
\text{Dynamics}\rightarrow
\text{Motion}\rightarrow
\text{Feedback}
}
$$

The essential distinction is between the mechanical dynamics generating movement and the control dynamics coordinating that movement. Passive mechanisms, analog oscillators, sensor feedback, and electronically driven actuators can therefore be studied within a common mathematical framework without assuming identical implementations.

## 1. Fundamentals and Notation
BEAMbot locomotion combines kinematics (motion geometry), dynamics (forces and motion), contact mechanics (traction and constraints), and control (actuator coordination). The following are conventional mathematical models under stated simplifying assumptions.

### Types
- **Rolling:** Differential, Ackermann, mecanum, swerve.
- **Terrain-contact:** Tracks, rocker-bogie.
- **Dynamic balancing:** Two-wheel balancing.
- **Legged:** Biped, quadruped, hexapod.
- **Hybrid:** Hopping, wheeled legs.
- **Aerial:** Quadrotor.
- **Undulatory:** Snake crawling, fish swimming.

### Common Notation
- $t\in\mathbb R_{\geq0}$: Time (s).
- $\mathbf p=(x,y,z)\in\mathbb R^3$: Position (m).
- $v,v_x,v_y$: Linear velocity (m/s).
- $\psi$: Heading/yaw angle (rad).
- $\omega,\Omega$: Angular velocity (rad/s).
- $\theta,\delta,\phi$: Joint, steering, or phase angle (rad).
- $r,L,W$: Wheel radius, wheelbase, track width (m).
- $m$: Mass (kg); $g$: Gravitational acceleration (m/s²).
- $F,N,T,D$: Force, normal force, thrust, drag (N).
- $\tau$: Torque (N·m); $I$: Moment of inertia (kg·m²).
- $k,c$: Spring stiffness (N/m), damping (N·s/m).
- $A,f,\lambda$: Oscillation amplitude, frequency (Hz), wavelength (m).
- $\dot q=dq/dt$; $\ddot q=d^2q/dt^2$.
- Body axes: $+x$ forward, $+y$ left, $+z$ upward; positive yaw counterclockwise.

## 2. Differential Drive
Two independently driven wheels generate translation and rotation. Assume equal wheel radii and pure rolling.

$$
v=\frac r2(\omega_R+\omega_L)
$$

$$
\dot\psi=\frac rW(\omega_R-\omega_L)
$$

$$
\omega_R=\frac{v+(W/2)\dot\psi}{r}
$$

$$
\omega_L=\frac{v-(W/2)\dot\psi}{r}
$$

$$
\dot x=v\cos\psi,\qquad \dot y=v\sin\psi
$$

- $\omega_R,\omega_L$: Right/left wheel angular velocities.
- $W$: Distance between wheel contact lines.

## 3. Ackermann Steering
Coordinated steering approximated by a bicycle model without tire slip.

$$
\dot x=v\cos\psi,\qquad \dot y=v\sin\psi
$$

$$
\dot\psi=\frac vL\tan\delta
$$

$$
R=\frac L{\tan\delta}
$$

$$
\tan\delta_{\mathrm{in}}=\frac L{R-W/2}
$$

$$
\tan\delta_{\mathrm{out}}=\frac L{R+W/2}
$$

- $\delta$: Equivalent steering angle.
- $R$: Turning radius.
- $\delta_{\mathrm{in}},\delta_{\mathrm{out}}$: Inner/outer steering angles.
- Individual steering relations assume a positive left turn and $R>W/2$.

## 4. Mecanum Wheels
Four independently driven wheels provide planar omnidirectional motion. Standard X-roller configuration.

$$
a=L_x+L_y
$$

$$
\begin{bmatrix}
\omega_{FL}\\
\omega_{FR}\\
\omega_{RL}\\
\omega_{RR}
\end{bmatrix}
=\frac1r
\begin{bmatrix}
1&-1&-a\\
1&1&a\\
1&1&-a\\
1&-1&a
\end{bmatrix}
\begin{bmatrix}
v_x\\
v_y\\
\dot\psi
\end{bmatrix}
$$

$$
v_x=\frac r4(\omega_{FL}+\omega_{FR}+\omega_{RL}+\omega_{RR})
$$

$$
v_y=\frac r4(-\omega_{FL}+\omega_{FR}+\omega_{RL}-\omega_{RR})
$$

$$
\dot\psi=\frac r{4a}(-\omega_{FL}+\omega_{FR}-\omega_{RL}+\omega_{RR})
$$

- $L_x,L_y$: Longitudinal/lateral half-spacing.
- $FL,FR,RL,RR$: Wheel positions.
- Sign conventions depend on roller orientation.

## 5. Swerve Drive
Each wheel independently controls steering and rotation.

$$
v_{ix}=v_x-\dot\psi y_i
$$

$$
v_{iy}=v_y+\dot\psi x_i
$$

$$
\delta_i={atan2}(v_{iy},v_{ix})
$$

$$
\omega_i=\frac{\sqrt{v_{ix}^2+v_{iy}^2}}{r_i}
$$

- $(x_i,y_i)$: Wheel-module position relative to chassis center.
- $\delta_i$: Module steering angle.
- $r_i$: Wheel radius.
- At zero module velocity, steering direction is undefined.

## 6. Tracked Locomotion
Approximate skid-steering kinematics with calibrated effective turning width.

$$
v=\frac{v_R+v_L}{2}
$$

$$
\dot\psi=\frac{v_R-v_L}{W_{\mathrm{eff}}}
$$

$$
|F_t|\leq\mu N
$$

$$
m\dot v=F_R+F_L-F_{\mathrm{res}}
$$

- $v_R,v_L$: Right/left track speeds.
- $W_{\mathrm{eff}}$: Effective turning width.
- $\mu$: Effective friction coefficient.
- $F_{\mathrm{res}}$: Resistive force.
- Skid steering generally involves ground slip.

## 7. Rocker-Bogie Suspension
Passive articulated suspension maintaining terrain contact. It is not independently a propulsion mechanism.

For an ideal symmetric differential linkage:

$$
\theta_b=\frac{\theta_L+\theta_R}{2}
$$

Planar linkage geometry:

$$
x_i=x_{p,i}+l_i\cos\theta_i
$$

$$
z_i=z_{p,i}+l_i\sin\theta_i
$$

Static equilibrium:

$$
\sum_iN_i=mg
$$

$$
\sum_i\mathbf r_i\times\mathbf F_i+\boldsymbol\tau_{\mathrm{ext}}=\mathbf0
$$

- $\theta_b$: Chassis pitch.
- $\theta_L,\theta_R$: Rocker angles.
- $l_i$: Link length.
- $(x_{p,i},z_{p,i})$: Pivot position.
- $\mathbf r_i$: Contact-point position vector.
- $\mathbf F_i$: Contact force.

## 8. Two-Wheel Balancing
Simplified inverted-pendulum model about a fixed pivot.

$$
ml^2\ddot\theta=mgl\sin\theta+\tau
$$

For small angles:

$$
\ddot\theta\approx\frac gl\theta+\frac{\tau}{ml^2}
$$

Proportional-derivative control:

$$
\tau=-K_p\theta-K_d\dot\theta
$$

Closed-loop dynamics:

$$
ml^2\ddot\theta+K_d\dot\theta+(K_p-mgl)\theta=0
$$

Local stability conditions for this approximation:

$$
K_d>0,\qquad K_p>mgl
$$

- $l$: Pivot-to-center-of-mass distance.
- $\theta=0$: Upright position.
- $K_p,K_d$: Proportional/derivative gains.
- Real robots require coupled wheel-body dynamics.

## 9. Bipedal Walking
Constant-height linear inverted-pendulum model:

$$
\ddot x=\frac g{z_c}(x-p_x)
$$

$$
\ddot y=\frac g{z_c}(y-p_y)
$$

Two-link planar leg:

$$
x_f=l_1\cos\theta_1+l_2\cos(\theta_1+\theta_2)
$$

$$
z_f=l_1\sin\theta_1+l_2\sin(\theta_1+\theta_2)
$$

Inverse-kinematic constraint:

$$
\cos\theta_2=\frac{x_f^2+z_f^2-l_1^2-l_2^2}{2l_1l_2}
$$

$$
|\cos\theta_2|\leq1
$$

- $z_c$: Center-of-mass height.
- $(p_x,p_y)$: Zero-moment point.
- $(x_f,z_f)$: Foot position relative to hip.
- $l_1,l_2$: Leg segment lengths.
- $\theta_1,\theta_2$: Joint angles.

## 10. Quadruped Trot
Diagonal legs operate in synchronized pairs.

$$
\Phi(t)=2\pi ft
$$

$$
\phi_{FL}=\phi_{RR}=0
$$

$$
\phi_{FR}=\phi_{RL}=\pi
$$

$$
\theta_i(t)=\theta_{0,i}+A_i\sin(\Phi(t)+\phi_i)
$$

Stance indicator:

$$
s_i(t)=
\begin{cases}
1,&{mod}(ft+\phi_i/(2\pi),1)<\beta\\
0,&\text{otherwise}
\end{cases}
$$

Body translation:

$$
m\ddot{\mathbf p}=\sum_{i=1}^4\mathbf F_i+m\mathbf g
$$

- $\phi_i$: Leg phase.
- $\beta\in[0,1]$: Stance duty factor.
- $s_i$: Contact-state indicator.
- $\mathbf F_i$: Ground reaction force.
- $\mathbf g$: Gravitational acceleration vector.

## 11. Hexapod Tripod Gait
Six legs alternate between two support tripods.

$$
G_A=\{LF,RM,LR\}
$$

$$
G_B=\{RF,LM,RR\}
$$

$$
\phi_i=
\begin{cases}
0,&i\in G_A\\
\pi,&i\in G_B
\end{cases}
$$

$$
\theta_i(t)=\theta_{0,i}+A_i\sin(2\pi ft+\phi_i)
$$

Simplified foot trajectory:

$$
x_i(t)=x_{0,i}+A_x\cos(2\pi ft+\phi_i)
$$

$$
z_i(t)=z_{0,i}+A_z\max(0,\sin(2\pi ft+\phi_i))
$$

Static stability on level ground:

$$
\mathbf p_{\mathrm{COM}}^{xy}\in
{conv}\{\mathbf p_i^{xy}:i\in G_{\mathrm{stance}}\}
$$

- $G_A,G_B$: Alternating tripod groups.
- $A_x,A_z$: Foot trajectory amplitudes.
- ${conv}$: Convex hull/support polygon.
- $LF,RM,LR,RF,LM,RR$: Left/right front, middle, rear legs.

## 12. Hopping
Vertical spring-loaded inverted pendulum (SLIP).

During compressed spring contact:

$$
m\ddot z=k(l_0-z)-c\dot z-mg
$$

During flight:

$$
\ddot z=-g
$$

Maximum rise above launch height without drag:

$$
h_{\mathrm{rise}}=\frac{v_0^2}{2g}
$$

Stored elastic energy:

$$
E_s=\frac12k(\Delta l)^2
$$

- $z$: Vertical spring length.
- $l_0$: Unloaded spring length.
- $v_0$: Upward launch velocity.
- $\Delta l$: Spring compression.
- Contact and flight are distinct dynamical modes.

## 13. Wheeled Legs
Combines articulated leg kinematics with wheel rolling.

$$
\mathbf v_c=\mathbf v_b+
\boldsymbol\omega_b\times\mathbf r_c+
J_{\mathrm{leg}}(\mathbf q)\dot{\mathbf q}
$$

Ideal longitudinal rolling:

$$
\mathbf t^\mathsf T\mathbf v_c=r\omega_w
$$

Ideal stationary ground contact:

$$
\mathbf v_{\mathrm{contact}}=\mathbf0
$$

- $\mathbf v_c$: Wheel-center velocity.
- $\mathbf v_b$: Body-origin velocity.
- $\boldsymbol\omega_b$: Body angular velocity.
- $\mathbf r_c$: Wheel-center relative position.
- $\mathbf q$: Leg joint coordinates.
- $J_{\mathrm{leg}}$: Leg Jacobian.
- $\mathbf t$: Wheel rolling direction.
- $\omega_w$: Wheel angular velocity.

## 14. Quadrotor Flight
Four rotors generate thrust and control moments.

$$
T_i=k_T\Omega_i^2
$$

$$
Q_i=k_Q\Omega_i^2
$$

$$
T=\sum_{i=1}^4T_i
$$

Translational dynamics:

$$
m\ddot{\mathbf p}=
R\begin{bmatrix}0\\0\\T\end{bmatrix}
-mg\begin{bmatrix}0\\0\\1\end{bmatrix}
+\mathbf F_{\mathrm{ext}}
$$

Rotational dynamics:

$$
I\dot{\boldsymbol\omega}
+\boldsymbol\omega\times(I\boldsymbol\omega)
=\boldsymbol\tau
$$

Hover:

$$
T=mg
$$

$$
\Omega_{\mathrm{hover}}=\sqrt{\frac{mg}{4k_T}}
$$

- $\Omega_i$: Rotor speed.
- $k_T,k_Q$: Thrust/reaction-torque coefficients.
- $Q_i$: Rotor reaction-torque magnitude.
- $R\in SO(3)$: Body-to-world rotation matrix.
- $I\in\mathbb R^{3\times3}$: Inertia tensor.
- $\boldsymbol\tau$: Applied body torque.
- Hover assumes identical rotors and negligible disturbances.

## 15. Snake Crawling
Coordinated traveling waves produce undulatory body motion.

Discrete joint oscillation:

$$
\theta_i(t)=A\sin(\omega t+i\phi)
$$

Continuous body wave:

$$
y(s,t)=A_y\sin(ks-\omega t)
$$

$$
k=\frac{2\pi}{\lambda},\qquad \omega=2\pi f
$$

$$
v_{\mathrm{wave}}=\frac{\omega}{k}=f\lambda
$$

Simplified anisotropic friction:

$$
\mathbf F_f=
-\mu_\parallel N{sgn}(v_\parallel)\mathbf t
-\mu_\perp N{sgn}(v_\perp)\mathbf n
$$

- $s$: Position along body.
- $\phi$: Adjacent-joint phase difference.
- $k$: Spatial wave number.
- $\mu_\parallel,\mu_\perp$: Directional friction coefficients.
- $\mathbf t,\mathbf n$: Local tangent/normal vectors.
- Wave speed is not necessarily forward locomotion speed.

## 16. Fish Swimming
Body undulation interacts with fluid forces to generate propulsion.

$$
y(s,t)=A(s)\sin(ks-\omega t)
$$

$$
A(s)=a_0+a_1s+a_2s^2
$$

Tail lateral velocity:

$$
v_{\mathrm{tail}}=-\omega A(L)\cos(kL-\omega t)
$$

Hydrodynamic drag approximation:

$$
D=\frac12\rho C_DS U^2
$$

Longitudinal dynamics:

$$
m_{\mathrm{eff}}\dot U=T-D
$$

Steady swimming:

$$
T=D
$$

- $A(s)$: Position-dependent wave amplitude.
- $a_0,a_1,a_2$: Body-wave shape coefficients.
- $L$: Body length.
- $\rho$: Fluid density (kg/m³).
- $C_D$: Drag coefficient.
- $S$: Reference area (m²).
- $U$: Forward speed relative to water.
- $m_{\mathrm{eff}}$: Effective mass including modeled added mass.
- Accurate thrust prediction requires fluid-body coupling.

## 17. Unified Locomotion Dynamics
Many mechanisms admit constrained multibody representations:

$$
M(q)\ddot q+C(q,\dot q)\dot q+G(q)
=B(q)u+J_c(q)^\mathsf T\lambda+F_{\mathrm{ext}}
$$

Ideal velocity constraints:

$$
J_c(q)\dot q=0
$$

### Types and Variables
- $q\in\mathbb R^n$: Generalized configuration.
- $\dot q,\ddot q\in\mathbb R^n$: Velocity/acceleration.
- $M(q)\in\mathbb R^{n\times n}$: Mass matrix.
- $C(q,\dot q)\in\mathbb R^{n\times n}$: Velocity-dependent dynamics matrix.
- $G(q)\in\mathbb R^n$: Generalized gravity forces.
- $u\in\mathbb R^m$: Actuator inputs.
- $B(q)\in\mathbb R^{n\times m}$: Actuation map.
- $J_c(q)\in\mathbb R^{k\times n}$: Constraint Jacobian.
- $\lambda\in\mathbb R^k$: Constraint forces.
- $F_{\mathrm{ext}}\in\mathbb R^n$: Generalized external forces.

These equations apply to compatible rigid-body models. Flight, impact, fluid interaction, and contact switching require appropriate additional dynamics or mode transitions.

## 18. Oscillator-Based BEAM Control
Periodic actuation:

$$
u_i(t)=u_{0,i}+A_i\sin(2\pi f_it+\phi_i)
$$

Coupled phase oscillators:

$$
\dot\phi_i=\omega_i+
\sum_jK_{ij}\sin(\phi_j-\phi_i-\Delta_{ij})
$$

- $u_i$: Actuator command.
- $u_{0,i}$: Baseline command.
- $A_i$: Command amplitude.
- $f_i$: Oscillation frequency.
- $\phi_i$: Oscillator phase.
- $\omega_i$: Natural angular frequency.
- $K_{ij}$: Coupling coefficient (rad/s).
- $\Delta_{ij}$: Desired phase offset.

Oscillator coupling can coordinate gait timing through local interactions. It is one possible BEAM-compatible control architecture, not a requirement of every mechanism.

## 19. Future Work

Future work should reconstruct selected circuits mathematically, compare their behavior with conventional oscillator and feedback models, and experimentally investigate their applicability to the BEAMbot locomotion mechanisms.

Potential extensions include SID/PED decomposition, RDG-MFE-Q comparative analysis, and independently evaluated RED GOLEM implementations. Patent claims, technical descriptions, and experimentally demonstrated behavior must remain distinct. Patent expiration and freedom to operate also require separate legal verification. Future research will extend the BEAMbot locomotion models from idealized kinematics and dynamics toward experimentally validated, adaptive robotic systems.

1. **Unified Modeling:** Develop a common mathematical representation of locomotion, including generalized coordinates, actuation, constraints, contact forces, and environmental interactions.
2. **Analog Control:** Investigate BEAM-compatible oscillator networks, feedback circuits, and decentralized control without requiring centralized computation.
3. **Gait Generation:** Derive stable gait transitions through phase coupling, synchronization, and adaptive frequency modulation.
4. **Energy Efficiency:** Compare mechanical work, actuator losses, energy recovery, and cost of transport across locomotion mechanisms.
5. **Terrain Adaptation:** Model traction, slip, obstacle negotiation, stability margins, and changing contact conditions.
6. **Hybrid Locomotion:** Investigate transitions between rolling, walking, hopping, crawling, swimming, and other compatible movement modes.
7. **Passive Dynamics:** Examine how mechanical geometry, elasticity, damping, and environmental interactions can reduce active control requirements.
8. **Experimental Validation:** Construct representative BEAMbot prototypes and compare measured trajectories, forces, energy consumption, and stability against mathematical predictions.
9. **Relational Representation:** Translate validated conventional equations into SID/PED and RDG-MFE-Q representations to investigate shared invariants, couplings, constraints, and dynamical structures.
10. **RED Integration:** Separately evaluate whether proposed Radiant Energy Devices (RED) concepts can provide practical sensing, actuation, or energy-management functions for future BEAMbot and RED GOLEM prototypes.

Further investigation should distinguish:

1. **Original artifacts:** Patent specifications, drawings, circuit diagrams, and claims.
2. **Electronic structure:** Pulse-delay elements, feedback paths, and control connections.
3. **Mechanical structure:** Actuators, joints, linkages, and contact mechanisms.
4. **Dynamical behavior:** Oscillation, sequencing, stabilization, and sensory response.
5. **Mathematical reconstruction:** Circuit equations, state transitions, and actuator dynamics.
6. **Comparative interpretation:** Relationships between patented mechanisms and contemporary locomotion models.

The objective is to reconstruct the observable mechanisms before evaluating their correspondence with modern mathematical representations.

## External Articles and References
1. [Modern Robotics: Wheeled Mobile Robots](https://modernrobotics.northwestern.edu/nu-gm-book-resource/13-1-wheeled-mobile-robots/)
2. [Wheeled Mobile Robots: Kinematic Comparison](https://pmc.ncbi.nlm.nih.gov/articles/PMC9589656/)
3. [NASA JPL: Rocker-Bogie Suspension](https://github.com/nasa-jpl/open-source-rover/blob/master/mechanical/rocker_bogie/README.md?plain=1)
4. [Quadruped Kinematic and Dynamic Modeling](https://pmc.ncbi.nlm.nih.gov/articles/PMC8725662/)
5. [Quadruped Running Based on the SLIP Model](https://www.mdpi.com/2313-7673/9/1/24)
6. [Snake Robot Kinematics and Dynamics](https://qikan.cmes.org/jxgcxb/EN/10.3901/JME.2024.15.134)
7. [Robotic Swimming and Fluid-Body Multiphysics](https://junzhehu-robo.github.io/unified-fluid-robot-multiphysics/)
8. [US5325031A: Adaptive Robotic Nervous Systems and Control Circuits Therefor](https://patents.google.com/patent/US5325031A/en)
9.  [Canadian Patent CA2071251A1](https://patents.google.com/patent/CA2071251A1/en)
10.   [Mark W. Tilden: Patent Listings](https://patents.justia.com/inventor/mark-w-tilden)
11.   [Mark Woodruff Tilden: Robotics Patent Listings](https://patents.justia.com/inventor/mark-woodruff-tilden)
12.    [BEAM Robotics: Historical Patent Documentation](http://solarbotics.net/bftgu/patent.html)
13. [BEAM Robotics: Historical Literature](http://faq.solarbotics.net/literature.html)

## Appendix A. Tilden's BEAM Robotics Patents

### A.1. Historical Background

Mark W. Tilden's work on BEAM (Biology, Electronics, Aesthetics, Mechanics) robotics provides an important historical foundation for decentralized robotic control, artificial nervous networks, and biomorphic locomotion.  His patented designs demonstrate approaches to coordinating robotic actuators through electronic circuits, pulse delays, sensor feedback, and mechanical interactions.

### A.2. Foundational BEAM Patent

**US5325031A: Adaptive Robotic Nervous Systems and Control Circuits Therefor**
- Inventor: Mark W. Tilden
- Filed: June 15, 1992
- Granted: June 28, 1994
- Reported status: Expired, fee-related
- [Patent documentation](https://patents.google.com/patent/US5325031A/en)

The patent describes a self-stabilizing robotic control system using pulse-delay circuits functioning as artificial neurons.

Principal mechanisms:
1. Pulse-delay circuits controlling robotic limbs.
2. Artificial neuron-like control elements.
3. Sequencing loops and chains coordinating actuators.
4. Sensor-dependent modification of actuator sequences.
5. Pulse-neutralizing circuits for stabilization and reconfiguration.

The architecture provides a historical example of locomotion control through distributed electronic interactions rather than requiring a conventional centralized motion controller.

### A.3. Related Tilden Robotics Patents

**US7942221B2: Method and System for Enabling Bi-Pedal Locomotion**
- Inventor: Mark Woodruff Tilden
- Filed: June 19, 2009
- Granted: May 17, 2011
- Assignee: Wowwee Group Limited
- [Patent documentation](https://patents.justia.com/inventor/mark-woodruff-tilden)

Describes a bipedal walking mechanism incorporating articulated legs, hip joints, ankle connections, cables, and coordinated motor actuation.

**US8661928B2: Method and System for Articulating the Upper Limbs of a Humanoid**
- Inventor: Mark Woodruff Tilden
- Filed: June 19, 2009
- Granted: March 4, 2014
- Assignee: Wowwee Group Limited
- [Patent documentation](https://patents.justia.com/inventor/mark-woodruff-tilden)

Describes coordinated humanoid arm articulation using coupled transmissions, actuators, and control mechanisms.

**US6936955B2: Conjugated Polymer Actuator Responsive to Electrical Stimulation**
- Inventors: Elisabeth Smela, Mark W. Tilden, Benjamin R. Mattes
- Filed: July 30, 2001
- Granted: August 30, 2005
- Assignee: Santa Fe Science and Technology, Inc.
- [Patent documentation](https://patents.justia.com/inventor/mark-w-tilden)

Describes an electrically stimulated polymer actuator whose dimensions and mechanical properties change under applied electrical stimulation.

This patent concerns actuation materials rather than a complete locomotion architecture.

### A.4. Mathematical Interpretation

The following equations are proposed analytical abstractions for comparing the patented mechanisms with the locomotion models developed in this paper. They are not equations attributed directly to Tilden's patent claims.

A generic pulse-delay network can be represented by:

$$
u_i(t)=F_i\left(u_{j_1}(t-\tau_{ij_1}),\ldots,u_{j_n}(t-\tau_{ij_n}),s_i(t)\right)
$$

Where:
- $u_i(t)$: Output of control element $i$.
- $F_i$: Local circuit response function.
- $\tau_{ij}$: Signal propagation or pulse delay.
- $s_i(t)$: Local sensory input.
- $j_1,\ldots,j_n$: Connected control elements.

A simplified phase-coupled oscillator approximation is:

$$
\dot\phi_i=\omega_i+\sum_jK_{ij}\sin(\phi_j-\phi_i-\Delta_{ij})
$$

Where:
- $\phi_i$: Oscillator phase.
- $\omega_i$: Natural angular frequency.
- $K_{ij}$: Coupling strength.
- $\Delta_{ij}$: Relative phase offset.

The oscillator equation provides a comparative model for rhythmic coordination but is not an exact reconstruction of the patented pulse-delay circuitry.

### A.5. Relationship to the Locomotion Mechanisms

Tilden's work is particularly relevant to:
- Bipedal walking and coordinated leg articulation.
- Quadruped and hexapod gait generation.
- Sensor-responsive locomotion.
- Distributed actuator sequencing.
- Analog control and adaptive robotic behavior.

The broader locomotion mechanisms examined in this paper are not all inventions claimed by Tilden.

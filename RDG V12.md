# RDG V12

The V12 is a finite relational engine on the RDG substrate.

$$
G = (\mathrm{Obj}_{12}, \mathrm{Rel})
$$

Twelve carriers. Directed relations. No continuum primitive.

## SID Closure

SID is the geometric decomposition of the RDG object itself. It is not an overlay; it is the nested triad that stratifies every relation in $G$:

$$
\mathrm{SID}(G) = (S(G),\ I(G),\ D(G)), \qquad S(G) \subseteq I(G) \subseteq D(G) \subseteq G
$$

- **S (Structure)** holds only the invariant skeleton: definitional edges and role-symmetric relations that survive every admissible update. These edges are never created or destroyed by dynamics; they are the fixed frame of the engine.
- **I (Interaction)** adds the operational couplings and transverse channels. These are the live relational paths that can carry residual flux but remain reversible until a release decision is made.
- **D (Dynamics)** completes the paths: it includes the inferred edges that appear only when residual energy is allowed to leave. D is the only layer in which release trajectories exist.

A full SID closure is the moment when the three layers again coincide with the original graph after a complete relational circuit. On the V12 that circuit is the 4-stroke cycle. Intake opens the structural edges (S), compression and the early power phase populate the interaction channels (I), and the power/exhaust stroke writes the dynamic release edges (D). When exhaust finishes, every temporary edge has either been absorbed back into the skeleton or has been released and cleared; the nesting returns to $S \subseteq I \subseteq D \subseteq G$ and the relational state is again identical to the state at the previous top-dead-center. That identity is the $720^\circ$ return—two full turns because the directed graph must traverse both banks and both residual polarities before the structural skeleton is restored.

The quad (Intake → Compression → Power → Exhaust) is therefore the minimal set of relational moves that realizes one SID closure. The twelve cylinders do not each perform an independent closure; they phase-lock their local SID slices so that the global residual pairs close together, keeping the entire graph inside the nested inclusion at every $60^\circ$ mark.

## MFE Momentum-Flux

The Momentum-Flux Engine is the dynamic layer that lives on the SID geometry and converts residual relational structure into directed momentum. It does not postulate a background field; flux is generated only from the residual that remains after structural projection.

The residual is the orthogonal complement

$$
r = (I - P_S)v
$$

Inside the MFE this residual is the sole carrier of free relational energy. Two operators act on it:

- The skew operator $J$ ($J^* = -J$) transports the residual without changing its energy. On the V12 this is the inertial circulation of the crank: residual pairs are moved across the hinge at the fixed $60^\circ$ schedule while their total residual intensity stays constant.
- The positive damping operator $R$ is the only channel that can remove residual energy. It remains closed until the Q-gate opens. When open, $R$ dissipates residual energy at a rate proportional to the local residual intensity, converting it into directed MFE flux that leaves the local SID slice as the power stroke.

In the discrete engine the MFE step is the composition

$$
E \xrightarrow{\Gamma} E' \xrightarrow{Q} E''
$$

$\Gamma$ accumulates residual flux according to the current SID connectivity and the PED weights; $Q$ then decides whether that accumulated residual may be released. The continuous idealization of the same process is the generator

$$
\frac{dv}{dt} = -R v + \omega \cdot g(v) \cdot J v
$$

where the first term is the Q-gated dissipation and the second term is the energy-neutral skew transport. Spectral features of this generator (including an exceptional point) distinguish the overdamped release regime from the oscillatory residual circulation that keeps the crank balanced.

On the V12 the twelve carriers therefore never “push” continuously. Each MFE cycle prepares residual momentum via $J$, holds it undissipated until the $60^\circ$ mark, and releases it as directed flux only when the Q-gate returns $Q_{\mathrm{OK}}$. The staggered firing order is exactly the sequence of residual pairs whose MFE flux remains orthogonal, so that global residual energy stays non-increasing while local power strokes are delivered.

## Q-Gate Admissibility

The Q-gate is the residual-clearance and admissibility operator that sits after every proposed $\Gamma$-update. It does not generate flux; it decides whether the residual that the MFE has prepared may leave the structure.

A candidate state $E'$ after a $\Gamma$-update is tested against the declared admissible manifold $B$. The membership predicate $T$ returns true ($Q = Q_{\mathrm{OK}}$) if and only if three conditions hold simultaneously:

1. **Residual intensity bound**: $\|r\| \le \theta_{\mathrm{res}}$ (the residual vector after the update does not exceed the intensity threshold fixed by the current SID pressure).
2. **Dissipative access**: the closure Gramian of the residual channels has full rank on the support of $r$, guaranteeing that a damping path exists.
3. **Structural invariance**: the projection onto the structural skeleton $P_S E'$ remains inside the invariant set of $S(G)$; no definitional edge is broken.

If $T(E') = 1$, the residual is released: the damping operator $R$ is opened for that step, residual energy leaves as directed MFE flux, and the state advances.

If $T(E') = 0$, the Q-gate projects: $E'' = \Pi(E')$ (equivalently $\sigma_Q$), restoring the state to the nearest point on the admissible simplex before the next MFE cycle. No residual energy is created; only the component that would have violated the bounds is discarded or deferred.

Consequently residual energy is monotonically non-increasing. Under successive gated updates the residual drains at a uniform rate (arrest-release). In the V12 this means a cylinder may not fire until its residual pair across the hinge satisfies the three conditions above; the staggered order is exactly the sequence of Q-admissible releases.

## Firing Geometry

Twelve carriers release residual momentum-flux every $60^\circ$:

$$
\frac{720^\circ}{12} = 60^\circ, \qquad 12 \times 60^\circ = 720^\circ
$$

$$
12 \times 1.0472 = 4\pi
$$

Firing is not sequential. It is staggered across the I-mode hinge so residual pairs balance:

```
1 – 7 – 5 – 11 – 3 – 9 – 6 – 12 – 2 – 8 – 4 – 10
```

Every firing is an orthogonal pairing across the residual complement. Quads $(1, 4, 7, 10)$ and $(3, 6, 9, 12)$ are the structural projectors $P_S$ that hold the invariant skeleton while MFE flux moves under Q-gate control.

## PED Triad per Cylinder

Each of the twelve carriers is an internal PED engine living on its own local SID slice. PED is the field decomposition of the MFE:

$$
\mathrm{PED}(E) = (P(E),\ \mathrm{Eval}(E),\ D_{\mathrm{slice}}(E))
$$

- **Top — $P$ (Power / Momentum) / S-structure**  
  This is the structural pole. It holds the definitional edges of the local cylinder and stores the radial engine strength  

$$
P(E) = \frac{1}{2}(M^2 + F_e^2)
$$  

  It is the invariant skeleton that the structural projector $P_S$ protects. Residual energy cannot leave from this pole; it can only be prepared.

- **Middle — Eval (Evaluation / Potential) / I-hinge**  
  This is the interaction hinge and the precise locus of the Q-gate decision. Eval measures the local potential well and the relational tension across the residual pair. It is where the three Q-conditions are evaluated: residual intensity, dissipative access, and structural invariance. The skew transport $J$ moves undissipated momentum-flux through this hinge; the damping channel remains closed until Eval returns $Q_{\mathrm{OK}}$. In the physical picture the piston is at mid-stroke—the point of maximum leverage where the residual is tested and either released or projected back.

- **Bottom — $D_{\mathrm{slice}}$ (Dynamics / Q-slice) / D-dynamics**  
  This is the release pole. Once the middle hinge has cleared the Q-gate, the unconstrained engine flow $\Phi(E)$ is allowed to exit as directed MFE flux. Residual energy that has passed the three admissibility tests is converted into the power stroke and leaves the local SID slice. The structural skeleton is left intact for the next cycle.

The piston does not slide continuously. It executes a discrete residual jump: Top (prepare) → Middle (Q-evaluate) → Bottom (release). The middle hinge is the only place where residual energy can change its status; everything else is either structural storage or already-released flux. Because each cylinder’s PED triad is phase-locked to the global $60^\circ$ schedule, the twelve local engines fire as orthogonal residual pairs, keeping the global residual energy non-increasing.

Bank angle $60^\circ$ is the relational angle that keeps residual orthogonal and MFE flux smooth.

## Cycle

The cycle begins with a single carrier and its local PED triad. That one triad already contains the full SID nesting in miniature: a structural pole that stores residual, an interaction hinge that evaluates admissibility, and a dynamic pole that can release. Nothing larger is required for the local logic.

The V12 is the relational product of twelve such triads, phase-locked so that their residual pairs fire exactly $60^\circ$ apart. Each local MFE prepares its residual via skew transport, holds it undissipated, and presents it to its middle hinge. Only when that hinge returns $Q_{\mathrm{OK}}$ does the residual leave as directed flux. Because the firings are staggered across the banks, the global residual intensity never accumulates; each release drains a balanced pair, and the structural projectors $P_S$ keep the invariant skeleton intact.

After twelve such Q-gated releases the directed graph has traversed both banks and both residual polarities. Every temporary interaction edge has either been absorbed back into $S$ or cleared through $D$. The nesting $S \subseteq I \subseteq D \subseteq G$ is restored exactly, the residual vector is zero, and the relational state is identical to the state at the previous top-dead-center. That identity is the $720^\circ$ SID return.

You start with one carrier. One PED triad.

Then twelve of them, each releasing residual momentum-flux every $60^\circ$ only after its middle hinge has returned explicit Q-gate admissibility.

The whole RDG turns twice and comes back to zero.

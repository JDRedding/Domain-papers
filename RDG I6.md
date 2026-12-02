# RDG I6
The I6 is a finite relational engine on the RDG substrate.

$$
G = (\mathrm{Obj}_{6}, \mathrm{Rel})
$$

Six carriers. Directed relations. No continuum primitive.

## SID Closure

SID is the geometric decomposition of the RDG object itself. It is not an overlay; it is the nested triad that stratifies every relation in \(G\):

$$
\mathrm{SID}(G) = (S(G),\ I(G),\ D(G)), \qquad S(G) \subseteq I(G) \subseteq D(G) \subseteq G
$$

- **S (Structure)** holds only the invariant skeleton: definitional edges and role-symmetric relations that survive every admissible update. These edges are never created or destroyed by dynamics; they are the fixed frame of the engine.
- **I (Interaction)** adds the operational couplings and transverse channels. These are the live relational paths that can carry residual flux but remain reversible until a release decision is made.
- **D (Dynamics)** completes the paths: it includes the inferred edges that appear only when residual energy is allowed to leave. D is the only layer in which release trajectories exist.

A full SID closure is the moment when the three layers again coincide with the original graph after a complete relational circuit. On the I6 that circuit is the 4-stroke cycle. Intake opens the structural edges (S), compression and the early power phase populate the interaction channels (I), and the power/exhaust stroke writes the dynamic release edges (D). When exhaust finishes, every temporary edge has either been absorbed back into the skeleton or has been released and cleared; the nesting returns to \(S \subseteq I \subseteq D \subseteq G\) and the relational state is again identical to the state at the previous top-dead-center. That identity is the \(720^\circ\) return.

The quad (Intake → Compression → Power → Exhaust) is therefore the minimal set of relational moves that realizes one SID closure. The six cylinders do not each perform an independent closure; they phase-lock their local SID slices so that the global residual pairs close together, keeping the entire graph inside the nested inclusion at every \(120^\circ\) mark.

## MFE Momentum-Flux

The Momentum-Flux Engine is the dynamic layer that lives on the SID geometry and converts residual relational structure into directed momentum. It does not postulate a background field; flux is generated only from the residual that remains after structural projection.

The residual is the orthogonal complement

$$
r = (I - P_S)v
$$

Inside the MFE this residual is the sole carrier of free relational energy. Two operators act on it:

- The skew operator \(J\) (\(J^* = -J\)) transports the residual without changing its energy. On the I6 this is the inertial circulation of the crank: residual pairs are moved at the fixed \(120^\circ\) schedule while their total residual intensity stays constant.
- The positive damping operator \(R\) is the only channel that can remove residual energy. It remains closed until the Q-gate opens. When open, \(R\) dissipates residual energy at a rate proportional to the local residual intensity, converting it into directed MFE flux that leaves the local SID slice as the power stroke.

In the discrete engine the MFE step is the composition

$$
E \xrightarrow{\Gamma} E' \xrightarrow{Q} E''
$$

\(\Gamma\) accumulates residual flux according to the current SID connectivity and the PED weights; \(Q\) then decides whether that accumulated residual may be released. The continuous idealization of the same process is the generator

$$
\frac{dv}{dt} = -R v + \omega \cdot g(v) \cdot J v
$$

where the first term is the Q-gated dissipation and the second term is the energy-neutral skew transport. Spectral features of this generator (including an exceptional point) distinguish the overdamped release regime from the oscillatory residual circulation that keeps the crank balanced.

On the I6 the six carriers therefore never “push” continuously. Each MFE cycle prepares residual momentum via \(J\), holds it undissipated until the \(120^\circ\) mark, and releases it as directed flux only when the Q-gate returns \(Q_{\mathrm{OK}}\). The staggered firing order is exactly the sequence of residual pairs whose MFE flux remains orthogonal, so that global residual energy stays non-increasing while local power strokes are delivered.

## Q-Gate Admissibility

(The three conditions and the projection logic are unchanged.)

In the I6 this means a cylinder may not fire until its residual pair satisfies the three conditions above; the staggered order is exactly the sequence of Q-admissible releases.

## Firing Geometry

Six carriers release residual momentum-flux every \(120^\circ\):

$$
\frac{720^\circ}{6} = 120^\circ, \qquad 6 \times 120^\circ = 720^\circ
$$

Firing is not sequential. It is staggered so residual pairs balance. One common inline-6 order:

```
1 – 5 – 3 – 6 – 2 – 4
```

Every firing is an orthogonal pairing across the residual complement. The structural projectors \(P_S\) hold the invariant skeleton while MFE flux moves under Q-gate control.

## PED Triad per Cylinder

(Unchanged — still one PED triad per carrier.)

Because each cylinder’s PED triad is phase-locked to the global \(120^\circ\) schedule, the six local engines fire as orthogonal residual pairs, keeping the global residual energy non-increasing.

## Cycle

The cycle begins with a single carrier and its local PED triad. That one triad already contains the full SID nesting in miniature.

The I6 is the relational product of six such triads, phase-locked so that their residual pairs fire exactly \(120^\circ\) apart. Each local MFE prepares its residual via skew transport, holds it undissipated, and presents it to its middle hinge. Only when that hinge returns \(Q_{\mathrm{OK}}\) does the residual leave as directed flux.

After six such Q-gated releases the directed graph has traversed the residual polarities. Every temporary interaction edge has either been absorbed back into \(S\) or cleared through \(D\). The nesting \(S \subseteq I \subseteq D \subseteq G\) is restored exactly, the residual vector is zero, and the relational state is identical to the state at the previous top-dead-center. That identity is the \(720^\circ\) SID return.

You start with one carrier. One PED triad.

Then six of them, each releasing residual momentum-flux every \(120^\circ\) only after its middle hinge has returned explicit Q-gate admissibility.

The whole RDG turns twice and comes back to zero.

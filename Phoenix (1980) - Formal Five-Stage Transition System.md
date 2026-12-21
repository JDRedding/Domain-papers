# Phoenix (1980) - Formal Five-Stage Transition System
**Artifact:** *Phoenix* (1980 arcade game)   
**Formal classification:** Guarded, parameterized labeled transition system with cyclic finite-state control and internal combat dynamics.

The formal reconstruction preserves the artifact's relational skeleton while keeping mathematical interpretationom historical authorship. Its central structure is a finite recurrent stage topology coupled to nonperiodic global state evolution. 

## Reconstruction

The recovered structure supports a finite cyclic stage graph coupled to an evolving parameterized combat system.

**Recovered directly modeled**
- Five sequential stages.
- Stage-dependent enemy structures.
- Cardinality-based progression in stages 1–4.
- Pilot-dependent mothership termination.
- Regenerating wing components.
- Temporary force-field protection.
- Cycle repetition with increased difficulty.
- Terminal life depletion.

The distinction is:

$$
\text{Finite Stage Cycle}\neq\text{Periodic Complete State}
$$

The complete system contains discrete stage transitions, continuous or discrete movement, timed protection, local regeneration, life depletion, and parameter evolution. The five-stage structure is therefore best represented as a guarded transition system with stage-dependent internal dynamics, rather than as an isolated five-state automaton.

## 1. Scope and Classification

This reconstruction formalizes the five-stage gameplay sequence while preserving the distinction between observed mechanics, relational invariants, and modern mathematical interpretation. It does not attribute mathematical intent to the original developers.

The model separates:
1. **Stage topology:** Five sequential stages with a return transition.
2. **Local dynamics:** Combat, movement, damage, regeneration, and protection.
3. **Global evolution:** Completed cycles update difficulty and cycle count.
4. **Termination:** Depletion of player lives ends the active game.

## 2. Mathematical Fundamentals

### 2.1 Typed State Space

Define the labeled transition system:

$$
\mathcal{P}=(X,U,L,\rightarrow,X_0,\mathcal{F})
$$

where:

- $X$: Complete state space.
- $U$: Player action space.
- $L$: Transition-label space.
- $\rightarrow\subseteq X\times L\times X$: Transition relation.
- $X_0\subseteq X$: Initial states.
- $\mathcal{F}\subseteq X$: Terminal game-over states.

A nonterminal state is:

$$
x=(s,c,\lambda,E,p,\ell,q,\tau)
$$

### 2.2 Types and Variables

| Symbol | Type | Definition |
|---|---|---|
| $s$ | $\{1,2,3,4,5\}$ | Current stage |
| $c$ | $\mathbb{N}_0$ | Completed cycles |
| $\lambda$ | $\Lambda$ | Difficulty parameter or vector |
| $E$ | $\mathcal{E}_s$ | Stage-dependent enemy configuration |
| $p$ | $[x_{\min},x_{\max}]$ | Horizontal player position |
| $\ell$ | $\mathbb{N}_0$ | Remaining player lives |
| $q$ | $\mathcal{Q}$ | Force-field state |
| $\tau$ | $\mathcal{T}_s$ | Timers, projectiles, and auxiliary combat state |
| $u$ | $U$ | Player action |
| $\Delta t$ | $\mathbb{R}_{>0}$ | Simulation time increment |
| $g$ | $\Lambda\rightarrow\Lambda$ | Difficulty-update function |
| $G_s$ | $X_s\rightarrow\mathbb{B}$ | Stage-completion predicate |
| $R_s$ | $X_s\rightharpoonup X_{s'}$ | Partial stage-reset map |
| $N_s$ | $\mathcal{E}_s\rightarrow\mathbb{N}_0$ | Surviving principal-enemy count |
| $h_{\mathrm{pilot}}$ | $\mathbb{N}_0$ | Pilot survival or health variable |

Here $\mathbb{N}_0=\{0,1,2,\ldots\}$, $\mathbb{B}=\{\mathrm{false},\mathrm{true}\}$, and $\rightharpoonup$ denotes a partial function.

The stage-specific spaces are:

$$
X_s=\{s\}\times\mathbb{N}_0\times\Lambda\times\mathcal{E}_s\times[x_{\min},x_{\max}]\times\mathbb{N}_0\times\mathcal{Q}\times\mathcal{T}_s
$$

$$
X=\left(\bigsqcup_{s=1}^{5}X_s\right)\sqcup\{\mathrm{GAME\_OVER}\}
$$

The disjoint union preserves stage-dependent entity and timer types.

### 2.3 Initial Conditions

$$
X_0=\{(1,0,\lambda_0,E_0,p_0,\ell_0,q_0,\tau_0)\}
$$

with:

$$
E_0={Init}_E(1,\lambda_0)
$$

$$
p_0\in[x_{\min},x_{\max}],\qquad \ell_0>0
$$

The initial shield state $q_0$, timer state $\tau_0$, difficulty $\lambda_0$, and life count $\ell_0$ are implementation parameters.

## 3. Five-Stage Structure

| Stage | Principal entities | Completion condition |
|---|---|---|
| 1 | Small-bird formation | $N_1(E)=0$ |
| 2 | Small-bird formation | $N_2(E)=0$ |
| 3 | Large regenerating birds | $N_3(E)=0$ |
| 4 | Large regenerating birds | $N_4(E)=0$ |
| 5 | Nested mothership | $h_{\mathrm{pilot}}=0$ |

The principal stage topology is:

```text
S1 -> S2 -> S3 -> S4 -> S5
^                         |
|____ cycle update _______|
```

Stage 5 terminates upon destruction of the central pilot, rather than necessarily requiring destruction of every peripheral entity or barrier component.

## 4. Guarded Stage Transitions

Define completion guards:

$$
G_s(x)=
\begin{cases}
[N_s(E)=0],&s\in\{1,2,3,4\}\\
[h_{\mathrm{pilot}}=0],&s=5
\end{cases}
$$

where $[P]$ denotes the Boolean truth value of proposition $P$.

The abstract stage transition is:

$$
T(s,c,\lambda)=
\begin{cases}
(s+1,c,\lambda),&1\leq s<5\\
(1,c+1,g(\lambda)),&s=5
\end{cases}
$$

This map is applied only when $G_s(x)$ holds and $\ell>0$.

The complete reset operation is:

$$
x\xrightarrow{\mathrm{clear}_s}R_s(x)
\iff G_s(x)\land\ell>0
$$

with:

$$
s'=
\begin{cases}
s+1,&s<5\\
1,&s=5
\end{cases}
$$

$$
c'=c+[s=5]
$$

$$
\lambda'=
\begin{cases}
\lambda,&s<5\\
g(\lambda),&s=5
\end{cases}
$$

$$
E'={Init}_E(s',\lambda')
$$

The reset map also assigns $(p',\ell',q',\tau')$ according to the game's reset rules. Their exact behavior is not established by the supplied artifact.

## 5. Internal Combat Dynamics

Between stage completions, the system evolves through:

$$
x\xrightarrow{(u,\Delta t)}x'
$$

or equivalently through an abstract combat relation:

$$
x'\in{CombatStep}(x,u,\Delta t)
$$

This relation represents:
- Horizontal player movement.
- Upward projectile propagation.
- Enemy trajectories, attacks, and collisions.
- Enemy damage and destruction.
- Wing detachment and regeneration.
- Force-field activation, expiration, and cooldown.
- Player damage, life depletion, and any associated recovery state.

### 5.1 Horizontal Player Constraint

$$
p(t)\in[x_{\min},x_{\max}]
$$

The player's vertical coordinate remains fixed at the defensive boundary:

$$
y_p(t)=y_{\min}
$$

### 5.2 Projectile Propagation

For an active upward projectile $j$:

$$
\dot{y}_j(t)=v_j,\qquad v_j>0
$$

Here $v_j$ is the upward speed under a coordinate convention in which positive $y$ points upward. Projectile removal, collisions, and spawning belong to ${CombatStep}$.

### 5.3 Wing Regeneration

Let $H$ be the component graph of a large bird, $D_w$ a wing-damage operation, and $R_w$ a recovery operation.

An idealized recovery condition is:

$$
R_w(D_w(H))\cong H
$$

where $\cong$ denotes graph isomorphism.

This condition applies only when regeneration completes and the principal entity survives. It does not assert instantaneous recovery.

### 5.4 Force-Field Domain

Let $B_r(p(t))$ denote a protective neighborhood around the player and $I_{\mathrm{active}}$ the activation interval.

$$
F(t)=
\begin{cases}
B_r(p(t)),&t\in I_{\mathrm{active}}\\
\varnothing,&t\notin I_{\mathrm{active}}
\end{cases}
$$

The shield state $q$ tracks availability, activation, and cooldown.

The field is modeled as a time-dependent protective domain, not automatically as a mathematical closure operator.

## 6. Termination and Priority

The terminal condition is:

$$
\ell=0\implies x\rightarrow\mathrm{GAME\_OVER}
$$

$$
\mathcal{F}=\{\mathrm{GAME\_OVER}\}
$$

Terminal states have no outgoing gameplay transitions.

For this reconstruction, terminal resolution takes priority over stage advancement if both conditions are detected simultaneously. This is a modeling convention requiring gameplay verification.

## 7. Cycle Composition

Let $T_s$ denote the successful macro-transition from stage $s$ to its successor.

One complete cycle is:

$$
C=T_5\circ T_4\circ T_3\circ T_2\circ T_1
$$

At the projected stage-control level:

$$
C(1,c,\lambda)=(1,c+1,g(\lambda))
$$

After $n$ successful cycles:

$$
C^n(1,c_0,\lambda_0)=(1,c_0+n,g^n(\lambda_0))
$$

where $g^n$ denotes $n$-fold function composition and $g^0$ is the identity.

For an illustrative additive difficulty update:

$$
g(\lambda)=\lambda+\delta,\qquad\delta>0
$$

therefore:

$$
\lambda_n=\lambda_0+n\delta
$$

This linear update is an assumption, not a recovered implementation rule.

More generally, difficulty may be vector-valued:

$$
\lambda=(\lambda_{\mathrm{speed}},\lambda_{\mathrm{density}},\lambda_{\mathrm{attack}},\ldots)
$$

and evolve nonlinearly:

$$
\lambda_{n+1}=g(\lambda_n)
$$

## 8. Structural Invariants and Properties

### 8.1 Stage Membership

$$
s\in\{1,2,3,4,5\}
$$

for every nonterminal state.

### 8.2 Stage Order

Successful stage completions follow:

$$
1\rightarrow2\rightarrow3\rightarrow4\rightarrow5\rightarrow1
$$

### 8.3 Cycle Monotonicity

$$
c_{t+1}\geq c_t
$$

Cycle count increases only upon successful completion of stage 5.

### 8.4 Difficulty Monotonicity

If the difficulty space has a partial order $\preceq$ and $g$ is inflationary:

$$
\lambda\preceq g(\lambda)
$$

then:

$$
\lambda_n\preceq\lambda_{n+1}
$$

This property is conditional on the selected difficulty ordering and update function.

### 8.5 Player Constraint

$$
p(t)\in[x_{\min},x_{\max}]
$$

for every active player state.

### 8.6 Stage Recurrence

Let $\pi_s$ project the stage coordinate.

For every successfully completed full cycle:

$$
\pi_s(C(x))=1
$$

where $x$ begins at stage 1 and $C$ denotes the projected macro-cycle.

### 8.7 Augmented-State Nonperiodicity

Because the cycle count strictly increases:

$$
C^n(x)\neq x,\qquad n>0
$$

for successful cycles when $c$ remains part of the state.

Thus, stage topology is periodic while the augmented cycle state is nonperiodic.

### 8.8 Conditional Progress

Stage progression requires successful satisfaction of the corresponding guard.

An infinite successful run may contain infinitely many cycles, but such a run is not guaranteed because life depletion can terminate gameplay.

## 9. Compact Executable Specification

```text
SYSTEM Phoenix5

TYPES:
  Stage       = {1,2,3,4,5}
  Cycle       = Nat0
  Difficulty  = Lambda
  EnemyState  = E[Stage]
  Position    = [xmin,xmax]
  Lives       = Nat0
  Shield      = Q
  Timers      = Tau[Stage]
  Action      = U

STATE:
  x = (s,c,lambda,E,p,lives,shield,timers)

INITIAL:
  s = 1
  c = 0
  lambda = lambda0
  E = Init_E(1,lambda0)
  lives = lives0 > 0

GUARDS:
  G1 = (N1(E) == 0)
  G2 = (N2(E) == 0)
  G3 = (N3(E) == 0)
  G4 = (N4(E) == 0)
  G5 = (pilot_health == 0)

STEP:
  if lives == 0:
      return GAME_OVER

  if G[s\]:
      next_s = s + 1 if s < 5 else 1
      next_c = c + 1 if s == 5 else c
      next_lambda = g(lambda) if s == 5 else lambda
      next_E = Init_E(next_s,next_lambda)
      return Reset(next_s,next_c,next_lambda,next_E,x)

  return CombatStep(x,action,dt)

CYCLE:
  C = T5 o T4 o T3 o T2 o T1

  C^n(1,c0,lambda0)
    = (1,c0+n,g^n(lambda0))

SAFETY:
  s in Stage
  c >= 0
  lives >= 0
  xmin <= p <= xmax
  GAME_OVER is terminal

ASSUMPTIONS:
  Successful stage completion advances exactly one stage.
  Stage 5 completion increments the cycle count.
  Difficulty updates occur at cycle boundaries.
  Reset behavior and simultaneous-event priority
  require independent gameplay verification.
```

## Future Work
- Exact enemy movement equations.
- Projectile speeds and collision geometry.
- Wing regeneration timing.
- Shield duration and cooldown values.
- Difficulty-update function $g$.
- Stage initialization and reset behavior.
- Simultaneous collision/completion priority.
- Historical implementation details.

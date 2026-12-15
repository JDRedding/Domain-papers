# Proximity IR Sensor Circuit
## Condensed LED lattice
The proximity IR sensor illustrates the transformation of continuous physical relations into discrete observable structures.

$$
\boxed{\Omega_{\mathrm{prox}}=Q\{E\rightarrow I_r(d)\rightarrow A\rightarrow D(L)\}}
$$

Its LED lattice is an observable projection of reflected intensity, while distance remains a conditional geometric inference. The essential distinction is between the underlying physical interaction, its electrical transformation, and its finite observable representation. The circuit therefore distinguishes:

1. **Physical relation:** IR emission, reflection, and reception.
2. **Signal dynamics:** Electrical conversion and amplification.
3. **Admissibility:** Detection criteria and threshold conditions.
4. **Observable structure:** Discrete LED states.
5. **Geometric inference:** Conditional interpretation of signal strength as proximity.

### Introduction
The proximity IR sensor is a finite relational system that transforms reflected infrared intensity into discrete observable states through emission, reflection, reception, amplification, thresholding, and projection.

Physical interaction: ${E} \rightarrow {O} \rightarrow {R}$

Signal transformation: ${R} \rightarrow {A} \rightarrow {D}$

Observable projection: ${D} \rightarrow {L}$

The LED lattice represents the measured interaction, not the interaction itself. Distance is inferred conditionally from reflected signal strength rather than measured directly.

The proposed relational representation is:

$$
\Omega_{\mathrm{prox}}=Q\{E\rightarrow I_r(d)\rightarrow A\rightarrow D(L)\}
$$

Subject to:

$$
I_r(d)\approx\frac{K\Phi\rho\cos\theta}{d^2}
$$

$$
\kappa=G_A I_r(d)
$$

$$
Q(\kappa-\sigma)>0
$$

$$
L_i=\mathbf{1}[\kappa\geq T_i]
$$

$$
n_{\mathrm{LED}}=\sum_{i=1}^{N}L_i
$$

The circuit illustrates how continuous physical interactions generate discrete observable structures through amplification, thresholding, and projection.

### 1. Types and Variables

- $E$: IR emitter.
- $O$: Reflecting object.
- $R$: IR receiver (photodiode or phototransistor).
- $A$: BC547 transistor amplification stage.
- $D$: LM3914 LED bar-graph driver.
- $L_i\in\{0,1\}$: State of LED $i$.
- $N\in\mathbb{N}^{+}$: Number of LEDs.
- $d\in\mathbb{R}^{+}$: Object-to-sensor distance.
- $\Phi\geq0$: Emitted IR flux.
- $I_r\geq0$: Received reflected intensity.
- $\rho\in[0,1]$: Effective surface reflectance.
- $\theta$: Incidence angle.
- $K\geq0$: Effective optical geometry and receiver factor.
- $G_A$: Effective signal gain.
- $V=9\,\mathrm{V}$: Nominal supply voltage.
- $\kappa$: Amplified sensor signal.
- $\sigma$: Ambient interference and effective noise contribution.
- $T_i$: Detection threshold for LED $i$.
- $T_{\min}$: Minimum detection threshold.
- $Q$: Admissibility or quality criterion.
- $\Psi$: System state.
- $\Omega_{\mathrm{prox}}$: Observable proximity structure.
- $H$: Detection region.
- $t\in\mathbb{R}$: Time.

### 2. Physical Construction

$$
E\rightarrow O\rightarrow R\rightarrow A\rightarrow D\rightarrow L
$$

Emission -> Reflection -> Reception -> Amplification -> Thresholding -> LED Projection

The IR emitter illuminates an object. Reflected radiation reaches the receiver, producing an electrical response that is amplified and converted into discrete LED states.

### 3. Core State and Reflection

$$
\Psi=\{E,R(O,d),A,D(L)\}
$$

Approximate reflection model:

$$
I_r(d)=\frac{K\Phi\rho\cos\theta}{d^2}
$$

The inverse-square dependence is an idealization. Actual received intensity depends on emitter and receiver geometry, optical path, surface reflectance, orientation, and detector sensitivity.

The effective factor $K$ absorbs geometric and receiver-dependent effects not explicitly modeled.

### 4. Coherence and Detection

Idealized amplification:

$$
\kappa=G_A I_r(d)
$$

Environmental interference:

$$
\sigma=\sigma_{\mathrm{ambient}}+\sigma_{\mathrm{leakage}}+\sigma_{\mathrm{noise}}
$$

Simplified detection condition:

$$
\kappa>\sigma
$$

Generalized admissibility condition:

$$
Q(\kappa-\sigma)>0
$$

Here, $Q:\mathbb{R}\rightarrow\mathbb{R}$ represents a selected detection-quality function. Its precise form must be specified for implementation.

Detection occurs when the measured signal satisfies the chosen admissibility criterion.

### 5. Discrete Projection

The driver maps a continuous electrical signal into a finite set of LED states:

$$
D:\mathbb{R}\rightarrow\{0,1\}^{N}
$$

For ordered thresholds:

$$
T_1\leq T_2\leq\cdots\leq T_N
$$

The idealized bar-mode response is:

$$
L_i=
\begin{cases}
1, & \kappa \geq T_i\\
0, & \kappa < T_i
\end{cases}
$$

Total illuminated LEDs:

$$
n_{\mathrm{LED}}=\sum_{i=1}^{N}L_i
$$

Under fixed reflectance, orientation, illumination, and geometry:

$$
d\downarrow\Rightarrow I_r\uparrow\Rightarrow\kappa\uparrow\Rightarrow n_{\mathrm{LED}}\uparrow
$$

This monotonic relation applies to the idealized bar-mode configuration. Dot-mode operation produces a different LED response.

The LED count represents reflected signal strength, not necessarily absolute distance.

### 6. Geometry and Dynamics

The detection horizon defines the region of admissible objects:

$$
H=\{O:\kappa(O)\geq T_{\min}\}
$$

The detection region depends on optical geometry, reflectance, orientation, and environmental conditions. It need not be circular or radially symmetric.

For a moving object:

$$
d=d(t)
$$

$$
I_r(t)=I_r(d(t))
$$

$$
\kappa(t)=G_A I_r(t)
$$

$$
L_i(t)=\mathbf{1}[\kappa(t)\geq T_i]
$$

Assuming constant $K,\Phi,\rho,\theta$:

$$
\frac{dI_r}{dt}=-\frac{2K\Phi\rho\cos\theta}{d^3}\frac{dd}{dt}
$$

Thus, the observed LED configuration evolves with the changing optical relation between object and sensor.

### 7. Number Archaeology

Nominal supply:

$$
V=9\,\mathrm{V},\qquad 9=3^2
$$

Visible resistor values:

- $1\,\mathrm{k}\Omega$
- $220\,\Omega$
- $10\,\mathrm{k}\Omega$
- $220\,\Omega$

Component identifiers:

- BC547: Transistor.
- LM3914: LED display driver.
- $N$: Number of installed LEDs, with up to ten outputs per LM3914.

The numerical values identify electrical parameters, component classifications, and discrete output structure. Numerical symbolism remains separate from demonstrated circuit functionality.

### 8. SID Decomposition

The SID decomposition represents the circuit's relational structure rather than independently deriving its electrical behavior.

**S: Source and Invariants**

$$
S=\{E,\Phi,V\}
$$

Defines the source distinction, emitted flux, and nominal supply condition.

**I: Interaction and Propagation**

$$
I=\{R(O,d),I_r(d),A,G_A\}
$$

Defines optical reflection, reception, signal coupling, and amplification.

**D: Dynamics, Admissibility, and Projection**

$$
D=\{Q,T_i,D(L)\}
$$

Defines detection criteria, threshold transitions, and discrete observable states.

Component correspondence:

- IR emitter -> Source distinction.
- Reflecting object -> Relational interaction.
- IR receiver -> Signal reception.
- BC547 -> Signal amplification.
- LM3914 -> Continuous-to-discrete mapping.
- LED lattice -> Observable projection.
- Distance -> Geometric control parameter.
- Ambient IR -> Environmental interference.
- Q -> Detection admissibility.

### 9. Relational Interpretation

The physical interaction precedes its electrical and visual representations:

$$
\text{Interaction}\rightarrow\text{Signal}\rightarrow\text{Threshold}\rightarrow\text{Projection}
$$

The observed LED configuration is a finite projection of an underlying continuous optical interaction. The inferred distance depends on the admissibility of the signal and the stability of the assumed optical conditions.

### External Articles and References

- [Texas Instruments LM3914 Datasheet](https://www.ti.com/lit/ds/symlink/lm3914.pdf)
- [BC547 Transistor Pinout and Specifications](https://www.rs-online.com/designspark/basics-of-bc547)

## Appendix: Circuit Layout, Pinouts, and Fundamentals
### Circuit Overview

The proximity IR sensor converts reflected infrared intensity into discrete LED states using an IR emitter, phototransistor receiver, BC547 amplifier, and LM3914 bar-graph driver.

```text
IR EMITTER -> OBJECT -> IR RECEIVER
                            |
                            v
                       BC547 NPN
                            |
                            v
                       LM3914 IC
                            |
                            v
                      LED1..LED10
```

The LED display represents reflected signal strength, not directly measured distance.

### Circuit Layout

Proposed 9 V circuit topology:

```text
                         +9V
                          |
          +---------------+----------------+
          |               |                |
       R_IR 220R       R_C 10k         LM3914
          |               |           Pin 3 (V+)
       IR LED             +---- V_C ------+
          |               |               |
         GND              C               |
                        BC547             |
                          B               |
                          E               |
                          |               |
                         GND              |
                                          |
+9V                                       |
 |                                        |
IR PHOTOTRANSISTOR                        |
 |                                        |
 +---- R_B 10k ---- BC547 BASE            |
 |                                        |
R_PD 10k                                  |
 |                                        |
GND                                       |
                                          |
V_C -> Signal conditioning -> LM3914 Pin 5
                                          |
                                     LED1..LED10
```

The diagram is a proposed topology, not a verified reconstruction of the original circuit. Signal conditioning must scale the transistor output to the LM3914 reference range. The collector voltage may decrease with increasing reflected IR.

### LM3914 Pinout

DIP-18 package, top view, notch upward:

```text
                LM3914
             +----------+
     LED1  1 |o        | 18 LED2
     GND   2 |         | 17 LED3
     V+    3 |         | 16 LED4
     RLO   4 |         | 15 LED5
     SIG   5 |         | 14 LED6
     RHI   6 |         | 13 LED7
     REFOUT7 |         | 12 LED8
     REFADJ8 |         | 11 LED9
     MODE  9 |         | 10 LED10
             +----------+
```

Basic configuration:

```text
Pin 2  -> GND
Pin 3  -> +9V
Pin 4  -> GND
Pin 5  -> Conditioned sensor voltage
Pin 6  -> Pin 7
Pin 7  -> R_SET 1.2k -> Pin 8
Pin 8  -> GND
Pin 9  -> +9V (bar mode)

Pin 1  -> LED1 cathode
Pin 18 -> LED2 cathode
Pin 17 -> LED3 cathode
Pin 16 -> LED4 cathode
Pin 15 -> LED5 cathode
Pin 14 -> LED6 cathode
Pin 13 -> LED7 cathode
Pin 12 -> LED8 cathode
Pin 11 -> LED9 cathode
Pin 10 -> LED10 cathode

All LED anodes -> +9V
```

The LM3914 provides ten current-regulated LED outputs.

- Bar mode: Pin 9 connected to V+.
- Dot mode: Pin 9 left open.
- Reference voltage: Approximately 1.25 V in the illustrated configuration.
- LED current: Approximately 12.5 V/R_SET, with R_SET in ohms and current in amperes.

For R_SET = 1.2 kOhm:

$$
I_{\mathrm{LED}}\approx\frac{12.5}{1200}=10.4\,\mathrm{mA}
$$

### BC547 Pinout

TO-92 package, flat face forward, leads downward:

```text
          BC547
       +---------+
       |         |
       |  BC547  |
       +---------+
         | | |
         C B E
         1 2 3
```

- C: Collector.
- B: Base.
- E: Emitter.
- Type: NPN bipolar junction transistor.
- Function: Signal amplification or switching.

Verify the pin arrangement against the specific manufacturer's datasheet.

### LED Connections

```text
                 +9V
                  |
       +----------+----------+
       |          |          |
      LED1       LED2      LED10
       |          |          |
     Pin 1      Pin 18     Pin 10
       |          |          |
       v          v          v
       LM3914 CURRENT-SINK OUTPUTS
```

Each LED anode connects to +9 V. Each cathode connects to its corresponding LM3914 output. Outputs remain electrically separate.

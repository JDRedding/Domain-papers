# Electrician's Toolkit
## Tools, Formulas, and Mathematical Fundamentals

Electrical tools operate through shared physical principles rather than independent mathematical laws.

Their functions arise from combinations of:

1. Electrical potential and current.
2. Electromagnetic interactions.
3. Mechanical force and torque.
4. Geometric dimensions and constraints.
5. Material properties and resistance.
6. Energy storage, transfer, and conversion.
7. Temporal dynamics and operating conditions.

The central electromechanical relationship is:

$$
\boxed{\tau\omega=\eta VI}
$$

This connects electrical input power, mechanical output power, and conversion efficiency within a common mathematical representation.

## 1. Tool Inventory

| Type | Tool | Function | Formula |
|---|---|---|---|
| Mechanical | Long-nose pliers | Grip/bend wires | $F_o=F_iL_i/L_o$ |
| Measurement | Tape measure | Measure cable runs | $L=\sum_i L_i$ |
| Mechanical | Combination pliers | Grip/cut/twist | $\tau=FL$ |
| Electromagnetic | Voltage detector | Detect AC fields | $i_C=C\,dV/dt$ |
| Electromechanical | Impact driver | Drive fasteners | $\tau_{\mathrm{net}}=I_r\alpha$ |
| Mechanical | Driver bit/adapter | Transmit torque | $P_m=\tau\omega$ |
| Mechanical | Long-nose gripping pliers | Position conductors | $M=FL$ |
| Mechanical | Diagonal cutters | Cut conductors | $F_o=F_iL_i/L_o$ |
| Geometric | Cable stripper | Remove insulation | $A=\pi d^2/4$ |
| Mechanical | Terminal screwdriver | Fasten terminals | $\tau=Fr$ |
| Electromechanical | Cordless drill | Drill/fasten | $P_m=\tau\omega$ |
| Mechanical | Electrician's knife | Cut cable sheathing | $\sigma=F/A$ |
| Mechanical | Adjustable pliers | Grip fittings | $F_o/F_i=L_i/L_o$ |
| Geometric | Automatic wire stripper | Strip insulation | $A_c=\pi d^2/4$ |
| Mechanical | Insulated screwdrivers (4) | Fasten terminals | $\tau=Fr$ |
| Electrical | Cordless batteries | Store energy | $E_{\mathrm{nom}}=V_{\mathrm{nom}}Q_b$ |

Tool identifications are based on visible features. Exact models, insulation ratings, and some accessory functions are unverified. Formulas describe relevant physical principles rather than unique tool specifications.

Mathematical Classification

- **Electrical:** $V,I,R,P,E$
- **Mechanical:** $F,\tau,\omega,\alpha$
- **Geometric:** $L,A,d,r$
- **Electromagnetic:** $C,q,i_C$
- **Energetic:** $P_e,P_m,P_{\mathrm{loss}},\eta$
- **Temporal:** $t,d/dt$

Assumptions and Limitations

1. Ohm's law assumes ohmic behavior under suitable conditions.
2. $P=VI$ represents DC power; sinusoidal AC real power requires the power factor.
3. Conductor resistance assumes uniform cross-section and resistivity.
4. Voltage-drop equations assume equal outgoing and return conductor lengths.
5. Lever equations neglect friction, deformation, and other losses.
6. Rotational power describes torque and angular velocity at the same mechanical interface.
7. Battery energy is nominal; usable energy depends on operating conditions.
8. Capacitive detection equations do not fully describe a voltage detector's circuitry.
9. A non-contact voltage detector cannot independently establish a de-energized condition.
10. Insulated handle appearance does not establish a certified voltage rating.

## 2. Electrical Fundamentals

### Ohm's Law

$$
V=IR
$$

$$
I=\frac{V}{R},\qquad R=\frac{V}{I}
$$

### Electrical Power

For DC circuits:

$$
P=VI=I^2R=\frac{V^2}{R}
$$

For sinusoidal AC circuits:

$$
P=V_{\mathrm{rms}}I_{\mathrm{rms}}\cos\phi
$$

### Conductor Resistance

$$
R=\rho\frac{L}{A}
$$

$$
A=\frac{\pi d^2}{4}
$$

$$
R=\frac{4\rho L}{\pi d^2}
$$

### Voltage Drop

For a two-conductor DC circuit with identical conductors:

$$
\Delta V=2IR_c=\frac{2\rho LI}{A}
$$

Here, $R_c$ is the resistance of one conductor and $L$ is its one-way length.

### Electrical Energy

$$
E=Pt
$$

For constant DC voltage and current:

$$
E=VIt
$$

Nominal battery energy:

$$
E_{\mathrm{nom}}=V_{\mathrm{nom}}Q_b
$$

Using volts and ampere-hours gives watt-hours.

## 3. Mechanical Fundamentals

### Torque

$$
\tau=FL
$$

Here, $L$ is the perpendicular lever arm.

### Ideal Lever

$$
F_o=F_i\frac{L_i}{L_o}
$$

### Rotational Power

$$
P_m=\tau\omega
$$

### Angular Velocity

$$
\omega=\frac{2\pi N}{60}
$$

### Rotational Dynamics

$$
\tau_{\mathrm{net}}=I_r\alpha
$$

### Mechanical Stress

$$
\sigma=\frac{F}{A}
$$

## 4. Electromagnetic Fundamentals

### Capacitive Displacement Current

For constant capacitance:

$$
i_C=C\frac{dV}{dt}
$$

### Capacitive Charge

$$
q=CV
$$

### Capacitive Energy

$$
E_C=\frac{1}{2}CV^2
$$

These equations provide a simplified model of capacitive coupling relevant to non-contact voltage detection.

## 5. Electromechanical Conversion

Electrical input:

$$
P_e=VI
$$

Mechanical output:

$$
P_m=\tau\omega
$$

Conversion efficiency:

$$
\eta=\frac{P_m}{P_e}
$$

Unified relationship:

$$
\boxed{\tau\omega=\eta VI}
$$

Ideal conversion:

$$
\eta=1\implies\tau\omega=VI
$$

Power loss:

$$
P_{\mathrm{loss}}=P_e-P_m
$$

## 6. Types, Variables, and Units

### Electrical

| Symbol | Type | Unit |
|---|---|---|
| $V$ | Voltage | V |
| $I$ | Current | A |
| $R$ | Resistance | $\Omega$ |
| $P$ | Electrical power | W |
| $E$ | Energy | J |
| $\rho$ | Resistivity | $\Omega\cdot m$ |
| $C$ | Capacitance | F |
| $i_C$ | Capacitive current | A |
| $q$ | Electric charge | C |
| $\phi$ | Phase angle | rad |
| $Q_b$ | Battery capacity | Ah |
| $V_{\mathrm{nom}}$ | Nominal voltage | V |
| $\Delta V$ | Voltage drop | V |

### Mechanical and Geometric

| Symbol | Type | Unit |
|---|---|---|
| $F$ | Force | N |
| $L$ | Length/lever arm | m |
| $A$ | Cross-sectional area | $m^2$ |
| $d$ | Diameter | m |
| $r$ | Radius/lever arm | m |
| $\tau$ | Torque | N·m |
| $M$ | Moment | N·m |
| $P_m$ | Mechanical power | W |
| $\omega$ | Angular velocity | rad/s |
| $\alpha$ | Angular acceleration | rad/s² |
| $I_r$ | Rotational inertia | kg·m² |
| $\sigma$ | Mechanical stress | Pa |
| $N$ | Rotational speed | RPM |

### Energy and Dynamics

| Symbol | Type | Unit |
|---|---|---|
| $t$ | Time | s |
| $\eta$ | Efficiency | Dimensionless |
| $P_e$ | Electrical input power | W |
| $P_{\mathrm{loss}}$ | Power loss | W |
| $E_C$ | Capacitive energy | J |
| $F_i,F_o$ | Input/output force | N |
| $L_i,L_o$ | Input/output lever arm | m |

Subscripts: $i$ = input, $o$ = output, $c$ = conductor, $m$ = mechanical, $e$ = electrical, $\mathrm{nom}$ = nominal, $\mathrm{rms}$ = root mean square.

Operators: $\sum$ = summation, $d/dt$ = time derivative, $\Delta$ = finite difference, $\pi$ = circle constant.

## 7. Fundamental Relationships

- **Electrical:** Voltage → Current → Power
- **Geometric:** Length + Area + Resistivity → Resistance
- **Mechanical:** Force → Torque → Rotation
- **Electromagnetic:** Voltage Variation → Capacitive Coupling → Detection
- **Energetic:** Battery → Electrical Input → Mechanical Output

The electromechanical relationship is:

$$
P_e=VI
$$

$$
P_m=\tau\omega
$$

$$
\eta=\frac{\tau\omega}{VI}
$$

$$
\boxed{P_m=\eta P_e}
$$

# Electric Battery - Improved Electrical Machine
- 621.312 Electric power generation Generator mechanism
- 537.2	Electrostatics, Charge generation and separation
- 537.8	Applications of electricity Applied electrostatic principles
- 621.3	Electrical engineering,	General apparatus
- 621.31 Electric power generation and storage
- 621.35 Batteries and related electrical storage

## Identification
- Patent US93563A: August 10, 1869
- Title: Improved Electrical Machine
- Inventor: H. Julius Smith, Boston, Massachusetts
- Drawing inscription: "Electric Battery" (reported from physical printout; not independently verified)
- Function: Portable frictional electrostatic generator with integrated Leyden-jar condenser.
- Historical purpose: Generate electrical sparks, particularly for ignition applications in damp environments.
- Source: https://patents.google.com/patent/US93563A/en

The patent integrates electrostatic generation, charge collection, dielectric storage, and controlled discharge in a portable apparatus. Vulcanite construction was intended to improve operation in damp environments compared with contemporary glass-based electrical machines.

### Historical Operating Principle

1. Mechanical rotation drives the vulcanite generating plate.
2. Frictional contact produces charge separation.
3. Metallic collectors transfer charge to the condenser's inner electrode.
4. The friction cushions connect to the outer electrodes.
5. Continued rotation increases stored charge and potential difference.
6. The discharge electrodes provide a path for an electrical spark.

The device is an electrostatic generator and capacitor assembly, not an electrochemical battery. Its condenser can store electrical energy but does not independently generate sustained electrical power.

## Construction
- $A$: Vulcanite enclosure
- $B$: Multilayer Leyden-jar condenser
- $C$: Supporting frame plate
- $D$: Rotating vulcanite generating plate
- $E$: Rotating shaft
- $F$: Hand crank
- $G$: Shaft stuffing box
- $H$: Packing screw
- $I$, $K$: Amalgam-coated friction cushions
- $M$: Insulating flap
- $P$: Serrated metallic charge collectors
- $r$: Inner condenser electrode
- $s$, $s'$: Outer condenser electrodes
- $Post_{1}$, $Post_{4}$: Connections to $r$
- $Post_{2}$, $Post_{3}$: Connections to $s$, $s'$
- $V$, $W$: Discharge electrodes
- $X$: Mechanical stop

## Functional Reconstruction
```text
          Mechanical input
                |
            Crank F
                |
           Shaft E
                |
      Rotating plate D
           /       \
    Cushions I,K  Collectors P
           |         |
        Post 3     Post 4
           |         |
       Outer s,s'   Inner r
           \         /
            Condenser B
                 |
          Discharge V,W
```

## Types and Variables

- $C$       : capacitance [F]
- $\varepsilon$: dielectric permittivity [F/m]
- $\varepsilon_0$: vacuum permittivity [F/m]
- $\varepsilon_r$: relative permittivity [dimensionless]
- $A$      : effective electrode overlap area [m^2]
- $d$       : dielectric thickness [m]
- $N$       : number of active capacitor gaps [1]
- $q$      : stored charge [C]
- $V$       : potential difference [V]
- $I$       : electric current [A]
- $U$       : stored electrostatic energy [J]
- $E$       : electric field magnitude [V/m]
- $\omega$   : angular velocity [rad/s]
- $\tau$     : mechanical torque [N*m]
- $P_{mech}$ : mechanical input power [W]
- $P_{elec}$  : electrical charging power [W]
- $\eta$     : conversion efficiency [1]
- $t $      : time [s]

## Core Fundamentals

### Dielectric Permittivity

$$
\varepsilon=\varepsilon_0\varepsilon_r
$$

### Capacitance
Ideal parallel-plate approximation, neglecting fringing:

$$
C=\frac{\varepsilon A}{d}
$$

For N identical capacitor gaps connected in parallel:

$$
C_{\mathrm{eq}}=N\frac{\varepsilon A}{d}
$$

The patented condenser has three metallic foil layers separated by vulcanite, with the two outer electrodes connected together. This gives two active dielectric gaps:

$$
C_{\mathrm{eq}}=C_1+C_2
$$

$$
C_{\mathrm{eq}}=\frac{\varepsilon_1A_1}{d_1}+\frac{\varepsilon_2A_2}{d_2}
$$

### Charge Storage
$$
q=CV
$$

$$
I=\frac{dq}{dt}
$$

For constant capacitance:

$$
I=C\frac{dV}{dt}
$$

### Electrostatic Energy

$$
U=\frac12 CV^2
$$

$$
U=\frac{q^2}{2C}
$$

$$
U=\frac12 qV
$$

### Electric Field
For a uniform dielectric gap:

$$
E\approx\frac{V}{d}
$$

### Mechanical Input

$$
P_{\mathrm{mech}}=\tau\omega
$$

### Electrical Charging Power

$$
P_{\mathrm{elec}}=VI
$$

### Conversion Efficiency
The idealized inequality assumes mechanical input is the only energy source and accounts for all losses and changes in stored energy. For a charging interval with nonnegative electrical power:

$$
\eta=\frac{P_{\mathrm{elec}}}{P_{\mathrm{mech}}}
$$

$$
0\leq\eta\leq1
$$

### Capacitor Charging
Actual charging depends on rotational speed, charge collection, humidity, leakage, and dielectric properties. For constant capacitance:

$$
V(t)=\frac{1}{C}\int_0^t I(\xi)\,d\xi+V(0)
$$

For constant net charging current:

$$
V(t)=V_0+\frac{I}{C}t
$$

### Dielectric Breakdown
Breakdown depends on electrode geometry, medium, pressure, humidity, and surface conditions. An approximate threshold for a uniform gap is:

$$
V_{\mathrm{bd}}\approx E_{\mathrm{bd}}d
$$

where:

```text
V_bd : breakdown voltage [V]
E_bd : dielectric breakdown field [V/m]
```

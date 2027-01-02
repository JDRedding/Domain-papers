# 621.3 Electrical Engineering

**Dewey Decimal Classification:** 621.3  
**Domain:** 600–699 Technology  
**Division:** 620 Engineering  
**Parent:** 621 Applied Physics  
**Subject:** Electrical Engineering  
**Repository:** JDRedding/Domain-papers

This directory serves as a classified technical reference and research archive for electrical engineering.

Its purpose is to preserve engineering knowledge, connect historical and contemporary technologies, support reproducible mathematical and experimental analysis, and provide a foundation for further investigation into electrical, electromagnetic, electronic, and computational systems.

```text
621.3 Electrical Engineering: Dewey Directory Structure
600–699 Technology/
└── 620 Engineering/
    └── 621 Applied Physics/
        └── 621.3 Electrical Engineering & Related Technologies/
            ├── 621.30 General Works & Historical Treatment/
            ├── 621.31 Electric Power Engineering/
            │   ├── 621.311 Power Generation/
            │   ├── 621.312 Electric Generators & Power Sources/
            │   ├── 621.313 Electric Motors & Machines/
            │   ├── 621.314 Transformers & Power Conversion/
            │   ├── 621.315 Electrical Conductors & Insulation/
            │   ├── 621.316 Electrical Control & Switching/
            │   ├── 621.317 Electrical Measurement/
            │   ├── 621.318 Applied Magnetism/
            │   └── 621.319 Electric Power Transmission & Distribution/
            ├── 621.32 Electric Lighting/
            ├── 621.33 Electric Railways & Traction/
            ├── 621.34 Magnets & Electromagnets/
            ├── 621.35 Batteries & Superconductivity/
            ├── 621.36 Optical Engineering/
            ├── 621.37 Electrical Measurement Instruments/
            ├── 621.38 Electronics & Communications Engineering/
            │   ├── 621.381 Electronics/
            │   │   └── 621.3815 Electronic Circuits/
            │   ├── 621.382 Communications Engineering/
            │   ├── 621.383 Specific Communications Systems/
            │   ├── 621.384 Radio & Radar/
            │   ├── 621.385 Telephony/
            │   ├── 621.386 Telephone Terminal Equipment/
            │   ├── 621.387 Telephone Transmission Equipment/
            │   ├── 621.388 Television/
            │   └── 621.389 Other Communications Systems/
            └── 621.39 Computer Engineering/
```

## Related Domains

- **530 Physics:** Electromagnetism and physical foundations.
- **510 Mathematics:** Mathematical methods and modeling.
- **620 Engineering:** General engineering principles.
- **621 Applied Physics:** Machinery and applied physical systems.
- **621.0 Mechanical Engineering:** Mechanical construction and tolerances.
- **621.39 Computer Engineering:** Digital hardware and computing.
- **670 Manufacturing:** Fabrication, assembly, and industrial processes.

## Overview

Electrical engineering studies the generation, conversion, transmission, distribution, control, measurement, and application of electrical energy and electromagnetic phenomena.

This directory organizes technical references, historical investigations, engineering analyses, mathematical models, component studies, and experimental concepts involving electrical and electronic systems.

Topics range from classical circuit theory and electrical machinery to semiconductors, digital electronics, telecommunications, embedded systems, and computing hardware.

## Classification and Directory Model

| DDC | Subject | Coverage |
|---|---|---|
| 621.3 | Electrical Engineering | General principles, tools, components, and systems |
| 621.31 | Electric Power | Generation, AC systems, three-phase power, electrical machines |
| 621.312 | Power Sources | Batteries, generators, and energy conversion |
| 621.313 | Electrical Machines | Motors, generators, transformers, electrostatic machinery |
| 621.319 | Electrical Distribution | Conductors, cables, insulation, and power distribution |
| 621.3192 | Transmission Systems | Three-phase lines and relational line geometry |
| 621.32 | Electric Lighting | LED technologies and illumination |
| 621.36 | Optical and Sensing Systems | Sensors and optoelectronic applications |
| 621.38 | Electronics | Semiconductor devices, circuits, and electronic systems |
| 621.381 | Electronic Devices | Logic, transistors, memory, instrumentation, embedded systems |
| 621.3815 | Electronic Circuits | Analog circuits, PCB design, signal integrity, components |
| 621.382 | Communications Engineering | Antennas, transmission lines, cabling, data communications |
| 621.3824 | Antenna Systems | Directional antennas and Yagi-Uda systems |
| 621.384 | Radio Engineering | Modulation, propagation, wireless and cellular networks |
| 621.389 | Specialized Electronics | Recording and legacy electronic technologies |
| 621.39 | Computer Engineering | Computing hardware, memory, and digital systems |
| 621.391 | Computing Infrastructure | Data-center hardware and equipment |
| 621.392 | Computer Hardware Methods | Physical programming and hardware-oriented methods |

*Subdivisions are used as repository navigation labels; some are local organizational extensions rather than strict DDC captions.*

## Core Fundamentals

### Electrical Quantities

| Symbol | Quantity | SI Unit |
|---|---|---|
| q | Electric charge | C |
| I | Electric current | A |
| V | Electric potential difference | V |
| R | Electrical resistance | Ω |
| G | Conductance | S |
| P | Electric power | W |
| E | Energy | J |
| C | Capacitance | F |
| L | Inductance | H |
| Z | Impedance | Ω |
| f | Frequency | Hz |
| t | Time | s |
| ρ | Resistivity | Ω·m |
| ε | Permittivity | F/m |
| μ | Permeability | H/m |

### Fundamental Relationships

**Current and charge**

$$
I=\frac{dq}{dt}
$$

**Ohm's law**

$$
V=IR
$$

**Electric power**

$$
P=VI=I^2R=\frac{V^2}{R}
$$

The resistance-based power equalities apply to resistive elements.

**Electrical energy**

$$
E=\int_{t_0}^{t_1}P(t)\,dt
$$

**Conductor resistance**

$$
R=\rho\frac{\ell}{A}
$$

**Capacitance**

$$
C=\frac{q}{V}
$$

**Inductance**

$$
v_L=L\frac{dI}{dt}
$$

**Sinusoidal AC impedance**

$$
Z_R=R,\quad Z_L=j\omega L,\quad Z_C=\frac{1}{j\omega C}
$$

$$
\omega=2\pi f
$$

**Balanced three-phase real power**

$$
P=\sqrt{3}V_LI_L\cos\phi
$$

Where:
- \(V_L\): RMS line-to-line voltage.
- \(I_L\): RMS line current.
- \(\phi\): voltage-current phase angle.
- \(j^2=-1\): imaginary unit.

### Electromagnetic Foundations

Maxwell's equations in differential form:

$$
\nabla\cdot\mathbf{E}=\frac{\rho_e}{\varepsilon_0}
$$

$$
\nabla\cdot\mathbf{B}=0
$$

$$
\nabla\times\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t}
$$

$$
\nabla\times\mathbf{B}=\mu_0\mathbf{J}+\mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}
$$

These equations use the microscopic vacuum form, with charge density \(\rho_e\), current density \(\mathbf{J}\), electric field \(\mathbf{E}\), magnetic flux density \(\mathbf{B}\), vacuum permittivity \(\varepsilon_0\), and vacuum permeability \(\mu_0\).

## Research Areas

### 1. Power and Electromechanical Systems
- AC and three-phase electrical systems.
- Electric motors, generators, and transformers.
- Battery construction and electrical energy conversion.
- Electrostatic machinery and rotor-angle charge models.
- Power generation and distribution.
- Electromagnetic and magnetohydrodynamic propulsion concepts.

### 2. Conductors and Electrical Infrastructure
- Conductivity, resistivity, and insulation.
- Underground cable electric-field physics.
- Three-phase transmission geometry.
- Protective devices and circuit breakers.
- Electrical schematics and component identification.
- Electrical installation and maintenance tools.

### 3. Electronic Components and Circuits
- Resistors, capacitors, inductors, and transistors.
- Operational amplifiers and passive networks.
- Digital logic and universal gates.
- Memristors and semiconductor history.
- Signal integrity and PCB engineering.
- Electronic measurement instruments.

### 4. Embedded Systems and Computing
- Microcontrollers and single-board computers.
- Embedded hardware architecture.
- Digital arithmetic and processor components.
- Semiconductor memory and storage technologies.
- Legacy computer architecture.
- Hardware-oriented programming.

### 5. Telecommunications and Radio
- Antenna construction and classification.
- Radio propagation and modulation.
- Impedance matching and Smith charts.
- Communication cables and connectors.
- Cellular and heterogeneous networks.
- Optical-fiber communication infrastructure.

### 6. Instrumentation and Experimental Methods
- Digital multimeters and grid-dip meters.
- Sensors and electronic measurement.
- Soldering and electrical assembly.
- Component characterization.
- Circuit modeling and simulation.
- Experimental verification and uncertainty analysis.

## Research Methodology

Research artifacts should distinguish:

1. **Observation:** Directly recorded measurements or documented phenomena.
2. **Structure:** Components, connections, constraints, and configurations.
3. **Dynamics:** Current, charge, fields, energy transfer, and temporal behavior.
4. **Model:** Mathematical representations and assumptions.
5. **Verification:** Reproducible tests, derivations, and independent comparisons.
6. **Interpretation:** Engineering significance and competing explanations.
7. **Residuals:** Unresolved discrepancies, losses, and model limitations.

Historical patents, unconventional proposals, and experimental devices should be preserved as research artifacts without treating their claims as experimentally established.

## Organization Conventions

- Prefix documents with their applicable classification number.
- Use descriptive titles identifying the subject or device.
- Keep diagrams and supporting images near their associated documents.
- Distinguish historical reconstruction from contemporary engineering practice.
- Define mathematical notation and units.
- Record assumptions, operating conditions, and measurement uncertainty.
- Separate established results from hypotheses and proposed designs.
- Preserve source provenance and revision history.

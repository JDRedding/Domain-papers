# Copernican Limit - No Location
- No fundamental spatial origin
  
Neither the Sun nor the barycenter is a fundamental spatial origin. Drop absolute position from input, keep relational dynamics, reconstruct location as a projection (proposed realization of the Copernican Limit, not a proof that space is nonfundamental). 

Types:
```
N:int>0, 
i,j,k:idx, 
m_i,M,G:real>0, 
r_i,q_ij,R_B:R^3, 
d_ij:real>=0, 
U:real, 
Q_square,Gamma_H,Pi_chi:maps
```
Newtonian: 
```
M=sum m_i; 
q_ij=r_i-r_j; 
q_ij+q_jk+q_ki=0; 
R_B=(1/M)sum m_i r_i; 
s_i=(1/M)sum m_j q_ij; 
sum m_i s_i=0

d2(q_ij)/dt2 = -G sum_(k!=i) m_k q_ik/|q_ik|^3 + G sum_(k!=j) m_k q_jk/|q_jk|^3
```
RDG interface:
```
R(t+dt)=U_dt(R(t)); R_H=Gamma_H(R); P_H=Q_square(R_H); X_H=Pi_chi(P_H)
```

Origin invariance is proven; primitive metric/dimension emergence requires explicit Gamma_H, Q_square, and reconstruction.

## 1. Types and Variables

| Symbol | Type | Meaning |
| --- | --- | --- |
| $N$ | $\mathbb{Z}_{>0}$ | Body count |
| $i,j,k$ | Index | Distinct bodies |
| $t$ | $\mathbb{R}$ | Time |
| $m_i$ | $\mathbb{R}_{>0}$ | Mass of $i$ |
| $\mathbf{r}_i$ | $\mathbb{R}^3$ | Position in auxiliary frame |
| $\mathbf{q}_{ij}$ | $\mathbb{R}^3$ | Displacement $\mathbf{r}_i - \mathbf{r}_j$ |
| $d_{ij}$ | $\mathbb{R}_{\ge 0}$ | Pairwise distance |
| $M$ | $\mathbb{R}_{>0}$ | Total mass $\sum_i m_i$ |
| $\mathbf{R}_B$ | $\mathbb{R}^3$ | Barycenter |
| $G$ | $\mathbb{R}_{>0}$ | Gravitational constant |
| $U$ | $\mathbb{R}$ | Gravitational potential |
| $Q_\square$ | Operator | Admissibility selector |
| $\Gamma$ | Map | Coarse-graining operator |

Assumptions: isolated Newtonian point masses, no collisions, inertial observation frame.

Interface:

$$\mathcal{R}_{t+\Delta t} = \mathcal{U}_{\Delta t}(\mathcal{R}_t), \quad \mathcal{R}_H = \Gamma_H(\mathcal{R}), \quad \mathcal{P}_H = Q_\square(\mathcal{R}_H), \quad X_H = \Pi_\chi(\mathcal{P}_H)$$

## 2. Barycenter and Origin Elimination

$$M = \sum_{i=1}^N m_i, \qquad \mathbf{R}_B(t) = \frac{1}{M}\sum_{i=1}^N m_i \mathbf{r}_i(t)$$

$$M\ddot{\mathbf{R}}_B = \sum_i \mathbf{F}_i^{\mathrm{ext}} \implies \ddot{\mathbf{R}}_B = 0 \text{ (isolated)}$$

NASA ephemerides track solar/planetary states relative to the solar-system barycenter; the Sun moves relative to $\mathbf{R}_B$.

Common translation $\mathbf{r}_i' = \mathbf{r}_i + \mathbf{a}(t)$ leaves relative vectors invariant:

$$\mathbf{q}_{ij} = \mathbf{r}_i - \mathbf{r}_j = \mathbf{q}_{ij}', \qquad \mathbf{q}_{ij} + \mathbf{q}_{jk} + \mathbf{q}_{ki} = 0$$

## Relational Dynamics and Barycentric Recovery

$$\ddot{\mathbf{r}}_i = -G\sum_{k\ne i} m_k \frac{\mathbf{q}_{ik}}{\Vert{}\mathbf{q}_{ik}\Vert{}^3}$$

$$\ddot{\mathbf{q}}_{ij} = -G\sum_{k\ne i} m_k \frac{\mathbf{q}_{ik}}{\Vert{}\mathbf{q}_{ik}\Vert{}^3} + G\sum_{k\ne j} m_k \frac{\mathbf{q}_{jk}}{\Vert{}\mathbf{q}_{jk}\Vert{}^3}$$

Barycentric offset $\mathbf{s}_i = \mathbf{r}_i - \mathbf{R}_B$ recovers from relations alone:

$$\mathbf{s}_i = \frac{1}{M}\sum_j m_j \mathbf{q}_{ij}, \qquad \sum_i m_i \mathbf{s}_i = 0$$

## Construction

The relational state is defined as

$$
\mathcal{R}(t) = \left(V,E,\{m_i\},\{\mathbf{q}_{ij}(t)\},\{\dot{\mathbf{q}}_{ij}(t)\}\right)
$$

with evolution

$$
\dot{\mathcal{R}} = \mathcal{F}(\mathcal{R})
$$

and a derived coordinate chart

$$
\mathbf{x}_i^{(\chi)} = \Pi_\chi(\mathcal{R})_i
$$

For example, the barycentric projection is

$$
\Pi_B(\mathcal{R})_i = \frac{1}{M}\sum_j m_j\mathbf{q}_{ij}
$$

The relative displacement vectors $\mathbf{q}_{ij}$ still presuppose Euclidean structure. Therefore, this construction eliminates absolute position as a required input but does not independently derive spatial geometry.

Metric-free embedding from squared distances $D_{ij}^{(2)} = d_{ij}^2$ and centering $H = I - \frac{1}{N}\mathbf{1}\mathbf{1}^T$:

$$B = -\frac{1}{2} H D^{(2)} H = U\Lambda U^T, \qquad X = U_+\Lambda_+^{1/2}$$

Rank $\le 3$ and PSD $B$ yield 3D Euclidean coordinates up to rigid motion.

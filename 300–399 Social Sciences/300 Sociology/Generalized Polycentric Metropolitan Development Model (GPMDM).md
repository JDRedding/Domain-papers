# Generalized Polycentric Metropolitan Development Model (GPMDM)

A generalized, historically evolving urban-economic model applicable to monocentric, polycentric, industrial, suburban, and cross-jurisdictional metropolitan regions. Metropolitan development is an evolving relational system of employment, population, land, transportation, economic activity, and institutional constraints. No single downtown, jurisdiction, transportation technology, or development pattern is assumed to be fundamental.

**Relational Metropolitan Structure**

```text
               Industrial Geography
                        |
                        v
Economic Activity <-> Employment Distribution
       |                        |
       v                        v
Land Use <--------------> Transportation
       |                        |
       v                        v
Residential Choice <----> Accessibility
       |                        |
       +-------> Population <--+
                    |
                    v
          Institutional Constraints
                    |
                    v
           Future Urban Development
                    |
                    +----> Economic Activity

External influences:
Technology, disasters, policy, markets,
demography, environmental constraints.

All relationships may change over time.
Arrows indicate candidate couplings,
not independently established causation.
```

Accounting identities describe measurable distributions and conservation relationships. Accessibility, household-choice, and evolution equations are model specifications requiring empirical calibration. A present-day spatial distribution cannot, by itself, establish the historical mechanisms that generated it. The framework is a generalized mathematical reconstruction, not an empirically validated universal law of metropolitan development.

Principles:
1. Urban centers are relational, not necessarily singular or geographically fixed.
2. Employment distribution is distinct from employment relocation.
3. Regional growth can occur without corresponding central-city decline.
4. Transportation connects, constrains, and redistributes accessibility.
5. Residential location reflects preferences, costs, and institutional restrictions.
6. Industrial geography can precede and influence transportation development.
7. Metropolitan evolution is coupled, dynamic, and historically contingent.
8. Present spatial distributions do not independently establish historical causation.

## Equations and Formulas 

$$
E_R(t)=\sum_i E_i(t)
$$

$$
s_i(t)=\frac{E_i(t)}{E_R(t)}
$$

$$
HHI_E(t)=\sum_i s_i(t)^2
$$

$$
N_{\mathrm{eff}}(t)=\frac{1}{HHI_E(t)}
$$

$$
K_{ij}(t)=e^{-\eta c_{ij}(t)}
$$

$$
A_i(t)=\frac{\sum_j E_j(t)K_{ij}(t)}{E_R(t)}
$$

$$
F_{ij}(t)=O_i(t)\frac{E_j(t)K_{ij}(t)}{\sum_k E_k(t)K_{ik}(t)}
$$

$$
U_{hi}(t)=\alpha_h\ell_{hi}(t)-\beta_hT_{hi}(t)-\gamma_hC_{hi}(t)+\delta_hZ_i(t)
$$

$$
p_{hi}(t)=\frac{a_{hi}(t)e^{\lambda U_{hi}(t)}}{\sum_j a_{hj}(t)e^{\lambda U_{hj}(t)}}
$$

$$
\Delta E_i=B_i-X_i+\sum_{j\ne i}(M_{ji}-M_{ij})
$$

$$
\Delta E_R=\sum_i(B_i-X_i)
$$

$$
\frac{ds_i}{dt}=\frac{E_R\dot E_i-E_i\dot E_R}{E_R^2}
$$

$$
\frac{d\mathbf{X}}{dt}=\mathcal{F}(\mathbf{X},\mathbf{u},\boldsymbol{\theta},t)
$$

$$
\mathbf{X}_{t+1}=\mathbf{X}_t+\Delta t\,\mathcal{F}(\mathbf{X}_t,\mathbf{u}_t,\boldsymbol{\theta},t)+\boldsymbol{\varepsilon}_t
$$

## Types and Variables
```text
Indices:
i,j,k       : urban districts
h           : households
t           : time [years]
n           : number of districts

Sets and Structures:
V           : set of urban districts
Edges(t)    : transportation connections
Weights(t)  : network edge weights
G(t)        : time-dependent transportation graph

Employment:
E_i(t)      : district employment [jobs]
E_R(t)      : regional employment [jobs]
s_i(t)      : employment share [0,1]
D_i(t)      : employment density [jobs/km^2]
HHI_E(t)    : employment concentration index
N_eff(t)    : effective number of employment centers
B_i         : jobs created [jobs/interval]
X_i         : jobs eliminated [jobs/interval]
M_ij        : jobs relocated from i to j [jobs/interval]

Population and Land:
P_i(t)      : district population [persons]
L_i(t)      : developable land [km^2]
H_i(t)      : developed residential land [km^2]
ell_hi      : household housing/lot area [m^2]
N_i(t)      : expected households selecting district i

Transportation:
c_ij(t)     : generalized travel cost [equivalent min]
K_ij(t)     : transport connectivity [dimensionless]
A_i(t)      : normalized employment accessibility [0,1]
F_ij(t)     : travel flow [trips/year]
O_i(t)      : originating trips [trips/year]
eta         : travel impedance coefficient [1/min]

Household Choice:
U_hi(t)     : household location utility [dimensionless]
T_hi(t)     : household commuting time [min]
C_hi(t)     : annual housing cost [currency/year]
Z_i(t)      : neighborhood amenity index [dimensionless]
a_hi(t)     : household location access factor [0,1]
p_hi(t)     : household location probability [0,1]
alpha_h     : space preference [1/m^2]
beta_h      : commute sensitivity [1/min]
gamma_h     : housing cost sensitivity [year/currency]
delta_h     : amenity preference [dimensionless]
lambda      : utility sensitivity [dimensionless]

Economy and Dynamics:
Q_i(t)      : economic output [currency/year]
I_i(t)      : investment [currency/year]
S_i(t)      : institutional/access constraints [dimensionless]
X_state(t)  : metropolitan state vector
F_dyn       : metropolitan evolution function
u(t)        : external interventions and disturbances
theta       : model parameter vector
dt          : time increment [years]
eps_t       : stochastic or unmodeled state increment
```

## Regional Employment Distribution

Regional employment:

$$
E_R(t)=\sum_{i=1}^{n}E_i(t)
$$

Employment share:

$$
s_i(t)=\frac{E_i(t)}{E_R(t)},\qquad \sum_i s_i(t)=1
$$

Employment density:

$$
D_i(t)=\frac{E_i(t)}{L_i(t)}
$$

Employment concentration:

$$
HHI_E(t)=\sum_i s_i(t)^2
$$

Effective number of employment centers:

$$
N_{\mathrm{eff}}(t)=\frac{1}{HHI_E(t)}
$$

Bounds:

$$
\frac{1}{n}\le HHI_E(t)\le1
$$

$$
1\le N_{\mathrm{eff}}(t)\le n
$$

The effective number measures employment concentration, not necessarily the number of geographically distinct centers.

## Metropolitan Transportation Network

Network:

$$
G(t)=(V,{Edges}(t),{Weights}(t))
$$

Transport connectivity:

$$
K_{ij}(t)=e^{-\eta c_{ij}(t)}
$$

Normalized employment accessibility:

$$
A_i(t)=\frac{\sum_j E_j(t)K_{ij}(t)}{E_R(t)}
$$

Gravity-model travel allocation:

$$
F_{ij}(t)=O_i(t)\frac{E_j(t)K_{ij}(t)}{\sum_k E_k(t)K_{ik}(t)}
$$

Flow conservation:

$$
\sum_j F_{ij}(t)=O_i(t)
$$

These equations require positive regional employment, nonnegative travel costs, and positive gravity-model denominators.

## Residential Location and Household Choice

Household utility:

$$
U_{hi}(t)=\alpha_h\ell_{hi}(t)-\beta_hT_{hi}(t)-\gamma_hC_{hi}(t)+\delta_hZ_i(t)
$$

Constrained location probability:

$$
p_{hi}(t)=\frac{a_{hi}(t)e^{\lambda U_{hi}(t)}}{\sum_j a_{hj}(t)e^{\lambda U_{hj}(t)}}
$$

Probability normalization:

$$
\sum_i p_{hi}(t)=1
$$

Expected household distribution:

$$
N_i(t)=\sum_h p_{hi}(t)
$$

Access constraints:

$$
0\le a_{hi}(t)\le1
$$

Interpretation:
- a_hi=0: Location unavailable to household h.
- a_hi=1: No modeled access restriction.
- 0<a_hi<1: Partial restriction or reduced accessibility.

The probability denominator must be positive. The model distinguishes household preferences from restrictions on available choices.

## Employment Creation, Destruction, and Relocation

District employment change over a common interval:

$$
\Delta E_i=B_i-X_i+\sum_{j\ne i}M_{ji}-\sum_{j\ne i}M_{ij}
$$

Regional employment change:

$$
\Delta E_R=\sum_i(B_i-X_i)
$$

Internal relocation cancellation:

$$
\sum_i\sum_{j\ne i}M_{ji}=\sum_i\sum_{j\ne i}M_{ij}
$$

Exact employment-share change:

$$
\Delta s_i=\frac{E_i(t_1)}{E_R(t_1)}-\frac{E_i(t_0)}{E_R(t_0)}
$$

Share-change derivative:

$$
\frac{ds_i}{dt}=\frac{E_R\frac{dE_i}{dt}-E_i\frac{dE_R}{dt}}{E_R^2}
$$

Equivalent relative-growth relationship, for positive E_i and E_R:

$$
\frac{1}{s_i}\frac{ds_i}{dt}=\frac{1}{E_i}\frac{dE_i}{dt}-\frac{1}{E_R}\frac{dE_R}{dt}
$$

Consequences:
- Declining employment share does not necessarily imply declining employment.
- Peripheral employment growth does not necessarily represent central employment loss.
- Relocation must be distinguished from new job creation.
- Employment concentration and absolute employment growth are separate measurements.

## Coupled Metropolitan Evolution

State vector:

$$
\mathbf{X}(t)=(\mathbf{E},\mathbf{P},\mathbf{H},\mathbf{K},\mathbf{I},\mathbf{S})
$$

Continuous evolution:

$$
\frac{d\mathbf{X}}{dt}=\mathcal{F}(\mathbf{X}(t),\mathbf{u}(t),\boldsymbol{\theta},t)
$$

Discrete generative evolution:

$$
\mathbf{X}_{t+1}=\mathbf{X}_t+\Delta t\,\mathcal{F}(\mathbf{X}_t,\mathbf{u}_t,\boldsymbol{\theta},t)+\boldsymbol{\varepsilon}_t
$$

Component relationships:

$$
\frac{dE_i}{dt}=f_i(\mathbf{E},\mathbf{I},\mathbf{A},\mathbf{Q},\mathbf{S},t)
$$

$$
\frac{dH_i}{dt}=g_i(\mathbf{P},\mathbf{L},\mathbf{K},\mathbf{S},t)
$$

$$
\frac{dK_{ij}}{dt}=h_{ij}(\mathbf{I},\mathbf{u},\mathbf{K},t)
$$

Functions f, g, h, and F are unspecified generative relationships requiring empirical identification. State variables and updates must preserve nonnegativity, land-capacity limits, and other physical or institutional constraints.

## Historical Factors

Given observations at times t_0,...,t_m, reconstruct:

```text
1. Identify geographic districts and historical boundaries.
2. Establish nonoverlapping employment and population units.
3. Record industrial, commercial, and residential development.
4. Reconstruct transportation connections and travel costs.
5. Identify household opportunities and institutional constraints.
6. Separate employment creation, destruction, and relocation.
7. Calculate regional employment shares and concentration.
8. Compare historical state transitions and external shocks.
9. Estimate dynamic relationships from historical observations.
10. Test competing causal explanations against independent evidence.
```

Historical inference must distinguish:
- Observed state from inferred mechanism.
- Spatial correlation from causal influence.
- Absolute growth from relative redistribution.
- Household preference from constrained opportunity.
- Infrastructure accommodation from infrastructure causation.
- Historical explanation from contemporary planning evaluation.

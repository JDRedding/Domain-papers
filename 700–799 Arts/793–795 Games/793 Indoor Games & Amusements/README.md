# 793 Indoor Games & Amusements
- Parent: 793–795 Games
- Division: 700–799 Arts

Indoor games and amusements encompass recreational activities conducted within enclosed or controlled spaces for entertainment, social interaction, creativity, learning, and shared participation. This directory provides a foundation for studying indoor games and amusements as historical, social, recreational, and structured interactive systems.

```text
793 Indoor Games & Amusements/
 ├── 793.2 Parties & Entertaining/
 ├── 793.3 Social Dancing/
 └── 793.7 Non-action Games & Puzzles/
      ├── 793.73 Puzzles/
      └── 793.74 Mathematical Puzzles/
           └── 793.9 Other Indoor Amusements/
                ├── 793.92 Wargames/
                │    └── Tabletop Battle Rules/
                └── 793.93 Adventure & Fantasy Games/
                     ├── RPG Rules/
                     ├── Game Worlds & Campaigns/
                     ├── Character Sheets/
                     ├── Game Equipment & Mechanics/
                     └── Relational Adventure & Fantasy Game Analysis/
```

Its purpose is to preserve game forms, examine their rules and development, compare their organizational structures, and understand how participants generate shared experiences through play. This collection examines how games are organized, experienced, adapted, and transmitted across social and historical settings. Unlike games classified primarily by skill or chance, the emphasis here is on recreational activity, participation, and the conditions that make play possible.

## Scope
- Social recreation: Parties, gatherings, icebreakers, and group entertainment.
- Game mechanics: Guessing, acting, drawing, deduction, cooperation, and competition.
- Participation: Individual, paired, team-based, and group activities.
- Organization: Rules, objectives, timing, turn order, and scoring.
- Accessibility: Adaptation to age, ability, comfort, and available resources.
- Material culture: Equipment, playing spaces, and recreational artifacts.
- Historical development: Origins, transmission, modification, and cultural context.
- Group dynamics: Communication, coordination, participation, and shared experience.

## Research Method

```text
Recreational activity or historical artifact
  -> Provenance and social context
  -> Participants and available resources
  -> Rules and interaction mechanisms
  -> Spatial and temporal constraints
  -> Participation and group dynamics
  -> Adaptation and comparative analysis
  -> Historical interpretation
```

The method begins with the activity and its documented rules before introducing mathematical models or interpretations. Historical descriptions, reconstructed rules, and modern adaptations should remain distinguishable.

## Core Organizational Model
A basic indoor activity can be represented as:

$$
G=(N,T,R,D,S,E,C,K,P,M,A)
$$

Types and variables:
- $G$: Game or activity configuration [tuple].
- $N$: Number of participants [integer].
- $T$: Total play duration [min].
- $R$: Number of rounds [integer].
- $D$: Duration per round [s].
- $S$: Available indoor space [m²].
- $E$: Physical activity level [ordinal].
- $C$: Social comfort level [ordinal].
- $K$: Number of teams [integer].
- $P$: Score or accumulated points [numeric].
- $M$: Required materials and equipment [set].
- $A$: Participant age suitability [range or constraint].

For equal-length rounds without breaks:

$$
T=\\frac{RD}{60}
$$

For equally sized teams:

$$
N_{\\mathrm{team}}=\\frac NK
$$

For additive scoring:

$$
P_{\\mathrm{total}}=\\sum_{r=1}^{R}P_r
$$

These are organizational models, not universal laws of play. Their applicability depends on the rules and structure of the activity.

## Core Fundamentals
- Recreation: Participation for enjoyment, relaxation, or engagement.
- Interaction: Exchange of actions, signals, information, or responses.
- Rules: Constraints defining permitted actions and outcomes.
- Agency: Participant influence over choices and interactions.
- Cooperation: Coordinated activity toward shared objectives.
- Competition: Comparative performance under established rules.
- Creativity: Generation of novel expressions or solutions.
- Accessibility: Adaptation to differing participant capabilities.
- Fairness: Consistent rules and appropriate participation conditions.
- Safety: Compatibility of activity demands with participants and environment.

## Documents
- ./*793%20Indoor%20Party%20Games.md — Party-game organization, mechanics, participant requirements, activity selection, and low-cost recreational options.

## Research Questions
1. How do recreational activities develop and change across cultures and historical periods?
2. How do rules organize participation and social interaction?
3. How do physical spaces and material resources constrain possible activities?
4. How do cooperation, competition, and creativity influence group experiences?
5. How can games be adapted while preserving their recognizable structure?
6. What distinguishes recreation-centered games from skill-dominant and chance-dominant games?
7. How do repeated interactions produce traditions, conventions, and new forms of play?

## Relationship to Adjacent Classifications
- 793 Indoor Games & Amusements: Recreation, social participation, and organized indoor activities.
- 794 Indoor Games of Skill: Strategy, ability, coordination, and performance.
- 795 Games of Chance: Random outcomes, probability, expectation, and risk.

These classifications describe different emphases rather than mutually exclusive properties. A single game may involve recreation, skill, and chance simultaneously.

## Limitations
- Recreational preferences vary among participants and cultures.
- Historical rules may be incomplete, disputed, or reconstructed.
- Participation and enjoyment are not fully captured by numerical scores.
- Skill, chance, cooperation, and competition may coexist.
- Organizational models require explicit assumptions about participants, rules, time, and resources.

# 794 Indoor Games of Skill
- Dewey Decimal Classification: 794 — Indoor Games of Skill
- Parent: 793–795 Games
- Division: 700–799 Arts

Indoor games of skill are structured activities in which learned abilities, decisions, coordination, and practice substantially influence performance. They include board games, strategy games, puzzles, physical challenges, creative competitions, and cooperative activities. This directory provides a foundation for studying indoor games of skill as mathematical, historical, cognitive, physical, and relational systems.

```text
 794 Indoor Games of Skill/
 ├── Relational Indoor Game Analysis/
 ├── 794.1 Chess/
 ├── 794.2 Checkers/
 ├── 794.4 Go/
 ├── 794.6 Bowling/
 ├── 794.7 Table Ball Games/
 └── 794.8 Electronic & Computer Games/
      ├── 794.809 Historical Treatment/
      └── 794.83 Design & Production/
           ├── Game Engines & Mechanics/
           ├── Relational Game Design Analysis/
           └── Procedural Generation/
               └── 794.85 Specific Electronic Games/
                    ├── Video Games & Franchises/
                    └── Relational Electronic Game Analysis/
```

Its purpose is to connect observable game mechanics with formal representations while preserving the distinctions among rules, player agency, uncertainty, performance, and historical interpretation. This collection examines their historical development, mathematical structure, rules, performance measures, and relationships among skill, strategy, uncertainty, and competition. The emphasis is on understanding how game systems generate choices, constrain actions, evaluate performance, and develop through repeated play.

## Scope
- Strategy: Planning, anticipation, decision trees, and competitive reasoning.
- Cognition: Memory, attention, logic, pattern recognition, and problem-solving.
- Physical skill: Coordination, precision, timing, balance, and reaction.
- Social interaction: Communication, cooperation, negotiation, and teamwork.
- Creativity: Experimentation, interpretation, and adaptive problem-solving.
- Game structure: Rules, legal moves, states, objectives, and termination conditions.
- Performance: Accuracy, speed, scoring, consistency, and improvement.
- History: Origins, cultural transmission, changing rules, and game traditions.
- Uncertainty: Hidden information, chance mechanisms, and opponent behavior.

## Research Method
```text
Game or historical artifact
  -> Provenance and historical context
  -> Rules and equipment
  -> Players, states, and legal actions
  -> Constraints and objectives
  -> Strategy and skill requirements
  -> Performance and outcome measures
  -> Comparative analysis
  -> Historical interpretation
```

Historical evidence is cataloged before interpretation. Reconstructions distinguish documented rules, inferred mechanics, and modern adaptations.

## Core Mathematical Relationships
Let a game be represented by:

$$
G=(N,K,R,D,T,S,M,A,C,F,E,Q,V,P,W,H)
$$

Selected variables:
- $N$: Number of players [integer].
- $K$: Number of teams [integer].
- $R$: Number of rounds [integer].
- $D$: Duration per round [s].
- $T$: Total play duration [min].
- $S$: Available space [m²].
- $M$: Required materials [set].
- $A$: Player age or age range [years].
- $C$: Cognitive difficulty [ordinal].
- $F$: Physical difficulty [ordinal].
- $E$: Exertion [ordinal].
- $Q$: Accuracy [0,1].
- $V$: Performance rate [tasks/s].
- $P$: Score [points].
- $W$: Win condition [predicate].
- $H$: Safety constraints [set].

For equal-length rounds without breaks:

$$
T=\frac{RD}{60}
$$

Accuracy:

$$
Q=\frac{\text{successful attempts}}{\text{total attempts}}
$$

Performance rate:

$$
V=\frac{\text{completed tasks}}{\text{elapsed time}}
$$

Cumulative score:

$$
P_{\mathrm{total}}=\sum_{i=1}^{R}P_i
$$

These are descriptive measures, not universal rules governing every game. Individual games require their own state, action, and scoring models.

## Research Questions
1. How do rules and constraints generate strategic possibilities?
2. How can player skill be distinguished from chance and environmental variation?
3. How do practice, feedback, and repetition influence performance?
4. How do game states and legal actions determine available decisions?
5. How have indoor games evolved across cultures and historical periods?
6. How do cooperation and competition alter strategic behavior?
7. How can historical game artifacts be reconstructed without imposing modern assumptions?
8. Which mathematical structures persist across otherwise different games?

## Historical and Comparative Analysis
Games are examined as cultural artifacts and structured systems.

Historical analysis considers:
- Provenance and archaeological context.
- Surviving boards, pieces, inscriptions, and written accounts.
- Documented versus reconstructed rules.
- Changes in equipment, conventions, and objectives.
- Transmission between communities and historical periods.
- Continuities and differences among game structures.

Mathematical comparison considers:
- State spaces and transition rules.
- Legal actions and decision constraints.
- Information available to players.
- Scoring and victory conditions.
- Skill-dependent performance.
- Uncertainty and repeated-play behavior.

## Limitations
- Historical artifacts do not always preserve complete rules.
- Mathematical models depend on explicit assumptions.
- Skill is multidimensional and context-dependent.
- Chance and skill may coexist within the same game.
- Performance varies with participants, equipment, and conditions.
- A formal model does not automatically establish historical authenticity.
- Modern reconstructions should be distinguished from documented historical practices.

## Repository
https://github.com/JDRedding/Domain-papers

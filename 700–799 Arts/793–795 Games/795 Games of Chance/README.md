# 795 Games of Chance
- Dewey Decimal Classification: 795 — Games of Chance
- Parent: 793–795 Games
- Division: 700–799 Arts

Games of chance are systems in which random events substantially influence outcomes. This collection examines their mathematical foundations, historical development, game mechanics, and relationships among probability, skill, decision-making, and risk. The emphasis is on understanding how uncertain outcomes are generated, measured, evaluated, and interpreted, rather than on gambling strategies or predictions of individual results. 

```text
795 Games of Chance/
 ├── 795.1 Dice Games/
 │    └── Relational Dice Game Analysis/
 ├── 795.3 Numbers, Counters & Tile (NCT) Games/
 │    ├── 795.32 Dominoes/
 │    ├── 795.34 Mahjong/
 │    └── Relational NCT Game Analysis/
 └── 795.4 Card Games/
      ├── Card Rules & Strategy/
      ├── 795.41 Games of Skill/
      │    └── 795.412 Poker/
      ├── 795.42 Games of Chance/
      ├── 795.43 Solitaire & Patience/
      └── Relational Card Game Analysis/
```

This directory provides a foundation for studying games of chance as mathematical, historical, and decision-based systems. Its goal is to connect observable game mechanisms with formal probability models while preserving the distinction between uncertainty, expectation, strategy, and realized outcomes.

## Scope
- Random events: Dice, cards, wheels, draws, and random-number generators.
- Probability: Sample spaces, events, distributions, independence, and conditional probability.
- Combinatorics: Permutations, combinations, and sampling without replacement.
- Game mathematics: Expected value, payout ratios, house edge, variance, and risk.
- Decision-making: Chance, player agency, strategic choices, and evaluation horizons.
- Repeated play: Binomial models, cumulative outcomes, and long-run behavior.
- Historical analysis: Development of games, rules, probability theory, and gambling institutions.
- Interpretation: Distinguishing mathematical expectations, observed outcomes, and legal classifications.

## Research Method

```text
Game or historical artifact
  -> Rules and outcome mechanisms
  -> Sample space and constraints
  -> Probability distribution
  -> Payout and decision structure
  -> Expectation and variance
  -> Numerical evaluation
  -> Historical and comparative interpretation
```

Models are constructed from explicit rules and assumptions. Mathematical expectations are distinguished from realized outcomes, and historical claims are evaluated using their sources and context.

## Core Mathematical Relationships
For a finite sample space with equally likely outcomes:

$$
P(A)=\frac{|A|}{|\Omega|}
$$

For a discrete random variable:

$$
E[X]=\sum_i P(\omega_i)x_i
$$

Variance:

$$
{Var}(X)=\sum_i P(\omega_i)(x_i-E[X])^2
$$

For a wager $B>0$ with net profit $X$, the house edge is:

$$
h=-\frac{E[X]}{B}
$$

These equations are starting points; their application depends on the game's actual rules, probability distribution, and payout structure.

## Research Questions
1. How do rules and random mechanisms constrain possible outcomes?
2. How do probability distributions and payout structures interact?
3. How does player agency alter outcomes across different evaluation horizons?
4. What distinguishes short-term uncertainty from long-term statistical expectation?
5. How have games of chance influenced the development of probability and risk analysis?
6. How do mathematical, historical, and legal classifications differ?

## Limitations
- Probability models depend on their stated assumptions.
- Random outcomes do not guarantee convergence within a finite number of trials.
- Expected value is not a prediction of an individual outcome.
- Skill and chance can coexist within the same game.
- Gambling classifications and regulations vary by jurisdiction.

# Indoor Games of Skill
Indoor games of skill are activities played inside that challenge cognitive, physical, creative, social, or strategic abilities through measurable performance, coordination, problem-solving, and competition. Skill-based games emphasize performance shaped by ability, practice, and decisions. Chance-based games emphasize outcomes influenced by randomness. Mixed games combine skill, strategy, uncertainty, and chance.

> Game outcome = f(skill, strategy, coordination, rules, environment, chance)

The relative contribution of each factor depends on the game's mechanics and conditions.

- Cognitive: Memory, attention, reasoning, strategic planning.
- Physical: Balance, coordination, precision, reaction time.
- Social: Communication, cooperation, sportsmanship.
- Creative: Imagination, experimentation, problem-solving.
- Behavioral: Patience, self-control, adaptability.
- Educational: Learning through practice, feedback, and repetition.
  
### Applications
- Family gatherings and parties
- Classrooms and educational activities
- Office team-building
- Indoor recreation and rainy-day activities
- Skill-development exercises
- Competitive tournaments


## Types
### 1. Board and Card Games
- Chess: Strategy, planning, foresight, positional reasoning.
- Checkers: Tactical thinking, sequencing, anticipation.
- Codenames: Word association, deduction, teamwork.
- Scattergories: Vocabulary, creativity, rapid recall.
- Apples to Apples: Verbal association, interpretation, social judgment.
- Board Game Tournaments: Adaptability, competitive strategy, social interaction.

### 2. Physical Skill Games
- Balloon Volleyball: Hand-eye coordination, timing, teamwork.
- DIY Indoor Bowling: Precision, aim, controlled movement.
- The Floor Is Lava: Balance, agility, spatial planning.
- Freeze Dance/Musical Statues: Reaction time, listening, self-control.
- Paper Airplane Races: Construction, aerodynamics, precision.

### 3. Creative and Cognitive Games
- Charades: Nonverbal communication, interpretation, creativity.
- Pictionary: Visual representation, drawing, rapid association.
- Scavenger Hunts: Observation, memory, search strategy.
- Picture Telephone: Visual interpretation, communication, reconstruction.
- Fishbowl: Memory, verbal clues, nonverbal communication.

### 4. Team and Group Skill Games
- Indoor Obstacle Courses: Coordination, planning, problem-solving.
- Indoor Ropes Challenges: Cooperation, balance, communication.
- Virtual Team Challenges: Collaboration, reasoning, strategy.
- Board Game Competitions: Adaptability, coordination, competitive decision-making.
- Team Trivia: Knowledge recall, communication, collective reasoning.

## Variables and Types
- $N$: Player count [integer]
- $K$: Team count [integer]
- $R$: Number of rounds [integer]
- $D$: Round duration [s]
- $T$: Total play duration [min]
- $S$: Available space [m²]
- $M$: Materials and equipment [set]
- $A$: Player age or age range [years]
- $C$: Cognitive difficulty [ordinal]
- $F$: Physical difficulty [ordinal]
- $E$: Physical exertion [ordinal]
- $Q$: Task accuracy [0,1]
- $V$: Performance speed [tasks/s]
- $P$: Score [points]
- $W$: Win condition [predicate]
- $H$: Safety constraints [set]

## Core Fundamentals
- Skill: Performance influenced by learned ability, practice, and decision-making.
- Strategy: Selecting actions to improve expected outcomes.
- Precision: Accuracy relative to a defined target.
- Coordination: Controlled integration of perception and movement.
- Reaction: Response to a stimulus under time constraints.
- Memory: Encoding, retaining, and retrieving information.
- Creativity: Generating useful or novel solutions.
- Communication: Transmitting and interpreting information.
- Cooperation: Coordinating actions toward shared objectives.
- Competition: Comparing performance under common rules.
- Adaptability: Adjusting behavior to changing conditions.
- Fairness: Applying consistent rules and comparable opportunities.
- Accessibility: Adjusting tasks to participant abilities.
- Safety: Matching physical demands to space, equipment, and participants.

## Basic Game Model
```text
Game = (N,K,R,D,T,S,M,A,C,F,E,Q,V,P,W,H)

Timing:
T = R*D/60
Assumption: Equal rounds, no breaks or transitions.

Team distribution:
N_avg = N/K
K >= 1

Accuracy:
Q = successful_attempts/total_attempts
total_attempts > 0

Performance rate:
V = completed_tasks/elapsed_time
elapsed_time > 0

Total score:
P_total = sum(P_round)

Win condition:
W = true if victory requirements are satisfied.
```

Constraints:
- N >= required minimum players
- S >= required activity space
- M contains required equipment
- T <= available time
- E <= acceptable exertion
- H satisfies applicable safety requirements

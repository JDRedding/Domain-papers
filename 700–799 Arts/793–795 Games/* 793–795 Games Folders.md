# 793–799 Games, Sports & Recreation
**DDC Class 700: Arts & Recreation**

## Introduction
The Dewey Decimal Classification (DDC) organizes recreational activities by amusement, skill, chance, physical competition, and specialized sports. Classes 793–795 primarily cover indoor games, while 796–799 cover athletics, outdoor recreation, and field sports.

## Classification Structure
```text
700 Arts & Recreation
  790 Recreational & Performing Arts
    793 Indoor Games & Amusements
    794 Indoor Games of Skill
    795 Games of Chance
    796 Athletic & Outdoor Sports
    797 Aquatic & Air Sports
    798 Equestrian Sports & Animal Racing
    799 Fishing, Hunting & Shooting
```

## 793 Indoor Games & Amusements
| DDC | Classification | Examples |
|---|---|---|
| 793 | Indoor games & amusements | Recreational activities, party games |
| 793.2 | Party games | Social games, group amusements |
| 793.3 | Social dancing | Traditional and recreational dances |
| 793.7 | Games not characterized by action | Puzzles, riddles, brainteasers |
| 793.73 | Puzzles & puzzle games | Crosswords, logic puzzles |
| 793.74 | Mathematical puzzles | Number puzzles, Rubik's Cube |

## 794 Indoor Games of Skill
| DDC | Classification | Examples |
|---|---|---|
| 794 | Indoor games of skill | Strategic and competitive games |
| 794.1 | Chess | Openings, tactics, strategy |
| 794.2 | Checkers | Draughts and variants |
| 794.6 | Bowling | Indoor bowling games |
| 794.8 | Electronic & computer games | Video games, game mechanics, procedural generation |

## 795 Games of Chance
| DDC | Classification | Examples |
|---|---|---|
| 795 | Games of chance | Gambling and probability-based games |
| 795.1 | Dice games | Dice-based recreational games |
| 795.3 | Card games | Poker, bridge, card games |
| 795.4 | Tile games | Mahjong and related games |
| 795.8 | Other games of chance | Specialized chance-based games |

## 796 Athletic & Outdoor Sports
| DDC | Classification | Examples |
|---|---|---|
| 796 | Athletic & outdoor sports | Physical recreation |
| 796.3 | Ball games | Basketball, football, baseball |
| 796.32 | Basketball | Rules, techniques, strategy |
| 796.33 | Football | Football codes and variants |
| 796.34 | Racket games | Tennis, badminton |
| 796.4 | Gymnastics & weightlifting | Gymnastics, strength sports |
| 796.5 | Outdoor life | Hiking, camping, backpacking |
| 796.6 | Cycling | Bicycle racing and recreation |
| 796.8 | Combat sports | Boxing, wrestling, martial arts |
| 796.9 | Ice & snow sports | Skiing, skating, snowboarding |

## 797 Aquatic & Air Sports
| DDC | Classification | Examples |
|---|---|---|
| 797 | Aquatic & air sports | Water and aerial recreation |
| 797.1 | Boating | Sailing, rowing, canoeing |
| 797.2 | Swimming & diving | Competitive and recreational swimming |
| 797.5 | Air sports | Gliding, parachuting, recreational flying |

## 798 Equestrian Sports & Animal Racing
| DDC | Classification | Examples |
|---|---|---|
| 798 | Equestrian sports & animal racing | Horse sports, animal competition |
| 798.2 | Horsemanship | Riding and equestrian techniques |
| 798.4 | Horse racing | Racing methods and competitions |
| 798.8 | Other animal racing | Animal-based racing activities |

## 799 Fishing, Hunting & Shooting
| DDC | Classification | Examples |
|---|---|---|
| 799 | Fishing, hunting & shooting | Field sports |
| 799.1 | Fishing | Recreational angling |
| 799.2 | Hunting | Game hunting and fieldcraft |
| 799.3 | Shooting | Target shooting and marksmanship |

## Mathematical & Relational Game Classification
| Subject | Primary DDC | Related DDC |
|---|---|---|
| Wang tiles and tiling theory | 511.5 | 794.8 |
| Relational Wang-tile terrain generation | 794.8 | 511.5 |
| Rubik's Cube solving | 793.74 | 794 |
| Cellular automata | 003.3 | 511.5 |
| Procedural game generation | 794.8 | 006 |
| Mathematical game theory | 519.3 | 794 |
| Game engines and simulations | 794.8 | 005 |
| Logic puzzles | 793.73 | 511.3 |

## Types, Variables & Fundamentals
| Symbol | Type | Definition |
|---|---|---|
| DDC | Classification identifier | Dewey Decimal Classification number |
| C | Integer | Main Dewey class, e.g., 700 |
| D | Integer | Division within a class, e.g., 790 |
| S | Integer | Section within a division, e.g., 794 |
| d | Decimal suffix | Increasingly specific subdivision |
| A | Artifact | Document, game, image, model, or program |
| P(A) | Subject classification | Primary subject of artifact A |
| X(A) | Set of classifications | Secondary cross-references for A |
| G | Game system | Rules, states, interactions, and outcomes |
| R | Rule set | Permitted actions and state transitions |
| Q | State space | Set of admissible game states |
| U | Action set | Available player or system actions |
| T | Transition function | State evolution under actions and rules |
| O | Observation function | Observable representation of game state |

### General Game-System Model
Let:
- $Q$ = set of possible states.
- $U$ = set of admissible actions.
- $R$ = rules and constraints.
- $T:Q\times U\rightarrow Q$ = deterministic transition function.
- $O:Q\rightarrow V$ = observation function.
- $V$ = visible or measurable representations.

$$
G=(Q,U,R,T,O)
$$

$$
q_{t+1}=T(q_t,u_t),\qquad v_t=O(q_t)
$$

For stochastic games, replace the deterministic transition function with a probability kernel:

$$
T(q'\mid q,u),\qquad \sum_{q'\in Q}T(q'\mid q,u)=1
$$

These equations are general analytical models, not definitions supplied by DDC.

### Classification Principles
1. **Primary subject:** Assign the DDC number corresponding to the artifact's dominant subject.
2. **Secondary subjects:** Preserve relevant mathematical, computational, and historical cross-references.
3. **Mathematical structure:** Classify theoretical treatments under the appropriate mathematics subdivision.
4. **Game implementation:** Classify recreational applications according to their game category.
5. **Computational systems:** Cross-reference software engineering, simulation, and algorithmic methods.
6. **Historical development:** Preserve provenance, chronology, and changes in game structure.
7. **Relational construction:** Distinguish underlying state and dynamics from rendered or observed game geometry.

## Domain-papers Repository Organization
```text
700–799 Arts/
  793–795 Games/
    793 Indoor Games & Amusements/
      Puzzles/
      Mathematical Puzzles/
      Mechanical Puzzles/
    794 Indoor Games of Skill/
      Chess/
      Strategy Games/
      Computer Games/
      Procedural Generation/
    795 Games of Chance/
      Dice Games/
      Card Games/
      Tile Games/
  796 Athletic & Outdoor Sports/
  797 Aquatic & Air Sports/
  798 Equestrian Sports & Animal Racing/
  799 Fishing, Hunting & Shooting/
```

## Classification Fundamentals
- DDC classifies works primarily by subject and disciplinary treatment.
- A mathematical object may support multiple applications without changing its underlying mathematical definition.
- Mathematical game theory, recreational games, and computer game implementation are distinct classification contexts.
- Relational game systems distinguish generated states, admissible transitions, observations, and rendered representations.
- Classification metadata should preserve primary placement, secondary references, and source provenance.
- Detailed DDC subdivisions are provisional until verified against the current official Dewey schedules.

## References
- https://www.oclc.org/en/dewey.html
- [Relational Wang-tile, Domain-papers](https://github.com/JDRedding/Domain-papers/blob/main/700%E2%80%93799%20Arts/793%E2%80%93795%20Games/Relational%20Wang-tile.md)

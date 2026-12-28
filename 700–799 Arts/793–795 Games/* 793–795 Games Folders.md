# 793–799 Games, Sports & Recreation
**DDC Class 700: Arts & Recreation**
**Repository:** Domain-papers/700–799 Arts/793–795 Games/

## Introduction
The Dewey Decimal Classification (DDC) organizes recreational works by their primary subject and disciplinary treatment.

- 793–795: Indoor games, amusements, skill games, and games of chance.
- 796–799: Athletics, outdoor sports, aquatic and air sports, equestrian activities, and field sports.

Domain-papers follows standard DDC numbering. Repository folders must not redefine established Dewey classifications. Mathematical, computational, historical, and relational treatments may receive separate subject cross-references.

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

## Domain-papers Repository Organization
```text
700–799 Arts/
  793–795 Games/
    793 Indoor Games & Amusements/
    794 Indoor Games of Skill/
    795 Games of Chance/
    README.md
  796 Athletic & Outdoor Sports/
  797 Aquatic & Air Sports/
  798 Equestrian Sports & Animal Racing/
  799 Fishing, Hunting & Shooting/
```

More specific folders may be introduced under 793, 794, or 795 only after confirming their official DDC headings.

Catalog records, templates, and classification documentation may remain in the repository README or an unnumbered administrative folder.

## 793 Indoor Games & Amusements
| DDC | Classification | Examples |
|---|---|---|
| 793 | Indoor games & amusements | Recreational activities |
| 793.2 | Party games | Social and group games |
| 793.3 | Social dancing | Traditional and recreational dances |
| 793.7 | Games not characterized by action | Puzzles, riddles, brainteasers |
| 793.73 | Puzzles | Crosswords, logic puzzles |
| 793.74 | Mathematical puzzles | Number puzzles, Rubik's Cube |

Additional tabletop and role-playing classifications require verification against the official DDC schedules.

## 794 Indoor Games of Skill
| DDC | Classification | Examples |
|---|---|---|
| 794 | Indoor games of skill | Strategic and competitive games |
| 794.1 | Chess | Openings, tactics, strategy |
| 794.2 | Checkers and related games | Draughts and variants |
| 794.6 | Bowling | Indoor bowling games |
| 794.8 | Electronic & computer games | Video games and computer gameplay |

Computer-game mechanics, procedural generation, and historical analysis may remain under 794.8 when the computer game itself is the primary subject.

General software engineering, mathematical algorithms, and historical research may require different primary classifications.

## 795 Games of Chance
| DDC | Classification | Examples |
|---|---|---|
| 795 | Games of chance | Gambling and probability-based games |
| 795.1 | Dice games | Dice-based recreational games |
| 795.3 | Card games | Poker, bridge, card games |
| 795.4 | Tile games | Mahjong and related games |
| 795.8 | Other games of chance | Specialized chance-based games |

Specific subdivisions must be checked before assigning permanent filename prefixes.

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
| Subject | Candidate Primary DDC | Related Classification |
|---|---|---|
| Wang tiles and tiling theory | 511.5 | 794.8 when applied to computer games |
| Relational Wang-tile terrain generation | 794.8 | 511.5 |
| Rubik's Cube solving | 793.74 | 794 |
| Cellular automata | 003.3 | 511.5 |
| Procedural computer-game generation | 794.8 | 005, 006 |
| Mathematical game theory | 519.3 | 794 when applied to recreational games |
| Computer-game engines | 794.8 | 005 |
| Logic puzzles | 793.73 | 511.3 |
| Historical video-game analysis | 794.8 | Historical and computational studies |
| Tabletop role-playing systems | 793 | Specific subdivision to be verified |
| Card probability and strategy | 795.3 | 519 |

These are subject-based candidate classifications, not individually verified catalog assignments.

## Types, Variables & Fundamentals
| Symbol | Type | Definition |
|---|---|---|
| DDC | Classification identifier | Official Dewey Decimal Classification number |
| C | Integer | Main DDC class, e.g., 700 |
| D | Integer | DDC division, e.g., 790 |
| S | Integer | DDC section, e.g., 794 |
| d | Decimal suffix | More specific DDC subdivision |
| A | Artifact | Document, game, image, model, or program |
| P(A) | Classification function | Primary DDC assignment of artifact A |
| X(A) | Set of classifications | Secondary subject cross-references |
| G | Game system | States, actions, rules, transitions, observations |
| R | Rule set | Constraints on actions and transitions |
| Q | State space | Set of admissible game states |
| U | Action set | Available player or system actions |
| T | Transition function or kernel | State evolution |
| O | Observation function | Observable representation |
| V | Observation space | Visible or measurable representations |
| q_t | State | Game state at step t |
| u_t | Action | Action applied at step t |
| v_t | Observation | Representation observed at step t |

## General Game-System Model
Let Q be the state space, U the action space, R the rule set, T the transition function, and O the observation function.

$$
G=(Q,U,R,T,O)
$$

For deterministic games:

$$
T:Q\times U\rightarrow Q
$$

$$
q_{t+1}=T(q_t,u_t)
$$

$$
O:Q\rightarrow V
$$

$$
v_t=O(q_t)
$$

For stochastic games, define a transition probability kernel:

$$
T(q'\mid q,u)\geq 0
$$

$$
\sum_{q'\in Q}T(q'\mid q,u)=1
$$

The summation assumes a finite or countable state space. Continuous state spaces require a probability measure.

These equations describe general game systems and are independent of DDC.

## Classification Principles
1. **Official numbering:** Use established DDC meanings without redefining them.
2. **Primary subject:** Assign each artifact according to its dominant subject and disciplinary treatment.
3. **Secondary subjects:** Preserve mathematical, computational, historical, and interdisciplinary cross-references.
4. **Mathematical structure:** Distinguish abstract theory from recreational applications.
5. **Game implementation:** Classify playable systems by their principal subject.
6. **Computational systems:** Distinguish computer games from general software engineering.
7. **Historical development:** Preserve provenance, chronology, and changes in game structure.
8. **Relational construction:** Distinguish generated states, admissible transitions, observations, and rendered geometry.
9. **Artifact integrity:** Preserve source titles, formats, authorship, and related assets.
10. **Verification:** Confirm detailed DDC subdivisions before renaming or relocating artifacts.

## File Naming Convention
```text
<DDC> <TITLE>.<EXTENSION>
```

Where:
- DDC: Verified Dewey Decimal Classification number.
- TITLE: Descriptive artifact title.
- EXTENSION: File format, such as md, png, jpg, pdf, or ts.

Examples:
```text
793.74 Rubik's Cube solving0.png
794.1 CHESS FUNDAMENTALS.md
794.8 SimCity 2000 (1993).md
794.8 Relational Wang-tile.md
794.8 Galaga, relational.md
```

A filename's DDC prefix must represent its subject classification, not an invented local category.

## Classification Fundamentals
- DDC is a hierarchical subject-classification system.
- Official numbers retain their established meanings.
- Repository folders may group works at broader verified DDC levels.
- More specific classifications should be introduced only after verification.
- Mathematical theory, recreational games, and computational implementations are distinct classification contexts.
- A mathematical object may support multiple applications without changing its definition.
- Relational game systems distinguish state, dynamics, admissibility, observation, and rendering.
- Primary classifications and secondary cross-references should remain separately recorded.
- Classification metadata should preserve subject, provenance, and historical context.

## External References
- [OCLC Dewey Decimal Classification](https://www.oclc.org/en/dewey.html)
- [OCLC DDC 23 Summaries](https://www.oclc.org/content/dam/oclc/dewey/ddc23-summaries.pdf)

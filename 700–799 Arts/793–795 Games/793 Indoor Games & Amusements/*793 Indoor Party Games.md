# Indoor Party Games
- Objective: Define the goal and winning conditions.
- Participation: Match player count, age, and comfort levels.
- Mechanics: Guessing, deduction, bluffing, drawing, movement, cooperation, or competition.
- Structure: Individual, paired, team-based, or free-for-all.
- Timing: Establish round duration, turn order, and overall limits.
- Scoring: Use points, successful guesses, completed objectives, or elimination.
- Accessibility: Adapt physical, verbal, and cognitive demands.
- Materials: Prefer paper, pens, cups, balloons, timers, or no equipment for low-cost play.
- Safety: Match movement and activity to available space.

## Variables
- N: Number of players
- T: Time available [min]
- R: Number of rounds
- D: Round duration [s]
- S: Available indoor space [m²]
- E: Physical activity level (low, medium, high)
- C: Social comfort level (low, medium, high)
- K: Number of teams
- P: Points earned
- M: Materials or equipment required
- A: Age suitability

## Basic Game Model
```text
Game = (N, T, R, D, S, E, C, K, P, M, A)
Total timed play: T = R * D / 60
Average players per team: N / K
Total score: P_total = sum(P_round)
```

Constraints:
- N >= minimum supported players
- T <= available party time
- S >= required activity space
- E <= acceptable physical activity level
- M <= available equipment
  
## Game Selection
- Low energy: Codenames, Dixit, Categories, Just One
- Medium energy: Fishbowl, Charades, Spyfall, Picture Telephone
- High energy: Freeze Dance, Sardines, Balloon Keep-Up
- Cooperative: Just One, Human Knot, team challenges
- Competitive: Trivia, Coup, Decrypto, Four Corners
- Minimal equipment: Charades, Two Truths and a Lie, Wink Murder, 5-Second Rule
- Paper-based: Categories, Picture Telephone, Fishbowl

### Recommended Low-Cost Set
1. Fishbowl: Multi-round word guessing.
2. Picture Telephone: Alternating drawings and descriptions.
3. Charades: Silent acting and guessing.
4. Categories: Timed category-based word generation.
5. Wink Murder: Hidden-role social deduction.

## Types
- Icebreakers: Two Truths and a Lie, 5-Second Rule
- Guessing & Wordplay: Charades, Fishbowl, Catchphrase, Codenames, Just One
- Drawing & Creativity: Picture Telephone, Telestrations, Dixit
- Strategy & Deduction: Spyfall, Decrypto, Categories
- Bluffing & Deception: Werewolf/Mafia, Coup, The Resistance, Wink Murder
- Physical & Movement: Freeze Dance, Sardines, Human Knot, Four Corners, Balloon Keep-Up
- Team Challenges: Trivia, Scavenger Hunt, Cup Challenges

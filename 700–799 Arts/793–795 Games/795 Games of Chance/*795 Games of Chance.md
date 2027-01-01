# Games of Chance: Probability, Expected Value, and Risk
Games of chance are games in which random events dominate outcomes. Examples include roulette, craps, lotteries, bingo, slots, baccarat, and dice games. Poker and blackjack combine randomness with strategic decisions.

A game of chance is not necessarily gambling. Gambling generally involves risking something of monetary value on an uncertain outcome; legal definitions vary by jurisdiction.

### Chance, Skill, and Evaluation Horizon
- Chance: Uncertainty introduced by random events.
- Skill: Player ability to influence outcome distributions.
- Decision: Selection among available actions or strategies.
- Horizon: Number of rounds or observations used to evaluate performance.

General conceptual model:

$$
Y=f(R,S,D,H)
$$

Types and variables:
- $Y$: Observed outcome or performance.
- $R$: Random inputs or stochastic events.
- $S$: Player skill or capability.
- $D$: Player decisions or strategy.
- $H$: Evaluation horizon.

This model describes interacting influences; it is not a universal legal or statistical classification.

###  Fundamentals
- Probability quantifies uncertainty over defined outcomes.
- Combinatorics counts possible configurations.
- Conditional probability updates probabilities using information.
- Independence determines when probabilities multiply.
- Expected value measures probability-weighted average return.
- Variance measures dispersion around expectation.
- Standard deviation expresses dispersion in original units.
- House edge measures expected loss relative to wager.
- Binomial models apply to repeated independent binary trials.
- Hypergeometric models apply to sampling without replacement.
- Strategic games require decision-dependent probability models.

The central distinction is between the probability distribution of outcomes and the payoff function assigned to those outcomes. Identical probabilities can produce different expected values, risks, and long-term results.

##  Probability Foundations
Types and variables:
- $\Omega$: Finite sample space.
- $\omega_i\in\Omega$: Elementary outcome.
- $A\subseteq\Omega$: Event.
- $N=|\Omega|$: Number of possible outcomes.
- $m=|A|$: Number of favorable outcomes.
- $P(A)\in[0,1]$: Probability of event $A$.
- $X:\Omega\to\mathbb R$: Random variable.

Sample space:

$$
\Omega=\{\omega_1,\omega_2,\ldots,\omega_N\}
$$

Equally likely outcomes:

$$
P(A)=\frac{|A|}{|\Omega|}=\frac{m}{N}
$$

Unequally likely outcomes:

$$
P(A)=\sum_{\omega\in A}P(\omega)
$$

Probability normalization:

$$
\sum_{\omega\in\Omega}P(\omega)=1
$$

Complement:

$$
P(A^c)=1-P(A)
$$

Conditional probability, $P(B)>0$:

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}
$$

Independent events:

$$
P(A\cap B)=P(A)P(B)
$$

##  Dice Games
Types and variables:
- $D_1,D_2$: Independent fair six-sided dice.
- $X=D_1+D_2$: Sum of two dice.
- $k\in\{2,\ldots,12\}$: Target sum.

Single die:

$$
P(D_i=j)=\frac16,\quad j\in\{1,\ldots,6\}
$$

Two-dice sample space:

$$
|\Omega|=6^2=36
$$

Sum distribution:

$$
P(X=k)=
\begin{cases}
\frac{k-1}{36},&2\le k\le7\\
\frac{13-k}{36},&8\le k\le12
\end{cases}
$$

Numerical example, rolling seven:

$$
P(X=7)=\frac6{36}=\frac16\approx16.6667\%
$$

ASCII distribution (each # represents one favorable ordered pair):

```text
Sum  Ways
 2   #
 3   ##
 4   ###
 5   ####
 6   #####
 7   ######
 8   #####
 9   ####
10   ###
11   ##
12   #
```

##  Roulette: Complete Mathematical Reconstruction
American roulette has 38 pockets: 1-36, 0, and 00. European roulette has 37 pockets: 1-36 and 0.

### Types and Variables
- $N\in\{37,38\}$: Number of pockets.
- $m\in\mathbb N$: Number of covered pockets.
- $p=m/N$: Winning probability.
- $B>0$: Wager [currency].
- $b\ge0$: Net winning payout ratio.
- $X$: Net profit or loss [currency].
- $\mu=E[X]$: Expected net profit [currency].
- $\sigma$: Standard deviation [currency].
- $h$: House edge [dimensionless].
- $n\in\mathbb N$: Number of independent spins.
- $K$: Number of wins over $n$ spins.
- $S_n$: Cumulative net profit [currency].

### Winning Probability

$$
p=\frac mN
$$

For a single-number bet:

$$
P_{\mathrm{American}}=\frac1{38}\approx2.6316\%
$$

$$
P_{\mathrm{European}}=\frac1{37}\approx2.7027\%
$$

### Net Payout Function

$$
X=
\begin{cases}
bB,&\text{win}\\
-B,&\text{loss}
\end{cases}
$$

### Expected Value
By probability-weighted averaging:

$$
E[X]=p(bB)+(1-p)(-B)
$$

Therefore:

$$
\boxed{\mu=B[p(b+1)-1]}
$$

### Fair Payout
A fair wager has zero expected net profit:

$$
0=B[p(b+1)-1]
$$

Solving for the net payout ratio:

$$
\boxed{b_{\mathrm{fair}}=\frac1p-1}
$$

American roulette, single number:

$$
b_{\mathrm{fair}}=38-1=37
$$

Standard casino payout:

$$
b=35
$$

### House Edge
The house edge is the expected player loss divided by the wager:

$$
h=-\frac{E[X]}B
$$

Substitution gives:

$$
\boxed{h=1-p(b+1)}
$$

For a standard American roulette single-number bet:

$$
h=1-\frac1{38}(36)=\frac2{38}
$$

Percentage: 

$$
\boxed{h\approx5.2632}
$$

For standard European roulette bets paying 35:1 on a single number:

$$
h=1-\frac{36}{37}=\frac1{37}\approx2.7027\%
$$

### Numerical Example: $10 Straight-Up Bet
Parameters:

$$
N=38,\quad m=1,\quad B=10,\quad b=35
$$

Winning probability:

$$
p=\frac1{38}\approx0.0263158
$$

Net winning profit:

$$
X_{\mathrm{win}}=35(10)=\$350
$$

Net losing result:

$$
X_{\mathrm{loss}}=-\$10
$$

Expected net profit:

$$
E[X]=\frac1{38}(350)+\frac{37}{38}(-10)
$$

$$
\boxed{E[X]=-\$0.5263}
$$

Expected loss per $10 wager: approximately $0.53.

##  Variance and Risk
Types and variables:
- $\mu=E[X]$: Mean outcome.
- ${Var}(X)$: Variance [currency squared].
- $\sigma_X$: Standard deviation [currency].
- $x_w=bB$: Net winning profit.
- $x_l=-B$: Net losing result.

General discrete variance:

$$
{Var}(X)=\sum_iP(\omega_i)(x_i-\mu)^2
$$

Two-outcome wager:

$$
{Var}(X)=p(x_w-\mu)^2+(1-p)(x_l-\mu)^2
$$

Simplifying:

$$
\boxed{{Var}(X)=p(1-p)B^2(b+1)^2}
$$

Standard deviation:

$$
\boxed{\sigma_X=\sqrt{{Var}(X)}}
$$

For the $10 American roulette straight-up bet:

$$
{Var}(X)=\frac1{38}\frac{37}{38}(10)^2(36)^2
$$

$$
{Var}(X)\approx3320.78
$$

$$
\boxed{\sigma_X\approx\$57.63}
$$

### Repeated Independent Wagers
For independent, identically distributed outcomes:

$$
S_n=\sum_{i=1}^{n}X_i
$$

Expected cumulative profit:

$$
\boxed{E[S_n]=n\mu}
$$

Cumulative variance:

$$
\boxed{{Var}(S_n)=n{Var}(X)}
$$

Cumulative standard deviation:

$$
\boxed{\sigma_{S_n}=\sqrt n\,\sigma_X}
$$

For 100 independent $10 straight-up wagers:

$$
E[S_{100}]=100(-0.5263158)\approx-\$52.63
$$

$$
\sigma_{S_{100}}\approx\sqrt{100}(57.63)=\$576.3
$$

Expected loss scales linearly with the number of wagers; standard deviation scales with its square root. Neither guarantees a particular realized result.

##  Binomial Probabilities
Types and variables:
- $n$: Number of independent trials.
- $k$: Number of wins.
- $p$: Constant probability of winning.
- $K\sim{Binomial}(n,p)$: Win count.

Exactly $k$ wins:

$$
\boxed{P(K=k)=\binom nkp^k(1-p)^{n-k}}
$$

Binomial coefficient:

$$
\binom nk=\frac{n!}{k!(n-k)!}
$$

At least one win:

$$
\boxed{P(K\ge1)=1-(1-p)^n}
$$

No wins:

$$
P(K=0)=(1-p)^n
$$

Numerical example, 10 independent American roulette straight-up bets:

$$
n=10,\quad p=\frac1{38}
$$

$$
P(K\ge1)=1-\left(\frac{37}{38}\right)^{10}
$$

Percentages:

$$
\boxed{P(K\ge1)\approx23.43}
$$

$$
\boxed{P(K=0)\approx76.57}
$$

These calculations assume independent spins and unchanged winning probabilities.

##  Card Games and Combinatorics
Types and variables:
- $N$: Total cards.
- $K$: Cards with a desired property.
- $n$: Number of cards drawn without replacement.
- $k$: Number of desired cards drawn.
- $X$: Number of successes.

Combinations:

$$
\binom nk=\frac{n!}{k!(n-k)!}
$$

Hypergeometric distribution:

$$
\boxed{P(X=k)=\frac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}}
$$

Valid range:

$$
\max(0,n-(N-K))\le k\le\min(n,K)
$$

Example: probability of exactly two aces in a five-card hand from a standard 52-card deck:

$$
P(X=2)=\frac{\binom42\binom{48}3}{\binom{52}5}
$$

$$
=\frac{103776}{2598960}\approx3.993\%
$$

## 8. Lotteries and Bingo
Types and variables:
- $N$: Total available numbers.
- $k$: Numbers selected and drawn.
- $m$: Matching numbers.
- $X$: Match count.

Assume a uniform unordered draw without replacement, with no bonus-number rules.

Perfect match:

$$
\boxed{P(X=k)=\frac1{\binom Nk}}
$$

Exactly $m$ matches:

$$
\boxed{P(X=m)=\frac{\binom km\binom{N-k}{k-m}}{\binom Nk}}
$$

Example: selecting 6 numbers from 49:

$$
\binom{49}6=13983816
$$

$$
P(\text{perfect match})=\frac1{13983816}
$$

Percentage:

$$
\boxed{P\approx0.000007151}
$$

Bingo requires a separate probability model incorporating card structure, draw sequence, winning pattern, and the number of participating cards.

## Slot Machines
Types and variables:
- $r$: Number of reels.
- $s_i$: Symbol on reel $i$.
- $P_i(s_i)$: Probability of that symbol.
- $c=(s_1,\ldots,s_r)$: Symbol combination.
- $g(c)$: Gross payout [currency].
- $B$: Wager [currency].

For independent reels:

$$
\boxed{P(c)=\prod_{i=1}^{r}P_i(s_i)}
$$

Expected gross payout:

$$
E[G]=\sum_cP(c)g(c)
$$

Expected net profit:

$$
E[X]=E[G]-B
$$

Return to player:

$$
\boxed{\mathrm{RTP}=\frac{E[G]}B}
$$

House edge:

$$
\boxed{h=1-\mathrm{RTP}}
$$

These formulas require the actual reel weights, payout table, and bonus rules. They do not assume every displayed symbol is equally likely.

##  Odds and Payout Ratios
Types and variables:
- $p=P(A)$: Event probability.
- $O_f$: Odds in favor.
- $O_a$: Odds against.
- $b_{\mathrm{fair}}$: Fair net payout ratio.

Odds in favor:

$$
O_f=\frac p{1-p}
$$

Odds against:

$$
O_a=\frac{1-p}p
$$

Fair net payout:

$$
\boxed{b_{\mathrm{fair}}=\frac{1-p}p=\frac1p-1}
$$

Fair gross return multiplier:

$$
\boxed{g_{\mathrm{fair}}=\frac1p}
$$

A payout below the fair value produces negative player expectation for a simple win-or-lose wager.

##  Numerical Computation Procedure
```text
1. Define the sample space Omega.
2. Identify favorable event A.
3. Determine whether outcomes are equally likely.
4. Compute p = P(A).
5. Define the wager B and net payout ratio b.
6. Compute expected profit E[X].
7. Compute house edge h = -E[X]/B.
8. Compute variance and standard deviation.
9. Specify trial count n and independence assumptions.
10. Compute exact, cumulative, or conditional probabilities.
11. Compare expected results with possible realized outcomes.
```


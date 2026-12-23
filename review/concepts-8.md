# Fact-check report, share 8

## A. Confirmed errors

### A1. `11-probability.md`, `Poisson process`

Existing text:

```
On the line gaps are independent exponential variables.
```

Replacement:

```
On the line with constant intensity $\lambda$ the gaps are independent exponential variables of mean $1/\lambda$.
```

Reason: Missing hypothesis. The entry allows a general intensity measure, and for a non-constant intensity the gaps are neither exponential nor independent.

Source: Own proof: with intensity measure $m$ the first point $T_1>0$ has $P(T_1>t)=e^{-m((0,t])}$, which is exponential only if $m((0,t])$ is linear in $t$.

### A2. `11-probability.md`, `Fortuin–Kasteleyn model`

Existing text:

```
On $\mathbb Z^2$ the critical point is $\frac{\sqrt q}{1+\sqrt q}$ (Beffara–Duminil-Copin), and the transition is continuous iff $q\le4$.
```

Replacement:

```
On $\mathbb Z^2$, for $q\ge1$, the critical point is $\frac{\sqrt q}{1+\sqrt q}$ (Beffara–Duminil-Copin), and the transition is continuous iff $q\le4$.
```

Reason: Missing hypothesis. The model is defined for all $q>0$, but both theorems are proved only for $q\ge1$, where positive association holds.

Source: https://arxiv.org/abs/1006.5073 (title: "... is critical for $q\ge1$"), https://arxiv.org/abs/2207.02022 (continuity for $1\le q\le4$, discontinuity for $q>4$)

### A3. `11-probability.md`, `KPZ equation`

Existing text:

```
The square is ill defined; $h=\log Z$ with $Z$ the solution of the stochastic heat equation is a solution (Cole–Hopf), and Hairer gave an intrinsic theory.
```

Replacement:

```
The square is ill defined; $h=\frac{2\nu}\lambda\log Z$ with $\partial_tZ=\nu\partial_x^2Z+\frac{\lambda\sqrt D}{2\nu}Z\xi$ is by definition the Cole–Hopf solution, and Hairer gave an intrinsic theory.
```

Reason: Wrong constant for the equation as stated with general $\nu,\lambda,D$; $h=\log Z$ is right only if $\lambda=2\nu$.

Source: Own computation: for $h=c\log Z$ one has $\nu h_{xx}+\frac\lambda2h_x^2=\nu c\frac{Z_{xx}}Z+(\frac{\lambda c^2}2-\nu c)\frac{Z_x^2}{Z^2}$, so $c=2\nu/\lambda$; the noise term $\sqrt D\xi$ then becomes $\frac{\sqrt D}cZ\xi$ (formally, up to the infinite renormalisation constant).

### A4. `15-applied.md`, `Interpolation`

Existing text:

```
Cubic splines have error $O(h^4)$ for $C^4$ functions.
```

Replacement:

```
Cubic splines with prescribed end slopes have error $O(h^4)$ for $C^4$ functions; natural ones in general only $O(h^2)$ near the ends.
```

Reason: Missing boundary condition. The natural cubic spline has error of exact order $h^2$ whenever $f''$ does not vanish at both ends.

Source: https://arxiv.org/abs/2507.05083 (Jarre: error at most $\frac5{384}\|f^{(4)}\|_\infty h^4$ for clamped splines, exact order $h^2$ for natural ones; read through search excerpts). Own check: for $f=x^2$ the error $e=s-f$ is cubic on $[0,h]$ with $e(0)=e(h)=0$, $e''(0)=-2$, $e''(h)\approx0.54$, so $e(h/2)=-\frac{h^2}{16}(e''(0)+e''(h))\approx0.09h^2$.

### A5. `20-more.md`, `Bisection and Brent's method`

Existing text:

```
Brent's combination with interpolation is usually superlinear and never much slower than bisection.
```

Replacement:

```
Brent's combination with interpolation is usually superlinear; in the worst case it needs up to the order of $N^2$ steps where bisection needs $N$.
```

Reason: "Never much slower" is false. Brent's guarantee is only quadratic in the number of bisection steps, and a later paper constructs functions attaining this order (reported example: 2,914 iterations against 77).

Source: https://en.wikipedia.org/wiki/Brent%27s_method ("at most $N^2$ iterations, where $N$ denotes the number of iterations for the bisection method"); sharpness and the example come from a search summary, original paper not opened.

## B. Outdated or status-changed claims

None found.

## C. Suspicions I could not settle

- `11-probability.md`, `Critical percolation threshold`: the Benjamini–Schramm conjecture $p_c<p_u$ on nonamenable transitive graphs is still called open in arXiv 2409.12283 (2024). One search found no later general proof, but several percolation problems were announced as solved in 2026, so this may deserve a dedicated check.
- `20-more.md`, `Chemical reaction network`: "proofs have been announced" agrees with Craciun's preprint (arXiv 1501.02860). I found no evidence that it is accepted. A September 2026 preprint (arXiv 2609.24553) still proves only a special case. The present wording looks accurate.
- `11-probability.md`, `Continuum random tree`: the limit of uniform trees divided by $\sqrt n$ is the tree coded by a constant multiple of the normalised excursion (for uniform labelled trees, $2e$). The entry omits the constant; probably a harmless simplification.
- `11-probability.md`, `Ornstein–Uhlenbeck process`: "the only stationary Gaussian Markov process with continuous paths" ignores the degenerate process constant in time.

## D. Coverage

Read in full, entry by entry: all of `11-probability.md`, all of `15-applied.md`, and the eleven assigned sections of `20-more.md` (stochastic-processes, probability-theory, random-matrix-theory, mathematical-statistics, numerical-analysis, convex-optimization, control-theory, game-theory, signal-processing, mathematical-biology, theory-deep-learning).

Checked on the web, mostly through search summaries rather than by reading the papers: range of $q$ for the Fortuin–Kasteleyn results; Brent's worst case (Wikipedia page opened); spline error orders; Smale's result for five or more species (Wikipedia page opened); status of the Benjamini–Schramm conjecture, of the SLE$_{8/3}$ limit of self-avoiding walk (no proof for lattices found), of the global attractor conjecture (abstract of arXiv 2609.24553 opened), of polynomial pivot rules (open according to a STACS 2026 paper), of planted clique below $\sqrt n$, and of exact semidefinite feasibility in NP. Each status rests on one search, which cannot exclude a very recent announcement.

Checked only by my own reasoning and memory: everything else. This includes all other formulas, constants, attributions and years (also post-2015 ones, such as Duminil-Copin–Goswami–Raoufi–Severo–Yadin, Miller–Sheffield, the Liouville metric, Merrill–Sabharwal, Barak et al., Chen et al., Hastie et al.). Formulas were compared with the known statements and in part recomputed by hand (KPZ, Lotka–Volterra invariant, Kingman duality, spline error); no numerical experiments were run.

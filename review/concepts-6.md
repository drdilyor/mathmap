# Fact-check of concept entries, share 6

## A. Confirmed errors

### A1. `09-analysis.md`, `Fundamental theorem of calculus`

Existing text:

```
In Lebesgue's theory $F(b)-F(a)=\int_a^bF'$ holds iff $F$ is absolutely continuous.
```

Replacement:

```
In Lebesgue's theory $F'$ exists almost everywhere, is integrable and satisfies $F(x)-F(a)=\int_a^xF'$ for all $x\in[a,b]$ iff $F$ is absolutely continuous.
```

Reason: The identity at the two endpoints alone does not imply absolute continuity; it is needed for every $x$.

Source: counterexample: with $c$ the Cantor function, let $F(x)=c(x)$ on $[0,1]$ and $F(x)=c(2-x)$ on $[1,2]$. Then $F'=0$ almost everywhere and $F(2)-F(0)=0=\int_0^2F'$, but $F$ is not absolutely continuous.

### A2. `09-analysis.md`, `Analytic continuation`

Existing text:

```
Homotopic paths give the same result (monodromy theorem).
```

Replacement:

```
Homotopic paths give the same result if continuation is possible along every path of the homotopy (monodromy theorem).
```

Reason: The hypothesis is essential, not a technicality.

Source: counterexample without it: the two half circles from $1$ to $-1$ are homotopic in $\mathbb C$, but continuation of $\log z$ along them gives values differing by $2\pi i$.

### A3. `09-analysis.md`, `Gamma function`

Existing text:

```
It is the only log-convex interpolation of factorials (Bohr–Mollerup).
```

Replacement:

```
It is the only log-convex function on $(0,\infty)$ with $\Gamma(1)=1$ and $\Gamma(s+1)=s\Gamma(s)$ (Bohr–Mollerup).
```

Reason: Uniqueness needs the functional equation for all $s>0$, not only the values at the integers.

Source: counterexample to the existing text: for $\varphi\ne0$ smooth with compact support in $(1,2)$ and small $\varepsilon$, $\Gamma e^{\varepsilon\varphi}$ is still log-convex, because $(\log\Gamma)''$ is bounded below by a positive constant on $[1,2]$, and it has the same values at all positive integers.

### A4. `09-analysis.md`, `Hypergeometric function`

Existing text:

```
Elliptic integrals are the case $a=b=\frac12$, $c=1$.
```

Replacement:

```
The complete elliptic integral of the first kind is $K(k)=\frac\pi2\,{}_2F_1(\frac12,\frac12;1;k^2)$.
```

Reason: The parameters $(\frac12,\frac12;1)$ give only $K$. The complete integral of the second kind has other parameters, and incomplete integrals are not of this form.

Source: expand $(1-k^2\sin^2\theta)^{\mp1/2}$ and integrate over $[0,\pi/2]$: this gives $K$ as stated and $E(k)=\frac\pi2\,{}_2F_1(-\frac12,\frac12;1;k^2)$.

### A5. `09-analysis.md`, `Hyperfinite II1 factor`

Existing text:

```
It is the group algebra $L(G)$ for each amenable group with infinite nontrivial conjugacy classes (Connes).
```

Replacement:

```
It is the group algebra $L(G)$ for each nontrivial countable amenable group with infinite nontrivial conjugacy classes (Connes).
```

Reason: Countability is needed, since the factor is described as having separable predual.

Source: for uncountable $G$, $\ell^2(G)$ is not separable and $L(G)$ does not have separable predual, e.g. $G$ the group of finitely supported permutations of an uncountable set, which is locally finite, hence amenable, with infinite nontrivial conjugacy classes.

### A6. `10-dynamics.md`, `Period three theorem`

Existing text:

```
Each initial behaviour occurs.
```

Replacement:

```
Conversely each nonempty final segment of the order is the set of least periods of some such map.
```

Reason: The sets of least periods are the final segments of the order (closed under passing from $m$ to $n$ when $m\succ n$), not initial ones.

Source: by the theorem itself a set of periods containing $m$ contains all $n$ with $m\succ n$; an initial segment such as $\{3\}$ is therefore impossible. Realisation: https://en.wikipedia.org/wiki/Sharkovskii%27s_theorem (every upper set occurs)

### A7. `10-dynamics.md`, `Billiards`

Existing text:

```
Billiards in smooth strictly convex domains have caustics (Lazutkin).
```

Replacement:

```
Billiards in sufficiently smooth convex domains with boundary of positive curvature have caustics near the boundary (Lazutkin); if the curvature vanishes at a point there are none there (Mather).
```

Reason: Strict convexity allows points of zero curvature, and then Lazutkin's theorem fails.

Source: https://arxiv.org/abs/2102.04914, https://arxiv.org/abs/1309.1008 (seen as search extracts); example: $x^4+y^4\le1$ is strictly convex with four points of zero curvature.

### A8. `10-dynamics.md`, `Orbit equivalence`

Existing text:

```
All free ergodic actions of infinite amenable groups are equivalent (Dye, Ornstein–Weiss); nonamenable groups have continuum many inequivalent ones (Epstein).
```

Replacement:

```
All free ergodic probability-measure-preserving actions of countably infinite amenable groups are equivalent (Dye, Ornstein–Weiss); countable nonamenable groups have continuum many inequivalent ones (Epstein).
```

Reason: Without countability and invariance of the measure the statement is false.

Source: a free ergodic action of $\mathbb R$ has uncountable orbits and one of $\mathbb Z$ countable ones. Free ergodic nonsingular $\mathbb Z$-actions of types II and III are not orbit equivalent.

## B. Outdated or status-changed claims

### B1. `09-analysis.md`, `Restriction conjecture`

Existing text:

```
Known for $n=2$ (Fefferman, Zygmund); in higher dimensions for smaller ranges by multilinear and polynomial methods (Bennett–Carbery–Tao, Bourgain–Guth, Guth).
```

Replacement:

```
Known for $n=2$ (Fefferman, Zygmund); in higher dimensions for smaller ranges by multilinear and polynomial methods (Bennett–Carbery–Tao, Bourgain–Guth, Guth). A proof for all $n$, via local smoothing, was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: The scope page of the Lean files lists spherical extension estimates in the strict conjectured range, as a consequence of local smoothing for the wave equation in every dimension. This is the same announcement as in the Kakeya entry. I found no independent verification.

Source: https://github.com/openai/math/blob/main/lean/docs/079.md, https://github.com/openai/math/blob/main/CONTENTS.md (family 079)

### B2. `10-dynamics.md`, `Hilbert's sixteenth problem`

Existing text:

```
For degree 2 four occur and no bound is known.
```

Replacement:

```
For degree 2 four occur and no bound is established; a finite bound for each degree was announced in September 2026 (OpenAI, not refereed; the Lean files cover only quintic Liénard systems).
```

Reason: The manuscript claims uniform boundedness for every degree. I found no independent confirmation, and the formalisation does not cover the general claim.

Source: https://github.com/openai/math/blob/main/CONTENTS.md (family 143), https://github.com/openai/math/blob/main/lean/docs/143.md

### B3. `10-dynamics.md`, `Allen–Cahn equation and De Giorgi's conjecture`

Existing text:

```
Proved for $n=2,3$ (Ghoussoub–Gui, Ambrosio–Cabré), for $4\le n\le8$ under a limit condition (Savin); false for $n\ge9$ (del Pino–Kowalczyk–Wei).
```

Replacement:

```
Proved for $n=2,3$ (Ghoussoub–Gui, Ambrosio–Cabré), for $4\le n\le8$ under a limit condition (Savin); false for $n\ge9$ (del Pino–Kowalczyk–Wei). An unconditional proof for $n=8$, hence for $n\le8$, was announced in September 2026 (OpenAI, not refereed, without a formalisation).
```

Reason: The case $n=8$ implies the lower ones, by adding variables on which $u$ does not depend. I found no independent treatment.

Source: https://github.com/openai/math/blob/main/CONTENTS.md (family 375, no Lean link)

### B4. `10-dynamics.md`, `Euler equations`

Existing text:

```
In dimension 3 blow-up occurs for $C^{1,\alpha}$ data (Elgindi); with boundary, smooth data also blow up (Chen–Hou, computer-assisted).
```

Replacement:

```
In dimension 3 blow-up occurs for $C^{1,\alpha}$ data with small $\alpha>0$ (Elgindi); with boundary, smooth data also blow up (Chen–Hou, computer-assisted). For smooth periodic data without boundary blow-up was announced in November 2026 (Alpöge–Buckmaster–Coiculescu, preprint with a Lean formalisation).
```

Reason: The entry omits the case of smooth data without boundary, for which a preprint now exists. OpenAI also hosts a manuscript claiming blow-up on $\mathbb R^3$ from smooth compactly supported data. Elgindi's theorem is for small $\alpha$.

Source: https://arxiv.org/abs/2611.26772, https://arxiv.org/abs/1904.04795 (abstract only; the restriction to small $\alpha$ is from memory)

### B5. `10-dynamics.md`, `Billiards`

Existing text:

```
Whether each triangle has a periodic trajectory is open; for angles up to 100° yes (Schwartz), later improved slightly.
```

Replacement:

```
Whether each triangle has a periodic trajectory is a well-known problem: yes for angles up to 100° (Schwartz) and 112.3° (Tokarsky–Garber–Marinov–Moore, computer-assisted); a proof for all polygons was announced in June 2026 (Forni, preprint).
```

Reason: Forni's preprint claims a periodic orbit in every polygon. It is not refereed, and no withdrawal is shown.

Source: https://arxiv.org/abs/2606.10102, https://arxiv.org/abs/1808.06667, https://en.wikipedia.org/wiki/Triangular_billiards

### B6. `10-dynamics.md`, `Three-body problem`

Existing text:

```
Whether planar central configurations are finite in number is known for $n\le4$, and generically for $n=5$.
```

Replacement:

```
For $n$ positive masses, finiteness of the number of planar central configurations is known for $n\le4$ (Hampton–Moeckel) and for generic masses if $n=5$ (Albouy–Kaloshin); for all masses with $n=5$ it was announced in October 2026 (Chen–Tong, Tomar, Liu–Liu, preprints).
```

Reason: Three preprints of October 2026 claim the full five-body case; one has a Lean formalisation.

Source: https://arxiv.org/abs/2610.16107, https://arxiv.org/abs/2610.13100, https://arxiv.org/abs/2610.28168, https://annals.math.princeton.edu/2012/176-1/p10

## C. Suspicions I could not settle

**C1. `10-dynamics.md`, `Attractor`.** "The Lorenz equations have a strange attractor of nonintegral dimension". Dimension greater than 2 is proved for geometric Lorenz attractors (Moreira–Pacifico–Romaña, arXiv:1611.01174), and the usual value 2.06 is numerical. It should pass to the actual equations through Tucker's theorem, but a search extract of arXiv:2611.18087 says that a bound above 2 for the measure on the classical attractor does not seem to be established. I did not settle whether the statement for the set is proved in the literature. A safe wording would drop "of nonintegral dimension" or say "numerically of dimension about 2.06".

**C2. `10-dynamics.md`, `Soliton`.** arXiv:2611.17291 (Chen–Holmer–Shen, November 2026, preprint) claims a counterexample to the fixed-profile form of soliton resolution for the quintic wave equation in $\mathbb R^3$. The entry says "generic solutions" and does not fix the profile, so it is not contradicted.

**C3. `10-dynamics.md`, `Hilbert's sixteenth problem`.** "The proofs are under scrutiny" lumps two proofs together. The sources I found (Yeung, arXiv:2402.12506 and a 2025 article) describe a gap in Ilyashenko's proof only; I found no published gap in Écalle's.

## D. Coverage

**Read in full:** every entry of `09-analysis.md` and `10-dynamics.md`, and in `20-more.md` the sections real-analysis, functional-analysis, operator-algebras, pde, dynamical-systems, hamiltonian-systems. I found no error in the assigned sections of `20-more.md`.

**Checked against a web source** (abstract, catalogue or encyclopedia page; no full paper was read):

- all items in B, except the restriction to small $\alpha$ in Elgindi's theorem, which is from memory;
- the converse of Sharkovskii's theorem (A6), and the caustics in A7; the other items in A rest on the arguments given there;
- completion of the Lean formalisation of the metric Carleson theorem in July 2025 (search extract of arXiv:2609.31334): the entry is right;
- bounds for the Grothendieck constant (search extracts): 2026 preprints sharpen the upper bound to 1.7813, so $1.676<K_G<1.783$ stays true;
- Chen–Hou blow-up with boundary (search extract);
- Lazutkin and Mather on caustics (search extracts);
- wording of the Navier–Stokes and invariant subspace entries. Both are accurate. For the invariant subspace problem, Tao's exposition (arXiv:2612.21477) presents the negative solution as established; Wikipedia names both Anthropic and OpenAI as its origin, and I kept Anthropic, as in `factcheck.md`;
- the $\times2\times3$ conjecture: one search, no announced proof found.

OpenAI's catalogue was searched by family title and keywords for topics in my share. I neither read nor compiled any Lean code; what a formalisation covers is taken from the scope pages.

**Checked only by my own reasoning and memory:** everything else, that is, nearly all classical statements, formulas, constants, attributions and years, and the related ids. This was done by reading, without numerical or computer algebra checks. Local connectivity of the Mandelbrot set was not searched again; `factcheck.md` covers it.

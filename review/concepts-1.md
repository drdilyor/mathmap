# Fact-check, share 1: logic and combinatorics

## A. Confirmed errors

### A1. `01-logic.md`, `Fast-growing hierarchy`

Existing text:

```
The provably total computable functions of PA are those bounded by $f_\alpha$ with $\alpha<\varepsilon_0$, up to elementary operations.
```

Replacement:

```
The provably total computable functions of PA are those computable in time bounded by some $f_\alpha$ with $\alpha<\varepsilon_0$.
```

Reason: Being bounded by $f_\alpha$ is necessary but not sufficient; the bound must be on the computation time.

Source: Counterexample: the provably total functions of PA are uniformly computably enumerable, say $g_0,g_1,\dots$; $h(n)=1$ if $g_n(n)=0$ and $h(n)=0$ otherwise is computable and bounded by 1, but differs from every $g_n$.

### A2. `20-more.md`, `Provably recursive function`

Existing text:

```
for PA those bounded by the fast-growing hierarchy below $\varepsilon_0$.
```

Replacement:

```
for PA those computable in time bounded by a function of the fast-growing hierarchy below $\varepsilon_0$.
```

Reason: Same error as A1: a computable function bounded by a member of the hierarchy need not be provably total.

Source: The diagonal function $h$ in A1.

### A3. `12-combinatorics.md`, `Lorentzian polynomial`

Existing text:

```
Homogeneous polynomials with nonnegative coefficients whose second-order derivatives are quadratic forms with at most one positive eigenvalue, closed under limits, with support condition (Brändén–Huh).
```

Replacement:

```
Homogeneous polynomials of degree $d\ge2$ with nonnegative coefficients and M-convex support, all of whose partial derivatives of order $d-2$ are quadratic forms with at most one positive eigenvalue (Brändén–Huh).
```

Reason: Second-order derivatives of a form of degree $d$ have degree $d-2$, so they are quadratic only for $d=4$; the condition is on derivatives of order $d-2$. The support condition is M-convexity.

Source: https://arxiv.org/abs/1902.03719 (Theorem 2.25)

### A4. `12-combinatorics.md`, `Matroid`

Existing text:

```
A finite set with a rank function $r\le|\cdot|$, monotone and submodular;
```

Replacement:

```
A finite set with an integer-valued rank function on its subsets, $0\le r\le|\cdot|$, monotone and submodular;
```

Reason: Integrality is a necessary axiom; without it one gets more general polymatroids.

Source: Counterexample: on a one-element set $E$ put $r(\emptyset)=0$, $r(E)=1/2$; this is monotone, submodular and $\le|\cdot|$, but not a matroid rank function.

### A5. `12-combinatorics.md`, `Sum-free set and sum–product`

Existing text:

```
Sum-free set and sum–product | conj | incidence-geometry
```

Replacement:

```
Sum–product conjecture | conj | incidence-geometry
```

Reason: The name does not match the text, which is only about the Erdős–Szemerédi sum–product conjecture; sum-free sets do not occur in it.

Source: The entry itself.

## B. Outdated or status-changed claims

### B1. `12-combinatorics.md`, `Hadamard matrix`

Existing text:

```
Existence for each multiple of 4 is conjectured; the least open order is 668.
```

Replacement:

```
Existence for each multiple of 4 is conjectured; matrices of order 668, for about twenty years the least open case, were announced in August 2026 (Alpöge, Voinov and Reynolds-Haertle) and checked by Egan, Kotsireas, London and Ó Catháin (preprint), and the least open order is now 3452.
```

Reason: Matrices were announced for all twelve open orders below 2000, including 668, and a survey preprint by mathematicians verifies them; it lists 61 open orders up to 10000. It gives 3452 as the smallest open order.

Source: https://arxiv.org/html/2610.27175

### B2. `12-combinatorics.md`, `Sidorenko's conjecture`

Existing text:

```
Known for trees, even cycles, complete bipartite graphs and hypercubes.
```

Replacement:

```
Known for trees, even cycles, complete bipartite graphs and hypercubes. A counterexample $H$ with 35 vertices and 66 edges was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: A counterexample to the general statement has been announced. The Lean statement covers the counterexample itself.

Source: https://github.com/openai/math/blob/main/lean/docs/161.md , https://en.wikipedia.org/wiki/Sidorenko%27s_conjecture

### B3. `12-combinatorics.md`, `Sunflower lemma`

Existing text:

```
$C(r)^k$ is conjectured.
```

Replacement:

```
$C(r)^k$ is conjectured; a proof was announced in November 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: A proof of the sunflower conjecture for fixed $r$ has been announced; the bound $C_r^k$ for $k$-element sets is in the scope of the Lean statement.

Source: https://github.com/openai/math/blob/main/lean/docs/379.md , https://en.wikipedia.org/wiki/Sunflower_(mathematics)

### B4. `12-combinatorics.md`, `Szemerédi's theorem`

Existing text:

```
For subsets of $[N]$ without $k$ terms the best general bound is $N\exp(-(\log\log N)^{c_k})$ (Leng–Sah–Sawhney 2024).
```

Replacement:

```
Subsets of $[N]$ without $k$ terms, $k\ge5$, have size at most $N\exp(-(\log\log N)^{c_k})$ for large $N$ (Leng–Sah–Sawhney 2024); a bound $C_kN\exp(-c_k(\log N)^{\varepsilon_k})$ was announced in October 2026 (OpenAI, not yet refereed).
```

Reason: A stronger bound has been announced, so "the best" is no longer safe. The Lean formalisation covers only the consequence for sets with divergent reciprocal sum, not the quantitative bound, so the replacement does not mention Lean.

Source: https://arxiv.org/abs/2402.17995 , https://github.com/openai/math/blob/main/lean/docs/159.md

### B5. `12-combinatorics.md`, `Ramanujan graph`

Existing text:

```
Infinite families are known for $d-1$ a prime power (Lubotzky–Phillips–Sarnak, Margulis, Morgenstern), and bipartite ones for all $d\ge3$.
```

Replacement:

```
Explicit infinite families are known for $d-1$ a prime power (Lubotzky–Phillips–Sarnak, Margulis, Morgenstern), and bipartite ones exist for all $d\ge3$ (Marcus–Spielman–Srivastava). For each fixed $d\ge3$ about 69% of the $d$-regular graphs on $N$ vertices are Ramanujan as $N\to\infty$ (Huang–McKenzie–Yau, preprint 2024).
```

Reason: The text suggests that non-bipartite families are known only for $d-1$ a prime power; the 2024 preprint gives infinitely many for each $d\ge3$.

Source: https://arxiv.org/abs/2412.20263

### B6. `12-combinatorics.md`, `Sum-free set and sum–product`

Existing text:

```
Known with exponent slightly above $4/3$ (Solymosi; Konyagin–Shkredov and others).
```

Replacement:

```
Known with exponent slightly above $4/3$ (Solymosi; Konyagin–Shkredov and others). For finite $A\subset\mathbb R$ the analogous statement is false (Bloom–Sawin–Schildkraut–Zhelezov, preprint 2026).
```

Reason: The integer case is still open, but the version over $\mathbb R$, long conjectured as well, was disproved in May 2026; the counterexamples consist of algebraic integers.

Source: https://arxiv.org/abs/2605.28781

### B7. `20-more.md`, `Cycle double cover conjecture`

Existing text:

```
It suffices to prove it for cubic graphs without 3-edge-colouring, the snarks.
```

Replacement:

```
It suffices to prove it for cubic graphs without 3-edge-colouring, the snarks. A proof was announced in July 2026 (OpenAI, with a Lean formalisation, not yet refereed); Geelen and Oum have written expositions.
```

Reason: A proof has been announced, with expositions by two mathematicians. Their abstracts do not certify correctness; I found no refereed version.

Source: https://arxiv.org/abs/2607.16356 , https://arxiv.org/abs/2607.15399 , https://github.com/openai/cdc-lean

### B8. `20-more.md`, `Crossing number`

Existing text:

```
$\mathrm{cr}(K_n)$ is conjectured to be $\frac14\lfloor\frac n2\rfloor\lfloor\frac{n-1}2\rfloor\lfloor\frac{n-2}2\rfloor\lfloor\frac{n-3}2\rfloor$.
```

Replacement:

```
$\mathrm{cr}(K_n)$ is conjectured to be $\frac14\lfloor\frac n2\rfloor\lfloor\frac{n-1}2\rfloor\lfloor\frac{n-2}2\rfloor\lfloor\frac{n-3}2\rfloor$ (Harary–Hill); a proof was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: A proof of the Harary–Hill formula has been announced.

Source: https://github.com/openai/math/blob/main/lean/docs/165.md

## C. Suspicions I could not settle

- `12-combinatorics.md`, `Latin square`: "Two orthogonal ones exist iff $n\ne1,2,6$". For $n=1$ the single square is orthogonal to itself, so whether 1 belongs in the list depends on whether two different squares are required. The usual statement is "for all $n>1$ except 2 and 6".
- `12-combinatorics.md`, `Rota's conjecture`: kind `thm`, but the full proof announced in 2013 is, as far as I could find, still not published (an outline appeared in the Notices of the AMS in 2014). The text says so correctly; whether the kind should be `conj` is a decision for the owner.
- `12-combinatorics.md`, `Entropy method`: kind `algo`, although it is a proof technique. None of the four kinds fits well.
- `12-combinatorics.md`, `Union-closed sets conjecture`: one arXiv preprint (1711.02665, revised in March 2026) claims a proof. I found no confirmation, and a 2026 journal article still calls the problem open, so I propose no change.
- `12-combinatorics.md`, `Ramanujan graph`: OpenAI also announced (October 2026, unrefereed) deterministic polynomial-time constructions of non-bipartite Ramanujan graphs for each fixed $d\ge3$. I left this out of B5.

## D. Coverage

- Read in full, entry by entry: `01-logic.md`, `12-combinatorics.md`, and in `20-more.md` the sections set-theory, model-theory, proof-theory, computability-theory, enumerative-combinatorics, graph-theory.
- Checked on the web, by abstract, project page, encyclopedia article or search summary, not by reading papers in full: everything in B; the Lorentzian definition (A3); the range of $R(5,5)$; the longest known progression of primes (27 terms); the open status of the density of $K_4^{(3)}$, of the union-closed and reconstruction conjectures, and of a bijection for alternating sign matrices; the publication status of Rota's conjecture; that explicit Steiner systems are known only for $t\le5$. For these last items I found nothing contradicting the text.
- For the OpenAI announcements I read the repository catalogue and, for B2, B3, B4 and B8, the notes on the scope of the Lean files. I did not check any proof or build any Lean file. For B7 I read only a summary of the README of the Lean repository.
- I compared my share with the list of paper titles in the OpenAI repository. A result whose title does not reveal its subject could have been missed. Announcements by others were covered only by the searches above and one community list.
- Everything else, including all remaining attributions, years and formulas in `01-logic.md`, was checked only by my own knowledge and reasoning, without a source. This includes the value $S(5)$, the numerical claims on aperiodic tiles, and the wording of `Hadwiger's conjecture`, which was already updated from the first report.
- A script confirmed that every related id in my share is an existing section name.

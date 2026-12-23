# Fact-check report 7: computation

## A. Confirmed errors

### A1. `13-computation.md`, `Separation logic`

Existing text:

```
The frame rule infers $\{P*R\}c\{Q*R\}$ from $\{P\}c\{Q\}$.
```

Replacement:

```
The frame rule infers $\{P*R\}c\{Q*R\}$ from $\{P\}c\{Q\}$ if $c$ modifies no variable free in $R$.
```

Reason: The side condition is missing, and without it the rule is unsound for programs with mutable variables.

Source: Counterexample: $c$ is $x:=1$, $P=Q=\mathsf{emp}$ and $R$ is $x=0\wedge\mathsf{emp}$. Then $\{P\}c\{Q\}$ holds, but $\{P*R\}c\{Q*R\}$ fails. Side condition: https://en.wikipedia.org/wiki/Separation_logic, https://arxiv.org/abs/1709.07063

### A2. `13-computation.md`, `Definitional equality`

Existing text:

```
In intensional theories it is decidable.
```

Replacement:

```
In intensional Martin-Löf type theory it is decidable; in Lean it is not, and the kernel decides only an approximation (Carneiro).
```

Reason: The general statement fails for Lean, an intensional theory and the main system of this section. Definitional proof irrelevance together with recursion on accessibility proofs makes definitional equality undecidable.

Source: M. Carneiro, The Type Theory of Lean (2019), https://github.com/digama0/lean-type-theory (thesis not opened; its undecidability result was confirmed from search results and Lean Zulip threads)

### A3. `13-computation.md`, `Locality-sensitive hashing`

Existing text:

```
In $\mathbb R^d$ with Euclidean distance, $c$-approximate nearest neighbours are found in time $n^{1/c^2+o(1)}$ with near-linear overhead in space of the same exponent (Andoni–Indyk).
```

Replacement:

```
In $\mathbb R^d$ with Euclidean distance, $c$-approximate near neighbours are found in time $d\,n^{\rho+o(1)}$ using space $n^{1+\rho+o(1)}+dn$ with $\rho=1/c^2$ (Andoni–Indyk), optimal for data-independent hashing; data-dependent hashing achieves $\rho=1/(2c^2-1)$ (Andoni–Razenshteyn).
```

Reason: The space is $n^{1+1/c^2+o(1)}$, which is neither near-linear for fixed $c$ nor of the same exponent as the query time. The dependence on $d$ was also missing.

Source: https://arxiv.org/abs/1501.01062

### A4. `13-computation.md`, `Blum–Shub–Smale machine`

Existing text:

```
Over $\mathbb R$, deciding whether a quartic polynomial has a real zero is NP-complete.
```

Replacement:

```
Over $\mathbb R$, deciding whether a quartic polynomial in several variables has a real zero is complete for the analogue $\mathrm{NP}_{\mathbb R}$ of NP.
```

Reason: The theorem concerns $\mathrm{NP}_{\mathbb R}$, not NP. For integer coefficients in the Turing model the problem is $\exists\mathbb R$-complete, and membership in NP is not known. For one variable the problem is trivial.

Source: https://projecteuclid.org/download/pdf_1/euclid.bams/1183555121, https://arxiv.org/abs/2407.18006

## B. Outdated or status-changed claims

### B1. `13-computation.md`, `Fast Fourier transform`

Existing text:

```
Whether $o(n\log n)$ is possible is open.
```

Replacement:

```
Whether $o(n\log n)$ is possible was long open; circuits of size $n(\log n)^{1/2+o(1)}$ were announced in 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: OpenAI's release states $O_\varepsilon(n(\log n)^{1/2+\varepsilon})$ linear gates and a lower bound $\Omega(n\sqrt{\log n})$ for every finite abelian group, including the complex DFT. I found no independent confirmation.

Source: https://github.com/openai/math/blob/main/lean/docs/130.md

### B2. `13-computation.md`, `Star height problem`

Existing text:

```
For generalised expressions with complement it is not known whether depth above 1 is ever needed.
```

Replacement:

```
For generalised expressions with complement it is not known whether depth above 1 is ever needed; a proof that depth 3 always suffices was announced in 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: The existing sentence is still true. Before this announcement no uniform bound was known.

Source: https://github.com/openai/math/blob/main/lean/docs/134.md, https://en.wikipedia.org/wiki/Generalized_star-height_problem

### B3. `13-computation.md`, `Log-rank conjecture`

Existing text:

```
Lovett proved $O(\sqrt{r}\log r)$ for rank $r$, and Sudakov and Tomon removed the logarithm.
```

Replacement:

```
Lovett proved $O(\sqrt{r}\log r)$ for rank $r$, and Sudakov and Tomon removed the logarithm; preprints of late 2026, largely AI-generated, claim $O(r^{1/3}\log^7(2r))$ (Song–Zhang) and $\exp O(\sqrt{\log r\log\log r})$ (Luo).
```

Reason: The existing sentence is true, but the record is claimed to have changed in November and December 2026. The conjecture itself stays open. None of these preprints is refereed.

Source: https://mathworld.wolfram.com/Log-RankConjecture.html, https://hexagonmath.org/2612.01226v1, https://hexagonmath.org/2612.02635v1

### B4. `clusters/13-computation.md`, `string-algorithms`

Existing text:

```
Edit distance is computed by dynamic programming in $O(n^2)$, and an algorithm in time $O(n^{2-\varepsilon})$ would refute the strong exponential time hypothesis.
```

Replacement:

```
Edit distance is computed by dynamic programming in $O(n^2)$, and an algorithm in time $O(n^{2-\varepsilon})$ would refute the strong exponential time hypothesis, of which a refutation was itself announced in 2026 and is under review.
```

Reason: The implication (Backurs–Indyk) stays true, but it is evidence of hardness only if the hypothesis holds. The announced $2^{o(n)}$ algorithms for $k$-SAT with every fixed $k$ would refute it. I found no claimed exact algorithm in time $O(n^{2-\varepsilon})$.

Source: https://en.wikipedia.org/wiki/Exponential_time_hypothesis, https://github.com/openai/math/blob/main/lean/docs/378.md

## C. Suspicions I could not settle

**C1. `13-computation.md`, `Mathlib`.** The entry calls Mathlib a library for Lean 4 and then the basis of the liquid vector space proof. From memory, that project (finished in 2022) used the Lean 3 version, which was ported to Lean 4 in 2023. I did not check this on the web. It is a simplification rather than an error.

**C2. `13-computation.md`, `Four colour theorem`.** The entry dates Gonthier's formal proof to 2005, the usual date. A search summary reports that Wikipedia's Rocq article says 2002. I kept 2005.

**C3. `13-computation.md`, `Splay tree`, and `clusters/13-computation.md`, `data-structures`.** Dynamic optimality is still open. A July 2026 preprint with Tarjan among its authors proves that splay trees are $\tilde O(\log\log n)$-competitive (https://arxiv.org/abs/2607.18498). This could be added, but nothing in the text is wrong.

**C4. `13-computation.md`, `Parity games`.** A preprint claiming a polynomial algorithm (https://arxiv.org/abs/2511.03752) was withdrawn on 22 November 2026 after a counterexample, so "polynomial time is open" stands.

## D. Coverage

**Read in full.** Every entry of `data/concepts/13-computation.md`; the sections algorithms, data-structures, proof-assistants, type-theory and complexity-theory of `data/concepts/20-more.md`; and the 12 named fields of `data/clusters/13-computation.md`, including their `thm` lines. I found nothing to correct in the five sections of `20-more.md`.

**Checked against a web source.** Some of these were read only as page extracts or search summaries.

- 2026 status of: matrix multiplication exponent, VP versus VNP, unique games, exponential time hypothesis, 3SUM, all-pairs shortest paths, integer multiplication. The existing wording agrees with the sources.
- Fast Fourier transform, generalised star height, log-rank bounds, parity games, dynamic optimality.
- Frame rule, exponents for locality-sensitive hashing, undecidability of Lean's definitional equality, completeness for $\mathrm{NP}_{\mathbb R}$, the Brunerie number.
- For edit distance I only searched for new exact algorithms. For graph isomorphism and learning with errors, one search showed no change of status.

I read the scope pages of OpenAI's repository, not the manuscripts or the Lean code. I did not assess whether any announced proof is correct.

**Checked only by my own reasoning and memory.** Everything else, including the remaining attributions, years and numerical constants. Examples are the bounds for quicksort, Miller–Rabin, HyperLogLog, Karger, Christofides, $k$-server, the switching lemma and hypercontractivity, the 2025 shortest-path and time–space results, the Pythagorean triples numbers, and the AlphaProof and MetaRocq statements.

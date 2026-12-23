# Fact-check, concept entries, share 2 (algebra and representation theory)

## A. Confirmed errors

### A1. `02-algebra.md`, `Symmetric group`

Existing text:

```
All automorphisms are inner except for $n=2$ trivially and $n=6$, where $|\mathrm{Out}(S_6)|=2$.
```

Replacement:

```
All automorphisms are inner except for $n=6$, where $|\mathrm{Out}(S_6)|=2$.
```

Reason: $n=2$ is not an exception to innerness. What fails for $n=2$ is only the triviality of the centre, that is, $S_2\to\mathrm{Aut}(S_2)$ is not injective.

Source: Proof: $S_2$ has order 2, so $\mathrm{Aut}(S_2)=1$ and its only automorphism is the identity, which is inner.

### A2. `02-algebra.md`, `Kazhdan's property (T)`

Existing text:

```
For $\mathrm{Aut}(F_n)$, $n\ge5$, it was proved by computer-assisted sums of squares (Kaluba–Kielak–Nowak).
```

Replacement:

```
For $\mathrm{Aut}(F_n)$, $n\ge4$, it was proved by computer-assisted sums of squares (Nitsche for $n=4$, Kaluba–Nowak–Ozawa for $n=5$, Kaluba–Kielak–Nowak for $n\ge6$).
```

Reason: Incomplete attribution and range: the cited three authors proved $n\ge6$, the case $n=5$ is due to Kaluba, Nowak and Ozawa, and $n=4$ was added by Nitsche.

Source: https://arxiv.org/abs/1812.03456, https://arxiv.org/abs/1712.07167, https://arxiv.org/abs/2009.05134

### A3. `03-representation.md`, `Supercuspidal representation`

Existing text:

```
this is a theorem for $GL_n$ (Bushnell–Kutzo)
```

Replacement:

```
this is a theorem for $GL_n$ (Bushnell–Kutzko)
```

Reason: Misspelt name in an attribution: the author is Philip Kutzko.

Source: C. J. Bushnell, P. C. Kutzko, The admissible dual of GL(N) via compact open subgroups, Annals of Mathematics Studies 129, 1993 (from memory).

### A4. `20-more.md`, `Tight closure`

Existing text:

```
In characteristic $p$, $x\in I^*$ if $cx^{p^e}\in I^{[p^e]}$ for some $c$ not in a minimal prime and all large $e$ (Hochster–Huneke). Rings in which all ideals are tightly closed have mild singularities, corresponding to rational and log terminal ones.
```

Replacement:

```
In characteristic $p$, $x\in I^*$ if $cx^{p^e}\in I^{[p^e]}$ for some $c$ outside all minimal primes and all large $e$ (Hochster–Huneke). Rings in which all ideals are tightly closed correspond to log terminal singularities, those in which parameter ideals are tightly closed to rational ones.
```

Reason: Wrong quantifier: $c$ must avoid every minimal prime, not just one. Also, rational singularities correspond to the weaker condition on parameter ideals (F-rational), not to the condition on all ideals.

Source: Counterexample to the existing wording: in $R=k[x,y]/(xy)$ take $I=0$ and $c=y$, which is not in the minimal prime $(x)$. Then $cx^{p^e}=0$ for all $e$, so $x$ would lie in $0^*$, although $0^*$ is the nilradical, which is 0. The second correction is the theorem of Smith and Hara (F-rational type iff rational singularities) and of Hara and Watanabe (F-regular type iff log terminal, in the Q-Gorenstein case), from memory.

### A5. `20-more.md`, `Nilpotent orbit`

Existing text:

```
Closures carry symplectic singularities (Beauville).
```

Replacement:

```
Normalisations of their closures have symplectic singularities (Panyushev, Beauville).
```

Reason: Symplectic singularities are normal by definition, and some nilpotent orbit closures are not normal. The statement holds for the normalisation; Beauville attributes it to Panyushev.

Source: https://arxiv.org/abs/math/9903070, https://arxiv.org/abs/1603.06105

### A6. `20-more.md`, `Drinfeld centre`

Existing text:

```
The centre of a fusion category in characteristic 0 is modular (Müger).
```

Replacement:

```
The centre of a spherical fusion category over an algebraically closed field of characteristic 0 is modular (Müger).
```

Reason: Missing hypothesis. Modular categories carry a twist, which comes from the spherical structure; for a general fusion category the centre is only known to be a nondegenerate braided fusion category, and whether every fusion category is spherical is open.

Source: https://en.wikipedia.org/wiki/M%C3%BCger%27s_theorem, https://arxiv.org/abs/1203.4180

## B. Outdated or status-changed claims

### B1. `02-algebra.md`, `Inverse Galois problem`

Existing text:

```
Yes for solvable groups (Shafarevich) and for all sporadic simple groups except possibly $M_{23}$.
```

Replacement:

```
Yes for solvable groups (Shafarevich) and for all sporadic simple groups, the last being $M_{23}$ (Huang, Jackson, Lee, Poonen, Pries and Zhang, 2026 preprint, with an explicit polynomial of degree 23).
```

Reason: The missing case was settled in a preprint of August 2026. The general problem stays open, so the kind `conj` is right.

Source: https://arxiv.org/abs/2608.08538

### B2. `02-algebra.md`, `Weyl algebra`

Existing text:

```
That each endomorphism is an automorphism (Dixmier) is stably equivalent to the Jacobian conjecture.
```

Replacement:

```
Dixmier's conjecture that each endomorphism is an automorphism implies the Jacobian conjecture in $n$ variables, so it fails for $n\ge3$ by the counterexample of 2026 to the latter (Alpöge, found with AI); it is open for $n=1$.
```

Reason: The equivalence is a true theorem, but both sides are now false. An explicit map $\mathbb C^3\to\mathbb C^3$ with Jacobian determinant $-2$ and three points with the same image was announced in July 2026. A preprint also refutes the Poisson analogue for two pairs; I leave $n=2$ unmentioned.

Source: https://mathworld.wolfram.com/JacobianConjecture.html, https://isa-afp.org/entries/Jacobian_Counterexample.html, https://en.wikipedia.org/wiki/Dixmier_conjecture. I recomputed the map given by MathWorld in exact arithmetic: the determinant is $-2$, and $(0,0,-\frac14)$, $(1,-\frac32,\frac{13}2)$, $(-1,\frac32,\frac{13}2)$ all map to $(-\frac14,0,0)$. For $n>3$ add identity coordinates.

### B3. `02-algebra.md`, `Group ring`

Existing text:

```
the zero divisor conjecture is open.
```

Replacement:

```
counterexamples to the zero divisor conjecture in positive characteristic were announced in 2026 (OpenAI over $\mathbb F_2$, with a Lean formalisation; Ivanov, Mghirbi–Douglas in preprints), and it is open in characteristic 0.
```

Reason: Counterexample over $\mathbb F_2$ announced by OpenAI, extended to odd characteristic in independent preprints. None is refereed as far as I found.

Source: https://github.com/openai/math/blob/main/lean/docs/196.md, https://arxiv.org/abs/2610.17662, https://arxiv.org/abs/2611.04599, https://mathworld.wolfram.com/KaplanskyZero-DivisorConjecture.html

### B4. `02-algebra.md`, `Thompson's group F`

Existing text:

```
It is finitely presented, has no free subgroup of rank 2 (Brin–Squier), and whether it is amenable is open.
```

Replacement:

```
It is finitely presented and has no free subgroup of rank 2 (Brin–Squier). Whether it is amenable was a long-standing question; a proof that it is not was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed; exposition by Kim and Lodha).
```

Reason: Non-amenability was announced, with a Lean formalisation of the statement for the standard group, and a human-written exposition followed.

Source: https://github.com/openai/math/blob/main/lean/docs/248.md, https://arxiv.org/abs/2610.18360

### B5. `03-representation.md`, `Kazhdan–Lusztig polynomial`

Existing text:

```
Whether $P_{x,w}$ depends only on the poset $[x,w]$ is the combinatorial invariance conjecture.
```

Replacement:

```
That $P_{x,w}$ depends only on the poset $[x,w]$ is the combinatorial invariance conjecture, for which a proof was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: A proof for arbitrary Coxeter systems was announced, with a Lean formalisation of the full statement. I found no independent treatment; the independent partial results (coefficient of $q$, intervals of length at most 6) are of January 2026.

Source: https://github.com/openai/math/blob/main/lean/docs/168.md, https://arxiv.org/abs/2601.07793

## C. Suspicions I could not settle

**C1. `02-algebra.md`, `Burnside problem`: "Exponent 5 with two generators is open."** One web search and the headings of OpenAI's catalogue show no change, but the newest source I saw (Wikipedia) dates its statement to 2020.

**C2. `02-algebra.md`, `Weyl algebra`, rank 2.** The appendix of arXiv:2608.23777 (Long) gives a nonautomorphic endomorphism of the fourth Weyl algebra; its main text refutes the Poisson conjecture for two pairs. Wikipedia still lists the Dixmier conjecture as open for $n=1,2$, and for $n=1$ also mentions a proposed proof (Zheglov, arXiv:2410.06959). I did not settle either case.

**C3. `06-algebraic-geometry.md`, `Jacobian conjecture` (outside my share).** The entry says the conjecture "is open for all $n\ge2$". This is false for $n\ge3$; see B2. Whoever reviews that file should correct it.

## D. Coverage

**Read in full:** all entries of `02-algebra.md` and `03-representation.md`, and in `20-more.md` the sections group-theory, ring-theory, commutative-algebra, galois-theory, lie-groups, lie-algebras, finite-group-representations, geometric-representation-theory and tensor-categories. One critical reading of each entry.

**Checked against a web source** (abstracts, encyclopedia pages, scope pages or search summaries, not full papers): M23; the Jacobian and Dixmier conjectures; the zero divisor conjecture; Thompson's group F; combinatorial invariance; property (T) for $\mathrm{Aut}(F_n)$; the McKay conjecture (entry correct; the paper has appeared, Annals of Mathematics 203 (3), 2026); symplectic singularities of nilpotent orbit closures; modularity of the Drinfeld centre; exhaustion of supercuspidals for $p$ not dividing the order of the Weyl group (search summary only); the exponent 5 Burnside group (see C1). I also read the family headings, not the abstracts, of OpenAI's catalogue (https://github.com/openai/math, `CONTENTS.md`) for results affecting my entries. I neither compiled nor read any Lean code.

**Computed by script:** only the Jacobian counterexample in B2.

**Checked only by my own reasoning and memory:** everything else, that is, the great majority of the entries, including formulas, constants, dimensions, group orders, classical attributions and years. In particular these were not looked up: the number of $p$-groups and its error term, the Burnside bounds (665, Ivanov, Lysenok), the Rubik's cube numbers, Claborn, Douady, Chermak, Ng–Schauenburg, Bruillard–Ng–Rowell–Wang, D'Agnolo–Kashiwara, Voisin, Brenner–Monsky and Gardam. Related ids were read for plausibility, not tested for existence.

# Fact check of the mathmap data

Date of the check: 2026-12-23. "Existing text" and "Replacement" are meant for literal string search and replace; every existing text was checked by script to occur exactly once in the named file.

## A. Confirmed errors

### A1. `15-applied.md`, `continuum-mechanics`

Existing text:

```
In hyperelasticity equilibrium states minimise $\int_\Omega W(\nabla y)\,dx$ with $W$ invariant under rotations, hence not convex; Ball proved existence of minimisers for polyconvex $W$.
```

Replacement:

```
In hyperelasticity equilibrium states minimise $\int_\Omega W(\nabla y)\,dx$ with $W$ invariant under rotations and $W(F)\to\infty$ as $\det F\to0^+$, hence not convex; Ball proved existence of minimisers for polyconvex $W$.
```

Reason: False implication: rotation invariance alone does not exclude convexity.

Source: Counterexample to the existing text: $W(F)=|F|^2$ satisfies $W(RF)=W(F)$ and is convex. Proof of the corrected one ($n=3$): take $R=\mathrm{diag}(-1,-1,1)$. Then $\frac12(I+R)=\mathrm{diag}(0,0,1)$ is singular, and the points $F_t=(1-t)I+tR=\mathrm{diag}(1-2t,1-2t,1)$ have $\det F_t=(1-2t)^2>0$ for $t<\frac12$. Convexity and invariance give $W(F_t)\le W(I)$, which contradicts $W(F_t)\to\infty$ as $t\to\frac12$.

### A2. `15-applied.md`, `network-science`

Existing text:

```
In the symmetric two-community block model with average degrees $a$ within and $b$ between, partial recovery is possible iff $(a-b)^2>2(a+b)$.
```

Replacement:

```
In the symmetric two-community block model with edge probabilities $a/n$ within and $b/n$ between communities, partial recovery is possible iff $(a-b)^2>2(a+b)$.
```

Reason: Wrong normalisation. With edge probabilities $a/n$, $b/n$ a vertex has on average $a/2$ neighbours inside and $b/2$ outside. If $a,b$ were these average degrees, the threshold would be $(a-b)^2>a+b$.

Source: https://arxiv.org/abs/1202.1499 and https://arxiv.org/abs/1311.4115 ($p=a/n$, $q=b/n$)

### A3. `08-geometry.md`, `symmetric-spaces`

Existing text:

```
Lattices in higher-rank semisimple groups are arithmetic (Margulis), and their finite-dimensional representations essentially extend to the ambient group.
```

Replacement:

```
Irreducible lattices in semisimple groups of real rank at least 2 are arithmetic (Margulis), and their finite-dimensional representations essentially extend to the ambient group.
```

Reason: Missing hypothesis. $\Gamma_1\times\Gamma_2\subset SL_2(\mathbb R)\times SL_2(\mathbb R)$ with $\Gamma_i$ non-arithmetic is a non-arithmetic lattice in a rank 2 group.

Source: https://en.wikipedia.org/wiki/Arithmetic_group

### A4. `06-algebraic-geometry.md`, `abelian-varieties`

Existing text:

```
Over a finite field isogeny classes correspond to conjugacy classes of Weil numbers (Honda–Tate).
```

Replacement:

```
Over a finite field $\mathbb F_q$ isogeny classes of simple abelian varieties correspond to conjugacy classes of Weil $q$-numbers (Honda–Tate).
```

Reason: Missing hypothesis: the bijection is for simple abelian varieties.

Source: https://en.wikipedia.org/wiki/Honda%E2%80%93Tate_theorem

### A5. `06-algebraic-geometry.md`, `real-algebraic-geometry`

Existing text:

```
A smooth real plane curve of degree $d$ has at most $\binom{d-1}2+1$ components;
```

Replacement:

```
A smooth real projective plane curve of degree $d$ has at most $\binom{d-1}2+1$ components;
```

Reason: False for affine curves: the hyperbola $xy=1$ ($d=2$) has 2 components, and the bound is 1.

Source: https://en.wikipedia.org/wiki/Harnack%27s_curve_theorem

### A6. `07-topology.md`, `quantum-topology`

Existing text:

```
Vassiliev invariants are universal in the Kontsevich integral.
```

Replacement:

```
The Kontsevich integral is a universal rational Vassiliev invariant.
```

Reason: The statement is the wrong way round: the Kontsevich integral has the universal property, and every rational finite-type invariant factors through it.

Source: https://arxiv.org/abs/math/0003187 (abstract: "it is a universal Vassiliev invariant of knots")

### A7. `07-topology.md`, `coarse-geometry (thm line)`

Existing text:

```
thm: Yu's theorem on coarse embeddings; Bourgain's theorem on expanders; Roe index theorem
```

Replacement:

```
thm: Yu's theorem on coarse embeddings; Non-embeddability of expanders (Matoušek, Gromov); Roe index theorem
```

Reason: Misattribution. That expanders do not embed coarsely in Hilbert space is due to Matoušek and Gromov. Bourgain's 1985 theorem is the upper bound $O(\log n)$ for the distortion of $n$-point metric spaces in Hilbert space (this last sentence is from my own knowledge, not looked up).

Source: https://arxiv.org/abs/0802.2541, https://arxiv.org/abs/0802.3666

### A8. `03-representation.md`, `d-modules`

Existing text:

```
The Riemann–Hilbert correspondence is an equivalence between regular holonomic $\mathcal D$-modules and perverse sheaves, sending a system to its complex of solutions.
```

Replacement:

```
The Riemann–Hilbert correspondence is an equivalence between regular holonomic $\mathcal D$-modules and perverse sheaves, sending a system to its de Rham complex; its complex of solutions gives the dual, contravariant version.
```

Reason: The solution functor $R\mathcal Hom_{\mathcal D}(-,\mathcal O)$ is contravariant, so it is an anti-equivalence. The covariant equivalence is the de Rham functor.

Source: https://en.wikipedia.org/wiki/Riemann%E2%80%93Hilbert_correspondence

### A9. `03-representation.md`, `unitary-representations`

Existing text:

```
For noncompact semisimple Lie groups the nontrivial irreducibles are infinite-dimensional;
```

Replacement:

```
For connected noncompact simple Lie groups the nontrivial irreducibles are infinite-dimensional;
```

Reason: False for semisimple groups with a compact factor: $SL_2(\mathbb R)\times SU(2)$ has nontrivial finite-dimensional unitary representations, through $SU(2)$.

Source: Argument: a finite-dimensional unitary representation of a connected noncompact simple $G$ has a kernel that is discrete or all of $G$, because $\mathfrak g$ is simple. If it is discrete, $\mathfrak g$ embeds in $\mathfrak u(n)$, so $\mathfrak g$ is compact, a contradiction.

### A10. `03-representation.md`, `hecke-algebras`

Existing text:

```
It is the algebra of $B$-biinvariant functions on $G(\mathbb F_q)$.
```

Replacement:

```
For the Weyl group of a split reductive group $G$ over $\mathbb F_q$ it is the algebra of $B(\mathbb F_q)$-biinvariant functions on $G(\mathbb F_q)$.
```

Reason: "It" refers to the Hecke algebra of an arbitrary Coxeter group. The function algebra has dimension $|B\backslash G/B|=|W|$, so the statement needs $W$ to be the finite Weyl group of $G$ (and $q$ a prime power).

Source: Argument: Bruhat decomposition; for infinite or non-crystallographic $W$ (e.g. type $H_3$) there is no such $G$.

### A11. `13-computation.md`, `proof-complexity`

Existing text:

```
Resolution proofs of the pigeonhole principle need exponential size (Haken), as do bounded-depth Frege proofs (Ajtai);
```

Replacement:

```
Resolution proofs of the pigeonhole principle need exponential size (Haken), as do bounded-depth Frege proofs (Krajíček–Pudlák–Woods and Pitassi–Beame–Impagliazzo, improving Ajtai's superpolynomial bound);
```

Reason: Ajtai (1988) proved only a superpolynomial bound; the exponential one is from 1993–1995.

Source: https://en.wikipedia.org/wiki/Proof_complexity

### A12. `13-computation.md`, `quantum-information`

Existing text:

```
Quantum correlations violate Bell's inequality by at most $\sqrt2$.
```

Replacement:

```
Quantum correlations violate the CHSH inequality by at most a factor $\sqrt2$ (Tsirelson).
```

Reason: $\sqrt2$ is a factor ($2\to2\sqrt2$), not an amount, and the bound is for the CHSH inequality; other Bell inequalities have other maximal ratios.

Source: https://en.wikipedia.org/wiki/Tsirelson%27s_bound

### A13. `08-geometry.md`, `riemannian-geometry`

Existing text:

```
A closed simply connected manifold with pointwise $\frac14$-pinched positive curvature is diffeomorphic to a sphere (Brendle–Schoen).
```

Replacement:

```
A closed simply connected manifold with pointwise strictly $\frac14$-pinched positive curvature is diffeomorphic to a sphere (Brendle–Schoen).
```

Reason: The inequality must be strict. $\mathbb{CP}^m$, $m\ge2$, is weakly $\frac14$-pinched; in the weak case locally symmetric spaces also occur. (Brendle and Schoen use "$\frac14$-pinched" for the strict condition, so this makes a convention explicit.)

Source: https://arxiv.org/abs/0705.0766, https://arxiv.org/abs/0705.3963

### A14. `05-number-theory.md`, `galois-cohomology`

Existing text:

```
Over $p$-adic fields, $H^i(K,M)$ and $H^{2-i}(K,M^*(1))$ are dual finite groups.
```

Replacement:

```
Over $p$-adic fields and for finite $M$, $H^i(K,M)$ and $H^{2-i}(K,M^*(1))$ are dual finite groups.
```

Reason: Missing hypothesis: $M$ has to be a finite Galois module.

Source: Counterexample without it: for $M=\mathbb Z$, $H^0(K,\mathbb Z)=\mathbb Z$ is infinite.

### A15. `bridges.txt`, `quantum-topology | quantum-computing`

Existing text:

```
quantum-topology | quantum-computing | Jones polynomial is BQP-complete
```

Replacement:

```
quantum-topology | quantum-computing | Approximating the Jones polynomial is BQP-complete
```

Reason: Only a certain additive approximation at roots of unity is BQP-complete, not the polynomial or its exact evaluation.

Source: https://arxiv.org/abs/quant-ph/0605181, https://arxiv.org/abs/quant-ph/0511096

## B. Outdated or status-changed claims

Many entries in this section go back to AI-generated proofs released between August and December 2026. None of these has appeared in a refereed journal as far as I could see, and I have not checked any of the proofs. I report what the sources say, and the replacements therefore say "announced" or "preprint". You may prefer to wait on some of them; in that case the existing "is open" should at least be softened. Evidence tags in the reasons:

- **[I]** independent written work by other mathematicians that proves, reproves or explains the result.
- **[L]** a Lean formalisation whose published scope statement covers the claim. I read the scope statement, not the Lean code.
- no tag on an AI result: a manuscript only.

### B1. `08-geometry.md`, `complex-geometry`

Existing text:

```
Whether $S^6$ admits a complex structure is unresolved in the sense that no claimed solution is generally accepted.
```

Replacement:

```
In 2026 Alpöge, using Claude, constructed complex structures on $S^6$; Engel gave a self-contained proof (preprint).
```

Reason: [I] The Hopf problem was answered positively in August 2026. There is an independent written proof by Engel, and further constructions by Viaclovsky.

Source: https://arxiv.org/abs/2609.38442, https://arxiv.org/abs/2612.35660, https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_made_with_artificial_intelligence

### B2. `09-analysis.md`, `operator-theory`

Existing text:

```
The invariant subspace problem has a negative answer for Banach spaces (Enflo, Read) and is open for separable Hilbert spaces.
```

Replacement:

```
The invariant subspace problem has a negative answer for Banach spaces (Enflo, Read) and, by an AI-assisted construction of 2026 (preprints), also for separable Hilbert spaces.
```

Reason: [I][L] Counterexample on $\ell^2$ announced in December 2026 by Anthropic, with a Lean proof; exposition by Tao, and further examples by Kmita and Lizama.

Source: https://arxiv.org/abs/2612.21477, https://arxiv.org/abs/2612.20257, https://en.wikipedia.org/wiki/Invariant_subspace_problem

### B3. `09-analysis.md`, `von-neumann-algebras`

Existing text:

```
Whether the free group factors $L(\mathbb F_2)$ and $L(\mathbb F_3)$ are isomorphic is open.
```

Replacement:

```
The free group factors $L(\mathbb F_n)$, $2\le n\le\infty$, are all isomorphic, according to a proof announced in 2026 (OpenAI, with a Lean formalisation).
```

Reason: [I][L] Announced in October 2026. Shlyakhtenko built on it to give a self-contained proof of the corresponding statement for semicircular C*-algebras.

Source: https://github.com/openai/math/blob/main/lean/docs/287.md, https://arxiv.org/abs/2610.19590

### B4. `07-topology.md`, `differential-topology`

Existing text:

```
Whether $S^4$ has an exotic smooth structure is open.
```

Replacement:

```
The existence of an exotic smooth structure on $S^4$ was announced in 2026 (OpenAI, with a Lean formalisation) and is not yet refereed.
```

Reason: [L] Exotic 4-spheres were announced on 4 December 2026 with a Lean proof, which according to Wikipedia was checked by A. Sutherland. Not refereed; one preprint of 6 December says its author knows of no published independent verification.

Source: https://github.com/openai/math/blob/main/lean/docs/381.md, https://arxiv.org/abs/2612.09805, https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_made_with_artificial_intelligence

### B5. `07-topology.md`, `four-manifolds`

Existing text:

```
The smooth Poincaré conjecture in dimension 4 is open.
```

Replacement:

```
A disproof of the smooth Poincaré conjecture in dimension 4 was announced in 2026 (OpenAI, with a Lean formalisation) and is not yet refereed.
```

Reason: [L] Exotic 4-spheres were announced on 4 December 2026 with a Lean proof, which according to Wikipedia was checked by A. Sutherland. Not refereed; one preprint of 6 December says its author knows of no published independent verification.

Source: https://github.com/openai/math/blob/main/lean/docs/381.md, https://arxiv.org/abs/2612.08655, https://en.wikipedia.org/wiki/Exotic_sphere

### B6. `05-number-theory.md`, `iut`

Existing text:

```
Most specialists regard $abc$ as open.
```

Replacement:

```
In December 2026 proofs of $abc$ by other methods, with Lean formalisations, were announced (OpenAI; Alpöge et al. with Claude); they are not yet refereed and do not settle the status of Corollary 3.12.
```

Reason: [L] Two proofs unrelated to IUT. The Lean files compile, but Wikipedia notes that both "await validation that they capture the problem's statement". IUT itself: still disputed; Mochizuki reported on a Lean project in April 2026. The `thm:` line of this field needs no change.

Source: https://en.wikipedia.org/wiki/Abc_conjecture, https://github.com/openai/math/blob/main/lean/docs/383.md, https://en.wikipedia.org/wiki/Inter-universal_Teichm%C3%BCller_theory

### B7. `05-number-theory.md`, `elliptic-curves`

Existing text:

```
this is known when the order is at most 1.
```

Replacement:

```
this is known when the order is at most 1 (Gross–Zagier, Kolyvagin), and a proof in general was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: [L] Announced 19 December 2026, four days before this check; the least tested of the major claims. Boundedness of ranks is still open (record: rank at least 32).

Source: https://github.com/openai/math/blob/main/lean/docs/386.md, https://en.wikipedia.org/wiki/Birch_and_Swinnerton-Dyer_conjecture, https://en.wikipedia.org/wiki/Rank_of_an_elliptic_curve

### B8. `05-number-theory.md`, `diophantine-equations`

Existing text:

```
Decidability over $\mathbb Q$ is open.
```

Replacement:

```
Undecidability over $\mathbb Q$ was announced in 2026 (OpenAI); Bhargava and Burungale prove that $\mathbb Z$ is a Diophantine subset of $\mathbb Q$ (preprint).
```

Reason: [I] Negative answer to Hilbert's tenth problem over $\mathbb Q$. The OpenAI manuscript has no Lean proof, but Bhargava–Burungale give a proof of a stronger statement.

Source: https://arxiv.org/abs/2611.16130, https://arxiv.org/abs/2611.25002

### B9. `05-number-theory.md`, `transcendental-number-theory`

Existing text:

```
Schanuel's conjecture would imply nearly all expected results on exponentials. Apéry proved that $\zeta(3)$ is irrational; whether $e+\pi$ is irrational is unknown.
```

Replacement:

```
Schanuel's conjecture implies nearly all expected results on exponentials, such as the irrationality of $e+\pi$; a proof was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed). Apéry proved that $\zeta(3)$ is irrational.
```

Reason: [L] The Lean scope page includes the algebraic independence of $e$ and $\pi$.

Source: https://github.com/openai/math/blob/main/lean/docs/382.md, https://en.wikipedia.org/wiki/Schanuel%27s_conjecture

### B10. `05-number-theory.md`, `arithmetic-geometry`

Existing text:

```
The Bombieri–Lang conjecture predicts that rational points on a variety of general type are not Zariski dense.
```

Replacement:

```
The Bombieri–Lang conjecture predicts that rational points on a variety of general type are not Zariski dense; proofs of it and of effective height bounds were announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: [L] Same release as *abc* (Vojta's height inequality). If correct, the computable exceptional set and constant bound the height of rational points on a curve of genus $\ge2$, so "no general algorithm to find them is proved" would also be out of date. That deduction is mine.

Source: https://github.com/openai/math/blob/main/lean/docs/383.md, https://arxiv.org/abs/2612.24584

### B11. `05-number-theory.md`, `analytic-number-theory`

Existing text:

```
The Riemann hypothesis is equivalent to $\pi(x)=\mathrm{li}(x)+O(\sqrt x\log x)$.
```

Replacement:

```
The Riemann hypothesis is equivalent to $\pi(x)=\mathrm{li}(x)+O(\sqrt x\log x)$; a proof was announced in November 2026 (Alpöge, with Claude and a Lean formalisation) and is under evaluation.
```

Reason: [L] The existing sentence is still true, but a reader will expect the status. Alpöge announced GRH for Dirichlet $L$-functions on 20 November 2026; OpenAI announced ERH for Dedekind zeta functions on 12 December. The Lean proof was verified by A. Sutherland and the Lean community; no refereed publication, and the Clay Institute waits at least two years. The same applies to "assuming GRH" in `computational-number-theory`.

Source: https://en.wikipedia.org/wiki/Alp%C3%B6ge%27s_proof_of_the_Riemann_hypothesis, https://github.com/openai/math/blob/main/lean/docs/384.md

### B12. `05-number-theory.md`, `sieve-theory`

Existing text:

```
the bound was reduced to 246 by Maynard, Tao and Polymath8b.
```

Replacement:

```
the bound was reduced to 246 by Maynard, Tao and Polymath8b, and to 240 by Stadlmann (preprint, 2026).
```

Reason: Improved in 2026: 240 (Stadlmann), then claims of 236, 212, 186 (OpenAI) and 176 (Song–Yue, 324 pages). The Lean file for 186 is reported to be conditional on analytic estimates, so I propose the smallest human-written bound before those.

Source: https://arxiv.org/abs/2608.31126, https://arxiv.org/abs/2612.03693

### B13. `05-number-theory.md`, `geometry-of-numbers`

Existing text:

```
Extremal lattices give the densest lattice packings, solved for $n\le8$ and $n=24$.
```

Replacement:

```
Extremal lattices give the densest lattice packings, solved for $n\le9$ and $n=24$.
```

Reason: Dimension 9 was settled by enumerating all perfect lattices (Dutour Sikirić–van Woerden, 2025 preprint): $\Lambda_9$ is optimal.

Source: https://arxiv.org/abs/2508.20719

### B14. `06-algebraic-geometry.md`, `moduli-spaces`

Existing text:

```
It is of general type for $g\ge24$ (Harris, Mumford, Eisenbud).
```

Replacement:

```
It is of general type for $g\ge24$ (Harris, Mumford, Eisenbud) and for $g=22,23$ (Farkas–Jensen–Payne).
```

Reason: True but out of date.

Source: https://arxiv.org/abs/2005.00622 (to appear in Cambridge J. Math.)

### B15. `06-algebraic-geometry.md`, `enumerative-geometry`

Existing text:

```
Donaldson–Thomas invariants count ideal sheaves and are conjecturally equivalent on threefolds.
```

Replacement:

```
Donaldson–Thomas invariants count ideal sheaves and are conjecturally equivalent on threefolds; for nef anticanonical bundle and primary insertions this was proved by Pardon.
```

Reason: Pardon's preprint of 2023 proves MNOP for all complex threefolds with nef anticanonical bundle, in particular all Calabi–Yau threefolds, with primary insertions. The entry "MNOP correspondence (toric case)" in the `thm:` line is correct but no longer the best result.

Source: https://arxiv.org/abs/2308.02948

### B16. `08-geometry.md`, `fractal-geometry`

Existing text:

```
Wang and Zahl announced in 2025 a proof that in $\mathbb R^3$ they have dimension 3.
```

Replacement:

```
Wang and Zahl proved in 2025 that in $\mathbb R^3$ they have dimension 3; a proof in all dimensions, via local smoothing, was announced in 2026 (OpenAI, with a Lean formalisation).
```

Reason: The result in $\mathbb R^3$ is accepted (Wang's 2026 Fields Medal was awarded in part for it). [L] The Lean scope page includes: every subset of $\mathbb R^n$ with a unit segment in each direction has Hausdorff dimension $n$.

Source: https://arxiv.org/abs/2502.17655, https://en.wikipedia.org/wiki/Kakeya_set, https://github.com/openai/math/blob/main/lean/docs/079.md, https://arxiv.org/abs/2611.41538

### B17. `08-geometry.md`, `convex-geometry`

Existing text:

```
Klartag and Lehec announced in 2024 a proof of the slicing conjecture.
```

Replacement:

```
Klartag and Lehec proved the slicing conjecture in 2024, using a bound of Guan.
```

Reason: The proof is accepted, and a second, shorter one appeared in November 2026. The step by Guan should be credited.

Source: https://arxiv.org/abs/2412.15044, https://arxiv.org/abs/2412.09075, https://arxiv.org/abs/2611.32328

### B18. `08-geometry.md`, `sub-riemannian-geometry`

Existing text:

```
Whether length minimisers are always smooth is a central problem.
```

Replacement:

```
Length minimisers need not be smooth: Chitour, Jean, Monti, Rifford, Sacchelli, Sigalotti and Socionovo found one in 2025 that is $C^2$ but not $C^3$ (preprint).
```

Reason: The problem has a negative answer.

Source: https://arxiv.org/abs/2501.18920

### B19. `08-geometry.md`, `noncommutative-geometry`

Existing text:

```
The Baum–Connes conjecture computes the K-theory of $C^*_r(G)$ geometrically.
```

Replacement:

```
The Baum–Connes conjecture, proved for many groups, computes the K-theory of $C^*_r(G)$ geometrically; counterexamples were announced in 2026.
```

Reason: Counterexamples without coefficients were announced by OpenAI in September 2026, without a Lean proof. A survey by Lück and Schick discusses them, and related ones by Yu, and treats them as counterexamples.

Source: https://arxiv.org/abs/2612.09636

### B20. `10-dynamics.md`, `fluid-dynamics`

Existing text:

```
In three dimensions global weak solutions exist for finite energy data when $\nu>0$, but their uniqueness and smoothness are open; the latter is a Millennium problem.
```

Replacement:

```
In three dimensions global weak solutions exist for finite energy data when $\nu>0$, but they need not be unique (Hou–Wang–Yang, computer-assisted preprint). Global smoothness is a Millennium problem; blow-up with a smooth force (OpenAI; Lei–Ren) and without force (Alpöge–Buckmaster) was announced in 2026 and is under evaluation.
```

Reason: [I] Forced case: OpenAI, 8 September 2026, with a self-contained simplified proof by Lei and Ren. One arXiv paper found that the original Lean proof does not faithfully represent the written one. Unforced case: manuscript and Lean code of 20 November 2026, not confirmed. The Clay Institute lists the problem as "active". [L] Nonuniqueness of Leray–Hopf solutions was formalised in Lean in December 2026.

Source: https://arxiv.org/abs/2509.25116, https://arxiv.org/abs/2612.04720, https://arxiv.org/abs/2611.41379, https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_existence_and_smoothness

### B21. `10-dynamics.md`, `kinetic-theory`

Existing text:

```
Lanford derived the equation from hard spheres in a dilute limit for short times.
```

Replacement:

```
Lanford derived the equation from hard spheres in a dilute limit for short times; Deng, Hani and Ma extended this to the lifespan of the solution (preprint).
```

Reason: New since 2024.

Source: https://arxiv.org/abs/2408.07818

### B22. `11-probability.md`, `percolation`

Existing text:

```
At $p_c$ there is no infinite cluster for $d=2$ and $d\ge11$; for $3\le d\le10$ this is open.
```

Replacement:

```
At $p_c$ there is no infinite cluster for $d=2$ (Harris, Kesten) and $d\ge11$ (Hara–Slade, Fitzner–van der Hofstad); for $3\le d\le10$ this was proved in 2026 by AI-assisted arguments with Lean formalisations (preprints).
```

Reason: [L] Two approaches: Leder with Claude (August 2026), and OpenAI for all quasi-transitive graphs with $p_c<1$. An arXiv paper of December 2026 treats the result as known and proves polynomial decay. Wikipedia: "not yet been independently digested".

Source: https://github.com/openai/math/blob/main/lean/docs/213.md, https://arxiv.org/abs/2612.24674, https://en.wikipedia.org/wiki/Percolation_theory, https://arxiv.org/abs/1506.07977

### B23. `12-combinatorics.md`, `graph-theory`

Existing text:

```
Hadwiger's conjecture, that graphs without $K_t$ minor are $(t-1)$-colourable, is open for $t\ge7$.
```

Replacement:

```
Hadwiger's conjecture, that graphs without $K_t$ minor are $(t-1)$-colourable, holds for $t\le6$; counterexamples for large $t$ were announced in 2026 (OpenAI, with a Lean formalisation), while $O(t)$ colours suffice (Norin–Steiner, preprint).
```

Reason: [L] The Lean scope page states the disproof, with graphs of independence number at most 2. The linear bound is due to Norin and Steiner, with an explicit constant by Oum, Postle and Wood.

Source: https://github.com/openai/math/blob/main/lean/docs/157.md, https://arxiv.org/abs/2610.05291, https://arxiv.org/abs/2612.07294

### B24. `12-combinatorics.md`, `ramsey-theory`

Existing text:

```
Campos, Griffiths, Morris and Sahasrabudhe improved the upper bound to $(4-\varepsilon)^k$ in 2023.
```

Replacement:

```
Campos, Griffiths, Morris and Sahasrabudhe improved the upper bound to $(4-\varepsilon)^k$ in 2023, and later work reached $3.8^k$ for large $k$ (Gupta–Ndiaye–Norin–Wei).
```

Reason: True but improved. $3.7992^{k+o(k)}$ is from Gupta, Ndiaye, Norin and Wei; computer-assisted preprints of 2026 claim $3.4987^k$ and $3.4451^k$.

Source: https://arxiv.org/abs/2612.04894 (abstract lists the history), https://arxiv.org/abs/2303.09521

### B25. `12-combinatorics.md`, `additive-combinatorics`

Existing text:

```
Kelley and Meka showed that sets without 3-term progressions in $\{1,\dots,N\}$ have at most $N\exp(-c(\log N)^{1/12})$ elements.
```

Replacement:

```
Kelley and Meka showed that sets without 3-term progressions in $\{1,\dots,N\}$ have at most $N\exp(-c(\log N)^{1/12})$ elements; Bloom and Sisask improved the exponent to $1/9$.
```

Reason: The exponent $1/12$ is correct for Kelley–Meka. Later: $1/9$ (Bloom–Sisask 2023) and $1/6$ up to a $\log\log$ factor (Raghavan, 2026 preprint).

Source: https://arxiv.org/abs/2302.07211, https://arxiv.org/abs/2309.02353, https://arxiv.org/abs/2603.27045

### B26. `12-combinatorics.md`, `polytopes (g-theorem)`

Existing text:

```
Adiprasito announced the extension to spheres.
```

Replacement:

```
The extension to spheres was proved by Adiprasito and by Papadakis and Petrotou (preprints).
```

Reason: "Announced" (2018) is out of date: there are independent later proofs, among them Adiprasito–Papadakis–Petrotou. I did not find out whether the 2018 paper has been refereed.

Source: https://arxiv.org/abs/1812.10454, https://arxiv.org/abs/2101.07245

### B27. `12-combinatorics.md`, `polytopes (Hirsch)`

Existing text:

```
a polynomial bound is open.
```

Replacement:

```
a disproof of any polynomial bound in $n$ was announced in 2026 (OpenAI, with a Lean formalisation).
```

Reason: [L] Superpolynomial diameter for simple rational polytopes, November 2026; Gil Kalai reports it as false on his blog.

Source: https://github.com/openai/math/blob/main/lean/docs/380.md, https://gilkalai.wordpress.com/2026/11/28/the-polynomial-hirsch-conjecture-is-false-and-other-big-news-on-linear-programming/ (cited from Wikipedia, not opened)

### B28. `13-computation.md`, `circuit-complexity (exponent)`

Existing text:

```
The exponent of matrix multiplication satisfies $2\le\omega<2.372$.
```

Replacement:

```
The exponent of matrix multiplication satisfies $2\le\omega<2.372$ by the laser method; a proof that $\omega=\frac94$ was announced in 2026 (OpenAI, with a Lean formalisation).
```

Reason: [L] $\omega\le9/4$ over $\mathbb C$ in October 2026, equality over every field in November. Record before that: 2.371177.

Source: https://github.com/openai/math/blob/main/lean/docs/107.md, https://en.wikipedia.org/wiki/Computational_complexity_of_matrix_multiplication

### B29. `13-computation.md`, `circuit-complexity (VP/VNP)`

Existing text:

```
geometric complexity theory attacks the separation through orbit closures and representation theory.
```

Replacement:

```
geometric complexity theory attacks the separation through orbit closures and representation theory, and proofs of $\mathrm{VP}\ne\mathrm{VNP}$ by other methods were announced in November 2026 (Anthropic; OpenAI), both with Lean formalisations.
```

Reason: [L] Two proofs released on 23 November 2026; not refereed.

Source: https://github.com/openai/math/blob/main/lean/docs/379.md, https://en.wikipedia.org/wiki/VP_vs._VNP_problem

### B30. `13-computation.md`, `approximation-hardness`

Existing text:

```
Semidefinite programming approximates Max-Cut within $0.878\ldots$, which is optimal if the unique games conjecture holds.
```

Replacement:

```
Semidefinite programming approximates Max-Cut within $0.878\ldots$, which is optimal if $\mathrm P\ne\mathrm{NP}$ and the unique games conjecture holds; a proof of the latter was announced in 2026 (OpenAI, with a Lean formalisation).
```

Reason: [L] October 2026, with a separate direct NP-hardness proof for Max-Cut. The optimality also needs $\mathrm P\ne\mathrm{NP}$, which the text left out.

Source: https://github.com/openai/math/blob/main/lean/docs/102.md, https://en.wikipedia.org/wiki/Unique_games_conjecture

### B31. `13-computation.md`, `parameterized-complexity`

Existing text:

```
Under the exponential time hypothesis Clique has no $f(k)n^{o(k)}$ algorithm.
```

Replacement:

```
Under the exponential time hypothesis Clique has no $f(k)n^{o(k)}$ algorithm; a refutation of this hypothesis was announced in 2026 and is under review.
```

Reason: [I][L] The implication stays true, but the hypothesis is claimed to be false: OpenAI and Anthropic (October 2026), and an elementary proof by Mazor and Pass. Several arXiv papers build on it. An expert group including Impagliazzo and Paturi is reviewing it.

Source: https://github.com/openai/math/blob/main/lean/docs/378.md, https://en.wikipedia.org/wiki/Exponential_time_hypothesis, https://arxiv.org/abs/2612.27184

### B32. `13-computation.md`, `algorithms`

Existing text:

```
Multiplication of $n$-bit integers takes $O(n\log n)$ operations (Harvey–van der Hoeven).
```

Replacement:

```
Multiplication of $n$-bit integers takes $O(n\log n)$ operations (Harvey–van der Hoeven); faster algorithms were announced in 2026 (OpenAI, with a Lean formalisation).
```

Reason: [L] The existing sentence is true. $O(n(\log n)^{1-\kappa})$ was announced in October 2026 and $n(\log n)^{1/2+o(1)}$ in November, which would disprove the conjectured optimality of $n\log n$.

Source: https://github.com/openai/math/blob/main/lean/docs/109.md, https://github.com/openai/math/blob/main/lean/docs/379.md

### B33. `14-mathphys.md`, `general-relativity`

Existing text:

```
the stability of slowly rotating Kerr black holes was shown in work of Klainerman, Szeftel, Giorgi and Shen.
```

Replacement:

```
the stability of slowly rotating Kerr black holes was shown in work of Klainerman, Szeftel, Giorgi and Shen, and Hintz extended it to the full subextremal range (preprint, 2026).
```

Reason: New: nonlinear stability for all subextremal parameters.

Source: https://arxiv.org/abs/2606.28253, https://arxiv.org/abs/2104.11857, https://arxiv.org/abs/2205.14808

### B34. `14-mathphys.md`, `schrodinger-operators`

Existing text:

```
extended states in $d\ge3$ are conjectured but not proved.
```

Replacement:

```
extended states at weak disorder in $d\ge3$ are conjectured, and a proof was announced in 2026 (OpenAI, unrefereed).
```

Reason: Manuscript of September 2026. Its Lean file covers only the location of the spectrum in dimension 2, not extended states. Yang and Yin (December 2026) prove a finite-volume delocalisation result after studying it.

Source: https://github.com/openai/math/blob/main/lean/docs/261.md, https://arxiv.org/abs/2612.36895

### B35. `bridges.txt`, `convex-geometry | symplectic-geometry`

Existing text:

```
convex-geometry | symplectic-geometry | Viterbo ⇒ Mahler; Atiyah convexity
```

Replacement:

```
convex-geometry | symplectic-geometry | Symplectic capacities and Mahler's conjecture; Atiyah convexity
```

Reason: The implication (Artstein-Avidan–Karasev–Ostrover) is a true theorem, but Viterbo's volume–capacity conjecture for convex domains was disproved by Haim-Kislev and Ostrover in 2024, so the label suggests a live route that no longer exists in this form.

Source: https://arxiv.org/abs/2405.16513, https://arxiv.org/abs/1303.4197

## C. Suspicions I could not settle

**C1. Claims that exist only as a manuscript, or whose Lean file does not cover them.** The existing "is open" may be out of date, but I found no independent confirmation, so I propose no replacement. I checked OpenAI's catalogue (https://github.com/openai/math, `CONTENTS.md` and the scope pages) and searched arXiv for independent treatments.

- `ode`: "Hilbert's 16th problem, a uniform bound on limit cycles of polynomial planar systems of degree $d$, is open for $d=2$." OpenAI claims a finite uniform bound for every degree (family 143). The Lean file covers only quintic Liénard systems. arXiv:2610.12218 notes that the manuscript "asserts" finiteness.
- `birational-geometry`: "Abundance is open in dimension at least 4." OpenAI claims log abundance in every dimension in characteristic zero (family 034), without Lean. Six related manuscripts were revised a day after release. A preprint of 11 December 2026 (arXiv:2612.18546) still assumes good minimal models.
- `information-theory`: "The capacity region of the general broadcast channel is unknown." Salek and Smith claim a single-letter characterisation for two receivers (arXiv:2612.20853, 13 December 2026). One preprint, ten days old.
- `general-relativity`: "The cosmic censorship conjectures [...] are open." OpenAI claims strong cosmic censorship locally near two-ended subextremal Kerr data (family 264), without Lean. The general conjectures stay open either way.
- `quantum-field-theory`: Wikipedia says that an existence proof for four-dimensional Yang–Mills theory was announced in October 2026 and checked by a team led by D. Gross, with the mass gap still open. The sentence in the data stays true.

**C2. Borel conjecture in dimension 4** (`surgery-theory`). OpenAI claims homotopy equivalent, non-homeomorphic closed aspherical 4-manifolds (family 320), without Lean. The data states the conjecture without a dimension restriction. My arXiv search found no independent treatment.

**C3. `galois-cohomology`, `thm:` line, "Serre's conjectures I and II".** Conjecture II is listed among key results. Wikipedia says it is proved for all groups over perfect fields but open for some exceptional groups over imperfect fields; I could not trace the source for the perfect case. Safer: "Serre's conjecture I (Steinberg)". Likewise `arithmetic-geometry` lists the Bombieri–Lang conjecture on its `thm:` line although it is a conjecture.

**C4. `algebraic-stacks`, `thm:` line, "Gabriel's theorem".** I could not identify which theorem of Gabriel on stacks is meant. It may be a leftover.

**C5. `stable-homotopy-theory`, dimension 126.** The text ("announced existence in dimension 126 in 2024") matches the source, arXiv:2412.10879. I did not find out whether the paper has been refereed. Not an error.

**C6. `graph-limits`, Aldous–Lyons "in a 2024 preprint".** This is correct, but it is two papers (arXiv:2408.00110 by Bowen, Chapman, Lubotzky and Vidick; arXiv:2501.00173 by Bowen, Chapman and Vidick). I did not find a journal version. Existence of non-sofic groups was also announced in August 2026.

**C7. Fields outside the original 356.** `13-computation.md` had 31 fields when I read it, 12 of them beyond your count. I read them but did not check them to the same standard. One point stands out: `fine-grained-complexity` treats the 3SUM, APSP and strong exponential time hypotheses as live. Alman and Vassilevska Williams reported algorithms refuting the 3SUM and APSP hypotheses in October 2026 (https://en.wikipedia.org/wiki/3SUM). The claimed $2^{o(n)}$ algorithm for $k$-SAT with every fixed $k$ would refute SETH as well, which also affects `string-algorithms` (edit distance).

## D. Coverage

**Read in full.** All 15 files in `data/clusters/` and all of `data/bridges.txt`, from a copy taken at about 21:50 on 2026-12-23. At that time they held 368 fields and 359 bridges, not 356 and about 334: `13-computation.md` already contained 12 additional fields, and I cannot tell which bridges are new. I read each description, `thm:` line and bridge label once, critically. I did not open `data/concepts/`.

**Checked by script.**

- MSC: every code exists in the MSC 2020 source file (msc2020.org). For the five-character codes I also compared the official title with the field and found none wrong. The two- and three-character codes were checked for existence only.
- `pre:`: every id exists and there are no cycles. Reading the lists, I found none clearly backwards.
- Bridges: both ids exist in every line.

**Checked against a web source, usually an arXiv abstract or a Wikipedia article.** I did not read full papers.

- Your examples: telescope conjecture, Kervaire 126, Kakeya in R^3, slicing, Aldous–Lyons, geometric Langlands, Marton, McKay, matrix multiplication, diagonal Ramsey, Kelley–Meka, prime gaps, percolation dimensions, aperiodic monotile, IUT, Kerr, max flow, locally testable codes, André–Oort, MIP\*=RE. For the liquid tensor experiment I looked only at the Wikipedia article on condensed mathematics. Where no entry appears in A or B, the text agreed with the source.
- Attributions of: Isett, Aizenman–Duminil-Copin, Song, Park–Pham, Liu–Xu–Zhuang, Banks–Garza-Vargas–Srivastava, Dauvergne–Ortmann–Virág, Matetski–Quastel–Remenik, Koukoulopoulos–Maynard, Huang, Greenfeld–Tao, Kupiainen–Rhodes–Vargas, Cubitt–Perez-Garcia–Wolf, Bulatov, Zhuk, Ionel–Parker, Alper–Hall–Rydh, Dvir, Brendle–Schoen.
- Every item in A and B, except where the source line gives an argument instead. The Lean column rests on OpenAI's own scope pages; I neither compiled nor read Lean code. A. Sutherland's checks are cited from Wikipedia. Two points rest on search-engine summaries: the attribution of the expander result to Matoušek and Gromov (A7), and the conditional status of the Lean file for the prime gap bound 186 (B12).
- "Still open" statements for which I searched recent arXiv listings and found nothing contradicting them: local connectivity of the Mandelbrot set, volume conjecture, Jones polynomial and the unknot, linearity of mapping class groups, dynamic optimality, log-rank, strong shift equivalence, quantum unique ergodicity, UCT, inverse Galois problem, binary Goldbach, class number one, Morton–Silverman, section conjecture over number fields, Fontaine–Mazur, Littlewood's conjecture, inner models for supercompacts, P versus NP. For Hadamard matrices I used Wikipedia. These were single keyword searches, so absence of a hit is weak evidence.

**Not checked on the web.**

- Lookups that returned nothing: Limaye–Srinivasan–Tavenas, Harvey–van der Hoeven and Nelson (matroids) on arXiv. I believe the data is right about them, from memory.
- "Open" statements I did not search: a logic capturing P, standard conjectures and Tate conjecture, Bohigas–Giannoni–Schmit, KPZ universality for general models beyond one search, soliton resolution beyond one search. For soliton resolution, arXiv:2611.17291 claims a counterexample to one formulation; the text ("known in some cases") does not conflict with it.
- Everything else, that is, the great majority of the classical statements, formulas, constants and attributions, and nearly all bridge labels: checked only by my own reading and knowledge. An error I did not recognise there would not have been caught.

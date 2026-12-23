# Concept entries, share 5: topology and geometry

## A. Confirmed errors

### A1. `07-topology.md`, `Fundamental group`

Existing text:

```
For a reasonable connected space, covers correspond to conjugacy classes of its subgroups. $\pi_1$ of a union is an amalgam (Seifert–van Kampen).
```

Replacement:

```
For a reasonable connected space, connected covers correspond to conjugacy classes of its subgroups. $\pi_1$ of a union of two path connected open sets with path connected intersection is an amalgam (Seifert–van Kampen).
```

Reason: Two hypotheses are missing. Disconnected covers do not correspond to subgroups, and the amalgam statement fails for disconnected intersections.

Source: Counterexample: $S^1$ is a union of two open arcs, whose fundamental groups are trivial, but $\pi_1(S^1)=\mathbb Z$. The trivial two-sheeted cover of a point corresponds to no subgroup.

### A2. `07-topology.md`, `Topological modular forms`

Existing text:

```
Its homotopy maps to integral modular forms with finite kernel and cokernel in each degree, and has period 576.
```

Replacement:

```
Its homotopy has period 576 and maps to the ring of integral modular forms with $\Delta$ inverted; kernel and cokernel are 2- and 3-primary torsion. For the connective version $\mathrm{tmf}$ they are finite in each degree.
```

Reason: The finiteness holds for connective tmf, not for the periodic TMF defined in the entry, and the target of periodic TMF needs $\Delta$ inverted.

Source: Proof: the map hits $2c_6$ but not $c_6$. In the ring with $\Delta$ inverted, the elements $c_6c_4^{3l}\Delta^{-l}$, $l\ge0$, all have weight 6 and give infinitely many independent classes of order 2 in the cokernel in degree 12. Likewise the classes $\eta c_4^{3l}\Delta^{-l}$ make the kernel in degree 1 infinite.

### A3. `07-topology.md`, `Linking number`

Existing text:

```
It is the degree of $(s,t)\mapsto\frac{x(s)-y(t)}{|x(s)-y(t)|}$.
```

Replacement:

```
It is the degree of $(s,t)\mapsto\frac{y(t)-x(s)}{|x(s)-y(t)|}$, $S^1\times S^1\to S^2$.
```

Reason: Sign error. With the standard orientations the degree of the map in the text is minus the Gauss integral given in the previous sentence.

Source: Computation: for $u=(x-y)/|x-y|$ the pulled back area form is $u\cdot(\partial_su\times\partial_tu)=-\frac{(x-y)\cdot(x'\times y')}{|x-y|^3}$, and the antipodal map of $S^2$ has degree $-1$. A numerical integration for a Hopf link gave opposite signs for the text's integral and the text's map, and equal signs after the correction.

### A4. `07-topology.md`, `Baum–Connes conjecture`

Existing text:

```
It implies the Novikov conjecture and the absence of idempotents in $C^*_r(G)$ for torsion-free $G$.
```

Replacement:

```
It implies the Novikov conjecture and the absence of idempotents other than $0,1$ in $C^*_r(G)$ for torsion-free $G$.
```

Reason: The elements 0 and 1 are always idempotents; the Kadison–Kaplansky statement is about nontrivial ones.

Source: Immediate, since $C^*_r(G)$ is unital for discrete $G$.

### A5. `08-geometry.md`, `Pythagorean theorem`

Existing text:

```
Integral solutions are multiples of $(m^2-n^2,2mn,m^2+n^2)$.
```

Replacement:

```
Integral solutions are, up to exchanging $a$ and $b$, integral multiples of $(m^2-n^2,2mn,m^2+n^2)$.
```

Reason: The exchange of the legs is missing.

Source: Counterexample: $(4,3,5)$ is primitive, so it would have to equal $\pm(m^2-n^2,2mn,m^2+n^2)$, but $2mn$ is even and $3$ is odd.

### A6. `08-geometry.md`, `Yamabe problem`

Existing text:

```
Compactness of solutions holds for $n\le24$ and fails for $n\ge25$ (Khuri–Marques–Schoen, Brendle).
```

Replacement:

```
If $M$ is not conformal to the round sphere, the set of solutions is compact for $n\le24$ (Khuri–Marques–Schoen); for $n\ge25$ this fails in general (Brendle, Brendle–Marques).
```

Reason: The round sphere has to be excluded in every dimension: its conformal group is noncompact and gives a noncompact family of solutions. Brendle treated $n\ge52$; the range $25\le n\le51$ is due to Brendle and Marques.

Source: https://arxiv.org/abs/1010.4960

### A7. `08-geometry.md`, `Crystallographic group`

Existing text:

```
There are 17 types for $n=2$, 230 for $n=3$ (219 without distinguishing orientation) and 4783 for $n=4$.
```

Replacement:

```
There are 17 types for $n=2$; 230 for $n=3$ and 4894 for $n=4$ if mirror images are distinguished, otherwise 219 and 4783.
```

Reason: The text mixes two conventions: 230 counts mirror images separately, 4783 does not. The number matching 230 is 4783 + 111 = 4894.

Source: https://journals.iucr.org/a/issues/2002/03/00/au0290/, https://oeis.org/A006227

### A8. `20-more.md`, `Incompressible surface`

Existing text:

```
An embedded two-sided surface, not a sphere, whose $\pi_1$ injects.
```

Replacement:

```
A properly embedded two-sided surface, not a sphere or a disc, whose $\pi_1$ injects.
```

Reason: Discs satisfy the condition trivially. With the definition as written every irreducible 3-manifold would be Haken.

Source: Counterexample: a small embedded disc in a lens space is two-sided with trivial $\pi_1$, but lens spaces are not Haken.

## B. Outdated or status-changed claims

### B1. `07-topology.md`, `Borel conjecture`

Existing text:

```
In dimension 3 it follows from geometrisation.
```

Replacement:

```
In dimension 3 it follows from geometrisation; in dimension 4 a counterexample was announced in October 2026 (OpenAI, without a Lean formalisation, not yet refereed).
```

Reason: The manuscript claims closed aspherical topological 4-manifolds, with a common hyperbolic fundamental group, that are homotopy equivalent but not homeomorphic. The repository has no Lean scope page for it.

Source: https://github.com/openai/math/blob/main/CONTENTS.md (family 320)

### B2. `07-topology.md`, `Hilbert's fifth problem`

Existing text:

```
That a locally compact group acting faithfully on a connected manifold is a Lie group (Hilbert–Smith) is known up to dimension 3 (Pardon).
```

Replacement:

```
That a locally compact group acting faithfully on a connected manifold is a Lie group (Hilbert–Smith) is known up to dimension 3 (Pardon); a proof in all dimensions was announced in October 2026 (OpenAI; Lean formalisations by others are registered, not yet refereed).
```

Reason: A claimed proof exists. OpenAI released no Lean file, but two formalisations by other authors are in the Palomar registry, one with and one without second countability. I read their abstracts, not the code.

Source: https://github.com/openai/math/blob/main/CONTENTS.md (family 304), https://data.palomar-registry.org/api/v1/results?q=Hilbert%20Smith

### B3. `08-geometry.md`, `Closed geodesic`

Existing text:

```
Whether every closed manifold has infinitely many is open, for instance for $S^n$, $n\ge3$.
```

Replacement:

```
Whether every closed manifold has infinitely many is open; for $S^n$, $n\ge3$, a proof was announced in October 2026 (OpenAI, without a Lean formalisation, not yet refereed).
```

Reason: The example named in the text is the case for which a proof was announced. The general question is not claimed.

Source: https://github.com/openai/math/blob/main/CONTENTS.md (family 345)

### B4. `08-geometry.md`, `Hopf conjecture`

Existing text:

```
Both are open.
```

Replacement:

```
Counterexamples to both were given in 2026 preprints: a metric on $S^2\times S^2$ by Brendle and Hung, with a further construction by Li and Petersen, and one on $S^3\times S^3$, where $\chi=0$, by Guo, Fang and Lu (found by an AI system, not yet refereed).
```

Reason: Both halves are affected. $S^3\times S^3$ is closed and 6-dimensional with Euler characteristic zero. I read the abstracts, not the proofs.

Source: https://arxiv.org/abs/2608.19068, https://arxiv.org/abs/2612.08424, https://arxiv.org/abs/2609.11980, https://mathworld.wolfram.com/HopfConjecture.html

### B5. `08-geometry.md`, `Arnold conjecture`

Existing text:

```
The bound by the least number of critical points of a Morse function is open.
```

Replacement:

```
The bound by the least number of critical points of a Morse function is not known; counterexamples were announced in October 2026 (OpenAI, this case without a Lean formalisation, not yet refereed).
```

Reason: Counterexamples with nondegenerate fixed points are claimed from dimension 12 on. The Lean file covers only a different, degenerate example on the quadric threefold.

Source: https://github.com/openai/math/blob/main/CONTENTS.md (family 347), https://github.com/openai/math/blob/main/lean/docs/347.md

### B6. `08-geometry.md`, `Falconer's distance conjecture`

Existing text:

```
In the plane $\dim_HE>5/4$ suffices (Guth–Iosevich–Ou–Wang).
```

Replacement:

```
In the plane $\dim_HE>5/4$ suffices (Guth–Iosevich–Ou–Wang). A proof for all $d$ was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: Announced proof with a formalisation of the statement in every dimension.

Source: https://github.com/openai/math/blob/main/lean/docs/073.md, https://en.wikipedia.org/wiki/Falconer%27s_conjecture

### B7. `08-geometry.md`, `Mahler's conjecture`

Existing text:

```
Known for $n\le3$ (Mahler; Iriyeh–Shibata), and up to a factor $c^n$ in general (Bourgain–Milman).
```

Replacement:

```
Known for $n\le3$ (Mahler; Iriyeh–Shibata), and up to a factor $c^n$ in general (Bourgain–Milman). A proof for all $n$ was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: Announced proof; the formalisation covers the symmetric inequality for every $n$.

Source: https://github.com/openai/math/blob/main/lean/docs/087.md

### B8. `08-geometry.md`, `Erdős distinct distances problem`

Existing text:

```
In dimension $d\ge3$ the conjectured order $n^{2/d}$ is open.
```

Replacement:

```
In dimension $d\ge3$ the order $n^{2/d}$ is conjectured; a proof was announced in October 2026 (OpenAI, without a Lean formalisation, not yet refereed).
```

Reason: Announced proof without Lean. The planar statement of the entry is not affected.

Source: https://github.com/openai/math/blob/main/CONTENTS.md (family 166)

### B9. `08-geometry.md`, `Hadwiger–Nelson problem`

Existing text:

```
It is at least 5 (de Grey 2018) and at most 7.
```

Replacement:

```
It is at least 5 (de Grey 2018) and at most 7; the lower bound 6 was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: Announced improvement of the lower bound, for arbitrary colourings.

Source: https://github.com/openai/math/blob/main/lean/docs/158.md

## C. Suspicions I could not settle

- `07-topology.md`, `Geometrisation theorem`: pieces that are twisted interval bundles over the Klein bottle need care, since the statement asks for finite volume geometry on every piece. Some authors therefore also cut along Klein bottles. I did not settle whether the wording as it stands covers all cases.
- `08-geometry.md`, `Lie algebroid`: "the obstruction is discreteness of monodromy groups" is loose; the criterion is that these groups are uniformly discrete near each point, and the obstruction is the failure of this. I left it as a simplification.
- `08-geometry.md`, `Erdős distinct distances problem`: the bound $O(n^{4/3})$ for unit distances is correct as an upper bound; an improvement $O(n^{4/3-\delta})$ was announced in October 2026 (OpenAI, family 167, with Lean). No change is needed for correctness.
- `07-topology.md`, `Volume conjecture`: Hang (arXiv:2611.09063, preprint) reports counterexamples to the version for all knots, by satellite knots. The entry is restricted to hyperbolic knots, so it is not affected.

## D. Coverage

**Read in full:** every entry of `07-topology.md` and `08-geometry.md`, and the sections algebraic-topology, homotopy-theory, knot-theory, low-dimensional-topology, smooth-manifolds and riemannian-geometry of `20-more.md`.

**Web, original page or abstract read:** the manuscript list, history and the relevant Lean scope pages of github.com/openai/math (I did not read the proofs, nor compile or read Lean code). arXiv abstracts for the metrics on $S^2\times S^2$ and $S^3\times S^3$, the volume conjecture counterexample, Engel on $S^6$, Wang–Zahl, Klartag, Haim-Kislev–Ostrover, exotic aspherical 4-manifolds. The Palomar registry of Lean proofs, by keyword, for the topics of B1–B5, B8 and some others; it had relevant entries only for Hilbert–Smith. MathWorld on the Hopf and volume conjectures. The Wikipedia list of AI results, the parts on topology and geometry.

**Web, search summaries only:** the four-dimensional crystallographic groups, Yamabe compactness, the Kabatiansky–Levenshtein exponent, the status of Lackenby's quasipolynomial algorithm, slice–ribbon, isospectral smooth plane domains, Vassiliev invariants separating knots. For the last five I found no change of status; one keyword search each is weak evidence.

**Updated entries, wording:** those on $S^6$, exotic spheres, the generalised Poincaré conjecture and Kakeya agree with the sources above. For Baum–Connes I confirmed that OpenAI lists counterexamples (family 285) and read the abstract of the survey by Lück and Schick (arXiv:2612.09636), which also calls the Novikov conjecture open.

**Checked only by my own reasoning and knowledge:** everything else, that is, the great majority of statements, formulas, constants and older attributions. One numerical computation was done, for the linking number.

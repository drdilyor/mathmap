# Fact check, share 4: algebraic geometry and mathematical physics

Date of the check: 2026-12-23.

## A. Confirmed errors

### A1. `06-algebraic-geometry.md`, `Flat morphism`

Existing text:

```
Fibres then vary continuously: dimension and, in projective families over a connected base, the Hilbert polynomial are constant.
```

Replacement:

```
Fibres then vary continuously: in projective families over a connected Noetherian base the Hilbert polynomial of the fibres, and hence their dimension, is constant.
```

Reason: As written, the dimension of fibres is claimed constant for every flat morphism; this needs properness or a similar hypothesis.

Source: Counterexample: $S=\mathbb A^1$, $U=S\setminus\{0\}$, $X=S\sqcup(\mathbb A^1\times U)$. It is flat over $S$; the fibre over 0 is a point, the other fibres have dimension 1.

### A2. `06-algebraic-geometry.md`, `Fano variety`

Existing text:

```
In dimension 2 these are $\mathbb P^1\times\mathbb P^1$ and blow-ups of $\mathbb P^2$ in at most 8 points; in dimension 3 there are 105 deformation families of smooth ones. They are rationally connected.
```

Replacement:

```
Over $\mathbb C$ the smooth ones of dimension 2 are $\mathbb P^1\times\mathbb P^1$ and blow-ups of $\mathbb P^2$ in at most 8 points in general position; in dimension 3 there are 105 deformation families of smooth ones. Smooth Fano varieties are rationally connected.
```

Reason: General position and smoothness are missing. Three collinear blown-up points give a curve with $K\cdot C=0$, so $-K$ is not ample; singular Fano varieties need not be rationally connected.

Source: Blow up 3 points on a line $L$: the strict transform has self-intersection $1-3=-2$, so $-K\cdot L=0$. The cone over a plane cubic is a cubic surface with ample $-K=\mathcal O(1)$, but it is birational to $E\times\mathbb P^1$, hence not rationally connected.

### A3. `06-algebraic-geometry.md`, `Chern class`

Existing text:

```
$c_r(E)$ of a bundle of rank $r$ is the class of zeros of a general section.
```

Replacement:

```
$c_r(E)$ of a bundle of rank $r$ is the class of the zero scheme of any section vanishing in codimension $r$.
```

Reason: A general section need not vanish in the right codimension.

Source: $E=\mathcal O(-1)$ on $\mathbb P^n$: the only section is 0, while $c_1(E)=-h\ne0$. The corrected form is Fulton, Intersection Theory, Prop. 14.1 (from memory).

### A4. `06-algebraic-geometry.md`, `Pure motive`

Existing text:

```
The category is abelian for numerical equivalence and only for that adequate equivalence (Jannsen).
```

Replacement:

```
The category is semisimple abelian for numerical equivalence and only for that adequate equivalence (Jannsen, rational coefficients).
```

Reason: Jannsen's equivalence is about "semisimple abelian"; I found no source for the "only" part with "abelian" alone.

Source: https://epub.uni-regensburg.de/26642/1/jannsen10.pdf (theorem as reported in the search result; I did not open the PDF)

### A5. `06-algebraic-geometry.md`, `Quantum cohomology`

Existing text:

```
Semisimple cases define Frobenius manifolds.
```

Replacement:

```
With all classes of $H^*(X)$ as parameters (big quantum product) it is a formal Frobenius manifold, semisimple for example for $\mathbb P^n$.
```

Reason: Semisimplicity is not needed for the Frobenius manifold structure; it is an additional property.

Source: The WDVV equations for the genus 0 potential, the Poincaré pairing and the unit give the structure for every smooth projective $X$ (own reasoning, standard).

### A6. `06-algebraic-geometry.md`, `Hilbert scheme of points and Calogero–Moser space`

Existing text:

```
The union of the latter over $n$ classifies right ideals of the first Weyl algebra (Berest–Wilson).
```

Replacement:

```
The union of the latter over $n\ge0$ classifies nonzero right ideals of the first Weyl algebra up to isomorphism (Berest–Wilson).
```

Reason: The classification is of isomorphism classes, not of ideals.

Source: The ideals $aA_1$, $a\ne0$, are all isomorphic to $A_1$ and correspond to the single point $n=0$, but they are different ideals (e.g. $xA_1\ne A_1$).

### A7. `14-mathphys.md`, `Spin`

Existing text:

```
For spin $\frac12$ observables are combinations of the Pauli matrices.
```

Replacement:

```
For spin $\frac12$ observables are real combinations of the identity and the Pauli matrices.
```

Reason: The identity is missing: Pauli matrices span only the traceless Hermitian matrices.

Source: Hermitian $2\times2$ matrices have real dimension 4; e.g. the projection $\frac12(1+\sigma_z)$ has trace 1.

### A8. `14-mathphys.md`, `Stability of matter`

Existing text:

```
It relies on the Pauli principle; for bosons it behaves like $-N^{7/5}$.
```

Replacement:

```
It relies on the Pauli principle; for bosons it behaves like $-N^{5/3}$ with fixed nuclei, and like $-N^{7/5}$ if the nuclei too are mobile bosons.
```

Reason: The exponent 7/5 needs charges of both signs that are mobile. With fixed nuclei, the usual setting of the theorem as stated, the exponent is 5/3.

Source: https://arxiv.org/abs/math-ph/0401004 and https://arxiv.org/abs/1111.0170 (both exponents, seen in search excerpts only)

### A9. `14-mathphys.md`, `Renormalisation group`

Existing text:

```
the eigenvalues of the linearisation there are critical exponents, which explains universality.
```

Replacement:

```
the eigenvalues of the linearisation there determine the critical exponents, which explains universality.
```

Reason: The eigenvalues are not themselves the exponents.

Source: For rescaling by $b$ a relevant eigenvalue is $b^{y}$, and the correlation length exponent is $\nu=1/y$.

### A10. `14-mathphys.md`, `Wightman axioms`

Existing text:

```
and covariant operator-valued distributions that commute at spacelike distance.
```

Replacement:

```
and covariant operator-valued distributions that commute or anticommute at spacelike distance.
```

Reason: With commutation only, Fermi fields are excluded and the spin–statistics theorem named in the next sentence would have nothing to decide.

Source: The free Dirac field satisfies the axioms with anticommutators; https://en.wikipedia.org/wiki/Wightman_axioms (not opened, standard).

## B. Outdated or status-changed claims

### B1. `06-algebraic-geometry.md`, `Jacobian conjecture`

Existing text:

```
It is open for all $n\ge2$ and reduces to maps of degree 3 in all dimensions (Bass–Connell–Wright).
```

Replacement:

```
It is false for all $n\ge3$: an explicit map of $\mathbb C^3$ with determinant $-2$ takes the same value at three points (Alpöge 2026, found with AI). It is open for $n=2$. The statement for all $n$ had been reduced to maps of degree 3 (Bass–Connell–Wright).
```

Reason: A counterexample in dimension 3 was published in July 2026; adding variables gives all $n\ge3$. Unlike the long AI proofs, this is a finite computation, which I repeated in exact rational arithmetic. Keep the kind `conj` because of $n=2$.

Source: https://arxiv.org/abs/2608.00222, https://en.wikipedia.org/wiki/Jacobian_conjecture. Own check: with $\gamma=2-3xy-x^2z$, $u=1+xy$, the map $F=\left(\frac{u+u^2-\gamma u^3}{x^2},\frac{2+4u-3\gamma u^2}{x},\gamma x\right)$ is polynomial, $\det JF=-2$, and $F(0,0,-\frac14)=F(1,-\frac32,\frac{13}2)=F(-1,\frac32,\frac{13}2)=(-\frac14,0,0)$.

### B2. `06-algebraic-geometry.md`, `Resolution of singularities`

Existing text:

```
In characteristic $p$ it is known up to dimension 3.
```

Replacement:

```
In characteristic $p$ it is known up to dimension 3 (Cossart–Piltant); a Lean proof for all dimensions over perfect fields, by an anonymous author, was made public in December 2026 and has not yet been independently checked.
```

Reason: New announcement, relayed by Bhatt and Kollár, who claim no authorship.

Source: https://en.wikipedia.org/wiki/Resolution_of_singularities, https://officechai.com/ai/anonymous-sender-gives-princeton-mathematicians-a-4-5-million-line-lean-proof-of-resolution-of-singularities-in-positive-characteristic-open-for-60-years/

### B3. `06-algebraic-geometry.md`, `Flip`

Existing text:

```
termination is known in dimension 3 and in special cases.
```

Replacement:

```
termination is known in dimension 3 and in special cases, and proofs for log canonical fourfolds were announced in 2026 (OpenAI; Liu, preprint).
```

Reason: New results in dimension 4. General termination stays open.

Source: https://arxiv.org/abs/2612.29170, https://github.com/openai/math/blob/main/CONTENTS.md (family 056)

### B4. `06-algebraic-geometry.md`, `Tautological ring`

Existing text:

```
Pixton conjectured a complete set of relations; those are known to hold (Pandharipande–Pixton–Zvonkine).
```

Replacement:

```
Pixton found a large set of relations, which hold in cohomology (Pandharipande–Pixton–Zvonkine) and in the Chow ring (Janda). He conjectured that they are complete; a counterexample in very large genus was announced in September 2026 (OpenAI, not yet refereed).
```

Reason: The entry is about the Chow ring, where the proof is Janda's; Pandharipande, Pixton and Zvonkine proved the relations in cohomology. Completeness is now contested by a manuscript without Lean file.

Source: https://arxiv.org/abs/1509.08421, https://github.com/openai/math/blob/main/CONTENTS.md (family 053)

### B5. `06-algebraic-geometry.md`, `Hodge conjecture`

Existing text:

```
It holds for $p=1$ (Lefschetz).
```

Replacement:

```
It holds for $p=1$ (Lefschetz); a proof for abelian fourfolds is in a preprint of Markman (2025), and one for abelian varieties with complex multiplication was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
```

Reason: The conjecture stays open, but there are major new cases. Milne has written an exposition of consequences of the CM case.

Source: https://arxiv.org/abs/2502.03415, https://github.com/openai/math/blob/main/lean/docs/032.md, https://arxiv.org/abs/2612.32557

### B6. `06-algebraic-geometry.md`, `Tate conjecture`

Existing text:

```
Known for divisors on abelian varieties (Tate, Zarhin, Faltings) and on K3 surfaces.
```

Replacement:

```
Known for divisors on abelian varieties (Tate, Zarhin, Faltings) and on K3 surfaces. Proofs for abelian varieties over finite fields in all codimensions, and for divisors on all smooth proper varieties in positive characteristic, were announced in October and December 2026 (OpenAI, not yet refereed).
```

Reason: New announcements. The scope page of the October Lean file excludes the Tate consequence. The Lean coverage of the December paper is reported to be partial.

Source: https://en.wikipedia.org/wiki/Tate_conjecture, https://github.com/openai/math/blob/main/CONTENTS.md, https://arxiv.org/abs/2612.32557

### B7. `14-mathphys.md`, `Anderson localisation`

Existing text:

```
for $d=2$ it is conjectured, and for $d\ge3$ a transition is conjectured.
```

Replacement:

```
for $d=2$ it is conjectured, and for $d\ge3$ absolutely continuous spectrum is conjectured at small $\lambda$. Proofs of both, for uniformly distributed potentials, were announced in September 2026 (OpenAI, not yet refereed).
```

Reason: New announcement. The Lean file proves only which set the spectrum is in dimension 2, not its type, so it does not support the claim.

Source: https://github.com/openai/math/blob/main/lean/docs/261.md, https://github.com/openai/math/blob/main/CONTENTS.md (family 261), https://arxiv.org/abs/2612.36895

### B8. `14-mathphys.md`, `Yang–Mills mass gap`

Existing text:

```
It is a Millennium problem.
```

Replacement:

```
It is a Millennium problem. A proof of the existence part, without the mass gap, was announced in October 2026 (OpenAI, not yet refereed); the mass gap is open.
```

Reason: Wikipedia reports the announcement and a positive statement of a committee (Douglas, Gross, Jaffe, Klebanov, Nekrasov, 9 November 2026). I did not read that statement.

Source: https://en.wikipedia.org/wiki/Yang%E2%80%93Mills_existence_and_mass_gap

## C. Suspicions I could not settle

- `06-algebraic-geometry.md`, `Standard conjectures`: Milne (https://arxiv.org/abs/2612.32557) explains that the 2026 OpenAI releases yield important cases; OpenAI claims the Hodge standard conjecture for abelian varieties in every characteristic. The entry makes no status claim beyond its kind, so nothing in it is wrong.
- `14-mathphys.md`, `Cosmic censorship`: the falsity of the $C^0$ form for Kerr was proved by Dafermos–Luk conditionally on the stability of the Kerr exterior (abstract of https://arxiv.org/abs/1710.01722). That stability is now in the literature for slow rotation and in a 2026 preprint for the full subextremal range, according to review/factcheck.md. "False" is therefore defensible, but rests partly on unrefereed work. OpenAI also claims a revised strong form near two-ended Kerr data (family 264, no Lean file found).
- `14-mathphys.md`, `Cobordism hypothesis`: kind `thm` rests on Lurie's sketch and on the preprint of Grady and Pavlov (https://arxiv.org/abs/2111.01095). I did not find out whether that preprint has been refereed. "And others" was not checked.
- `14-mathphys.md`, `Lieb–Robinson bound`: $C$ depends on the sizes of the supports of $A$ and $B$; the entry does not say so.
- `14-mathphys.md`, `Penrose transform`: the sign of the helicity for $\mathcal O(-2h-2)$ depends on the convention (twistor or dual twistor space). Consistent with one common convention; not looked up.
- Outside my share: `02-algebra.md`, the Weyl algebra entry on Dixmier's conjecture, says that it is stably equivalent to the Jacobian conjecture. Since Dixmier's conjecture for $A_n$ implies the Jacobian conjecture in dimension $n$, the counterexample in B1 makes it false for $n\ge3$. That entry probably needs an update.

## D. Coverage

**Read in full:** all entries of `06-algebraic-geometry.md` and `14-mathphys.md`, and in `20-more.md` the sections algebraic-varieties, scheme-theory, algebraic-curves, moduli-spaces, quantum-field-theory, statistical-mechanics, general-relativity, quantum-mechanics. I found nothing to report in the `20-more.md` sections.

**Computed by program:** only the counterexample in B1 (determinant and three equal values, exact arithmetic). Related ids were compared by script with the field ids in `data/clusters/`; result: all exist.

**Checked against a web source:** the items in B, the Pixton relations (abstracts), Dafermos–Luk, Grady–Pavlov, and by search excerpts only the Jannsen theorem and the boson exponents. I read abstracts, Wikipedia articles, a news article and OpenAI's catalogue and scope pages, not full papers, and checked no Lean code. Wikipedia pages were read through a summarising tool. I scanned the titles in OpenAI's catalogue with keywords for my topics, so a relevant item with an unusual title could be missed. Recent arXiv listings were searched once each for: Hodge conjecture, termination of flips, resolution in positive characteristic, cobordism hypothesis, Pixton's relations, Berry–Tabor, standard conjectures, plane Jacobian conjecture, Anderson model, cosmic censorship.

**Checked only by my own reasoning and memory:** everything else, that is, nearly all classical definitions, formulas, constants, names and years. I recomputed by hand small cases such as the Harer–Zagier formula, the dimer product for the $2\times2$ grid, the canonical bundle and genus formulas, the signature 3 of the cubic surface count and the quantum master equation. Years and attributions of classical results were not looked up. The status of the SYZ and Berry–Tabor/BGS conjectures was not checked beyond the searches above.

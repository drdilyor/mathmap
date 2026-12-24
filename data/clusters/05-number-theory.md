# nt | Number Theory | #ffa53d

## elementary-number-theory | Elementary number theory | 3 | 11A
near: algebraic-number-theory analytic-number-theory diophantine-equations
pre:
thm: Unique factorisation; Quadratic reciprocity; Fermat–Euler theorem; Chinese remainder theorem
Studies divisibility, congruences and primes in $\mathbb Z$ by direct means. The group $(\mathbb Z/n)^\times$ has order $\varphi(n)$ and is cyclic iff $n=1,2,4,p^k$ or $2p^k$ with $p$ an odd prime. For distinct odd primes, $\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}2\frac{q-1}2}$; this law is the first case of class field theory. A prime $p$ is a sum of two squares iff $p\not\equiv3\pmod4$, and every positive integer is a sum of four squares.

## algebraic-number-theory | Algebraic number theory | 3 | 11R
near: galois-theory class-field-theory local-fields commutative-algebra
pre: galois-theory commutative-algebra elementary-number-theory
thm: Finiteness of the class number; Dirichlet's unit theorem; Unique factorisation of ideals; Hermite–Minkowski theorem
Studies finite extensions $K/\mathbb Q$ and their rings of integers $\mathcal O_K$. These are Dedekind domains, so ideals factor uniquely into primes, although elements need not; the finite class group measures the failure. The unit group is $\mathcal O_K^\times\cong\mu_K\times\mathbb Z^{r_1+r_2-1}$. The residue of $\zeta_K$ at $s=1$ combines class number, regulator and discriminant. Whether infinitely many real quadratic fields have class number 1 is unknown.

## analytic-number-theory | Analytic number theory | 3 | 11M, 11N
near: l-functions sieve-theory additive-number-theory complex-analysis
pre: complex-analysis elementary-number-theory
thm: Prime number theorem; Dirichlet's theorem on primes in progressions; Bombieri–Vinogradov theorem; Vinogradov's mean value theorem
Uses complex and harmonic analysis to study the distribution of arithmetic objects. The Euler product $\zeta(s)=\prod_p(1-p^{-s})^{-1}$ connects primes with zeros of $\zeta$: the prime number theorem $\pi(x)\sim x/\log x$ is equivalent to $\zeta(1+it)\ne0$. The Riemann hypothesis is equivalent to $\pi(x)=\mathrm{li}(x)+O(\sqrt x\log x)$; a proof was announced in November 2026 (Alpöge, with Claude and a Lean formalisation) and is under evaluation. The Bombieri–Vinogradov theorem gives a bound of the strength of GRH on average over moduli up to about $\sqrt x$.

## l-functions | L-functions | 2 | 11M
near: analytic-number-theory automorphic-forms random-matrix-theory galois-representations
pre: analytic-number-theory
thm: Hecke's functional equation; Chebotarev density theorem; Deligne's analogue of RH over finite fields; Selberg's theorem on critical zeros
Dirichlet series with an Euler product, conjecturally or provably with meromorphic continuation and a functional equation $s\leftrightarrow1-s$. They are attached to characters, Galois representations, varieties and automorphic forms, and Langlands's conjectures predict that all are automorphic. Special values encode arithmetic invariants, as in the analytic class number formula and the conjectures of Birch–Swinnerton-Dyer and Bloch–Kato. The statistics of zeros agree, as far as can be proved or computed, with eigenvalues of random unitary matrices.

## sieve-theory | Sieve theory | 1 | 11N35
near: analytic-number-theory additive-number-theory
pre: analytic-number-theory
thm: Chen's theorem; Friedlander–Iwaniec theorem; Zhang–Maynard bounded gaps theorem; Selberg sieve
Estimates how many elements of a set avoid prescribed residue classes modulo many primes. Upper bounds are often of the correct order of magnitude, but the parity problem prevents pure sieves from detecting primes. Chen proved that each sufficiently large even integer is $p+n$ with $n$ having at most two prime factors. Zhang showed in 2013 that $\liminf(p_{n+1}-p_n)<\infty$; the bound was reduced to 246 by Maynard, Tao and Polymath8b, and to 240 by Stadlmann (preprint, 2026). Friedlander and Iwaniec found infinitely many primes $a^2+b^4$.

## additive-number-theory | Additive number theory & circle method | 1 | 11P
near: analytic-number-theory additive-combinatorics fourier-analysis partitions-q-series
pre: analytic-number-theory fourier-analysis
thm: Vinogradov's three primes theorem; Hilbert–Waring theorem; Helfgott's ternary Goldbach theorem
Studies representations of integers as sums from a given set such as primes or $k$-th powers. The circle method of Hardy, Littlewood and Ramanujan writes the number of representations as $\int_0^1S(\alpha)^se^{-2\pi in\alpha}d\alpha$ and extracts the main term from neighbourhoods of rationals with small denominator. Waring's problem asks for the least $s=G(k)$ sufficient for all large $n$. Every odd integer above 5 is a sum of three primes (Helfgott); the binary Goldbach conjecture is open.

## partitions-q-series | Partitions & q-series | 1 | 11P81, 05A17
near: modular-forms enumerative-combinatorics additive-number-theory special-functions
pre: elementary-number-theory
thm: Hardy–Ramanujan–Rademacher formula; Rogers–Ramanujan identities; Ramanujan's congruences; Euler's pentagonal theorem
The number $p(n)$ of partitions of $n$ has generating function $\prod_{k\ge1}(1-q^k)^{-1}$, essentially the inverse of the modular form $\eta$. This yields the asymptotic $p(n)\sim\frac1{4n\sqrt3}e^{\pi\sqrt{2n/3}}$ and an exact convergent series. Ramanujan proved $p(5n+4)\equiv0\pmod5$, and Ono showed that such congruences exist for every prime modulus $\ge5$. Mock theta functions were explained by Zwegers as holomorphic parts of harmonic Maass forms.

## local-fields | Local fields & p-adic numbers | 2 | 11S
near: algebraic-number-theory valuation-theory p-adic-analysis class-field-theory
pre: algebraic-number-theory
thm: Hensel's lemma; Krasner's lemma; Local class field theory; Ax–Sen–Tate theorem
The locally compact nondiscrete fields: $\mathbb R$, $\mathbb C$, finite extensions of $\mathbb Q_p$, and $\mathbb F_q((t))$. $\mathbb Q_p$ is the completion of $\mathbb Q$ for $|x|_p=p^{-v_p(x)}$, with ring of integers $\mathbb Z_p=\varprojlim\mathbb Z/p^n$. A simple root modulo $p$ lifts uniquely to $\mathbb Z_p$. The absolute Galois group of such a nonarchimedean field is prosolvable and filtered by ramification groups. Number fields are studied through all their completions together, assembled in the adele ring.

## p-adic-analysis | p-adic analysis | 1 | 11S80, 26E30
near: local-fields rigid-analytic-geometry iwasawa-theory
pre: local-fields
thm: Mahler's theorem; Dwork's rationality of zeta functions; Kubota–Leopoldt $p$-adic zeta function
Calculus over $\mathbb Q_p$ and its completed algebraic closure $\mathbb C_p$. A series converges iff its terms tend to zero. Continuous functions $\mathbb Z_p\to\mathbb Q_p$ are exactly $\sum a_n\binom xn$ with $a_n\to0$. Measures on $\mathbb Z_p$ form the power series ring $\mathbb Z_p[[T]]$, and this leads to $p$-adic $L$-functions interpolating classical special values. Dwork used $p$-adic methods to show that zeta functions of varieties over finite fields are rational.

## galois-cohomology | Galois cohomology | 1 | 11R34, 12G05
near: group-cohomology class-field-theory brauer-groups profinite-groups galois-representations
pre: galois-theory group-cohomology
thm: Hilbert's theorem 90; Tate local duality; Poitou–Tate sequence; Serre's conjecture I (Steinberg)
The continuous cohomology of absolute Galois groups. $H^1(K,\mathrm{Aut}\,X)$ classifies forms of an object $X$ over $K$ that become isomorphic over the separable closure. Kummer theory gives $K^\times/K^{\times n}\cong H^1(K,\mu_n)$ for $n$ prime to the characteristic. Over $p$-adic fields and for finite $M$, $H^i(K,M)$ and $H^{2-i}(K,M^*(1))$ are dual finite groups. Selmer groups are defined by local conditions in $H^1$ and control rational points on abelian varieties.

## class-field-theory | Class field theory | 2 | 11R37
near: algebraic-number-theory galois-cohomology langlands-program local-fields
pre: algebraic-number-theory local-fields
thm: Artin reciprocity; Existence theorem; Kronecker–Weber theorem; Principal ideal theorem
Describes the abelian extensions of a local or global field $K$ in terms of $K$ itself. For a number field, the Artin map from the idele class group $\mathbb A_K^\times/K^\times$ to $\mathrm{Gal}(K^{ab}/K)$ is surjective, with kernel the connected component of the identity. The maximal unramified abelian extension has Galois group isomorphic to the class group. Over $\mathbb Q$, every abelian extension lies in a cyclotomic field. Explicit generation for general $K$ is Hilbert's twelfth problem.

## diophantine-equations | Diophantine equations | 2 | 11D
near: elementary-number-theory arithmetic-geometry diophantine-approximation
pre: elementary-number-theory
thm: Matiyasevich's (MRDP) theorem; Thue's theorem; Mihăilescu's theorem; Fermat's Last Theorem
Studies integer and rational solutions of polynomial equations. Matiyasevich, completing work of Davis, Putnam and Robinson, showed that no algorithm decides whether an integer polynomial has an integer zero. If $F$ is an irreducible binary form of degree $\ge3$, then $F(x,y)=m\neq0$ has only finitely many integer solutions (Thue). The only solution of $x^a-y^b=1$ with $x,y>0$, $a,b>1$ is $3^2-2^3=1$ (Mihăilescu). Undecidability over $\mathbb Q$ was announced in 2026 (OpenAI); Bhargava and Burungale prove that $\mathbb Z$ is a Diophantine subset of $\mathbb Q$ (preprint).

## diophantine-approximation | Diophantine approximation | 2 | 11J, 11K
near: diophantine-equations transcendental-number-theory homogeneous-dynamics geometry-of-numbers
pre: elementary-number-theory real-analysis
thm: Dirichlet's approximation theorem; Roth's theorem; Schmidt's subspace theorem; Khinchin's theorem
Studies how well real numbers are approximated by rationals. Each irrational $\alpha$ satisfies $|\alpha-p/q|<q^{-2}$ infinitely often. If $\alpha$ is algebraic and irrational, then for each $\varepsilon>0$ only finitely many $p/q$ satisfy $|\alpha-p/q|<q^{-2-\varepsilon}$ (Roth); the proof is ineffective. In the metric theory, Khinchin's theorem and the Duffin–Schaeffer conjecture (Koukoulopoulos–Maynard) decide approximability for almost every $\alpha$ by the convergence of a series.

## transcendental-number-theory | Transcendental number theory | 1 | 11J81
near: diophantine-approximation motives
pre: diophantine-approximation complex-analysis
thm: Lindemann–Weierstrass theorem; Gelfond–Schneider theorem; Baker's theorem; Apéry's theorem
Proves that numbers are not algebraic. If $\alpha_1,\dots,\alpha_n$ are algebraic and linearly independent over $\mathbb Q$, then $e^{\alpha_1},\dots,e^{\alpha_n}$ are algebraically independent; hence $e$ and $\pi$ are transcendental. Baker gave effective lower bounds for nonzero linear forms in logarithms of algebraic numbers. Schanuel's conjecture implies nearly all expected results on exponentials, such as the irrationality of $e+\pi$; a proof was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed). Apéry proved that $\zeta(3)$ is irrational.

## geometry-of-numbers | Geometry of numbers | 1 | 11H
near: convex-geometry algebraic-number-theory discrete-geometry homogeneous-dynamics
pre: linear-algebra elementary-number-theory
thm: Minkowski's convex body theorem; Minkowski's second theorem; Margulis's theorem (Oppenheim conjecture)
Studies lattices $\Lambda\subset\mathbb R^n$ and their relation to convex bodies. A convex, centrally symmetric body of volume greater than $2^n\operatorname{covol}(\Lambda)$ contains a nonzero lattice point. This gives finiteness of class numbers and bounds for discriminants. Reduction theory finds good bases; the LLL algorithm does so approximately in polynomial time. Extremal lattices give the densest lattice packings, solved for $n\le9$ and $n=24$.

## elliptic-curves | Elliptic curves | 3 | 11G05, 14H52
near: modular-forms arithmetic-geometry algebraic-curves abelian-varieties
pre: algebraic-curves algebraic-number-theory
thm: Mordell–Weil theorem; Modularity theorem; Mazur's torsion theorem; Gross–Zagier and Kolyvagin theorems
Smooth projective curves of genus 1 with a marked point; in characteristic $\ne2,3$ given by $y^2=x^3+ax+b$ with $4a^3+27b^2\neq0$. The points form an abelian group, and over a number field it is finitely generated. Each elliptic curve over $\mathbb Q$ is modular (Wiles, Taylor–Wiles, Breuil–Conrad–Diamond–Taylor). The Birch–Swinnerton-Dyer conjecture predicts $\operatorname{rank}E(\mathbb Q)=\operatorname{ord}_{s=1}L(E,s)$; this is known when the order is at most 1 (Gross–Zagier, Kolyvagin), and a proof in general was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed). Whether ranks over $\mathbb Q$ are bounded is open.

## modular-forms | Modular forms | 3 | 11F
near: elliptic-curves automorphic-forms partitions-q-series galois-representations hyperbolic-geometry
pre: complex-analysis elementary-number-theory
thm: Dimension formulas; Hecke's theory of eigenforms; Deligne's proof of the Ramanujan conjecture; Eichler–Shimura relation
Holomorphic functions on the upper half-plane with $f\!\left(\frac{a\tau+b}{c\tau+d}\right)=(c\tau+d)^kf(\tau)$ for a congruence subgroup of $SL_2(\mathbb Z)$, holomorphic at the cusps. For fixed weight and level they form a finite-dimensional space, so identities between $q$-expansions reduce to finite checks. The coefficients of Hecke eigenforms are multiplicative and are traces of Frobenius in two-dimensional Galois representations. For $\Delta=\sum\tau(n)q^n$ Deligne proved $|\tau(p)|\le2p^{11/2}$.

## automorphic-forms | Automorphic forms | 2 | 11F70
near: modular-forms l-functions langlands-program unitary-representations
pre: modular-forms unitary-representations algebraic-groups
thm: Selberg trace formula; Arthur's trace formula; Langlands's theory of Eisenstein series; Jacquet–Langlands correspondence
Functions on $G(\mathbb Q)\backslash G(\mathbb A)$ for a reductive group $G$, with conditions of finiteness and moderate growth; modular forms and Maass forms are the case $G=GL_2$. Automorphic representations are irreducible constituents of the space of automorphic forms and factor as restricted tensor products over places. The spectral decomposition of $L^2$ consists of cusp forms, residual spectrum and Eisenstein series. The trace formula equates spectral with geometric data given by conjugacy classes.

## langlands-program | Langlands program | 3 | 11R39, 22E57
near: automorphic-forms galois-representations class-field-theory geometric-representation-theory shimura-varieties local-fields
pre: automorphic-forms class-field-theory galois-representations
thm: Lafforgue's theorem for $GL_n$ over function fields; Ngô's fundamental lemma; Arthur's endoscopic classification; Geometric Langlands (Gaitsgory–Raskin et al.)
A system of conjectures relating automorphic representations of a reductive group $G$ to homomorphisms from Galois-type groups to the $L$-group of $G$. For $GL_1$ it is class field theory; for $GL_2$ over $\mathbb Q$ it contains the modularity of elliptic curves. Functoriality predicts that a homomorphism of $L$-groups induces a transfer of automorphic representations. The geometric version replaces functions by sheaves on the stack of $G$-bundles on a curve. Fargues and Scholze gave a geometric form of the local correspondence.

## galois-representations | Galois representations | 2 | 11F80
near: modular-forms langlands-program p-adic-hodge-theory galois-cohomology
pre: algebraic-number-theory
thm: Serre's modularity conjecture (Khare–Wintenberger); Taylor–Wiles method; Faltings's isogeny theorem; Mazur's deformation theory
Continuous representations $\rho:\mathrm{Gal}(\overline K/K)\to GL_n(\overline{\mathbb Q}_\ell)$, usually arising from étale cohomology of varieties. A semisimple representation unramified outside finitely many primes is determined by its Frobenius traces. The Fontaine–Mazur conjecture predicts that irreducible representations which are unramified almost everywhere and de Rham at $\ell$ come from geometry. Modularity lifting theorems compare universal deformation rings with Hecke algebras, $R=\mathbb T$, and were the core of the proof of Fermat's Last Theorem.

## iwasawa-theory | Iwasawa theory | 1 | 11R23
near: p-adic-analysis galois-cohomology elliptic-curves algebraic-number-theory
pre: algebraic-number-theory p-adic-analysis
thm: Iwasawa's growth formula; Main conjecture (Mazur–Wiles); Skinner–Urban theorem; Ferrero–Washington theorem
Studies arithmetic objects in towers of fields with Galois group $\Gamma\cong\mathbb Z_p$. If $p^{e_n}$ is the $p$-part of the class number at the $n$-th layer, then $e_n=\mu p^n+\lambda n+\nu$ for large $n$. The proof uses that inverse limits of class groups are modules over $\Lambda=\mathbb Z_p[[\Gamma]]\cong\mathbb Z_p[[T]]$. Main conjectures identify characteristic ideals of such modules with $p$-adic $L$-functions. Extended to Selmer groups, they give results on Birch–Swinnerton-Dyer.

## arithmetic-geometry | Arithmetic geometry | 3 | 11G, 14G
near: elliptic-curves diophantine-equations scheme-theory abelian-varieties etale-cohomology
pre: scheme-theory algebraic-number-theory
thm: Faltings's theorem; Weil conjectures; Chabauty–Coleman method
Studies varieties and schemes over arithmetic bases such as number fields, finite fields and $\mathbb Z$. A smooth projective curve of genus at least 2 over a number field has only finitely many rational points (Faltings), but no general algorithm to find them is proved. The Bombieri–Lang conjecture predicts that rational points on a variety of general type are not Zariski dense; proofs of it and of effective height bounds were announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed). The Brauer–Manin obstruction explains many, but not all, failures of the local–global principle.

## shimura-varieties | Shimura varieties | 1 | 11G18
near: langlands-program moduli-spaces abelian-varieties hodge-theory
pre: abelian-varieties automorphic-forms
thm: Shimura–Deligne canonical models; Baily–Borel compactification; André–Oort conjecture (Pila–Shankar–Tsimerman)
Quotients of Hermitian symmetric domains by congruence subgroups, with canonical models over number fields. Modular curves and the moduli spaces of principally polarised abelian varieties are the basic examples; many others parametrise abelian varieties with extra structure, or more generally Hodge structures. Their cohomology carries commuting actions of Hecke operators and Galois groups and thus realises part of the Langlands correspondence. The André–Oort conjecture describes subvarieties containing a dense set of special points.

## p-adic-hodge-theory | p-adic Hodge theory | 2 | 14F30
near: galois-representations perfectoid-spaces crystalline-cohomology hodge-theory
pre: etale-cohomology local-fields
thm: Faltings's comparison theorems; Hodge–Tate decomposition; Colmez–Fontaine theorem; Fargues–Fontaine curve
Compares the étale, de Rham and crystalline cohomology of varieties over $p$-adic fields. For $X$ smooth and proper over $K$, $H^n_{et}(X_{\overline K},\mathbb Q_p)\otimes\mathbb C_p\cong\bigoplus_{i+j=n}H^i(X,\Omega^j)\otimes_K\mathbb C_p(-j)$ as Galois representations. Fontaine's period rings $B_{dR},B_{cris},B_{st}$ classify representations of $\mathrm{Gal}(\overline K/K)$; crystalline ones are equivalent to weakly admissible filtered $\varphi$-modules. The Fargues–Fontaine curve reformulates the theory through vector bundles.

## perfectoid-spaces | Perfectoid spaces | 1 | 14G45
near: p-adic-hodge-theory rigid-analytic-geometry condensed-mathematics
pre: rigid-analytic-geometry local-fields
thm: Scholze's tilting equivalence; Almost purity theorem; Diamonds and $v$-descent
A perfectoid field is a complete nonarchimedean field $K$ with nondiscrete rank-one valuation, residue characteristic $p$ and surjective Frobenius on $\mathcal O_K/p$. The tilt $K^\flat=\varprojlim_{x\mapsto x^p}K$ is a perfectoid field of characteristic $p$, and finite extensions of $K$ and $K^\flat$ correspond (generalising Fontaine–Wintenberger). Scholze extended this to spaces: $X$ and $X^\flat$ have equivalent étale sites. He used it to prove cases of the weight–monodromy conjecture.

## arakelov-geometry | Arakelov geometry | 1 | 14G40
near: arithmetic-geometry complex-geometry intersection-theory
pre: arithmetic-geometry complex-geometry
thm: Arithmetic Riemann–Roch (Gillet–Soulé); Faltings–Riemann–Roch; Yuan's equidistribution theorem
Compactifies a scheme over $\mathbb Z$ by adding analytic data at the infinite places, such as Hermitian metrics on line bundles over $X(\mathbb C)$. Intersection numbers then combine local contributions at primes with Green functions at archimedean places, in analogy to the product formula. Heights of points become arithmetic degrees of metrised line bundles. Gillet and Soulé developed arithmetic Chow groups in all dimensions. The theory supplied ideas for finiteness theorems and Vojta's proof of the Mordell conjecture.

## anabelian-geometry | Anabelian geometry | 1 | 14H30, 11G32
near: arithmetic-geometry profinite-groups iut
pre: etale-cohomology arithmetic-geometry
thm: Neukirch–Uchida theorem; Mochizuki's theorem on hyperbolic curves; Belyi's theorem
Asks which varieties are determined by their étale fundamental group with its map to the Galois group. Neukirch and Uchida showed that number fields are determined up to isomorphism by their absolute Galois groups. Grothendieck conjectured the same for hyperbolic curves over finitely generated fields of characteristic 0; this was proved by Nakamura, Tamagawa and Mochizuki. The section conjecture, that rational points of such projective curves correspond to conjugacy classes of sections, is open. Belyi's theorem underlies dessins d'enfants.

## iut | Inter-universal Teichmüller theory | 1 | 11G, 14H25
near: anabelian-geometry elliptic-curves
pre: anabelian-geometry elliptic-curves
thm: Claimed: Mochizuki's Corollary 3.12 and the $abc$ conjecture (not generally accepted)
A theory of S. Mochizuki, published in 2021, that aims to bound heights of elliptic curves by comparing "Hodge theaters" with incompatible ring structures through their Galois groups and theta functions. It is claimed to imply the $abc$ conjecture: for coprime $a+b=c$ and $\varepsilon>0$, $c\ll_\varepsilon\operatorname{rad}(abc)^{1+\varepsilon}$. In 2018 Scholze and Stix argued that the proof of Corollary 3.12 in the third paper has a gap that cannot be repaired by small changes; Mochizuki rejects this. In December 2026 proofs of $abc$ by other methods, with Lean formalisations, were announced (OpenAI; Alpöge et al. with Claude); they are not yet refereed and do not settle the status of Corollary 3.12.

## arithmetic-statistics | Arithmetic statistics | 1 | 11R45
near: algebraic-number-theory elliptic-curves geometry-of-numbers
pre: algebraic-number-theory
thm: Davenport–Heilbronn theorem; Bhargava's counting of quartic and quintic fields; Bhargava–Shankar theorem on average rank
Studies the distribution of arithmetic invariants in families. Davenport and Heilbronn determined the density of cubic fields by discriminant; Bhargava did this for $S_4$-quartic and quintic fields by parametrising them with orbits of integral representations. Bhargava and Shankar proved that the average rank of elliptic curves over $\mathbb Q$, ordered by height, is bounded, in fact less than 1. The Cohen–Lenstra heuristics predict that a finite abelian $p$-group occurs as class group part with weight inversely proportional to $|\mathrm{Aut}|$.

## arithmetic-dynamics | Arithmetic dynamics | 1 | 37P
near: complex-dynamics arithmetic-geometry diophantine-equations
pre: arithmetic-geometry complex-dynamics
thm: Northcott's theorem; Silverman's theorem on integral points in orbits; Canonical heights (Call–Silverman)
Studies iteration of rational maps over number fields and other arithmetic fields. Preperiodic points play the role of torsion points: a map $f:\mathbb P^n\to\mathbb P^n$ of degree $d\ge2$ over a number field has only finitely many rational preperiodic points. The uniform boundedness conjecture of Morton and Silverman asks for a bound depending only on $d,n$ and the degree of the field, and is open even for quadratic polynomials over $\mathbb Q$. The canonical height satisfies $\hat h(f(P))=d\,\hat h(P)$.

## function-field-arithmetic | Function field arithmetic | 1 | 11R58, 11G09
near: algebraic-curves algebraic-number-theory langlands-program
pre: algebraic-number-theory algebraic-curves
thm: Weil's Riemann hypothesis for curves; Drinfeld modules; Mason–Stothers theorem
Develops number theory over $\mathbb F_q(t)$ and its finite extensions, the function fields of curves over finite fields. The analogy with number fields is strong, and geometry supplies extra tools. For a smooth projective curve $C$ of genus $g$ over $\mathbb F_q$, $|\#C(\mathbb F_q)-(q+1)|\le2g\sqrt q$, which is the Riemann hypothesis for its zeta function. Drinfeld modules replace elliptic curves and give explicit class field theory. The polynomial analogue of $abc$ has a short elementary proof.

## computational-number-theory | Computational number theory | 1 | 11Y
near: elementary-number-theory cryptography algorithms elliptic-curves
pre: elementary-number-theory algorithms
thm: AKS primality test; LLL algorithm; Schoof's algorithm; Number field sieve
Designs and analyses algorithms for arithmetic problems. Primality is decidable in deterministic polynomial time (Agrawal–Kayal–Saxena), whereas no classical polynomial-time algorithm for factoring is known; the number field sieve has heuristic complexity $\exp\big((c+o(1))(\log N)^{1/3}(\log\log N)^{2/3}\big)$ with $c=(64/9)^{1/3}$. Schoof counts points on elliptic curves over $\mathbb F_q$ in time polynomial in $\log q$. Class groups and units are computed in subexponential time assuming GRH.

## elementary-number-theory
Prime number | def |
An integer $p>1$ whose only positive divisors are 1 and $p$; then $p\mid ab$ implies $p\mid a$ or $p\mid b$. There are infinitely many (Euclid), and $\sum1/p$ diverges (Euler).
Fundamental theorem of arithmetic | thm | ring-theory
Every positive integer is a product of primes, uniquely up to order. Uniqueness rests on division with remainder and fails in rings such as $\mathbb Z[\sqrt{-5}]$.
Quadratic reciprocity | thm | class-field-theory
For distinct odd primes $p,q$: $p$ is a square modulo $q$ iff $q$ is a square modulo $p$, except when both are $3$ modulo $4$, where exactly one holds. Gauss gave eight proofs; it is a case of Artin reciprocity.
Fermat's little theorem | thm | group-theory
$a^{p-1}\equiv1\pmod p$ for a prime $p$ not dividing $a$. More generally $a^{\varphi(n)}\equiv1\pmod n$ for $\gcd(a,n)=1$ (Euler). Composite $n$ with $a^{n-1}\equiv1\pmod n$ for all such $a$, the Carmichael numbers, are infinitely many (Alford–Granville–Pomerance).
Chinese remainder theorem | thm | ring-theory
For finitely many pairwise comaximal ideals $I_j$ of a commutative ring, $R/\bigcap I_j\cong\prod R/I_j$. For integers, congruences with pairwise coprime moduli have a common solution, unique modulo the product.
Möbius inversion | thm | order-theory
If $g(n)=\sum_{d\mid n}f(d)$ then $f(n)=\sum_{d\mid n}\mu(n/d)g(d)$. $\mu$ is the inverse of the constant function 1 under Dirichlet convolution. $\sum_{n\le x}\mu(n)=O(x^{1/2+\varepsilon})$ for each $\varepsilon>0$ is equivalent to the Riemann hypothesis.
Perfect number | conj |
$n$ with $\sigma(n)=2n$. Even ones are $2^{p-1}(2^p-1)$ with $2^p-1$ prime (Euclid, Euler). Whether there are infinitely many, and whether an odd one exists, is unknown; an odd one would exceed $10^{1500}$.
Lagrange's four-square theorem | thm | modular-forms
Every natural number is a sum of four squares. The number of representations is $8\sum_{d\mid n,\,4\nmid d}d$ (Jacobi), a statement on a modular form of weight 2.
Continued fraction | def | diophantine-approximation
$\alpha=a_0+\cfrac1{a_1+\cfrac1{a_2+\cdots}}$. Truncations $p_n/q_n$ are the best approximations, with $|\alpha-p_n/q_n|<1/q_nq_{n+1}$. The expansion is eventually periodic iff $\alpha$ is a quadratic irrational (Lagrange).

## algebraic-number-theory
Number field | def |
A finite extension of $\mathbb Q$. Its integers form a free $\mathbb Z$-module of rank $[K:\mathbb Q]$, whose discriminant is, up to sign, the squared covolume. Only finitely many number fields have a given discriminant (Hermite), and only $\mathbb Q$ has discriminant $\pm1$ (Minkowski).
Ideal class group | def |
Fractional ideals modulo principal ones. It is finite and trivial iff $\mathcal O_K$ has unique factorisation. The imaginary quadratic fields with trivial class group are $\mathbb Q(\sqrt{-d})$ for $d=1,2,3,7,11,19,43,67,163$ (Heegner, Baker, Stark).
Dirichlet's unit theorem | thm | geometry-of-numbers
$\mathcal O_K^\times$ is finitely generated of rank $r_1+r_2-1$, with $r_1$ real and $r_2$ pairs of complex embeddings. For $\mathbb Q(\sqrt d)$, $d>0$, this is the theory of Pell's equation $x^2-dy^2=1$.
Cyclotomic field | def | class-field-theory
$\mathbb Q(\zeta_n)$, with Galois group $(\mathbb Z/n)^\times$ and integers $\mathbb Z[\zeta_n]$. A prime $p\nmid n$ splits according to the order of $p$ modulo $n$. If the odd prime $p$ does not divide the class number of $\mathbb Q(\zeta_p)$, Fermat's equation of exponent $p$ has no nontrivial solution (Kummer).
Adele ring | def | automorphic-forms topological-groups
The restricted product $\mathbb A_K=\prod'_vK_v$ over all places. $K$ is discrete and cocompact in it. Compactness of the norm-one idele classes is equivalent to finiteness of the class number together with the unit theorem.
Frobenius element | def | galois-representations
For an unramified prime $\mathfrak p$ of a Galois extension $L/K$, the conjugacy class in $\mathrm{Gal}(L/K)$ of elements acting as $x\mapsto x^{N\mathfrak p}$ on a residue field. These classes are equidistributed (Chebotarev).
Ramification | def | riemann-surfaces
$\mathfrak p\mathcal O_L=\prod\mathfrak P_i^{e_i}$ with $\sum e_if_i=[L:K]$. $\mathfrak p$ ramifies if some $e_i>1$ or a residue extension is inseparable. This happens exactly for the primes dividing the discriminant.

## analytic-number-theory
Riemann hypothesis | conj | complex-analysis random-matrix-theory
All zeros of $\zeta(s)$ with $0<\operatorname{Re}s<1$ lie on $\operatorname{Re}s=\frac12$. Equivalent to $|\pi(x)-\mathrm{li}(x)|=O(\sqrt x\log x)$. More than $41\%$ of zeros are known to lie on the line, more than $67\%$ by preprints of 2026 (Claude; Lamzouri), and the first $10^{13}$ do. A proof was announced in November 2026 (Alpöge, with Claude and a Lean formalisation) and is under evaluation.
Riemann zeta function | def | special-functions
$\zeta(s)=\sum n^{-s}=\prod_p(1-p^{-s})^{-1}$ for $\operatorname{Re}s>1$. It extends meromorphically with one pole, at 1, and $\pi^{-s/2}\Gamma(s/2)\zeta(s)$ is invariant under $s\mapsto1-s$. $\zeta(2n)$ is a rational multiple of $\pi^{2n}$.
Prime number theorem | thm |
$\pi(x)\sim x/\log x$ (Hadamard, de la Vallée Poussin 1896). Selberg and Erdős found proofs without complex analysis. The best known error term is $O(x\exp(-c(\log x)^{3/5}(\log\log x)^{-1/5}))$.
Dirichlet's theorem on arithmetic progressions | thm | l-functions
If $\gcd(a,q)=1$ there are infinitely many primes $p\equiv a\pmod q$, with density $1/\varphi(q)$ among all primes. The proof shows $L(1,\chi)\ne0$ for nontrivial characters.
Twin prime conjecture | conj | sieve-theory
Infinitely many primes $p$ have $p+2$ prime. Hardy and Littlewood predict about $2C_2x/(\log x)^2$ such $p\le x$, $C_2\approx0.66$. Known are infinitely many prime gaps of at most 246 (Polymath8b); preprints of 2026 lower this to 240 (Stadlmann) and less.
Siegel zero | conj | l-functions
A real zero of $L(s,\chi)$, $\chi$ real modulo $q$, closer to 1 than $c/\log q$. Siegel's bound $1-\beta\gg_\varepsilon q^{-\varepsilon}$ does not exclude them and is ineffective. That none exist, for a suitable $c$, was announced in October 2026 (OpenAI), with detailed accounts by Banks and Kerr (preprints).
Large sieve | thm | harmonic-analysis
$\sum_{q\le Q}\sum^*_{a}\left|\sum_{n\le N}a_ne(an/q)\right|^2\le(N+Q^2)\sum|a_n|^2$, over reduced $a$ modulo $q$. It is the main tool in the proof of the Bombieri–Vinogradov theorem.
Exponential sums over primes | thm | additive-number-theory
Vinogradov's method splits $\sum_{p\le N}e(\alpha p)$ into bilinear sums and obtains cancellation when $\alpha$ is not near a rational with small denominator. Vaughan's identity gives a simple form.

## l-functions
Generalised Riemann hypothesis | conj |
All nontrivial zeros of Dirichlet $L$-functions, and in stronger forms of all automorphic $L$-functions, lie on the critical line. It implies that primality is tested by small witnesses and that the least prime $p\equiv a\pmod q$ is $O(q^{2+\varepsilon})$. For Dirichlet $L$-functions a proof was announced in November 2026 (Alpöge, with Claude and a Lean formalisation) and is under evaluation.
Euler product | def |
Factorisation of a Dirichlet series over primes, $\sum a_nn^{-s}=\prod_p(\sum_ka_{p^k}p^{-ks})$ for multiplicative $a$. For $L$-functions the factors are inverse polynomials in $p^{-s}$, characteristic polynomials of Frobenius.
Chebotarev density theorem | thm | algebraic-number-theory
In a finite Galois extension $L/K$ of number fields with group $G$, primes whose Frobenius class is $C$ have density $|C|/|G|$. It contains Dirichlet's theorem and shows that extensions are determined by the primes splitting completely.
Special values of L-functions | conj | motives algebraic-k-theory
Beilinson, Deligne, Bloch and Kato express leading coefficients of motivic $L$-functions at integers by regulators, periods and orders of arithmetic groups. The class number formula and the Birch–Swinnerton-Dyer conjecture are special cases.
Montgomery's pair correlation conjecture | conj | random-matrix-theory
After normalising to mean spacing 1, pairs of zeros of $\zeta$ on the critical line have correlation density $1-\left(\frac{\sin\pi u}{\pi u}\right)^2$, as eigenvalues of random unitary matrices. Montgomery proved it, under RH, for test functions with restricted Fourier support.

## sieve-theory
Chen's theorem | thm |
Each sufficiently large even number is the sum of a prime and a number with at most two prime factors (1973). Likewise $p+2$ has at most two prime factors infinitely often.
Selberg sieve | algo | convex-optimization
Bounds the number of unsieved elements by $\sum_n(\sum_{d\mid n}\lambda_d)^2$ with $\lambda_1=1$ and minimises the resulting quadratic form. Multidimensional weights of this type gave bounded gaps between primes (Goldston–Pintz–Yıldırım, Maynard, Tao).

## additive-number-theory
Goldbach's conjecture | conj |
Every even integer greater than 2 is a sum of two primes. Verified up to $4\cdot10^{18}$. The exceptions up to $x$ number at most $O(x^{1-\delta})$ for some $\delta>0$ (Montgomery–Vaughan). The version for odd numbers and three primes is a theorem.
Waring's problem | thm |
For each $k$ there is $s$ such that every natural number is a sum of $s$ $k$-th powers (Hilbert). For large numbers $G(k)\le\lceil k(\log k+4.20032)\rceil$ suffice (Brüdern–Wooley). $G(2)=4$, $G(4)=16$, and $4\le G(3)\le7$.

## partitions-q-series
Rogers–Ramanujan identities | thm | exactly-solved-models vertex-algebras
$\sum_n\frac{q^{n^2}}{(1-q)\cdots(1-q^n)}=\prod_{n\equiv\pm1(5)}\frac1{1-q^n}$. Partitions into parts differing by at least 2 are as many as those into parts $\equiv\pm1\pmod5$. The second identity has $q^{n^2+n}$ and residues $\pm2$.
Mock theta function | def | modular-forms
Ramanujan's $q$-series that behave at roots of unity like modular forms without being such. Each is the holomorphic part of a harmonic Maass form of weight $1/2$, whose nonholomorphic part is an integral of a theta function of weight $3/2$ (Zwegers).

## local-fields
p-adic numbers | def | general-topology
$\mathbb Q_p$, the completion of $\mathbb Q$ for $|p^na/b|_p=p^{-n}$, $p\nmid ab$. It is locally compact and totally disconnected. Each element is $\sum_{n\ge n_0}a_np^n$ with $0\le a_n<p$.
Lubin–Tate formal group | def | class-field-theory chromatic-homotopy-theory
A one-dimensional formal $\mathcal O_K$-module with $[\pi](X)\equiv X^q\pmod\pi$. Its torsion points generate the totally ramified part of the maximal abelian extension of a local field $K$.

## p-adic-analysis
p-adic zeta function | def | iwasawa-theory
A continuous function on $\mathbb Z_p\setminus\{1\}$, up to a choice of residue class, interpolating $(1-p^{k-1})\zeta(1-k)$ (Kubota–Leopoldt). Its existence is equivalent to Kummer's congruences for Bernoulli numbers.

## galois-cohomology
Hilbert's Theorem 90 | thm |
$H^1(\mathrm{Gal}(L/K),L^\times)=0$. For cyclic $L/K$ with generator $\sigma$, an element of norm 1 has the form $a/\sigma(a)$. More generally $H^1(\mathrm{Gal}(L/K),GL_n(L))=1$.
Selmer group | def | elliptic-curves
Classes in $H^1(K,E[n])$ that locally come from points: $0\to E(K)/n\to\mathrm{Sel}_n(E)\to\text{Ш}(E)[n]\to0$. It is finite and in principle computable, and so bounds the rank.
Tate–Shafarevich group | conj | elliptic-curves
Torsors of an abelian variety over a number field that have points over every completion. It is conjectured to be finite; for elliptic curves over $\mathbb Q$ this is known if the analytic rank is at most 1 (Kolyvagin), and a proof in general was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed). If finite for an elliptic curve its order is a square.

## class-field-theory
Artin reciprocity | thm |
For a finite abelian extension $L/K$ of number fields the map sending a prime to its Frobenius induces $C_K/N_{L/K}C_L\cong\mathrm{Gal}(L/K)$, $C_K$ the idele class group.
Kronecker–Weber theorem | thm |
Every finite abelian extension of $\mathbb Q$ is contained in a cyclotomic field.
Hilbert class field | def |
The maximal abelian extension of a number field $K$ unramified at all places. Its Galois group is the class group, and all ideals of $K$ become principal in it. For $\mathbb Q(\sqrt{-23})$ it is generated by a root of $x^3-x-1$.
Complex multiplication | thm | elliptic-curves
If $E$ has endomorphisms by the integers of an imaginary quadratic field $K$, then $K(j(E))$ is the Hilbert class field, and adjoining to it the values of the Weber function at torsion points (their $x$-coordinates if $j\ne0,1728$) gives the ray class fields. $e^{\pi\sqrt{163}}$ is nearly an integer because $j$ is integral there.

## diophantine-equations
Fermat's Last Theorem | thm | elliptic-curves modular-forms
$x^n+y^n=z^n$ has no positive integer solutions for $n\ge3$ (Wiles, Taylor–Wiles 1995). A solution $a^p+b^p=c^p$ would give the curve $y^2=x(x-a^p)(x+b^p)$, whose modularity contradicts Ribet's level lowering.
Hilbert's tenth problem | thm | computability-theory
There is no algorithm deciding solvability of polynomial equations in integers. Every c.e. set is Diophantine (Davis–Putnam–Robinson–Matiyasevich). The analogue for rings of integers of all number fields was announced in 2024 (Koymans–Pagano), and over $\mathbb Q$ in 2026 (OpenAI; Bhargava–Burungale, preprint).
abc conjecture | conj | arithmetic-geometry iut
For each $\varepsilon>0$ only finitely many coprime $a+b=c$ satisfy $c>\operatorname{rad}(abc)^{1+\varepsilon}$. It implies Fermat's theorem for large exponents, Roth's and Faltings's theorems. A claimed proof by Mochizuki is not generally accepted. Proofs by other methods, with Lean formalisations, were announced in December 2026 (OpenAI; Alpöge et al. with Claude) and are not yet refereed.
Pell's equation | thm | algebraic-number-theory
$x^2-dy^2=1$ with $d>0$ not a square has infinitely many solutions, all $\pm(x_1+y_1\sqrt d)^n$ for a least one, which is found from the continued fraction of $\sqrt d$.
Catalan's conjecture | thm | algebraic-number-theory
$8$ and $9$ are the only consecutive perfect powers of integers greater than 1. Proved by Mihăilescu in 2002 with annihilators of class groups of cyclotomic fields.
Markov numbers | conj | hyperbolic-geometry combinatorics-on-words
Integers in positive solutions of $x^2+y^2+z^2=3xyz$, all obtained from $(1,1,1)$ by $z\mapsto3xy-z$. They correspond to simple closed geodesics on a punctured torus and to the worst approximable quadratic irrationals. That the maximum determines the triple is Frobenius's conjecture.

## diophantine-approximation
Roth's theorem on approximation | thm |
For algebraic irrational $\alpha$ and $\varepsilon>0$, $|\alpha-p/q|<q^{-2-\varepsilon}$ has only finitely many solutions. No effective bound on their size is known.
Subspace theorem | thm | arithmetic-geometry
For linearly independent linear forms $L_1,\dots,L_n$ with algebraic coefficients the integer points with $|L_1(x)\cdots L_n(x)|<\|x\|^{-\varepsilon}$ lie in finitely many proper rational subspaces (Schmidt). It bounds solutions of unit equations.
Littlewood conjecture | conj | homogeneous-dynamics
$\liminf_nn\,\|n\alpha\|\,\|n\beta\|=0$ for all real $\alpha,\beta$, with $\|\cdot\|$ the distance to the nearest integer. The set of exceptions has Hausdorff dimension 0 (Einsiedler–Katok–Lindenstrauss).
Equidistribution | def | ergodic-theory
$(x_n)$ is equidistributed modulo 1 iff $\frac1N\sum_{n\le N}e^{2\pi ikx_n}\to0$ for each integer $k\ne0$ (Weyl). This holds for $x_n=P(n)$ if the polynomial $P$ has an irrational nonconstant coefficient.

## transcendental-number-theory
Transcendence of e and pi | thm | galois-theory
$e$ (Hermite 1873) and $\pi$ (Lindemann 1882) are roots of no nonzero rational polynomial. Hence the circle cannot be squared. In general $e^\alpha$ is transcendental for algebraic $\alpha\ne0$.
Schanuel's conjecture | conj | model-theory
If $z_1,\dots,z_n\in\mathbb C$ are linearly independent over $\mathbb Q$, then $\mathbb Q(z_1,\dots,z_n,e^{z_1},\dots,e^{z_n})$ has transcendence degree at least $n$. It would imply that $e$ and $\pi$ are algebraically independent. A proof was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Period | def | motives
An integral of an algebraic differential form over a chain defined over $\overline{\mathbb Q}$, such as $\pi$, $\log2$ and $\zeta(3)$. Kontsevich and Zagier conjecture that relations between periods all follow from additivity, change of variables and Stokes's formula.
Multiple zeta values | def | quantum-field-theory
$\zeta(s_1,\dots,s_k)=\sum_{n_1>\cdots>n_k}n_1^{-s_1}\cdots n_k^{-s_k}$. They span an algebra over $\mathbb Q$; those with all $s_i\in\{2,3\}$ generate it (Brown). The dimension in weight $w$ is conjectured to satisfy $d_w=d_{w-2}+d_{w-3}$, and this is an upper bound (Goncharov, Terasoma); a proof of equality was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).

## geometry-of-numbers
Minkowski's convex body theorem | thm |
A convex set $K=-K$ in $\mathbb R^n$ with $\operatorname{vol}K>2^n\operatorname{covol}\Lambda$ contains a nonzero vector of the lattice $\Lambda$. The constant is attained by cubes.
Lattice | def | topological-groups
A discrete subgroup of $\mathbb R^n$ spanning it, i.e. $\mathbb Z$-combinations of a basis. The covolume is $|\det|$ of the basis. The space of unimodular lattices $SL_n(\mathbb R)/SL_n(\mathbb Z)$ is noncompact of finite volume; subsets on which the shortest nonzero vector is bounded below are relatively compact (Mahler).

## elliptic-curves
Mordell–Weil theorem | thm | abelian-varieties
The group $A(K)$ of an abelian variety over a number field is finitely generated. The proof combines finiteness of $A(K)/n$ with heights. An algorithm computing the rank in all cases is known only if Tate–Shafarevich groups are finite.
Birch–Swinnerton-Dyer conjecture | conj | l-functions
$\operatorname{ord}_{s=1}L(E,s)=\operatorname{rank}E(\mathbb Q)$, and the leading coefficient is given by the regulator, the real period, Tamagawa numbers, torsion and $|\text{Ш}|$. The rank statement is known if the order of vanishing is at most 1. A proof of the rank statement in general, but not of the formula for the leading coefficient, was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Modularity theorem | thm | modular-forms galois-representations
Every elliptic curve $E$ over $\mathbb Q$ of conductor $N$ has a nonconstant map from $X_0(N)$; equivalently $L(E,s)=L(f,s)$ for a newform $f$ of weight 2 and level $N$.
Torsion theorem of Mazur | thm |
The torsion subgroup of $E(\mathbb Q)$ is $\mathbb Z/n$ with $1\le n\le10$ or $n=12$, or $\mathbb Z/2\times\mathbb Z/2n$ with $1\le n\le4$. Over number fields of degree $d$ the order is bounded in terms of $d$ (Merel).
Tate module | def | galois-representations
$T_\ell E=\varprojlim E[\ell^n]\cong\mathbb Z_\ell^2$ for $\ell$ different from the characteristic, with an action of the Galois group. For $E$ over a number field without complex multiplication the image is open in $GL_2(\mathbb Z_\ell)$, and is everything for almost all $\ell$ (Serre).
j-invariant | def | moonshine
$j=1728\frac{4a^3}{4a^3+27b^2}$ for $y^2=x^3+ax+b$. Two elliptic curves over an algebraically closed field are isomorphic iff their $j$ agree. $j(\tau)=q^{-1}+744+196884q+\cdots$ generates the modular functions for $SL_2(\mathbb Z)$.
Sato–Tate conjecture | thm | random-matrix-theory
For $E/\mathbb Q$ without complex multiplication the numbers $a_p/2\sqrt p=\cos\theta_p$ are distributed with density $\frac2\pi\sin^2\theta\,d\theta$ on $[0,\pi]$ (Clozel, Harris, Shepherd-Barron, Taylor and coauthors).

## modular-forms
Eisenstein series | def | automorphic-forms
$E_k(\tau)=1-\frac{2k}{B_k}\sum_{n\ge1}\sigma_{k-1}(n)q^n$ for even $k\ge4$. Every modular form for $SL_2(\mathbb Z)$ is a polynomial in $E_4$ and $E_6$.
Hecke operator | def | hecke-algebras
$T_n$ averages a modular form over sublattices of index $n$. The $T_n$ with $n$ prime to the level commute and are self-adjoint for the Petersson product; normalised common eigenforms have $T_n$-eigenvalue $a_n$, and their $L$-functions have Euler products.
Theta function | def | quadratic-forms abelian-varieties
$\theta_L(\tau)=\sum_{x\in L}q^{(x,x)/2}$ for a positive definite even lattice $L$ of rank $n$ is a modular form of weight $n/2$. For unimodular $L$ it is one for $SL_2(\mathbb Z)$, which forces $8\mid n$.
Ramanujan–Petersson conjecture | thm | etale-cohomology
The eigenvalues of a newform of weight $k\geq2$ satisfy $|a_p|\le2p^{(k-1)/2}$ for $p$ prime to the level. It follows from the Weil conjectures (Deligne). For Maass forms the analogue is open; the best known exponent is $7/64$ (Kim–Sarnak).
Modular curve | def | riemann-surfaces shimura-varieties
$X(\Gamma)$, the compactification of $\Gamma\backslash\mathbb H$. $Y_0(N)$ parametrises elliptic curves with a cyclic subgroup of order $N$. For prime $p$, $X_0(p)$ has genus 0 iff $p-1$ divides 12, that is for $p=2,3,5,7,13$.

## automorphic-forms
Maass form | def | spectral-geometry
A function on $\Gamma\backslash\mathbb H$ of moderate growth with $\Delta f=\lambda f$, $\Delta=-y^2(\partial_x^2+\partial_y^2)$. Selberg conjectured $\lambda\ge\frac14$ for cusp forms of congruence subgroups; known is $\lambda\ge\frac{975}{4096}$.
Trace formula | thm | spectral-geometry
For cocompact $\Gamma$ in $G$ and $f\in C_c^\infty(G)$: $\sum_\pi m(\pi)\operatorname{tr}\pi(f)=\sum_{[\gamma]}\operatorname{vol}(\Gamma_\gamma\backslash G_\gamma)\int_{G_\gamma\backslash G}f(x^{-1}\gamma x)dx$ (Selberg). For $\Gamma=\mathbb Z$, $G=\mathbb R$ it is Poisson summation. Arthur treated the noncompact case.

## langlands-program
Functoriality | conj |
A homomorphism of $L$-groups ${}^LH\to{}^LG$ should transfer automorphic representations of $H$ to $G$, compatibly at each place. Known cases include cyclic base change for $GL_n$, symmetric powers of holomorphic modular forms (Newton–Thorne), and classical groups to $GL_n$.
Fundamental lemma | thm | geometric-representation-theory
Identity between orbital integrals on a $p$-adic group and on its endoscopic groups, needed to compare trace formulas. Proved by Ngô in 2008 using the cohomology of the Hitchin fibration.
Geometric Langlands correspondence | thm | algebraic-stacks d-modules
For a smooth projective curve $X$ over a field of characteristic 0 and a reductive group $G$, $\mathcal D$-modules on $\mathrm{Bun}_G$ are equivalent to ind-coherent sheaves with nilpotent singular support on the stack of $G^\vee$-local systems. A proof was given by Gaitsgory, Raskin and coauthors in 2024.
Artin's conjecture on L-functions | conj | l-functions
The $L$-function of a nontrivial irreducible complex representation of a Galois group of number fields is entire. It would follow from its automorphy. For two-dimensional representations over $\mathbb Q$ it is known when solvable (Langlands–Tunnell) or odd (Khare–Wintenberger). A proof in general was announced in December 2026 (Alpöge and a coauthor, with Claude and a Lean formalisation, not yet refereed).

## galois-representations
R = T theorem | thm | deformation-theory
Under suitable conditions the ring $R$ classifying deformations of a residual Galois representation with prescribed local behaviour equals a completed Hecke algebra $\mathbb T$ (Taylor–Wiles). Hence all these deformations come from modular forms.
Fontaine–Mazur conjecture | conj | p-adic-hodge-theory
An irreducible $p$-adic representation of the Galois group of a number field, unramified at almost all primes and potentially semistable at those above $p$, occurs in the étale cohomology of a variety up to Tate twist. Many two-dimensional cases over $\mathbb Q$ are known (Emerton, Kisin).

## iwasawa-theory
Iwasawa main conjecture | thm | l-functions
For $\mathbb Q$: the characteristic ideal of the limit of $p$-parts of class groups in the cyclotomic tower is generated by the Kubota–Leopoldt $p$-adic $L$-function (Mazur–Wiles 1984). Rubin gave a proof with Euler systems.
Euler system | def | galois-cohomology
A compatible family of classes in $H^1(K_n,T)$ over a tower of fields, related by Euler factors. It bounds Selmer groups. Examples are cyclotomic units, Heegner points (Kolyvagin) and Kato's zeta elements.

## arithmetic-geometry
Faltings's theorem | thm | algebraic-curves
A smooth projective curve of genus at least 2 over a number field has finitely many rational points. Vojta gave a second proof by Diophantine approximation. The number is bounded in terms of genus, degree of the field and Mordell–Weil rank (Dimitrov–Gao–Habegger, Kühne).
Weil conjectures | thm | etale-cohomology
For a smooth projective variety over $\mathbb F_q$, $Z(t)=\exp\sum\#X(\mathbb F_{q^n})\frac{t^n}n$ is a rational function with a functional equation, and its zeros and poles have absolute values $q^{-i/2}$. Proved by Dwork, Grothendieck and Deligne (1974).
Height function | def |
$H(x_0:\cdots:x_n)=\prod_v\max_i|x_i|_v$ on projective space over a number field. There are finitely many points of bounded height and degree (Northcott). On abelian varieties there is a canonical quadratic version (Néron–Tate).
Brauer–Manin obstruction | def | brauer-groups
Elements of $\mathrm{Br}(X)$ cut out a subset of $X(\mathbb A_K)$ containing all rational points. It explains many failures of the Hasse principle; Skorobogatov found a variety where it does not suffice. For rationally connected varieties it is conjectured to be the only obstruction (Colliot-Thélène).
Manin's conjecture | conj | birational-geometry
On a Fano variety with dense rational points the number of points of anticanonical height $\le B$ outside a thin set grows like $cB(\log B)^{r-1}$, $r$ the rank of the Picard group. Known for toric varieties (Batyrev–Tschinkel) and flag varieties.
Bombieri–Lang conjecture | conj | complex-geometry
On a variety of general type over a number field rational points are not dense. It would imply a bound for the number of points on curves of fixed genus over a fixed field (Caporaso–Harris–Mazur). A proof was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).

## shimura-varieties
Heegner point | def | elliptic-curves
The image on an elliptic curve of a point of $X_0(N)$ with complex multiplication. Its height is proportional to $L'(E/K,1)$ (Gross–Zagier). If it has infinite order the rank of $E(K)$ is 1 (Kolyvagin).
André–Oort conjecture | thm | o-minimality
A subvariety of a Shimura variety containing a Zariski dense set of special points is a component of a Shimura subvariety translated by Hecke correspondences. Proved for abelian type by Tsimerman and in general by Pila, Shankar and Tsimerman (announced 2021).

## p-adic-hodge-theory
Hodge–Tate decomposition | thm | hodge-theory
For smooth proper $X$ over a $p$-adic field, $H^n(X_{\overline K},\mathbb Q_p)\otimes\mathbb C_p\cong\bigoplus H^{n-q}(X,\Omega^q)\otimes\mathbb C_p(-q)$. For abelian varieties it is due to Tate, in general to Faltings. Scholze extended it to rigid spaces.
Fontaine's period rings | def |
$B_{cris}\subset B_{st}\subset B_{dR}$, algebras with Galois action, Frobenius, monodromy and filtration. $V$ is crystalline if $\dim_{K_0}(V\otimes B_{cris})^{G_K}=\dim V$, which holds for cohomology of varieties with good reduction. De Rham representations are potentially semistable (Berger).
Fargues–Fontaine curve | def | vector-bundles-moduli
A regular one-dimensional scheme over $\mathbb Q_p$ attached to a perfectoid field of characteristic $p$. It is not of finite type but behaves like a complete curve: if the field is algebraically closed, vector bundles are classified by Harder–Narasimhan slopes in $\mathbb Q$.

## perfectoid-spaces
Tilting equivalence | thm |
For a perfectoid field $K$ with tilt $K^\flat$, perfectoid $K$-algebras and perfectoid $K^\flat$-algebras are equivalent categories, and finite étale covers correspond. For $K=\widehat{\mathbb Q_p(p^{1/p^\infty})}$ the tilt is the completed perfection of $\mathbb F_p((t))$.

## arakelov-geometry
Faltings height | def | abelian-varieties
The Arakelov degree of the sheaf of top differential forms on the Néron model of an abelian variety. Only finitely many isomorphism classes over a number field have bounded height and given dimension and semistable reduction. It is the key to Faltings's proof of the Mordell conjecture.

## anabelian-geometry
Dessins d'enfants | def | graph-theory riemann-surfaces
Finite bipartite graphs embedded in surfaces with disc complements. They correspond to coverings of $\mathbb P^1$ branched over $0,1,\infty$ and thus to curves over $\overline{\mathbb Q}$ (Belyi). The Galois group of $\mathbb Q$ acts faithfully on them.
Section conjecture | conj |
For a smooth projective curve of genus $\ge2$ over a number field, rational points are in bijection with conjugacy classes of sections of $\pi_1(X)\to\mathrm{Gal}(\overline K/K)$. Injectivity is known. A proof of the analogue over $p$-adic fields was announced in October 2026 (OpenAI, not yet refereed).

## arithmetic-statistics
Cohen–Lenstra heuristics | conj | random-matrix-theory
The odd $p$-part of the class group of a random imaginary quadratic field is isomorphic to $A$ with probability proportional to $1/|\mathrm{Aut}A|$. The mean 3-torsion agrees with this (Davenport–Heilbronn). Smith proved the analogue for $2^\infty$-parts.
Goldfeld's conjecture | conj | elliptic-curves
Among quadratic twists of an elliptic curve over $\mathbb Q$ half have rank 0 and half rank 1, the rest having density 0. Smith's distribution of $2^\infty$-Selmer groups gives the upper bounds on ranks in many families. A proof in general was announced in October 2026 (OpenAI, not yet refereed); Burungale and Tian prove that half of the twists have analytic rank 0 (preprint).

## arithmetic-dynamics
Uniform boundedness conjecture | conj |
The number of preperiodic points over number fields of degree $D$ of a morphism $\mathbb P^n\to\mathbb P^n$ of degree $d\ge2$ is bounded in terms of $D,n,d$ (Morton–Silverman). For $x^2+c$ over $\mathbb Q$ no rational points of period 4 or 5 exist (Morton; Flynn–Poonen–Schaefer).
Collatz conjecture | conj | computability-theory ergodic-theory
Iterating $n\mapsto n/2$ for even and $n\mapsto3n+1$ for odd $n$ reaches 1 from each positive integer. Tao proved that almost all orbits, in logarithmic density, attain values below any function tending to infinity. A generalised form of the problem is undecidable (Conway).

## function-field-arithmetic
Drinfeld module | def | elliptic-curves
A ring homomorphism $\varphi:\mathbb F_q[t]\to K\{\tau\}$ to twisted polynomials in Frobenius, $\varphi_t=\iota(t)+\cdots+g_r\tau^r$ with $g_r\ne0$. Analytically it is a quotient of a completed algebraic closure by a lattice of rank $r$. Rank 1 gives class field theory, rank 2 resembles elliptic curves.

## computational-number-theory
General number field sieve | algo | algebraic-number-theory
Factors $N$ by collecting smooth elements in a number field and in $\mathbb Q$ and finding a congruence of squares by linear algebra over $\mathbb F_2$. It is heuristically the fastest classical method for general large $N$; it factored the 896-bit number RSA-896 in 2026.
AKS primality test | algo | complexity-theory
$n$ is prime iff it is not a perfect power, has no small factors and $(X+a)^n\equiv X^n+a$ modulo $(n,X^r-1)$ for a suitable $r=O(\log^5n)$ and small $a$. It was the first deterministic polynomial-time test (2002).

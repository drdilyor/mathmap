# comb | Combinatorics | #c6e65a

## enumerative-combinatorics | Enumerative combinatorics | 3 | 05A
near: algebraic-combinatorics analytic-combinatorics partitions-q-series graph-theory
pre:
thm: Inclusion–exclusion; Pólya enumeration theorem; Lagrange inversion; Matrix tree theorem; Lindström–Gessel–Viennot lemma
Counts the elements of families of finite sets, exactly or by structure-preserving bijections. Sequences are encoded by generating functions $\sum a_nx^n$ or $\sum a_nx^n/n!$, with operations on objects reflected in operations on series. The Catalan numbers $\frac1{n+1}\binom{2n}n$ count over 200 kinds of objects. The number of labelled trees on $n$ vertices is $n^{n-2}$. Nonintersecting lattice paths are counted by determinants. Alternating sign matrices are counted by $\prod_{k<n}\frac{(3k+1)!}{(n+k)!}$ (Zeilberger, Kuperberg).

## algebraic-combinatorics | Algebraic combinatorics | 3 | 05E
near: symmetric-functions enumerative-combinatorics matroid-theory finite-group-representations order-theory
pre: enumerative-combinatorics finite-group-representations
thm: Robinson–Schensted–Knuth correspondence; Hook length formula; Stanley–Reisner theory; Shapiro–Shapiro conjecture (Mukhin–Tarasov–Varchenko)
Uses algebra to solve combinatorial problems and combinatorics to describe algebraic structures. Young tableaux describe representations of symmetric and general linear groups; the RSK correspondence is a bijection between permutations and pairs of standard tableaux of equal shape, a combinatorial form of $\sum_\lambda(f^\lambda)^2=n!$. Face numbers of simplicial complexes are Hilbert functions of quotient rings. Association schemes and distance-regular graphs are studied through commutative matrix algebras.

## symmetric-functions | Symmetric functions & Schubert calculus | 2 | 05E05, 14N15
near: algebraic-combinatorics highest-weight-theory enumerative-geometry partitions-q-series
pre: enumerative-combinatorics
thm: Littlewood–Richardson rule; Haiman's $n!$ theorem; Saturation theorem (Knutson–Tao); Cauchy identity
The ring $\Lambda$ of symmetric functions is a polynomial ring in the elementary functions $e_1,e_2,\dots$. Its basis of Schur functions $s_\lambda$ corresponds to irreducible characters of $S_n$, to polynomial irreducible representations of $GL_n$ and to Schubert classes in Grassmannians; in each case $s_\lambda s_\mu=\sum c_{\lambda\mu}^\nu s_\nu$ gives the multiplicities. The conditions on eigenvalues of Hermitian matrices with $A+B=C$ are governed by these coefficients. Macdonald polynomials form a two-parameter deformation.

## analytic-combinatorics | Analytic combinatorics | 1 | 05A16
near: enumerative-combinatorics asymptotic-analysis algorithms
pre: enumerative-combinatorics complex-analysis
thm: Flajolet–Odlyzko singularity analysis; Darboux's method; Quasi-powers theorem; Drmota–Lalley–Woods theorem
Obtains asymptotics of counting sequences from singularities of their generating functions as complex functions. The radius of convergence gives the exponential growth rate, the type of dominant singularity the subexponential factor: near $z=\rho$, $(1-z/\rho)^{-\alpha}$ contributes $\rho^{-n}n^{\alpha-1}/\Gamma(\alpha)$ for $\alpha\notin\{0,-1,\dots\}$. Tree-like structures typically have square root singularities and counts $C\rho^{-n}n^{-3/2}$. Bivariate generating functions yield limit laws for parameters.

## graph-theory | Graph theory | 3 | 05C
near: structural-graph-theory extremal-combinatorics spectral-graph-theory enumerative-combinatorics
pre:
thm: Four colour theorem; Kuratowski's theorem; Menger's theorem; Hall's marriage theorem; Tutte's 1-factor theorem
Studies sets of vertices with pairwise edges. The maximal number of internally disjoint paths between two nonadjacent vertices equals the minimal number of vertices separating them. A graph is planar iff it has no subdivision of $K_5$ or $K_{3,3}$. Planar graphs are 4-colourable (Appel–Haken, formally verified by Gonthier); Hadwiger's conjecture, that graphs without $K_t$ minor are $(t-1)$-colourable, holds for $t\le6$; counterexamples for large $t$ were announced in 2026 (OpenAI, with a Lean formalisation), while $O(t)$ colours suffice (Norin–Steiner, preprint). A graph is perfect iff it has no odd hole or odd antihole of length $\geq5$ (Chudnovsky–Robertson–Seymour–Thomas).

## structural-graph-theory | Graph minors & structure | 1 | 05C83
near: graph-theory parameterized-complexity order-theory
pre: graph-theory
thm: Robertson–Seymour theorem; Grid minor theorem; Graph minor structure theorem; Courcelle's theorem
Studies graphs through excluded substructures and decompositions. Each minor-closed class of finite graphs is characterised by finitely many forbidden minors, since finite graphs are well-quasi-ordered under the minor relation. Tree-width measures similarity to a tree; graphs of large tree-width contain large grid minors. Graphs excluding a fixed minor are glued along small cliques from pieces almost embedded in a surface of bounded genus. Properties definable in monadic second-order logic are decidable in linear time on bounded tree-width.

## extremal-combinatorics | Extremal combinatorics | 2 | 05C35, 05D
near: graph-theory ramsey-theory probabilistic-combinatorics graph-limits
pre: graph-theory
thm: Turán's theorem; Erdős–Stone theorem; Szemerédi's regularity lemma; Sperner's theorem; Erdős–Ko–Rado theorem
Determines the maximal size of a structure that avoids given configurations. For a graph $H$ with chromatic number $\chi(H)$, the largest number of edges in an $n$-vertex graph without $H$ is $\left(1-\frac1{\chi(H)-1}+o(1)\right)\binom n2$; for bipartite $H$ the order of magnitude is usually unknown. An antichain of subsets of $[n]$ has at most $\binom n{\lfloor n/2\rfloor}$ members. Every large graph can be partitioned into boundedly many parts so that most pairs are quasirandom.

## ramsey-theory | Ramsey theory | 2 | 05D10
near: extremal-combinatorics infinitary-combinatorics additive-combinatorics
pre: graph-theory
thm: Ramsey's theorem; Van der Waerden's theorem; Hales–Jewett theorem; Graham–Rothschild theorem; Kechris–Pestov–Todorcevic correspondence
Shows that sufficiently large structures contain highly organised substructures. For all $k$ there is $R(k)$ such that every 2-colouring of the edges of $K_{R(k)}$ has a monochromatic $K_k$; $2^{k/2}<R(k)\le4^k$ for $k \geq 3$, and Campos, Griffiths, Morris and Sahasrabudhe improved the upper bound to $(4-\varepsilon)^k$ in 2023, and later work reached $3.8^k$ for large $k$ (Gupta–Ndiaye–Norin–Wei). Finite colourings of $\mathbb N$ have arbitrarily long monochromatic progressions. Structural Ramsey theory is equivalent to extreme amenability of certain automorphism groups.

## additive-combinatorics | Additive combinatorics | 3 | 11B30
near: additive-number-theory ergodic-theory fourier-analysis extremal-combinatorics incidence-geometry
pre: fourier-analysis extremal-combinatorics
thm: Szemerédi's theorem; Freiman's theorem; Green–Tao theorem; Marton's conjecture (Gowers–Green–Manners–Tao); Kelley–Meka bound
Studies sums and progressions in subsets of abelian groups. A set of integers of positive upper density contains arbitrarily long arithmetic progressions, and so do the primes. If $A\subset\mathbb Z$ is finite with $|A+A|\le K|A|$, then $A$ is a dense subset of a generalised progression of bounded dimension. Gowers uniformity norms control progressions, and their inverse theorem involves nilsequences. Kelley and Meka showed that sets without 3-term progressions in $\{1,\dots,N\}$ have at most $N\exp(-c(\log N)^{1/12})$ elements; Bloom and Sisask improved the exponent to $1/9$.

## probabilistic-combinatorics | Probabilistic method | 2 | 05D40
near: extremal-combinatorics random-graphs concentration-of-measure algorithms
pre: graph-theory probability-theory
thm: Lovász local lemma; Erdős's lower bound for Ramsey numbers; Rödl nibble; Kahn–Kalai conjecture (Park–Pham)
Proves existence of an object by showing that a random one has the required property with positive probability. Erdős obtained $R(k)>2^{k/2}$, and graphs with arbitrarily large girth and chromatic number. If each of a family of events has probability at most $p$, is independent of all but $d$ others, and $ep(d+1)\le1$, then with positive probability none occurs; Moser and Tardos gave an algorithmic version. Keevash used randomised algebraic constructions to prove existence of designs.

## random-graphs | Random graphs | 2 | 05C80
near: probabilistic-combinatorics percolation network-science graph-limits
pre: graph-theory probability-theory
thm: Erdős–Rényi phase transition; Threshold for connectivity; Friedgut's sharp threshold theorem; Bollobás's chromatic number theorem
In $G(n,p)$ each of the $\binom n2$ edges is present independently with probability $p$. For $p=c/n$ the largest component has size $O(\log n)$ if $c<1$, order $n^{2/3}$ at $c=1$, and linear size if $c>1$. Connectivity appears at $p=\frac{\log n}n$, exactly when isolated vertices disappear. Every nontrivial monotone property has a threshold function. Random regular graphs are almost Ramanujan (Friedman). Random constraint satisfaction problems have satisfiability thresholds, known exactly for large clause size.

## graph-limits | Graph limits | 1 | 05C60, 05C99
near: extremal-combinatorics random-graphs ergodic-theory graph-theory
pre: extremal-combinatorics measure-theory
thm: Lovász–Szegedy theorem; Aldous–Hoover theorem; Benjamini–Schramm convergence; Razborov's flag algebras
Studies sequences of graphs through limit objects. A sequence of dense graphs converges if the density of each fixed subgraph converges, and the limit is a graphon, a symmetric measurable function $W:[0,1]^2\to[0,1]$, unique up to measure-preserving rearrangement. The space of graphons is compact in the cut metric, which contains the regularity lemma. Sparse graphs of bounded degree have unimodular random rooted graphs as limits; whether each of these is a limit of finite graphs, the Aldous–Lyons conjecture, was answered negatively in a 2024 preprint.

## spectral-graph-theory | Spectral graph theory & expanders | 2 | 05C50, 05C48
near: graph-theory markov-chains spectral-geometry pseudorandomness
pre: graph-theory linear-algebra
thm: Cheeger–Alon–Milman inequality; Alon–Boppana bound; Lubotzky–Phillips–Sarnak and Margulis Ramanujan graphs; Marcus–Spielman–Srivastava theorem; Huang's sensitivity theorem
Relates properties of graphs to eigenvalues of adjacency and Laplacian matrices. An expander family consists of sparse graphs with a uniform spectral gap, equivalently uniform edge expansion. For $d$-regular graphs the second eigenvalue is at least $2\sqrt{d-1}-o(1)$; graphs attaining this bound are Ramanujan. For degree $p+1$ they were constructed from quaternion algebras, using the Ramanujan conjecture. Bipartite ones exist for all degrees by interlacing polynomials.

## matroid-theory | Matroid theory | 2 | 05B35
near: graph-theory algebraic-combinatorics linear-integer-programming tropical-geometry
pre: linear-algebra graph-theory
thm: Tutte's representability theorems; Rado–Edmonds greedy theorem; Heron–Rota–Welsh theorem (Adiprasito–Huh–Katz); Matroid intersection theorem
Axiomatises linear independence: a finite set with a nonempty, hereditary family of independent sets such that if $|I|<|J|$ some element of $J$ extends $I$. Vector configurations and forests in graphs are examples, but almost all matroids are not representable over any field (Nelson). Matroids are exactly the hereditary systems for which the greedy algorithm finds optimal bases for all weights. The coefficients of the characteristic polynomial are log-concave in absolute value, proved by a combinatorial Hodge theory.

## design-theory | Design theory | 1 | 05B
near: finite-geometry coding-theory finite-groups probabilistic-combinatorics
pre: linear-algebra
thm: Fisher's inequality; Bruck–Ryser–Chowla theorem; Wilson's theorem; Keevash's existence theorem
A $t$-$(v,k,\lambda)$ design is a family of $k$-subsets of a $v$-set such that each $t$-subset lies in exactly $\lambda$ of them. Obvious divisibility conditions are necessary; Keevash proved that they are sufficient for fixed $t,k,\lambda$ and large $v$. Projective planes of order $n$ are $2$-$(n^2+n+1,n+1,1)$ designs; all known ones have prime power order, and order 10 was excluded by computer. The Witt design $S(5,8,24)$ has automorphism group $M_{24}$. The existence of Hadamard matrices of each order $4k$ is open.

## finite-geometry | Finite geometry | 1 | 51E
near: design-theory projective-geometry coding-theory
pre: projective-geometry
thm: Segre's theorem; Tits's classification of polar spaces; Dvir's finite field Kakeya theorem; Ball's theorem (MDS over prime fields)
Studies projective, affine and polar spaces over finite fields and related incidence structures. In a projective plane over $\mathbb F_q$ with $q$ odd, each set of $q+1$ points with no three collinear is a conic (Segre). Generalised polygons, introduced by Tits, are the rank two buildings; finite thick ones exist only as $n$-gons with $n=3,4,6,8$ (Feit–Higman). Dvir proved with a short polynomial argument that a subset of $\mathbb F_q^n$ containing a line in each direction has at least $c_nq^n$ elements.

## incidence-geometry | Incidence geometry & polynomial method | 1 | 52C10
near: discrete-geometry additive-combinatorics harmonic-analysis
pre: graph-theory algebraic-varieties
thm: Szemerédi–Trotter theorem; Guth–Katz theorem; Sum–product theorem; Croot–Lev–Pach/Ellenberg–Gijswijt cap set theorem; Combinatorial Nullstellensatz
Bounds the number of incidences between points and lines, curves or other varieties. For $m$ points and $n$ lines in the real plane it is $O(m^{2/3}n^{2/3}+m+n)$, which is sharp. The polynomial method finds a polynomial of low degree vanishing on, or partitioning, a finite set and then uses Bézout-type bounds. It shows that subsets of $\mathbb F_3^n$ without three collinear points have size $O(2.756^n)$. For finite $A\subset\mathbb R$, $\max(|A+A|,|AA|)\gg|A|^{1+c}$ for a constant $c>0$.

## order-theory | Order & lattice theory | 2 | 06
near: universal-algebra algebraic-combinatorics set-theory
pre:
thm: Birkhoff's representation theorem; Dilworth's theorem; Knaster–Tarski theorem; Stone duality; Rota's Möbius inversion
Studies partially ordered sets. In a finite poset the maximal size of an antichain equals the minimal number of chains covering it. Finite distributive lattices are the lattices of down-sets of posets. Each monotone map of a complete lattice to itself has a fixed point, and the fixed points form a complete lattice. Boolean algebras are dual to compact totally disconnected Hausdorff spaces. In the incidence algebra $g(x)=\sum_{y\le x}f(y)$ is inverted by the Möbius function, a common form of inclusion–exclusion and number-theoretic inversion.

## polytopes | Polytopes | 2 | 52B
near: convex-geometry toric-geometry linear-integer-programming coxeter-groups topological-combinatorics
pre: linear-algebra
thm: g-theorem (Billera–Lee, Stanley); Upper bound theorem (McMullen); Steinitz's theorem; Euler–Poincaré relation; Ehrhart–Macdonald reciprocity
Convex hulls of finitely many points in $\mathbb R^d$, or equivalently bounded intersections of finitely many half-spaces. Face numbers of simplicial polytopes are characterised completely by the $g$-theorem, whose necessity was proved with toric varieties; The extension to spheres was proved by Adiprasito and by Papadakis and Petrotou (preprints). Graphs of 3-polytopes are the planar 3-connected graphs. For a lattice polytope the number of lattice points in $kP$ is a polynomial in $k$. The Hirsch conjecture $\operatorname{diam}\le n-d$ is false (Santos); a disproof of any polynomial bound in $n$ was announced in 2026 (OpenAI, with a Lean formalisation).

## topological-combinatorics | Topological combinatorics | 1 | 05E45, 55U10
near: polytopes algebraic-topology order-theory discrete-geometry
pre: algebraic-topology graph-theory
thm: Lovász's theorem on Kneser graphs; Borsuk–Ulam theorem; Topological Tverberg theorem and counterexamples; Björner's shellability; Forman's discrete Morse theory
Applies algebraic topology to discrete problems. The Kneser graph on $k$-subsets of $[n]$, $n\ge2k$, with disjoint sets adjacent, has chromatic number $n-2k+2$; Lovász derived this from the Borsuk–Ulam theorem. The order complex of a poset has reduced Euler characteristic given by the Möbius function. For prime powers $r$, a continuous map of a $(d+1)(r-1)$-simplex to $\mathbb R^d$ identifies points of $r$ disjoint faces; for other $r$ this fails in high dimension (Frick, Mabillard–Wagner).

## combinatorial-game-theory | Combinatorial game theory | 1 | 91A46
near: order-theory game-theory set-theory
pre: enumerative-combinatorics
thm: Sprague–Grundy theorem; Conway's surreal numbers; Strategy stealing; Bouton's theorem on Nim
Studies two-player games of perfect information without chance. Every short impartial game under normal play is equivalent to a Nim heap, whose size is the minimal excludant of the values of its options; the value of a sum is the bitwise exclusive or. Conway showed that partisan games modulo equivalence form a partially ordered abelian group, containing the surreal numbers, a proper class ordered field that contains all reals and ordinals. Deciding the winner is PSPACE- or EXPTIME-complete for many generalised games.

## combinatorics-on-words | Combinatorics on words | 1 | 68R15
near: symbolic-dynamics automata-theory semigroup-theory
pre: enumerative-combinatorics
thm: Thue's theorems; Morse–Hedlund theorem; Fine–Wilf theorem; Lyndon factorisation; Cobham's theorem
Studies finite and infinite sequences over an alphabet. The Thue–Morse word contains no factor $axaxa$ with $a$ a letter, and there are infinite square-free words over three letters. An infinite word is eventually periodic iff for some $n$ it has at most $n$ factors of length $n$; the Sturmian words, with exactly $n+1$, code irrational rotations. Every word is a unique nonincreasing product of Lyndon words. If a set of integers is recognisable in two multiplicatively independent bases, it is ultimately periodic.

## tilings | Tilings & aperiodic order | 1 | 52C20, 52C23
near: discrete-geometry symbolic-dynamics computability-theory
pre: group-theory
thm: Berger's theorem; Penrose tilings; Smith–Myers–Kaplan–Goodman-Strauss monotile; Greenfeld–Tao counterexample to periodic tiling
Studies coverings of a space by copies of given tiles without overlap. Whether a finite set of tiles admits a tiling of the plane is undecidable, and hence there are finite sets that tile only nonperiodically. Penrose found such sets with two tiles, and in 2023 a single tile, the "hat", was found, followed by one that needs no reflections. Cut-and-project sets explain quasicrystalline diffraction with symmetries impossible for lattices. In high dimension there is a set that tiles $\mathbb Z^d$ by translation only nonperiodically.

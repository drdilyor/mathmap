## enumerative-combinatorics
Generating function | def | analytic-combinatorics
$\sum a_nx^n$, or $\sum a_nx^n/n!$ for labelled structures. Disjoint union and product of classes correspond to sum and product. The sequence satisfies a linear recurrence with constant coefficients iff the series is rational.
Binomial coefficient | def | commutative-algebra
$\binom nk=\frac{n!}{k!(n-k)!}$, the number of $k$-subsets of an $n$-set, with $(1+x)^n=\sum\binom nkx^k$. Modulo a prime $p$ it is the product of the binomial coefficients of the base $p$ digits (Lucas).
Catalan numbers | def | polytopes
$C_n=\frac1{n+1}\binom{2n}n=1,1,2,5,14,42,\dots$ They count binary trees with $n$ inner nodes, triangulations of an $(n+2)$-gon, Dyck paths and noncrossing partitions. $C(x)=1+xC(x)^2$ and $C_n\sim4^nn^{-3/2}/\sqrt\pi$.
Fibonacci numbers | def | elementary-number-theory
$F_{n+1}=F_n+F_{n-1}$, $F_0=0$, $F_1=1$; $F_n=\frac{\varphi^n-\bar\varphi^n}{\sqrt5}$. $\gcd(F_m,F_n)=F_{\gcd(m,n)}$. The only perfect powers among them are $0,1,8,144$ (Bugeaud–Mignotte–Siksek).
Inclusion–exclusion principle | thm | order-theory
$|\bigcup A_i|=\sum_{\emptyset\ne S}(-1)^{|S|+1}|\bigcap_{i\in S}A_i|$. The number of permutations without fixed point is $n!\sum_{k\le n}\frac{(-1)^k}{k!}$. It is Möbius inversion in the lattice of subsets.
Pólya enumeration theorem | thm | group-theory
The number of colourings of $X$ with $m$ colours up to a finite group $G$ is $\frac1{|G|}\sum_gm^{c(g)}$, $c(g)$ the number of cycles of $g$ on $X$. The weighted version substitutes power sums in the cycle index.
Lagrange inversion | thm | complex-analysis
If $f(x)=x\varphi(f(x))$ with $\varphi(0)\ne0$, then $[x^n]f=\frac1n[u^{n-1}]\varphi(u)^n$. With $\varphi=e^u$ it gives the number $n^{n-1}$ of rooted labelled trees.
Matrix tree theorem | thm | spectral-graph-theory
The number of spanning trees of a graph is any cofactor of its Laplacian, i.e. $\frac1n\lambda_1\cdots\lambda_{n-1}$ with the nonzero eigenvalues if connected (Kirchhoff). For $K_n$ it is $n^{n-2}$ (Cayley).
Pigeonhole principle | thm | proof-complexity
If $n+1$ objects lie in $n$ classes, two share a class. It yields Dirichlet's approximation theorem and the Erdős–Szekeres theorem: $n^2+1$ distinct numbers contain a monotone subsequence of length $n+1$.
Stirling and Bell numbers | def |
$S(n,k)$ counts partitions of an $n$-set into $k$ blocks, and $x^n=\sum_kS(n,k)x(x-1)\cdots(x-k+1)$. $B_n=\sum_kS(n,k)$ has generating function $e^{e^x-1}$ and equals $\frac1e\sum k^n/k!$ (Dobiński).

## algebraic-combinatorics
Young tableau | def | finite-group-representations
A filling of a partition diagram; standard if $1,\dots,n$ increase along rows and columns, semistandard if rows weakly and columns strictly increase. The number of standard ones of shape $\lambda$ is $n!/\prod h$ over hook lengths (Frame–Robinson–Thrall).
Robinson–Schensted–Knuth correspondence | algo | kpz-universality
A bijection from nonnegative integer matrices to pairs of semistandard tableaux of equal shape. For permutations inverse exchanges the two tableaux, and the first row has the length of a longest increasing subsequence. It proves Cauchy's identity.
Association scheme | def | coding-theory
A partition of $X\times X$ into symmetric relations whose adjacency matrices span a commutative algebra. Positivity in the dual basis gives Delsarte's linear programming bound for codes and designs.
Simplicial complex and face ring | def | polytopes
For a simplicial complex $\Delta$, $k[\Delta]=k[x_v]/(\prod_{v\in F}x_v:F\notin\Delta)$. It is Cohen–Macaulay iff links have reduced homology only in top degree (Reisner). This yields the upper bound theorem for spheres (Stanley).

## symmetric-functions
Schur function | def | highest-weight-theory
$s_\lambda(x_1,\dots,x_n)=\det(x_i^{\lambda_j+n-j})/\det(x_i^{n-j})=\sum_Tx^T$ over semistandard tableaux of shape $\lambda$. These are the characters of irreducible polynomial representations of $GL_n$ and an orthonormal basis of symmetric functions.
Littlewood–Richardson rule | thm | intersection-theory
$s_\lambda s_\mu=\sum c^\nu_{\lambda\mu}s_\nu$, where $c^\nu_{\lambda\mu}$ counts semistandard skew tableaux of shape $\nu/\lambda$ and content $\mu$ whose reverse reading word is a lattice word. $c^{N\nu}_{N\lambda,N\mu}\ne0$ implies $c^\nu_{\lambda\mu}\ne0$ (Knutson–Tao).
Macdonald polynomial | def | quantum-groups
$P_\lambda(x;q,t)$, orthogonal symmetric polynomials specialising to Schur ($q=t$), Hall–Littlewood ($q=0$) and Jack polynomials. Expansion coefficients of the modified ones in Schur functions are in $\mathbb N[q,t]$ (Haiman), shown by the geometry of Hilbert schemes of points.
Horn's problem | thm | linear-algebra
The possible eigenvalues of $A,B,A+B$ for Hermitian $n\times n$ matrices are described by linear inequalities indexed recursively by nonzero Littlewood–Richardson coefficients (Klyachko, Knutson–Tao).

## analytic-combinatorics
Singularity analysis | thm | complex-analysis
If $f$ is analytic in a slit neighbourhood of its disc of convergence and $f(z)\sim(1-z/\rho)^{-\alpha}$ at $\rho$, then $[z^n]f\sim\rho^{-n}n^{\alpha-1}/\Gamma(\alpha)$, $\alpha\notin\mathbb Z_{\le0}$ (Flajolet–Odlyzko).

## graph-theory
Graph | def |
A set of vertices with a set of two-element subsets, the edges. The degrees sum to twice the number of edges. A connected graph has a closed trail using every edge once iff all degrees are even (Euler 1736).
Tree | def | data-structures
A connected graph without cycles; for $n$ vertices equivalently connected with $n-1$ edges, or any two vertices joined by a unique path. Every connected graph contains a spanning tree.
Planar graph | def | geometric-topology
Embeddable in the plane; then $V-E+F=2$ if connected, so $E\le3V-6$ for $V\ge3$. Characterised by excluding $K_5$ and $K_{3,3}$ (Kuratowski, Wagner). Each is the contact graph of a circle packing (Koebe–Andreev–Thurston).
Chromatic number | def | approximation-hardness
Least number of colours of a proper vertex colouring. $\chi\le\Delta$ unless the connected graph is complete or an odd cycle (Brooks). Approximation within $n^{1-\varepsilon}$ is NP-hard. The number of colourings is a polynomial in the number of colours.
Hall's marriage theorem | thm | linear-integer-programming
A bipartite graph with finite side $A$ has a matching covering $A$ iff $|N(S)|\ge|S|$ for all $S\subseteq A$. Equivalent to theorems of Kőnig, Menger and Dilworth in the sense of easy mutual derivation.
Hamiltonian cycle | def | complexity-theory
A cycle through all vertices. It exists if $n\ge3$ and all degrees are at least $n/2$ (Dirac). Deciding existence is NP-complete. Planar 4-connected graphs have one (Tutte).
Perfect graph | def | convex-optimization
$\chi(H)=\omega(H)$ for each induced subgraph. Complements of perfect graphs are perfect (Lovász). A graph is perfect iff neither it nor its complement contains an induced odd cycle of length $\ge5$. Colouring them takes polynomial time by semidefinite programming.
Tutte polynomial | def | knot-theory statistical-mechanics
$T_G(x,y)=\sum_{A\subseteq E}(x-1)^{r(E)-r(A)}(y-1)^{|A|-r(A)}$, universal for deletion and contraction. $T(1,1)$ counts spanning trees of connected graphs. It contains the chromatic polynomial, the Potts partition function and the Jones polynomial of alternating links.
Hadwiger's conjecture | conj | structural-graph-theory
A graph with chromatic number $t$ has $K_t$ as a minor. For $t\le4$ elementary, for $t=5,6$ equivalent to the four colour theorem (Wagner; Robertson–Seymour–Thomas). Graphs without $K_t$ minor are $O(t)$-colourable (Norin–Steiner, preprint 2026). Counterexamples to the conjecture for large $t$ were announced in 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Reconstruction conjecture | conj |
Finite graphs with at least 3 vertices are determined up to isomorphism by the multiset of their vertex-deleted subgraphs (Kelly, Ulam). True for trees, regular and disconnected graphs, and almost all graphs.
Cayley graph | def | geometric-group-theory
Vertices are elements of a group, edges join $g$ to $gs$, $s\in S=S^{-1}$. A graph has this form for $G$ iff $G$ acts regularly on its vertices (Sabidussi). The Petersen graph is vertex transitive but not a Cayley graph.

## structural-graph-theory
Graph minor theorem | thm | order-theory
In each infinite sequence of finite graphs one is a minor of a later one (Robertson–Seymour, completed in 2004). So each minor-closed property is given by finitely many excluded minors and decidable in polynomial time, though not constructively. For trees and topological minors it is Kruskal's theorem.

## extremal-combinatorics
Turán's theorem | thm |
A graph on $n$ vertices without $K_{r+1}$ has at most $(1-\frac1r)\frac{n^2}2$ edges, with equality for complete $r$-partite graphs with equal parts. For hypergraphs already the density for $K_4^{(3)}$ is unknown; $5/9$ is conjectured.
Szemerédi's regularity lemma | thm | additive-combinatorics graph-limits
For each $\varepsilon$ there is $M$ such that each graph has an equipartition into at most $M$ and at least $1/\varepsilon$ parts with all but an $\varepsilon$ fraction of pairs $\varepsilon$-regular. $M$ must be a tower of twos of height polynomial in $1/\varepsilon$ (Gowers).
Erdős–Ko–Rado theorem | thm | finite-geometry
A family of pairwise intersecting $k$-subsets of $[n]$, $n\ge2k$, has at most $\binom{n-1}{k-1}$ members; for $n>2k$ only stars attain this. A proof uses eigenvalues of Kneser graphs.
Sunflower lemma | thm | circuit-complexity
A family of more than $k!(r-1)^k$ sets of size $k$ contains $r$ sets with equal pairwise intersections (Erdős–Rado). The bound was improved to $(Cr\log k)^k$ (Alweiss–Lovett–Wu–Zhang and successors). $C(r)^k$ is conjectured; a proof was announced in November 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Union-closed sets conjecture | conj | information-theory
In a finite union-closed family other than $\{\emptyset\}$ some element lies in at least half of the sets (Frankl 1979). Gilmer proved a constant proportion by an entropy argument in 2022, soon improved to $\frac{3-\sqrt5}2\approx0.38$.

## ramsey-theory
Ramsey's theorem | thm | reverse-mathematics
For each finite colouring of the $k$-subsets of $\mathbb N$ there is an infinite set all of whose $k$-subsets have one colour. The finite version defines the Ramsey numbers: $R(3,3)=6$, $R(4,4)=18$, $43\le R(5,5)\le46$.
Van der Waerden's theorem | thm | ergodic-theory
Each finite colouring of $\mathbb N$ has monochromatic arithmetic progressions of every finite length. Shelah gave primitive recursive bounds, Gowers $2^{2^{r^{2^{2^{k+9}}}}}$.
Hales–Jewett theorem | thm | combinatorial-game-theory
For $k,r$ there is $n$ such that each $r$-colouring of $[k]^n$ has a monochromatic combinatorial line. It implies van der Waerden's theorem. The density version is due to Furstenberg and Katznelson, with an elementary proof by a Polymath project.
Schur's theorem | thm | elementary-number-theory
Each finite colouring of the positive integers has a monochromatic solution of $x+y=z$. Hence $x^n+y^n=z^n$ is solvable nontrivially modulo each large prime. Rado characterised the linear systems with this property.

## additive-combinatorics
Szemerédi's theorem | thm | ergodic-theory
A set $A\subset\mathbb N$ with positive upper density contains arithmetic progressions of each length. Subsets of $[N]$ without $k$ terms, $k\ge5$, have size at most $N\exp(-(\log\log N)^{c_k})$ for large $N$ (Leng–Sah–Sawhney 2024); a bound $C_kN\exp(-c_k(\log N)^{\varepsilon_k})$ was announced in October 2026 (OpenAI, not yet refereed).
Green–Tao theorem | thm | analytic-number-theory
The primes contain arbitrarily long arithmetic progressions (2004). The proof transfers Szemerédi's theorem to sets dense relative to a pseudorandom majorant from sieve theory. The longest explicitly known one has 27 terms.
Freiman's theorem | thm | geometric-group-theory
A finite $A\subset\mathbb Z$ with $|A+A|\le K|A|$ lies in a generalised arithmetic progression of dimension $d(K)$ and size $\le C(K)|A|$. In $\mathbb F_2^n$, $A$ is covered by $K^{O(1)}$ cosets of a subgroup of size $\le|A|$ (Gowers–Green–Manners–Tao 2023), a proof formalised in Lean.
Gowers norms | def | fourier-analysis
$\|f\|_{U^k}^{2^k}=E_{x,h_1,\dots,h_k}\prod_\omega\mathcal C^{|\omega|}f(x+\omega\cdot h)$. $\|f\|_{U^2}=\|\hat f\|_4$. If $\|f\|_{U^{k+1}}$ is large, $f$ correlates with a nilsequence of step $k$ (Green–Tao–Ziegler).
Cap set problem | thm | incidence-geometry
A subset of $\mathbb F_3^n$ without three points on a line has at most $O(2.756^n)$ elements (Ellenberg–Gijswijt 2016, after Croot–Lev–Pach). The proof by polynomials of bounded degree, or slice rank, takes a few pages.
Sum–product conjecture | conj | incidence-geometry
Erdős–Szemerédi conjecture: $\max(|A+A|,|A\cdot A|)\ge c_\varepsilon|A|^{2-\varepsilon}$ for finite $A\subset\mathbb Z$. Known with exponent slightly above $4/3$ (Solymosi; Konyagin–Shkredov and others). For finite $A\subset\mathbb R$ the analogous statement is false (Bloom–Sawin–Schildkraut–Zhelezov, preprint 2026). In $\mathbb F_p$ Bourgain, Katz and Tao proved a nontrivial version.

## probabilistic-combinatorics
Lovász local lemma | thm | randomized-algorithms
Events of probability at most $p$, each mutually independent of all but $d$ others, are all avoided with positive probability if $ep(d+1)\le1$. Resampling violated events finds such an outcome in expected linear time (Moser–Tardos).
Entropy method | algo | information-theory
Counts objects by the entropy of a random one and subadditivity. Shearer's inequality bounds $H(X)$ by projections. Results include Brègman's bound on permanents and bounds for independent sets in regular graphs (Kahn, Zhao).
Kahn–Kalai conjecture | thm | random-graphs
The threshold of an increasing property $\mathcal F$ of subsets of a finite set is at most $Kq(\mathcal F)\log\ell(\mathcal F)$, with $q$ the expectation threshold and $\ell$ the maximal size of a minimal element (Park–Pham 2022).

## random-graphs
Giant component | thm | levy-processes
In $G(n,c/n)$ with $c>1$ a.a.s. the largest component has $(\beta+o(1))n$ vertices, $\beta=1-e^{-c\beta}$, and all others $O(\log n)$. In the window $c=1+\lambda n^{-1/3}$ sizes of order $n^{2/3}$ converge to excursions of a Brownian motion with parabolic drift (Aldous).
Rado graph | def | model-theory
The countable graph in which, for finite disjoint $U,V$, some vertex is adjacent to all of $U$ and none of $V$. It is unique, contains each countable graph as an induced subgraph, and is almost surely the random graph with edge probability $p\in(0,1)$.

## graph-limits
Graphon | def | measure-theory
A symmetric measurable $W:[0,1]^2\to[0,1]$. The density of $F$ is $\int\prod_{ij\in F}W(x_i,x_j)$. Each convergent sequence of graphs has such a limit. Modulo measure-preserving maps graphons form a compact space.
Sidorenko's conjecture | conj | probability-theory
For bipartite $H$ and each graphon $W$ of density $p$, the density of $H$ is at least $p^{e(H)}$: random graphs minimise the number of copies. Known for trees, even cycles, complete bipartite graphs and hypercubes. A counterexample $H$ with 35 vertices and 66 edges was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).

## spectral-graph-theory
Graph Laplacian | def | markov-chains
$L=D-A$, with $x^TLx=\sum_{ij\in E}(x_i-x_j)^2$. The multiplicity of 0 is the number of components. For regular graphs $\lambda_2/2\le h\le\sqrt{2d\lambda_2}$, $h$ the edge expansion.
Ramanujan graph | def | automorphic-forms
A connected $d$-regular graph whose eigenvalues other than $\pm d$ satisfy $|\lambda|\le2\sqrt{d-1}$, the best possible asymptotically. Explicit infinite families are known for $d-1$ a prime power (Lubotzky–Phillips–Sarnak, Margulis, Morgenstern), and bipartite ones exist for all $d\ge3$ (Marcus–Spielman–Srivastava). For each fixed $d\ge3$ about 69% of the $d$-regular graphs on $N$ vertices are Ramanujan as $N\to\infty$ (Huang–McKenzie–Yau, preprint 2024).
Kadison–Singer problem | thm | operator-algebras
Pure states of the diagonal algebra of $B(\ell^2)$ extend uniquely to $B(\ell^2)$. Marcus, Spielman and Srivastava proved it in 2013 in Weaver's form: vectors of small norm forming a tight frame can be split into two nearly equal halves.

## matroid-theory
Matroid | def | linear-algebra
A finite set with an integer-valued rank function on its subsets, $0\le r\le|\cdot|$, monotone and submodular; equivalently given by independent sets, bases, circuits or flats. The complements of bases form the dual matroid. For planar graphs it corresponds to the dual graph.
Rota's conjecture | conj | finite-geometry
For each finite field the matroids representable over it are characterised by finitely many excluded minors. For $\mathbb F_2$ it is $U_{2,4}$ (Tutte). A proof was announced by Geelen, Gerards and Whittle in 2013; it is not yet fully published.
Lorentzian polynomial | def | convex-geometry
Homogeneous polynomials of degree $d\ge2$ with nonnegative coefficients and M-convex support, all of whose partial derivatives of order $d-2$ are quadratic forms with at most one positive eigenvalue (Brändén–Huh). Basis generating polynomials of matroids belong to them. This proves Mason's conjecture on log-concavity of independent sets.

## design-theory
Steiner system | def | finite-groups
$S(t,k,v)$: $k$-subsets of a $v$-set such that each $t$-subset lies in exactly one. $S(2,3,v)$ exists iff $v\equiv1,3\pmod6$ (Kirkman). For $t\ge6$ none is explicitly known, but they exist (Keevash).
Latin square | def | group-theory
An $n\times n$ array in which each of $n$ symbols occurs once in each row and column. For $n\ge2$ two orthogonal ones exist iff $n\ne2,6$ (Bose–Shrikhande–Parker). $n-1$ mutually orthogonal ones are equivalent to a projective plane of order $n\geq2$.
Hadamard matrix | def | coding-theory
A $\pm1$ matrix with $HH^T=nI$; then $n=1,2$ or $4\mid n$. Existence for each multiple of 4 is conjectured; matrices of order 668, for about twenty years the least open case, were announced in August 2026 (Alpöge, Voinov and Reynolds-Haertle) and checked by Egan, Kotsireas, London and Ó Catháin (preprint), and the least open order is now 3452. They maximise $|\det|$ among matrices with entries in $[-1,1]$.

## finite-geometry
Projective plane of order n | conj | design-theory
$n^2+n+1$ points and lines, two points on one line and two lines in one point, $n+1$ points per line, $n\ge2$. Do orders other than prime powers exist? Not $n\equiv1,2\pmod4$ unless a sum of two squares (Bruck–Ryser), and not $n=10$ (Lam).

## incidence-geometry
Szemerédi–Trotter theorem | thm | discrete-geometry
$m$ points and $n$ lines in the real plane have $O(m^{2/3}n^{2/3}+m+n)$ incidences. Székely's proof uses the crossing number inequality $\mathrm{cr}(G)\ge\frac{e^3}{64v^2}$ for $e\ge4v$. Over finite fields the analogue fails without restrictions.
Combinatorial Nullstellensatz | thm | commutative-algebra
If $f\in k[x_1,\dots,x_n]$ has degree $\sum t_i$ and nonzero coefficient of $\prod x_i^{t_i}$, then $f$ does not vanish on $\prod S_i$ whenever $|S_i|>t_i$ (Alon). It implies Cauchy–Davenport: $|A+B|\ge\min(p,|A|+|B|-1)$ in $\mathbb Z/p$.

## order-theory
Partially ordered set | def |
A set with a reflexive, antisymmetric, transitive relation. Each partial order extends to a linear one (Szpilrajn). Deciding the least number of linear orders whose intersection it is, the dimension, is NP-hard for values $\ge3$.
Dilworth's theorem | thm | linear-integer-programming
In a poset of finite width the greatest size of an antichain equals the least number of chains covering it. The dual, with chains and antichains exchanged, is elementary (Mirsky).
Lattice (order) | def | universal-algebra
A poset in which two elements have a supremum and an infimum. Subgroups, ideals and flats form lattices. It is distributive iff it contains neither the pentagon nor the diamond, and modular iff it does not contain the pentagon as a sublattice.
Boolean algebra | def | general-topology
A complemented distributive lattice. Each is isomorphic to the clopen subsets of a compact totally disconnected Hausdorff space, its space of ultrafilters (Stone). Finite ones are power sets. The countable atomless one is unique.
Knaster–Tarski theorem | thm | programming-languages
The fixed points of a monotone map of a complete lattice form a nonempty complete lattice; the least one is $\bigwedge\{x:f(x)\le x\}$. It gives semantics to recursive definitions and a proof of the Cantor–Bernstein theorem.

## polytopes
Regular polytope | def | coxeter-groups
A convex polytope whose symmetry group is transitive on flags. Five in dimension 3, six in dimension 4, and three in each dimension $\ge5$: simplex, cube, cross-polytope (Schläfli). Their symmetry groups are finite Coxeter groups with linear diagram.
Euler's polyhedron formula | thm | algebraic-topology
$V-E+F=2$ for convex polyhedra; $\sum_{i<d}(-1)^if_i=1-(-1)^d$ for $d$-polytopes. This is the only linear relation valid for all polytopes; simplicial ones satisfy in addition the Dehn–Sommerville equations.
Ehrhart polynomial | thm | toric-geometry
$L_P(k)=\#(kP\cap\mathbb Z^d)$ is a polynomial of degree $d$ for a $d$-dimensional lattice polytope, with leading coefficient $\operatorname{vol}P$, and $(-1)^dL_P(-k)$ counts interior points. For $d=2$ it is Pick's theorem $A=i+\frac b2-1$.
Associahedron | def | operads cluster-algebras
A polytope of dimension $n-2$ whose vertices are the bracketings of $n$ factors, or the triangulations of an $(n+1)$-gon. Stasheff introduced it for homotopy associativity. Versions for finite root systems come from cluster algebras.

## combinatorial-game-theory
Nim | def |
Players alternately remove any positive number of objects from one heap; who takes the last wins. The first player wins iff the binary sum without carry of heap sizes is nonzero (Bouton). Every impartial game is equivalent to a heap (Sprague–Grundy).
Surreal numbers | def | set-theory
Conway's class of pairs $\{L\mid R\}$ of sets of earlier numbers with no $\ell\ge r$. It is a real closed field containing all ordinals, and each ordered field embeds in it. It has a derivation making it an elementary extension of the field of transseries (Aschenbrenner–van den Dries–van der Hoeven).

## combinatorics-on-words
Thue–Morse sequence | def | symbolic-dynamics
$0110100110010110\ldots$, the parity of binary digit sums, fixed by $0\mapsto01$, $1\mapsto10$. It contains no factor $xxa$ with $a$ the first letter of $x$. The number it represents in base 2 is transcendental (Mahler).
Sturmian word | def | diophantine-approximation
An infinite word with exactly $n+1$ factors of each length $n$; equivalently an aperiodic balanced binary word, or the coding of an irrational rotation with intervals of length $\alpha,1-\alpha$. The Fibonacci word is one.

## tilings
Penrose tiling | def | noncommutative-geometry
Nonperiodic tilings by two rhombi with matching rules, obtained by substitution or by projection from $\mathbb Z^5$. Every finite pattern recurs with bounded gaps. There are uncountably many, not distinguishable by finite patterns.
Einstein tile | thm | discrete-geometry
A single tile that tiles the plane but only nonperiodically. The hat, a 13-sided polygon found by Smith and proved by Smith, Myers, Kaplan and Goodman-Strauss (2023), uses reflected copies; the related spectre does not.
Domino problem | thm | computability-theory
Whether a finite set of unit squares with coloured edges can tile the plane with matching colours is undecidable (Berger 1966). The least aperiodic set has 11 tiles with 4 colours (Jeandel–Rao). On $\mathbb Z$ the problem is decidable.

## topological-combinatorics
Kneser graph | def | extremal-combinatorics
Vertices are $k$-subsets of $[n]$, adjacent if disjoint. $KG(5,2)$ is the Petersen graph. $\chi=n-2k+2$ for $n\ge2k$ (Lovász 1978), while the fractional chromatic number is $n/k$.
Sperner's lemma | thm | game-theory
In a triangulated simplex whose vertices are labelled so that a vertex on a face has a label of that face, the number of fully labelled simplices is odd. It is equivalent to Brouwer's theorem and gives envy-free division (Su). Finding one is PPAD-complete.
Tverberg's theorem | thm | convex-geometry
$(d+1)(r-1)+1$ points in $\mathbb R^d$ can be divided into $r$ sets with intersecting convex hulls. $r=2$ is Radon's theorem. For continuous maps it holds iff, roughly, $r$ is a prime power.

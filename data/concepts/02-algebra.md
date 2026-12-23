## linear-algebra
Vector space | def | ring-theory
An abelian group with an action of a field. Every vector space has a basis (by the axiom of choice), and two bases have the same cardinality, the dimension, which classifies vector spaces over a given field up to isomorphism.
Determinant | def | group-theory
The unique alternating multilinear function of the columns with $\det I=1$; $\det A=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_ia_{i\sigma(i)}$. It is multiplicative, and $A$ is invertible over a commutative ring iff $\det A$ is a unit.
Eigenvalue | def | spectral-theory
$\lambda$ with $Av=\lambda v$ for some $v\ne0$; equivalently a root of $\det(t-A)$. Eigenvectors for distinct eigenvalues are linearly independent. Over an algebraically closed field each endomorphism of a nonzero finite-dimensional space has one.
Jordan normal form | thm | ring-theory
Over an algebraically closed field each square matrix is similar to a direct sum of blocks $\lambda I+N$ with $N$ a single nilpotent shift, unique up to order. Equivalently $A=S+N$ uniquely with $S$ diagonalisable, $N$ nilpotent and $SN=NS$.
Singular value decomposition | thm | numerical-linear-algebra
$A=U\Sigma V^*$ with $U,V$ unitary and $\Sigma$ diagonal with nonnegative entries $\sigma_1\ge\sigma_2\ge\cdots$. Truncation after $k$ terms is a best approximation of rank $\le k$ in every unitarily invariant norm (Eckart–Young–Mirsky).
Tensor product | def | monoidal-categories
$V\otimes W$ represents bilinear maps: $\mathrm{Bil}(V\times W,U)\cong\mathrm{Hom}(V\otimes W,U)$. Dimensions multiply. Unlike matrix rank, tensor rank for three or more factors is NP-hard to compute (Håstad) and not semicontinuous.
Exterior algebra | def | smooth-manifolds
$\Lambda V=T(V)/(v\otimes v)$. $\dim\Lambda^kV=\binom nk$, and an endomorphism acts on $\Lambda^nV$ by its determinant. Decomposable vectors in $\Lambda^kV$ satisfy the Plücker relations and form the cone over a Grassmannian.
Spectral theorem | thm | operator-theory
A normal matrix, $AA^*=A^*A$, has an orthonormal basis of eigenvectors; its eigenvalues are real iff $A$ is Hermitian. For Hermitian matrices they are given by minimax over subspaces (Courant–Fischer).
Cayley–Hamilton theorem | thm | commutative-algebra
A square matrix over a commutative ring satisfies its characteristic polynomial. Applied to endomorphisms of finitely generated modules it yields Nakayama's lemma.
Perron–Frobenius theorem | thm | markov-chains
An irreducible nonnegative matrix has its spectral radius as a simple eigenvalue with a positive eigenvector, unique up to scaling among nonnegative eigenvectors. If the matrix is primitive, all other eigenvalues are smaller in absolute value.

## group-theory
Group | def |
A set with an associative operation, an identity and inverses. Symmetries of any object form one, and by Cayley's theorem each group is isomorphic to a group of permutations of its own elements.
Normal subgroup | def |
$N\le G$ with $gNg^{-1}=N$ for all $g$; these are the kernels of homomorphisms. $G/N$ is the group of cosets. A group without proper nontrivial normal subgroups is simple.
Group action | def | algebraic-topology
A homomorphism $G\to\mathrm{Sym}(X)$. The orbit of $x$ is in bijection with $G/G_x$. For finite $G$ and $X$ the number of orbits is the mean number of fixed points, $\frac1{|G|}\sum_g|X^g|$.
Sylow theorems | thm | finite-groups
If $p^k$ is the largest power of $p$ dividing $|G|$, subgroups of order $p^k$ exist, are conjugate, contain up to conjugacy each $p$-subgroup, and their number is congruent to 1 modulo $p$.
Symmetric group | def | finite-group-representations enumerative-combinatorics
$S_n$, the permutations of $n$ points. Conjugacy classes correspond to partitions of $n$. For $n\ge5$ its only proper nontrivial normal subgroup is $A_n$, which is simple. All automorphisms are inner except for $n=6$, where $|\mathrm{Out}(S_6)|=2$.
Solvable group | def | galois-theory
A group with a finite chain of subgroups, each normal in the next, with abelian quotients. Groups of order $p^aq^b$ are solvable (Burnside), as are those of odd order. Connected solvable complex linear groups are triangularisable (Lie–Kolchin).
Nilpotent group | def | geometric-group-theory
A group with a finite central series. Finite ones are products of their Sylow subgroups. Finitely generated torsion-free ones embed as lattices in unipotent Lie groups (Mal'cev).
Free group | def | combinatorial-group-theory
$F(S)$ consists of reduced words in $S\cup S^{-1}$ and satisfies $\mathrm{Hom}(F(S),G)=\mathrm{Map}(S,G)$. Subgroups are free; one of index $k$ in rank $n$ has rank $k(n-1)+1$. All nonabelian free groups have the same first-order theory (Sela, Kharlampovich–Myasnikov).
Semidirect product | def |
$N\rtimes_\varphi H$ with $(n,h)(n',h')=(n\,\varphi_h(n'),hh')$. An extension $1\to N\to G\to H\to1$ has this form iff it splits. If $|N|$ and $|H|$ are coprime it always does (Schur–Zassenhaus).

## ring-theory
Ideal | def | algebraic-number-theory
An additive subgroup absorbing multiplication; two-sided ideals are the kernels of ring homomorphisms. In a commutative ring $I$ is prime iff $R/I$ is a domain and maximal iff $R/I$ is a field.
Principal ideal domain | def |
A commutative domain in which each ideal has one generator. It is a unique factorisation domain. Euclidean domains are principal; $\mathbb Z\!\left[\frac{1+\sqrt{-19}}2\right]$ is principal but not Euclidean.
Unique factorisation domain | def | algebraic-number-theory
A domain in which each nonzero nonunit is a product of primes. If $R$ is one, so is $R[x]$ (Gauss). $\mathbb Z[\sqrt{-5}]$ is not: $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$.
Modules over a PID | thm | linear-algebra group-theory
A finitely generated module is isomorphic to $R^r\oplus\bigoplus R/(d_i)$ with $d_1\mid d_2\mid\cdots$ nonzero nonunits, uniquely. For $R=\mathbb Z$ this classifies finitely generated abelian groups, for $R=k[t]$ endomorphisms.
Projective module | def | fiber-bundles homological-algebra
A direct summand of a free module. Over a local ring all are free (Kaplansky). Over $k[x_1,\dots,x_n]$ finitely generated ones are free (Quillen–Suslin), which answered a question of Serre. Geometrically they are vector bundles.
Morita equivalence | thm | category-theory
Rings $R,S$ have equivalent module categories iff $S\cong\mathrm{End}_R(P)$, up to the opposite convention, for a finitely generated projective generator $P$. Then centres, K-theory and Hochschild homology agree. $R$ is equivalent to $M_n(R)$.
Localisation | def | commutative-algebra
$S^{-1}R$ inverts the elements of a multiplicative set $S$ universally. It is exact on modules. Its primes are the primes of $R$ disjoint from $S$. For noncommutative rings a construction by fractions needs Ore's condition.

## galois-theory
Finite field | def | coding-theory elementary-number-theory
For each prime power $q$ there is a field $\mathbb F_q$ with $q$ elements, unique up to isomorphism, the splitting field of $x^q-x$. Its unit group is cyclic, and $\mathrm{Gal}(\mathbb F_{q^n}/\mathbb F_q)$ is cyclic, generated by $x\mapsto x^q$. Finite division rings are commutative (Wedderburn).
Algebraic closure | def |
An algebraic extension in which each nonconstant polynomial has a zero. It exists and is unique up to non-canonical isomorphism (Steinitz). If its degree over $K$ is finite and $>1$, then $K$ is real closed and the degree is 2 (Artin–Schreier).
Insolvability of the quintic | thm | group-theory
There is no formula in radicals for the zeros of the general polynomial of degree $n\ge5$ (Abel–Ruffini). Over $\mathbb Q$, $x^5-x-1$ has Galois group $S_5$ and its zeros are not expressible by radicals.
Inverse Galois problem | conj | arithmetic-geometry
Is each finite group the Galois group of an extension of $\mathbb Q$? Yes for solvable groups (Shafarevich) and for all sporadic simple groups, the last being $M_{23}$ (Huang, Jackson, Lee, Poonen, Pries and Zhang, 2026 preprint, with an explicit polynomial of degree 23). Over $\mathbb C(t)$ the answer is yes by Riemann's existence theorem.
Kummer theory | thm | galois-cohomology
If $K$ contains $n$ distinct $n$-th roots of unity, abelian extensions of exponent dividing $n$ correspond to subgroups of $K^\times/K^{\times n}$ by $\Delta\mapsto K(\sqrt[n]\Delta)$.
Transcendence degree | def | algebraic-varieties
The cardinality of a maximal algebraically independent subset of $L/K$. For the function field of a variety it equals the dimension. Subfields of $K(x)$ properly containing $K$ are purely transcendental (Lüroth); the analogue fails in three variables over $\mathbb C$.
Ruler and compass constructions | thm | projective-geometry
A number is constructible iff it lies in a tower of quadratic extensions of $\mathbb Q$. Hence cubes cannot be duplicated nor general angles trisected, and the regular $n$-gon is constructible iff $\varphi(n)$ is a power of 2 (Gauss–Wantzel).

## commutative-algebra
Hilbert's Nullstellensatz | thm | algebraic-varieties
For $k$ algebraically closed and an ideal $I\subset k[x_1,\dots,x_n]$, a polynomial vanishing on $V(I)$ has a power in $I$. Maximal ideals are $(x_1-a_1,\dots,x_n-a_n)$. Over any field, a field finitely generated as an algebra is a finite extension (Zariski).
Noetherian ring | def |
A ring whose ideals satisfy the ascending chain condition; for commutative rings, equivalently each ideal is finitely generated. $R[x]$ and $R[[x]]$ inherit the property (Hilbert). Then each ideal has a primary decomposition (Lasker–Noether).
Krull dimension | def | algebraic-varieties
The supremum of lengths of chains of prime ideals. $\dim k[x_1,\dots,x_n]=n$, and for Noetherian $R$, $\dim R[x]=\dim R+1$. For Noetherian local rings it is the least number of generators of an ideal primary to the maximal one.
Dedekind domain | def | algebraic-number-theory algebraic-curves
A Noetherian integrally closed domain of dimension $\leq 1$. Nonzero ideals factor uniquely into primes and are projective of rank 1. Rings of integers of number fields and coordinate rings of smooth affine curves are examples. Every abelian group is the class group of one (Claborn).
Nakayama's lemma | thm |
If $M$ is finitely generated over a local ring $(R,\mathfrak m)$ and $\mathfrak mM=M$, then $M=0$. Hence lifts of a basis of $M/\mathfrak mM$ generate $M$.
Regular local ring | def | singularity-theory
A Noetherian local ring whose maximal ideal is generated by $\dim R$ elements. Equivalently its global dimension is finite (Serre), which shows that localisations are regular. It is a unique factorisation domain (Auslander–Buchsbaum).
Cohen–Macaulay ring | def | algebraic-combinatorics
A Noetherian ring whose localisations have depth equal to dimension. In such a ring ideals generated by $r$ elements of height $r$ are unmixed. Invariant rings of reductive groups acting linearly in characteristic 0 are examples (Hochster–Roberts).
Noether normalisation | thm | algebraic-varieties
A finitely generated algebra over a field $k$ is a finite module over a polynomial subring $k[y_1,\dots,y_d]$, with $d$ its dimension. Every affine variety is thus a finite cover of affine space.
Primary decomposition | thm | intersection-theory
In a Noetherian ring each ideal is a finite intersection of primary ideals. The associated primes in a minimal decomposition are determined, embedded components are not. It generalises factorisation of integers.
Integral closure | def | algebraic-number-theory
The elements of an extension ring satisfying monic equations over $R$; they form a ring. For curves it is the resolution of singularities. For finitely generated domains over a field it is a finite module.
Gorenstein ring | def | coherent-sheaves
A Noetherian ring whose localisations have finite injective dimension over themselves. An Artinian local one has one-dimensional socle, so $R$ is self-dual. Complete intersections are Gorenstein, and Gorenstein rings are Cohen–Macaulay.

## noncommutative-rings
Artin–Wedderburn theorem | thm | finite-group-representations
A semisimple ring is a finite product $\prod M_{n_i}(D_i)$ of matrix rings over division rings, unique up to order and isomorphism.
Weyl algebra | def | d-modules quantum-mechanics
$A_n=k\langle x_i,\partial_i\rangle$ with $[\partial_i,x_j]=\delta_{ij}$. In characteristic 0 it is a simple domain without finite-dimensional modules. Dixmier's conjecture that each endomorphism is an automorphism implies the Jacobian conjecture in $n$ variables, so it fails for $n\ge3$ by the counterexample of 2026 to the latter (Alpöge, found with AI); it is open for $n=1$.
Group ring | def | group-theory
$k[G]$, with basis $G$. For finite $G$ it is semisimple iff $|G|$ is invertible in the field $k$ (Maschke). Kaplansky's unit conjecture for torsion-free $G$ was refuted by Gardam in 2021 over $\mathbb F_2$; counterexamples to the zero divisor conjecture in positive characteristic were announced in 2026 (OpenAI over $\mathbb F_2$, with a Lean formalisation; Ivanov, Mghirbi–Douglas in preprints), and it is open in characteristic 0.
Division ring | def | brauer-groups
A ring in which each nonzero element is invertible, such as Hamilton's quaternions. Finite ones are fields. Division algebras of finite dimension over $\mathbb R$ are $\mathbb R,\mathbb C,\mathbb H$ (Frobenius).
Jacobson radical | def |
The intersection of the maximal left ideals; equally of the right ones. $x$ lies in it iff $1-yxz$ is invertible for all $y,z$. In an Artinian ring it is nilpotent and the quotient is semisimple.

## finite-groups
Classification of finite simple groups | thm | finite-groups-of-lie-type
Each finite simple group is cyclic of prime order, alternating, of Lie type, or one of 26 sporadic groups. The proof fills thousands of pages and was completed with the quasithin case by Aschbacher and Smith in 2004; a revised proof is being published.
Sporadic groups | def | moonshine
The 26 finite simple groups outside the infinite families. The first are Mathieu's five groups. The largest is the Monster, of order about $8\cdot10^{53}$; 20 of them are subquotients of it.
Monster group | def | moonshine vertex-algebras
The largest sporadic simple group, constructed by Griess as automorphisms of a commutative nonassociative algebra of dimension 196884. Its least faithful complex representation has dimension 196883.
Mathieu groups | def | design-theory coding-theory
$M_{11},M_{12},M_{22},M_{23},M_{24}$. $M_{12}$ and $M_{24}$ act 5-transitively, and apart from symmetric and alternating groups there are no other 4-transitive finite permutation groups than $M_{11},M_{12},M_{23},M_{24}$.
p-group | def | profinite-groups
A group of prime power order; it has nontrivial centre and is nilpotent. The number of groups of order $p^n$ is $p^{\frac2{27}n^3+O(n^{5/2})}$ (Higman, Sims, with improved error terms).
Fusion system | def | homotopy-theory modular-representation-theory
A category on the subgroups of a finite $p$-group $S$ that models conjugation in a group with Sylow subgroup $S$. There are exotic ones that come from no finite group. Each saturated one has a unique classifying space (Chermak).

## combinatorial-group-theory
Word problem for groups | thm | computability-theory
Decide whether a word in the generators represents 1. There are finitely presented groups for which this is undecidable (Novikov, Boone). It is decidable for hyperbolic, linear and one-relator groups. A finitely generated group embeds in a finitely presented one iff it has a computable presentation (Higman).
Bass–Serre theory | thm | algebraic-topology
A group acting on a tree without inversions is the fundamental group of a graph of groups with vertex and edge groups the stabilisers, and conversely. It describes subgroups of amalgams $A*_CB$ and HNN extensions.
Burnside problem | thm | finite-groups
Finitely generated groups of exponent $n$ are finite for $n=2,3,4,6$ and need not be for odd $n\ge665$ (Adian) nor for all large $n$ (Ivanov, Lysenok). Exponent 5 with two generators is open.
Tarski monster | def |
An infinite group in which each proper nontrivial subgroup has order a fixed prime $p$. Ol'shanskii constructed such groups for every large prime. They are nonamenable without free subgroups.

## geometric-group-theory
Hyperbolic group | def | hyperbolic-geometry
A finitely generated group whose Cayley graph satisfies: for some $\delta$, each side of a geodesic triangle lies in the $\delta$-neighbourhood of the other two. Equivalently its Dehn function is linear. In a natural model random groups are hyperbolic (Gromov, Ol'shanskii).
Amenable group | def | abstract-harmonic-analysis measure-theory
A discrete group with a finitely additive left-invariant probability measure on all subsets. Equivalently, it has finite sets $F$ with $|gF\triangle F|/|F|$ arbitrarily small (Følner), and has no paradoxical decomposition (Tarski). A group containing $F_2$ is not amenable; the converse fails (Ol'shanskii).
Kazhdan's property (T) | def | unitary-representations
Each unitary representation with almost invariant vectors has a nonzero invariant vector. $SL_n(\mathbb Z)$ has it for $n\ge3$. For $\mathrm{Aut}(F_n)$, $n\ge4$, it was proved by computer-assisted sums of squares (Nitsche for $n=4$, Kaluba–Nowak–Ozawa for $n=5$, Kaluba–Kielak–Nowak for $n\ge6$).
Quasi-isometry | def | coarse-geometry
$f:X\to Y$ with $\frac1Ld(x,y)-C\le d(f(x),f(y))\le Ld(x,y)+C$ and image $C$-dense. Cayley graphs of a group for different finite generating sets are quasi-isometric. Growth type, hyperbolicity and amenability are invariants.
Gromov's polynomial growth theorem | thm | metric-geometry
A finitely generated group whose balls have at most polynomially many elements has a nilpotent subgroup of finite index. Kleiner gave a proof by harmonic functions. Grigorchuk constructed groups of growth between polynomial and exponential.
Thompson's group F | def | dynamical-systems
Piecewise linear homeomorphisms of $[0,1]$ with dyadic breakpoints and slopes powers of 2. It is finitely presented and has no free subgroup of rank 2 (Brin–Squier). Whether it is amenable was a long-standing question; a proof that it is not was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed; exposition by Kim and Lodha).
CAT(0) cube complex | def | low-dimensional-topology
A simply connected complex of cubes whose vertex links are flag complexes. Halfspaces determine it. Groups acting on such complexes specially embed in right-angled Artin groups (Haglund–Wise), which was decisive for the virtual Haken theorem.

## coxeter-groups
Root system | def | lie-algebras
A finite spanning set $\Phi$ of nonzero vectors in a Euclidean space, stable under reflections in its elements, with $2(\alpha,\beta)/(\alpha,\alpha)\in\mathbb Z$ and $\mathbb R\alpha\cap\Phi=\{\pm\alpha\}$. Irreducible ones are of types $A_n,B_n,C_n,D_n,E_{6,7,8},F_4,G_2$.
Dynkin diagram | def | singularity-theory quiver-representations
Graph encoding angles and lengths of simple roots. The simply laced ones $A_n,D_n,E_6,E_7,E_8$ also classify quivers of finite type, simple surface singularities, and finite subgroups of $SU(2)$.
E8 lattice | def | discrete-geometry modular-forms
The even unimodular lattice of rank 8, unique up to isometry, with 240 vectors of norm 2 forming the root system $E_8$. Its theta series is the Eisenstein series $E_4$. It gives the densest sphere packing and the maximal kissing number in dimension 8.
Bruhat order | def | order-theory
$u\le w$ if a reduced word of $w$ contains a subword for $u$. For Weyl groups it describes inclusion of Schubert varieties. Intervals are Eulerian posets, whose Möbius function is $(-1)^{\ell(w)-\ell(u)}$.
Tits building | def | p-adic-group-representations finite-geometry
A simplicial complex that is a union of apartments, Coxeter complexes, any two simplices lying in a common one. Irreducible spherical buildings of rank $\ge3$ come from classical, algebraic or mixed groups (Tits). For $p$-adic groups the building is a contractible analogue of a symmetric space.

## brauer-groups
Quaternion algebra | def | hyperbolic-geometry
$\left(\frac{a,b}k\right)$ with $i^2=a$, $j^2=b$, $ij=-ji$ ($\operatorname{char}k\neq2$). It is $M_2(k)$ iff $ax^2+by^2=1$ is solvable in $k$. Over $\mathbb Q$ it is determined by the finite set of places where it ramifies, which has even cardinality.
Albert–Brauer–Hasse–Noether theorem | thm | class-field-theory
A central simple algebra over a number field is a matrix algebra iff it is so over all completions. Every division algebra over a number field is cyclic.

## quadratic-forms
Hasse–Minkowski theorem | thm | local-fields
A quadratic form over $\mathbb Q$ represents zero nontrivially iff it does over $\mathbb R$ and all $\mathbb Q_p$. For cubic forms this fails: $3x^3+4y^3+5z^3=0$ (Selmer).
Sylvester's law of inertia | thm | linear-algebra
A real quadratic form is equivalent to $\sum_{i\le p}x_i^2-\sum_{i\le q}x_{p+i}^2$, and $(p,q)$ does not depend on the diagonalisation.
Clifford algebra | def | spin-geometry
$C(V,q)=T(V)/(v\otimes v-q(v))$, of dimension $2^{\dim V}$. The even part contains the spin group. Real ones are periodic modulo 8, which corresponds to Bott periodicity.
Leech lattice | def | finite-groups discrete-geometry
The even unimodular lattice of rank 24 without vectors of norm 2. Its automorphism group is a double cover of Conway's group $\mathrm{Co}_1$. It gives the densest packing in dimension 24, with 196560 minimal vectors.

## valuation-theory
Hensel's lemma | thm | local-fields
Over a complete discrete valuation ring, a factorisation of $f$ modulo $\mathfrak m$ into coprime factors, one of them monic, lifts to a factorisation of $f$.
Puiseux series | def | algebraic-curves tropical-geometry
$\bigcup_nk((t^{1/n}))$, which is algebraically closed if $k$ is and $\operatorname{char}k=0$. Newton's polygon computes expansions of branches of plane curves.

## semigroup-theory
Monoid | def | category-theory
A set with associative multiplication and identity, equivalently a category with one object. The free monoid on $A$ is the set of words over $A$. A commutative monoid has a universal group, the Grothendieck group, into which it embeds iff it is cancellative.

## universal-algebra
Birkhoff's variety theorem | thm |
A class of algebras is defined by identities iff it is closed under homomorphic images, subalgebras and direct products. Each member is then a subdirect product of subdirectly irreducible members.

## hopf-algebras
Steenrod algebra | def | homotopy-theory
The algebra of stable operations on mod $p$ cohomology, for $p=2$ generated by $Sq^i$ with the Adem relations. It is a cocommutative Hopf algebra, whose dual for $p=2$ is $\mathbb F_2[\xi_1,\xi_2,\dots]$ (Milnor).
Affine group scheme | def | algebraic-groups
A representable functor from commutative $k$-algebras to groups; equivalently a commutative Hopf algebra. In characteristic 0 those of finite type are smooth (Cartier); in characteristic $p$ there are infinitesimal ones such as $\alpha_p$.

## nonassociative-algebras
Octonions | def | lie-groups
The 8-dimensional real normed division algebra, neither commutative nor associative but alternative: subalgebras with two generators are associative. Its automorphism group is the compact group $G_2$. The projective plane over it exists, but no projective spaces of higher dimension.
Jordan algebra | def | symmetric-spaces
Commutative with $(a^2b)a=a^2(ba)$, as for $a\circ b=\frac12(ab+ba)$. Formally real ones correspond to symmetric cones (Koecher–Vinberg). The algebra of $3\times3$ Hermitian octonionic matrices is not contained in an associative one.
Quandle | def | knot-theory
A set with a self-distributive operation, idempotent and invertible on one side, abstracting conjugation in a group. The fundamental quandle of a knot determines it up to orientation of the knot and the ambient space (Joyce, Matveev).

## differential-algebra
Liouville's theorem on integration | thm | algorithms
If $f$ in a differential field $K$ of characteristic 0 has an elementary integral with the same constants, then $\int f=v+\sum c_i\log u_i$ with $u_i,v$ in $K$, up to algebraic constants. Risch turned this into a decision procedure.

## computational-algebra
Gröbner basis | def | algorithms
A generating set $G$ of an ideal such that leading terms of $G$ generate the ideal of leading terms. Remainders modulo $G$ are unique. With a lexicographic order it eliminates variables. The degrees can be doubly exponential in the number of variables.
Buchberger's algorithm | algo |
Adds nonzero remainders of S-polynomials until none are left; it terminates by Hilbert's basis theorem. It generalises Gaussian elimination and Euclid's algorithm.
Resultant | def | algebraic-curves
$\mathrm{Res}(f,g)=a^nb^m\prod(\alpha_i-\beta_j)$ for $f,g$ of degrees $m,n$ with leading coefficients $a,b$; it is a polynomial in the coefficients and vanishes iff $f$ and $g$ have a common zero. $\mathrm{Res}(f,f')$ is, up to a factor, the discriminant.

## cluster-algebras
Laurent phenomenon | thm |
Each cluster variable, defined by iterated rational mutations, is a Laurent polynomial with integer coefficients in the variables of any one cluster (Fomin–Zelevinsky). It explains integrality of Somos sequences.

## profinite-groups
Absolute Galois group | def | galois-representations
$\mathrm{Gal}(K^s/K)=\varprojlim\mathrm{Gal}(L/K)$ over finite Galois $L$. For finite fields it is $\widehat{\mathbb Z}$, for $\mathbb C(t)$ a free profinite group (Douady), and for $\mathbb Q$ no explicit description is known.

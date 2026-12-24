# algebra | Algebra | #ff6b5e

## linear-algebra | Linear algebra | 3 | 15A
near: ring-theory numerical-linear-algebra quadratic-forms
pre:
thm: Rank–nullity theorem; Jordan normal form; Spectral theorem; Cayley–Hamilton theorem
Studies vector spaces over a field and linear maps between them. A finite-dimensional space is determined up to isomorphism by its dimension. An endomorphism $T$ of $V$ makes $V$ a $k[t]$-module, and the structure theorem for modules over a principal ideal domain yields the rational and, over algebraically closed fields, the Jordan normal form. With an inner product, normal operators on a complex space are exactly those unitarily diagonalisable. Multilinear algebra adds tensor, symmetric and exterior powers.

## group-theory | Group theory | 3 | 20
near: finite-groups combinatorial-group-theory ring-theory
pre:
thm: Lagrange's theorem; Sylow theorems; Jordan–Hölder theorem; Cayley's theorem
Studies sets with an associative, invertible multiplication, or equivalently symmetries: a group action of $G$ on $X$ is a homomorphism $G\to\mathrm{Sym}(X)$. The basic tools are subgroups, quotients by normal subgroups, extensions and group actions. A group with a composition series has composition factors that are independent of the series up to order. Finitely generated abelian groups are classified as $\mathbb Z^r\oplus\bigoplus_i\mathbb Z/d_i$ with $d_i\mid d_{i+1}$. For general infinite groups even the word problem can be undecidable.

## ring-theory | Rings and modules | 3 | 16
near: commutative-algebra noncommutative-rings linear-algebra
pre: group-theory linear-algebra
thm: Chinese remainder theorem; Structure theorem over a PID; Krull–Schmidt theorem
A ring is an abelian group with a compatible associative multiplication; modules over it generalise vector spaces and abelian groups. Ideals are the kernels of ring homomorphisms. Finitely generated modules over a principal ideal domain are direct sums of cyclic modules. Projective, injective and flat modules measure the failure of exactness of $\mathrm{Hom}$ and $\otimes$. Morita theory asks when two rings have equivalent module categories: this holds iff one is the endomorphism ring of a progenerator over the other.

## galois-theory | Field & Galois theory | 3 | 12F
near: algebraic-number-theory group-theory ring-theory
pre: ring-theory group-theory
thm: Fundamental theorem of Galois theory; Abel–Ruffini theorem; Shafarevich's theorem on solvable groups
For a finite Galois extension $L/K$ the maps $H\mapsto L^H$ and $M\mapsto\mathrm{Gal}(L/M)$ are mutually inverse, inclusion-reversing bijections between subgroups of $\mathrm{Gal}(L/K)$ and intermediate fields. In characteristic 0 a polynomial is solvable by radicals iff its Galois group is solvable. For infinite extensions one uses closed subgroups in the Krull topology. The inverse problem, whether each finite group is a Galois group over $\mathbb Q$, is open; Shafarevich settled the solvable case.

## commutative-algebra | Commutative algebra | 3 | 13
near: ring-theory scheme-theory algebraic-number-theory computational-algebra
pre: ring-theory
thm: Hilbert's basis theorem; Nullstellensatz; Krull's height theorem; Auslander–Buchsbaum–Serre theorem
Studies commutative rings, their ideals and modules, through localisation, completion and dimension theory. It is the local theory of algebraic geometry: prime ideals of $A$ are the points of $\mathrm{Spec}\,A$. In a Noetherian ring a prime minimal over an ideal with $r$ generators has height at most $r$. A Noetherian local ring is regular iff it has finite global dimension. Cohen–Macaulay and Gorenstein conditions describe well-behaved singularities. The direct summand conjecture was proved by André in 2016 using perfectoid methods.

## noncommutative-rings | Noncommutative rings | 2 | 16
near: ring-theory brauer-groups quiver-representations
pre: ring-theory
thm: Artin–Wedderburn theorem; Jacobson density theorem; Goldie's theorem
Studies rings without assuming $ab=ba$, such as matrix rings, group rings, Weyl algebras and enveloping algebras. A ring is semisimple iff it is a finite product of matrix rings over division rings (Artin–Wedderburn). The Jacobson radical, the intersection of the annihilators of simple modules, measures the obstruction to semisimplicity for Artinian rings. Goldie's theorem characterises the rings that have a semisimple Artinian ring of fractions; each Noetherian prime ring is among them.

## finite-groups | Finite groups | 2 | 20D
near: group-theory finite-group-representations finite-groups-of-lie-type
pre: group-theory
thm: Classification of finite simple groups; Feit–Thompson theorem; Schur–Zassenhaus theorem
By Jordan–Hölder, finite groups are built from simple ones by extensions. The classification states that a finite simple group is cyclic of prime order, alternating $A_n$ with $n\ge5$, of Lie type, or one of 26 sporadic groups. Feit and Thompson proved that groups of odd order are solvable. The structure is analysed through local subgroups, the normalisers of $p$-subgroups, and through fusion systems that abstract $p$-local conjugacy. The theory of $p$-groups remains combinatorially wild.

## combinatorial-group-theory | Combinatorial group theory | 1 | 20F05
near: group-theory geometric-group-theory
pre: group-theory
thm: Nielsen–Schreier theorem; Novikov–Boone theorem; Adian–Rabin theorem; Novikov–Adian theorem
Studies groups given by presentations $\langle S\mid R\rangle$. Subgroups of free groups are free. There is a finitely presented group with undecidable word problem, and no algorithm decides from a presentation whether a group is trivial. Amalgams and HNN extensions are organised by Bass–Serre theory as groups acting on trees. The Burnside problem asks whether finitely generated groups of exponent $n$ are finite; for large $n$ the answer is negative, whereas there is a largest finite quotient for each number of generators (Zelmanov).

## geometric-group-theory | Geometric group theory | 2 | 20F65
near: combinatorial-group-theory hyperbolic-geometry low-dimensional-topology metric-geometry
pre: group-theory metric-geometry
thm: Gromov's polynomial growth theorem; Švarc–Milnor lemma; Agol's theorem on special cube complexes
Studies finitely generated groups through their actions on metric spaces. A group acting properly and cocompactly on a proper geodesic space is quasi-isometric to it. A finitely generated group has polynomial growth iff it is virtually nilpotent. A group is hyperbolic if geodesic triangles in its Cayley graph are uniformly thin; such groups are finitely presented with a word problem solvable in linear time. Agol proved that hyperbolic groups acting properly and cocompactly on CAT(0) cube complexes are virtually special.

## profinite-groups | Profinite groups | 1 | 20E18
near: galois-theory topological-groups galois-cohomology
pre: group-theory galois-theory
thm: Nikolov–Segal theorem; Lazard's characterisation of $p$-adic analytic groups
Inverse limits of finite groups, or equivalently compact totally disconnected Hausdorff groups. They are precisely the groups that occur as Galois groups of (possibly infinite) Galois extensions. In a topologically finitely generated profinite group each subgroup of finite index is open (Nikolov–Segal), so the topology is determined by the algebra. Lazard showed that a pro-$p$ group is $p$-adic analytic iff it is finitely generated and virtually powerful. Cohomological dimension plays the role of a dimension.

## coxeter-groups | Coxeter & reflection groups | 2 | 20F55
near: lie-algebras hecke-algebras polytopes algebraic-combinatorics lie-groups
pre: group-theory linear-algebra
thm: Coxeter's classification; Chevalley–Shephard–Todd theorem; Matsumoto's theorem
Groups with presentation $\langle s_i\mid (s_is_j)^{m_{ij}}=1\rangle$ where $m_{ii}=1$. The finite ones are the finite real reflection groups, of types $A_n,B_n,D_n,E_6,E_7,E_8,F_4,H_3,H_4,I_2(m)$ and products of these. Weyl groups of root systems are the crystallographic ones. A finite linear group over $\mathbb C$ has a polynomial ring of invariants iff it is generated by pseudoreflections. Word length and the Bruhat order underlie the combinatorics of Schubert varieties, and buildings provide a geometric counterpart.

## brauer-groups | Central simple algebras & Brauer groups | 1 | 16K, 12G05
near: noncommutative-rings galois-cohomology quadratic-forms class-field-theory ring-theory
pre: noncommutative-rings galois-theory
thm: Albert–Brauer–Hasse–Noether theorem; Merkurjev–Suslin theorem; Frobenius theorem on real division algebras
Central simple algebras over $k$, up to matrix algebras, form the Brauer group $\mathrm{Br}(k)\cong H^2(k,\bar k_s^\times)$; each class contains a unique division algebra. For a number field there is an exact sequence $0\to\mathrm{Br}(K)\to\bigoplus_v\mathrm{Br}(K_v)\to\mathbb Q/\mathbb Z\to0$. If $k$ contains a primitive $n$-th root of unity, the $n$-torsion of $\mathrm{Br}(k)$ is generated by cyclic algebras (Merkurjev–Suslin).

## quadratic-forms | Quadratic forms | 2 | 11E
near: linear-algebra brauer-groups geometry-of-numbers algebraic-groups
pre: linear-algebra elementary-number-theory
thm: Hasse–Minkowski theorem; Witt cancellation; Orlov–Vishik–Voevodsky (Milnor conjecture); 290-theorem
Studies homogeneous polynomials of degree 2 up to linear change of variables. Over a field of characteristic $\neq2$, Witt's theorem allows the definition of the Witt ring $W(k)$, whose graded pieces for the fundamental ideal are $H^n(k,\mathbb Z/2)$ by the Milnor conjecture. Over $\mathbb Q$ a form represents zero iff it does so over $\mathbb R$ and all $\mathbb Q_p$. Over $\mathbb Z$ the local–global principle fails and the genus and class number measure the failure.

## valuation-theory | Valuation theory | 1 | 12J, 13F30
near: local-fields commutative-algebra model-theory rigid-analytic-geometry
pre: galois-theory commutative-algebra
thm: Hensel's lemma; Ostrowski's theorem; Ax–Kochen–Ershov principle
A valuation on a field $K$ is a map $v:K^\times\to\Gamma$ to an ordered abelian group with $v(xy)=v(x)+v(y)$ and $v(x+y)\ge\min(v(x),v(y))$. The nontrivial absolute values on $\mathbb Q$ are, up to equivalence, the usual one and the $p$-adic ones (Ostrowski). By Ax–Kochen and Ershov, the first-order theory of a henselian field of residue characteristic 0 is determined by those of its residue field and value group. Zariski used spaces of valuations for resolution of singularities.

## universal-algebra | Universal algebra | 1 | 08
near: model-theory order-theory monads semigroup-theory
pre: group-theory ring-theory
thm: Birkhoff's HSP theorem; Mal'cev's theorem
Studies sets with arbitrary finitary operations. A class of algebras of fixed signature is defined by identities iff it is closed under homomorphic images, subalgebras and products (Birkhoff). Properties of congruence lattices correspond to the existence of certain terms: congruences permute throughout a variety iff it has a term $p$ with $p(x,x,y)=y$ and $p(x,y,y)=x$ (Mal'cev). Polymorphism clones connect the subject to the complexity of constraint satisfaction.

## semigroup-theory | Semigroup theory | 1 | 20M
near: group-theory automata-theory universal-algebra
pre: group-theory
thm: Krohn–Rhodes theorem; Rees's theorem; Green's relations
Studies sets with an associative operation, without requiring inverses. Every semigroup embeds in the full transformation semigroup of a set. Green's relations, defined by equality of the principal one- and two-sided ideals generated by elements, describe the internal structure, and Rees's theorem describes completely 0-simple semigroups by matrices over a group. Krohn and Rhodes showed that a finite semigroup divides a wreath product of finite simple groups and copies of a three-element semigroup.

## hopf-algebras | Hopf algebras | 2 | 16T
near: quantum-groups monoidal-categories noncommutative-rings
pre: ring-theory
thm: Milnor–Moore theorem; Larson–Sweedler theorem; Cartier–Kostant–Milnor–Moore theorem
A Hopf algebra is a bialgebra $(H,m,\Delta)$ with an antipode $S$, the convolution inverse of the identity. Group algebras, enveloping algebras, coordinate rings of affine group schemes, and the cohomology of H-spaces are examples; its modules form a monoidal category with duals for finite-dimensional ones. A cocommutative Hopf algebra over an algebraically closed field of characteristic 0 is the smash product of an enveloping algebra and a group algebra. Finite-dimensional Hopf algebras are Frobenius algebras.

## nonassociative-algebras | Nonassociative algebras | 1 | 17
near: lie-algebras ring-theory
pre: ring-theory linear-algebra
thm: Hurwitz's theorem; Jordan–von Neumann–Wigner classification; Zelmanov's theorem on Jordan algebras
Studies algebras in which $(ab)c=a(bc)$ is replaced by weaker laws. Hurwitz: real normed unital division algebras are $\mathbb R,\mathbb C,\mathbb H$ and the octonions $\mathbb O$. Jordan algebras satisfy $ab=ba$ and $(a^2b)a=a^2(ba)$; the simple formally real ones comprise four infinite families and the 27-dimensional Albert algebra $H_3(\mathbb O)$. The Tits–Freudenthal construction uses these to produce the exceptional Lie algebras, for example $\mathfrak g_2=\mathrm{Der}(\mathbb O)$.

## differential-algebra | Differential algebra | 1 | 12H05
near: galois-theory ode model-theory algebraic-groups
pre: galois-theory commutative-algebra
thm: Liouville's theorem on elementary integration; Picard–Vessiot theory; Risch algorithm
Studies rings and fields with a derivation $\partial(ab)=\partial(a)b+a\,\partial(b)$. To a linear differential equation over a differential field with algebraically closed constants of characteristic 0 one associates a Picard–Vessiot extension, whose automorphism group is a linear algebraic group. The equation is solvable by integrals, exponentials and algebraic functions iff the identity component of this group is solvable. Liouville's theorem implies, for instance, that $\int e^{-x^2}dx$ is not elementary.

## computational-algebra | Computational algebra | 1 | 13P, 68W30
near: commutative-algebra algorithms algebraic-varieties
pre: commutative-algebra
thm: Buchberger's criterion; Berlekamp and LLL factorisation; Mayr–Meyer lower bound
Develops algorithms for exact computation with polynomials, ideals and groups. A Gröbner basis of an ideal $I$ is a finite subset whose leading terms generate the leading term ideal; it gives a division algorithm with unique remainders, and hence decides membership in $I$ and allows elimination of variables. Buchberger's algorithm computes one by reducing S-polynomials. The ideal membership problem is EXPSPACE-complete, so worst-case cost is unavoidable. Related topics are polynomial factorisation, resultants and Schreier–Sims methods.

## cluster-algebras | Cluster algebras | 1 | 13F60
near: quiver-representations algebraic-combinatorics integrable-systems
pre: commutative-algebra
thm: Laurent phenomenon; Finite type classification; Positivity theorem
Commutative rings, introduced by Fomin and Zelevinsky, whose generators are produced recursively from a seed $(x_1,\dots,x_n;B)$ by mutation: $x_kx_k'=\prod_{b_{ik}>0}x_i^{b_{ik}}+\prod_{b_{ik}<0}x_i^{-b_{ik}}$. Every cluster variable is a Laurent polynomial in each cluster, with positive coefficients. Those with finitely many cluster variables are classified by Cartan matrices of finite type. Coordinate rings of Grassmannians and double Bruhat cells carry such structures.

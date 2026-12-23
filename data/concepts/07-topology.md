## general-topology
Topological space | def |
A set with a family of open subsets containing $\emptyset$ and the whole set, closed under unions and finite intersections. A map is continuous iff preimages of open sets are open.
Compact space | def | functional-analysis
Every open cover has a finite subcover; equivalently every ultrafilter converges. Continuous images of compact spaces are compact, and in $\mathbb R^n$ the compact sets are the closed bounded ones (Heine–Borel).
Hausdorff space | def |
Distinct points have disjoint neighbourhoods; equivalently limits of filters are unique, or the diagonal is closed in $X\times X$. A continuous bijection from a compact space to a Hausdorff one is a homeomorphism.
Connected space | def |
Not a union of two disjoint nonempty open sets. Images and products of connected spaces are connected. The closed topologist's sine curve is connected but not path connected.
Metric space | def | metric-geometry
A set with a symmetric distance, zero only on the diagonal, satisfying the triangle inequality. Every metric space has a completion, unique up to isometry. A metric space is compact iff it is complete and totally bounded.
Tychonoff's theorem | thm | set-theory
A product of compact spaces is compact in the product topology. It is equivalent to the axiom of choice; for Hausdorff spaces it is equivalent to the ultrafilter lemma.
Baire category theorem | thm | functional-analysis descriptive-set-theory
In a complete metric or locally compact Hausdorff space, countable intersections of dense open sets are dense. It implies the open mapping and uniform boundedness theorems.
Urysohn's lemma | thm |
In a normal space disjoint closed sets $A,B$ admit a continuous $f:X\to[0,1]$ equal to 0 on $A$ and 1 on $B$. By Tietze's theorem continuous real functions on closed subsets extend.
Cantor set | def | fractal-geometry
$\{0,1\}^{\mathbb N}$, up to homeomorphism the only nonempty compact metrisable totally disconnected space without isolated points (Brouwer). Each compact metric space is a continuous image of it. The middle-thirds set has dimension $\log2/\log3$.
Banach fixed-point theorem | thm | ode numerical-analysis
A map of a nonempty complete metric space with $d(fx,fy)\le qd(x,y)$, $q<1$, has a unique fixed point, to which all iterates converge geometrically.

## algebraic-topology
Fundamental group | def | group-theory
$\pi_1(X,x)$, homotopy classes of loops at $x$. Each group occurs. For a reasonable connected space, connected covers correspond to conjugacy classes of its subgroups. $\pi_1$ of a union of two path connected open sets with path connected intersection is an amalgam (Seifert–van Kampen).
Covering space | def | galois-theory
A map that is locally a projection from a product with a discrete space. Paths lift uniquely. The universal cover has $\pi_1$ as its group of deck transformations.
Homology group | def | homological-algebra
$H_n(X)$, cycles modulo boundaries of singular $n$-chains. $H_n(S^n)=\mathbb Z$ for $n\ge1$. For $n=1$ and $X$ path connected it is the abelianisation of $\pi_1$. It satisfies excision and gives long exact sequences of pairs.
Cup product | def | commutative-algebra
$H^p(X)\otimes H^q(X)\to H^{p+q}(X)$, associative and graded commutative. $H^*(\mathbb{CP}^n)=\mathbb Z[x]/(x^{n+1})$, $|x|=2$. It distinguishes $S^2\times S^4$ from $\mathbb{CP}^3$, whose homology groups agree.
Euler characteristic | def | polytopes
$\chi(X)=\sum(-1)^i\operatorname{rank}H_i(X)$, for a finite complex the alternating number of cells. It is multiplicative in products and finite covers. For surfaces of genus $g$ it is $2-2g$.
Brouwer fixed-point theorem | thm | game-theory
Each continuous map of a closed ball to itself has a fixed point. It follows from $H_{n-1}(S^{n-1})\ne0$, or combinatorially from Sperner's lemma. Schauder's version holds for compact maps of closed bounded convex sets in Banach spaces.
Lefschetz fixed-point theorem | thm | index-theory
If $f$ is a self-map of a finite complex and $\sum(-1)^i\operatorname{tr}(f_*|H_i(X;\mathbb Q))\ne0$, then $f$ has a fixed point. For smooth maps with nondegenerate fixed points the number is a sum of local signs.
Borsuk–Ulam theorem | thm | topological-combinatorics
For each continuous $f:S^n\to\mathbb R^n$ there is $x$ with $f(x)=f(-x)$. Equivalently there is no odd map $S^n\to S^{n-1}$. It implies that $n$ measures in $\mathbb R^n$ are bisected by one hyperplane.
Poincaré duality | thm | sheaf-theory
For a closed oriented $n$-manifold cap product with the fundamental class is an isomorphism $H^k(M;\mathbb Z)\to H_{n-k}(M;\mathbb Z)$. Hence $\chi(M)=0$ for $n$ odd.
Künneth theorem | thm |
Over a field $H_*(X\times Y)=H_*(X)\otimes H_*(Y)$. Over $\mathbb Z$ there is an additional term $\bigoplus\mathrm{Tor}(H_i(X),H_j(Y))$, $i+j=n-1$, in degree $n$.
Hairy ball theorem | thm | differential-topology
$S^n$ has a nowhere vanishing continuous tangent vector field iff $n$ is odd. More generally a closed connected manifold has one iff its Euler characteristic is 0 (Hopf).
Classification of surfaces | thm | geometric-topology
A closed connected surface is a sphere, a connected sum of $g\ge1$ tori or of $k\ge1$ projective planes. It is determined by orientability and Euler characteristic.
CW complex | def | homotopy-theory
Built by attaching cells $D^n$ along maps $S^{n-1}\to X^{(n-1)}$, with the weak topology. Every space is weakly equivalent to one. Cellular homology computes homology from degrees of attaching maps.

## homotopy-theory
Homotopy groups | def |
$\pi_n(X,x)=[S^n,X]_*$, abelian for $n\ge2$. A fibration gives a long exact sequence. For simply connected finite complexes they are finitely generated (Serre) and computable (Brown).
Homotopy groups of spheres | def | cobordism
$\pi_n(S^n)=\mathbb Z$, $\pi_3(S^2)=\mathbb Z$, $\pi_{n+1}(S^n)=\mathbb Z/2$ for $n\ge3$. The stable groups $\pi_k^s$ for $k=1,2,3,4,5,6,7$ are of order $2,2,24,1,1,2,240$. No general formula is known; stably they are computed up to about dimension 90.
Hopf fibration | def | fiber-bundles
$S^1\to S^3\to S^2$, the unit vectors of $\mathbb C^2$ over $\mathbb{CP}^1$. Any two fibres are linked once, and its class generates $\pi_3(S^2)$. The analogues over $\mathbb H$ and $\mathbb O$ are $S^7\to S^4$ and $S^{15}\to S^8$.
Whitehead's theorem | thm |
A map of connected CW complexes inducing isomorphisms on all homotopy groups is a homotopy equivalence. An abstract isomorphism of homotopy groups does not suffice: $S^2\times\mathbb{RP}^3$ and $S^3\times\mathbb{RP}^2$.
Hurewicz theorem | thm |
If $X$ is $(n-1)$-connected, $n\ge2$, then $\tilde H_i(X)=0$ for $i<n$ and $\pi_n(X)\cong H_n(X)$. Hence simply connected spaces are tested for equivalence by homology.
Freudenthal suspension theorem | thm | stable-homotopy-theory
For $X$ $(n-1)$-connected, $\pi_i(X)\to\pi_{i+1}(\Sigma X)$ is an isomorphism for $i<2n-1$ and surjective for $i=2n-1$. So $\pi_{n+k}(S^n)$ is independent of $n$ for $n>k+1$.
Eilenberg–MacLane space | def | group-cohomology
$K(G,n)$ has $\pi_n=G$ and other homotopy groups trivial. $H^n(X;G)=[X,K(G,n)]$ for abelian $G$. $K(\mathbb Z,1)=S^1$ and $K(\mathbb Z,2)=\mathbb{CP}^\infty$. Every space is an iterated twisted product of them (Postnikov).
Bott periodicity | thm | topological-k-theory
$\Omega^2BU\simeq\mathbb Z\times BU$ and $\Omega^8BO\simeq\mathbb Z\times BO$. So $\pi_i(U)$ is $0$ for even $i$ and $\mathbb Z$ for odd $i$, and $\pi_i(O)$ has period 8: $\mathbb Z/2,\mathbb Z/2,0,\mathbb Z,0,0,0,\mathbb Z$ from $i=0$.
Loop space | def | operads
$\Omega X=\mathrm{Map}_*(S^1,X)$, a group up to coherent homotopy, with $\pi_n(\Omega X)=\pi_{n+1}(X)$. Every topological group is a loop space, of its classifying space. $H_*(\Omega\Sigma X;k)$ is the tensor algebra on $\tilde H_*(X;k)$ for connected $X$ (Bott–Samelson).
Hopf invariant one | thm | nonassociative-algebras
Maps $S^{2n-1}\to S^n$ of Hopf invariant 1 exist only for $n=1,2,4,8$ (Adams). Hence these are the only dimensions of real division algebras and the only $n$ for which $S^{n-1}$ is parallelisable or an H-space.

## stable-homotopy-theory
Spectrum | def | infinity-categories
A sequence of pointed spaces with $E_n\simeq\Omega E_{n+1}$. Spectra represent cohomology theories (Brown). $H\mathbb Z$, $KU$, $MU$ and $\mathbb S$ are examples. The smash product makes them a symmetric monoidal ∞-category.
Adams spectral sequence | thm | hopf-algebras
$E_2^{s,t}=\mathrm{Ext}^{s,t}_{\mathcal A}(\mathbb F_p,\mathbb F_p)\Rightarrow\pi_{t-s}(\mathbb S)^\wedge_p$, $\mathcal A$ the Steenrod algebra. The Hopf invariant and Kervaire invariant problems concern the filtrations $s=1$ and $s=2$.
Image of J | def | elementary-number-theory
The image of $\pi_k(SO)\to\pi_k^s$. For $k=4n-1$ it is cyclic of order the denominator of $B_{2n}/4n$ (Adams, Quillen). It is a direct summand and detects the first chromatic layer.
Topological modular forms | def | modular-forms chromatic-homotopy-theory
The ring spectrum $\mathrm{TMF}$ of global sections of a sheaf of elliptic cohomology theories on the moduli stack of elliptic curves. Its homotopy has period 576 and maps to the ring of integral modular forms with $\Delta$ inverted; kernel and cokernel are 2- and 3-primary torsion. For the connective version $\mathrm{tmf}$ they are finite in each degree.

## chromatic-homotopy-theory
Formal group law | def | local-fields
$F(x,y)\in R[[x,y]]$ with $F(x,0)=x$, commutative and associative. The universal one lives over a polynomial ring in infinitely many variables (Lazard), isomorphic to $\pi_*MU$. Over a separably closed field of characteristic $p$ they are classified by height.
Morava K-theory | def |
$K(n)$ with coefficients $\mathbb F_p[v_n^{\pm1}]$, $|v_n|=2(p^n-1)$, $1\le n<\infty$. Together with $H\mathbb Q$ and $H\mathbb F_p$ they are the prime fields of stable homotopy theory. A self-map of a finite spectrum is nilpotent iff all $K(n)$, $0\leq n\leq\infty$, see it as nilpotent.

## topological-k-theory
Vector bundle | def | fiber-bundles
A family of vector spaces over $X$, locally $U\times k^n$. Over a compact Hausdorff space it is a direct summand of a trivial bundle. Complex line bundles are classified by $c_1\in H^2(X;\mathbb Z)$.
Serre–Swan theorem | thm | ring-theory
Vector bundles over a compact Hausdorff space $X$ are equivalent, by taking sections, to finitely generated projective $C(X)$-modules. The same holds for smooth bundles and for algebraic ones on affine varieties.

## characteristic-classes
Stiefel–Whitney class | def |
$w_i(E)\in H^i(X;\mathbb F_2)$ for a real vector bundle. $E$ is orientable iff $w_1=0$ and then has a spin structure iff $w_2=0$. Closed manifolds are cobordant iff their Stiefel–Whitney numbers agree (Thom).
Pontryagin class | def | differential-topology
$p_i(E)=(-1)^ic_{2i}(E\otimes\mathbb C)\in H^{4i}(X;\mathbb Z)$. The signature of a closed oriented 4-manifold is $p_1/3$. For smooth manifolds the rational classes are homeomorphism invariants (Novikov).
Euler class | def | intersection-theory
$e(E)\in H^n(X;\mathbb Z)$ for an oriented bundle of rank $n$, dual to the zeros of a generic section. For the tangent bundle $\int_Me(TM)=\chi(M)$.

## cobordism
Pontryagin–Thom construction | thm | differential-topology
Cobordism classes of framed $k$-manifolds in $\mathbb R^{n+k}$ correspond to $\pi_{n+k}(S^n)$ by taking preimages of a regular value. With other normal structures the sphere is replaced by a Thom space.
h-cobordism theorem | thm | geometric-topology
If $W$ is a simply connected compact smooth cobordism of dimension $\ge6$ whose ends include as homotopy equivalences, then $W\cong M\times[0,1]$ (Smale). In dimension 5 it holds topologically (Freedman) but not smoothly (Donaldson).

## differential-topology
Transversality | def | singularity-theory
Submanifolds $A,B\subset M$ are transverse if $T_xA+T_xB=T_xM$ at common points; then $A\cap B$ is a submanifold of codimension the sum of codimensions. Generic maps are transverse to a given submanifold (Thom).
Sard's theorem | thm | measure-theory
The critical values of a $C^k$ map $M^m\to N^n$ form a null set if $k\ge\max(1,m-n+1)$. Whitney showed that the differentiability is necessary.
Exotic sphere | def | surgery-theory
A smooth manifold homeomorphic but not diffeomorphic to $S^n$. Up to orientation-preserving diffeomorphism homotopy spheres of dimension $n\ge5$ form a finite group $\Theta_n$, of order 28 for $n=7$ (Kervaire–Milnor). In dimension 4 existence was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Degree of a map | def | algebraic-topology
For $f:M^n\to N^n$ between closed oriented connected manifolds, the integer with $f_*[M]=\deg f\,[N]$; the signed number of preimages of a regular value. Maps $S^n\to S^n$ are classified by it (Hopf).
h-principle | thm | pde
A partial differential relation satisfies it if each formal solution is homotopic to a genuine one. It holds for immersions of positive codimension, which allows eversion of $S^2$ in $\mathbb R^3$, and for $C^1$ isometric embeddings (Nash–Kuiper) by convex integration.
Whitney embedding theorem | thm | smooth-manifolds
Each smooth $n$-manifold, second countable and Hausdorff, embeds in $\mathbb R^{2n}$ and immerses in $\mathbb R^{2n-1}$ for $n\ge2$. For compact manifolds the optimal immersion dimension is $2n-\alpha(n)$, with $\alpha(n)$ the number of binary digits 1 (Cohen).

## morse-theory
Morse function | def |
A smooth function whose critical points are nondegenerate, near which it is $c-x_1^2-\cdots-x_k^2+x_{k+1}^2+\cdots+x_n^2$ in suitable coordinates. Such functions are open and dense in $C^\infty(M)$ for compact $M$.
Handle decomposition | def | geometric-topology
A manifold built from discs by attaching $D^k\times D^{n-k}$ along $S^{k-1}\times D^{n-k}$. Every compact smooth manifold has one. Two are related by handle slides and cancellation (Cerf). In dimension 4 they are drawn as framed links (Kirby).

## surgery-theory
Borel conjecture | conj | geometric-group-theory
A homotopy equivalence between closed aspherical manifolds is homotopic to a homeomorphism. In dimension 3 it follows from geometrisation; in dimension 4 a counterexample was announced in October 2026 (OpenAI, without a Lean formalisation, not yet refereed). The smooth version is false. It implies the Novikov conjecture for the group.
Novikov conjecture | conj | index-theory noncommutative-geometry
For $f:M\to BG$ the higher signatures $\int_ML(M)\cup f^*x$, $x\in H^*(BG;\mathbb Q)$, are oriented homotopy invariants. Known for groups that embed coarsely in Hilbert space, in particular for hyperbolic, linear and amenable groups.

## geometric-topology
Generalised Poincaré conjecture | thm | cobordism
A closed $n$-manifold homotopy equivalent to $S^n$ is homeomorphic to it: $n\ge5$ Smale (with Newman, Connell), $n=4$ Freedman, $n=3$ Perelman. In the smooth category it fails in general, holds for $n=1,2,3,5,6,12,56,61$; for $n=4$ a counterexample was announced in December 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Alexander horned sphere | def |
An embedding of $S^2$ in $S^3$ one of whose complementary regions is not simply connected. With a bicollar both sides are balls (Brown). In dimension 2 every embedded circle is standard (Schoenflies).
Jordan curve theorem | thm | general-topology formal-verification
A simple closed curve in the plane has a complement with exactly two components and is the boundary of each. The analogue for $S^{n-1}\subset S^n$ follows from Alexander duality. Hales gave a formal proof in 2005.

## low-dimensional-topology
Poincaré conjecture | thm | ricci-flow
Every closed simply connected 3-manifold is homeomorphic to $S^3$. Posed in 1904, proved by Perelman in 2002–2003 by Ricci flow with surgery.
Geometrisation theorem | thm | ricci-flow
Each closed orientable prime 3-manifold can be cut along incompressible tori into pieces with a complete locally homogeneous metric of finite volume, modelled on one of $S^3,\mathbb E^3,\mathbb H^3,S^2\times\mathbb R,\mathbb H^2\times\mathbb R,\widetilde{SL_2},\mathrm{Nil},\mathrm{Sol}$.
Dehn surgery | def | knot-theory
Remove a solid torus neighbourhood of a knot and glue it back along a slope $p/q$. Each closed oriented 3-manifold arises from integral surgery on a link in $S^3$ (Lickorish–Wallace). All but at most 10 slopes on a hyperbolic knot give hyperbolic manifolds (Lackenby–Meyerhoff).
Heegaard splitting | def | mapping-class-groups
A decomposition of a closed 3-manifold into two handlebodies with common boundary a surface. Each closed orientable 3-manifold has one, and two become isotopic after stabilisation (Reidemeister–Singer).
Lens space | def |
$L(p,q)=S^3/(z,w)\sim(\zeta z,\zeta^qw)$, $\zeta=e^{2\pi i/p}$. $L(p,q)\cong L(p,q')$ iff $q'\equiv\pm q^{\pm1}\pmod p$. $L(7,1)$ and $L(7,2)$ are homotopy equivalent but not homeomorphic, as Reidemeister torsion shows.
Poincaré homology sphere | def | singularity-theory
$S^3/2I$ with $2I$ the binary icosahedral group of order 120. Its homology is that of $S^3$. It is the link of $x^2+y^3+z^5=0$ and is obtained by $\pm1$-surgery on a trefoil.

## four-manifolds
Intersection form | def | quadratic-forms
The unimodular symmetric form $H_2(M)\times H_2(M)\to\mathbb Z$, modulo torsion, of a closed oriented 4-manifold. Each unimodular form occurs for a simply connected topological manifold (Freedman). For a smooth spin one the signature is divisible by 16 (Rokhlin).
Exotic R4 | def |
A smooth manifold homeomorphic but not diffeomorphic to $\mathbb R^4$. There is a continuum of them, some embedding in standard $\mathbb R^4$ as open subsets and others not. For $n\ne4$ there are none on $\mathbb R^n$ (Moise, Stallings).
Seiberg–Witten invariants | def | gauge-theory
Counts of solutions of $D_A\psi=0$, $F_A^+=\sigma(\psi)$ modulo gauge for each $\mathrm{spin}^c$ structure on a 4-manifold with $b_2^+\ge2$. They vanish if there is a metric of positive scalar curvature, and are $\pm1$ for the canonical class of a symplectic manifold (Taubes).

## knot-theory
Jones polynomial | def | statistical-mechanics subfactors
$V_L(t)\in\mathbb Z[t^{\pm1/2}]$ with $V=1$ for the unknot and $t^{-1}V_{L_+}-tV_{L_-}=(t^{1/2}-t^{-1/2})V_{L_0}$. It can distinguish mirror images. It proved Tait's conjectures on alternating diagrams. Computing it is #P-hard.
Alexander polynomial | def | commutative-algebra
Generator of the order ideal of $H_1$ of the infinite cyclic cover of the knot complement as a $\mathbb Z[t^{\pm1}]$-module. $\Delta(1)=\pm1$ and $\Delta(t)\doteq\Delta(t^{-1})$. Its degree is at most twice the genus. Knots with $\Delta=1$ are topologically slice (Freedman).
Reidemeister moves | thm |
Two link diagrams represent isotopic links iff they are related by planar isotopy and three local moves. A bound for the number of moves in terms of crossings exists; for the unknot it is polynomial (Lackenby).
Seifert surface | def |
A compact connected oriented surface in $S^3$ with boundary the knot. The genus of a knot is the least genus of one; it is additive under connected sum, so a nontrivial knot has no inverse. The Seifert form determines Alexander polynomial and signature.
Slice knot | def | four-manifolds
A knot in $S^3$ bounding a smooth disc in $B^4$. Whether each is ribbon, i.e. bounds a disc without local maxima, is Fox's question. Piccirillo showed that Conway's knot is not slice. Topologically slice knots that are not smoothly slice yield exotic $\mathbb R^4$.
Hyperbolic knot | def | hyperbolic-geometry
A knot whose complement has a complete hyperbolic metric of finite volume. By Thurston this holds unless the knot is a torus knot or a satellite. The volume is an invariant; the figure-eight knot has the least, $2.0298\ldots$
Unknotting problem | algo | complexity-theory
Decide whether a diagram represents the trivial knot. Haken gave an algorithm with normal surfaces. It is in NP (Hass–Lagarias–Pippenger) and co-NP (Lackenby). Lackenby announced a quasipolynomial algorithm in 2021.
Linking number | def |
Half the signed number of crossings between two oriented curves in $\mathbb R^3$; by Gauss $\frac1{4\pi}\iint\frac{(x-y)\cdot(dx\times dy)}{|x-y|^3}$. It is the degree of $(s,t)\mapsto\frac{y(t)-x(s)}{|x(s)-y(t)|}$, $S^1\times S^1\to S^2$. The Whitehead link has linking number 0 but is not trivial.

## mapping-class-groups
Dehn twist | def |
Cut a surface along a simple closed curve, turn one side by $2\pi$ and reglue. $3g-1$ of them generate $\mathrm{Mod}(S_g)$ (Lickorish), and $2g+1$ is the least number of twists for $g\ge2$ (Humphries).
Curve complex | def | geometric-group-theory
Vertices are isotopy classes of essential simple closed curves, simplices are families of disjoint ones. It is of infinite diameter and hyperbolic, with a constant independent of the surface. Its automorphisms come, with few exceptions, from the extended mapping class group (Ivanov).
Pseudo-Anosov map | def | hyperbolic-dynamics
A homeomorphism of a surface preserving two transverse measured foliations, stretched by $\lambda$ and $\lambda^{-1}$. $\log\lambda$ is its entropy, minimal in the isotopy class. The mapping torus is hyperbolic iff the monodromy is of this type (Thurston).

## floer-homology
Heegaard Floer homology | def | knot-theory
Lagrangian Floer homology of two tori in the symmetric product of a Heegaard surface, an invariant of closed 3-manifolds. For knots it detects the genus (Ozsváth–Szabó) and fibredness (Ghiggini, Ni). A combinatorial version uses grid diagrams.
Pseudoholomorphic curve | def | symplectic-geometry
A map $u$ from a Riemann surface to an almost complex manifold with $du\circ j=J\circ du$. If $J$ is tamed by a symplectic form, area is controlled by homology and families are compact up to bubbling (Gromov).

## quantum-topology
Khovanov homology | def | categorification
A bigraded homology $Kh^{i,j}(L)$ with $\sum(-1)^iq^j\operatorname{rank}Kh^{i,j}=(q+q^{-1})V_L$, $V$ suitably normalised. It is strictly stronger than the Jones polynomial and detects the unknot. Rasmussen derived from it a bound for the slice genus.
Vassiliev invariant | def | lie-algebras
A knot invariant that, extended to singular knots by $v(\times)=v(\text{+})-v(\text{-})$, vanishes on knots with more than $m$ double points. Rationally they correspond to weight systems on chord diagrams (Kontsevich). Whether they separate knots is open.
Volume conjecture | conj | hyperbolic-geometry
$\lim_{N\to\infty}\frac{2\pi}N\log|J_N(K;e^{2\pi i/N})|=\operatorname{vol}(S^3\setminus K)$ for hyperbolic knots, $J_N$ the normalised coloured Jones polynomial (Kashaev, Murakami–Murakami). It is proved for the figure-eight knot and few others.

## braid-groups
Configuration space | def | algebraic-topology
$F_n(X)$, ordered $n$-tuples of distinct points. $F_n(\mathbb C)$ is the complement of the hyperplanes $z_i=z_j$, a $K(\pi,1)$ for the pure braid group with Poincaré polynomial $\prod_{k=1}^{n-1}(1+kt)$ (Arnold).

## topological-data-analysis
Persistent homology | algo | quiver-representations
Homology of a filtered complex over a field as a module over $k[t]$; a sum of intervals giving birth and death of classes. It is computed by reducing a boundary matrix in cubic time.

## dimension-theory
Invariance of domain | thm | algebraic-topology
An injective continuous map $U\to\mathbb R^n$ from an open $U\subset\mathbb R^n$ is open (Brouwer 1912). Hence the dimension of a nonempty manifold is well defined.

## equivariant-topology
Equivariant cohomology | def | lie-groups
$H_G^*(X)=H^*(EG\times_GX)$. For free actions it is $H^*(X/G)$, for a point $H^*(BG)$. For a torus acting on a compact Hamiltonian manifold it is a free module over $H^*(BT;\mathbb Q)$ and embeds in that of the fixed points.

## topological-groups
Pontryagin duality | thm | fourier-analysis
$G\to\hat{\hat G}$ is an isomorphism for locally compact abelian $G$, with $\hat G=\mathrm{Hom}(G,U(1))$. Compact groups are dual to discrete ones, $\mathbb R$ and $\mathbb Q_p$ are self-dual, and $\hat{\mathbb Z}=U(1)$.
Hilbert's fifth problem | thm | lie-groups
A topological group that is locally homeomorphic to $\mathbb R^n$ has a unique compatible Lie group structure (Gleason, Montgomery–Zippin 1952). That a locally compact group acting faithfully on a connected manifold is a Lie group (Hilbert–Smith) is known up to dimension 3 (Pardon); a proof in all dimensions was announced in October 2026 (OpenAI; Lean formalisations by others are registered, not yet refereed).

## coarse-geometry
Baum–Connes conjecture | conj | noncommutative-geometry
The assembly map $K_*^G(\underline EG)\to K_*(C^*_r(G))$ is an isomorphism. It implies the Novikov conjecture and the absence of idempotents other than $0,1$ in $C^*_r(G)$ for torsion-free $G$. Known for groups with the Haagerup property (Higson–Kasparov) and hyperbolic groups (Lafforgue, Mineyev–Yu). Counterexamples were announced in 2026 (OpenAI; discussed in a survey by Lück and Schick).

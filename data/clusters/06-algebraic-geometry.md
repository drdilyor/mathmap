# ag | Algebraic Geometry | #ffd84d

## algebraic-varieties | Algebraic varieties | 3 | 14A
near: commutative-algebra scheme-theory algebraic-curves projective-geometry birational-geometry coherent-sheaves arithmetic-geometry enumerative-geometry hodge-theory
pre: commutative-algebra
thm: Hilbert's Nullstellensatz; Bézout's theorem; Zariski's main theorem; Chow's theorem
Studies solution sets of polynomial equations. Over an algebraically closed field $k$, affine varieties correspond contravariantly to finitely generated reduced $k$-algebras, so geometric statements translate into commutative algebra. Projective varieties are the closed subvarieties of $\mathbb P^n$, where two plane curves of degrees $d$ and $e$ without common component meet in $de$ points with multiplicity. Every closed analytic subset of $\mathbb P^n(\mathbb C)$ is algebraic (Chow).

## scheme-theory | Schemes | 3 | 14A15
near: algebraic-varieties sheaf-theory commutative-algebra coherent-sheaves
pre: algebraic-varieties sheaf-theory
thm: Valuative criteria; Grothendieck's existence theorem; Generic flatness; Representability of Hilbert schemes
A scheme is a locally ringed space locally isomorphic to $\mathrm{Spec}\,A$ for commutative rings $A$. This extends geometry to arbitrary rings, permits nilpotents, which encode infinitesimal information, and treats a family as a morphism $X\to S$ whose fibres vary. Properties such as smoothness, properness and flatness are defined for morphisms and are stable under base change. $\mathrm{Spec}\,\mathbb Z$ becomes a one-dimensional space, and so number theory and geometry have a common language.

## coherent-sheaves | Coherent sheaves & cohomology | 2 | 14F06
near: scheme-theory derived-categories vector-bundles-moduli complex-geometry toric-geometry moduli-spaces
pre: scheme-theory homological-algebra
thm: Serre duality; Riemann–Roch (Hirzebruch, Grothendieck); GAGA; Kodaira vanishing
Coherent sheaves are the geometric form of finitely generated modules. On a projective scheme over a field their cohomology is finite-dimensional, and the Euler characteristic of $\mathcal F(n)$ is a polynomial in $n$. Hirzebruch–Riemann–Roch computes $\chi(X,E)=\int_X\mathrm{ch}(E)\,\mathrm{td}(X)$, and Grothendieck's version applies to proper morphisms. By GAGA, algebraic and analytic coherent sheaves on a complex projective variety are equivalent. Kodaira vanishing: $H^i(X,K_X\otimes L)=0$ for $i>0$ and $L$ ample in characteristic 0.

## algebraic-curves | Algebraic curves | 3 | 14H
near: riemann-surfaces moduli-spaces abelian-varieties algebraic-varieties coherent-sheaves
pre: algebraic-varieties
thm: Riemann–Roch theorem; Riemann–Hurwitz formula; Torelli theorem; Brill–Noether theorem
One-dimensional varieties. The category of smooth projective curves over $k$ is antiequivalent to that of function fields of transcendence degree 1. The basic invariant is the genus $g=\dim H^0(C,\Omega^1)$. For a divisor $D$, $\ell(D)-\ell(K-D)=\deg D+1-g$. A curve is determined by its principally polarised Jacobian. On a general curve of genus $g$, a linear system of degree $d$ and dimension $r$ exists iff $\rho=g-(r+1)(g-d+r)\ge0$.

## algebraic-surfaces | Algebraic surfaces | 2 | 14J
near: birational-geometry complex-geometry four-manifolds
pre: algebraic-curves coherent-sheaves
thm: Enriques–Kodaira classification; Castelnuovo's contraction theorem; Hodge index theorem; Global Torelli for K3 surfaces
Smooth projective surfaces are studied up to blow-ups, which introduce curves $E\cong\mathbb P^1$ with $E^2=-1$; conversely every such curve can be contracted. Minimal surfaces are classified by Kodaira dimension $-\infty,0,1,2$; in dimension 0 they are abelian, K3, Enriques and bielliptic. A K3 surface has $K_X=0$ and $H^1(\mathcal O_X)=0$, and is determined by the Hodge structure on its lattice $H^2(X,\mathbb Z)$. Surfaces of general type satisfy $c_1^2\le3c_2$.

## birational-geometry | Birational geometry & MMP | 2 | 14E
near: algebraic-surfaces singularity-theory toric-geometry k-stability
pre: algebraic-surfaces coherent-sheaves
thm: Hironaka's resolution of singularities; Finite generation of the canonical ring (BCHM); Mori's cone theorem; Birkar's boundedness of Fano varieties
Classifies varieties up to isomorphism of dense open subsets, or equivalently up to isomorphism of function fields. The minimal model program modifies a variety by divisorial contractions and flips until the canonical class $K$ is nef or a Fano fibration appears. Birkar, Cascini, Hacon and McKernan proved existence of minimal models for varieties of general type in characteristic 0. Abundance is open in dimension at least 4. Rationality is subtle: smooth cubic threefolds are unirational but not rational (Clemens–Griffiths).

## singularity-theory | Singularity theory | 2 | 14B05, 32S, 58K
near: birational-geometry algebraic-varieties low-dimensional-topology differential-topology
pre: algebraic-varieties
thm: Milnor's fibration theorem; Arnold's ADE classification; Malgrange preparation theorem; Brieskorn spheres
Studies points where a variety is not smooth or a map does not have maximal rank. For an isolated critical point of holomorphic $f:\mathbb C^{n+1}\to\mathbb C$, the Milnor fibre is a bouquet of $\mu=\dim\mathbb C\{x\}/(\partial_if)$ spheres of dimension $n$, on which monodromy acts. Singularities of functions without moduli are of types $A_n,D_n,E_6,E_7,E_8$; in dimension two they are the quotients $\mathbb C^2/\Gamma$ with $\Gamma\subset SL_2(\mathbb C)$ finite. Thom and Mather determined when stable smooth maps are dense.

## moduli-spaces | Moduli spaces | 3 | 14D
near: algebraic-curves algebraic-stacks teichmuller-theory invariant-theory
pre: scheme-theory
thm: Deligne–Mumford compactification; Madsen–Weiss theorem; Kontsevich–Witten theorem; Harris–Mumford theorem
Spaces whose points parametrise geometric objects up to isomorphism and whose structure reflects variation in families. The moduli space $\mathcal M_g$ of curves has dimension $3g-3$ for $g\ge2$, and is compactified by stable nodal curves with finite automorphism groups. It is of general type for $g\ge24$ (Harris, Mumford, Eisenbud) and for $g=22,23$ (Farkas–Jensen–Payne). Its stable rational cohomology is a polynomial ring in the classes $\kappa_i$. Automorphisms obstruct fine moduli spaces and lead to stacks.

## algebraic-stacks | Algebraic stacks | 1 | 14D23
near: moduli-spaces scheme-theory derived-algebraic-geometry
pre: scheme-theory moduli-spaces
thm: Artin's representability criteria; Keel–Mori theorem; Alper–Hall–Rydh local structure theorem
Sheaves of groupoids on the category of schemes that admit a smooth cover by a scheme. Points have automorphism groups, so moduli problems with symmetries are represented faithfully: the quotient stack $[X/G]$ parametrises $G$-torsors with an equivariant map to $X$. Artin gave criteria, in terms of deformation theory, for a moduli functor to be an algebraic stack. A separated Deligne–Mumford stack has a coarse moduli space, which is an algebraic space (Keel–Mori).

## deformation-theory | Deformation theory | 1 | 14D15, 13D10
near: moduli-spaces algebraic-stacks derived-algebraic-geometry operads
pre: scheme-theory homological-algebra
thm: Schlessinger's criterion; Kodaira–Spencer theory; Bogomolov–Tian–Todorov theorem; Lurie–Pridham theorem
Studies how a structure varies over infinitesimal bases such as $k[\varepsilon]/(\varepsilon^2)$. For a smooth proper variety $X$, first-order deformations are $H^1(X,T_X)$, automorphisms $H^0(X,T_X)$, and obstructions lie in $H^2(X,T_X)$. Calabi–Yau manifolds have unobstructed deformations. In characteristic 0 each formal moduli problem is governed by a differential graded Lie algebra through the Maurer–Cartan equation $dx+\frac12[x,x]=0$; this was made into an equivalence by Lurie and Pridham.

## intersection-theory | Intersection theory | 2 | 14C17
near: algebraic-varieties enumerative-geometry characteristic-classes algebraic-cycles motives
pre: scheme-theory
thm: Grothendieck–Riemann–Roch; Fulton–MacPherson construction; Moving lemma; Virtual fundamental class
Defines products of subvarieties up to rational equivalence. For smooth $X$ the Chow groups $CH^i(X)$ of codimension $i$ cycles form a ring, generalising Bézout's theorem. Fulton and MacPherson define intersections without moving cycles, by deformation to the normal cone; the self-intersection of $Y\subset X$ is the top Chern class of the normal bundle. Chern classes $c_i(E)\in CH^i(X)$ relate it to vector bundles. Virtual classes extend it to moduli spaces with excess dimension.

## algebraic-cycles | Algebraic cycles | 1 | 14C25
near: intersection-theory motives hodge-theory
pre: intersection-theory hodge-theory
thm: Lefschetz (1,1) theorem; Mumford's infinite-dimensionality theorem; Bloch's formula; Griffiths's theorem
Studies the groups of formal sums of subvarieties modulo equivalence relations: rational, algebraic, homological, numerical. For a smooth projective complex surface with $p_g>0$, the group of zero-cycles of degree 0 is not finite-dimensional (Mumford). The Hodge conjecture predicts that each class in $H^{2p}(X,\mathbb Q)\cap H^{p,p}(X)$ is a combination of classes of subvarieties; it is known for $p=1$. Grothendieck's standard conjectures and the Tate conjecture are further central open problems.

## hodge-theory | Hodge theory | 3 | 14C30, 32G20, 58A14
near: kahler-geometry algebraic-cycles complex-geometry d-modules
pre: complex-geometry riemannian-geometry
thm: Hodge decomposition; Hard Lefschetz theorem; Deligne's mixed Hodge structures; Cattani–Deligne–Kaplan theorem
On a compact oriented Riemannian manifold each real cohomology class has a unique harmonic representative. On a compact Kähler manifold this refines to $H^n(X,\mathbb C)=\bigoplus_{p+q=n}H^{p,q}(X)$ with $\overline{H^{p,q}}=H^{q,p}$, so odd Betti numbers are even. Deligne equipped the cohomology of every complex algebraic variety with a mixed Hodge structure. In families, Hodge structures vary by period maps satisfying Griffiths transversality. Loci of Hodge classes are algebraic (Cattani–Deligne–Kaplan).

## etale-cohomology | Étale cohomology | 2 | 14F20
near: scheme-theory topos-theory galois-representations arithmetic-geometry
pre: scheme-theory sheaf-theory galois-theory
thm: Weil conjectures (Deligne); Proper and smooth base change; Artin comparison theorem; Grothendieck–Lefschetz trace formula
A cohomology theory for schemes in which Zariski open sets are replaced by étale morphisms. For a complex variety and finite coefficients it agrees with singular cohomology; for a field it is Galois cohomology. The $\ell$-adic groups of $X_{\bar k}$ carry an action of $\mathrm{Gal}(\bar k/k)$. The trace formula $\#X(\mathbb F_q)=\sum_i(-1)^i\operatorname{tr}(\mathrm{Frob}\mid H^i_c)$ and Deligne's theorem that eigenvalues on $H^i$ of smooth projective $X$ have absolute value $q^{i/2}$ prove the Weil conjectures.

## crystalline-cohomology | Crystalline & prismatic cohomology | 1 | 14F30
near: p-adic-hodge-theory etale-cohomology hochschild-homology
pre: scheme-theory etale-cohomology
thm: Berthelot's comparison theorem; Deligne–Illusie theorem; Bhatt–Scholze prismatic comparison theorems
Crystalline cohomology is a $p$-adic theory for varieties over a perfect field $k$ of characteristic $p$, with values in modules over the Witt vectors $W(k)$. If $X$ lifts to a smooth proper scheme over $W(k)$, it is the de Rham cohomology of the lift. The de Rham–Witt complex computes it. Bhatt and Scholze's prismatic cohomology specialises to étale, de Rham and crystalline cohomology, and thereby relates torsion in them. Deligne and Illusie obtained Hodge–de Rham degeneration in characteristic 0 by reduction modulo $p$.

## motives | Motives | 2 | 14F42, 14C15
near: algebraic-cycles etale-cohomology algebraic-k-theory motivic-homotopy
pre: algebraic-cycles etale-cohomology
thm: Voevodsky's triangulated category of motives; Jannsen's semisimplicity theorem; Brown's theorem on mixed Tate motives
Grothendieck's proposal for a universal cohomology theory through which Betti, de Rham and $\ell$-adic cohomology factor. Pure motives are built from smooth projective varieties with correspondences as morphisms; for numerical equivalence they form a semisimple abelian category (Jannsen). Voevodsky constructed a triangulated category with the properties expected of the derived category of mixed motives; the abelian category itself is conjectural. Periods and special values of $L$-functions are governed by motivic Galois groups in conjectures of Grothendieck, Beilinson and others.

## motivic-homotopy | Motivic homotopy theory | 1 | 14F42
near: motives stable-homotopy-theory algebraic-k-theory quadratic-forms
pre: scheme-theory stable-homotopy-theory
thm: Milnor conjecture (Voevodsky); Bloch–Kato/Norm residue theorem (Voevodsky, Rost); Morel's computation of $\pi_0$ of the sphere
Homotopy theory of smooth schemes in which the affine line $\mathbb A^1$ replaces the unit interval, due to Morel and Voevodsky. There are two kinds of circles, the simplicial one and $\mathbb G_m$, so spheres and cohomology are bigraded. Algebraic K-theory, motivic cohomology and algebraic cobordism are representable. The endomorphism ring of the motivic sphere over a field $k$ is the Grothendieck–Witt ring $GW(k)$. The norm residue theorem identifies $K^M_n(k)/m$ with $H^n(k,\mu_m^{\otimes n})$ for $m$ invertible in $k$.

## abelian-varieties | Abelian varieties | 2 | 14K
near: elliptic-curves algebraic-curves hodge-theory shimura-varieties coherent-sheaves
pre: algebraic-varieties algebraic-curves
thm: Mordell–Weil theorem; Poincaré reducibility; Honda–Tate theorem; Theorem of the cube
Projective group varieties; the group law is automatically commutative. Over $\mathbb C$ they are the tori $\mathbb C^g/\Lambda$ that admit a positive definite Hermitian form integral on $\Lambda$ in its imaginary part (Riemann). In dimension 1 they are elliptic curves. Each is isogenous to a product of simple ones. Over a finite field $\mathbb F_q$ isogeny classes of simple abelian varieties correspond to conjugacy classes of Weil $q$-numbers (Honda–Tate). The Fourier–Mukai transform gives an equivalence $D^b(A)\cong D^b(\hat A)$ with the dual.

## invariant-theory | Invariant theory & GIT | 2 | 13A50, 14L24
near: algebraic-groups moduli-spaces commutative-algebra symplectic-geometry
pre: algebraic-varieties algebraic-groups
thm: Hilbert's finiteness theorem; Hilbert–Mumford criterion; Kempf–Ness theorem; First and second fundamental theorems
Studies polynomials invariant under a group action. For a reductive group $G$ acting on an affine variety the ring $k[X]^G$ is finitely generated; Nagata showed that this can fail for nonreductive groups. Mumford's geometric invariant theory constructs projective quotients by restricting to semistable points, detected by one-parameter subgroups. Over $\mathbb C$ the GIT quotient of a projective variety is homeomorphic to the symplectic quotient $\mu^{-1}(0)/K$ by a maximal compact subgroup $K$.

## vector-bundles-moduli | Moduli of vector bundles | 1 | 14D20, 14H60
near: coherent-sheaves moduli-spaces gauge-theory algebraic-curves
pre: coherent-sheaves moduli-spaces
thm: Narasimhan–Seshadri theorem; Donaldson–Uhlenbeck–Yau theorem; Grothendieck's splitting theorem; Nonabelian Hodge correspondence
Classifies vector bundles on a fixed variety. On $\mathbb P^1$ each is a sum of line bundles. On a curve of genus $\ge2$ stable bundles, those with $\mu(F)<\mu(E)$ for proper subbundles where $\mu=\deg/\mathrm{rk}$, form a smooth quasi-projective moduli space. Stable bundles of degree 0 correspond to irreducible unitary representations of $\pi_1$. The moduli space of Higgs bundles is hyperkähler and carries the Hitchin integrable system; topologically it agrees with a space of representations of $\pi_1$ in $GL_n(\mathbb C)$.

## toric-geometry | Toric geometry | 2 | 14M25
near: polytopes tropical-geometry algebraic-varieties symplectic-geometry
pre: algebraic-varieties
thm: Orbit–cone correspondence; BKK theorem; Stanley's proof of the g-theorem; Demazure vanishing
Studies normal varieties containing a torus $(\mathbb G_m)^n$ as a dense open subset whose action extends. They correspond to fans, collections of rational polyhedral cones in $\mathbb R^n$; projective embeddings correspond to lattice polytopes $P$, with $h^0(L)=\#(P\cap\mathbb Z^n)$. Smoothness, completeness and cohomology can be read from the fan. The number of solutions in $(\mathbb C^\times)^n$ of a generic system with given Newton polytopes is their mixed volume (Bernstein–Kushnirenko–Khovanskii).

## tropical-geometry | Tropical geometry | 1 | 14T
near: toric-geometry enumerative-geometry matroid-theory algebraic-curves
pre: algebraic-varieties toric-geometry
thm: Mikhalkin's correspondence theorem; Kapranov's theorem; Baker–Norine Riemann–Roch for graphs; Structure theorem
Algebraic geometry over the semiring $(\mathbb R\cup\{\infty\},\min,+)$. The tropicalisation of a subvariety of a torus over a valued field is the closure of the image of its points under coordinatewise valuation; it is a balanced polyhedral complex of the same dimension. Mikhalkin counted plane curves of given degree and genus through points by counting tropical curves with multiplicities. Tropical linear spaces are valuated matroids, and divisor theory on graphs is used to prove results on classical curves.

## enumerative-geometry | Enumerative geometry & Gromov–Witten theory | 2 | 14N, 53D45
near: intersection-theory mirror-symmetry tropical-geometry symplectic-geometry
pre: intersection-theory moduli-spaces
thm: Kontsevich's recursion for rational plane curves; Mirror theorem (Givental, Lian–Liu–Yau); MNOP correspondence (toric case); Schubert calculus
Counts geometric objects satisfying incidence conditions: 27 lines on a smooth cubic surface, 2875 lines on a general quintic threefold. Gromov–Witten invariants integrate over the virtual class of the moduli space of stable maps $\overline{\mathcal M}_{g,n}(X,\beta)$ and may be rational. Associativity of the quantum product yields Kontsevich's recursion for the number $N_d$ of rational plane curves of degree $d$ through $3d-1$ points: $1,1,12,620,\dots$. Donaldson–Thomas invariants count ideal sheaves and are conjecturally equivalent on threefolds; for nef anticanonical bundle and primary insertions this was proved by Pardon.

## mirror-symmetry | Mirror symmetry | 2 | 14J33, 53D37
near: enumerative-geometry kahler-geometry string-mathematics symplectic-geometry derived-categories
pre: symplectic-geometry coherent-sheaves derived-categories
thm: Mirror theorem for the quintic; Homological mirror symmetry for K3 quartic (Seidel) and hypersurfaces (Sheridan); Gross–Siebert construction
Predicts that Calabi–Yau varieties occur in pairs $(X,X^\vee)$ such that the symplectic geometry of $X$ is equivalent to the complex geometry of $X^\vee$. For threefolds $h^{1,1}(X)=h^{2,1}(X^\vee)$, and curve counts on $X$ are given by periods of $X^\vee$. Kontsevich's homological version conjectures an equivalence $D^\pi\mathrm{Fuk}(X)\simeq D^b\mathrm{Coh}(X^\vee)$. The Strominger–Yau–Zaslow conjecture explains the pairs by dual special Lagrangian torus fibrations. No general construction of the mirror is known.

## k-stability | K-stability | 1 | 14J45, 32Q26
near: birational-geometry kahler-geometry invariant-theory
pre: birational-geometry kahler-geometry
thm: Chen–Donaldson–Sun theorem; Fujita–Li valuative criterion; Properness of K-moduli (Liu–Xu–Zhuang)
An algebraic stability condition for Fano varieties, defined by the sign of the Donaldson–Futaki invariant of one-parameter degenerations. A smooth Fano manifold admits a Kähler–Einstein metric iff it is K-polystable (Chen–Donaldson–Sun, Tian). Fujita and Li reformulated it in terms of valuations: $X$ is K-semistable iff $\beta(E)=A_X(E)-S_X(E)\ge0$ for all divisors $E$ over $X$. K-polystable Fano varieties of fixed dimension and volume have a projective moduli space, unlike general Fano varieties.

## real-algebraic-geometry | Real algebraic geometry | 1 | 14P
near: o-minimality algebraic-varieties convex-optimization
pre: algebraic-varieties
thm: Tarski–Seidenberg theorem; Artin's solution of Hilbert's 17th problem; Harnack's curve theorem; Nash–Tognoli theorem
Studies the real solution sets of polynomial equations and inequalities. Projections of semialgebraic sets are semialgebraic. A real polynomial nonnegative on $\mathbb R^n$ is a sum of squares of rational functions, but not always of polynomials, e.g. $x^4y^2+x^2y^4-3x^2y^2+1$ (Motzkin). A smooth real projective plane curve of degree $d$ has at most $\binom{d-1}2+1$ components; their arrangement is Hilbert's 16th problem. Each closed smooth manifold is diffeomorphic to a real algebraic set. Positivstellensätze lead to semidefinite relaxations.

## rigid-analytic-geometry | Nonarchimedean geometry | 2 | 14G22
near: scheme-theory p-adic-analysis perfectoid-spaces valuation-theory
pre: scheme-theory local-fields
thm: Tate's acyclicity theorem; Raynaud's generic fibre theorem; Tate uniformisation; Berkovich's contractibility theorem
Analytic geometry over complete nonarchimedean fields such as $\mathbb Q_p$, where the topology is totally disconnected and naive local analyticity is useless. Tate built spaces from affinoid algebras, quotients of convergent power series rings $K\langle T_1,\dots,T_n\rangle$, with a Grothendieck topology. Raynaud described them as generic fibres of formal schemes, Berkovich by spaces of real seminorms that are locally contractible, and Huber by adic spaces. An elliptic curve with split multiplicative reduction is $K^\times/q^{\mathbb Z}$.

## derived-algebraic-geometry | Derived algebraic geometry | 1 | 14A30
near: infinity-categories scheme-theory deformation-theory algebraic-stacks
pre: scheme-theory infinity-categories
thm: Lurie's representability theorem; Pantev–Toën–Vaquié–Vezzosi shifted symplectic structures; Hidden smoothness principle
Replaces commutative rings by simplicial commutative rings or $E_\infty$-ring spectra. The derived intersection of $\mathrm{Spec}\,A$ and $\mathrm{Spec}\,B$ over $R$ is $\mathrm{Spec}(A\otimes^L_RB)$, which records Serre's higher Tor terms and so gives correct multiplicities. Moduli spaces that are singular of the wrong dimension often underlie quasi-smooth derived stacks, whose cotangent complex produces the virtual fundamental class. Spectral versions construct topological modular forms.

## noncommutative-algebraic-geometry | Noncommutative algebraic geometry | 1 | 14A22
near: noncommutative-rings dg-categories derived-categories
pre: noncommutative-rings coherent-sheaves
thm: Gabriel–Rosenberg reconstruction; Artin–Zhang theorem; Artin–Tate–Van den Bergh classification; Kaledin's degeneration theorem
Studies noncommutative rings and categories as if they were categories of sheaves on a space. A quasi-separated scheme is determined by its abelian category of quasi-coherent sheaves. For a graded algebra $A$, Artin and Zhang use the category of graded modules modulo torsion as the projective scheme; Artin–Schelter regular algebras of dimension 3 are noncommutative planes, classified by an elliptic curve or other cubic divisor with an automorphism. In Kontsevich's version smooth proper DG categories are the spaces.

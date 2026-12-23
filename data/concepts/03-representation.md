## finite-group-representations
Character | def |
$\chi(g)=\operatorname{tr}\rho(g)$. Over $\mathbb C$ representations of a finite group are isomorphic iff their characters agree. The number of irreducible ones equals the number of conjugacy classes. Characters do not determine the group: $D_4$ and $Q_8$ have the same table.
Maschke's theorem | thm |
If $\operatorname{char}k$ does not divide $|G|$, each invariant subspace of a representation of the finite group $G$ has an invariant complement. The proof averages a projection over $G$.
Schur's lemma | thm |
A nonzero homomorphism between irreducible representations is an isomorphism. Over an algebraically closed field, endomorphisms of a finite-dimensional irreducible one are scalars.
Induced representation | def |
$\mathrm{Ind}_H^GV=k[G]\otimes_{k[H]}V$, left adjoint to restriction (Frobenius reciprocity). Over $\mathbb C$ each character is an integral combination of those induced from one-dimensional characters of subgroups (Brauer).
Specht module | def | algebraic-combinatorics
For each partition $\lambda$ of $n$ a representation $S^\lambda$ of $S_n$ over $\mathbb Z$. Over $\mathbb Q$ these are all irreducibles, with a basis indexed by standard tableaux. In characteristic $p$ dimensions of the irreducible quotients are not known in general.
Schur–Weyl duality | thm | highest-weight-theory
On $(\mathbb C^n)^{\otimes d}$ the actions of $GL_n$ and $S_d$ generate each other's commutants, so $(\mathbb C^n)^{\otimes d}=\bigoplus_\lambda V_\lambda\otimes S^\lambda$ over partitions of $d$ with at most $n$ parts.
Burnside's p^a q^b theorem | thm | finite-groups
Groups of order $p^aq^b$ with $p,q$ prime are solvable. Burnside's proof of 1904 uses that character values are algebraic integers; a proof without characters was found around 1970.

## modular-representation-theory
Block | def |
An indecomposable two-sided summand of $k[G]$, $\operatorname{char}k=p$. Its defect groups are $p$-subgroups; blocks of defect zero are matrix algebras. Blocks of $G$ with defect group $D$ correspond to those of $N_G(D)$ (Brauer).
McKay conjecture | thm |
For a finite group $G$ and a Sylow $p$-subgroup $P$, the numbers of irreducible complex characters of degree prime to $p$ of $G$ and of $N_G(P)$ agree. A proof using the classification was completed by Cabanes and Späth, announced in 2023.

## lie-groups
Exponential map | def | riemannian-geometry
$\exp:\mathfrak g\to G$, $X\mapsto\gamma_X(1)$ for the one-parameter group with $\gamma'(0)=X$. It is a local diffeomorphism at 0, surjective for compact connected $G$ but not for $SL_2(\mathbb R)$. $\exp X\exp Y$ is given near 0 by the Baker–Campbell–Hausdorff series.
Haar measure | def | topological-groups
A nonzero left-invariant Radon measure on a locally compact group, unique up to scaling. It is right-invariant for compact, abelian, discrete and semisimple Lie groups. On compact groups it is normalised to total mass 1.
Orthogonal group | def | quadratic-forms
$O(n)=\{A:A^TA=1\}$, compact, of dimension $n(n-1)/2$, with two components. $\pi_1(SO(n))=\mathbb Z/2$ for $n\ge3$, with universal cover $\mathrm{Spin}(n)$. $SO(3)$ is homeomorphic to $\mathbb{RP}^3$.
Unitary group | def | quantum-mechanics
$U(n)$, the isometries of $\mathbb C^n$. $SU(2)\cong S^3$ is a double cover of $SO(3)$. Each compact Lie group is a closed subgroup of some $U(n)$ (Peter–Weyl).
Maximal torus | def | coxeter-groups
In a compact connected Lie group maximal connected abelian subgroups are conjugate and cover the group. $W=N(T)/T$ is a finite reflection group, and conjugacy classes of $G$ correspond to $T/W$.
Peter–Weyl theorem | thm | abstract-harmonic-analysis
Matrix coefficients of finite-dimensional unitary representations of a compact group $G$ are dense in $C(G)$, and $L^2(G)=\widehat\bigoplus_\pi\mathrm{End}(V_\pi)$. For $U(1)$ this is Fourier series.
Iwasawa decomposition | thm | symmetric-spaces
A connected semisimple Lie group with finite centre is diffeomorphic to $K\times A\times N$ with $K$ maximal compact, $A$ a vector group and $N$ nilpotent. For $SL_n(\mathbb R)$ it is Gram–Schmidt. Hence $G$ has the homotopy type of $K$.

## lie-algebras
Killing form | def |
$\kappa(x,y)=\operatorname{tr}(\operatorname{ad}x\operatorname{ad}y)$. In characteristic 0 a finite-dimensional Lie algebra is semisimple iff $\kappa$ is nondegenerate. For a compact semisimple group it is negative definite.
Universal enveloping algebra | def | hopf-algebras
$U(\mathfrak g)=T(\mathfrak g)/(x\otimes y-y\otimes x-[x,y])$. Its modules are the representations of $\mathfrak g$. The associated graded algebra is $S(\mathfrak g)$ (Poincaré–Birkhoff–Witt). For semisimple $\mathfrak g$ the centre is a polynomial ring in rank many variables (Harish-Chandra).
sl2 | def | special-functions
Spanned by $e,f,h$ with $[h,e]=2e$, $[h,f]=-2f$, $[e,f]=h$. Over $\mathbb C$ it has one irreducible representation of each dimension $n+1$, with weights $n,n-2,\dots,-n$. Representations of semisimple Lie algebras are analysed through such subalgebras.
Cartan subalgebra | def |
A nilpotent self-normalising subalgebra. In a complex semisimple Lie algebra it is abelian and acts diagonalisably, all are conjugate, and $\mathfrak g=\mathfrak h\oplus\bigoplus_{\alpha\in\Phi}\mathfrak g_\alpha$ with one-dimensional root spaces.
Weyl's complete reducibility theorem | thm |
Finite-dimensional representations of a semisimple Lie algebra in characteristic 0 are direct sums of irreducibles. Weyl proved it by integration over a compact real form; the algebraic proof uses $H^1(\mathfrak g,V)=0$.
Exceptional Lie algebras | def | nonassociative-algebras
$\mathfrak g_2,\mathfrak f_4,\mathfrak e_6,\mathfrak e_7,\mathfrak e_8$ of dimensions $14,52,78,133,248$. They are constructed from octonions and Jordan algebras. The least nontrivial representation of $\mathfrak e_8$ is its adjoint one.
Lie algebra cohomology | def | homological-algebra algebraic-topology
$H^n(\mathfrak g,M)=\mathrm{Ext}^n_{U(\mathfrak g)}(k,M)$. For a compact connected Lie group $H^*(G;\mathbb R)=H^*(\mathfrak g,\mathbb R)$ (Chevalley–Eilenberg). $H^2(\mathfrak g,k)$ classifies central extensions by $k$.

## highest-weight-theory
Weyl character formula | thm |
$\operatorname{ch}V(\lambda)=\sum_{w\in W}\varepsilon(w)e^{w(\lambda+\rho)-\rho}\prod_{\alpha>0}(1-e^{-\alpha})^{-1}$. It implies $\dim V(\lambda)=\prod_{\alpha>0}\frac{(\lambda+\rho,\alpha)}{(\rho,\alpha)}$.
Borel–Weil–Bott theorem | thm | coherent-sheaves
On $G/B$ over $\mathbb C$, a line bundle $L_\lambda$ has cohomology in at most one degree $\ell(w)$, where $w$ makes $\lambda+\rho$ dominant, and there it is an irreducible representation or its dual. If $\lambda+\rho$ is singular all cohomology vanishes.
Crystal basis | def | quantum-groups algebraic-combinatorics
A coloured directed graph describing a representation of $U_q(\mathfrak g)$ at $q=0$ (Kashiwara). Tensor products follow a combinatorial rule, and connected components give the decomposition into irreducibles.
Verma module | def | category-o
$M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda$, the universal module with highest weight $\lambda$. It has a unique irreducible quotient $L(\lambda)$, finite-dimensional iff $\lambda$ is dominant integral. $M(\mu)$ embeds in $M(\lambda)$ under linkage conditions (BGG).

## algebraic-groups
Borel subgroup | def |
A maximal closed connected solvable subgroup; for $GL_n$ the upper triangular matrices up to conjugacy. $G/B$ is projective. A connected solvable group acting on a nonempty complete variety has a fixed point (Borel).
Flag variety | def | symmetric-functions algebraic-varieties
$G/B$ for reductive $G$; for $GL_n$ the space of flags $0\subset V_1\subset\cdots\subset V_n$. It is the disjoint union of Schubert cells $BwB/B\cong\mathbb A^{\ell(w)}$, $w\in W$, whose closures give a basis of cohomology.
Reductive group | def |
A linear algebraic group with trivial unipotent radical, such as $GL_n$, $SO_n$, $Sp_{2n}$. In characteristic 0, for connected groups this holds iff all representations are completely reducible. Split ones over a field correspond to root data.
Langlands dual group | def | langlands-program
The complex reductive group whose root datum exchanges roots with coroots and characters with cocharacters. $GL_n$ is self-dual, $SL_n$ is dual to $PGL_n$, and $Sp_{2n}$ to $SO_{2n+1}$.
Arithmetic group | def | homogeneous-dynamics
A subgroup of $G(\mathbb Q)$ commensurable with $G(\mathbb Z)$. For semisimple $G$ it is a lattice in $G(\mathbb R)$ (Borel–Harish-Chandra), cocompact iff $G$ is anisotropic over $\mathbb Q$. $SL_n(\mathbb Z)$ has the congruence subgroup property for $n\ge3$ but not for $n=2$.

## kac-moody-algebras
Affine Lie algebra | def | conformal-field-theory
$\mathfrak g\otimes\mathbb C[t^{\pm1}]\oplus\mathbb Cc$ with $[xt^m,yt^n]=[x,y]t^{m+n}+m\delta_{m,-n}(x,y)c$. At a positive integer level it has finitely many integrable highest weight modules. The Weyl group is an affine reflection group.
Virasoro algebra | def | conformal-field-theory
The universal central extension of the Lie algebra of polynomial vector fields on the circle: $[L_m,L_n]=(m-n)L_{m+n}+\frac{m^3-m}{12}\delta_{m,-n}c$. Reducibility of its Verma modules is given by Kac's determinant formula.
Macdonald identities | thm | partitions-q-series
The denominator identity of an affine Lie algebra written as an equation of a product and a theta-type series, one for each affine root system. For $\widehat{\mathfrak{sl}}_2$ it is $\prod_{n\ge1}(1-q^{2n})(1-zq^{2n-1})(1-z^{-1}q^{2n-1})=\sum_n(-1)^nz^nq^{n^2}$.

## moonshine
Monstrous moonshine | thm | modular-forms
For each $g$ in the Monster $\sum_n\operatorname{tr}(g|V^\natural_n)q^{n}$, graded from $n=-1$, is the normalised generator of the function field of a genus-zero modular curve (Borcherds 1992, conjectured by Conway and Norton).

## quantum-groups
Yang–Baxter equation | def | exactly-solved-models braid-groups
$R_{12}R_{13}R_{23}=R_{23}R_{13}R_{12}$ on $V^{\otimes3}$. For $\check R=PR$ it is the braid relation. Solutions with a spectral parameter make transfer matrices commute.
Quantum sl2 | def | knot-theory
Generated by $E,F,K^{\pm1}$ with $KE=q^2EK$, $KF=q^{-2}FK$, $[E,F]=\frac{K-K^{-1}}{q-q^{-1}}$. Its two-dimensional representation yields the Jones polynomial.

## hecke-algebras
Kazhdan–Lusztig polynomial | def | geometric-representation-theory
$P_{x,w}(q)$, the coefficients of the bar-invariant basis of a Hecke algebra. For Weyl groups they are Poincaré polynomials of local intersection cohomology of Schubert varieties. That $P_{x,w}$ depends only on the poset $[x,w]$ is the combinatorial invariance conjecture, for which a proof was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Temperley–Lieb algebra | def | subfactors statistical-mechanics
Generated by $e_1,\dots,e_{n-1}$ with $e_i^2=\delta e_i$, $e_ie_{i\pm1}e_i=e_i$, and distant generators commuting. It has a basis of planar pairings of $2n$ points, a Catalan number of them, and is a quotient of the Hecke algebra of $S_n$.

## geometric-representation-theory
Springer resolution | def | singularity-theory
$T^*(G/B)\to\mathcal N$, a symplectic resolution of the variety of nilpotent elements. The Weyl group acts on the cohomology of the fibres, although not on the fibres themselves. For $\mathfrak{sl}_2$ it resolves the cone $xy=z^2$.
Affine Grassmannian | def | algebraic-stacks
$G(\mathbb C((t)))/G(\mathbb C[[t]])$, an increasing union of projective varieties. Orbits of $G(\mathbb C[[t]])$ correspond to dominant coweights. It parametrises $G$-bundles on a curve trivialised away from a point.
Geometric Satake equivalence | thm | langlands-program
Equivariant perverse sheaves on the affine Grassmannian of $G$ form a tensor category equivalent to representations of $G^\vee$ (Lusztig, Ginzburg, Mirković–Vilonen). It constructs the dual group without root data.
Intersection cohomology | def | algebraic-topology
Cohomology of singular spaces satisfying Poincaré duality, defined by chains meeting strata in controlled dimension (Goresky–MacPherson) or by truncated sheaf extensions (Deligne). For complex projective varieties it has a Hodge decomposition and satisfies hard Lefschetz.
Nakajima quiver variety | def | quiver-representations gauge-theory
A hyperkähler quotient attached to a quiver and two dimension vectors. The middle cohomology of the varieties for a fixed framing vector forms an irreducible integrable representation of the associated Kac–Moody algebra. Examples are Hilbert schemes of points on surfaces $\widetilde{\mathbb C^2/\Gamma}$.

## d-modules
Riemann–Hilbert correspondence | thm | isomonodromy
On a complex manifold regular holonomic $\mathcal D$-modules are equivalent to perverse sheaves. For flat connections with regular singularities it is the equivalence with representations of the fundamental group (Deligne). The irregular case was treated by D'Agnolo and Kashiwara.
Perverse sheaf | def | derived-categories
A constructible complex with $\dim\operatorname{supp}H^{-i}(K)\le i$, and likewise for its Verdier dual. They form an abelian category of finite length whose simple objects are intersection complexes. The direct image of such a simple object of geometric origin under a proper map is semisimple (BBDG).
Bernstein–Sato polynomial | def | singularity-theory
The monic $b(s)$ of least degree with $P(s)f^{s+1}=b(s)f^s$ for some differential operator $P$. Its roots are negative rational numbers (Kashiwara), and $e^{2\pi i\alpha}$ for roots $\alpha$ are the monodromy eigenvalues of $f$ (Malgrange, Kashiwara).

## quiver-representations
Gabriel's theorem | thm | coxeter-groups
A connected quiver has finitely many indecomposable representations iff its graph is of type $A_n,D_n,E_6,E_7,E_8$. Dimension vectors then give a bijection with positive roots, for every orientation and field.
Kac's theorem | thm | kac-moody-algebras
Over an algebraically closed field the dimension vectors of indecomposable representations of a quiver are the positive roots of its Kac–Moody algebra; real roots have one indecomposable, imaginary roots infinitely many.

## unitary-representations
Discrete series | def | automorphic-forms
Irreducible unitary representations whose matrix coefficients are square integrable, i.e. summands of $L^2(G)$. A semisimple Lie group has them iff it has a compact Cartan subgroup (Harish-Chandra). For $SL_2(\mathbb R)$ they correspond to holomorphic forms of weight $\ge2$.
Representations of the Lorentz and Poincaré groups | thm | quantum-field-theory
Irreducible unitary representations of the Poincaré group with positive energy are classified by mass $m\ge0$ and spin, or helicity for $m=0$, apart from continuous spin types (Wigner 1939). Nontrivial ones are infinite-dimensional.
Heisenberg group | def | quantum-mechanics sub-riemannian-geometry
Upper triangular unipotent $3\times3$ matrices, the simplest noncommutative nilpotent Lie group. Irreducible unitary representations with a given nontrivial central character are unique (Stone–von Neumann). This leads to the Weil representation of the metaplectic group.

## p-adic-group-representations
Supercuspidal representation | def |
An irreducible smooth representation not occurring in any proper parabolic induction. All known ones are compactly induced from subgroups compact modulo the centre; this is a theorem for $GL_n$ (Bushnell–Kutzko) and for tame groups with $p$ not dividing the order of the Weyl group (Kim, Fintzen).

## tensor-categories
Modular tensor category | def | tqft
A braided fusion category with a compatible twist in which only multiples of the unit braid trivially with everything. The matrices $S$ and $T$ give a projective representation of $SL_2(\mathbb Z)$ with congruence kernel (Ng–Schauenburg). For each rank there are finitely many (Bruillard–Ng–Rowell–Wang).
Tannakian category | def | algebraic-groups motives
A rigid symmetric monoidal $k$-linear abelian category with a fibre functor over an extension of $k$. If the functor is defined over $k$ the category is equivalent to representations of the affine group scheme of its tensor automorphisms.

## orbit-method
Coadjoint orbit | def | poisson-geometry
An orbit of $G$ on $\mathfrak g^*$, with the symplectic form $\omega_\xi(X,Y)=\xi([X,Y])$. Spheres are the orbits of $SO(3)$. Every homogeneous symplectic manifold of $G$ covers one, up to a central extension (Kostant–Souriau).

## categorification
Soergel bimodule | def | hecke-algebras
A graded summand of $R\otimes_{R^{s_1}}R\otimes_{R^{s_2}}\cdots R$, $R$ the polynomial ring on the reflection representation. The split Grothendieck ring is the Hecke algebra. Williamson used them to disprove the expected bounds in Lusztig's conjecture on algebraic groups in characteristic $p$.

## vertex-algebras
Heisenberg vertex algebra | def | quantum-field-theory
The Fock space $\mathbb C[a_{-1},a_{-2},\dots]$ with $[a_m,a_n]=m\delta_{m,-n}$, generated by one free bosonic field. Combined over an even lattice $L$ it gives $V_L$, whose modules correspond to $L^*/L$ for positive definite $L$.

## lie-superalgebras
General linear Lie superalgebra | def |
$\mathfrak{gl}(m|n)=\mathrm{End}(k^{m|n})$ with $[x,y]=xy-(-1)^{|x||y|}yx$. The supertrace $\operatorname{tr}A-\operatorname{tr}D$ of a block matrix vanishes on brackets. Tensor powers of $k^{m|n}$ decompose according to partitions contained in a hook (Berele–Regev, Sergeev).

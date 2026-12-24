# rep | Representation & Lie Theory | #ff7ab8

## finite-group-representations | Representations of finite groups | 3 | 20C
near: finite-groups modular-representation-theory symmetric-functions
pre: group-theory linear-algebra
thm: Maschke's theorem; Schur orthogonality; Frobenius reciprocity; Brauer's induction theorem
Studies homomorphisms $G\to GL(V)$. If $\operatorname{char}k\nmid|G|$ every representation is a direct sum of irreducibles. Over $\mathbb C$ a representation is determined by its character $\chi(g)=\operatorname{tr}\rho(g)$, the irreducible characters form an orthonormal basis of class functions, and $\sum_i(\dim V_i)^2=|G|$. For the symmetric group $S_n$ the irreducibles are indexed by partitions of $n$, with dimensions given by the hook length formula.

## modular-representation-theory | Modular representation theory | 1 | 20C20
near: finite-group-representations group-cohomology finite-groups
pre: finite-group-representations ring-theory
thm: Brauer's main theorems; Green correspondence; McKay conjecture (Cabanes–Späth)
Representations of $G$ over a field of characteristic $p$ dividing $|G|$, where complete reducibility fails. The group algebra decomposes into blocks, each with a defect $p$-subgroup measuring its complexity. Brauer's theorems and the Green correspondence relate representations of $G$ to those of normalisers of $p$-subgroups. Several conjectures state that global invariants are determined locally: McKay's asserts that $G$ and $N_G(P)$, with $P$ a Sylow $p$-subgroup, have equally many irreducible characters of degree prime to $p$. Broué's conjecture proposes derived equivalences.

## lie-groups | Lie groups | 3 | 22E
near: lie-algebras smooth-manifolds symmetric-spaces topological-groups
pre: smooth-manifolds group-theory
thm: Lie's third theorem; Peter–Weyl theorem; Cartan's closed subgroup theorem; Iwasawa decomposition
Groups that are smooth manifolds with smooth operations. The tangent space at the identity is a Lie algebra, and $G\mapsto\mathrm{Lie}(G)$ is an equivalence between simply connected Lie groups and finite-dimensional real Lie algebras. Closed subgroups of Lie groups are Lie groups. For compact $G$, $L^2(G)$ decomposes as $\widehat\bigoplus_\pi V_\pi\otimes V_\pi^*$, and the irreducibles of connected compact $G$ are classified by dominant weights, with characters given by Weyl's formula.

## lie-algebras | Lie algebras | 3 | 17B
near: lie-groups highest-weight-theory kac-moody-algebras algebraic-groups
pre: linear-algebra ring-theory
thm: Cartan–Killing classification; Poincaré–Birkhoff–Witt theorem; Ado's theorem; Levi decomposition
Vector spaces with an alternating bracket satisfying the Jacobi identity $[x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0$. Finite-dimensional simple Lie algebras over $\mathbb C$ are classified by connected Dynkin diagrams: $A_n,B_n,C_n,D_n$ and $E_6,E_7,E_8,F_4,G_2$. In characteristic 0 a Lie algebra is the semidirect product of its solvable radical and a semisimple subalgebra. The enveloping algebra $U(\mathfrak g)$ has as basis the ordered monomials in a basis of $\mathfrak g$, so $\mathfrak g$ embeds in it.

## highest-weight-theory | Highest weight theory | 2 | 17B10, 22E46
near: lie-algebras category-o symmetric-functions algebraic-groups lie-superalgebras
pre: lie-algebras
thm: Theorem of the highest weight; Weyl character formula; Borel–Weil–Bott theorem; Littlewood–Richardson rule
Finite-dimensional irreducible representations of a complex semisimple Lie algebra $\mathfrak g$ correspond bijectively to dominant integral weights $\lambda$. Weyl's formula gives the character $\operatorname{ch}V(\lambda)=\sum_{w}\varepsilon(w)e^{w(\lambda+\rho)}\big/\sum_w\varepsilon(w)e^{w\rho}$. Borel–Weil realises $V(\lambda)$, up to duality conventions, as the sections of a line bundle on the flag variety $G/B$. Tensor product multiplicities are computed by Littlewood–Richardson coefficients, crystals or Littelmann paths.

## algebraic-groups | Linear algebraic groups | 2 | 20G
near: lie-algebras algebraic-varieties finite-groups-of-lie-type invariant-theory
pre: algebraic-varieties lie-algebras
thm: Borel fixed point theorem; Chevalley's classification; Bruhat decomposition; Borel–Harish-Chandra theorem
Group objects in affine varieties, or equivalently closed subgroups of $GL_n$. Over an algebraically closed field, connected reductive groups are classified by root data, independently of the characteristic. Maximal tori are conjugate, as are Borel subgroups, and $G=\bigsqcup_{w\in W}BwB$. Over general fields, forms of a group are classified by Galois cohomology. Arithmetic subgroups such as $SL_n(\mathbb Z)$ are finitely presented, and have finite covolume in $G(\mathbb R)$ when $G$ is semisimple.

## finite-groups-of-lie-type | Groups of Lie type & Deligne–Lusztig theory | 1 | 20C33
near: finite-groups algebraic-groups geometric-representation-theory hecke-algebras
pre: algebraic-groups finite-group-representations etale-cohomology
thm: Lang's theorem; Deligne–Lusztig theorem; Lusztig's classification of irreducible characters
The groups $G^F$ of fixed points of a Frobenius map on a reductive group over $\overline{\mathbb F}_q$, such as $SL_n(\mathbb F_q)$. Deligne and Lusztig attach to an $F$-stable maximal torus $T$ and a character $\theta$ of $T^F$ a virtual representation $R_T^\theta$ on the $\ell$-adic cohomology with compact support of a variety over $\overline{\mathbb F}_q$. Every irreducible character occurs in some $R_T^\theta$. Lusztig then gave a parametrisation of irreducibles in terms of the dual group.

## kac-moody-algebras | Kac–Moody algebras | 2 | 17B67
near: lie-algebras vertex-algebras quantum-groups modular-forms
pre: lie-algebras highest-weight-theory
thm: Weyl–Kac character formula; Macdonald identities; Kac–Peterson modularity
Lie algebras defined by generators and Serre relations from a generalised Cartan matrix, usually infinite-dimensional. The affine ones are central extensions of loop algebras $\mathfrak g\otimes\mathbb C[t,t^{-1}]$, extended by a derivation. The Weyl–Kac formula applied to the trivial representation gives the Macdonald identities, including Jacobi's triple product for $\widehat{\mathfrak{sl}}_2$. Normalised characters of integrable representations of fixed level span a space invariant under $SL_2(\mathbb Z)$. Indefinite types are much less understood.

## vertex-algebras | Vertex operator algebras | 2 | 17B69
near: kac-moody-algebras conformal-field-theory moonshine
pre: lie-algebras complex-analysis
thm: Zhu's modularity theorem; Huang's theorem on modular tensor categories
A vertex algebra is a vector space with fields $Y(a,z)=\sum_n a_{(n)}z^{-n-1}$ satisfying a locality axiom: $(z-w)^N[Y(a,z),Y(b,w)]=0$ for $N$ large. It axiomatises the chiral symmetry algebra of a two-dimensional conformal field theory. Zhu showed that for rational, $C_2$-cofinite ones the graded characters span a representation of $SL_2(\mathbb Z)$. Under suitable conditions the module category is a modular tensor category (Huang).

## moonshine | Moonshine | 1 | 11F22, 20D08
near: vertex-algebras modular-forms finite-groups
pre: vertex-algebras modular-forms finite-groups
thm: Borcherds's theorem; Frenkel–Lepowsky–Meurman module $V^\natural$; Umbral moonshine (Duncan–Griffin–Ono)
Relates sporadic finite groups to modular functions. The coefficients of $J(\tau)=q^{-1}+196884q+\cdots$ are dimensions of graded pieces of a representation $V^\natural$ of the Monster, starting with $196884=196883+1$. Borcherds proved the Conway–Norton conjecture: for each $g$ the graded trace on $V^\natural$ is the normalised Hauptmodul of a genus-zero group. The proof uses a generalised Kac–Moody algebra and its denominator identity. Umbral moonshine relates mock modular forms to Niemeier lattices.

## quantum-groups | Quantum groups | 2 | 17B37
near: hopf-algebras kac-moody-algebras quantum-topology exactly-solved-models
pre: hopf-algebras highest-weight-theory
thm: Drinfeld–Jimbo construction; Kazhdan–Lusztig equivalence; Lusztig–Kashiwara canonical bases
Hopf algebra deformations $U_q(\mathfrak g)$ of enveloping algebras, defined for symmetrisable Kac–Moody $\mathfrak g$. Finite-dimensional modules form a braided category, with braiding given by a universal $R$-matrix that solves the Yang–Baxter equation $R_{12}R_{13}R_{23}=R_{23}R_{13}R_{12}$. For $q$ not a root of unity the representation theory resembles the classical one. As $q\to0$ canonical bases become combinatorial objects called crystals. At roots of unity one obtains modular tensor categories.

## hecke-algebras | Hecke algebras & Kazhdan–Lusztig theory | 2 | 20C08
near: coxeter-groups category-o p-adic-group-representations geometric-representation-theory
pre: coxeter-groups finite-group-representations
thm: Kazhdan–Lusztig conjecture; Elias–Williamson positivity theorem; Satake isomorphism
The Iwahori–Hecke algebra of a Coxeter group deforms its group algebra: the relations $s^2=1$ become $(T_s-q)(T_s+1)=0$. For the Weyl group of a split reductive group $G$ over $\mathbb F_q$ it is the algebra of $B(\mathbb F_q)$-biinvariant functions on $G(\mathbb F_q)$. Its canonical basis defines the Kazhdan–Lusztig polynomials $P_{x,w}$, which record local intersection cohomology of Schubert varieties. Elias and Williamson proved that their coefficients are nonnegative for every Coxeter group, using Hodge theory of Soergel bimodules. Affine Hecke algebras govern Iwahori-spherical representations of $p$-adic groups.

## category-o | Category O | 1 | 17B10
near: highest-weight-theory hecke-algebras d-modules categorification
pre: highest-weight-theory homological-algebra
thm: BGG reciprocity; Beilinson–Bernstein localisation; Koszul duality (Beilinson–Ginzburg–Soergel)
The category of finitely generated weight modules over a semisimple Lie algebra on which the positive nilpotent part acts locally finitely, introduced by Bernstein, Gelfand and Gelfand. It contains the Verma modules $M(\lambda)$ and their simple quotients $L(\lambda)$. In the principal block, multiplicities are values of Kazhdan–Lusztig polynomials: $[M(w\cdot(-2\rho)):L(y\cdot(-2\rho))]=P_{w_0w,w_0y}(1)$. The proof passes through $\mathcal D$-modules and perverse sheaves on the flag variety.

## geometric-representation-theory | Geometric representation theory | 2 | 14M15, 22E57
near: d-modules hecke-algebras algebraic-stacks langlands-program
pre: algebraic-groups sheaf-theory derived-categories
thm: Springer correspondence; Geometric Satake equivalence; Decomposition theorem (BBDG)
Constructs and studies representations through the geometry of varieties and stacks attached to a group. Springer realised all irreducible representations of a Weyl group in the top cohomology of fibres of $T^*(G/B)\to\mathcal N$. The geometric Satake equivalence identifies $G(\mathcal O)$-equivariant perverse sheaves on the affine Grassmannian with representations of the Langlands dual group $G^\vee$. Nakajima quiver varieties give representations of Kac–Moody algebras.

## d-modules | D-modules & perverse sheaves | 2 | 32C38, 14F10
near: sheaf-theory microlocal-analysis geometric-representation-theory hodge-theory
pre: sheaf-theory derived-categories algebraic-varieties
thm: Riemann–Hilbert correspondence (Kashiwara, Mebkhout); Bernstein's inequality; Kashiwara's theorem
Modules over the sheaf $\mathcal D_X$ of differential operators, encoding systems of linear partial differential equations algebraically. A nonzero coherent $\mathcal D$-module has characteristic variety in $T^*X$ of dimension at least $\dim X$; it is holonomic when equality holds. The Riemann–Hilbert correspondence is an equivalence between regular holonomic $\mathcal D$-modules and perverse sheaves, sending a system to its de Rham complex; its complex of solutions gives the dual, contravariant version. This generalises the relation between flat connections and monodromy.

## quiver-representations | Quiver representations | 2 | 16G
near: noncommutative-rings cluster-algebras derived-categories
pre: ring-theory linear-algebra
thm: Gabriel's theorem; Kac's theorem; Drozd's tame–wild dichotomy; Auslander–Reiten theory
A representation of a directed graph $Q$ assigns a vector space to each vertex and a linear map to each arrow. A connected quiver has finitely many isomorphism classes of indecomposables iff its underlying graph is a simply laced Dynkin diagram ($A_n,D_n,E_6,E_7,E_8$), and then they correspond to positive roots. Over an algebraically closed field each finite-dimensional algebra is Morita equivalent to a quotient of a path algebra, and is of exactly one of finite/tame or wild type.

## unitary-representations | Unitary representations | 2 | 22D10, 22E46
near: abstract-harmonic-analysis lie-groups automorphic-forms von-neumann-algebras
pre: lie-groups functional-analysis
thm: Harish-Chandra's Plancherel formula; Bargmann's classification for $SL_2(\mathbb R)$; Langlands classification; Kazhdan's property (T)
Studies continuous homomorphisms from a locally compact group to the unitary group of a Hilbert space. For connected noncompact simple Lie groups the nontrivial irreducibles are infinite-dimensional; $L^2(G)$ decomposes into discrete series and representations induced from parabolic subgroups. Harish-Chandra replaced analytic questions by algebraic ones on $(\mathfrak g,K)$-modules. Determining all irreducible unitary representations of a real reductive group is a problem for which Vogan and collaborators found an algorithm.

## p-adic-group-representations | Representations of p-adic groups | 1 | 22E50
near: hecke-algebras langlands-program local-fields unitary-representations
pre: algebraic-groups local-fields
thm: Bernstein decomposition; Local Langlands for $GL_n$ (Harris–Taylor, Henniart); Moy–Prasad filtrations
Studies smooth representations of $G(F)$, where $F$ is a nonarchimedean local field: each vector is fixed by an open subgroup. Irreducible representations arise as subquotients of parabolic inductions from supercuspidals, whose matrix coefficients are compactly supported modulo the centre. The Bernstein centre splits the category into blocks. The local Langlands correspondence for $GL_n$ matches irreducibles with $n$-dimensional Weil–Deligne representations, preserving $L$- and $\varepsilon$-factors.

## orbit-method | Orbit method | 1 | 22E27, 53D50
near: unitary-representations symplectic-geometry quantization
pre: lie-groups symplectic-geometry
thm: Kirillov's theorem; Kirillov character formula; Duflo isomorphism
Relates irreducible unitary representations of a Lie group $G$ to its orbits on the dual $\mathfrak g^*$ of the Lie algebra. Each coadjoint orbit carries a canonical $G$-invariant symplectic form. For simply connected nilpotent $G$, Kirillov proved that the unitary dual is homeomorphic to $\mathfrak g^*/G$ (the homeomorphism is due to Brown). For compact groups integral orbits yield all irreducibles by geometric quantisation. For general semisimple groups the correspondence is only a guiding principle.

## tensor-categories | Tensor & fusion categories | 2 | 18M20
near: monoidal-categories quantum-groups subfactors topological-phases
pre: monoidal-categories finite-group-representations
thm: Ocneanu rigidity; Verlinde formula; Deligne's theorem on symmetric tensor categories
Rigid monoidal linear abelian categories with simple unit; fusion categories are semisimple with finitely many simple objects. Examples are representations of finite groups and semisimplified categories at roots of unity. Fusion categories admit no nontrivial deformations in characteristic 0. By Deligne, symmetric tensor categories of moderate growth over an algebraically closed field of characteristic 0 are representations of affine supergroups. Modular categories are braided fusion categories with an invertible $S$-matrix, which diagonalises the fusion rules.

## lie-superalgebras | Lie superalgebras | 1 | 17B
near: lie-algebras supergeometry
pre: lie-algebras
thm: Kac's classification; Brundan's theorem on $\mathfrak{gl}(m|n)$
$\mathbb Z/2$-graded algebras $\mathfrak g=\mathfrak g_0\oplus\mathfrak g_1$ whose bracket satisfies the signed Jacobi identity. Kac classified the finite-dimensional simple ones over $\mathbb C$; besides the basic classical types such as $\mathfrak{sl}(m|n)$ and $\mathfrak{osp}(m|2n)$ there are strange and Cartan types. Finite-dimensional representations are in general not completely reducible, and a character formula requires Kazhdan–Lusztig theory: for $\mathfrak{gl}(m|n)$ it is controlled by a canonical basis (Brundan).

## categorification | Categorification | 1 | 18N25
near: category-o quantum-topology hecke-algebras
pre: homological-algebra hecke-algebras
thm: Chuang–Rouquier derived equivalences; Khovanov–Lauda–Rouquier theorem; Soergel's categorification theorem
Replaces algebraic structures by categories from which they are recovered on Grothendieck groups. Soergel bimodules categorify Hecke algebras: indecomposable objects descend to the Kazhdan–Lusztig basis in characteristic 0. KLR algebras categorify the negative half of $U_q(\mathfrak g)$. Chuang and Rouquier used $\mathfrak{sl}_2$-actions on categories to prove Broué's abelian defect group conjecture for symmetric groups. Positivity of structure constants is explained when they are dimensions of vector spaces.

# cat | Categories & Homological Algebra | #dd7dff

## category-theory | Category theory | 3 | 18A
near: monoidal-categories abelian-categories monads enriched-categories sheaf-theory derived-categories
pre:
thm: Yoneda lemma; Adjoint functor theorem; Right adjoints preserve limits
Studies objects through the morphisms between them. The Yoneda lemma, $\mathrm{Nat}(\mathrm{Hom}(-,X),F)\cong F(X)$, implies that an object is determined up to unique isomorphism by its functor of points. Limits, colimits and free constructions are all instances of adjunctions $\mathrm{Hom}(LX,Y)\cong\mathrm{Hom}(X,RY)$. Eilenberg and Mac Lane introduced the language in 1945 to make precise the naturality of constructions in algebraic topology.

## homological-algebra | Homological algebra | 3 | 18G
near: abelian-categories derived-categories group-cohomology algebraic-topology spectral-sequences
pre: ring-theory category-theory
thm: Snake lemma; Long exact sequence; Hilbert's syzygy theorem; Grothendieck spectral sequence
Studies chain complexes, sequences of maps with $d^2=0$, and their homology $\ker d/\operatorname{im}d$. Functors that fail to be exact have derived functors, computed by projective or injective resolutions: $\mathrm{Tor}$ from the tensor product and $\mathrm{Ext}$ from $\mathrm{Hom}$. The group $\mathrm{Ext}^1(A,B)$ classifies extensions $0\to B\to E\to A\to0$. Hilbert's syzygy theorem states that finitely generated modules over $k[x_1,\dots,x_n]$ have free resolutions of length at most $n$.

## abelian-categories | Abelian categories | 2 | 18E10
near: homological-algebra category-theory sheaf-theory categorification condensed-mathematics tensor-categories category-o
pre: category-theory ring-theory
thm: Freyd–Mitchell embedding theorem; Grothendieck's existence of enough injectives; Gabriel–Popescu theorem
Additive categories in which every morphism has a kernel and cokernel, and each monomorphism is a kernel and each epimorphism a cokernel. They are the setting for exact sequences: modules, sheaves of abelian groups and finite-dimensional representations are examples. A small abelian category has a full exact embedding into modules over some ring, so diagram lemmas can be proved with elements. Grothendieck categories, with exact filtered colimits and a generator, have enough injectives.

## derived-categories | Derived & triangulated categories | 2 | 18G80
near: homological-algebra coherent-sheaves infinity-categories dg-categories
pre: homological-algebra abelian-categories
thm: Beilinson's theorem on $D^b(\mathbb P^n)$; Bondal–Orlov reconstruction; Brown representability; Verdier duality
The derived category $D(\mathcal A)$ is obtained from complexes in an abelian category by inverting quasi-isomorphisms. Exact sequences are replaced by distinguished triangles $X\to Y\to Z\to X[1]$, axiomatised by Verdier. Total derived functors compose without spectral sequences. A smooth projective variety with ample or anti-ample canonical bundle is determined by $D^b(\mathrm{Coh}\,X)$ (Bondal–Orlov), while distinct Calabi–Yau varieties may share theirs. Bridgeland stability conditions form a complex manifold attached to a triangulated category.

## dg-categories | DG and A∞-categories | 1 | 18G70, 18G35
near: derived-categories operads symplectic-geometry noncommutative-algebraic-geometry homological-algebra
pre: derived-categories
thm: Kadeishvili's theorem; Keller's derived Morita theory; Toën's internal Hom
Enhancements of triangulated categories in which morphisms form chain complexes. In an $A_\infty$-category composition is associative up to a coherent system of higher operations $m_n$, starting with $m_1$ a differential and $m_2$ the product. The homology of an $A_\infty$-algebra over a field carries a minimal $A_\infty$-structure quasi-isomorphic to the original. The Fukaya category of a symplectic manifold is the main geometric example. The enhancement repairs the non-functoriality of cones.

## group-cohomology | Group cohomology | 2 | 20J06
near: homological-algebra galois-cohomology algebraic-topology modular-representation-theory
pre: homological-algebra group-theory
thm: Evens–Venkov finite generation theorem; Quillen's stratification theorem; Stallings–Swan theorem
The derived functors $H^n(G,M)$ of invariants $M\mapsto M^G$, or equivalently the cohomology of the classifying space $BG$ with local coefficients. $H^2(G,A)$ classifies extensions of $G$ by the module $A$. For finite $G$ the ring $H^*(G,k)$ is finitely generated, and Quillen described its spectrum by elementary abelian $p$-subgroups. Groups of cohomological dimension 1 are exactly the nontrivial free groups (Stallings–Swan).

## sheaf-theory | Sheaf theory | 3 | 18F20, 32C35
near: algebraic-topology scheme-theory topos-theory abelian-categories
pre: general-topology homological-algebra
thm: Leray's theorem; De Rham theorem via resolutions; Cartan's theorems A and B; Verdier duality
A sheaf on a space $X$ assigns data to open sets so that compatible local sections glue uniquely. Sheaf cohomology $H^i(X,\mathcal F)$, the derived functor of global sections, measures obstructions to gluing: on a complex manifold, $H^1(X,\mathcal O^\times)$ is the group of holomorphic line bundles. For constant sheaves on reasonable spaces it agrees with singular cohomology. The six operations $f^*,f_*,f_!,f^!,\otimes,\mathcal Hom$ on derived categories provide the general formalism of duality.

## topos-theory | Topos theory | 2 | 18F10, 18B25
near: sheaf-theory categorical-logic infinity-categories etale-cohomology
pre: category-theory sheaf-theory
thm: Giraud's theorem; Deligne's completeness theorem; Existence of classifying toposes
A Grothendieck topos is a category of sheaves on a site, a category with a notion of covering; it behaves as a generalised space. Giraud characterised such categories by exactness properties. An elementary topos is a finitely complete, cartesian closed category with a subobject classifier $\Omega$, and serves as a universe for intuitionistic higher-order logic. Each geometric theory has a classifying topos whose points are its models. Grothendieck introduced toposes to define étale cohomology.

## categorical-logic | Categorical logic | 1 | 03G30
near: topos-theory type-theory category-theory
pre: category-theory model-theory
thm: Lambek's correspondence with cartesian closed categories; Lawvere's functorial semantics; Makkai–Reyes conceptual completeness
Interprets logical theories as categories with structure and models as structure-preserving functors. An algebraic theory is a category with finite products in which every object is a power of a generator (Lawvere). Simply typed $\lambda$-calculi correspond to cartesian closed categories, dependent type theories to locally cartesian closed ones, and geometric theories to toposes. Quantifiers appear as adjoints to substitution: $\exists_f\dashv f^*\dashv\forall_f$. A coherent theory can be recovered up to pretopos completion from its category of models (Makkai, with extra ultraproduct structure).

## monoidal-categories | Monoidal categories | 2 | 18M
near: category-theory tensor-categories enriched-categories tqft
pre: category-theory
thm: Mac Lane's coherence theorem; Joyal–Street graphical calculus; Tannaka–Krein duality
Categories with a tensor product $\otimes$ and unit, associative and unital up to coherent isomorphism. By Mac Lane's theorem each is equivalent to a strict one. A braiding $X\otimes Y\cong Y\otimes X$ satisfying the hexagon axioms gives representations of braid groups; it is symmetric if its square is the identity. String diagrams form a rigorous calculus up to isotopy. Tannakian reconstruction recovers an affine group scheme over $k$ from its symmetric monoidal category of finite-dimensional representations with fibre functor.

## enriched-categories | Enriched category theory | 1 | 18D20
near: monoidal-categories dg-categories metric-geometry
pre: monoidal-categories
thm: Enriched Yoneda lemma; Lawvere's metric spaces as enriched categories
Replaces sets of morphisms by objects of a monoidal category $\mathcal V$. For abelian groups one obtains preadditive categories, for chain complexes DG categories, for simplicial sets models of ∞-categories. Taking $\mathcal V=([0,\infty],\ge,+)$ gives generalised metric spaces, where composition is the triangle inequality, and Cauchy completeness acquires a categorical meaning (Lawvere). Weighted limits and Kan extensions are the correct general notions in this setting.

## monads | Monads & algebraic theories | 1 | 18C
near: category-theory universal-algebra operads
pre: category-theory
thm: Beck's monadicity theorem; Descent via comonadicity; Linton's theorem
A monad on $\mathcal C$ is an endofunctor $T$ with unit $1\to T$ and associative multiplication $T^2\to T$. Every adjunction yields one, and conversely each monad arises from its category of algebras. Finitary monads on sets correspond to varieties of algebras. Beck's theorem characterises the functors that are equivalent to forgetful functors from algebras. The dual version describes faithfully flat descent: a module over $B$ with descent datum relative to $A\to B$ comes from a module over $A$.

## operads | Operads | 1 | 18M60
near: homotopy-theory dg-categories monoidal-categories
pre: monoidal-categories homotopy-theory
thm: May's recognition principle; Ginzburg–Kapranov Koszul duality; Formality of the little disks operad (Kontsevich, Tamarkin)
An operad consists of objects $P(n)$ of $n$-ary operations with symmetric group actions and associative composition; its algebras are objects on which these operations act. The operads Ass, Com and Lie describe the classical types. May proved that a connected space is an $n$-fold loop space, up to weak equivalence, iff it is an algebra over the little $n$-disks operad. The operads Com and Lie are Koszul dual, while Ass is self-dual.

## model-categories | Model categories & simplicial sets | 2 | 18N40, 55U
near: homotopy-theory infinity-categories
pre: category-theory homotopy-theory
thm: Quillen equivalence of spaces and simplicial sets; Dold–Kan correspondence; Quillen's small object argument
A model category has distinguished classes of weak equivalences, fibrations and cofibrations satisfying Quillen's axioms, which allow one to invert the weak equivalences with control over the result. Topological spaces and simplicial sets have equivalent homotopy theories. The Dold–Kan correspondence identifies simplicial abelian groups with nonnegatively graded chain complexes, so homological algebra is a special case of homotopical algebra. Quillen pairs induce derived adjunctions on homotopy categories.

## infinity-categories | ∞-categories | 3 | 18N60
near: model-categories homotopy-theory derived-algebraic-geometry topos-theory
pre: category-theory model-categories
thm: Joyal–Lurie theory of quasicategories; Straightening–unstraightening; Lurie's adjoint functor theorem
Categories with $n$-morphisms for all $n$, where those above dimension 1 are invertible, so that morphisms form homotopy types instead of sets. A common model is a quasicategory, a simplicial set in which every inner horn $\Lambda^n_k$, $0<k<n$, has a filler. Limits, adjunctions and presheaves have homotopy-coherent versions. Stable ∞-categories, in which fibre and cofibre sequences coincide, have triangulated homotopy categories and correct their defects. ∞-toposes generalise spaces of homotopy types over a base.

## higher-categories | (∞,n)- and higher categories | 1 | 18N
near: infinity-categories tqft monoidal-categories
pre: infinity-categories
thm: Homotopy hypothesis; Baez–Dolan stabilisation; Barwick–Schommer-Pries unicity theorem
Studies weak $n$-categories, where composition of $k$-morphisms is associative only up to coherent higher equivalence. In dimension 2 all bicategories are equivalent to strict 2-categories, but tricategories cannot all be strictified. The homotopy hypothesis identifies $n$-groupoids with homotopy $n$-types and holds by construction in many models. The various models for $(\infty,n)$-categories agree (Barwick–Schommer-Pries). $n$-dualisability of objects is the key notion for extended topological field theories.

## algebraic-k-theory | Algebraic K-theory | 2 | 19
near: stable-homotopy-theory motives homological-algebra hochschild-homology
pre: homological-algebra homotopy-theory
thm: Quillen's Q = + theorem; Localisation theorem; Dundas–Goodwillie–McCarthy theorem; Norm residue theorem
$K_0(R)$ is the Grothendieck group of finitely generated projective modules, and $K_n(R)=\pi_n(BGL(R)^+)$ for $n\ge1$. $K_1(R)$ is the abelianisation of $GL(R)$ and $K_2$ is described by symbols. Quillen computed $K_{2i-1}(\mathbb F_q)\cong\mathbb Z/(q^i-1)$, with vanishing positive even groups. For rings of integers in number fields the ranks were found by Borel and torsion relates to values of zeta functions. $K$-theory is the universal additive (or localising) invariant of stable ∞-categories.

## hochschild-homology | Hochschild & cyclic homology | 1 | 16E40, 19D55
near: algebraic-k-theory noncommutative-geometry dg-categories
pre: homological-algebra
thm: Hochschild–Kostant–Rosenberg theorem; Connes's SBI sequence; Bökstedt periodicity; Deligne conjecture on cochains
$HH_n(A)=\mathrm{Tor}_n^{A\otimes A^{op}}(A,A)$ for an algebra $A$ over a field. For smooth commutative $A$ it equals the differential forms $\Omega^n_{A/k}$ (HKR), so that Hochschild homology defines forms for noncommutative algebras; Connes's operator $B$ plays the role of the de Rham differential and leads to cyclic homology. $HH^2(A,A)$ classifies first-order deformations of $A$. Topological Hochschild homology replaces $\mathbb Z$ by the sphere spectrum, with $THH_*(\mathbb F_p)=\mathbb F_p[u]$, $|u|=2$.

## condensed-mathematics | Condensed mathematics | 1 | 18F10, 46M
near: topological-groups functional-analysis infinity-categories rigid-analytic-geometry
pre: sheaf-theory derived-categories functional-analysis
thm: Clausen–Scholze liquid vector spaces theorem; Six functors for solid modules
Replaces topological spaces by condensed sets: sheaves on the site of profinite sets with finite jointly surjective families as covers (up to set-theoretic care). Unlike topological abelian groups, condensed abelian groups form an abelian category with good exactness properties. Completeness is encoded by analytic ring structures, with solid modules in the nonarchimedean case and liquid modules over $\mathbb R$. The main theorem on liquid vector spaces was formally verified in Lean in 2022. The equivalent approach of pyknotic sets is due to Barwick and Haine.

## applied-category-theory | Applied category theory | 1 | 18M35
near: monoidal-categories quantum-information category-theory
pre: monoidal-categories
thm: Completeness of the ZX-calculus; Fong's decorated cospans; Markov categories (Fritz)
Uses categorical composition to describe open systems, where the parts are morphisms and wiring is tensor product and composition. Categorical quantum mechanics (Abramsky–Coecke) formulates protocols in dagger compact categories; the ZX-calculus is a complete graphical language for linear maps between qubits. Markov categories axiomatise probabilistic maps and give abstract versions of results on sufficient statistics and de Finetti's theorem. Decorated and structured cospans model circuits, Petri nets and Markov processes.

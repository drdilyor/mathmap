## category-theory
Category | def | monoid
A collection of objects with a set $\mathrm{Hom}(X,Y)$ of morphisms for each pair, an associative composition and identities $1_X$. An isomorphism is a morphism with a two-sided inverse. Reversing all arrows gives the opposite category $\mathcal C^{op}$, so each statement has a dual. A category is small if its objects form a set. Monoids are the categories with one object, preorders those with at most one morphism between any two objects.
lean: CategoryTheory.Category
Monomorphism and epimorphism | def |
$f$ is a monomorphism if $fg=fh$ implies $g=h$, and an epimorphism if $gf=hf$ implies $g=h$. In sets, groups and modules these are the injective and surjective maps. In commutative rings $\mathbb Z\to\mathbb Q$ is both without being an isomorphism, and in Hausdorff spaces every map with dense image is an epimorphism.
needs: category
lean: CategoryTheory.Mono, CategoryTheory.Epi
Comma category | def | kan-extension
For functors $F:\mathcal A\to\mathcal C$ and $G:\mathcal B\to\mathcal C$, the category $(F\downarrow G)$ of triples $(a,b,Fa\to Gb)$, with pairs of morphisms making the square commute. For $F=1_{\mathcal C}$ and $G$ an object $X$ it is the slice category $\mathcal C/X$. $G$ has a left adjoint iff $(c\downarrow G)$ has an initial object for every $c\in\mathcal C$.
needs: functor
lean: CategoryTheory.Comma, CategoryTheory.StructuredArrow, CategoryTheory.Over
Pullback and pushout | def | fibre-product-of-schemes
The pullback $X\times_ZY$ is the limit of $X\to Z\leftarrow Y$; in sets it is $\{(x,y):f(x)=g(y)\}$. The pushout is the dual colimit, such as the amalgamated product of groups or the gluing of spaces. If the right-hand one of two adjacent squares is a pullback, then the left-hand one is a pullback iff the outer rectangle is. Pullbacks preserve monomorphisms.
needs: limit-and-colimit
lean: CategoryTheory.IsPullback, CategoryTheory.IsPushout
Filtered colimit | def | flat-module
A colimit over a filtered category, a nonempty one in which any two objects map to a common one and any two parallel arrows are equalised by some further arrow. In sets, and in categories of algebras with finitary operations, filtered colimits commute with finite limits. Every module is the filtered colimit of its finitely generated submodules.
needs: limit-and-colimit
lean: CategoryTheory.IsFiltered, CategoryTheory.Limits.colimitLimitIso
Reflective subcategory | def |
A full subcategory $\mathcal D\subset\mathcal C$ whose inclusion has a left adjoint $L$. A limit in $\mathcal C$ of a diagram in $\mathcal D$ lies in $\mathcal D$ up to isomorphism; colimits in $\mathcal D$ are obtained by applying $L$ to those of $\mathcal C$. Examples are abelian groups in groups, with $L$ the abelianisation, and compact Hausdorff spaces in topological spaces, with $L$ the Stone–Čech compactification.
needs: adjoint-functors
lean: CategoryTheory.Reflective
Localisation of a category | def | localisation
For a class $W$ of morphisms a functor $\mathcal C\to\mathcal C[W^{-1}]$ that sends $W$ to isomorphisms and is universal with this property. Morphisms are classes of zigzags in which the arrows pointing backwards lie in $W$, and need not form a set. If $W$ admits a calculus of fractions, single fractions $X\leftarrow X'\to Y$ with $X'\to X$ in $W$ suffice (Gabriel–Zisman).
needs: functor
lean: CategoryTheory.Functor.IsLocalization, CategoryTheory.MorphismProperty.Localization
Right adjoints preserve limits | thm |
If $G:\mathcal D\to\mathcal C$ has a left adjoint and $D:\mathcal J\to\mathcal D$ has a limit, then $G(\lim D)$ with the induced maps is a limit of $G\circ D$; dually left adjoints preserve colimits. Hence tensor products commute with direct sums, and forgetful functors from algebraic structures preserve products. The forgetful functor from groups to sets does not preserve coproducts, so it has no right adjoint.
needs: adjoint-functors limit-and-colimit
lean: CategoryTheory.Adjunction.rightAdjoint_preservesLimits, CategoryTheory.Adjunction.leftAdjoint_preservesColimits
Adjoint functor theorem | thm |
Let $\mathcal D$ be locally small and complete. $G:\mathcal D\to\mathcal C$ has a left adjoint iff it preserves small limits and satisfies the solution set condition: for each $X\in\mathcal C$ there is a set of maps $X\to GA_i$ through which every map $X\to GA$ factors (Freyd). If $\mathcal C$ is locally small and $\mathcal D$ is well-powered with a small cogenerating set, preservation of small limits suffices.
needs: adjoint-functors limit-and-colimit
lean: CategoryTheory.isRightAdjoint_of_preservesLimits_of_solutionSetCondition, CategoryTheory.isRightAdjoint_of_preservesLimits_of_isCoseparating
Locally presentable category | def | presentable-infinity-category
A cocomplete category with a regular cardinal $\kappa$ and a set of $\kappa$-presentable objects, those $A$ for which $\mathrm{Hom}(A,-)$ preserves $\kappa$-filtered colimits, such that every object is a $\kappa$-filtered colimit of them (Gabriel–Ulmer). It is then also complete, and a functor from it to a locally small category is a left adjoint iff it preserves colimits. Sets, modules over a ring and Grothendieck toposes are examples; topological spaces are not.
needs: filtered-colimit
lean: CategoryTheory.IsLocallyPresentable

## homological-algebra
Chain homotopy | def | homotopy-theory
For chain maps $f,g:C\to D$ a family $h_n:C_n\to D_{n+1}$ with $f-g=dh+hd$. A chain homotopy equivalence induces isomorphisms on homology. Conversely, a chain map inducing isomorphisms on homology between complexes of projectives that vanish in low degrees is a homotopy equivalence. The exact complex $0\to\mathbb Z\xrightarrow{2}\mathbb Z\to\mathbb Z/2\to0$ is not homotopy equivalent to $0$.
needs: chain-complex
lean: Homotopy, HomotopyEquiv
Quasi-isomorphism | def |
A chain map $f:C\to D$ for which $H_n(f)$ is an isomorphism for all $n$. A projective resolution is a quasi-isomorphism $P_\bullet\to M$. Quasi-isomorphisms need not have inverses, even up to homotopy, and complexes with isomorphic homology need not be connected by quasi-isomorphisms.
needs: chain-complex
lean: QuasiIso
Long exact homology sequence | thm |
A short exact sequence $0\to A\xrightarrow iB\xrightarrow pC\to0$ of complexes gives a natural exact sequence $\cdots\to H_n(A)\to H_n(B)\to H_n(C)\xrightarrow\partial H_{n-1}(A)\to\cdots$. For a cycle $c\in C_n$ choose $b\in B_n$ with $p(b)=c$; then $db=i(a)$ for a cycle $a$, and $\partial[c]=[a]$. If two of the three complexes are exact, so is the third.
needs: chain-complex exact-sequence
lean: CategoryTheory.ShortComplex.ShortExact.homology_exact₁, CategoryTheory.ShortComplex.ShortExact.homology_exact₂, CategoryTheory.ShortComplex.ShortExact.homology_exact₃
Mapping cone | def | triangulated-category
For a chain map $f:C\to D$ the complex $\mathrm{cone}(f)_n=C_{n-1}\oplus D_n$ with $d(c,x)=(-dc,f(c)+dx)$. The exact sequence $0\to D\to\mathrm{cone}(f)\to C[1]\to0$, with $C[1]_n=C_{n-1}$, has the connecting map $H_n(f)$. Hence $f$ is a quasi-isomorphism iff its cone is exact. If $f$ is injective, the cone is quasi-isomorphic to $D/f(C)$.
needs: quasi-isomorphism exact-sequence
lean: CochainComplex.mappingCone
Five lemma | thm |
Let $A\to B\to C\to D\to E$ and $A'\to\cdots\to E'$ be exact sequences in an abelian category, joined by maps $a,b,c,d,e$ forming commutative squares. If $b$ and $d$ are isomorphisms, $a$ is an epimorphism and $e$ a monomorphism, then $c$ is an isomorphism. The existence of the map $c$ is a hypothesis: $\mathbb Z/4$ and $(\mathbb Z/2)^2$ have the same subgroup and quotient.
needs: exact-sequence
lean: CategoryTheory.Abelian.isIso_of_epi_of_isIso_of_isIso_of_mono
Double complex | def | spectral-sequences
Bigraded objects $C_{p,q}$ with differentials $d'$ of degree $(-1,0)$ and $d''$ of degree $(0,-1)$ satisfying $d'd''+d''d'=0$. The total complex is $\mathrm{Tot}_n=\bigoplus_{p+q=n}C_{p,q}$ with $d=d'+d''$. For complexes $C,D$ of modules the tensor product $C\otimes D$ is the case $d'=d\otimes1$, $d''=(-1)^p\otimes d$. If $C$ lies in the first quadrant and has exact rows, its total complex is exact.
needs: chain-complex
lean: HomologicalComplex₂, HomologicalComplex₂.total
Injective resolution | def |
An exact sequence $0\to M\to I^0\to I^1\to\cdots$ with all $I^n$ injective. It exists for every $M$ if the category has enough injectives, and is unique up to homotopy equivalence. For $\mathbb Z$ one is $0\to\mathbb Z\to\mathbb Q\to\mathbb Q/\mathbb Z\to0$. It computes right derived functors, as for sheaves, which in general have no projective resolutions.
needs: injective-object chain-homotopy
lean: CategoryTheory.InjectiveResolution
Derived functor | def | kan-extension
For a right exact functor $F$ and a projective resolution $P_\bullet\to A$ put $L_nF(A)=H_n(F(P_\bullet))$; dually $R^nF(A)=H^n(F(I^\bullet))$ for left exact $F$ and injective resolutions. One has $L_0F=F$, and $0\to A\to B\to C\to0$ gives a long exact sequence $\cdots\to L_1F(C)\to F(A)\to F(B)\to F(C)\to0$. Resolutions by $F$-acyclic objects give the same result.
needs: projective-resolution injective-resolution exact-functor
lean: CategoryTheory.Functor.leftDerived, CategoryTheory.Functor.rightDerived
Extension of modules | def | classification-of-group-extensions
An exact sequence $0\to B\to E\to A\to0$. Two are equivalent if there is an isomorphism of the middle terms inducing the identity on $A$ and $B$. The classes form a group under the Baer sum, isomorphic to $\mathrm{Ext}^1(A,B)$, with the split sequence as zero. $\mathrm{Ext}^1(\mathbb Z/p,\mathbb Z/p)\cong\mathbb Z/p$ has $p$ classes, but only two groups $E$ occur.
needs: ext-functor
Projective and global dimension | def | regular-local-ring
$\mathrm{pd}(M)$ is the least length of a projective resolution of $M$; it is at most $n$ iff $\mathrm{Ext}^{n+1}(M,-)=0$. The global dimension of a ring is the supremum of $\mathrm{pd}(M)$ over its left modules. It is $0$ iff the ring is semisimple, and at most $1$ for principal ideal domains. A noetherian local commutative ring has finite global dimension iff it is regular (Auslander–Buchsbaum, Serre).
needs: projective-resolution ext-functor
lean: CategoryTheory.projectiveDimension
Hilbert's syzygy theorem | thm | syzygy koszul-complex
Every finitely generated module over $k[x_1,\dots,x_n]$, $k$ a field, has a resolution of length at most $n$ by finitely generated free modules. If the module is graded, the resolution can be chosen graded. The bound is attained by $k=k[x_1,\dots,x_n]/(x_1,\dots,x_n)$, resolved by the Koszul complex, so the global dimension is $n$.
needs: projective-and-global-dimension polynomial-ring

## abelian-categories
Additive category | def |
A category in which each $\mathrm{Hom}(X,Y)$ is an abelian group with bilinear composition, with a zero object and a direct sum $X\oplus Y$ of any two objects that is both product and coproduct. The addition on morphisms is determined by the category. Free modules, Banach spaces and chain complexes modulo homotopy form additive categories.
needs: category limit-and-colimit
lean: CategoryTheory.Preadditive, CategoryTheory.Limits.HasFiniteBiproducts
Kernel and cokernel | def |
The kernel of $f:X\to Y$ in an additive category is a map $K\to X$ universal among those whose composite with $f$ is zero; the cokernel is the dual notion $Y\to C$. Kernels are monomorphisms and cokernels epimorphisms. The image is $\ker(Y\to\operatorname{coker}f)$, the coimage $\operatorname{coker}(\ker f\to X)$, and there is a canonical map $\operatorname{coim}f\to\operatorname{im}f$.
needs: additive-category monomorphism-and-epimorphism
lean: CategoryTheory.Limits.kernel, CategoryTheory.Limits.cokernel
Abelian category | def | modules-over-a-pid
An additive category in which all kernels and cokernels exist and each canonical map $\operatorname{coim}f\to\operatorname{im}f$ is an isomorphism; equivalently every monomorphism is a kernel and every epimorphism a cokernel. Modules over a ring and sheaves of abelian groups form abelian categories. Hausdorff topological abelian groups do not: the identity from discrete $\mathbb R$ to $\mathbb R$ is mono and epi but not an isomorphism.
needs: kernel-and-cokernel
lean: CategoryTheory.Abelian
Exact functor | def | flat-module
An additive functor $F$ between abelian categories that maps short exact sequences to short exact sequences. It is left exact if $0\to A\to B\to C\to0$ gives an exact sequence $0\to FA\to FB\to FC$, equivalently if it preserves finite limits; right exactness is dual. $\mathrm{Hom}(M,-)$ is left exact and $M\otimes-$ right exact. Right adjoints are left exact.
needs: abelian-category exact-sequence
Injective object | def | projective-module
$I$ is injective if every map $A\to I$ extends along every monomorphism $A\to B$; in an abelian category this means that $\mathrm{Hom}(-,I)$ is exact. A module over $R$ is injective iff maps from left ideals of $R$ to it extend to $R$ (Baer). The injective abelian groups are the divisible ones. A category has enough injectives if every object embeds in an injective one.
needs: monomorphism-and-epimorphism exact-functor
lean: CategoryTheory.Injective, CategoryTheory.EnoughInjectives
Simple object | def | schurs-lemma
A nonzero object whose only subobjects are $0$ and itself. An object has finite length if it has a finite filtration with simple quotients; these are unique up to order and isomorphism (Jordan–Hölder). The endomorphism ring of a simple object is a division ring. In representations of a finite group over $\mathbb C$ every object is a direct sum of simple ones, in finite abelian groups $\mathbb Z/4$ is not.
needs: abelian-category
lean: CategoryTheory.Simple
Grothendieck category | def | coherent-sheaves
An abelian category with all direct sums, exact filtered colimits and a generator, an object $G$ for which $\mathrm{Hom}(G,-)$ is faithful. It then has all limits, and each object has only a set of subobjects. Modules over a ring, sheaves of abelian groups on a site and quasi-coherent sheaves on a scheme are examples. Infinite products need not be exact, for instance for sheaves on $\mathbb R$.
needs: abelian-category filtered-colimit
lean: CategoryTheory.IsGrothendieckAbelian
Existence of enough injectives | thm | sheaf-cohomology injective-resolution
In a Grothendieck category every object embeds in an injective object, and the embedding can be chosen functorially (Grothendieck 1957). So right derived functors exist there, in particular the cohomology of sheaves of abelian groups. The dual statement fails: sheaves of abelian groups on $\mathbb R$ do not have enough projectives. Finitely generated abelian groups form an abelian category without nonzero injectives.
needs: grothendieck-category injective-object
lean: CategoryTheory.IsGrothendieckAbelian.enoughInjectives
Freyd–Mitchell embedding theorem | thm |
Every small abelian category has a fully faithful exact functor into the category of left modules over some ring. Statements about exactness, commutativity and existence of maps in finite diagrams may therefore be proved by choosing elements. The embedding need not preserve injective or projective objects or infinite products and sums.
needs: exact-functor equivalence-of-categories
lean: CategoryTheory.Abelian.freyd_mitchell
Gabriel–Popescu theorem | thm | noncommutative-algebraic-geometry
Let $\mathcal A$ be a Grothendieck category with generator $G$ and $R=\mathrm{End}(G)$. Then $\mathrm{Hom}(G,-)$ from $\mathcal A$ to right $R$-modules is fully faithful and has an exact left adjoint. Thus $\mathcal A$ is equivalent to a quotient of a module category by a Serre subcategory closed under direct sums.
needs: grothendieck-category reflective-subcategory serre-subcategory
lean: CategoryTheory.IsGrothendieckAbelian.GabrielPopescu.full, CategoryTheory.IsGrothendieckAbelian.GabrielPopescu.preservesFiniteLimits
Serre subcategory | def | verdier-quotient
A nonempty full subcategory $\mathcal S$ of an abelian category $\mathcal A$ such that in $0\to A\to B\to C\to0$ the object $B$ lies in $\mathcal S$ iff $A$ and $C$ do. Inverting the maps with kernel and cokernel in $\mathcal S$ gives an abelian category $\mathcal A/\mathcal S$ and an exact functor $\mathcal A\to\mathcal A/\mathcal S$ whose kernel is $\mathcal S$. For torsion groups in abelian groups the quotient is $\mathbb Q$-vector spaces.
needs: abelian-category localisation-of-a-category
lean: CategoryTheory.ObjectProperty.IsSerreClass
Exact category | def | q-construction
An additive category with a class of pairs $A\rightarrowtail B\twoheadrightarrow C$, each a kernel and cokernel of the other, satisfying Quillen's axioms: identities are admissible, admissible monos and epis are closed under composition, and are stable under pushout and pullback respectively. A full subcategory of an abelian category closed under extensions is an example, and every small exact category arises so. Vector bundles and finitely generated projective modules are the main cases.
needs: additive-category pullback-and-pushout exact-sequence
Torsion pair | def | t-structure
Full subcategories $(\mathcal T,\mathcal F)$ of an abelian category such that $\mathcal T$ consists of all $X$ with $\mathrm{Hom}(X,F)=0$ for $F\in\mathcal F$, and $\mathcal F$ of all $Y$ with $\mathrm{Hom}(T,Y)=0$ for $T\in\mathcal T$. In modules every $X$ then has a unique submodule $tX\in\mathcal T$ with $X/tX\in\mathcal F$. Torsion and torsion-free abelian groups are the standard example. Tilting at a torsion pair gives a new t-structure (Happel–Reiten–Smalø).
needs: abelian-category
lean: CategoryTheory.Abelian.TorsionTheory

## derived-categories
Derived category | def |
$D(\mathcal A)$ is the localisation of the category of complexes over an abelian category $\mathcal A$ at the quasi-isomorphisms; it is also obtained from complexes modulo homotopy by a calculus of fractions. For objects of $\mathcal A$ one has $\mathrm{Hom}_{D(\mathcal A)}(A,B[n])=\mathrm{Ext}^n(A,B)$. $D^b(\mathcal A)$ is the full subcategory of complexes with bounded cohomology. Over $\mathbb Z$, or in any hereditary category, a bounded complex is isomorphic to the sum of its shifted cohomologies.
needs: quasi-isomorphism localisation-of-a-category ext-functor
lean: DerivedCategory
Total derived functor | def | derived-functor
For a left exact $F:\mathcal A\to\mathcal B$ and enough injectives in $\mathcal A$, the functor $RF:D^+(\mathcal A)\to D^+(\mathcal B)$ given by $F(I^\bullet)$ for a quasi-isomorphism $A\to I^\bullet$ into a bounded below complex of injectives. Its cohomology is $R^nF$. If $F$ maps injectives to $G$-acyclic objects, then $R(G\circ F)\cong RG\circ RF$. The left derived functor $LF$ is dual.
needs: derived-category injective-resolution exact-functor
lean: CategoryTheory.Functor.totalRightDerived
K-injective complex | def |
A complex $I$ such that $\mathrm{Hom}(A,I)$ is an exact complex for each exact complex $A$. Then maps into $I$ in the derived category are homotopy classes of maps. Bounded below complexes of injectives are K-injective; the exact complex $\cdots\xrightarrow2\mathbb Z/4\xrightarrow2\mathbb Z/4\xrightarrow2\cdots$ of injective $\mathbb Z/4$-modules is not. Every complex over a Grothendieck category is quasi-isomorphic to a K-injective one, which defines unbounded derived functors (Spaltenstein, for modules and sheaves).
needs: derived-category injective-object chain-homotopy
lean: CochainComplex.IsKInjective
Verdier quotient | def | serre-subcategory
For a triangulated subcategory $\mathcal N\subset\mathcal T$ the localisation $\mathcal T/\mathcal N$ at the maps whose cone lies in $\mathcal N$. It is triangulated, and the objects sent to $0$ are the direct summands of objects of $\mathcal N$. The derived category is the quotient of complexes modulo homotopy by the exact ones. For a noetherian ring $D^b(\mathrm{mod}\,R)/\mathrm{Perf}(R)$ is the singularity category, zero for regular $R$ of finite dimension.
needs: triangulated-category localisation-of-a-category
Perfect complex | def | grothendieck-riemann-roch-theorem
A complex of $R$-modules quasi-isomorphic to a bounded complex of finitely generated projective modules. In $D(R)$ these are exactly the objects $P$ for which $\mathrm{Hom}(P,-)$ commutes with direct sums. A finitely generated module over a commutative noetherian ring is perfect iff it has finite projective dimension. On a scheme one requires the condition locally.
needs: derived-category projective-module
Compactly generated triangulated category | def | stable-homotopy-theory
A triangulated category with all direct sums and a set of compact objects $C$, those for which $\mathrm{Hom}(C,-)$ commutes with direct sums, such that $\mathrm{Hom}(C[n],X)=0$ for all these $C$ and all $n$ implies $X=0$. $D(R)$ is generated by $R$, the stable homotopy category by $\mathbb S$, and $D_{qc}(X)$ for a quasi-compact quasi-separated scheme by one perfect complex (Bondal–Van den Bergh).
needs: triangulated-category
Brown representability for triangulated categories | thm | spectrum
Let $\mathcal T$ be a compactly generated triangulated category. A functor $H:\mathcal T^{op}\to\mathrm{Ab}$ that turns triangles into exact sequences and direct sums into products is representable (Neeman). Hence a triangulated functor from $\mathcal T$ that preserves direct sums has a right adjoint. Brown proved in 1962 the analogue for the homotopy category of pointed connected CW complexes.
needs: compactly-generated-triangulated-category universal-property
Semiorthogonal decomposition | def | exceptional-collection
Triangulated subcategories $\mathcal A_1,\dots,\mathcal A_n$ of $\mathcal T$ that together generate $\mathcal T$, with $\mathrm{Hom}(\mathcal A_j,\mathcal A_i)=0$ for $j>i$. One writes $\mathcal T=\langle\mathcal A_1,\dots,\mathcal A_n\rangle$; then $K_0(\mathcal T)=\bigoplus K_0(\mathcal A_i)$. For the blow-up of a smooth projective variety $X$ in a smooth centre $Z$ of codimension $c$, $D^b$ decomposes into $D^b(X)$ and $c-1$ copies of $D^b(Z)$ (Orlov).
needs: triangulated-category
Beilinson's theorem on projective space | thm | quiver-representations
$D^b(\mathrm{Coh}\,\mathbb P^n)$ over a field is generated by the exceptional collection $\mathcal O,\mathcal O(1),\dots,\mathcal O(n)$. Since $\mathrm{Ext}^i(\mathcal O(a),\mathcal O(b))=0$ for $i>0$ and $0\le a,b\le n$, it is equivalent to $D^b$ of finite-dimensional right modules over $\mathrm{End}(\bigoplus_{i=0}^n\mathcal O(i))$. The proof uses the Koszul resolution of the diagonal in $\mathbb P^n\times\mathbb P^n$ by sheaves $\mathcal O(-i)\boxtimes\Omega^i(i)$.
needs: derived-category exceptional-collection coherent-sheaves
Serre functor | def | serre-duality
An autoequivalence $S$ of a $k$-linear category with finite-dimensional Hom spaces and natural isomorphisms $\mathrm{Hom}(X,Y)\cong\mathrm{Hom}(Y,SX)^*$ (Bondal–Kapranov). It is unique up to isomorphism and commutes with all autoequivalences. For $D^b$ of a smooth projective variety of dimension $n$ it is $-\otimes\omega_X[n]$. A triangulated category is Calabi–Yau of dimension $n$ if $S\cong[n]$.
needs: derived-category equivalence-of-categories
Bondal–Orlov reconstruction theorem | thm | fourier-mukai-transform
Let $X$ be a smooth projective variety whose canonical bundle or its inverse is ample. If $D^b(X)\cong D^b(Y)$ for a smooth projective variety $Y$, then $X\cong Y$, and the group of autoequivalences is $\mathbb Z\times(\mathrm{Aut}(X)\ltimes\mathrm{Pic}(X))$, generated by shifts, automorphisms and twists by line bundles. For trivial canonical bundle this fails: an abelian variety and its dual have equivalent derived categories (Mukai).
needs: derived-category serre-functor ample-line-bundle canonical-bundle
Rickard's theorem | thm | morita-equivalence
For rings $R,S$ one has $D(R)\cong D(S)$ as triangulated categories iff there is a tilting complex over $R$ with endomorphism ring $S$: a perfect complex $T$ with $\mathrm{Hom}(T,T[n])=0$ for $n\ne0$ that generates $\mathrm{Perf}(R)$ under shifts, cones and direct summands. Derived equivalent rings have isomorphic centres and $K$-groups.
needs: perfect-complex triangulated-category

## dg-categories
Differential graded algebra | def | de-rham-theorem
A graded algebra $A$ with a differential of degree $1$, $d^2=0$, satisfying $d(ab)=(da)b+(-1)^{|a|}a\,db$. Its cohomology is a graded algebra. Examples are the differential forms on a manifold, singular cochains with the cup product and the endomorphisms of a complex. Two are quasi-isomorphic if connected by a zigzag of homomorphisms inducing isomorphisms on cohomology.
needs: chain-complex
Differential graded category | def | enriched-category
A category whose Hom sets are complexes over a commutative ring $k$, with composition a chain map $\mathrm{Hom}(Y,Z)\otimes\mathrm{Hom}(X,Y)\to\mathrm{Hom}(X,Z)$. Taking $H^0$ of the Hom complexes gives the homotopy category $H^0(\mathcal C)$. A DG functor is a quasi-equivalence if it is a quasi-isomorphism on Hom complexes and an equivalence on $H^0$. With one object it is a differential graded algebra.
needs: differential-graded-algebra quasi-isomorphism
Pretriangulated DG category | def | stable-infinity-category
A DG category $\mathcal C$ whose image in its DG modules is closed under shifts and mapping cones up to homotopy equivalence. Then $H^0(\mathcal C)$ is triangulated, with triangles given by cones, and a square commuting up to a chosen homotopy induces a map of cones. Every DG category generates one, the category of twisted complexes (Bondal–Kapranov).
needs: differential-graded-category triangulated-category mapping-cone
Enhancement of a triangulated category | def | stable-infinity-category
A pretriangulated DG category $\mathcal C$ with an equivalence $H^0(\mathcal C)\cong\mathcal T$. Derived categories of Grothendieck categories have one, unique up to quasi-equivalence (Lunts–Orlov with hypotheses; Canonaco–Neeman–Stellari in general). The finitely generated free $\mathbb Z/4$-modules with $[1]=\mathrm{id}$ form a triangulated category without any enhancement (Muro–Schwede–Strickland).
needs: pretriangulated-dg-category
A-infinity category | def | fukaya-category
Objects, graded spaces $\mathrm{Hom}(X,Y)$ and operations $m_n:\mathrm{Hom}(X_{n-1},X_n)\otimes\cdots\otimes\mathrm{Hom}(X_0,X_1)\to\mathrm{Hom}(X_0,X_n)$ of degree $2-n$, $n\ge1$, satisfying the relations of an A-infinity algebra. DG categories are those with $m_n=0$ for $n\ge3$. Over a field every A-infinity category with units is quasi-equivalent to a DG category, via the Yoneda embedding.
needs: a-infinity-algebra
Kadeishvili's theorem | thm | massey-product
Let $A$ be an A-infinity algebra over a field, for instance a DG algebra. Then $H^*(A)$ has an A-infinity structure with $m_1=0$ and $m_2$ the induced product, and an A-infinity quasi-isomorphism $H^*(A)\to A$ lifting the identity of cohomology. The structure is unique up to A-infinity isomorphism. $A$ is formal if one can take $m_n=0$ for $n\ge3$.
needs: a-infinity-algebra differential-graded-algebra
Derived Morita theory | thm | morita-equivalence
A triangulated category that has direct sums, a DG enhancement and a compact generator $G$ is equivalent to $D(A)$ for the DG algebra $A$ of derived endomorphisms of $G$ (Keller). For DG categories over $k$, the direct sum preserving functors from $D(\mathcal A)$ to $D(\mathcal B)$ that lift to enhancements are the derived tensor products with $\mathcal A$-$\mathcal B$-bimodules (Toën).
needs: enhancement-of-a-triangulated-category compactly-generated-triangulated-category
Smooth and proper DG category | def | hochschild-homology
A DG category $\mathcal C$ over a field $k$ is proper if all $\bigoplus_nH^n\mathrm{Hom}(X,Y)$ are finite-dimensional and $\mathrm{Perf}(\mathcal C)$ has one generator, and smooth if the diagonal bimodule $\mathcal C$ is a perfect $\mathcal C$-$\mathcal C$-bimodule. For a separated scheme $X$ of finite type over a perfect field, $\mathrm{Perf}(X)$ has these properties iff $X$ is smooth and proper. Kontsevich's noncommutative motives are built from such categories.
needs: differential-graded-category perfect-complex

## group-cohomology
Cochain complex of a group | def | hochschild-complex
$C^n(G,M)$ is the group of functions $G^n\to M$, with $(d\varphi)(g_1,\dots,g_{n+1})=g_1\varphi(g_2,\dots,g_{n+1})+\sum_{i=1}^n(-1)^i\varphi(\dots,g_ig_{i+1},\dots)+(-1)^{n+1}\varphi(g_1,\dots,g_n)$. Its cohomology is $H^n(G,M)=\mathrm{Ext}^n_{\mathbb Z[G]}(\mathbb Z,M)$, since the complex comes from the bar resolution of $\mathbb Z$. $H^0(G,M)=M^G$. For finite $G$ and $n\ge1$ the groups are killed by $|G|$.
needs: group-ring ext-functor chain-complex
lean: groupCohomology.inhomogeneousCochains, groupCohomology
Crossed homomorphism | def | hilberts-theorem-90
A map $f:G\to M$ with $f(gh)=f(g)+g f(h)$. The principal ones are $g\mapsto gm-m$, and $H^1(G,M)$ is the quotient; for trivial action it is $\mathrm{Hom}(G,M)$. Crossed homomorphisms correspond to the complements of $M$ in $M\rtimes G$, principal ones to conjugation by $M$, so $H^1$ counts complements up to conjugacy.
needs: cochain-complex-of-a-group semidirect-product
lean: groupCohomology.cocycles₁, groupCohomology.H1
Classification of group extensions | thm | schur-multiplier extension-of-modules
Let $A$ be a $G$-module. Exact sequences $1\to A\to E\to G\to1$ in which conjugation in $E$ induces the given action correspond, up to isomorphisms of $E$ over $G$ and under $A$, to $H^2(G,A)$: a section $s$ gives the cocycle $s(g)s(h)s(gh)^{-1}$. The class is zero iff the sequence splits. $H^2(G,A)=0$ if $G$ and $A$ are finite of coprime order (Schur–Zassenhaus, abelian case).
needs: cochain-complex-of-a-group normal-subgroup
Cohomology of a finite cyclic group | thm | class-field-theory
Let $G$ be cyclic of order $m$ with generator $\sigma$, and $N=\sum_{i<m}\sigma^i$. For $k\ge1$ one has $H^{2k}(G,M)=M^G/NM$ and $H^{2k-1}(G,M)=\ker(N)/(\sigma-1)M$, because $\mathbb Z$ has a free resolution of period 2 with maps $\sigma-1$ and $N$. In particular $H^{2k}(G,\mathbb Z)=\mathbb Z/m$ and $H^{2k-1}(G,\mathbb Z)=0$.
needs: cochain-complex-of-a-group projective-resolution
lean: Rep.FiniteCyclicGroup.groupCohomologyIsoEven, Rep.FiniteCyclicGroup.groupCohomologyIsoOdd
Tate cohomology | def | class-field-theory
For finite $G$ and the norm $N=\sum_gg$ the groups $\hat H^n(G,M)$, $n\in\mathbb Z$: $H^n(G,M)$ for $n\ge1$, $M^G/NM$ for $n=0$, $\ker(N)/\langle gm-m\rangle$ for $n=-1$ and $H_{-n-1}(G,M)$ for $n\le-2$. A short exact sequence of modules gives a long exact sequence infinite in both directions. $\hat H^*(G,\mathbb Z)$ is periodic iff every abelian subgroup of $G$ is cyclic (Artin–Tate).
needs: cochain-complex-of-a-group
lean: tateCohomology
Shapiro's lemma | thm |
For a subgroup $H\le G$ and an $H$-module $M$ one has $H^n(G,\mathrm{Coind}_H^GM)\cong H^n(H,M)$ with $\mathrm{Coind}_H^GM=\mathrm{Hom}_{\mathbb Z[H]}(\mathbb Z[G],M)$, and in homology $H_n(G,\mathbb Z[G]\otimes_{\mathbb Z[H]}M)\cong H_n(H,M)$. For $H=1$ it follows that coinduced modules are acyclic. If $H$ has finite index, both modules agree.
needs: cochain-complex-of-a-group induced-representation
lean: groupCohomology.coindIso
Restriction and corestriction | def | transfer-map
For $H\le G$ the restriction $H^n(G,M)\to H^n(H,M)$, and for finite index the corestriction $H^n(H,M)\to H^n(G,M)$, in degree $0$ given by $m\mapsto\sum_{g\in G/H}gm$. The composite $\mathrm{cor}\circ\mathrm{res}$ is multiplication by $[G:H]$. Hence, for finite $G$ and a Sylow $p$-subgroup $P$, restriction embeds the $p$-primary part of $H^n(G,M)$, $n\ge1$, in $H^n(P,M)$.
needs: cochain-complex-of-a-group sylow-theorems
Cohomological dimension of a group | def | geometric-group-theory
$\mathrm{cd}(G)$ is the least $n$ with $H^i(G,M)=0$ for all $i>n$ and all $M$, equivalently the projective dimension of $\mathbb Z$ over $\mathbb Z[G]$. It is infinite if $G$ has torsion. If $BG$ is a CW complex of dimension $n$, then $\mathrm{cd}(G)\le n$; conversely one of dimension $\max(\mathrm{cd}(G),3)$ exists (Eilenberg–Ganea). Whether $\mathrm{cd}(G)=2$ gives a two-dimensional $BG$ is open.
needs: cochain-complex-of-a-group classifying-space-of-a-group projective-and-global-dimension
Stallings–Swan theorem | thm | bass-serre-theory
A group has cohomological dimension at most $1$ iff it is free. Stallings proved it for finitely generated groups in 1968, using his theorem on groups with more than one end, and Swan in general in 1969. Consequently a torsion-free group with a free subgroup of finite index is free, since such a subgroup has the same cohomological dimension (Serre).
needs: cohomological-dimension-of-a-group free-group
Evens–Venkov theorem | thm |
Let $G$ be a finite group, $k$ a commutative noetherian ring and $M$ a $k[G]$-module finitely generated over $k$. Then $H^*(G,k)$ is a finitely generated $k$-algebra and $H^*(G,M)$ a finitely generated module over it. Restriction to a subgroup $H$ makes $H^*(H,k)$ a finitely generated module over $H^*(G,k)$. For $(\mathbb Z/2)^r$ and $k=\mathbb F_2$ the ring is $\mathbb F_2[x_1,\dots,x_r]$ with $|x_i|=1$.
needs: cochain-complex-of-a-group noetherian-ring cup-product
Quillen's stratification theorem | thm | modular-representation-theory
For a finite group $G$ and a field $k$ of characteristic $p$ the restrictions $H^*(G,k)\to\lim_EH^*(E,k)$, over elementary abelian $p$-subgroups $E$ with inclusions and conjugations, have nilpotent kernel, and a $p^n$-th power of each element of the limit lies in the image. Hence the Krull dimension of $H^*(G,k)$ is the largest $r$ with $(\mathbb Z/p)^r\le G$.
needs: evens-venkov-theorem restriction-and-corestriction krull-dimension

## sheaf-theory
Sheaf | def |
A presheaf $\mathcal F$ on a topological space such that for every open cover $U=\bigcup U_i$ and sections $s_i\in\mathcal F(U_i)$ that agree on all $U_i\cap U_j$ there is exactly one $s\in\mathcal F(U)$ with $s|_{U_i}=s_i$. Continuous, smooth or holomorphic functions form sheaves. Bounded functions on $\mathbb R$ form a presheaf that is not a sheaf. Sheaves of abelian groups on $X$ form an abelian category.
needs: presheaf topological-space
lean: TopCat.Sheaf, TopCat.Presheaf.IsSheaf
Stalk | def | localisation
$\mathcal F_x=\varinjlim_{U\ni x}\mathcal F(U)$, the germs of sections at $x$. A map of sheaves is an isomorphism iff it is one on all stalks, and a sequence of sheaves of abelian groups is exact iff it is exact on stalks. For holomorphic functions on $\mathbb C$ the stalk is the ring of convergent power series. Stalks of a sheaf can be isomorphic without the sheaves being so, as for the Möbius bundle and the trivial line bundle.
needs: sheaf filtered-colimit
lean: TopCat.Presheaf.stalk
Sheafification | def | reflective-subcategory
The left adjoint $\mathcal F\mapsto\mathcal F^{\mathrm{sh}}$ of the inclusion of sheaves in presheaves. Its sections over $U$ are the families $(s_x\in\mathcal F_x)_{x\in U}$ that are locally given by sections of $\mathcal F$. It preserves stalks and is exact. Cokernels and tensor products of sheaves are computed as presheaves and then sheafified; constant presheaves give the sheaves of locally constant functions.
needs: stalk adjoint-functors
lean: CategoryTheory.presheafToSheaf, TopCat.Presheaf.sheafify
Direct and inverse image | def | six-operations
For continuous $f:X\to Y$ the direct image is $f_*\mathcal F(V)=\mathcal F(f^{-1}V)$, and $f^{-1}$ is its left adjoint, with $(f^{-1}\mathcal G)_x=\mathcal G_{f(x)}$. $f^{-1}$ is exact and $f_*$ left exact. For a map to a point $f_*$ is the functor of global sections, for the inclusion of a point it gives skyscraper sheaves.
needs: sheafification
lean: TopCat.Sheaf.pushforward, TopCat.Sheaf.pullback
Sheaf cohomology | def | cech-cohomology
$H^i(X,\mathcal F)$, the right derived functors of $\Gamma(X,-)$ on sheaves of abelian groups. $0\to\mathcal F'\to\mathcal F\to\mathcal F''\to0$ gives a long exact sequence, so $H^1(X,\mathcal F')$ contains the obstruction to lifting sections of $\mathcal F''$. On a noetherian space of dimension $n$ it vanishes for $i>n$ (Grothendieck). For constant sheaves on locally contractible spaces it is singular cohomology.
needs: sheaf derived-functor
lean: CategoryTheory.Sheaf.H
Étalé space | def | covering-space
For a sheaf $\mathcal F$ on $X$ the space $E=\bigsqcup_x\mathcal F_x$ with the topology generated by the sets $\{s_x:x\in U\}$ for $s\in\mathcal F(U)$. The projection $E\to X$ is a local homeomorphism and $\mathcal F(U)$ is the set of its continuous sections over $U$. This is an equivalence between sheaves of sets on $X$ and local homeomorphisms to $X$; locally constant sheaves correspond to covering spaces. $E$ need not be Hausdorff.
needs: stalk equivalence-of-categories
lean: TopCat.Presheaf.EtaleSpace
Flasque sheaf | def | partition-of-unity
A sheaf for which $\mathcal F(X)\to\mathcal F(U)$ is surjective for every open $U$. Flasque sheaves have no higher cohomology, and every sheaf embeds in one, the sheaf of all families of germs (Godement). On paracompact Hausdorff spaces the same vanishing holds for soft sheaves, whose sections over closed subsets extend; modules over the smooth functions of a manifold are soft.
needs: sheaf-cohomology
lean: TopCat.Sheaf.IsFlasque
Ringed space | def | scheme-theory smooth-manifolds
A space $X$ with a sheaf of rings $\mathcal O_X$; it is locally ringed if all stalks are local rings. A morphism is a continuous $f$ with a homomorphism $\mathcal O_Y\to f_*\mathcal O_X$, for locally ringed spaces one that is local on stalks. Schemes, smooth manifolds and complex spaces are the locally ringed spaces that are locally isomorphic to given models.
needs: stalk direct-and-inverse-image
lean: AlgebraicGeometry.RingedSpace, AlgebraicGeometry.LocallyRingedSpace
Torsor under a sheaf of groups | def | gerbe galois-cohomology
For a sheaf of groups $G$ on $X$ a sheaf $P$ with a $G$-action such that $X$ is covered by open $U$ with $P|_U\cong G|_U$ as $G$-sheaves. It is trivial iff it has a global section. Isomorphism classes form the pointed set $H^1(X,G)$, for abelian $G$ the sheaf cohomology group. For $G=GL_n(\mathcal O_X)$ they are the locally free sheaves of rank $n$.
needs: sheaf group-action
Leray spectral sequence | thm | leray-serre-spectral-sequence
For a continuous map $f:X\to Y$ and a sheaf $\mathcal F$ of abelian groups on $X$ one has $E_2^{p,q}=H^p(Y,R^qf_*\mathcal F)\Rightarrow H^{p+q}(X,\mathcal F)$, where $R^qf_*\mathcal F$ is the sheaf associated with $V\mapsto H^q(f^{-1}V,\mathcal F)$. For smooth projective morphisms of complex varieties and $\mathcal F=\mathbb Q$ it degenerates at $E_2$ (Deligne).
needs: sheaf-cohomology direct-and-inverse-image grothendieck-spectral-sequence
Proper base change theorem | thm | etale-cohomology
For a continuous map $f:X\to Y$ of locally compact Hausdorff spaces let $f_!\mathcal F\subset f_*\mathcal F$ consist, over $V\subset Y$, of the sections whose support is proper over $V$. Then $(R^if_!\mathcal F)_y\cong H^i_c(f^{-1}(y),\mathcal F)$, and $g^{-1}Rf_!\cong Rf'_!g'^{-1}$ for the pullback $f'$ of $f$ along $g$, with $g'$ the other projection. If $f$ is proper, $f_!=f_*$.
needs: direct-and-inverse-image sheaf-cohomology total-derived-functor
Leray's theorem on acyclic covers | thm | leray-spectral-sequence
Let $\mathcal U$ be an open cover of $X$ and $\mathcal F$ a sheaf of abelian groups with $H^q(U_{i_0}\cap\cdots\cap U_{i_p},\mathcal F)=0$ for all $q>0$ and all finite intersections of members. Then $\check H^p(\mathcal U,\mathcal F)\cong H^p(X,\mathcal F)$ for all $p$. It applies to affine covers of separated schemes with quasi-coherent sheaves, and to covers of manifolds with contractible intersections and constant sheaves, where it gives the cohomology of the nerve.
needs: cech-cohomology sheaf-cohomology

## topos-theory
Sheaf on a site | def | etale-cohomology
A site is a category with a Grothendieck topology. A presheaf $F$ on it is a sheaf if for each covering $\{U_i\to U\}$ the set $F(U)$ is the equaliser of $\prod_iF(U_i)\rightrightarrows\prod_{i,j}F(U_i\times_UU_j)$, assuming the fibre products exist. For small sites the inclusion of sheaves in presheaves has a left adjoint that preserves finite limits.
needs: grothendieck-topology presheaf limit-and-colimit
lean: CategoryTheory.Sheaf, CategoryTheory.Presheaf.IsSheaf
Grothendieck topos | def |
A category equivalent to the category of sheaves of sets on a small site. Different sites can give the same topos: sheaves on a space can be described on any basis of open sets. Examples are $\mathrm{Set}$, presheaves on a small category, sets with an action of a group and the étale topos of a scheme. It is complete, cocomplete and cartesian closed.
needs: sheaf-on-a-site equivalence-of-categories
Giraud's theorem | thm |
A category is a Grothendieck topos iff it is locally small, has finite limits and a small generating set, all small coproducts, which are disjoint and stable under pullback, and every equivalence relation is the kernel pair of its quotient, with quotients stable under pullback. Equivalently it is a reflective subcategory of presheaves on a small category whose reflector preserves finite limits.
needs: grothendieck-topos pullback-and-pushout reflective-subcategory
Elementary topos | def | categorical-logic
A category with finite limits that is cartesian closed and has a subobject classifier (Lawvere, Tierney). Finite colimits then exist, and each slice is again an elementary topos. Grothendieck toposes are examples; finite sets form one that is not a Grothendieck topos. Its internal logic is intuitionistic higher-order logic, which is classical iff $\Omega\cong1\sqcup1$ via true and false.
needs: cartesian-closed-category subobject-classifier
Geometric morphism | def |
A morphism of toposes $f:\mathcal E\to\mathcal F$ is an adjunction $f^*\dashv f_*$ with $f_*:\mathcal E\to\mathcal F$ and $f^*$ preserving finite limits. A continuous map $X\to Y$ gives one between the categories of sheaves, and for sober $Y$ all arise in this way, up to isomorphism. For a Grothendieck topos there is, up to isomorphism, exactly one to $\mathrm{Set}$, with $f_*$ the global sections.
needs: elementary-topos adjoint-functors direct-and-inverse-image
Point of a topos | def | stalk
A geometric morphism $\mathrm{Set}\to\mathcal E$, whose inverse image generalises the stalk functor. For sheaves on a sober space these are the points of the space, for presheaves on $\mathcal C$ the filtered colimits of representable functors in $[\mathcal C,\mathrm{Set}]$. A topos has enough points if these detect isomorphisms. Sheaves on a complete atomless Boolean algebra form a nontrivial topos without points.
needs: geometric-morphism
lean: CategoryTheory.GrothendieckTopology.Point
Deligne's completeness theorem | thm | godels-completeness-theorem
A coherent topos, that is, sheaves on a small site with finite limits in which every covering has a finite subcovering, has enough points. For classifying toposes this is the completeness theorem for coherent theories: a coherent sequent true in all models in sets is provable. It applies to the étale topos of a quasi-compact quasi-separated scheme.
needs: point-of-a-topos sheaf-on-a-site
Lawvere–Tierney topology | def | grothendieck-topology
A map $j:\Omega\to\Omega$ in an elementary topos with $j\circ\mathrm{true}=\mathrm{true}$, $j\circ j=j$ and $j\circ\wedge=\wedge\circ(j\times j)$. It defines dense subobjects and a subtopos of $j$-sheaves with a sheafification that preserves finite limits. On presheaves over $\mathcal C$ these correspond to the Grothendieck topologies on $\mathcal C$. For $j=\neg\neg$ the sheaves form a Boolean topos, used in the sheaf version of forcing.
needs: elementary-topos
Locale | def | heyting-algebra
A frame is a complete lattice with $a\wedge\bigvee b_i=\bigvee(a\wedge b_i)$; homomorphisms preserve finite meets and all joins. Locales are the objects of the opposite category. The open sets of a space form a frame, and sober spaces embed fully faithfully in locales. There are nontrivial locales without points, and products of locales can differ from those of spaces. Tychonoff's theorem for locales holds without the axiom of choice (Johnstone).
needs: lattice-order category
lean: Locale, Order.Frame
Fibred category | def | descent algebraic-stacks
A functor $p:\mathcal F\to\mathcal C$ such that every $f:U\to p(y)$ lifts to a cartesian morphism $x\to y$, one with $p(x)=U$ through which every morphism $z\to y$ over a composite $p(z)\to U\to p(y)$ factors uniquely over $p(z)\to U$. Choosing lifts gives pullback functors between fibres and an equivalence with pseudofunctors $\mathcal C^{op}\to\mathrm{Cat}$ (Grothendieck). Quasi-coherent sheaves over varying schemes form one; a stack is one satisfying descent.
needs: functor pseudofunctor
lean: CategoryTheory.Functor.IsFibered
Diaconescu's theorem on flat functors | thm | torsor-under-a-sheaf-of-groups
For a small category $\mathcal C$ and a Grothendieck topos $\mathcal E$ the geometric morphisms $\mathcal E\to[\mathcal C^{op},\mathrm{Set}]$ are equivalent to the flat functors $\mathcal C\to\mathcal E$, via $f\mapsto f^*\circ y$ with $y$ the Yoneda embedding. If $\mathcal C$ has finite limits, flat means preserving them. Morphisms to sheaves on a site correspond to flat functors that map coverings to jointly epimorphic families. For a group $G$ as a category they are the $G$-torsors in $\mathcal E$.
needs: geometric-morphism grothendieck-topos yoneda-lemma
Existence of classifying toposes | thm | diaconescus-theorem-on-flat-functors
Every geometric theory $\mathbb T$ has a classifying topos (Joyal, Makkai–Reyes): sheaves on the syntactic category, whose objects are geometric formulas and whose morphisms are provably functional relations, for the topology in which coverings are the provably jointly surjective families. It contains a universal model, in which a geometric sequent holds iff it is provable in $\mathbb T$. Conversely every Grothendieck topos classifies some geometric theory.
needs: classifying-topos geometric-theory sheaf-on-a-site

## categorical-logic
Cartesian closed category | def | lambda-calculus curry-howard-correspondence
A category with finite products in which each $-\times B$ has a right adjoint $C\mapsto C^B$. Sets, small categories and presheaves are examples; topological spaces are not, compactly generated ones are. The free one on a set of objects is given by simply typed $\lambda$-terms modulo $\beta\eta$ (Lambek). If some $A\to B^A$ is surjective on points $1\to A$, every $B\to B$ has a fixed point (Lawvere), which contains Cantor's diagonal argument.
needs: adjoint-functors limit-and-colimit
Curry–Howard–Lambek correspondence | thm | curry-howard-correspondence
Simply typed $\lambda$-calculi with product and unit types, with $\beta\eta$-equality and possibly further constants and equations, are equivalent as a category to small cartesian closed categories with functors preserving the structure (Lambek). A calculus is sent to the category of its types and terms modulo equality, a category to its internal language. Under the reading of types as propositions, morphisms $A\to B$ are proofs of $B$ from $A$ up to normalisation.
needs: cartesian-closed-category lambda-calculus
Locally cartesian closed category | def | dependent-type
A category with a terminal object all of whose slices $\mathcal C/X$ are cartesian closed; equivalently it has finite limits and each pullback functor $f^*:\mathcal C/Y\to\mathcal C/X$ has a right adjoint $\Pi_f$. Such categories model extensional dependent type theory, with $\Sigma_f\dashv f^*\dashv\Pi_f$ interpreting sums and products (Seely; Hofmann for coherence). Every topos is one; the category of small categories is not.
needs: cartesian-closed-category comma-category pullback-and-pushout
Quantifiers as adjoints | def |
For $f:X\to Y$ the inverse image $f^{-1}$ of subsets has a left adjoint $\exists_f$ and a right adjoint $\forall_f$: $\exists_f(S)\subseteq T$ iff $S\subseteq f^{-1}T$, and $f^{-1}T\subseteq S$ iff $T\subseteq\forall_f(S)$. For a projection these are the usual quantifiers. The same adjoints exist for subobjects in any topos, and commute with pullback (Beck–Chevalley condition), which expresses the compatibility with substitution.
needs: adjoint-functors pullback-and-pushout
Hyperdoctrine | def |
A category $\mathcal C$ with finite products and a functor $P:\mathcal C^{op}\to\mathrm{HeytAlg}$ whose maps $P(f)$ have left and right adjoints as maps of posets, satisfying the Beck–Chevalley condition (Lawvere). Objects are contexts and $P(X)$ the formulas in context $X$; this gives sound and complete semantics for intuitionistic first-order logic. Subobjects in a topos and subsets with values in a complete Heyting algebra are examples.
needs: quantifiers-as-adjoints heyting-algebra
Kripke–Joyal semantics | def | kripke-semantics forcing
Interpretation of formulas in a topos of sheaves by a relation $U\Vdash\varphi$ on objects of the site. $U\Vdash\varphi\vee\psi$ and $U\Vdash\exists x\,\varphi(x)$ hold if they hold on the members of a covering of $U$, with local witnesses; $U\Vdash\varphi\Rightarrow\psi$ and $\forall$ quantify over all $V\to U$. In sheaves on $X$ the Dedekind real numbers are the continuous real functions.
needs: grothendieck-topos quantifiers-as-adjoints
Geometric theory | def | infinitary-combinatorics
A theory axiomatised by sequents $\varphi\vdash_{\vec x}\psi$ with $\varphi,\psi$ built from atomic formulas by finite $\wedge$, arbitrary $\bigvee$ and $\exists$. Inverse images of geometric morphisms preserve its models. It is coherent if only finite disjunctions occur. Groups, local rings and fields, with $x=0$ or $x$ invertible, are examples. A geometric sequent provable classically from geometric axioms is provable intuitionistically (Barr).
needs: geometric-morphism
Natural numbers object | def | peano-arithmetic
In a category with a terminal object a diagram $1\xrightarrow0N\xrightarrow sN$ such that for each $1\xrightarrow aX\xrightarrow fX$ there is a unique $h:N\to X$ with $h0=a$ and $hs=fh$. If the category is cartesian closed, all primitive recursive functions are defined on $N$. In sheaves on a space it is the constant sheaf $\mathbb N$. The topos of finite sets has none.
needs: universal-property initial-algebra
Conceptual completeness | thm |
Let $F:\mathcal S\to\mathcal T$ be a coherent functor between small pretoposes, the coherent categories with finite disjoint sums and quotients. If composition with $F$ is an equivalence between the categories of models of $\mathcal T$ and $\mathcal S$ in sets, then $F$ is an equivalence (Makkai–Reyes). Thus a coherent theory cannot be extended by new sorts or relations without changing its category of models, except by definable ones.
needs: geometric-theory equivalence-of-categories compactness-theorem
Lawvere's functorial semantics | thm | finitary-monad
For a Lawvere theory $T$ the category $\mathrm{Mod}(T)$ of product preserving functors $T\to\mathrm{Set}$ is monadic over $\mathrm{Set}$, and $T^{op}$ is equivalent to its full subcategory of finitely generated free models. Morphisms of theories $S\to T$ correspond to functors $\mathrm{Mod}(T)\to\mathrm{Mod}(S)$ commuting with the forgetful functors to $\mathrm{Set}$, and each of these has a left adjoint (Lawvere 1963), such as the universal enveloping algebra.
needs: lawvere-theory algebra-over-a-monad

## monoidal-categories
Monoidal category | def | string-diagram
A category with a functor $\otimes:\mathcal C\times\mathcal C\to\mathcal C$, a unit object $\mathbf1$ and natural isomorphisms $(X\otimes Y)\otimes Z\cong X\otimes(Y\otimes Z)$, $\mathbf1\otimes X\cong X\cong X\otimes\mathbf1$ satisfying the pentagon and triangle axioms. Examples are vector spaces with $\otimes$, any category with finite products, and endofunctors of a category with composition. It is strict if these isomorphisms are identities.
needs: natural-transformation
lean: CategoryTheory.MonoidalCategory
Mac Lane's coherence theorem | thm | associahedron
In a monoidal category every diagram built formally from associativity and unit isomorphisms, their inverses, identities and $\otimes$ commutes. Equivalently, every monoidal category is monoidally equivalent to a strict one. The pentagon and the triangle are thus sufficient axioms. Associativity isomorphisms cannot in general be made identities on the given objects: on a skeleton of the category of sets the canonical associativity of $\times$ is not the identity for any choice of products (Isbell).
needs: monoidal-category monoidal-functor
lean: CategoryTheory.FreeMonoidalCategory.subsingleton_hom
Monoidal functor | def |
A functor $F$ between monoidal categories with natural maps $FX\otimes FY\to F(X\otimes Y)$ and $\mathbf1\to F\mathbf1$ compatible with associativity and units. It is lax in general and strong if these are isomorphisms. Lax monoidal functors map monoid objects to monoid objects. Singular chains and homology with coefficients in a commutative ring are lax; over a field homology of spaces, with values in graded vector spaces, is strong.
needs: monoidal-category
lean: CategoryTheory.Functor.LaxMonoidal, CategoryTheory.Functor.Monoidal
Symmetric monoidal category | def | supergeometry
A braided monoidal category with $c_{Y,X}\circ c_{X,Y}=1$; the symmetric group $S_n$ then acts on $X^{\otimes n}$. Diagrams of formal isomorphisms commute if they induce the same permutation. A monoidal category can carry several symmetries: on $\mathbb Z/2$-graded vector spaces $x\otimes y\mapsto y\otimes x$ and $x\otimes y\mapsto(-1)^{|x||y|}y\otimes x$ give graded and super vector spaces.
needs: braided-monoidal-category
lean: CategoryTheory.SymmetricCategory
Monoid object | def | hopf-algebras
An object $M$ of a monoidal category with $\mu:M\otimes M\to M$ and $\eta:\mathbf1\to M$, associative and unital. In sets these are monoids, in abelian groups rings, in $k$-vector spaces $k$-algebras, in complexes differential graded algebras and in endofunctors monads. Commutativity $\mu c=\mu$ requires a braiding. A comonoid is a monoid in the opposite category; in a category with finite products each object is one in a unique way.
needs: monoidal-category monoid
lean: CategoryTheory.MonObj
Dual object | def | cobordism-hypothesis
A left dual of $X$ is an object $X^*$ with maps $\mathrm{ev}:X^*\otimes X\to\mathbf1$ and $\mathrm{coev}:\mathbf1\to X\otimes X^*$ such that $(1_X\otimes\mathrm{ev})(\mathrm{coev}\otimes1_X)=1_X$ and $(\mathrm{ev}\otimes1_{X^*})(1_{X^*}\otimes\mathrm{coev})=1_{X^*}$. It is unique up to unique isomorphism, and preserved by strong monoidal functors. In vector spaces exactly the finite-dimensional ones have duals, in $R$-modules the finitely generated projective ones. A category is rigid if all objects have left and right duals.
needs: monoidal-category
lean: CategoryTheory.ExactPairing, CategoryTheory.RigidCategory
Trace in a symmetric monoidal category | def | lefschetz-fixed-point-theorem euler-characteristic
For an endomorphism $f$ of an object $X$ with dual the composite $\mathbf1\to X\otimes X^*\xrightarrow{f\otimes1}X\otimes X^*\cong X^*\otimes X\to\mathbf1$, an element of $\mathrm{End}(\mathbf1)$. It satisfies $\mathrm{tr}(fg)=\mathrm{tr}(gf)$. $\mathrm{tr}(1_X)$ is the dimension of $X$: for super vector spaces $\dim V_0-\dim V_1$, for the suspension spectrum of a finite complex its Euler characteristic.
needs: dual-object symmetric-monoidal-category
Ribbon category | def | jones-polynomial modular-tensor-category
A rigid braided monoidal category with natural isomorphisms $\theta_X:X\to X$ satisfying $\theta_{X\otimes Y}=c_{Y,X}c_{X,Y}(\theta_X\otimes\theta_Y)$ and $\theta_{X^*}=(\theta_X)^*$. Framed links and tangles coloured by its objects have isotopy invariants (Reshetikhin–Turaev). Finite-dimensional representations of quantum groups form such categories, and the fundamental one of $U_q(\mathfrak{sl}_2)$ gives the Jones polynomial.
needs: dual-object braided-monoidal-category
Eckmann–Hilton argument | thm | homotopy-groups
Let a set have two binary operations with units, satisfying $(a*b)\cdot(c*d)=(a\cdot c)*(b\cdot d)$. Then the operations and their units coincide, and the operation is associative and commutative. Hence $\pi_n$ is abelian for $n\ge2$ and the endomorphisms of the unit of a monoidal category commute. In general a monoid object in monoids is a commutative monoid.
needs: monoid
lean: EckmannHilton.mul_comm
Tannaka–Krein duality | thm | tannakian-category affine-group-scheme peter-weyl-theorem
Let $G$ be a compact group and $F$ the forgetful functor from its finite-dimensional complex representations to vector spaces. The natural automorphisms of $F$ that are compatible with $\otimes$ and with complex conjugation form a compact group, to which $G$ maps isomorphically (Tannaka). Krein characterised the categories with such a functor that arise from compact groups. For an affine group scheme $G$ over a field $k$ one likewise has $G\cong\underline{\mathrm{Aut}}^\otimes(F)$.
needs: monoidal-functor group-representation compact-space

## enriched-categories
Enriched category | def | differential-graded-category
For a monoidal category $\mathcal V$ a $\mathcal V$-category has objects, for any two of them $\mathcal C(X,Y)\in\mathcal V$, and maps $\mathcal C(Y,Z)\otimes\mathcal C(X,Y)\to\mathcal C(X,Z)$ and $\mathbf1\to\mathcal C(X,X)$ satisfying associativity and unit axioms. Its underlying category has morphisms $\mathcal V(\mathbf1,\mathcal C(X,Y))$. Ordinary, preadditive, DG and 2-categories are the cases of sets, abelian groups, complexes and categories. A closed symmetric $\mathcal V$ is enriched in itself.
needs: monoidal-category
lean: CategoryTheory.EnrichedCategory
Enriched functor | def |
A map $F$ on objects with morphisms $\mathcal C(X,Y)\to\mathcal D(FX,FY)$ in $\mathcal V$ compatible with composition and units. A $\mathcal V$-natural transformation is a family $\mathbf1\to\mathcal D(FX,GX)$ making the naturality squares in $\mathcal V$ commute. For $\mathcal V=\mathrm{Ab}$ these are additive functors. Being enriched is a structure on a functor of underlying categories, and a condition if $\mathcal V(\mathbf1,-)$ is faithful, as for abelian groups.
needs: enriched-category
lean: CategoryTheory.EnrichedFunctor
End and coend | def | geometric-realisation
For $T:\mathcal C^{op}\times\mathcal C\to\mathcal E$ the end $\int_cT(c,c)$ is the equaliser of $\prod_cT(c,c)\rightrightarrows\prod_{f:c\to c'}T(c,c')$; the coend $\int^cT(c,c)$ is dual. Natural transformations are $\int_c\mathrm{Hom}(Fc,Gc)$. The tensor product $M\otimes_RN$ is a coend over the category with one object $R$, and geometric realisation is $\int^nX_n\times\Delta^n$.
needs: limit-and-colimit functor
lean: CategoryTheory.Limits.end_, CategoryTheory.Limits.coend
Enriched Yoneda lemma | thm | yoneda-lemma
Let $\mathcal V$ be symmetric monoidal closed and complete, $\mathcal C$ a small $\mathcal V$-category and $F:\mathcal C^{op}\to\mathcal V$ a $\mathcal V$-functor. Then $\int_c[\mathcal C(c,X),F(c)]\cong F(X)$ in $\mathcal V$. Hence $X\mapsto\mathcal C(-,X)$ is a fully faithful $\mathcal V$-functor, and $F(X)\cong\int^cF(c)\otimes\mathcal C(X,c)$ if $\mathcal V$ is also cocomplete.
needs: enriched-functor end-and-coend closed-monoidal-category
Weighted limit | def | homotopy-limit-and-colimit
For $\mathcal V$-functors $F:\mathcal J\to\mathcal C$ and $W:\mathcal J\to\mathcal V$, the weight, an object $\{W,F\}$ with $\mathcal C(X,\{W,F\})\cong[\mathcal J,\mathcal V](W,\mathcal C(X,F-))$, $\mathcal V$-naturally in $X$. Powers $X^V$ and ends are cases. For $\mathcal V=\mathrm{Set}$ all are ordinary limits, over the category of elements of $W$; for general $\mathcal V$ limits with constant weight do not suffice.
needs: enriched-functor end-and-coend
Day convolution | def | convolution
For a small monoidal category $\mathcal C$ and functors $F,G:\mathcal C\to\mathcal V$ the functor $(F*G)(x)=\int^{a,b}\mathcal C(a\otimes b,x)\otimes F(a)\otimes G(b)$, the left Kan extension of $F(a)\otimes G(b)$ along $\otimes$. For cocomplete closed symmetric $\mathcal V$ it makes $[\mathcal C,\mathcal V]$ a closed monoidal category whose monoids are the lax monoidal functors. For discrete $\mathcal C=\mathbb Z$ it is the tensor product of graded objects.
needs: end-and-coend monoidal-functor kan-extension
lean: CategoryTheory.MonoidalCategory.DayConvolution
Profunctor | def | morita-equivalence
A functor $\mathcal D^{op}\times\mathcal C\to\mathrm{Set}$, also called a distributor or bimodule from $\mathcal C$ to $\mathcal D$; in the enriched setting it takes values in $\mathcal V$. Composition is $(Q\circ P)(e,c)=\int^dQ(e,d)\times P(d,c)$, with $\mathrm{Hom}$ as identity. Each functor $F$ gives $\mathcal D(-,F-)$, which has a right adjoint. For additive categories with one object they are bimodules with the tensor product.
needs: end-and-coend
lean: CategoryTheory.Profunctor
Cauchy completion | def | projective-module
The $\mathcal V$-category of those profunctors from the unit $\mathcal V$-category to $\mathcal C$ that have a right adjoint. For $\mathcal V=\mathrm{Set}$ it splits all idempotents. For a ring, as a category enriched in abelian groups, it is the category of finitely generated projective modules, and for a metric space its completion by Cauchy sequences (Lawvere). $\mathcal C$ and $\mathcal D$ have equivalent presheaf categories iff their Cauchy completions are equivalent.
needs: enriched-category profunctor
Lawvere metric space | def | metric-geometry
A category enriched in $([0,\infty],\ge,+,0)$: a set with $d(x,y)\in[0,\infty]$, $d(x,x)=0$ and $d(x,z)\le d(x,y)+d(y,z)$. Symmetry, finiteness and separation are not required. Enriched functors are the maps with $d(fx,fy)\le d(x,y)$. The enriched Yoneda embedding $x\mapsto d(-,x)$ is isometric, and for metric spaces gives the Kuratowski embedding.
needs: enriched-category metric-space

## monads
Monad | def |
An endofunctor $T$ of $\mathcal C$ with natural transformations $\eta:1\to T$ and $\mu:T^2\to T$ such that $\mu\circ T\mu=\mu\circ\mu T$ and $\mu\circ T\eta=1=\mu\circ\eta T$. It is a monoid in the monoidal category of endofunctors. An adjunction $L\dashv R$ gives $T=RL$ with $\mu=R\varepsilon L$. The free group, the power set and the set of ultrafilters are monads on sets.
needs: natural-transformation adjoint-functors
lean: CategoryTheory.Monad, CategoryTheory.Adjunction.toMonad
Algebra over a monad | def | universal-algebra
An object $A$ with $a:TA\to A$ satisfying $a\circ\eta_A=1$ and $a\circ\mu_A=a\circ Ta$. The algebras form the Eilenberg–Moore category $\mathcal C^T$, whose forgetful functor has the left adjoint $X\mapsto(TX,\mu_X)$ and creates limits. For the free group monad algebras are groups, for the power set monad complete lattices with maps preserving suprema. $\mathcal C^T$ is terminal among adjunctions inducing $T$.
needs: monad
lean: CategoryTheory.Monad.Algebra, CategoryTheory.Monad.adj
Kleisli category | def | programming-languages
The category $\mathcal C_T$ with the objects of $\mathcal C$ and $\mathrm{Hom}_{\mathcal C_T}(X,Y)=\mathcal C(X,TY)$, where $g\circ f$ is $\mu_Z\circ T(g)\circ f$. It is equivalent to the full subcategory of free algebras and is initial among adjunctions inducing $T$. For the power set monad it is the category of sets and relations. Moggi used it to model computations with effects.
needs: algebra-over-a-monad
lean: CategoryTheory.Kleisli
Comonad | def | hopf-algebras
A monad on $\mathcal C^{op}$: an endofunctor $G$ with $\varepsilon:G\to1$ and $\delta:G\to G^2$, counital and coassociative. An adjunction $L\dashv R$ gives the comonad $LR$. A coalgebra is $A\to GA$ compatible with $\varepsilon$ and $\delta$. For a coalgebra $C$ over a field the coalgebras over $-\otimes C$ are the comodules of $C$.
needs: monad
lean: CategoryTheory.Comonad, CategoryTheory.Comonad.Coalgebra
Finitary monad | def | birkhoffs-variety-theorem
A monad whose functor preserves filtered colimits. On sets these are the monads of free algebras for sets of finitary operations and equations, so their algebras are the varieties of universal algebra, and they correspond to Lawvere theories (Linton). The ultrafilter and power set monads are not finitary. Monads for operations of arity less than a regular cardinal $\kappa$ are those preserving $\kappa$-filtered colimits.
needs: algebra-over-a-monad filtered-colimit lawvere-theory
Distributive law | def |
For monads $S,T$ on $\mathcal C$ a natural transformation $\lambda:ST\to TS$ compatible with both units and both multiplications (Beck). It makes $TS$ a monad, with multiplication $TSTS\to TTSS\to TS$, and corresponds to a lift of $T$ to the category of $S$-algebras. For $S$ the free monoid and $T$ the free abelian group, expansion of products of sums gives the monad of free rings. There is no distributive law of the power set monad over itself (Klin–Salamanca).
needs: algebra-over-a-monad
Bar construction | def | cochain-complex-of-a-group classifying-space-of-a-group
For a monad $T$ and an algebra $A$ the simplicial object $B_n=T^{n+1}A$ with faces from $\mu$ and the action, degeneracies from $\eta$, and augmentation $TA\to A$. After forgetting the algebra structure the augmentation is a simplicial homotopy equivalence, so $B_\bullet$ is a resolution by free algebras. For $T=\mathbb Z[G]\otimes-$ on abelian groups the associated complex with $A=\mathbb Z$ is the bar resolution of $\mathbb Z$ over $\mathbb Z[G]$.
needs: algebra-over-a-monad simplicial-set
Comonadic descent | thm | descent
Let $A\to B$ be a faithfully flat homomorphism of commutative rings. Then $M\mapsto M\otimes_AB$ is an equivalence of $A$-modules with $B$-modules carrying a descent datum, that is, with coalgebras over the comonad $N\mapsto N\otimes_AB$ on $B$-modules. This is the dual of Beck's theorem applied to extension of scalars, which preserves the required equalisers and reflects isomorphisms because $B$ is faithfully flat.
needs: comonad becks-monadicity-theorem flat-module tensor-product
Manes's theorem | thm | becks-monadicity-theorem
The algebras of the ultrafilter monad on sets are the compact Hausdorff spaces, and the algebra homomorphisms the continuous maps. The structure map $\beta X\to X$ sends an ultrafilter to its limit, which exists by compactness and is unique by the Hausdorff property; the multiplication axiom encodes the topology. The free algebra on $X$ is the Stone–Čech compactification of the discrete space $X$.
needs: algebra-over-a-monad ultrafilter compact-space
lean: compactumToCompHaus.isEquivalence

## operads
Operad | def | lawvere-theory
In a symmetric monoidal category, objects $P(n)$, $n\ge0$, with an action of $S_n$, a unit $\mathbf1\to P(1)$ and compositions $P(k)\otimes P(n_1)\otimes\cdots\otimes P(n_k)\to P(n_1+\cdots+n_k)$ that are associative, unital and equivariant (May). Without the group actions one has a nonsymmetric operad. Equivalently a monoid for the composition product of symmetric sequences. The endomorphism operad of $X$ is $\mathrm{Hom}(X^{\otimes n},X)$.
needs: symmetric-monoidal-category monoid-object
Algebra over an operad | def | algebra-over-a-monad
An object $A$ with equivariant actions $P(n)\otimes A^{\otimes n}\to A$ compatible with composition, that is, a morphism from $P$ to the endomorphism operad of $A$. The free algebra on $V$ is $\bigoplus_n(P(n)\otimes V^{\otimes n})_{S_n}$. Over a field $k$ of characteristic 0 the operads with $\mathrm{Ass}(n)=k[S_n]$, $\mathrm{Com}(n)=k$ and $\mathrm{Lie}(n)$ of dimension $(n-1)!$ for $n\ge1$, zero for $n=0$, have as algebras the associative, commutative and Lie algebras, without unit in the first two cases.
needs: operad
E-infinity operad | def | e-infinity-ring
An operad $\mathcal E$ in spaces with each $\mathcal E(n)$ weakly contractible and with a free action of $S_n$, under a cofibrancy condition that makes $\mathcal E(n)\to\mathcal E(n)/S_n$ a covering, so that the quotient is a model of $BS_n$. All such operads have equivalent homotopy theories of algebras, the spaces with a multiplication commutative up to all higher homotopies. The union of the little $n$-disks operads and the Barratt–Eccles operad are examples.
needs: algebra-over-an-operad classifying-space-of-a-group
May's recognition principle | thm | stable-homotopy-theory
An $n$-fold loop space $\Omega^nY$ is an algebra over the little $n$-disks operad. Conversely, an algebra $X$ over it for which the monoid $\pi_0(X)$ is a group is weakly equivalent, through maps of algebras, to $\Omega^nY$ for some $(n-1)$-connected $Y$ (Boardman–Vogt, May). For E-infinity operads these $X$ are infinite loop spaces, the zeroth spaces of connective spectra.
needs: little-disks-operad algebra-over-an-operad loop-space
Koszul duality for operads | thm | l-infinity-algebra
To a quadratic operad $P$ generated by finite-dimensional binary operations over a field of characteristic 0 one associates a quadratic dual $P^!$, with $\mathrm{Ass}^!=\mathrm{Ass}$, $\mathrm{Com}^!=\mathrm{Lie}$ and $\mathrm{Lie}^!=\mathrm{Com}$ (Ginzburg–Kapranov). $P$ is Koszul if the cobar construction on its Koszul dual cooperad is a resolution of $P$; algebras over this resolution are the homotopy $P$-algebras. For $\mathrm{Ass}$ and $\mathrm{Lie}$ they are A-infinity and L-infinity algebras.
needs: algebra-over-an-operad koszul-duality a-infinity-algebra
Formality of the little disks operad | thm | kontsevichs-formality-theorem
For $n\ge2$ the operad of singular chains $C_*(E_n;\mathbb R)$ of the little $n$-disks operad is connected by quasi-isomorphisms of operads to its homology $H_*(E_n;\mathbb R)$ (Kontsevich; Tamarkin for $n=2$ over $\mathbb Q$). An algebra over $H_*(E_n)$ is a graded commutative algebra with a compatible Lie bracket of degree $n-1$ (F. Cohen). With Deligne's conjecture the case $n=2$ gives Tamarkin's proof of deformation quantisation.
needs: little-disks-operad algebra-over-an-operad quasi-isomorphism
PROP | def | string-diagram
A strict symmetric monoidal category whose objects are the natural numbers with $m\otimes n=m+n$; morphisms $m\to n$ are operations with $m$ inputs and $n$ outputs. Algebras are strong symmetric monoidal functors from it. Every operad generates one. Structures with cooperations, such as bialgebras and Frobenius algebras, are algebras over a PROP but not over an operad (Adams–Mac Lane).
needs: symmetric-monoidal-category monoidal-functor

## model-categories
Weak factorisation system | def |
Classes $(\mathcal L,\mathcal R)$ of morphisms such that every morphism is $r\circ l$ with $l\in\mathcal L$, $r\in\mathcal R$, and $\mathcal L$ consists exactly of the maps with the left lifting property against $\mathcal R$, and $\mathcal R$ of those with the right one against $\mathcal L$: each commutative square from $l$ to $r$ has a diagonal filler. Injections and surjections of sets are an example.
needs: category
lean: CategoryTheory.MorphismProperty.IsWeakFactorizationSystem, CategoryTheory.HasLiftingProperty
Model category | def | homotopy-theory
A complete and cocomplete category with classes $W$, $\mathrm{Fib}$, $\mathrm{Cof}$ such that $W$ satisfies two-out-of-three and $(\mathrm{Cof},\mathrm{Fib}\cap W)$ and $(\mathrm{Cof}\cap W,\mathrm{Fib})$ are weak factorisation systems (Quillen). Topological spaces with weak homotopy equivalences and Serre fibrations form one. So do nonnegatively graded complexes of modules, with quasi-isomorphisms, maps surjective in positive degrees, and injections with projective cokernel.
needs: weak-factorisation-system limit-and-colimit
lean: HomotopicalAlgebra.ModelCategory
Homotopy category of a model category | def | derived-category
The localisation $\mathcal M[W^{-1}]$. An object is cofibrant if $\varnothing\to X$ is a cofibration and fibrant if $X\to*$ is a fibration. Every object is weakly equivalent to a cofibrant and fibrant one, and the homotopy category is equivalent to the category of these with homotopy classes of maps; in particular its Hom classes are sets. A map between such objects is a weak equivalence iff it is a homotopy equivalence.
needs: model-category localisation-of-a-category
lean: HomotopicalAlgebra.BifibrantObject.HoCat
Small object argument | thm |
Let $I$ be a set of morphisms in a cocomplete category whose sources are small, in the sense that $\mathrm{Hom}(A,-)$ commutes with sufficiently long transfinite compositions of pushouts of coproducts of $I$. Then every map factors functorially as such a transfinite composition followed by a map with the right lifting property against $I$ (Quillen). So $I$ generates a weak factorisation system; for modules and $I$ the inclusions of left ideals one obtains embeddings into injective modules.
needs: weak-factorisation-system limit-and-colimit ordinal-number
lean: CategoryTheory.SmallObject.hasFunctorialFactorization, CategoryTheory.MorphismProperty.llp_rlp_of_hasSmallObjectArgument
Kan complex | def | infinity-categories
A simplicial set in which every horn $\Lambda^n_k\to X$, $n\ge1$, $0\le k\le n$, extends to $\Delta^n$. For a vertex $x$ the homotopy groups $\pi_n(X,x)$ are the classes of maps $\Delta^n\to X$ constant at $x$ on the boundary. Singular complexes of spaces and simplicial groups are Kan complexes. The nerve of a category is one iff the category is a groupoid.
needs: simplicial-set
lean: SSet.KanComplex
Nerve of a category | def | classifying-space-of-a-group
The simplicial set $N\mathcal C$ whose $n$-simplices are the chains $X_0\to X_1\to\cdots\to X_n$ of composable morphisms. The functor $N$ from small categories to simplicial sets is fully faithful; its image consists of the simplicial sets with unique fillers for inner horns. Natural transformations give homotopies. For a group $G$ as a category with one object, $|NG|$ is $BG$.
needs: simplicial-set functor
lean: CategoryTheory.nerve, CategoryTheory.nerveFunctor.fullyfaithful
Geometric realisation | def | cw-complex
$|X|=\bigl(\bigsqcup_nX_n\times\Delta^n\bigr)/\sim$ with $(\theta^*x,t)\sim(x,\theta_*t)$ for $\theta:[m]\to[n]$. It is a CW complex with one $n$-cell for each nondegenerate $n$-simplex. The right adjoint is the singular complex $\mathrm{Sing}(Y)_n=C(\Delta^n,Y)$. In compactly generated spaces $|X\times Y|\cong|X|\times|Y|$.
needs: simplicial-set adjoint-functors topological-space
lean: SSet.toTop, sSetTopAdj
Kan–Quillen model structure | thm | whiteheads-theorem
Simplicial sets form a model category with monomorphisms as cofibrations and the maps $f$ with $|f|$ a homotopy equivalence as weak equivalences. The fibrations are the Kan fibrations, with the lifting property against all horn inclusions, and the fibrant objects the Kan complexes. Geometric realisation and singular complex form a Quillen equivalence with topological spaces (Quillen 1967).
needs: model-category kan-complex quillen-adjunction geometric-realisation
Homotopy limit and colimit | def | derived-functor
For a model category $\mathcal M$ and a small category $\mathcal J$ the derived functors of $\lim,\operatorname{colim}:\mathcal M^{\mathcal J}\to\mathcal M$. They preserve objectwise weak equivalences, which the ordinary ones do not: the pushout of $*\leftarrow S^{n-1}\to*$ is a point, the homotopy pushout is $S^n$. The homotopy pullback of $*\to X\leftarrow*$ is $\Omega X$, and the homotopy colimit of a constant diagram at a point is $|N\mathcal J|$.
needs: homotopy-category-of-a-model-category quillen-adjunction limit-and-colimit
Bousfield localisation | def | localisation-of-a-category
The left Bousfield localisation of a model category at a class $S$ of maps has the same cofibrations and more weak equivalences, including $S$; its fibrant objects are the fibrant $X$ for which maps in $S$ induce weak equivalences of mapping spaces into $X$. It exists for sets $S$ in left proper combinatorial or cellular model categories (Hirschhorn, J. Smith). Localising spaces at the maps inducing isomorphisms on $H_*(-;\mathbb Q)$ gives rationalisation of simply connected spaces.
needs: model-category homotopy-category-of-a-model-category
Simplicial model category | def |
A model category enriched in simplicial sets, with objects $X\otimes K$ and $X^K$ for simplicial sets $K$, such that for a cofibration $A\to B$ and a fibration $X\to Y$ the map $\mathrm{Map}(B,X)\to\mathrm{Map}(A,X)\times_{\mathrm{Map}(A,Y)}\mathrm{Map}(B,Y)$ is a Kan fibration, and a weak equivalence if one of the two maps is. For $A$ cofibrant and $X$ fibrant $\mathrm{Map}(A,X)$ is a Kan complex with $\pi_0=\mathrm{Hom}_{\mathrm{Ho}}(A,X)$.
needs: kan-quillen-model-structure enriched-category

## infinity-categories
Mapping space of an infinity-category | def | loop-space
For objects $x,y$ of a quasicategory $\mathcal C$ the simplicial set $\mathrm{Map}(x,y)=\{x\}\times_{\mathcal C}\mathcal C^{\Delta^1}\times_{\mathcal C}\{y\}$, a Kan complex. Composition is defined up to contractible choice. A functor is an equivalence iff it induces homotopy equivalences on mapping spaces and is essentially surjective on homotopy categories. For the ∞-category of a space $X$ it is the space of paths from $x$ to $y$.
needs: quasicategory kan-complex
Homotopy category of an infinity-category | def | nerve-of-a-category
The ordinary category $h\mathcal C$ with the vertices of the quasicategory $\mathcal C$ as objects and homotopy classes of edges as morphisms, $\mathrm{Hom}_{h\mathcal C}(x,y)=\pi_0\mathrm{Map}(x,y)$; it is left adjoint to the nerve. An edge is an equivalence if it is invertible in $h\mathcal C$. All edges are equivalences iff $\mathcal C$ is a Kan complex (Joyal), so Kan complexes are the ∞-groupoids.
needs: mapping-space-of-an-infinity-category
lean: SSet.HomotopyCategory, SSet.hoFunctor
Homotopy coherent nerve | def | simplicial-model-category
For a category $\mathcal C$ enriched in simplicial sets the simplicial set whose $n$-simplices are the simplicial functors $\mathfrak C[\Delta^n]\to\mathcal C$, where $\mathfrak C[\Delta^n](i,j)$ is the nerve of the poset of subsets of $\{i,\dots,j\}$ containing $i$ and $j$. If all Hom objects are Kan complexes it is a quasicategory. Applied to Kan complexes it gives the ∞-category of spaces, to the cofibrant fibrant objects of a simplicial model category its underlying ∞-category.
needs: quasicategory enriched-category nerve-of-a-category
lean: CategoryTheory.SimplicialNerve
Joyal model structure | thm | bousfield-localisation
The category of simplicial sets has a model structure with monomorphisms as cofibrations and quasicategories as fibrant objects; its weak equivalences between quasicategories are the equivalences of ∞-categories. The left adjoint $\mathfrak C$ of the homotopy coherent nerve is a Quillen equivalence to simplicially enriched categories with Bergner's model structure. The Kan–Quillen structure is a left Bousfield localisation of it.
needs: quasicategory model-category homotopy-coherent-nerve
Dwyer–Kan localisation | def | localisation-of-a-category
For an ∞-category $\mathcal C$ and a class $W$ of edges the ∞-category $\mathcal C[W^{-1}]$ universal among those with a functor from $\mathcal C$ that sends $W$ to equivalences. For an ordinary category it refines the localisation, which is its homotopy category. For a model category it is the underlying ∞-category; every presentable ∞-category arises so from a combinatorial model category. Inverting all edges gives an ∞-groupoid, for a nerve the homotopy type of $|N\mathcal C|$.
needs: homotopy-category-of-an-infinity-category
Limit in an infinity-category | def | homotopy-limit-and-colimit
A limit of $p:K\to\mathcal C$ is an object $x$ with a cone to $p$ such that $\mathrm{Map}(y,x)\to\mathrm{Map}(\Delta y,p)$ is an equivalence for all $y$, where $\Delta y$ is the constant diagram. It is unique up to contractible choice. In the ∞-category underlying a model category limits are homotopy limits. A diagram in $h\mathcal C$ is not enough data: $h\mathcal C$ usually lacks pullbacks and pushouts.
needs: mapping-space-of-an-infinity-category limit-and-colimit
Infinity-category of spaces | def | homotopy-hypothesis
The homotopy coherent nerve $\mathcal S$ of the simplicial category of Kan complexes. It is the free ∞-category with small colimits on one object, the point. $\mathcal P(\mathcal C)=\mathrm{Fun}(\mathcal C^{op},\mathcal S)$ plays the role of presheaves: $\mathrm{Map}(\mathrm{Map}(-,x),F)\simeq F(x)$, and for small $\mathcal C$ the Yoneda embedding $\mathcal C\to\mathcal P(\mathcal C)$ is the free cocompletion (Lurie).
needs: homotopy-coherent-nerve limit-in-an-infinity-category yoneda-lemma
Cocartesian fibration | def | fibred-category
A map $p:X\to S$ of simplicial sets with fillers for inner horns relative to $S$, such that for each $x\in X$ and edge $f:p(x)\to s$ there is a $p$-cocartesian edge $x\to y$ over $f$, one through which every edge from $x$ whose image factors through $f$ factors, uniquely up to contractible choice. The fibres are ∞-categories, and $f$ induces a functor $X_{p(x)}\to X_s$. If all fibres are Kan complexes it is a left fibration.
needs: quasicategory
Adjoint functor theorem for infinity-categories | thm | adjoint-functor-theorem
A functor $F:\mathcal C\to\mathcal D$ between presentable ∞-categories has a right adjoint iff it preserves small colimits, and a left adjoint iff it preserves small limits and is accessible, that is, preserves $\kappa$-filtered colimits for some regular $\kappa$ (Lurie). An adjunction is given by equivalences $\mathrm{Map}(Fx,y)\simeq\mathrm{Map}(x,Gy)$ natural in $x$ and $y$.
needs: presentable-infinity-category limit-in-an-infinity-category adjoint-functors
Infinity-topos | def | homotopy-type-theory
An accessible left exact localisation of $\mathcal P(\mathcal C)$ for a small ∞-category $\mathcal C$; equivalently a presentable ∞-category in which colimits are universal, coproducts disjoint and groupoid objects effective (Rezk, Lurie). Sheaves of spaces on a site are examples. Its $0$-truncated objects form a Grothendieck topos. Whitehead's theorem, that a map inducing isomorphisms on all homotopy sheaves is an equivalence, can fail; it holds in the hypercompletion, which is again an ∞-topos.
needs: infinity-category-of-spaces presentable-infinity-category grothendieck-topos
Symmetric monoidal infinity-category | def | e-infinity-ring
A cocartesian fibration $\mathcal C^\otimes\to N(\mathrm{Fin}_*)$ over the nerve of finite pointed sets such that the maps $\langle n\rangle\to\langle1\rangle$ sending all but one element to the base point induce $\mathcal C^\otimes_{\langle n\rangle}\simeq(\mathcal C^\otimes_{\langle1\rangle})^n$. Equivalently a commutative monoid in ∞-categories. Its commutative algebras are the sections sending inert maps to cocartesian edges. Spectra with the smash product are an example, with unit $\mathbb S$.
needs: cocartesian-fibration symmetric-monoidal-category
Complete Segal space | def |
A simplicial space $X_\bullet$, Reedy fibrant, such that $X_n\to X_1\times_{X_0}\cdots\times_{X_0}X_1$ is a weak equivalence for $n\ge2$ and $X_0\to X_{\mathrm{eq}}$ is one, where $X_{\mathrm{eq}}\subset X_1$ consists of the components of invertible morphisms (Rezk). $X_0$ is the space of objects, $X_1$ that of morphisms. The model category with these as fibrant objects is Quillen equivalent to the Joyal model structure (Joyal–Tierney).
needs: kan-quillen-model-structure homotopy-limit-and-colimit
Barr–Beck–Lurie theorem | thm | becks-monadicity-theorem
A functor $G:\mathcal D\to\mathcal C$ of ∞-categories with a left adjoint $F$ identifies $\mathcal D$ with the algebras over the monad $GF$ iff it reflects equivalences and $\mathcal D$ has, and $G$ preserves, colimits of $G$-split simplicial objects. Applied to a presentable stable ∞-category with a compact generator $X$ it gives an equivalence with right modules over the ring spectrum $\mathrm{End}(X)$ (Schwede–Shipley).
needs: limit-in-an-infinity-category algebra-over-a-monad adjoint-functors

## higher-categories
Bicategory | def | monoidal-category
Objects, for each pair a category $\mathcal B(X,Y)$ of 1-morphisms and 2-morphisms, and composition functors that are associative and unital up to natural isomorphisms satisfying the pentagon and triangle axioms (Bénabou). Rings, bimodules and bimodule maps form one, with composition $\otimes$, and equivalence in it is Morita equivalence. Bicategories with one object are monoidal categories, 2-categories those with trivial associators and unitors.
needs: 2-category
lean: CategoryTheory.Bicategory
Pseudofunctor | def | fibred-category
A map $F$ of bicategories given on objects and by functors $\mathcal B(X,Y)\to\mathcal B'(FX,FY)$, with natural isomorphisms $F(g)\circ F(f)\cong F(g\circ f)$ and $1\cong F(1)$ compatible with associators and unitors. If these are only natural maps, one speaks of a lax functor; a lax functor from the point to $\mathrm{Cat}$ is a monad. $S\mapsto\mathrm{QCoh}(S)$ with pullback is a contravariant pseudofunctor on schemes.
needs: bicategory
lean: CategoryTheory.Pseudofunctor
Adjunction in a 2-category | def | fully-dualisable-object
1-morphisms $f:X\to Y$, $g:Y\to X$ with 2-morphisms $\eta:1_X\to gf$ and $\varepsilon:fg\to1_Y$ satisfying $(\varepsilon f)(f\eta)=1_f$ and $(g\varepsilon)(\eta g)=1_g$. In categories, functors and natural transformations this is the usual notion. In the bicategory of rings a bimodule has an adjoint on one side iff it is finitely generated projective as a module over one of the rings. Every 2-functor preserves adjunctions.
needs: 2-category adjoint-functors
lean: CategoryTheory.Bicategory.Adjunction
Strictification of bicategories and tricategories | thm | mac-lanes-coherence-theorem
Every bicategory is equivalent to a strict 2-category (Mac Lane–Paré). A tricategory is in general not equivalent to a strict 3-category, but to a Gray-category, in which only the interchange law is weak (Gordon–Power–Street). The obstruction is the braiding: a tricategory with one object and one 1-morphism is a braided monoidal category, and strict ones give only commutative composition with trivial braiding.
needs: bicategory braided-monoidal-category
n-fold complete Segal space | def | cobordism-hypothesis
A model for an $(\infty,n)$-category, in which $k$-morphisms are invertible for $k>n$ (Barwick). It is a functor $X:(\Delta^{op})^n\to\mathrm{Spaces}$ that is a complete Segal space in each variable and for which $X_{k_1,\dots,k_n}$ is constant in the variables after the $i$-th if $k_i=0$. For $n=1$ these are the ∞-categories. Bordisms of dimension at most $n$, with diffeomorphisms and isotopies above, are the main example.
needs: complete-segal-space
Barwick–Schommer-Pries unicity theorem | thm |
Four axioms on an ∞-category, among them generation by the $k$-cells for $k\le n$ under colimits and the existence of internal Homs for correspondences, determine the ∞-category of $(\infty,n)$-categories up to equivalence. The space of its autoequivalences is the discrete group $(\mathbb Z/2)^n$, which reverses the direction of $k$-morphisms for each $k$. $n$-fold complete Segal spaces, Rezk's $\Theta_n$-spaces and other models satisfy the axioms.
needs: n-fold-complete-segal-space presentable-infinity-category
Baez–Dolan stabilisation hypothesis | thm | little-disks-operad
An $n$-category with $k$ compatible monoidal structures, equivalently an $(n+k)$-category with one $j$-morphism for each $j<k$, is symmetric monoidal as soon as $k\ge n+2$. For $n=0$ these are monoids, then commutative monoids; for $n=1$ monoidal, braided and symmetric monoidal categories. For $\mathbb E_k$-algebras in $(n,1)$-categories it follows from the connectivity of the spaces of the little $k$-disks operad (Lurie).
needs: symmetric-monoidal-category bicategory
Fully dualisable object | def | tqft
An object of a symmetric monoidal $(\infty,n)$-category that has a dual whose evaluation and coevaluation have left and right adjoints, whose units and counits again have adjoints, and so on up to $(n-1)$-morphisms. For $n=1$ these are the objects with duals; for $n=2$ and algebras, bimodules and maps over a field of characteristic 0 the finite-dimensional semisimple algebras. They classify framed extended field theories.
needs: dual-object adjunction-in-a-2-category n-fold-complete-segal-space

## algebraic-k-theory
K1 of a ring | def | whitehead-group determinant
$K_1(R)=GL(R)/E(R)$ for $GL(R)=\bigcup_nGL_n(R)$ and $E(R)$ the subgroup generated by elementary matrices $1+re_{ij}$, $i\ne j$. By Whitehead's lemma $E(R)=[GL(R),GL(R)]$, so $K_1(R)$ is abelian. For commutative $R$ the determinant splits off $R^\times$; the kernel $SK_1(R)$ vanishes for local rings, Euclidean domains and rings of integers of number fields (Bass–Milnor–Serre).
needs: commutator-subgroup
Steinberg group | def | milnor-k-theory
$\mathrm{St}(R)$ has generators $x_{ij}(r)$, $i\ne j$, with $x_{ij}(r)x_{ij}(s)=x_{ij}(r+s)$, $[x_{ij}(r),x_{jl}(s)]=x_{il}(rs)$ for $i\ne l$ and $[x_{ij}(r),x_{kl}(s)]=1$ for $j\ne k$, $i\ne l$. $K_2(R)$ is the kernel of $\mathrm{St}(R)\to E(R)$. It is the centre of $\mathrm{St}(R)$, which is the universal central extension of $E(R)$, so $K_2(R)=H_2(E(R),\mathbb Z)$ (Milnor).
needs: k1-of-a-ring commutator-subgroup
Plus construction | def | homology-group
For a connected CW complex $X$ and a perfect normal subgroup $N$ of $\pi_1(X)$ a map $X\to X^+$ that is the quotient by $N$ on $\pi_1$ and an isomorphism on homology with all local coefficients from $X^+$; unique up to homotopy. Quillen defined $K_n(R)=\pi_n(BGL(R)^+)$ for $n\ge1$, with $N=E(R)$. $B\Sigma_\infty^+$ is a component of $\Omega^\infty\mathbb S$, so stable homotopy groups of spheres arise from symmetric groups (Barratt–Priddy–Quillen).
needs: k1-of-a-ring classifying-space-of-a-group homotopy-groups
Q-construction | def |
For a small exact category $\mathcal E$ the category $Q\mathcal E$ with the same objects, in which a morphism $X\to Y$ is an isomorphism class of $X\twoheadleftarrow Z\rightarrowtail Y$ with an admissible epimorphism and an admissible monomorphism. $K_n(\mathcal E)=\pi_{n+1}(|NQ\mathcal E|,0)$, and $K_0$ is the Grothendieck group. For finitely generated projective $R$-modules it gives $K_0(R)\times BGL(R)^+$ as loop space (Quillen's $Q=+$ theorem).
needs: exact-category nerve-of-a-category plus-construction grothendieck-group
Localisation sequence in K-theory | thm |
For a Serre subcategory $\mathcal B$ of a small abelian category $\mathcal A$ there is a long exact sequence $\cdots\to K_n(\mathcal B)\to K_n(\mathcal A)\to K_n(\mathcal A/\mathcal B)\to K_{n-1}(\mathcal B)\to\cdots$ (Quillen). For a Dedekind domain $R$ with fraction field $F$ it becomes, by dévissage, $\cdots\to\bigoplus_{\mathfrak p}K_n(R/\mathfrak p)\to K_n(R)\to K_n(F)\to\cdots$. For quasi-compact quasi-separated schemes and perfect complexes, Thomason–Trobaugh proved the analogue for open subschemes.
needs: q-construction serre-subcategory dedekind-domain
Resolution and dévissage theorems | thm |
Dévissage: if $\mathcal B\subset\mathcal A$ is a full subcategory of a small abelian category closed under subobjects, quotients and finite sums, and every object of $\mathcal A$ has a finite filtration with quotients in $\mathcal B$, then $K_n(\mathcal B)\cong K_n(\mathcal A)$. Resolution: for a regular noetherian ring finitely generated projective and all finitely generated modules have the same $K$-groups, because finite projective resolutions exist (Quillen).
needs: q-construction projective-resolution abelian-category
Fundamental theorem of algebraic K-theory | thm |
For every ring $R$ there is an exact sequence $0\to K_n(R)\to K_n(R[t])\oplus K_n(R[t^{-1}])\to K_n(R[t,t^{-1}])\to K_{n-1}(R)\to0$, split at the right (Bass, Quillen). Read for $n\le0$ it defines the negative $K$-groups. For regular noetherian $R$ one has $K_n(R[t])=K_n(R)$, the negative groups vanish and $K_n(R[t,t^{-1}])=K_n(R)\oplus K_{n-1}(R)$.
needs: q-construction polynomial-ring
K-theory of finite fields | thm | topological-k-theory
$K_{2i}(\mathbb F_q)=0$ and $K_{2i-1}(\mathbb F_q)\cong\mathbb Z/(q^i-1)$ for $i\ge1$ (Quillen 1972). $BGL(\mathbb F_q)^+$ is the homotopy fibre of $\psi^q-1:BU\to BU$ with the Adams operation $\psi^q$. The proof computes $H^*(GL_n(\mathbb F_q);\mathbb F_\ell)$ for primes $\ell\nmid q$ and shows that the mod $p$ homology of $GL(\mathbb F_q)$ vanishes in positive degrees for $q$ a power of $p$.
needs: plus-construction finite-field
K-theory of rings of integers | thm | special-values-of-l-functions
For a number field $F$ with ring of integers $\mathcal O_F$ and $r_1$ real and $r_2$ pairs of complex places all $K_n(\mathcal O_F)$ are finitely generated (Quillen). For $n\ge2$ the rank is $r_1+r_2$ if $n\equiv1$, $r_2$ if $n\equiv3\pmod4$ and $0$ for even $n$ (Borel). $K_2(\mathbb Z)=\mathbb Z/2$, $K_3(\mathbb Z)=\mathbb Z/48$, $K_4(\mathbb Z)=0$. $K_{4k}(\mathbb Z)=0$ for all $k\ge1$ is equivalent to Vandiver's conjecture (Kurihara).
needs: q-construction number-field
Waldhausen S-construction | def | stable-infinity-category
For a category with cofibrations and weak equivalences, the simplicial category $S_\bullet\mathcal C$ with $S_n\mathcal C$ the category of filtrations $*\to X_1\to\cdots\to X_n$ by cofibrations with chosen quotients; $K(\mathcal C)=\Omega|wS_\bullet\mathcal C|$. For exact categories it agrees with Quillen's definition. Applied to finite retractive spaces over $X$ it gives $A(X)$, which contains information on pseudoisotopies of manifolds. By the additivity theorem $K$ is additive for exact sequences of functors.
needs: q-construction simplicial-set
Dundas–Goodwillie–McCarthy theorem | thm |
For a surjection $A\to B$ of rings with nilpotent kernel the cyclotomic trace gives a homotopy cartesian square of $K(A)$, $TC(A)$, $K(B)$, $TC(B)$, so that relative $K$-theory equals relative topological cyclic homology. It holds for connective ring spectra if the condition is imposed on $\pi_0$. After rationalisation it is Goodwillie's theorem with relative cyclic homology shifted by one.
needs: topological-cyclic-homology plus-construction homotopy-limit-and-colimit

## hochschild-homology
Hochschild complex | def | cochain-complex-of-a-group
For an algebra $A$ over a field $k$ and a bimodule $M$ the complex $C_n=M\otimes A^{\otimes n}$ with $b(m\otimes a_1\otimes\cdots\otimes a_n)=ma_1\otimes a_2\otimes\cdots+\sum_{i=1}^{n-1}(-1)^i\cdots\otimes a_ia_{i+1}\otimes\cdots+(-1)^na_nm\otimes a_1\otimes\cdots\otimes a_{n-1}$. Its homology is $\mathrm{Tor}_n^{A\otimes A^{op}}(M,A)$, for $M=A$ written $HH_n(A)$. $HH_0(A)=A/[A,A]$. For commutative $A$, $HH_1(A)=\Omega^1_{A/k}$.
needs: chain-complex tor-functor tensor-product
Hochschild cohomology | def | deformation-theory delignes-conjecture-on-hochschild-cochains
$HH^n(A,M)=\mathrm{Ext}^n_{A\otimes A^{op}}(A,M)$ for an algebra $A$ over a field and a bimodule $M$. $HH^0(A,A)$ is the centre, $HH^1(A,A)$ the derivations modulo inner ones, $HH^2(A,A)$ the first-order deformations up to equivalence, with obstructions to extending them in $HH^3(A,A)$. The cup product and the Gerstenhaber bracket of degree $-1$ make $HH^*(A,A)$ a Gerstenhaber algebra.
needs: ext-functor hochschild-complex
Hochschild–Kostant–Rosenberg theorem | thm | differential-form
For a smooth commutative algebra $A$ over a field $k$ the map $\Omega^n_{A/k}\to HH_n(A)$ sending $a_0\,da_1\cdots da_n$ to the class of $\sum_\sigma\operatorname{sgn}(\sigma)\,a_0\otimes a_{\sigma(1)}\otimes\cdots\otimes a_{\sigma(n)}$ is an isomorphism. Dually $HH^n(A,A)$ is the module of $n$-fold polyvector fields. For smooth varieties in characteristic 0 it gives $HH_n(X)=\bigoplus_{p-q=n}H^q(X,\Omega^p)$.
needs: hochschild-complex exterior-algebra smooth-and-etale-morphisms
Cyclic object | def | simplicial-set
A functor $\Lambda^{op}\to\mathcal C$ from Connes's cyclic category: a simplicial object with an action of $\mathbb Z/(n+1)$ on $X_n$ by operators $t_n$ compatible with faces and degeneracies, $d_it_n=t_{n-1}d_{i-1}$ for $i\ge1$ and $d_0t_n=d_n$. The geometric realisation of a cyclic set carries an action of the circle. $A^{\otimes(n+1)}$ with cyclic permutation is the one behind Hochschild and cyclic homology.
needs: geometric-realisation functor
Connes's SBI sequence | thm |
For an algebra $A$ over a field there is a long exact sequence $\cdots\to HH_n(A)\xrightarrow IHC_n(A)\xrightarrow SHC_{n-2}(A)\xrightarrow BHH_{n-1}(A)\to\cdots$. Thus a homomorphism inducing isomorphisms on Hochschild homology induces isomorphisms on cyclic homology. The periodicity operator $S$ defines periodic cyclic homology as the homology of a limit. For $A=k$ one gets $HC_{2i}(k)=k$ and $HC_{2i+1}(k)=0$.
needs: cyclic-homology hochschild-complex exact-sequence
Topological Hochschild homology | def |
For an associative ring spectrum $A$ the spectrum $THH(A)=A\otimes_{A\otimes A^{op}}A$ with tensor products over $\mathbb S$, the realisation of the cyclic object $A^{\otimes(n+1)}$ (Bökstedt). It carries an action of the circle, and for commutative $A$ it is $S^1\otimes A$. For rings there is a map from $THH_*(A)$ to Hochschild homology derived over $\mathbb Z$, an isomorphism after rationalisation. The Dennis trace $K(A)\to HH(A)$ factors through it.
needs: spectrum cyclic-object hochschild-complex
Bökstedt periodicity | thm | prism
$THH_*(\mathbb F_p)=\mathbb F_p[u]$ with $|u|=2$, whereas Hochschild homology derived over $\mathbb Z$ gives a divided power algebra on a class of degree 2. The same holds for perfect rings of characteristic $p$, and for perfectoid rings $R$ after $p$-completion, $\pi_*THH(R;\mathbb Z_p)=R[u]$ (Hesselholt; Bhatt–Morrow–Scholze). For the integers $THH_{2i-1}(\mathbb Z)=\mathbb Z/i$ for $i\ge1$, and the other positive groups vanish.
needs: topological-hochschild-homology

## condensed-mathematics
Profinite set | def | profinite-groups cantor-set
A compact, totally disconnected Hausdorff space; equivalently an inverse limit of finite discrete sets. $S\mapsto C(S,\mathbb F_2)$ is an equivalence from the opposite category of profinite sets to Boolean algebras (Stone). Every compact Hausdorff space is a quotient of one, for instance of the Stone–Čech compactification of its underlying discrete set. $\mathbb Z_p$ and the Cantor set are examples.
needs: compact-space limit-and-colimit
lean: Profinite
Condensed set | def | grothendieck-topos
A sheaf of sets on profinite sets with finite jointly surjective families as covers: a functor $T$ with $T(\varnothing)=*$, $T(S\sqcup S')=T(S)\times T(S')$ and $T(S)$ the equaliser of $T(S')\rightrightarrows T(S'\times_SS')$ for each surjection $S'\to S$ (with a condition bounding cardinals). A topological space $X$ gives $\underline X(S)=C(S,X)$; on compactly generated spaces this is fully faithful, up to that condition. $T(*)$ is the underlying set.
needs: profinite-set sheaf-on-a-site
lean: CondensedSet
Condensed abelian group | def | topological-groups
A sheaf of abelian groups on profinite sets. They form an abelian category with exact filtered colimits and exact infinite products, and enough projectives, namely the free objects $\mathbb Z[S]$ on extremally disconnected $S$. The map from discrete $\mathbb R$ to $\mathbb R$ is injective with nonzero cokernel $Q$, for which $Q(*)=0$. For locally compact abelian $A$, $\mathrm{Ext}^i(\underline A,\underline{\mathbb R/\mathbb Z})=0$ for $i>0$ (Clausen–Scholze).
needs: condensed-set abelian-category extremally-disconnected-space projective-module
lean: CondensedAb
Light condensed set | def | polish-space
A sheaf on the category of light profinite sets, the countable inverse limits of finite sets, equivalently the metrisable profinite sets, with finite jointly surjective families as covers. The site is essentially small, so no cardinal bounds are needed. In light condensed abelian groups the free object on $\mathbb N\cup\{\infty\}$ modulo $\infty$, which classifies null sequences, is internally projective (Clausen–Scholze). All metrisable compact spaces are included.
needs: condensed-set
lean: LightCondSet
Condensed cohomology | def | cech-cohomology
$H^i_{\mathrm{cond}}(S,M)=\mathrm{Ext}^i(\mathbb Z[\underline S],M)$ in condensed abelian groups. For compact Hausdorff $S$ and discrete $M$ it agrees with sheaf cohomology, also where singular cohomology differs, as for the Cantor set (Clausen–Scholze, after Dyckhoff). $H^i_{\mathrm{cond}}(S,\mathbb R)=0$ for $i>0$ and $H^0_{\mathrm{cond}}(S,\mathbb R)=C(S,\mathbb R)$. It is computed by hypercovers of $S$ by profinite sets.
needs: condensed-abelian-group sheaf-cohomology ext-functor
Solid abelian group | def | p-adic-analysis
For profinite $S=\varprojlim S_i$ with $S_i$ finite put $\mathbb Z[S]^{\blacksquare}=\varprojlim\mathbb Z[S_i]$. A condensed abelian group $A$ is solid if every map $S\to A$ extends uniquely to $\mathbb Z[S]^{\blacksquare}\to A$. Solid groups form an abelian category closed under limits, colimits and extensions, with projective generators $\prod_I\mathbb Z$ and a completed tensor product: $\mathbb Z_p\otimes^{\blacksquare}\mathbb Z_\ell=0$ for $p\ne\ell$. The solidification of $\mathbb R$ is $0$.
needs: condensed-abelian-group reflective-subcategory
lean: CondensedMod.IsSolid, Condensed.profiniteSolid
Analytic ring | def | adic-space
A condensed ring $A$ with a functor $S\mapsto A[S]$ from extremally disconnected sets to condensed $A$-modules, taking finite disjoint unions to sums, and natural maps $S\to A[S]$, such that $R\mathrm{Hom}_A(A[T],C)\to R\Gamma(T,C)$ is an isomorphism for all $T$ and all complexes $C$ in homological degrees $\ge0$ whose terms are direct sums of modules $A[S]$. Its complete modules form an abelian category with a tensor product. Solid and liquid modules are examples.
needs: solid-abelian-group derived-category extremally-disconnected-space
Liquid vector space | def | banach-space
Let $0<p\le1$ and for profinite $S=\varprojlim S_i$ let $\mathcal M_{q}(S)$ be the union over $C$ of $\varprojlim\{x\in\mathbb R[S_i]:\sum|x_s|^q\le C\}$. A condensed real vector space $V$ is $p$-liquid if every map $S\to V$ extends uniquely to $\bigcup_{q<p}\mathcal M_q(S)\to V$. These form an abelian category stable under limits, colimits and extensions, containing the Banach spaces (Clausen–Scholze). For $p<p_0$ every $p_0$-liquid space is $p$-liquid.
needs: condensed-abelian-group profinite-set
Clausen–Scholze theorem on liquid vector spaces | thm | lean
Let $0<p'<p\le1$, $S$ a profinite set and $V$ a $p$-Banach space, complete for a norm with $\|\lambda v\|=|\lambda|^p\|v\|$. Then $\mathrm{Ext}^i(\mathcal M_{p'}(S),V)=0$ for $i\ge1$ in condensed abelian groups. It implies that the $p$-liquid spaces form an abelian category closed under extensions. The proof, by reduction to $\mathbb Z((T))$-modules, was formalised in Lean (Liquid Tensor Experiment, Commelin et al., 2022).
needs: liquid-vector-space condensed-abelian-group ext-functor
Six functors for solid modules | thm | six-operations serre-duality
For a map $f:\mathrm{Spec}\,A\to\mathrm{Spec}\,R$ of finitely generated $\mathbb Z$-algebras there are functors $f_!:D(A_\blacksquare)\to D(R_\blacksquare)$ between derived categories of solid modules, satisfying the projection formula, with a right adjoint $f^!$. $f_!$ is the forgetful functor for finite $f$ and the left adjoint of $f^*$ for open immersions. For smooth $f$ of dimension $d$ one has $f^!\cong f^*\otimes\omega_{A/R}[d]$, which yields coherent duality without properness (Clausen–Scholze).
needs: analytic-ring total-derived-functor

## applied-category-theory
Compact closed category | def | cobordism-hypothesis
A symmetric monoidal category in which every object has a dual. Then it is closed, with internal Hom $X^*\otimes Y$. Finite-dimensional vector spaces, sets with relations and the category of bordisms are examples. In string diagrams, duals allow wires to bend, and an equation holds in all such categories iff its two diagrams are isomorphic as graphs with labelled boxes (Kelly–Laplaza).
needs: dual-object symmetric-monoidal-category closed-monoidal-category
Dagger compact category | def | hilbert-space quantum-channel
A compact closed category with an involution $f\mapsto f^\dagger$, a contravariant functor that is the identity on objects and compatible with $\otimes$, for which the symmetries are unitary and the evaluation is the dagger of the coevaluation up to symmetry (Abramsky–Coecke). In finite-dimensional Hilbert spaces $f^\dagger$ is the adjoint, and states are maps $\mathbf1\to X$. An equation holds in all such categories iff it holds in finite-dimensional Hilbert spaces (Selinger).
needs: compact-closed-category
ZX-calculus | def | quantum-computing
A graphical language for linear maps $(\mathbb C^2)^{\otimes m}\to(\mathbb C^2)^{\otimes n}$ generated by green spiders $|0\cdots0\rangle\langle0\cdots0|+e^{i\alpha}|1\cdots1\rangle\langle1\cdots1|$, the red ones defined likewise in the basis $|\pm\rangle$, and wires (Coecke–Duncan). Spiders of one colour that are connected fuse, adding phases. Every linear map between qubit spaces is represented by a diagram. Only the connectivity of a diagram matters, not its embedding in the plane.
needs: dagger-compact-category string-diagram
Completeness of the ZX-calculus | thm | quantum-computing
There are finite sets of rules by which any two ZX-diagrams for the same linear map can be transformed into each other. This was shown for phases in $\frac\pi2\mathbb Z$ (Backens 2014), for phases in $\frac\pi4\mathbb Z$, which describe an approximately universal set of quantum gates (Jeandel–Perdrix–Vilmart 2018), and for arbitrary phases (Hadzihasanovic–Ng–Wang 2018). It follows that equality of such maps can be proved by graph rewriting alone, without matrices.
needs: zx-calculus
Markov category | def | conditional-expectation sufficient-statistic
A symmetric monoidal category in which each object has a commutative comonoid structure, copying and discarding, compatible with $\otimes$, and discarding is natural (Cho–Jacobs, Fritz). In the category of measurable spaces and Markov kernels these are $x\mapsto\delta_{(x,x)}$ and integration to 1. A morphism is deterministic if it commutes with copying. Conditional independence, sufficiency and the de Finetti theorem have formulations in this language.
needs: symmetric-monoidal-category monoid-object
lean: CategoryTheory.MarkovCategory
Decorated cospan | def |
For a category $\mathcal C$ with finite colimits and a lax symmetric monoidal functor $F:(\mathcal C,+)\to(\mathrm{Set},\times)$ a cospan $X\to N\leftarrow Y$ with an element of $F(N)$. Composition is by pushout, with the decoration transported from $F(N)\times F(N')$. Isomorphism classes are the morphisms of a symmetric monoidal category (Fong). With $F(N)$ the set of resistor networks with node set $N$, composition glues circuits at their terminals.
needs: pullback-and-pushout monoidal-functor symmetric-monoidal-category
Graphical linear algebra | thm |
The PROP of linear relations over a field $k$, with morphisms $m\to n$ the subspaces of $k^m\times k^n$, is presented by generators for copying, discarding, addition, zero, their mirror images and scalars, with the equations of interacting Hopf algebras (Bonchi–Sobociński–Zanasi). Over $k(s)$ it gives a complete calculus for signal flow graphs of linear time-invariant systems.
needs: prop string-diagram vector-space
Functorial data model | def |
A database schema is a finitely presented category $\mathcal C$, with tables as objects and foreign keys as morphisms subject to equations, and an instance is a functor $I:\mathcal C\to\mathrm{Set}$ (Spivak). A functor $F:\mathcal C\to\mathcal D$ of schemas gives $\Delta_F$ by composition with $F$ and its adjoints $\Sigma_F\dashv\Delta_F\dashv\Pi_F$, the left and right Kan extensions, which express unions, joins and projections in data migration.
needs: kan-extension adjoint-functors
Lens (bidirectional transformation) | def | programming-languages backpropagation
A pair of maps $g:S\to A$ and $p:S\times A\to S$ that read and update a component. It is lawful if $g(p(s,a))=a$, $p(s,g(s))=s$ and $p(p(s,a),a')=p(s,a')$; lawful lenses on sets with $A$ nonempty are, up to isomorphism, projections $A\times C\to A$. Lenses $(S,S')\to(A,A')$ with $S\to A$, $S\times A'\to S'$ compose as in the chain rule; with $S'$, $A'$ spaces of gradients this is backpropagation.
needs: category

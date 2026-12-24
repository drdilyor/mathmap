## finite-group-representations
Group representation | def | character
A homomorphism $\rho:G\to GL(V)$ for a vector space $V$ over a field $k$; equivalently a $k[G]$-module. A morphism is a linear map commuting with $G$. The regular representation is $k[G]$ with $G$ acting by left multiplication; for finite $G$ and $k=\mathbb C$ it contains each irreducible $V_i$ with multiplicity $\dim V_i$. New representations arise as $V\oplus W$, $V\otimes W$ and $V^*$.
needs: group vector-space
lean: Representation
Irreducible representation | def | jacobson-radical
A nonzero representation whose only invariant subspaces are $0$ and itself. It is indecomposable if it is not a direct sum of two nonzero subrepresentations. Over $\mathbb F_p$ the group $\mathbb Z/p$ acts on $k^2$ by $\begin{pmatrix}1&a\\0&1\end{pmatrix}$, which is indecomposable but not irreducible. By the Jordan–Hölder theorem the irreducible composition factors of a finite-dimensional representation are unique up to order and isomorphism.
needs: group-representation
lean: Representation.IsIrreducible
Schur orthogonality relations | thm | peter-weyl-theorem
For irreducible complex characters of a finite group, $\frac1{|G|}\sum_g\chi_i(g)\overline{\chi_j(g)}=\delta_{ij}$ and $\sum_i\chi_i(g)\overline{\chi_i(h)}=|C_G(g)|$ if $g,h$ are conjugate, $0$ otherwise. Hence the multiplicity of $V_i$ in $V$ is $\langle\chi_V,\chi_i\rangle$, and $V$ is irreducible iff $\langle\chi_V,\chi_V\rangle=1$.
needs: character schurs-lemma irreducible-representation
lean: FDRep.char_orthonormal
Frobenius reciprocity | thm | adjoint-functors
For $H\le G$, $\mathrm{Hom}_G(\mathrm{Ind}_H^GW,V)\cong\mathrm{Hom}_H(W,\mathrm{Res}_HV)$. For finite $G$ over $\mathbb C$ this reads $\langle\mathrm{Ind}\,\psi,\chi\rangle_G=\langle\psi,\mathrm{Res}\,\chi\rangle_H$, with $\mathrm{Ind}\,\psi(g)=\frac1{|H|}\sum_{x\in G,\,x^{-1}gx\in H}\psi(x^{-1}gx)$. For subgroups of finite index induction is also right adjoint to restriction.
needs: induced-representation
lean: Rep.indResAdjunction
Mackey decomposition | thm | mackeys-imprimitivity-theorem
For subgroups $H,K$ of a finite group $G$ and a representation $W$ of $H$: $\mathrm{Res}_K\mathrm{Ind}_H^GW\cong\bigoplus_{KgH}\mathrm{Ind}_{K\cap gHg^{-1}}^K\mathrm{Res}\,{}^gW$, where ${}^gW$ is $W$ with $gHg^{-1}$ acting through conjugation by $g^{-1}$. Over $\mathbb C$, $\mathrm{Ind}_H^GW$ is irreducible iff $W$ is and, for each $g\notin H$, $W$ and ${}^gW$ have no common constituent on $H\cap gHg^{-1}$.
needs: induced-representation frobenius-reciprocity
Brauer's induction theorem | thm | artins-induction-theorem l-functions
Every complex character of a finite group is a $\mathbb Z$-linear combination of characters induced from one-dimensional characters of elementary subgroups, i.e. products $C\times P$ of a cyclic group $C$ and a $p$-group $P$ with $p\nmid|C|$. Consequences: every complex representation is realisable over $\mathbb Q(\zeta_m)$, $m$ the exponent of $G$, and Artin $L$-functions are meromorphic on $\mathbb C$.
needs: induced-representation character
Frobenius–Schur indicator | def | quadratic-forms
$\nu(\chi)=\frac1{|G|}\sum_g\chi(g^2)$ for an irreducible complex character $\chi$ of a finite group. It is $1$ if $V$ carries a nonzero invariant symmetric form (equivalently is defined over $\mathbb R$), $-1$ if a nonzero invariant alternating one, and $0$ if $\chi$ is not real-valued. $\sum_\chi\nu(\chi)\chi(1)=|\{g:g^2=1\}|$. The two-dimensional characters of $D_4$ and $Q_8$ have $\nu=1$ and $-1$.
needs: schur-orthogonality-relations

## modular-representation-theory
Brauer character | def | conjugacy-class
For a representation of a finite group $G$ over an algebraically closed field of characteristic $p$, the function on $p$-regular elements $g$ (order prime to $p$) that lifts the eigenvalues of $\rho(g)$ to roots of unity in characteristic $0$ and adds them. The irreducible Brauer characters form a basis of the class functions on $p$-regular elements, so the number of irreducible representations is the number of $p$-regular classes.
needs: character irreducible-representation
Decomposition matrix | def | specht-module
The matrix $D=(d_{\chi\varphi})$ with $\chi|_{p\text{-reg}}=\sum_\varphi d_{\chi\varphi}\varphi$, for $\chi$ irreducible complex and $\varphi$ irreducible Brauer characters. The entries are the multiplicities of composition factors in the reduction modulo $p$ of a lattice in the representation of $\chi$. The Cartan matrix $D^TD$ gives the composition factors of the projective indecomposables; its determinant is a power of $p$. For symmetric groups $D$ is not known in general.
needs: brauer-character
Projective indecomposable module | def | projective-resolution
An indecomposable summand $P$ of $k[G]$. For $G$ finite and $\operatorname{char}k=p$, $S\mapsto P_S$, the projective cover, is a bijection from simple modules to these, and $\mathrm{soc}\,P_S\cong P_S/\mathrm{rad}\,P_S\cong S$. If $k$ is algebraically closed, $k[G]\cong\bigoplus_SP_S^{\dim S}$. The order of a Sylow $p$-subgroup divides $\dim P$. For a $p$-group $k[G]$ is the only one.
needs: projective-module group-ring irreducible-representation
Vertex of a module | def | projective-module
For an indecomposable $k[G]$-module $M$ of finite dimension, $\operatorname{char}k=p$, a minimal subgroup $Q$ such that $M$ is a direct summand of $\mathrm{Ind}_Q^G\mathrm{Res}_QM$. It is a $p$-subgroup, unique up to conjugation (Green), and trivial iff $M$ is projective. A source is an indecomposable $k[Q]$-module $S$ with $M\mid\mathrm{Ind}_Q^GS$; it is unique up to conjugation by $N_G(Q)$.
needs: induced-representation
Defect group | def | sylow-theorems
For a block $B$ of $k[G]$, $\operatorname{char}k=p$, a minimal subgroup $D$ such that every $B$-module is a summand of a module induced from $D$. It is a $p$-subgroup, unique up to conjugation. If $|G|_p=p^a$ and $|D|=p^d$, then $p^{a-d}$ is the largest power of $p$ dividing all degrees of irreducible complex characters in $B$. $B$ has finitely many indecomposables iff $D$ is cyclic. The block of the trivial module has the Sylow $p$-subgroups as defect groups.
needs: block vertex-of-a-module
Brauer's main theorems | thm | fusion-system
Let $D$ be a $p$-subgroup of $G$, $\operatorname{char}k=p$. First: $b\mapsto b^G$ is a bijection from blocks of $N_G(D)$ with defect group $D$ to blocks of $G$ with defect group $D$. Second: for $u$ of order a power of $p$, generalised decomposition numbers $d^u_{\chi\varphi}$ vanish unless the block of $\varphi$ in $C_G(u)$ induces the block of $\chi$. Third: $b^G$ is the principal block iff $b$ is, for $b$ a block of $H\supseteq DC_G(D)$ with defect group $D$.
needs: defect-group decomposition-matrix
Green correspondence | thm | derived-categories
Let $Q$ be a $p$-subgroup of $G$ and $N_G(Q)\le H\le G$. For each indecomposable $k[G]$-module $M$ with vertex $Q$, $\mathrm{Res}_HM$ has exactly one summand $f(M)$ with vertex $Q$, and $M\mapsto f(M)$ is a bijection onto the indecomposable $k[H]$-modules with vertex $Q$. If distinct Sylow $p$-subgroups intersect trivially, it is induced by an equivalence of stable module categories for $H=N_G(P)$.
needs: vertex-of-a-module
Broué's abelian defect group conjecture | conj | chuang-rouquier-derived-equivalence
If a block $B$ of $k[G]$ has an abelian defect group $D$ and $b$ is its Brauer correspondent in $N_G(D)$, then $D^b(B)\simeq D^b(b)$. Known for cyclic $D$ (Rickard, Linckelmann), $p$-solvable groups (Harris–Linckelmann) and symmetric groups (Chuang–Rouquier); open in general. It implies equality of the numbers of irreducible characters and of simple modules in $B$ and $b$.
needs: brauers-main-theorems derived-categories
Alperin's weight conjecture | conj | mckay-conjecture
The number of simple $k[G]$-modules, $k$ algebraically closed of characteristic $p$, equals the number of conjugacy classes of pairs $(Q,S)$ with $Q\le G$ a $p$-subgroup and $S$ a simple projective $k[N_G(Q)/Q]$-module. A refinement counts block by block. Navarro and Tiep reduced it to a condition on finite simple groups; this is not verified for all of them, and the conjecture is open.
needs: projective-indecomposable-module

## lie-groups
Lie group | def | hilberts-fifth-problem
A group that is a smooth manifold with smooth multiplication and inverse. Continuous homomorphisms between Lie groups are smooth, and each Lie group has a unique compatible real analytic structure. Examples are $GL_n(\mathbb R)$, $O(n)$, $U(n)$, tori $\mathbb R^n/\mathbb Z^n$ and countable discrete groups. The universal cover of $SL_2(\mathbb R)$ is a Lie group that has no faithful finite-dimensional representation.
needs: smooth-manifolds group
lean: LieGroup
Lie algebra of a Lie group | def | exponential-map
$\mathrm{Lie}(G)=T_eG$ with the bracket of the corresponding left-invariant vector fields. For $G\subseteq GL_n(\mathbb R)$ it is $\{X:e^{tX}\in G\ \forall t\}$ with $[X,Y]=XY-YX$; e.g. $\mathfrak{so}(n)$ consists of the skew-symmetric matrices. A homomorphism $G\to H$ induces one $\mathrm{Lie}(G)\to\mathrm{Lie}(H)$, which determines it if $G$ is connected.
needs: lie-group lie-algebra vector-field
lean: GroupLieAlgebra
Adjoint representation | def | killing-form coadjoint-orbit
$\mathrm{Ad}:G\to GL(\mathfrak g)$, $\mathrm{Ad}(g)$ the differential at $e$ of $x\mapsto gxg^{-1}$; for matrices $\mathrm{Ad}(g)X=gXg^{-1}$. Its differential is $\operatorname{ad}X=[X,\cdot]$, and $\mathrm{Ad}(\exp X)=e^{\operatorname{ad}X}$. For connected $G$ the kernel is the centre. For $SU(2)$ it is the double cover onto $SO(3)$.
needs: lie-algebra-of-a-lie-group exponential-map
Cartan's closed subgroup theorem | thm | homogeneous-space
A closed subgroup $H$ of a Lie group $G$ is an embedded submanifold, hence a Lie group, with Lie algebra $\{X\in\mathfrak g:\exp(tX)\in H\ \forall t\in\mathbb R\}$. Every Lie subalgebra of $\mathfrak g$ is the Lie algebra of a unique connected immersed subgroup, which need not be closed: a line of irrational slope is dense in $\mathbb R^2/\mathbb Z^2$.
needs: lie-algebra-of-a-lie-group exponential-map
Lie's third theorem | thm | frobenius-theorem ados-theorem
Every finite-dimensional real Lie algebra $\mathfrak g$ is the Lie algebra of a simply connected Lie group $\tilde G$, unique up to isomorphism (Cartan). If $G$ is simply connected, $\mathrm{Hom}(G,H)\to\mathrm{Hom}(\mathfrak g,\mathfrak h)$ is bijective. The connected Lie groups with Lie algebra $\mathfrak g$ are the quotients $\tilde G/\Gamma$ by discrete central subgroups. The theorem fails for Banach–Lie algebras.
needs: lie-algebra-of-a-lie-group covering-space
Maximal compact subgroup | thm | cat-0-space
A Lie group $G$ with finitely many components has a maximal compact subgroup $K$. Every compact subgroup is conjugate to a subgroup of $K$, and $G$ is diffeomorphic to $K\times\mathbb R^n$ (Cartan, Iwasawa, Malcev, Mostow). For $GL_n(\mathbb R)$ it is $O(n)$, by the polar decomposition; for $GL_n(\mathbb C)$ it is $U(n)$. Over $\mathbb Q_p$ uniqueness fails: $SL_2(\mathbb Q_p)$ has two conjugacy classes.
needs: lie-group compact-space
Weyl integration formula | thm | weyl-character-formula gaussian-unitary-ensemble
For a compact connected Lie group $G$ with maximal torus $T$, Weyl group $W$, normalised Haar measures and a class function $f\in C(G)$: $\int_Gf=\frac1{|W|}\int_Tf(t)\prod_{\alpha\in\Phi}(1-\alpha(t))\,dt$, the product over all roots. For $U(n)$ the density is $\prod_{j<k}|e^{i\theta_j}-e^{i\theta_k}|^2$.
needs: maximal-torus haar-measure weyl-group
Classification of compact Lie groups | thm | exceptional-lie-algebras root-datum
Every compact connected Lie group is $(T\times K_1\times\cdots\times K_r)/F$ with $T$ a torus, $K_i$ simply connected, compact and simple, and $F$ a finite central subgroup. The $K_i$ are $SU(n)$ $(n\ge2)$, $Sp(n)$ $(n\ge2)$, $\mathrm{Spin}(n)$ $(n\ge7)$, and five exceptional groups $G_2,F_4,E_6,E_7,E_8$. Complexification gives a bijection with connected complex reductive groups.
needs: maximal-torus dynkin-diagram covering-space

## lie-algebras
Lie algebra | def | lie-groups
A vector space $\mathfrak g$ with a bilinear bracket satisfying $[x,x]=0$ and $[x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0$. An associative algebra becomes one with $[x,y]=xy-yx$. A representation is a homomorphism $\mathfrak g\to\mathfrak{gl}(V)$; the adjoint one is $\operatorname{ad}x=[x,\cdot]$. An ideal is a subspace $I$ with $[\mathfrak g,I]\subseteq I$. $\mathbb R^3$ with the cross product is isomorphic to $\mathfrak{so}(3)$.
needs: vector-space
lean: LieAlgebra
Solvable Lie algebra | def | solvable-group engels-theorem
One whose derived series $\mathfrak g^{(i+1)}=[\mathfrak g^{(i)},\mathfrak g^{(i)}]$ reaches $0$; it is nilpotent if $\mathfrak g_{i+1}=[\mathfrak g,\mathfrak g_i]$ does. Upper triangular matrices are solvable, strictly upper triangular ones nilpotent. The largest solvable ideal of a finite-dimensional $\mathfrak g$ is the radical. In characteristic $0$, $\mathfrak g$ is solvable iff $\kappa(x,[y,z])=0$ for all $x,y,z$, $\kappa$ the Killing form (Cartan).
needs: lie-algebra
lean: LieAlgebra.IsSolvable LieAlgebra.radical
Semisimple Lie algebra | def | weyls-complete-reducibility-theorem
In characteristic $0$, a finite-dimensional Lie algebra without nonzero solvable ideals. Equivalently it is a direct sum of simple ones, i.e. nonabelian Lie algebras whose only ideals are $0$ and themselves. Then $\mathfrak g=[\mathfrak g,\mathfrak g]$ and all derivations are inner. $\mathfrak{sl}_n$ is simple for $n\ge2$; $\mathfrak{gl}_n=\mathfrak{sl}_n\oplus k$ is not semisimple. It is reductive if its radical is its centre.
needs: solvable-lie-algebra
lean: LieAlgebra.IsSemisimple LieAlgebra.IsSimple
Poincaré–Birkhoff–Witt theorem | thm | koszul-duality
If $(x_i)_{i\in I}$ is a basis of a Lie algebra $\mathfrak g$ over a field and $I$ is totally ordered, the monomials $x_{i_1}\cdots x_{i_n}$ with $i_1\le\cdots\le i_n$ form a basis of $U(\mathfrak g)$. Hence $\mathfrak g\to U(\mathfrak g)$ is injective, $\operatorname{gr}U(\mathfrak g)\cong S(\mathfrak g)$, and $U(\mathfrak g)\cong U(\mathfrak a)\otimes U(\mathfrak b)$ as vector spaces if $\mathfrak g=\mathfrak a\oplus\mathfrak b$ with subalgebras $\mathfrak a,\mathfrak b$.
needs: universal-enveloping-algebra
Serre relations | thm | affine-lie-algebra
A complex semisimple Lie algebra with Cartan matrix $a_{ij}=\langle\alpha_j,\alpha_i^\vee\rangle$ is presented by generators $e_i,f_i,h_i$ and relations $[h_i,h_j]=0$, $[h_i,e_j]=a_{ij}e_j$, $[h_i,f_j]=-a_{ij}f_j$, $[e_i,f_j]=\delta_{ij}h_i$, and $(\operatorname{ad}e_i)^{1-a_{ij}}e_j=(\operatorname{ad}f_i)^{1-a_{ij}}f_j=0$ for $i\ne j$. Conversely the presentation yields a finite-dimensional semisimple Lie algebra for every Cartan matrix of finite type.
needs: cartan-subalgebra root-system
lean: Matrix.ToLieAlgebra
Classification of simple Lie algebras | thm | exceptional-lie-algebras symmetric-spaces
The finite-dimensional simple Lie algebras over $\mathbb C$ correspond to connected Dynkin diagrams: $\mathfrak{sl}_{n+1}$ $(A_n,n\ge1)$, $\mathfrak{so}_{2n+1}$ $(B_n,n\ge2)$, $\mathfrak{sp}_{2n}$ $(C_n,n\ge3)$, $\mathfrak{so}_{2n}$ $(D_n,n\ge4)$, and $\mathfrak e_6,\mathfrak e_7,\mathfrak e_8,\mathfrak f_4,\mathfrak g_2$ (Killing, Cartan). In low rank $\mathfrak{so}_5\cong\mathfrak{sp}_4$ and $\mathfrak{so}_6\cong\mathfrak{sl}_4$. The real simple ones, classified by Cartan, are these complex ones and their real forms.
needs: semisimple-lie-algebra dynkin-diagram serre-relations
Levi decomposition | thm | semidirect-product
A finite-dimensional Lie algebra over a field of characteristic $0$ is $\mathfrak g=\mathfrak s\ltimes\mathfrak r$ with $\mathfrak r$ its radical and $\mathfrak s$ a semisimple subalgebra. Any two such $\mathfrak s$ are conjugate under $e^{\operatorname{ad}x}$ with $x$ in the nilradical (Malcev). The proof uses $H^2(\mathfrak s,V)=0$ for finite-dimensional $V$. In characteristic $p$ the decomposition can fail.
needs: semisimple-lie-algebra
Ado's theorem | thm | lies-third-theorem
Every finite-dimensional Lie algebra over a field has a faithful finite-dimensional representation, so it is a subalgebra of some $\mathfrak{gl}_n$ (Ado in characteristic $0$, Iwasawa in characteristic $p$). The analogue for Lie groups is false: the universal cover of $SL_2(\mathbb R)$ is not a matrix group.
needs: lie-algebra
Harish-Chandra isomorphism | thm | casimir-element duflo-isomorphism
For $\mathfrak g=\mathfrak n^-\oplus\mathfrak h\oplus\mathfrak n^+$ complex semisimple, the projection $U(\mathfrak g)\to U(\mathfrak h)=S(\mathfrak h)$ along $\mathfrak n^-U(\mathfrak g)+U(\mathfrak g)\mathfrak n^+$, followed by the shift $\lambda\mapsto\lambda-\rho$, gives $Z(U(\mathfrak g))\cong S(\mathfrak h)^W$. So the centre acts on modules of highest weight $\lambda$ by a character $\chi_\lambda$, and $\chi_\lambda=\chi_\mu$ iff $\mu+\rho\in W(\lambda+\rho)$.
needs: universal-enveloping-algebra cartan-subalgebra weyl-group

## highest-weight-theory
Weight space | def | eigenvalue
For a representation $V$ of a complex semisimple Lie algebra $\mathfrak g$ with Cartan subalgebra $\mathfrak h$ and $\mu\in\mathfrak h^*$: $V_\mu=\{v:hv=\mu(h)v\ \forall h\in\mathfrak h\}$. If $V$ is finite-dimensional, $V=\bigoplus_\mu V_\mu$, the weights $\mu$ lie in the weight lattice, and $\dim V_\mu=\dim V_{w\mu}$ for $w$ in the Weyl group. The root space $\mathfrak g_\alpha$ maps $V_\mu$ to $V_{\mu+\alpha}$. The character is $\operatorname{ch}V=\sum_\mu\dim V_\mu\,e^\mu$.
needs: cartan-subalgebra
lean: LieModule.weightSpace
Dominant integral weight | def | lattice
A weight $\lambda\in\mathfrak h^*$ with $\langle\lambda,\alpha_i^\vee\rangle\in\mathbb Z_{\ge0}$ for all simple roots $\alpha_i$. These are the combinations $\sum n_i\omega_i$, $n_i\in\mathbb Z_{\ge0}$, of the fundamental weights defined by $\langle\omega_i,\alpha_j^\vee\rangle=\delta_{ij}$. One has $\rho=\sum\omega_i=\frac12\sum_{\alpha>0}\alpha$. The index of the root lattice in the weight lattice is the determinant of the Cartan matrix, $n+1$ for $A_n$.
needs: root-system
Highest weight module | def | affine-lie-algebra
A module over $\mathfrak g=\mathfrak n^-\oplus\mathfrak h\oplus\mathfrak n^+$ generated by a vector $v\ne0$ with $\mathfrak n^+v=0$ and $hv=\lambda(h)v$ for $h\in\mathfrak h$. Then $V=U(\mathfrak n^-)v$, $\dim V_\lambda=1$, all weights are in $\lambda-\sum\mathbb Z_{\ge0}\alpha_i$, and $V$ has a unique maximal proper submodule. Every highest weight module of weight $\lambda$ is a quotient of the Verma module $M(\lambda)$.
needs: weight-space universal-enveloping-algebra
Theorem of the highest weight | thm | borel-weil-bott-theorem classification-of-compact-lie-groups
For a complex semisimple Lie algebra $\mathfrak g$, $\lambda\mapsto L(\lambda)$ is a bijection from dominant integral weights to isomorphism classes of finite-dimensional irreducible representations; $L(\lambda)$ is the irreducible module of highest weight $\lambda$ (Cartan). For a connected compact group one takes the dominant weights that are characters of the maximal torus. For $\mathfrak{sl}_n$ they correspond to partitions with at most $n-1$ parts.
needs: highest-weight-module dominant-integral-weight
Kostant's multiplicity formula | thm | weyl-character-formula
$\dim V(\lambda)_\mu=\sum_{w\in W}\varepsilon(w)\,P\big(w(\lambda+\rho)-(\mu+\rho)\big)$ for the irreducible representation of dominant integral highest weight $\lambda$, where $P(\nu)$ is the number of ways to write $\nu$ as a sum of positive roots with nonnegative integer multiplicities. It follows by expanding the denominator in Weyl's character formula.
needs: theorem-of-the-highest-weight weyl-group
Gelfand–Tsetlin basis | def | young-tableau
The irreducible representation $V(\lambda)$ of $GL_n(\mathbb C)$, $\lambda_1\ge\cdots\ge\lambda_n$, restricts to $GL_{n-1}(\mathbb C)$ as the multiplicity-free sum of $V(\mu)$ with $\lambda_1\ge\mu_1\ge\lambda_2\ge\cdots\ge\mu_{n-1}\ge\lambda_n$. Iterating down to $GL_1$ gives a basis, unique up to scalars, indexed by triangular arrays of interlacing integers; for partitions $\lambda$ these correspond to semistandard tableaux of shape $\lambda$.
needs: theorem-of-the-highest-weight
Littelmann path model | thm | crystal-basis littlewood-richardson-rule
Let $\pi_\lambda(t)=t\lambda$ on $[0,1]$, $\lambda$ dominant integral, and let $B_\lambda$ be the set of paths obtained from $\pi_\lambda$ by Littelmann's root operators. Then $\operatorname{ch}V(\lambda)=\sum_{\eta\in B_\lambda}e^{\eta(1)}$, and $V(\mu)\otimes V(\lambda)=\bigoplus_\eta V(\mu+\eta(1))$ over those $\eta\in B_\lambda$ for which $\mu+\eta(t)$ is dominant for all $t$. It holds for all symmetrisable Kac–Moody algebras.
needs: theorem-of-the-highest-weight

## algebraic-groups
Linear algebraic group | def | affine-group-scheme
Over an algebraically closed field $k$, an affine variety with a group structure given by morphisms; equivalently a Zariski closed subgroup of some $GL_n(k)$. The identity component $G^\circ$ is normal of finite index. Over a general field one takes smooth affine group schemes of finite type. Examples: $\mathbb G_a=(k,+)$, $\mathbb G_m=k^\times$, $SL_n$, $Sp_{2n}$. Representations are required to be morphisms $G\to GL(V)$.
needs: affine-variety group
Jordan–Chevalley decomposition | thm | jordan-normal-form
An endomorphism $x$ of a finite-dimensional vector space over a perfect field is uniquely $x=s+n$ with $s$ semisimple, $n$ nilpotent, $sn=ns$; both are polynomials in $x$. For invertible $x$ this gives $x=su$ with $u=1+s^{-1}n$ unipotent. In a linear algebraic group $G$ the parts $s,u$ of $g\in G(k)$ lie in $G(k)$, do not depend on the embedding in $GL_n$, and are preserved by homomorphisms.
needs: linear-algebraic-group eigenvalue
lean: Module.End.exists_isNilpotent_isSemisimple Module.End.isNilpotent_isSemisimple_unique
Algebraic torus | def | toric-geometry
An algebraic group over $k$ that becomes isomorphic to $\mathbb G_m^n$ over a separable closure $k_s$; it is split if this holds over $k$. Representations of a split torus are direct sums of characters. $T\mapsto X^*(T)=\mathrm{Hom}_{k_s}(T,\mathbb G_m)$ is an antiequivalence with free $\mathbb Z$-modules of finite rank with continuous action of $\mathrm{Gal}(k_s/k)$. Over $\mathbb R$ the group $SO(2)$ is a nonsplit torus of dimension 1.
needs: linear-algebraic-group
Parabolic subgroup | def | tits-building
A closed subgroup $P$ of a connected linear algebraic group $G$ for which $G/P$ is complete; equivalently $P$ contains a Borel subgroup. For reductive $G$ over an algebraically closed field conjugacy classes correspond to subsets of the simple roots, and $P=L\ltimes U$ with $U$ the unipotent radical and $L$ a reductive Levi subgroup. In $GL_n$ these are the stabilisers of partial flags. $P$ is connected and its own normaliser.
needs: borel-subgroup
Root datum | def | langlands-dual-group
A quadruple $(X,\Phi,X^\vee,\Phi^\vee)$ of free abelian groups of finite rank in duality, finite subsets, and a bijection $\alpha\mapsto\alpha^\vee$ with $\langle\alpha,\alpha^\vee\rangle=2$, such that the reflections $x\mapsto x-\langle x,\alpha^\vee\rangle\alpha$ and their duals preserve $\Phi$ and $\Phi^\vee$. A reductive group with maximal torus $T$ gives $X=X^*(T)$, $X^\vee=X_*(T)$. $SL_2$ and $PGL_2$ have the same root system but different root data.
needs: root-system
lean: RootDatum
Chevalley's classification of reductive groups | thm | group-scheme classification-of-compact-lie-groups
Over an algebraically closed field $k$ of any characteristic, $(G,T)\mapsto(X^*(T),\Phi,X_*(T),\Phi^\vee)$ induces a bijection from connected reductive groups up to isomorphism to reduced root data up to isomorphism. The same holds for split reductive groups over any field. Each reduced root datum comes from a split reductive group scheme over $\mathbb Z$ (Chevalley, Demazure).
needs: reductive-group root-datum algebraic-torus
Bruhat decomposition | thm | bn-pair gaussian-elimination
For a connected reductive group $G$ over an algebraically closed field, with Borel subgroup $B\supset T$ and $W=N_G(T)/T$: $G=\bigsqcup_{w\in W}BwB$, and $BwB/B\cong\mathbb A^{\ell(w)}$. The cell of the longest element is open. For split $G$ over a field $k$ the same holds for $G(k)$, so $|G(\mathbb F_q)/B(\mathbb F_q)|=\sum_wq^{\ell(w)}$.
needs: borel-subgroup reductive-group weyl-group
Borel fixed point theorem | thm | flag-variety
A connected solvable linear algebraic group over an algebraically closed field, acting on a nonempty complete variety, has a fixed point. Applied to the flag variety of $GL_n$ it gives the Lie–Kolchin theorem: a connected solvable closed subgroup of $GL_n$ is conjugate to a group of upper triangular matrices. Applied to $G/B$ it shows that all Borel subgroups of $G$ are conjugate. For the additive group acting on $\mathbb A^1$, which is not complete, it fails.
needs: linear-algebraic-group solvable-group proper-morphism
Borel–Harish-Chandra theorem | thm | margulis-superrigidity
Let $G$ be a linear algebraic group over $\mathbb Q$ with connected component $G^\circ$. An arithmetic subgroup $\Gamma$ has finite covolume in $G(\mathbb R)$ iff $G^\circ$ has no nontrivial character defined over $\mathbb Q$; this holds for semisimple $G$. For $G$ connected and reductive with this property, $G(\mathbb R)/\Gamma$ is compact iff $G(\mathbb Q)$ has no unipotent element other than $1$. Arithmetic groups are finitely presented. $SL_n(\mathbb Z)$ has finite covolume and is not cocompact for $n\ge2$.
needs: arithmetic-group reductive-group haar-measure
Weyl module | def | borel-weil-bott-theorem specht-module
For $G$ reductive over an algebraically closed field $k$ and $\lambda$ dominant, the module $V(\lambda)=H^0(G/B,L)^*$, $L$ the line bundle for which $V(\lambda)$ has highest weight $\lambda$. Its character is given by Weyl's formula, and it has a unique simple quotient $L(\lambda)$; these are all simple $G$-modules. In characteristic $p$ $V(\lambda)$ may be reducible. Lusztig's formula for $\operatorname{ch}L(\lambda)$ holds for $p$ large relative to the root system, not for all $p\ge h$.
needs: theorem-of-the-highest-weight flag-variety reductive-group

## finite-groups-of-lie-type
Steinberg endomorphism | def |
An endomorphism $F$ of a linear algebraic group $G$ over $\overline{\mathbb F}_p$ some power of which is the Frobenius map of an $\mathbb F_q$-structure on $G$. The standard one on $GL_n$ is $(a_{ij})\mapsto(a_{ij}^q)$; composing it with inverse transpose gives another one, with fixed points the unitary group $U_n(q)$. The group $G^F$ of fixed points is finite.
needs: linear-algebraic-group finite-field
Finite group of Lie type | def | classification-of-finite-simple-groups
$G^F$ for a connected reductive group $G$ over $\overline{\mathbb F}_p$ and a Steinberg endomorphism $F$. Examples are $GL_n(q)$, of order $\prod_{i=0}^{n-1}(q^n-q^i)$, $Sp_{2n}(q)$, $U_n(q)$, $E_8(q)$, and the Suzuki and Ree groups. If $G$ is simple and simply connected, $G^F$ modulo its centre is a nonabelian simple group with finitely many exceptions such as $SL_2(2)$ and $SL_2(3)$ (Tits).
needs: steinberg-endomorphism reductive-group
Lang–Steinberg theorem | thm | galois-cohomology
If $G$ is a connected linear algebraic group over $\overline{\mathbb F}_p$ and $F$ a Steinberg endomorphism, then $g\mapsto g^{-1}F(g)$ is surjective $G\to G$. Hence every nonempty homogeneous $G$-variety with a compatible action of $F$ has an $F$-fixed point; in particular $G$ has $F$-stable Borel subgroups and $F$-stable maximal tori in them. For Frobenius maps it says that $H^1(\mathbb F_q,G)=1$ (Lang).
needs: steinberg-endomorphism
BN-pair | def | bruhat-decomposition tits-building
Subgroups $B,N$ generating $G$ with $B\cap N\trianglelefteq N$, and a set $S$ of involutions generating $W=N/(B\cap N)$, such that $sBw\subseteq BwB\cup BswB$ and $sBs\ne B$ for $s\in S$, $w\in W$. Then $(W,S)$ is a Coxeter system and $G=\bigsqcup_wBwB$. If $G$ is perfect, $B$ is solvable with $\bigcap_ggBg^{-1}=1$, and $(W,S)$ is irreducible, then $G$ is simple (Tits). $G^F$ has a BN-pair.
needs: coxeter-group normal-subgroup
Harish-Chandra induction | def | parabolic-induction
For an $F$-stable parabolic $P=LU$ with $F$-stable Levi subgroup $L$, $R_L^G$ inflates a representation of $L^F$ to $P^F$ and induces to $G^F$; its adjoint is $V\mapsto V^{U^F}$. An irreducible representation is cuspidal if $V^{U^F}=0$ for all such $P\ne G$. Every irreducible one is a constituent of $R_L^G\sigma$ with $\sigma$ cuspidal, and $(L,\sigma)$ is unique up to conjugation by $G^F$.
needs: finite-group-of-lie-type parabolic-subgroup induced-representation
Steinberg representation | def | tits-building
The irreducible complex representation $\mathrm{St}$ of a finite group of Lie type $G^F$ with character $\sum_{J\subseteq S}(-1)^{|J|}\mathrm{Ind}_{P_J^F}^{G^F}1$, where $S$ is the set of $F$-orbits of simple roots and $P_J$ the $F$-stable parabolic subgroup of type $J$ containing a fixed $F$-stable Borel subgroup. Its degree is the $p$-part of $|G^F|$, and its reduction modulo $p$ is irreducible and projective. It is the top reduced homology of the building (Solomon–Tits). For $GL_2(q)$ its dimension is $q$.
needs: harish-chandra-induction
Irreducible characters of GL2(q) | thm | character-table
$GL_2(\mathbb F_q)$ has $q^2-1$ irreducible complex characters: $q-1$ of degree 1; $q-1$ of degree $q$, the twists of the Steinberg character; $\frac{(q-1)(q-2)}2$ of degree $q+1$, induced from characters $(\alpha,\beta)$, $\alpha\ne\beta$, of the diagonal torus inflated to the Borel subgroup; and $\frac{q(q-1)}2$ cuspidal ones of degree $q-1$, indexed by pairs $\{\theta,\theta^q\}$ of characters of $\mathbb F_{q^2}^\times$ with $\theta\ne\theta^q$.
needs: harish-chandra-induction character
Deligne–Lusztig variety | def | schubert-variety
For $w\in W$, $X_w=\{B'\in G/B:B'\text{ and }F(B')\text{ are in relative position }w\}$, a smooth variety of dimension $\ell(w)$ on which $G^F$ acts. $X_1$ is the finite set of $F$-stable Borel subgroups. For $SL_2$ and $w\ne1$ it is $\mathbb P^1\setminus\mathbb P^1(\mathbb F_q)$, with étale covering the curve $xy^q-x^qy=1$ of group $\mu_{q+1}$. In general $X_w$ has a covering with group $T_w^F$, $T_w$ a torus of type $w$.
needs: finite-group-of-lie-type bruhat-decomposition flag-variety
Deligne–Lusztig character | thm | character-sheaf
For an $F$-stable maximal torus $T$ and $\theta\in\widehat{T^F}$, $R_T^\theta=\sum_i(-1)^i[H^i_c(Y,\overline{\mathbb Q}_\ell)_\theta]$ with $Y$ the covering of a Deligne–Lusztig variety with group $T^F$. $\langle R_T^\theta,R_{T'}^{\theta'}\rangle$ is the number of $w\in W(T,T')^F$ with ${}^w\theta=\theta'$, $W(T,T')=\{g:gTg^{-1}=T'\}/T$. If no $w\ne1$ in $W(T)^F$ fixes $\theta$, then $\pm R_T^\theta$ is irreducible. Every irreducible character occurs in some $R_T^\theta$.
needs: deligne-lusztig-variety etale-cohomology character algebraic-torus
Lusztig's Jordan decomposition of characters | thm | langlands-dual-group
The irreducible characters of $G^F$ are partitioned into series $\mathcal E(G^F,s)$, $s$ running over semisimple classes of the dual group $G^{*F^*}$. If the centre of $G$ is connected, $\mathcal E(G^F,s)$ is in bijection with the unipotent characters of $C_{G^*}(s)^{F^*}$, i.e. the constituents of $R_T^1$; degrees are multiplied by the $p'$-part of $|G^{*F^*}|/|C_{G^*}(s)^{F^*}|$. Unipotent characters of $GL_n(q)$ correspond to partitions of $n$.
needs: deligne-lusztig-character root-datum jordan-chevalley-decomposition

## kac-moody-algebras
Generalised Cartan matrix | def | cluster-algebras
An integer matrix $A=(a_{ij})$ with $a_{ii}=2$, $a_{ij}\le0$ for $i\ne j$, and $a_{ij}=0$ iff $a_{ji}=0$. It is symmetrisable if $DA$ is symmetric for some invertible diagonal $D$. An indecomposable one is of finite type (all principal minors positive), affine type ($\det A=0$, proper principal minors positive), or indefinite type. $\begin{pmatrix}2&-a\\-b&2\end{pmatrix}$ with $a,b\ge1$ has these types for $ab<4$, $ab=4$, $ab>4$.
needs: dynkin-diagram
Kac–Moody algebra | def | serre-relations
For an $n\times n$ generalised Cartan matrix $A$ of rank $r$, let $\mathfrak h$ have dimension $2n-r$, with independent $\alpha_i\in\mathfrak h^*$, $\alpha_i^\vee\in\mathfrak h$, $\alpha_j(\alpha_i^\vee)=a_{ij}$. $\mathfrak g(A)$ is generated by $\mathfrak h,e_i,f_i$ with $[h,e_i]=\alpha_i(h)e_i$, $[h,f_i]=-\alpha_i(h)f_i$, $[e_i,f_j]=\delta_{ij}\alpha_i^\vee$, $[\mathfrak h,\mathfrak h]=0$, modulo the largest ideal meeting $\mathfrak h$ in $0$. For symmetrisable $A$ this ideal is generated by the Serre relations (Gabber–Kac).
needs: generalised-cartan-matrix lie-algebra
Real and imaginary roots | def | kacs-theorem
The root spaces of $\mathfrak g(A)$ for its Cartan subalgebra are finite-dimensional. Roots in the Weyl group orbits of simple roots are real, with one-dimensional root spaces; the others are imaginary, and all their nonzero integer multiples are roots. For an invariant form on symmetrisable $\mathfrak g(A)$ real roots have $(\alpha,\alpha)>0$, imaginary ones $(\alpha,\alpha)\le0$. For $\widehat{\mathfrak g}$, $\mathfrak g$ simple of rank $\ell$, the roots are $\alpha+n\delta$, and $n\delta$, $n\ne0$, with multiplicity $\ell$.
needs: kac-moody-algebra weyl-group
Integrable highest weight module | def | theorem-of-the-highest-weight
The irreducible highest weight module $L(\Lambda)$ of a Kac–Moody algebra for $\Lambda(\alpha_i^\vee)\in\mathbb Z_{\ge0}$ for all $i$; exactly then all $e_i,f_i$ act locally nilpotently on it. In the affine case the central element $c$ acts by an integer $k\ge0$, the level. At level $k$, $\widehat{\mathfrak{sl}}_2$ has $k+1$ of them up to the action of the derivation. They are the analogues of finite-dimensional irreducibles.
needs: kac-moody-algebra highest-weight-module
Weyl–Kac character formula | thm | macdonald-identities
For symmetrisable $\mathfrak g(A)$ and dominant integral $\Lambda$: $\operatorname{ch}L(\Lambda)=\sum_{w\in W}\varepsilon(w)e^{w(\Lambda+\rho)-\rho}\prod_{\alpha>0}(1-e^{-\alpha})^{-\operatorname{mult}\alpha}$, where $\rho(\alpha_i^\vee)=1$ for all $i$ (Kac). $\Lambda=0$ gives the denominator identity $\prod_{\alpha>0}(1-e^{-\alpha})^{\operatorname{mult}\alpha}=\sum_w\varepsilon(w)e^{w\rho-\rho}$.
needs: integrable-highest-weight-module real-and-imaginary-roots weyl-character-formula
Kac–Peterson modularity | thm | verlinde-formula zhus-modularity-theorem
The normalised characters $\chi_\Lambda(\tau)=\operatorname{tr}_{L(\Lambda)}q^{L_0-c/24}$, with a variable in $\mathfrak h$ included, of the level $k$ integrable modules of $\widehat{\mathfrak g}$ span a finite-dimensional representation of $SL_2(\mathbb Z)$. For $\widehat{\mathfrak{sl}}_2$ the matrix of $\tau\mapsto-1/\tau$ is $S_{ab}=\sqrt{\frac2{k+2}}\sin\frac{\pi(a+1)(b+1)}{k+2}$, $0\le a,b\le k$. The proof writes characters as quotients of theta functions.
needs: weyl-kac-character-formula theta-function sugawara-construction
Sugawara construction | thm | casimir-element conformal-field-theory
Let $\widehat{\mathfrak g}$, $\mathfrak g$ simple, act at level $k\ne-h^\vee$ on a module on which each vector is killed by $\mathfrak g\otimes t^n\mathbb C[t]$ for $n$ large. With dual bases $J^a,J_a$ of $\mathfrak g$ for the form with $(\theta,\theta)=2$, $L_n=\frac1{2(k+h^\vee)}\sum_a\sum_m:J^a_mJ_{a,n-m}:$ defines a representation of the Virasoro algebra with $c=\frac{k\dim\mathfrak g}{k+h^\vee}$, and $[L_n,x_m]=-m\,x_{n+m}$. Here $h^\vee$ is the dual Coxeter number.
needs: affine-lie-algebra virasoro-algebra
Generalised Kac–Moody algebra | def | monster-lie-algebra
Borcherds's extension of Kac–Moody algebras in which simple roots may be imaginary: symmetrised Cartan matrices are real symmetric with $a_{ij}\le0$ for $i\ne j$, and $a_{ii}\le0$ is allowed; if $a_{ii}>0$ then $2a_{ij}/a_{ii}\in\mathbb Z$. The character formula acquires a factor summing over sets of pairwise orthogonal imaginary simple roots. The Monster Lie algebra and the fake Monster Lie algebra are examples with explicitly known denominator identities.
needs: kac-moody-algebra real-and-imaginary-roots

## vertex-algebras
Vertex algebra | def | quantum-field-theory
A vector space $V$ with $\mathbf 1\in V$, $T\in\mathrm{End}V$ and a linear map $a\mapsto Y(a,z)=\sum_{n\in\mathbb Z}a_{(n)}z^{-n-1}$, $Y(a,z)b\in V((z))$, such that $Y(\mathbf 1,z)=1$, $Y(a,z)\mathbf 1\in a+zV[[z]]$, $T\mathbf 1=0$, $[T,Y(a,z)]=\partial_zY(a,z)$, and $(z-w)^N[Y(a,z),Y(b,w)]=0$ for $N\gg0$ depending on $a,b$. If $N=0$ always suffices, it is a commutative algebra with derivation $T$ and $Y(a,z)b=(e^{zT}a)b$.
needs: vector-space
Operator product expansion in a vertex algebra | thm | conformal-bootstrap
In a vertex algebra $Y(a,z)Y(b,w)\sim\sum_{n\ge0}\frac{Y(a_{(n)}b,w)}{(z-w)^{n+1}}$, a finite sum, the difference being the normally ordered product, regular at $z=w$. The singular part is equivalent to the commutators $[a_{(m)},b_{(n)}]=\sum_{j\ge0}\binom mj(a_{(j)}b)_{(m+n-j)}$. A free boson has $a(z)a(w)\sim(z-w)^{-2}$, a Virasoro field $T(z)T(w)\sim\frac{c/2}{(z-w)^4}+\frac{2T(w)}{(z-w)^2}+\frac{\partial T(w)}{z-w}$.
needs: vertex-algebra
Borcherds identity | thm | lie-algebra
In a vertex algebra, for all $a,b,c$ and $m,n,k\in\mathbb Z$: $\sum_{j\ge0}\binom mj(a_{(n+j)}b)_{(m+k-j)}c=\sum_{j\ge0}(-1)^j\binom nj\big(a_{(m+n-j)}b_{(k+j)}c-(-1)^nb_{(n+k-j)}a_{(m+j)}c\big)$. With the vacuum axioms it is equivalent to locality and translation covariance. For $n=0$ it is the commutator formula; $m=0$ expresses $(a_{(n)}b)_{(k)}$ by modes of $a$ and $b$. In particular $V/TV$ is a Lie algebra under $a_{(0)}b$.
needs: vertex-algebra
Vertex operator algebra | def | conformal-field-theory
A vertex algebra with a conformal vector $\omega$, $Y(\omega,z)=\sum L_nz^{-n-2}$, whose modes satisfy the Virasoro relations with central charge $c$, such that $L_{-1}=T$, $L_0$ is diagonalisable with integer eigenvalues bounded below, and the eigenspaces $V_n$ are finite-dimensional. If $a\in V_d$, then $a_{(n)}$ maps $V_m$ to $V_{m+d-n-1}$. The character is $\operatorname{tr}_Vq^{L_0-c/24}$.
needs: vertex-algebra virasoro-algebra
Module over a vertex algebra | def | knizhnik-zamolodchikov-equations
A vector space $M$ with fields $Y_M(a,z)=\sum a^M_{(n)}z^{-n-1}$, linear in $a\in V$, $Y_M(a,z)m\in M((z))$, such that $Y_M(\mathbf 1,z)=1$ and the Borcherds identity holds with $c\in M$. The fusion rule $N_{ij}^k$ is the dimension of the space of intertwining operators of type $\binom{k}{i\;j}$, fields $M_i\otimes M_j\to M_k\{z\}$ satisfying the analogous identity.
needs: borcherds-identity
Affine vertex algebra | def | integrable-highest-weight-module
$V^k(\mathfrak g)=U(\widehat{\mathfrak g})\otimes_{U(\mathfrak g[t]\oplus\mathbb Cc)}\mathbb C_k$, generated by fields $x(z)$, $x\in\mathfrak g$, with $x(z)y(w)\sim\frac{[x,y](w)}{z-w}+\frac{k(x,y)}{(z-w)^2}$. For $k\ne-h^\vee$ it is a vertex operator algebra by the Sugawara construction. For $\mathfrak g$ simple and $k\in\mathbb Z_{>0}$ the irreducible modules of its simple quotient $V_k(\mathfrak g)$ are the integrable highest weight $\widehat{\mathfrak g}$-modules of level $k$ (Frenkel–Zhu).
needs: operator-product-expansion-in-a-vertex-algebra affine-lie-algebra
Virasoro vertex algebra | def | conformal-field-theory ising-model
The Virasoro module generated by $v$ with $cv=c_0v$ and $L_nv=0$ for $n\ge-1$, and no further relations; its simple quotient is $L(c_0,0)$. The latter is rational iff $c_0=1-\frac{6(p-q)^2}{pq}$ with coprime $p,q\ge2$ (Wang), the minimal models. Then it has $\frac{(p-1)(q-1)}2$ irreducible modules. $(p,q)=(3,4)$ gives $c_0=\frac12$ with lowest weights $0,\frac12,\frac1{16}$, the Ising model.
needs: vertex-operator-algebra rational-vertex-operator-algebra
Lattice vertex algebra | def | leech-lattice theta-function
For an even lattice $L$: $V_L=S(\mathfrak h\otimes t^{-1}\mathbb C[t^{-1}])\otimes\mathbb C_\varepsilon[L]$, $\mathfrak h=L\otimes\mathbb C$, $\varepsilon$ a 2-cocycle with $\varepsilon(\alpha,\beta)/\varepsilon(\beta,\alpha)=(-1)^{(\alpha,\beta)}$, and $Y(e^\alpha,z)=e^\alpha z^\alpha\exp\big(\sum_{n>0}\frac{\alpha_{-n}}nz^n\big)\exp\big(-\sum_{n>0}\frac{\alpha_n}nz^{-n}\big)$. For $L$ positive definite its character is $\theta_L/\eta^{\operatorname{rk}L}$. For a root lattice of type $A,D,E$ it is $V_1(\mathfrak g)$ (Frenkel–Kac, Segal).
needs: vertex-operator-algebra heisenberg-vertex-algebra lattice
Zhu algebra | def | universal-enveloping-algebra
For a vertex operator algebra $V$ the associative algebra $A(V)=V/O(V)$ with $a*b=\operatorname{Res}_z\frac{(1+z)^d}zY(a,z)b$ for $a\in V_d$, $O(V)$ spanned by the elements $\operatorname{Res}_z\frac{(1+z)^d}{z^2}Y(a,z)b$. Its simple modules correspond to the irreducible $V$-modules $M=\bigoplus_{n\ge0}M(n)$ graded compatibly, by $M\mapsto M(0)$ (Zhu). $A(V^k(\mathfrak g))=U(\mathfrak g)$; for the universal Virasoro vertex algebra it is $\mathbb C[x]$.
needs: vertex-operator-algebra module-over-a-vertex-algebra
Rational vertex operator algebra | def | artin-wedderburn-theorem
A vertex operator algebra all of whose $\mathbb Z_{\ge0}$-gradable modules are direct sums of irreducible ones. It then has finitely many irreducible modules, and $A(V)$ is finite-dimensional semisimple. $V$ is $C_2$-cofinite if $\dim V/\operatorname{span}\{a_{(-2)}b\}<\infty$. Both hold for $V_L$ with $L$ positive definite even, for $V_k(\mathfrak g)$ with $k\in\mathbb Z_{>0}$, and for the simple Virasoro minimal models.
needs: zhu-algebra
Zhu's modularity theorem | thm | modular-forms
Let $V$ be a rational, $C_2$-cofinite vertex operator algebra, with $V_n=0$ for $n<0$ and irreducible modules $M_1,\dots,M_r$. The series $\operatorname{tr}_{M_i}q^{L_0-c/24}$ converge for $|q|<1$, $q=e^{2\pi i\tau}$, and their span is invariant under $SL_2(\mathbb Z)$ acting on $\tau$. For $a\in V_d$ with $L_na=0$ for $n>0$ the span of the functions $\operatorname{tr}_{M_i}a_{(d-1)}q^{L_0-c/24}$ is invariant with weight $d$.
needs: rational-vertex-operator-algebra module-over-a-vertex-algebra
Huang's theorem on modular tensor categories | thm | verlinde-formula
Let $V$ be a simple, rational, $C_2$-cofinite vertex operator algebra with $V_n=0$ for $n<0$, $V_0=\mathbb C\mathbf 1$, and $V$ isomorphic to its contragredient module. Then the $V$-modules form a modular tensor category, with $\otimes$ representing intertwining operators and braiding given by analytic continuation of their products. Its $S$-matrix is, up to normalisation, that of the characters, which proves the Verlinde formula for $V$.
needs: zhus-modularity-theorem modular-tensor-category
W-algebra | def | nilpotent-orbit geometric-langlands-correspondence
$W^k(\mathfrak g,f)$, for $\mathfrak g$ simple and $f$ nilpotent, is the cohomology of a BRST complex built from $V^k(\mathfrak g)$ (quantum Drinfeld–Sokolov reduction). For $\mathfrak g=\mathfrak{sl}_2$ and $f\ne0$ it is the universal Virasoro vertex algebra with $c=1-\frac{6(k+1)^2}{k+2}$. For principal $f$, $W^k(\mathfrak g)\cong W^{k'}({}^L\mathfrak g)$ if $r^\vee(k+h^\vee)(k'+{}^Lh^\vee)=1$, $r^\vee$ the lacing number (Feigin–Frenkel).
needs: affine-vertex-algebra

## moonshine
Hauptmodul | def | j-invariant
Let $\Gamma\subset SL_2(\mathbb R)$ be commensurable with $SL_2(\mathbb Z)$ such that the compactification of $\Gamma\backslash\mathbb H$ has genus $0$. A generator of its field of meromorphic functions is a Hauptmodul; if the stabiliser of $\infty$ is generated by $\pm1$ and $\tau\mapsto\tau+1$ there is a unique one of the form $q^{-1}+O(q)$. For $SL_2(\mathbb Z)$ it is $J=j-744$, for $\Gamma_0(2)$ it is $\eta(\tau)^{24}/\eta(2\tau)^{24}+24$.
needs: modular-curve riemann-surfaces
Moonshine module | def | leech-lattice
The vertex operator algebra $V^\natural$ of central charge $24$ constructed by Frenkel, Lepowsky and Meurman from the lattice vertex algebra of the Leech lattice by orbifolding the involution lifting $-1$. Its character is $J(\tau)=q^{-1}+196884q+\cdots$, its weight one space is $0$, its automorphism group is the Monster, and it is its only irreducible module. They conjectured that these properties, without the automorphism group, characterise it.
needs: lattice-vertex-algebra monster-group
McKay–Thompson series | def | character
$T_g(\tau)=\sum_{n\ge-1}\operatorname{tr}(g|V^\natural_n)q^n$ for $g$ in the Monster, $V^\natural_n$ of dimension the coefficient of $q^n$ in $J$. It depends only on the conjugacy class of $g$ and has integer coefficients; $T_1=J$. For the class $2B$ it is $\eta(\tau)^{24}/\eta(2\tau)^{24}+24=q^{-1}+276q-2048q^2+\cdots$. The 194 classes give 171 different functions.
needs: moonshine-module dedekind-eta-function
Monster Lie algebra | def | weyl-kac-character-formula
A generalised Kac–Moody algebra with action of the Monster, graded by $\mathbb Z^2$, with $\mathfrak m_{(m,n)}\cong V^\natural_{mn}$ for $(m,n)\ne(0,0)$ and $\dim\mathfrak m_{(0,0)}=2$. Its denominator identity is $p^{-1}\prod_{m>0,\,n\in\mathbb Z}(1-p^mq^n)^{c(mn)}=J(p)-J(q)$, $J=\sum c(n)q^n$. Borcherds built it from $V^\natural$ and a lattice vertex algebra by the no-ghost theorem, and derived recursions for the coefficients of $T_g$ from the twisted identities.
needs: moonshine-module generalised-kac-moody-algebra
Replicable function | def | hecke-operator
For $f=q^{-1}+\sum_{n\ge1}a_nq^n$ let $P_n$ be the polynomial with $P_n(f)=q^{-n}+O(q)$, and write $P_n(f)=q^{-n}+n\sum_{m\ge1}H_{m,n}q^m$. $f$ is replicable if $H_{m,n}=H_{r,s}$ whenever $mn=rs$ and $\gcd(m,n)=\gcd(r,s)$. All McKay–Thompson series are replicable, which Borcherds proved and used to identify them with Hauptmoduln. For $J$, $H_{m,n}=\sum_{d|(m,n)}\frac1da_{mn/d^2}$.
needs: hauptmodul
Generalised moonshine | thm | modular-tensor-category
Norton's conjecture: to commuting $g,h$ in the Monster one can attach functions $Z(g,h;\tau)$, constant or Hauptmoduln, invariant up to constants under simultaneous conjugation, with $Z(g,h;\frac{a\tau+b}{c\tau+d})=\gamma Z(g^ah^c,g^bh^d;\tau)$ for constants $\gamma$, whose coefficients are characters of projective representations of $C(g)$; $Z(1,h)=T_h$. The representations are the irreducible $g$-twisted $V^\natural$-modules. Proved by Carnahan in a series of papers, for unspecified constants.
needs: mckay-thompson-series hauptmodul
Mathieu moonshine | thm | k3-surface
Decomposing the elliptic genus of K3 surfaces into characters of the $N=4$ superconformal algebra at $c=6$ gives the mock modular form $2q^{-1/8}(-1+45q+231q^2+770q^3+\cdots)$, whose coefficients $45,231,770$ are dimensions of irreducible representations of $M_{24}$ (Eguchi–Ooguri–Tachikawa 2010). Gannon proved that all its coefficients after the first come from representations of $M_{24}$ with the predicted twisted traces.
needs: mock-theta-function mathieu-groups character
Umbral moonshine | thm | leech-lattice
For each of the 23 Niemeier lattices $N$ with roots (even unimodular of rank 24), Cheng, Duncan and Harvey attached to the group $\mathrm{Aut}(N)/W$, $W$ the Weyl group of the roots, vector-valued mock modular forms of weight $\frac12$ and conjectured that these are graded traces of a representation. Existence was proved by Gannon for $A_1^{24}$, where the group is $M_{24}$, and by Duncan, Griffin and Ono in the other cases. No uniform construction is known.
needs: mathieu-moonshine weyl-group

## quantum-groups
Drinfeld–Jimbo quantum group | def | lie-bialgebra
$U_q(\mathfrak g)$, $\mathfrak g$ semisimple with symmetrised Cartan matrix $(d_ia_{ij})$ and $q_i=q^{d_i}$: generators $E_i,F_i,K_i^{\pm1}$, relations $K_iE_j=q_i^{a_{ij}}E_jK_i$, $K_iF_j=q_i^{-a_{ij}}F_jK_i$, $[E_i,F_j]=\delta_{ij}\frac{K_i-K_i^{-1}}{q_i-q_i^{-1}}$, $K_iK_j=K_jK_i$ and quantum Serre relations; $\Delta E_i=E_i\otimes1+K_i\otimes E_i$, $\Delta F_i=F_i\otimes K_i^{-1}+1\otimes F_i$. For $q$ not a root of unity finite-dimensional modules are semisimple and, up to signs, have the classical characters.
needs: hopf-algebra serre-relations quantum-sl2
Quantum group at a root of unity | def | modular-tensor-category weyl-module
For $q$ of odd order $\ell>1$ (prime to 3 for type $G_2$), Lusztig's form of $U_q(\mathfrak g)$ is generated by $K_i^{\pm1}$ and the divided powers $E_i^n/[n]_i!$, $F_i^n/[n]_i!$. Its Weyl modules can be reducible. The subalgebra generated by $E_i,F_i,K_i$, modulo $K_i^\ell=1$, is the small quantum group, a Hopf algebra of dimension $\ell^{\dim\mathfrak g}$. For $\ell$ at least the Coxeter number, tilting modules modulo negligible morphisms form a fusion category.
needs: drinfeld-jimbo-quantum-group
Canonical basis | def | kazhdan-lusztig-basis perverse-sheaf
A basis $\mathcal B$ of the negative half $U_q^-(\mathfrak g)$ constructed by Lusztig and, as the global crystal basis, by Kashiwara. It is characterised by invariance under the bar involution $q\mapsto q^{-1}$, $F_i\mapsto F_i$, and by reducing to the crystal basis at $q=0$. For dominant $\lambda$ the nonzero $bv_\lambda$, $b\in\mathcal B$, form a basis of $V(\lambda)$. For $\mathfrak{sl}_2$ it consists of $F^n/[n]!$. For symmetric Cartan matrices the structure constants lie in $\mathbb N[q^{\pm1}]$.
needs: drinfeld-jimbo-quantum-group crystal-basis
Yangian | def | bethe-ansatz
$Y(\mathfrak{gl}_n)$ is generated by $t_{ij}^{(r)}$, $r\ge1$, with $t_{ij}(u)=\delta_{ij}+\sum_rt_{ij}^{(r)}u^{-r}$ and $R(u-v)T_1(u)T_2(v)=T_2(v)T_1(u)R(u-v)$, where $R(u)=1-Pu^{-1}$ and $P$ is the flip. Its coproduct is $\Delta t_{ij}(u)=\sum_kt_{ik}(u)\otimes t_{kj}(u)$. $Y(\mathfrak g)$ for simple $\mathfrak g$ is a Hopf algebra deforming $U(\mathfrak g[t])$; its finite-dimensional irreducible modules are classified by tuples of monic polynomials (Drinfeld).
needs: hopf-algebra yang-baxter-equation
Drinfeld–Kohno theorem | thm | quantum-topology
Let $\mathfrak g$ be complex semisimple, $\Omega$ its invariant tensor in $S^2\mathfrak g$, and $V$ a finite-dimensional module. The monodromy of $d\psi=\frac{\hbar}{2\pi i}\sum_{i<j}\Omega_{ij}\,d\log(z_i-z_j)\,\psi$ on $V^{\otimes n}[[\hbar]]$, a representation of the braid group $B_n$, is equivalent to the one given by the $R$-matrix of $U_q(\mathfrak g)$, $q=e^{\hbar/2}$, on the corresponding module $V_\hbar^{\otimes n}$.
needs: knizhnik-zamolodchikov-equations quasitriangular-hopf-algebra drinfeld-jimbo-quantum-group braid-groups
Kazhdan–Lusztig equivalence | thm | tensor-categories
For simply laced simple $\mathfrak g$ and $\kappa=k+h^\vee$ negative rational, the $\widehat{\mathfrak g}$-modules of level $k$ and finite length whose composition factors are $L(\lambda)$ with $\lambda$ dominant for $\mathfrak g$ form a braided tensor category under fusion. It is equivalent to finite-dimensional modules over Lusztig's quantum group at $q=e^{\pi i/\kappa}$ (1993–94). For some types finitely many small denominators of $\kappa$ are excluded.
needs: affine-lie-algebra quantum-group-at-a-root-of-unity braided-monoidal-category
Compact quantum group | def |
A unital C*-algebra $A$ with a coassociative unital *-homomorphism $\Delta:A\to A\otimes_{\min}A$ such that $\Delta(A)(A\otimes1)$ and $\Delta(A)(1\otimes A)$ span dense subspaces (Woronowicz). It has a unique state $h$ with $(h\otimes1)\Delta(a)=(1\otimes h)\Delta(a)=h(a)1$, the Haar state, and an analogue of the Peter–Weyl theorem. Commutative $A$ are the algebras $C(G)$, $G$ a compact group; $SU_q(2)$, $0<q<1$, is a noncommutative example.
needs: c-algebra peter-weyl-theorem

## hecke-algebras
Hecke algebra of a pair | def | hecke-operator
For a locally compact group $G$ and a compact open subgroup $K$, the algebra $\mathcal H(G,K)$ of compactly supported functions $K\backslash G/K\to\mathbb C$ under convolution, with unit $1_K/\operatorname{vol}(K)$. For finite $G$ it is $\mathrm{End}_G(\mathrm{Ind}_K^G1)$ up to passing to the opposite algebra. $V\mapsto V^K$ is a bijection from irreducible smooth representations with $V^K\ne0$ to simple $\mathcal H(G,K)$-modules. $(G,K)$ is a Gelfand pair if $\mathcal H(G,K)$ is commutative.
needs: haar-measure convolution induced-representation
Iwahori–Hecke algebra | def | braid-groups temperley-lieb-algebra
For a Coxeter system $(W,S)$, the algebra $\mathcal H$ over $\mathbb Z[q^{\pm1/2}]$ with basis $(T_w)_{w\in W}$ and $T_sT_w=T_{sw}$ if $\ell(sw)>\ell(w)$, $T_sT_w=(q-1)T_w+qT_{sw}$ otherwise. It is generated by the $T_s$ with the braid relations and $(T_s-q)(T_s+1)=0$. At $q=1$ it is $\mathbb Z[W]$. For $q$ a prime power it is the Hecke algebra of $(G(\mathbb F_q),B(\mathbb F_q))$ for $G$ split reductive with Weyl group $W$.
needs: coxeter-group
Tits's deformation theorem | thm | artin-wedderburn-theorem
For a finite Coxeter group $W$ and $q\in\mathbb C^\times$ for which the specialisation $\mathcal H_q$ is semisimple, $\mathcal H_q\cong\mathbb C[W]$. For irreducible $W$, $\mathcal H_q$ is semisimple iff $\sum_{w\in W}q^{\ell(w)}\ne0$ (Gyoja–Uno). For $S_n$ this means that $q$ is not a primitive $e$-th root of unity with $2\le e\le n$. In particular $\mathrm{Ind}_{B(\mathbb F_q)}^{G(\mathbb F_q)}\mathbb C$ has constituents indexed by irreducible characters of $W$.
needs: iwahori-hecke-algebra
Kazhdan–Lusztig basis | def | intersection-cohomology soergels-categorification-theorem
The bar involution of the Iwahori–Hecke algebra is $q^{1/2}\mapsto q^{-1/2}$, $T_w\mapsto T_{w^{-1}}^{-1}$. For each $w$ there is a unique bar-invariant $C'_w=q^{-\ell(w)/2}\sum_{y\le w}P_{y,w}(q)T_y$ with $P_{w,w}=1$ and $P_{y,w}\in\mathbb Z[q]$ of degree at most $\frac12(\ell(w)-\ell(y)-1)$ for $y<w$ (1979). $C'_s=q^{-1/2}(T_s+1)$. For $W=S_3$ all $P_{y,w}$ with $y\le w$ are $1$.
needs: iwahori-hecke-algebra bruhat-order
Kazhdan–Lusztig positivity | thm | hard-lefschetz-theorem
For every Coxeter group the polynomials $P_{y,w}$ have nonnegative coefficients, and the products $C'_xC'_y$ are combinations of the $C'_z$ with coefficients in $\mathbb N[q^{\pm1/2}]$. For Weyl and affine Weyl groups this follows from intersection cohomology of Schubert varieties (Kazhdan–Lusztig 1980). In general it was proved by Elias and Williamson (2014), who established Hodge theory for Soergel bimodules.
needs: kazhdan-lusztig-basis
Kazhdan–Lusztig cell | def | robinson-schensted-knuth-correspondence nilpotent-orbit
The left preorder on $W$ is generated by $x\le_Ly$ if $C'_x$ occurs in $hC'_y$ for some $h\in\mathcal H$. The classes of the associated equivalence are left cells, and each gives a cell module of $\mathcal H$; two-sided cells use $hC'_yh'$. In $S_n$ left cells consist of the permutations with a fixed tableau under Robinson–Schensted, and their modules are irreducible. Two-sided cells of an affine Weyl group correspond to unipotent classes of the dual group (Lusztig).
needs: kazhdan-lusztig-basis
Affine Hecke algebra | def | knizhnik-zamolodchikov-equations
For a root datum with weight lattice $X$ and Weyl group $W$: the algebra with basis $\theta_xT_w$, $x\in X$, $w\in W$, in which the $T_w$ span the Iwahori–Hecke algebra of $W$, $\theta_x\theta_y=\theta_{x+y}$, and $\theta_xT_s-T_s\theta_{s(x)}=(q-1)\frac{\theta_x-\theta_{s(x)}}{1-\theta_{-\alpha}}$ for simple $\alpha$ with $s=s_\alpha$ (Bernstein's presentation; $\alpha^\vee\notin2X^\vee$ or equal parameters). The centre is spanned by $W$-invariants of $\mathbb Z[q^{\pm1/2}][X]$.
needs: iwahori-hecke-algebra root-datum
Satake isomorphism | thm | geometric-satake-equivalence hecke-operator
For $G$ split reductive over a nonarchimedean local field $F$ with ring of integers $\mathcal O$, residue field $\mathbb F_q$ and maximal split torus $T$: $f\mapsto\big(t\mapsto\delta(t)^{1/2}\int_{N(F)}f(tn)\,dn\big)$ is an isomorphism $\mathcal H(G(F),G(\mathcal O))\cong\mathbb C[X_*(T)]^W$. The right side is the representation ring of the dual group $G^\vee$ tensored with $\mathbb C$. For $GL_n$ it is $\mathbb C[x_1^{\pm1},\dots,x_n^{\pm1}]^{S_n}$.
needs: hecke-algebra-of-a-pair reductive-group local-fields langlands-dual-group
Double affine Hecke algebra | def | macdonald-polynomial
Cherednik's algebra $\mathbb H_{q,t}$: as a vector space $\mathbb C[X]\otimes\mathcal H_t(W)\otimes\mathbb C[Y]$ for two lattices $X,Y$, where $\mathcal H_t(W)$ generates with each of $X$ and $Y$ an affine Hecke algebra, and $X$ and $Y$ commute up to terms depending on $q,t$. It acts on $\mathbb C[X]$ by difference-reflection operators; common eigenvectors of $Y$ are the nonsymmetric Macdonald polynomials. Cherednik deduced Macdonald's norm and evaluation conjectures.
needs: affine-hecke-algebra

## category-o
BGG category O | def | abelian-categories
For $\mathfrak g=\mathfrak n^-\oplus\mathfrak h\oplus\mathfrak n^+$ complex semisimple: the full subcategory of finitely generated $U(\mathfrak g)$-modules $M$ with $M=\bigoplus_{\mu\in\mathfrak h^*}M_\mu$ and $\dim U(\mathfrak n^+)v<\infty$ for all $v\in M$. It is abelian, every object has finite length and finite-dimensional weight spaces, and there are enough projectives. Its simple objects are the $L(\lambda)$, $\lambda\in\mathfrak h^*$.
needs: verma-module highest-weight-module
Linkage principle | thm |
$\mathcal O=\bigoplus_\chi\mathcal O_\chi$ over the central characters of $U(\mathfrak g)$. With $w\cdot\lambda=w(\lambda+\rho)-\rho$, if $L(\mu)$ is a composition factor of $M(\lambda)$ then $\mu\in W\cdot\lambda$. More precisely this holds iff $\mu=s_{\beta_k}\cdots s_{\beta_1}\cdot\lambda$ with positive roots $\beta_i$, the weight decreasing or staying equal at each step; then also $M(\mu)\subseteq M(\lambda)$ (Bernstein–Gelfand–Gelfand). For $\lambda=0$, $\mathcal O_{\chi_0}$ is the principal block.
needs: bgg-category-o harish-chandra-isomorphism
Verma flag | def | projective-resolution
A finite filtration of an object $M$ of category $\mathcal O$ with successive quotients Verma modules. The multiplicity $(M:M(\mu))$ does not depend on the filtration and equals $\dim\mathrm{Hom}(M,M(\mu)^\vee)$, $^\vee$ the duality of $\mathcal O$ fixing the simple objects. Projective objects have Verma flags. If $M$ has one, so do its direct summands and $M\otimes E$ for $\dim E<\infty$.
needs: bgg-category-o
BGG reciprocity | thm | decomposition-matrix
For the projective cover $P(\lambda)$ of $L(\lambda)$ in category $\mathcal O$: $(P(\lambda):M(\mu))=[M(\mu):L(\lambda)]$. For $\mathfrak{sl}_2$ the big projective of the principal block is an extension $0\to M(0)\to P(-2)\to M(-2)\to0$. The Cartan matrix $\dim\mathrm{Hom}(P(\lambda),P(\mu))$ of a block is therefore $D^TD$, with $D$ the matrix of the multiplicities $[M(\mu):L(\lambda)]$.
needs: verma-flag
BGG resolution | thm | weyl-character-formula
For $\lambda$ dominant integral there is an exact sequence $0\to M(w_0\cdot\lambda)\to\cdots\to\bigoplus_{\ell(w)=k}M(w\cdot\lambda)\to\cdots\to M(\lambda)\to L(\lambda)\to0$. Taking characters gives Weyl's character formula, and the resolution implies Kostant's theorem $H^k(\mathfrak n^+,L(\lambda))\cong\bigoplus_{\ell(w)=k}\mathbb C_{w\cdot\lambda}$ as $\mathfrak h$-modules.
needs: verma-module exact-sequence weyl-group
Translation functor | def | adjoint-functors
For integral $\lambda,\mu$: $T_\lambda^\mu M=\mathrm{pr}_\mu(E\otimes\mathrm{pr}_\lambda M)$, with $E$ the finite-dimensional irreducible module having the extremal weight $\mu-\lambda$ and $\mathrm{pr}$ the projections to the summands $\mathcal O_{\chi_\lambda}$. It is exact, left and right adjoint to $T_\mu^\lambda$, and an equivalence if $\lambda+\rho,\mu+\rho$ are dominant with the same stabiliser in $W$. Translation to the $s$-wall and back gives $\theta_s$ with $0\to M(w\cdot0)\to\theta_sM(w\cdot0)\to M(ws\cdot0)\to0$ for $ws>w$.
needs: linkage-principle
Kazhdan–Lusztig conjecture | thm | beilinson-bernstein-localisation soergels-conjecture
$\operatorname{ch}L(w\cdot(-2\rho))=\sum_{y\le w}(-1)^{\ell(w)-\ell(y)}P_{y,w}(1)\operatorname{ch}M(y\cdot(-2\rho))$ in the principal block of category $\mathcal O$ of a complex semisimple Lie algebra, $P_{y,w}$ the Kazhdan–Lusztig polynomials. Proved in 1981 by Beilinson–Bernstein and Brylinski–Kashiwara through $\mathcal D$-modules on the flag variety; Elias and Williamson (2014) gave an algebraic proof.
needs: linkage-principle kazhdan-lusztig-polynomial
Highest weight category | def | exceptional-collection
A finite-length abelian category over a field with enough projectives, simple objects $L(\lambda)$ indexed by a finite poset, and objects $\Delta(\lambda)\twoheadrightarrow L(\lambda)$ such that the kernel has composition factors $L(\mu)$, $\mu<\lambda$, $\mathrm{End}\,\Delta(\lambda)$ is a division algebra, and the kernel of $P(\lambda)\twoheadrightarrow\Delta(\lambda)$ is filtered by $\Delta(\mu)$, $\mu>\lambda$ (Cline–Parshall–Scott). Examples are blocks of category $\mathcal O$ and modules over Schur algebras. Its global dimension is finite.
needs: verma-flag abelian-categories
Tilting module in category O | def | weyl-module
An object of category $\mathcal O$ with a Verma flag and a filtration by dual Verma modules. For each $\lambda$ there is a unique indecomposable one, $T(\lambda)$, with highest weight $\lambda$ and $(T(\lambda):M(\lambda))=1$, and all are direct sums of these. Soergel's formula is $(T(\lambda):M(\mu))=[M(-\mu-2\rho):L(-\lambda-2\rho)]$. For $\mathfrak g=\mathfrak{sl}_2$, $T(0)=P(-2)$. The analogues for reductive groups in characteristic $p$ are closed under tensor products.
needs: verma-flag
Koszul duality for category O | thm | derived-categories perverse-sheaf
Let $A=\mathrm{End}(P)^{\mathrm{op}}$, $P$ the sum of the indecomposable projectives of the principal block $\mathcal O_0$, so that $\mathcal O_0\simeq A\text{-mod}$. $A$ has a Koszul grading and $A\cong\mathrm{Ext}^\bullet_{\mathcal O}(L,L)$, $L$ the sum of the simple objects of $\mathcal O_0$ (Soergel). More generally singular blocks are Koszul dual to regular blocks of parabolic category $\mathcal O$ (Beilinson–Ginzburg–Soergel).
needs: linkage-principle koszul-duality ext-functor

## geometric-representation-theory
Schubert variety | def | grassmannian bruhat-order
$X_w=\overline{BwB/B}\subseteq G/B$ for $w$ in the Weyl group: projective of dimension $\ell(w)$ and equal to $\bigsqcup_{y\le w}ByB/B$ in the Bruhat order. It is normal, Cohen–Macaulay and has rational singularities. In $GL_n/B$ it is smooth iff the permutation $w$ avoids the patterns $3412$ and $4231$ (Lakshmibai–Sandhya). Its resolutions by Bott–Samelson varieties correspond to reduced words of $w$.
needs: flag-variety bruhat-decomposition
Springer correspondence | thm | specht-module
For $x\in\mathcal N$ let $\mathcal B_x\subseteq G/B$ be the variety of Borel subalgebras containing $x$, $d_x$ its dimension. $W$ acts on $H^{2d_x}(\mathcal B_x,\mathbb Q)$, commuting with the component group $A(x)$ of the centraliser of $x$ in $G$. Every irreducible representation of $W$ is a $\varphi$-isotypic multiplicity space for a unique pair $(x,\varphi)$ up to conjugation, $\varphi\in\widehat{A(x)}$. For $GL_n$ this is the bijection between nilpotent orbits and irreducible representations of $S_n$.
needs: springer-resolution nilpotent-orbit weyl-group
Convolution algebra | def | six-operations
For $\pi:M\to N$ proper, $M$ a smooth complex variety, and $Z=M\times_NM$, Borel–Moore homology $H_*(Z)$ is an algebra by $Z\times Z\supseteq M\times_NM\times_NM\to Z$. It is isomorphic to $\mathrm{Ext}^\bullet(\pi_*\mathbb C_M,\pi_*\mathbb C_M)$. By the decomposition theorem its simple modules correspond to the simple perverse sheaves occurring, up to shift, in $\pi_*\mathbb C_M$ (Ginzburg). For $M$ finite and $N$ a point it is a matrix algebra.
needs: decomposition-theorem homology-group
Steinberg variety | def | kazhdan-lusztig-cell
$Z=\widetilde{\mathcal N}\times_{\mathcal N}\widetilde{\mathcal N}$ for the Springer resolution $\widetilde{\mathcal N}=T^*(G/B)\to\mathcal N$. It is the union of the conormal bundles of the $G$-orbits on $G/B\times G/B$; their closures are its irreducible components, indexed by $W$ and all of dimension $\dim\mathcal N$. The top Borel–Moore homology under convolution is $\mathbb Q[W]$. If $G$ has simply connected derived group, the equivariant $K$-theory $K^{G\times\mathbb C^\times}(Z)$ is the affine Hecke algebra (Kazhdan–Lusztig, Ginzburg).
needs: springer-resolution convolution-algebra
Deligne–Langlands correspondence | thm | langlands-program
Let $G$ be a complex reductive group with simply connected derived group and $q\in\mathbb C^\times$ not a root of unity. The simple modules of the affine Hecke algebra $K^{G\times\mathbb C^\times}(Z)$ at $q$ correspond to triples $(s,n,\rho)$ up to conjugation: $s\in G$ semisimple, $n\in\mathfrak g$ nilpotent, $\mathrm{Ad}(s)n=qn$, and $\rho$ an irreducible representation of the component group of $C_G(s,n)$ occurring in the homology of the variety of Borel subalgebras containing $n$ and fixed by $s$ (Kazhdan–Lusztig 1987).
needs: steinberg-variety affine-hecke-algebra

## d-modules
D-module | def | weyl-algebra local-system
A module over the sheaf $\mathcal D_X$ of algebraic (or holomorphic) differential operators on a smooth variety $X$; equivalently an $\mathcal O_X$-module with a flat connection. Those coherent over $\mathcal O_X$ are vector bundles with flat connection. For $P\in\mathcal D_X$, $\mathcal Hom(\mathcal D_X/\mathcal D_XP,\mathcal O_X)$ is the sheaf of solutions of $Pu=0$. On $\mathbb A^n$ they are modules over the Weyl algebra. For $\delta$ at $0\in\mathbb A^1$ one has $\mathcal D\delta\cong\mathcal D/\mathcal Dx$.
needs: sheaf-theory algebraic-varieties
Characteristic variety | def | wave-front-set lagrangian-submanifold
A coherent $\mathcal D_X$-module $M$ has locally a good filtration, for which $\operatorname{gr}M$ is coherent over $\operatorname{gr}\mathcal D_X=\pi_*\mathcal O_{T^*X}$. Its support $\mathrm{Ch}(M)\subseteq T^*X$ does not depend on the filtration. It is conic and coisotropic (Sato–Kawai–Kashiwara), so all its components have dimension at least $\dim X$ (Bernstein's inequality). For $\mathcal D_X/\mathcal D_XP$ it is the zero set of the principal symbol of $P$; it is the zero section iff $M\ne0$ is a flat bundle.
needs: d-module
Holonomic D-module | def | bernstein-sato-polynomial
A coherent $\mathcal D_X$-module $M$ with $M=0$ or $\dim\mathrm{Ch}(M)=\dim X$. Holonomic modules form an abelian category closed under subquotients and extensions, have finite length, and are flat vector bundles on a dense open subset of $X$. Direct and inverse images preserve holonomicity (Bernstein, Kashiwara). For a polynomial $f$ on $\mathbb A^n$ the module $\mathbb C[x][f^{-1}]$ is holonomic, hence generated by some $f^{-k}$.
needs: characteristic-variety
Inverse and direct image of D-modules | def | six-operations
For $f:X\to Y$, $f^*M=\mathcal O_X\otimes_{f^{-1}\mathcal O_Y}f^{-1}M$ is a $\mathcal D_X$-module by the chain rule. Put $\mathcal D_{X\to Y}=f^*\mathcal D_Y$, and $\mathcal D_{Y\leftarrow X}$ for the $(f^{-1}\mathcal D_Y,\mathcal D_X)$-bimodule obtained from it by exchanging sides. The direct image is $f_+M=Rf_*(\mathcal D_{Y\leftarrow X}\otimes^L_{\mathcal D_X}M)$, a complex. For $Y$ a point, $f_+M$ is de Rham cohomology with coefficients in $M$, shifted by $\dim X$.
needs: d-module derived-categories
Kashiwara's theorem | thm |
For a closed embedding $i:Z\to X$ of smooth varieties, $i_+$ is an equivalence between quasicoherent $\mathcal D_Z$-modules and quasicoherent $\mathcal D_X$-modules supported on $Z$. The inverse sends $M$ to the sections killed by the ideal of $Z$, twisted by a line bundle. For $Z=\{0\}\subset\mathbb A^1$: a module supported at $0$ is a direct sum of copies of $\mathbb C[\partial]\delta$. The corresponding statement for $\mathcal O$-modules is false.
needs: inverse-and-direct-image-of-d-modules
Regular holonomic D-module | def | hypergeometric-function
On a curve, $\mathcal D/\mathcal DP$ with $P=\sum_{i=0}^na_i(z)\partial^i$ is regular at $0$ iff $a_{n-i}/a_n$ has a pole of order at most $i$ for all $i$ (Fuchs); equivalently solutions grow at most like a power of $|z|^{-1}$ in sectors. In general a holonomic module is regular if its pullbacks to all curves are, including at the points at infinity. $z\partial-\alpha$ is regular at $0$; $z^2\partial+1$, with solution $e^{1/z}$, is not.
needs: holonomic-d-module
Constructible complex | def | whitney-stratification
A bounded complex of sheaves of vector spaces on a complex algebraic variety $X$ whose cohomology sheaves are constructible: for some finite stratification by locally closed subvarieties their restriction to each stratum is a local system of finite rank. The derived category $D^b_c(X)$ of these is preserved by $f_*,f_!,f^*,f^!,\otimes,\mathcal Hom$ and Verdier duality.
needs: local-system derived-categories
Intermediate extension | def | intersection-cohomology
For $j:U\to X$ locally closed and $P$ perverse on $U$: $j_{!*}P=\operatorname{im}({}^pH^0(j_!P)\to{}^pH^0(j_*P))$, the unique perverse extension of $P$ to $\overline U$ with no nonzero subobject or quotient supported on $\overline U\setminus U$. The simple perverse sheaves are the $j_{!*}L[\dim U]$ with $U$ smooth and irreducible and $L$ an irreducible local system; for $L=\mathbb Q$ this is the intersection complex of $\overline U$.
needs: perverse-sheaf constructible-complex
Decomposition theorem | thm | hard-lefschetz-theorem weights
Let $f:X\to Y$ be a proper map of complex varieties and $K$ a semisimple perverse sheaf of geometric origin, e.g. $\mathbb Q_X[\dim X]$ for $X$ smooth. Then $Rf_*K\cong\bigoplus_i{}^pH^i(Rf_*K)[-i]$, and each ${}^pH^i(Rf_*K)$ is a direct sum of intersection complexes $IC(\overline{Y_\alpha},L_\alpha)$ with $L_\alpha$ irreducible (Beilinson–Bernstein–Deligne–Gabber). Saito gave a proof through mixed Hodge modules. For $f$ smooth it contains Deligne's theorem that the Leray spectral sequence degenerates.
needs: intermediate-extension
Nearby and vanishing cycles | def | milnor-number monodromy
For $f:X\to\mathbb C$ and $i:X_0=f^{-1}(0)\to X$, $\psi_fF=i^*Rp_*p^*F$ with $p:X\times_{\mathbb C}\widetilde{\mathbb C^*}\to X$ from the universal cover of $\mathbb C^*$; it carries a monodromy operator. $\phi_fF$ is the cone of $i^*F\to\psi_fF$. For $F=\mathbb Q$ the stalk cohomology of $\psi_f$ at $x$ is that of the Milnor fibre. $\psi_f[-1]$ and $\phi_f[-1]$ preserve perverse sheaves.
needs: constructible-complex covering-space

## quiver-representations
Quiver representation | def | functor
A quiver $Q$ is a directed graph with vertices $Q_0$ and arrows $Q_1$, both finite here. A representation over $k$ consists of vector spaces $V_i$, $i\in Q_0$, and linear maps $V_a:V_i\to V_j$ for each arrow $a:i\to j$. A morphism is a family $V_i\to W_i$ commuting with these. The dimension vector is $(\dim V_i)_i$. For one vertex with one loop it is a vector space with an endomorphism, classified for $k=\overline k$ by Jordan normal forms.
needs: vector-space graph
Path algebra | def | morita-equivalence
$kQ$ has the paths of a finite quiver $Q$ as basis, including one of length $0$ at each vertex, and concatenation as product, zero if paths do not compose. $kQ$-modules are the representations of $Q$. It is finite-dimensional iff $Q$ has no oriented cycles, and $\mathrm{Ext}^n_{kQ}=0$ for $n\ge2$. Every finite-dimensional algebra over $k=\overline k$ is Morita equivalent to $kQ/I$ for a unique $Q$ and an ideal $I$ with $J^m\subseteq I\subseteq J^2$, $J$ generated by the arrows (Gabriel).
needs: quiver-representation ring-theory
Euler form of a quiver | def | gabriels-theorem kacs-theorem
$\langle d,e\rangle=\sum_{i\in Q_0}d_ie_i-\sum_{a:i\to j}d_ie_j$. For representations $V,W$ of dimension vectors $d,e$ it equals $\dim\mathrm{Hom}(V,W)-\dim\mathrm{Ext}^1(V,W)$. The Tits form $q(d)=\langle d,d\rangle$ does not depend on the orientation. For connected $Q$ it is positive definite iff the graph is of type $A,D,E$, and positive semidefinite but not definite iff it is an extended Dynkin diagram.
needs: path-algebra ext-functor
Reflection functor | def | coxeter-groups triangulated-category
For a sink $i$ of $Q$, let $\sigma_iQ$ have the arrows at $i$ reversed. $S_i^+$ replaces $V_i$ by $\ker(\bigoplus_{a:j\to i}V_j\to V_i)$. It gives a bijection between indecomposable representations of $Q$ and of $\sigma_iQ$ other than the simple ones at $i$, and changes dimension vectors by the simple reflection $s_i$ (Bernstein–Gelfand–Ponomarev). They used it to prove Gabriel's theorem.
needs: quiver-representation root-system
Auslander–Reiten sequence | def |
A nonsplit exact sequence $0\to N\to E\to M\to0$ of finite-dimensional modules, $M,N$ indecomposable, such that every map $X\to M$ that is not a split epimorphism factors through $E$. Over a finite-dimensional algebra one exists for each indecomposable nonprojective $M$, is unique, and $N=\tau M=D\mathrm{Tr}\,M$. The Auslander–Reiten quiver has the indecomposables as vertices and arrows for irreducible maps; for the linear $A_2$ it has three vertices.
needs: krull-schmidt-theorem exact-sequence projective-module
Tame–wild dichotomy | thm | jordan-normal-form
Over an algebraically closed field $k$ a finite-dimensional algebra is either tame, i.e. in each dimension all but finitely many indecomposables lie in finitely many one-parameter families, or wild, i.e. classifying its modules contains the classification of pairs of matrices up to simultaneous conjugation, and not both (Drozd). A connected quiver without oriented cycles is of finite type if Dynkin, tame and of infinite type if extended Dynkin, wild otherwise.
needs: path-algebra krull-schmidt-theorem
Tilting module | def | fourier-mukai-transform
A finite-dimensional module $T$ over a finite-dimensional algebra $A$ with projective dimension at most 1, $\mathrm{Ext}^1_A(T,T)=0$, and an exact sequence $0\to A\to T_0\to T_1\to0$ with $T_i$ summands of sums of copies of $T$. With $B=\mathrm{End}_A(T)^{\mathrm{op}}$, $R\mathrm{Hom}_A(T,-)$ is an equivalence $D^b(A)\simeq D^b(B)$ (Happel). Rickard's theorem characterises derived equivalence of rings by tilting complexes.
needs: projective-resolution ext-functor derived-categories
Preprojective algebra | def | nakajima-quiver-variety moment-map
$\Pi(Q)=k\overline Q\big/\big(\sum_{a\in Q_1}(aa^*-a^*a)\big)$, where $\overline Q$ has an additional arrow $a^*:j\to i$ for each $a:i\to j$ of $Q$. It does not depend on the orientation of $Q$. For connected $Q$ it is finite-dimensional iff $Q$ is Dynkin. As a $kQ$-module it is $\bigoplus_{n\ge0}\tau^{-n}(kQ)$ for $Q$ without oriented cycles. For an extended Dynkin quiver it is Morita equivalent to $k[x,y]\rtimes\Gamma$, $\Gamma\subset SL_2(k)$ finite, $k=\overline k$ of characteristic 0.
needs: path-algebra
Hall algebra | def | canonical-basis symmetric-functions
For a quiver $Q$ over $\mathbb F_q$: basis the isomorphism classes of finite-dimensional representations, product $[M][N]=\sum_LF_{MN}^L[L]$ with $F_{MN}^L$ the number of subrepresentations $U\subseteq L$, $U\cong N$, $L/U\cong M$. For $Q$ Dynkin, after twisting by the Euler form, it is $U^+_v(\mathfrak g)$ at $v=\sqrt q$ (Ringel). For the Jordan quiver and nilpotent representations it is the algebra of symmetric functions, with structure constants the Hall polynomials.
needs: euler-form-of-a-quiver drinfeld-jimbo-quantum-group

## unitary-representations
Unitary representation | def | gns-construction
A homomorphism $\pi$ from a topological group $G$ to the unitary group of a Hilbert space $H$ for which $g\mapsto\pi(g)v$ is continuous for all $v\in H$. It is irreducible if $H\ne0$ has no closed invariant subspaces except $0$ and $H$; then only scalars commute with $\pi(G)$. The regular representation of a locally compact $G$ is $L^2(G)$ for Haar measure, $(\pi(g)f)(x)=f(g^{-1}x)$. If $G$ is compact every unitary representation is a Hilbert sum of finite-dimensional irreducible ones.
needs: hilbert-space topological-groups
Unitary dual | def | pontryagin-duality borel-reducibility
The set $\hat G$ of equivalence classes of irreducible unitary representations of a locally compact group $G$, with the Fell topology, given by uniform approximation of matrix coefficients on compact sets. $G$ is of type I if every factor representation is a multiple of an irreducible one. Semisimple and nilpotent connected Lie groups are of type I; a discrete group is iff it has an abelian subgroup of finite index (Thoma).
needs: unitary-representation
Mackey's imprimitivity theorem | thm | canonical-commutation-relations heisenberg-group
Let $H$ be a closed subgroup of a second countable locally compact group $G$, and $\pi$ a unitary representation on a separable space. $\pi\cong\mathrm{Ind}_H^G\sigma$ for a unitary representation $\sigma$ of $H$ iff there is a projection-valued measure $P$ on $G/H$ with $\pi(g)P(E)\pi(g)^{-1}=P(gE)$; the pair $(\pi,P)$ determines $\sigma$ up to equivalence. It reduces $\hat G$ for $G=N\rtimes H$, $N$ abelian, with countably separated $H$-orbits on $\hat N$, to the stabilisers in $H$ of points of $\hat N$.
needs: unitary-representation homogeneous-space
(g, K)-module | def | discrete-series
For a real reductive group $G$ with maximal compact subgroup $K$: a complex vector space with compatible actions of $\mathfrak g$ and $K$ in which each vector lies in a finite-dimensional $K$-invariant subspace. It is admissible if every irreducible representation of $K$ has finite multiplicity. The $K$-finite vectors of an irreducible unitary representation form an irreducible admissible $(\mathfrak g,K)$-module, which determines the representation up to unitary equivalence (Harish-Chandra).
needs: unitary-representation maximal-compact-subgroup lie-algebra-of-a-lie-group
Principal series representation | def | parabolic-induction
For a minimal parabolic subgroup $P=MAN$ of a real reductive group $G$, an irreducible representation $\sigma$ of the compact group $M$ and $\nu\in\mathfrak a^*_{\mathbb C}$: the functions with $f(gman)=a^{-\nu-\rho}\sigma(m)^{-1}f(g)$, with $G$ acting by left translation. It is unitary on $L^2$ for $\nu$ imaginary, and its restriction to $K$ does not depend on $\nu$. Every irreducible admissible $(\mathfrak g,K)$-module is a submodule of the $K$-finite vectors of one (Casselman).
needs: g-k-module iwasawa-decomposition
Bargmann's classification for SL2(R) | thm | maass-form
The nontrivial irreducible unitary representations of $SL_2(\mathbb R)$ are: the principal series $P^\pm_{iv}$, $v\in\mathbb R$, with $P^\pm_{iv}\cong P^\pm_{-iv}$ and $P^-_0$ excluded, since it is the sum of the two limits of discrete series $D_1^\pm$; these $D_1^\pm$; the discrete series $D_n^\pm$, $n\ge2$, with lowest, respectively highest, $SO(2)$-weight $\pm n$; and the complementary series $P^+_s$, $0<s<1$, unitary for a different inner product.
needs: principal-series-representation discrete-series unitary-dual
Harish-Chandra character | thm | weyl-character-formula
For an irreducible unitary representation $\pi$ of a connected semisimple Lie group $G$ with finite centre and $f\in C_c^\infty(G)$, $\pi(f)=\int f(g)\pi(g)\,dg$ is of trace class. The distribution $\Theta_\pi(f)=\operatorname{tr}\pi(f)$ is given by a locally integrable function, real analytic on the regular semisimple elements, and determines $\pi$. For $SL_2(\mathbb R)$, $D_n^+\oplus D_n^-$ has on $SO(2)$ minus the character of the $(n-1)$-dimensional representation.
needs: unitary-representation trace-class-operator haar-measure
Harish-Chandra's Plancherel formula | thm | plancherel-theorem
For a connected semisimple Lie group $G$ with finite centre and $f\in C_c^\infty(G)$: $f(e)=\sum_{P=MAN}\sum_\sigma\int_{i\mathfrak a^*}\Theta_{P,\sigma,\nu}(f)\,\mu_{P,\sigma}(\nu)\,d\nu$, over classes of cuspidal parabolic subgroups and discrete series $\sigma$ of $M$, with explicit densities. For $SL_2(\mathbb R)$ the discrete series $D_n^\pm$ have mass proportional to $n-1$, the principal series $P^+_{iv},P^-_{iv}$ densities proportional to $v\tanh\frac{\pi v}2$ and $v\coth\frac{\pi v}2$; the complementary series does not occur.
needs: harish-chandra-character discrete-series principal-series-representation
Langlands classification | thm | local-fields
For a real reductive group $G$ the irreducible admissible $(\mathfrak g,K)$-modules correspond to triples $(P,\sigma,\nu)$: a standard parabolic $P=MAN$, an irreducible tempered representation $\sigma$ of $M$, and $\nu\in\mathfrak a^*_{\mathbb C}$ with $\operatorname{Re}\nu$ strictly dominant for the roots of $N$. The module is the unique irreducible quotient of $\mathrm{Ind}_P^G(\sigma\otimes\nu)$. Tempered means that $K$-finite matrix coefficients lie in $L^{2+\varepsilon}$ for all $\varepsilon>0$. An analogue holds for $p$-adic groups.
needs: g-k-module principal-series-representation

## p-adic-group-representations
Smooth representation | def | galois-representations
A complex representation $V$ of a locally profinite group $G$, e.g. $GL_n(\mathbb Q_p)$, in which every vector is fixed by some compact open subgroup. It is admissible if $\dim V^K<\infty$ for every compact open $K$. Irreducible smooth representations of a $p$-adic reductive group are admissible (Jacquet, Bernstein). Smooth representations are the nondegenerate modules over the convolution algebra of locally constant functions with compact support.
needs: group-representation topological-groups p-adic-numbers
Parabolic induction | def | harish-chandra-induction principal-series-representation
For a parabolic $P=MN$ of a $p$-adic reductive group $G$ and a smooth representation $\sigma$ of $M$: $\iota_P^G\sigma$ is the space of functions $f:G\to\sigma$, invariant on the right under some open subgroup, with $f(mng)=\delta_P(m)^{1/2}\sigma(m)f(g)$, $\delta_P$ the modulus character. The functor is exact and preserves finite length and unitarity. For $GL_2$, $\iota_B^G(\chi_1\otimes\chi_2)$ is reducible iff $\chi_1\chi_2^{-1}=|\cdot|^{\pm1}$.
needs: smooth-representation parabolic-subgroup induced-representation
Jacquet module | def | adjoint-functors
$V_N=V/\langle nv-v:n\in N,v\in V\rangle$ for a smooth representation $V$ of a $p$-adic group $G$ and a parabolic $P=MN$; a smooth representation of $M$. The functor is exact, preserves admissibility, and $\mathrm{Hom}_G(V,\iota_P^G\sigma)=\mathrm{Hom}_M(\delta_P^{-1/2}\otimes V_N,\sigma)$. An irreducible $V$ is supercuspidal iff $V_N=0$ for all $P\ne G$. So each irreducible $V$ embeds in some $\iota_P^G\sigma$ with $\sigma$ supercuspidal (Jacquet).
needs: parabolic-induction
Unramified representation | def | euler-product langlands-dual-group
An irreducible smooth representation $V$ of $G(F)$, $G$ split reductive over a nonarchimedean local field $F$ with integers $\mathcal O$, such that $V^{G(\mathcal O)}\ne0$. Then $\dim V^{G(\mathcal O)}=1$, and $V$ is the unique unramified constituent of $\iota_B^G\chi$ for a character $\chi$ of $T(F)/T(\mathcal O)$, unique up to $W$. By the Satake isomorphism they correspond to semisimple conjugacy classes in $G^\vee(\mathbb C)$. Almost all local components of an automorphic representation are of this kind.
needs: smooth-representation satake-isomorphism parabolic-induction
Borel's theorem on Iwahori-fixed vectors | thm | deligne-langlands-correspondence
Let $G$ be split reductive over a nonarchimedean local field $F$ and $I\subset G(\mathcal O)$ the preimage of $B(\mathbb F_q)$. $V\mapsto V^I$ is an equivalence from smooth representations of $G(F)$ generated by $V^I$ to modules over $\mathcal H(G(F),I)$, an affine Hecke algebra with lattice $X_*(T)$. An irreducible $V$ has $V^I\ne0$ iff it is a constituent of $\iota_B^G\chi$ with $\chi$ an unramified character of $T(F)$.
needs: smooth-representation affine-hecke-algebra parabolic-induction hecke-algebra-of-a-pair
Bernstein decomposition | thm | block
The category of smooth representations of a $p$-adic reductive group $G$ is the product of indecomposable subcategories indexed by pairs $(M,\sigma)$, $M$ a Levi subgroup and $\sigma$ a supercuspidal representation of $M$, up to conjugation and twisting $\sigma$ by unramified characters of $M$. An irreducible $V$ belongs to $(M,\sigma)$ if it is a constituent of $\iota_P^G(\sigma\otimes\chi)$. The centre of each factor is the ring of functions on a quotient of a complex torus by a finite group.
needs: supercuspidal-representation parabolic-induction
Bernstein–Zelevinsky classification | thm | quiver-representations
For $\rho$ supercuspidal of $GL_m(F)$ and $\nu=|\det|$, a segment is $\Delta=\{\rho,\rho\nu,\dots,\rho\nu^{k-1}\}$. The irreducible smooth representations of the groups $GL_n(F)$ correspond to finite multisets of segments of total size $n$. The representation parabolically induced from $\rho\otimes\rho\nu\otimes\cdots\otimes\rho\nu^{k-1}$ has a unique irreducible quotient; these are, up to twist by characters, the representations with square integrable matrix coefficients modulo the centre.
needs: supercuspidal-representation parabolic-induction
Whittaker model | def | l-functions automorphic-forms
Let $U$ be the unipotent radical of a Borel subgroup of a quasi-split $p$-adic group $G$ and $\psi:U\to\mathbb C^\times$ a smooth character nontrivial on every simple root subgroup. For irreducible smooth $V$, $\dim\mathrm{Hom}_U(V,\psi)\le1$ (Gelfand–Kazhdan, Shalika, Rodier). If it is $1$, $V$ is generic and embeds uniquely in $\{f:G\to\mathbb C:f(ug)=\psi(u)f(g)\}$. Supercuspidals of $GL_n$ are generic; for $GL_2$ so are all infinite-dimensional irreducibles.
needs: smooth-representation borel-subgroup
Moy–Prasad filtration | def | finite-groups-of-lie-type
For a point $x$ of the Bruhat–Tits building of a $p$-adic reductive group $G$, a decreasing filtration of the parahoric subgroup $G_{x,0}$ by open normal subgroups $G_{x,r}$, $r\ge0$; $G_{x,0}/G_{x,0+}$ is the group of $\mathbb F_q$-points of a connected reductive group. The depth of an irreducible smooth $V$ is the least $r$ with $V^{G_{x,r+}}\ne0$ for some $x$, a rational number. Supercuspidals of depth $0$ are compactly induced from extensions of cuspidal representations of these finite groups.
needs: smooth-representation reductive-group tits-building

## orbit-method
Polarisation at a linear functional | def | lagrangian-submanifold
For $\xi\in\mathfrak g^*$, a subalgebra $\mathfrak p\subseteq\mathfrak g$ with $\xi([\mathfrak p,\mathfrak p])=0$ and $\dim\mathfrak p=\frac12(\dim\mathfrak g+\dim\mathfrak g_\xi)$, $\mathfrak g_\xi$ the stabiliser, i.e. a maximal isotropic subspace for $(X,Y)\mapsto\xi([X,Y])$ that is a subalgebra. Then $\xi|_{\mathfrak p}$ is a character. Real polarisations always exist for nilpotent $\mathfrak g$, complex ones for solvable $\mathfrak g$. For $\mathfrak{su}(2)$ and $\xi\ne0$ there are only complex ones.
needs: coadjoint-orbit
Kirillov's theorem on nilpotent groups | thm | heisenberg-group
Let $G$ be a connected simply connected nilpotent Lie group and $\xi\in\mathfrak g^*$ with polarisation $\mathfrak p$, $P=\exp\mathfrak p$. $\pi_\xi=\mathrm{Ind}_P^G(\exp X\mapsto e^{2\pi i\xi(X)})$ is irreducible and depends only on the orbit of $\xi$, and $\mathfrak g^*/G\to\hat G$ is a bijection (1962), in fact a homeomorphism (Brown). For a closed connected subgroup $H$, $\mathrm{Res}_H\pi_\xi$ is a direct integral over the orbits in the projection of $G\xi$ to $\mathfrak h^*$.
needs: polarisation-at-a-linear-functional unitary-dual
Kirillov character formula | thm | harish-chandra-character atiyah-singer-index-theorem
$j(X)^{1/2}\operatorname{tr}\pi_{\mathcal O}(\exp X)=\int_{\mathcal O}e^{2\pi i\xi(X)}\frac{\omega^d}{d!}(\xi)$, $2d=\dim\mathcal O$, $j(X)=\det\frac{\sinh(\operatorname{ad}X/2)}{\operatorname{ad}X/2}$, as distributions near $X=0$. It holds for simply connected nilpotent groups, where $j=1$, and for compact connected groups, with $\mathcal O$ the orbit of $\lambda+\rho$ for highest weight $\lambda$; then $X=0$ gives $\dim V(\lambda)=\operatorname{vol}\mathcal O$. Rossmann proved it for tempered representations of semisimple groups.
needs: kirillovs-theorem-on-nilpotent-groups weyl-character-formula
Integral coadjoint orbit | def | quantization borel-weil-bott-theorem
The orbit of $\xi\in\mathfrak g^*$ is integral if the stabiliser $G_\xi$ has a unitary character $\chi$ with $d\chi=2\pi i\xi|_{\mathfrak g_\xi}$. Then $G\times_{G_\xi}\mathbb C_\chi$ is a Hermitian line bundle with an invariant connection whose curvature is proportional to the symplectic form. For simply connected $G$ this holds iff $[\omega]\in H^2(\mathcal O;\mathbb R)$ is integral (Kostant). For compact connected $G$ these orbits correspond to dominant integral weights, and holomorphic sections of the bundle give $V(\lambda)$ or its dual.
needs: coadjoint-orbit line-bundle
Auslander–Kostant theorem | thm | solvable-group
A connected simply connected solvable Lie group $G$ is of type I iff all its coadjoint orbits are locally closed in $\mathfrak g^*$ and have exact symplectic form. In this case $\hat G$ is in bijection with the pairs $(\mathcal O,\chi)$, $\mathcal O=G\xi$ an orbit and $\chi$ a unitary character of $G_\xi$ with $d\chi=2\pi i\xi|_{\mathfrak g_\xi}$. The representation is constructed from a complex polarisation satisfying a positivity condition (1971).
needs: integral-coadjoint-orbit polarisation-at-a-linear-functional unitary-dual
Duflo isomorphism | thm | harish-chandra-isomorphism kontsevichs-formality-theorem
For every finite-dimensional Lie algebra $\mathfrak g$ in characteristic $0$ the composite $S(\mathfrak g)^{\mathfrak g}\to S(\mathfrak g)^{\mathfrak g}\to Z(U(\mathfrak g))$ is an algebra isomorphism. The first map is the constant coefficient differential operator of infinite order on $\mathfrak g^*$ with symbol $j(x)^{1/2}=\det\big(\frac{\sinh(\operatorname{ad}x/2)}{\operatorname{ad}x/2}\big)^{1/2}$, the second the symmetrisation $x_1\cdots x_n\mapsto\frac1{n!}\sum_\sigma x_{\sigma(1)}\cdots x_{\sigma(n)}$ (Duflo 1977). For semisimple $\mathfrak g$ it is equivalent to Harish-Chandra's isomorphism.
needs: universal-enveloping-algebra
Dixmier map | thm | primitive-ring weyl-algebra
Let $\mathfrak g$ be a finite-dimensional solvable Lie algebra over an algebraically closed field of characteristic $0$. Assigning to $\xi\in\mathfrak g^*$ the annihilator of the $U(\mathfrak g)$-module induced from a polarisation at $\xi$, with a twist, induces a bijection from the orbits of the adjoint algebraic group on $\mathfrak g^*$ to the primitive ideals of $U(\mathfrak g)$. For $\mathfrak g$ nilpotent the quotient by such an ideal is the Weyl algebra $A_d$ with $2d$ the dimension of the orbit.
needs: polarisation-at-a-linear-functional universal-enveloping-algebra

## tensor-categories
Tensor category | def | tannakian-category
A $k$-linear abelian category with finite-dimensional Hom spaces and objects of finite length, with a bilinear monoidal structure such that $\mathrm{End}(\mathbf 1)=k$ and every object $X$ has duals: $X^*$ with maps $X^*\otimes X\to\mathbf 1$, $\mathbf 1\to X\otimes X^*$ satisfying $(X\to X\otimes X^*\otimes X\to X)=1$ and the analogue for $X^*$, and likewise a left version. Then $\otimes$ is exact. Finite-dimensional modules over a Hopf algebra with bijective antipode form one.
needs: monoidal-categories abelian-categories
Fusion category | def | subfactors hopf-algebras
A semisimple tensor category with finitely many simple objects up to isomorphism, over an algebraically closed field $k$, here of characteristic $0$. Examples: representations of a finite group $G$; $\mathrm{Vec}_G$; modules over a finite-dimensional semisimple Hopf algebra; the level $k$ categories of $\widehat{\mathfrak g}$. Its structure is determined by the fusion ring and by associators ($6j$-symbols) solving the pentagon equation.
needs: tensor-category
Fusion ring | def | character-table
The Grothendieck ring of a fusion category: free over $\mathbb Z$ on the classes of simple objects $X_i$, with $X_iX_j=\sum_kN_{ij}^kX_k$, $N_{ij}^k=\dim\mathrm{Hom}(X_k,X_i\otimes X_j)\in\mathbb Z_{\ge0}$, and an involution $i\mapsto i^*$ with $N_{ij}^0=\delta_{ji^*}$. For $\mathrm{Rep}(S_3)$: $\varepsilon^2=1$, $\varepsilon\sigma=\sigma$, $\sigma^2=1+\varepsilon+\sigma$. Not every ring with such a basis comes from a fusion category, and different categories can share one, such as $\mathrm{Rep}(D_4)$ and $\mathrm{Rep}(Q_8)$.
needs: fusion-category grothendieck-group
Frobenius–Perron dimension | def | jones-index-theorem
For an object $X$ of a fusion category, the largest real eigenvalue of the matrix of multiplication by $X$ on the fusion ring. It is the unique ring homomorphism from the fusion ring to $\mathbb R$ that is positive on simple objects. $\mathrm{FPdim}(\mathcal C)=\sum_i\mathrm{FPdim}(X_i)^2$. For modules over a Hopf algebra it is the vector space dimension. If $\mathrm{FPdim}(X)<2$ it equals $2\cos(\pi/n)$ for some $n\ge3$. $\mathrm{FPdim}(\mathcal D)$ divides $\mathrm{FPdim}(\mathcal C)$ in algebraic integers for a fusion subcategory $\mathcal D$.
needs: fusion-ring perron-frobenius-theorem
Pointed fusion category | def |
A fusion category all of whose simple objects are invertible, $X\otimes X^*\cong\mathbf 1$. It is equivalent to $\mathrm{Vec}_G^\omega$: $G$-graded finite-dimensional vector spaces with associator $\omega(g,h,k)$, where $G$ is a finite group and $\omega\in H^3(G,k^\times)$. The pentagon equation is the 3-cocycle condition. $\mathrm{Vec}_G^\omega\simeq\mathrm{Vec}_{G'}^{\omega'}$ iff an isomorphism $G\to G'$ pulls $[\omega']$ back to $[\omega]$. It has a fibre functor iff $[\omega]=0$.
needs: fusion-category group-cohomology
Module category | def | morita-equivalence drinfeld-centre
A category $\mathcal M$ with a bifunctor $\mathcal C\times\mathcal M\to\mathcal M$ and an associativity constraint satisfying a pentagon axiom, $\mathcal C$ a fusion category. The indecomposable semisimple ones are the categories of right $A$-modules in $\mathcal C$ for algebras $A$ in $\mathcal C$ (Ostrik). For $\mathrm{Vec}_G$ they correspond to pairs $(L,\psi)$, $L\le G$, $\psi\in H^2(L,k^\times)$, up to conjugation. Fusion categories have equivalent Drinfeld centres iff they are Morita equivalent, $\mathcal D^{\mathrm{op}}\simeq\mathrm{End}_{\mathcal C}(\mathcal M)$ for some $\mathcal M$.
needs: fusion-category
Spherical fusion category | def | tqft
A pivotal structure on a fusion category is a monoidal isomorphism $X\cong X^{**}$. It gives left and right traces of endomorphisms; the category is spherical if these agree. Then $\dim X=\operatorname{tr}(1_X)$ satisfies $\dim(X\otimes Y)=\dim X\dim Y$. Spherical fusion categories define invariants of closed 3-manifolds by state sums (Turaev–Viro, Barrett–Westbury). Etingof, Nikshych and Ostrik conjectured that every fusion category over $\mathbb C$ admits a pivotal structure; they proved $X\cong X^{****}$ monoidally.
needs: fusion-category
Ocneanu rigidity | thm | deformation-theory hochschild-homology
A fusion category over an algebraically closed field of characteristic $0$ has no nontrivial deformations of its associator, and the same holds for tensor functors between fusion categories. Hence there are only finitely many fusion categories, up to equivalence, with a given fusion ring, and each is defined over a number field. The proof shows that the Davydov–Yetter cohomology, which classifies infinitesimal deformations, vanishes in positive degrees (Etingof–Nikshych–Ostrik).
needs: fusion-ring
Deligne's theorem on tensor categories | thm | supergeometry affine-group-scheme
Let $\mathcal C$ be a symmetric tensor category over an algebraically closed field of characteristic $0$ such that for each $X$ the length of $X^{\otimes n}$ is at most $C_X^n$ for all $n$. Then $\mathcal C$ is equivalent to the finite-dimensional representations of an affine supergroup scheme $G$ on super vector spaces on which a fixed $\varepsilon\in G(k)$ acts by parity, where $\varepsilon^2=1$ and conjugation by $\varepsilon$ is the parity automorphism of $\mathcal O(G)$ (2002).
needs: tensor-category braided-monoidal-category

## lie-superalgebras
Lie superalgebra | def | l-infinity-algebra
A $\mathbb Z/2$-graded space $\mathfrak g=\mathfrak g_0\oplus\mathfrak g_1$ over a field of characteristic $0$ with an even bilinear bracket, $[x,y]=-(-1)^{|x||y|}[y,x]$ and $[x,[y,z]]=[[x,y],z]+(-1)^{|x||y|}[y,[x,z]]$ for homogeneous $x,y,z$. So $\mathfrak g_0$ is a Lie algebra, $\mathfrak g_1$ a $\mathfrak g_0$-module, and the bracket $S^2\mathfrak g_1\to\mathfrak g_0$ is $\mathfrak g_0$-equivariant. As a vector space $U(\mathfrak g)\cong S(\mathfrak g_0)\otimes\Lambda(\mathfrak g_1)$.
needs: lie-algebra exterior-algebra
Orthosymplectic Lie superalgebra | def | clifford-algebra
$\mathfrak{osp}(m|2n)\subset\mathfrak{gl}(m|2n)$ preserves a nondegenerate even bilinear form on $k^{m|2n}$ that is symmetric on the even part and alternating on the odd part. Its even part is $\mathfrak{so}_m\oplus\mathfrak{sp}_{2n}$, its odd part $k^m\otimes k^{2n}$. $\mathfrak{osp}(1|2n)$ are the only simple Lie superalgebras with $\mathfrak g_1\ne0$ over $\mathbb C$ all of whose finite-dimensional representations are completely reducible (Djoković–Hochschild).
needs: lie-superalgebra general-linear-lie-superalgebra
Kac's classification of simple Lie superalgebras | thm | classification-of-simple-lie-algebras
The finite-dimensional simple Lie superalgebras over $\mathbb C$ with $\mathfrak g_1\ne0$ are (Kac 1977): the basic classical ones, with a nondegenerate even invariant form, namely $\mathfrak{sl}(m|n)$ for $m\ne n$, $\mathfrak{psl}(n|n)$ for $n\ge2$, $\mathfrak{osp}(m|2n)$, and the exceptional $D(2,1;\alpha)$, $F(4)$, $G(3)$ of dimensions $17,40,31$; the strange series $P(n),Q(n)$; and the Cartan type series $W(n),S(n),\tilde S(n),H(n)$, realised by derivations of exterior algebras.
needs: lie-superalgebra orthosymplectic-lie-superalgebra
Odd reflection | def | weyl-group
Borel subalgebras of a basic classical Lie superalgebra with the same even part need not be conjugate. If $\alpha$ is an odd isotropic simple root for $\mathfrak b$, replacing $\alpha$ by $-\alpha$ gives another positive system with Borel subalgebra $\mathfrak b'$. An irreducible module with highest weight $\lambda$ for $\mathfrak b$ has highest weight $\lambda-\alpha$ for $\mathfrak b'$ if $(\lambda,\alpha)\ne0$, and $\lambda$ if $(\lambda,\alpha)=0$. All $\mathfrak b$ with fixed even part are connected by such steps (Serganova).
needs: lie-superalgebra highest-weight-module root-system
Kac module | def | verma-module
For $\mathfrak g=\mathfrak{gl}(m|n)=\mathfrak g_{-1}\oplus\mathfrak g_0\oplus\mathfrak g_1$, block lower triangular, diagonal and upper triangular, and $V_0(\lambda)$ an irreducible finite-dimensional $\mathfrak g_0$-module extended by $\mathfrak g_1V_0(\lambda)=0$: $K(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak g_0\oplus\mathfrak g_1)}V_0(\lambda)$, of dimension $2^{mn}\dim V_0(\lambda)$. It has a unique irreducible quotient $L(\lambda)$, and these are all finite-dimensional irreducible highest weight modules up to parity shift.
needs: general-linear-lie-superalgebra theorem-of-the-highest-weight universal-enveloping-algebra
Typical weight | def | linkage-principle
A weight $\lambda$ of a basic classical Lie superalgebra with $(\lambda+\rho,\alpha)\ne0$ for all isotropic odd roots $\alpha$, $\rho=\rho_0-\rho_1$ the difference of the half sums of positive even and odd roots. For $\mathfrak{gl}(m|n)$ this holds iff $K(\lambda)$ is irreducible (Kac), and then $\operatorname{ch}L(\lambda)$ is given by a formula of Weyl type. The degree of atypicality is the maximal number of linearly independent, mutually orthogonal isotropic roots orthogonal to $\lambda+\rho$; it is $\min(m,n)$ for the trivial module of $\mathfrak{gl}(m|n)$.
needs: kac-module root-system
Brundan's theorem on gl(m|n) | thm | kazhdan-lusztig-conjecture
The multiplicities $[K(\lambda):L(\mu)]$ of finite-dimensional integral modules of $\mathfrak{gl}(m|n)$ over $\mathbb C$ are the values at $q=1$ of the entries of the transition matrix between a canonical basis and the monomial basis of $\Lambda^m\mathscr V\otimes\Lambda^n\mathscr V^*$, $\mathscr V$ the natural module of $U_q(\mathfrak{gl}_\infty)$ (2003). The action of $\mathfrak{gl}_\infty$ at $q=1$ comes from summands of tensoring with $k^{m|n}$ and its dual. An earlier algorithm for the characters is due to Serganova.
needs: kac-module canonical-basis exterior-algebra

## categorification
Split Grothendieck group | def | triangulated-category
For an additive category $\mathcal A$, the abelian group $K_0^\oplus(\mathcal A)$ generated by isomorphism classes with $[X\oplus Y]=[X]+[Y]$. If endomorphism rings of indecomposables are local and every object is a finite sum of them, it is free on the indecomposables. A shift functor makes it a $\mathbb Z[v^{\pm1}]$-module, a tensor product a ring. A categorification of an algebra $A$ is a monoidal category with an isomorphism of its Grothendieck ring with $A$. $K_0$ of the homotopy category $K^b(\mathcal A)$ as triangulated category is again $K_0^\oplus(\mathcal A)$.
needs: grothendieck-group krull-schmidt-theorem
Soergel's categorification theorem | thm | iwahori-hecke-algebra
For a Coxeter system $(W,S)$ and a reflection faithful representation over an infinite field of characteristic $\ne2$, the split Grothendieck ring of graded Soergel bimodules is isomorphic to the Iwahori–Hecke algebra, with $R\otimes_{R^s}R$, suitably shifted, corresponding to $C'_s$. The indecomposables up to shift and isomorphism are $B_w$, $w\in W$: $B_w$ is the summand of the Bott–Samelson bimodule of a reduced word of $w$ that occurs in no such bimodule for shorter elements.
needs: soergel-bimodule kazhdan-lusztig-basis split-grothendieck-group
Soergel's conjecture | thm | hard-lefschetz-theorem hodge-decomposition
Over $\mathbb R$ the indecomposable Soergel bimodule $B_w$ corresponds to the Kazhdan–Lusztig basis element $C'_w$. For Weyl groups Soergel deduced it from the decomposition theorem; Elias and Williamson (2014) proved it for all Coxeter groups by establishing hard Lefschetz and the Hodge–Riemann relations for $B_w\otimes_R\mathbb R$. It implies Kazhdan–Lusztig positivity and the Kazhdan–Lusztig conjecture. In characteristic $p$ the classes $[B_w]$ form the $p$-canonical basis, which can differ from $(C'_w)$.
needs: soergels-categorification-theorem
Rouquier complex | def | khovanov-homology
$F_s=(0\to B_s\to R(1)\to0)$ in the homotopy category $K^b$ of Soergel bimodules, with $B_s=R\otimes_{R^s}R(1)$, the map multiplication and $B_s$ in degree $0$. It is invertible for $\otimes_R$ with inverse $R(-1)\to B_s$, and the $F_s$ satisfy the braid relations of $W$ up to homotopy, so $K^b$ carries an action of the braid group categorifying its map to the Hecke algebra. For $W=S_n$ Hochschild homology of these complexes gives a link homology categorifying the HOMFLY–PT polynomial (Khovanov).
needs: soergel-bimodule braid-groups chain-complex
sl2-categorification | def | affine-hecke-algebra
A $k$-linear abelian category $\mathcal A$ whose objects have finite length, with an adjoint pair of exact functors $(E,F)$, $F$ also isomorphic to a left adjoint of $E$, such that $[E],[F]$ give a locally finite $\mathfrak{sl}_2$-action on $\mathbb Q\otimes K_0(\mathcal A)$ with simple objects as weight vectors, and with $X\in\mathrm{End}(E)$, $T\in\mathrm{End}(E^2)$ satisfying the relations of a (degenerate) affine Hecke algebra (Chuang–Rouquier). For symmetric groups $E$ and $F$ are summands of restriction and induction.
needs: sl2 grothendieck-group adjoint-functors
Chuang–Rouquier derived equivalence | thm | broues-abelian-defect-group-conjecture
An $\mathfrak{sl}_2$-categorification on $\mathcal A=\bigoplus_\lambda\mathcal A_\lambda$ gives equivalences $D^b(\mathcal A_\lambda)\simeq D^b(\mathcal A_{-\lambda})$, by a complex of functors built from divided powers of $E$ and $F$ that lifts the action of the reflection in $SL_2$. Consequently blocks of symmetric groups over a field of characteristic $p$ of equal weight are derived equivalent; with a result of Chuang and Kessar this gives Broué's conjecture for symmetric groups (2008).
needs: sl2-categorification derived-categories
KLR algebra | def | iwahori-hecke-algebra
For a symmetrisable Cartan datum with vertex set $I$, $\nu\in\mathbb N[I]$ of height $n$, and polynomials $Q_{ij}(u,v)$ encoding the Cartan matrix: the graded algebra $R(\nu)$ generated by idempotents $e(\mathbf i)$, $\mathbf i\in I^n$ of content $\nu$, commuting $x_1,\dots,x_n$ and $\tau_1,\dots,\tau_{n-1}$, with $\tau_k^2e(\mathbf i)=Q_{i_k,i_{k+1}}(x_k,x_{k+1})e(\mathbf i)$ and braid relations up to correction terms. For $\nu=n\alpha_i$ it is the nilHecke algebra. Cyclotomic quotients in type $A$ are isomorphic to blocks of Hecke algebras of $S_n$ (Brundan–Kleshchev, Rouquier).
needs: generalised-cartan-matrix graded-ring
Khovanov–Lauda–Rouquier theorem | thm | hall-algebra
Induction and restriction make the sum over $\nu$ of the Grothendieck groups of finitely generated graded projective $R(\nu)$-modules, $R(\nu)$ the KLR algebras over a field, a bialgebra isomorphic to Lusztig's $\mathbb Z[q^{\pm1}]$-form of $U_q^-(\mathfrak g)$, with $q$ acting by grading shift. For symmetric Cartan matrices, geometric $Q_{ij}$ and characteristic $0$ the classes of indecomposable projectives, suitably shifted, form the canonical basis (Varagnolo–Vasserot, Rouquier).
needs: klr-algebra canonical-basis split-grothendieck-group
Ariki's theorem | thm | specht-module decomposition-matrix
Let $q\in\mathbb C$ be a primitive $e$-th root of unity, $e\ge2$, and $\mathcal H_n(q)$ the Iwahori–Hecke algebra of $S_n$. Then $\bigoplus_nK_0(\mathcal H_n(q)\text{-proj})\otimes\mathbb C$ is the level one module $L(\Lambda_0)$ of $\widehat{\mathfrak{sl}}_e$, with Chevalley generators acting by summands of induction and restriction, and the indecomposable projectives give its canonical basis at $q=1$. It proves the conjecture of Lascoux, Leclerc and Thibon computing decomposition numbers of $\mathcal H_n(q)$ (1996).
needs: iwahori-hecke-algebra canonical-basis integrable-highest-weight-module

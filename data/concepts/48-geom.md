## projective-geometry
Affine space | def | linear-algebra
A set $A$ with a simply transitive action of a vector space $V$; the vector taking $p$ to $q$ is written $q-p$. Affine maps satisfy $f(p+v)=f(p)+Lv$ with $L$ linear. The combination $\sum\lambda_ip_i$ is defined without an origin when $\sum\lambda_i=1$. The complement of a hyperplane in $\mathbb P(V\oplus k)$ is an affine space, and parallel lines meet in the hyperplane.
needs: vector-space group-action
lean: AddTorsor, AffineMap
Euclidean isometry | def | orthogonal-group coxeter-groups
A distance-preserving map of $\mathbb R^n$. It has the form $x\mapsto Ax+b$ with $A\in O(n)$, and is a composition of at most $n+1$ reflections in hyperplanes. The isometries form the group $\mathbb R^n\rtimes O(n)$. In the plane they are rotations, translations, reflections and glide reflections; an orientation-preserving isometry of $\mathbb R^3$ is a screw motion (Chasles), including the degenerate cases.
needs: affine-space
lean: AffineIsometryEquiv
Fundamental theorem of projective geometry | thm | 
Let $V,W$ be vector spaces of finite dimension $\ge3$ over fields. A bijection $\mathbb P(V)\to\mathbb P(W)$ that maps lines onto lines is induced by a semilinear bijection $V\to W$, unique up to a scalar. Over $\mathbb R$, which has no nontrivial automorphism, such maps are projective, i.e. elements of $PGL(V)$ if $V=W$; over $\mathbb C$ complex conjugation gives others.
needs: projective-space
Projective duality | thm | dual-variety
Hyperplanes of $\mathbb P(V)$ are the points of $\mathbb P(V^*)$, and $U\mapsto U^\perp$ is an inclusion-reversing bijection between subspaces of dimension $k$ in $\mathbb P^n$ and of dimension $n-1-k$ in the dual space. So each theorem on incidence in projective planes over fields remains true when points and lines are exchanged. A nondegenerate quadratic form identifies the two spaces by polarity.
needs: projective-space
Conic section | def | algebraic-curves
A plane curve given by a quadratic equation; in $\mathbb P^2$, the zeros of a ternary quadratic form. Over a field a smooth conic with a rational point is isomorphic to $\mathbb P^1$. Any five points, no four collinear, lie on exactly one conic. Over $\mathbb R$ all smooth conics with points are projectively equivalent; ellipse, parabola and hyperbola meet the line at infinity in $0,1,2$ real points.
needs: projective-space
Pappus's theorem | thm | commutative-algebra
If $A,B,C$ lie on one line and $A',B',C'$ on another, all distinct from the intersection of the lines, then $AB'\cap A'B$, $AC'\cap A'C$, $BC'\cap B'C$ are collinear. It holds in $\mathbb P^2(K)$ for a division ring $K$ iff $K$ is commutative. It implies Desargues's theorem (Hessenberg), and for finite planes the converse holds because finite division rings are commutative.
needs: projective-space division-ring
Pascal's theorem | thm | bezouts-theorem
For six points $A_1,\dots,A_6$ on a smooth conic, the intersections of opposite sides $A_1A_2\cap A_4A_5$, $A_2A_3\cap A_5A_6$, $A_3A_4\cap A_6A_1$ are collinear. Conversely, a hexagon with this property, no three vertices collinear, is inscribed in a conic (Braikenridge–Maclaurin). For a conic that degenerates to two lines it is Pappus's theorem; its dual is Brianchon's theorem on circumscribed hexagons.
needs: conic-section
Inversion in a sphere | def | conformal-map conformal-geometry
The map $x\mapsto c+R^2\frac{x-c}{|x-c|^2}$ of $\mathbb R^n\cup\{\infty\}$. It is an involution fixing the sphere of centre $c$ and radius $R$, preserves angles, reverses orientation and maps spheres and hyperplanes to spheres and hyperplanes. Inversions and reflections generate the Möbius group, which is isomorphic to $O^+(n+1,1)$ and thus to the isometry group of $\mathbb H^{n+1}$.
needs: euclidean-isometry
lean: EuclideanGeometry.inversion
Erlangen programme | def | cartan-geometry
A geometry in the sense of Klein (1872) is a space $X$ with a transitive action of a group $G$, i.e. $X=G/H$; its notions are those invariant under $G$. Projective geometry is $PGL_{n+1}(\mathbb R)$ on $\mathbb P^n$. The stabiliser of a hyperplane gives affine geometry, that of a ball hyperbolic geometry. Cartan geometries are the curved versions.
needs: homogeneous-space
## smooth-manifolds
Smooth manifold | def | general-topology
A Hausdorff, second countable space $M$ with an atlas of homeomorphisms from open sets $U_i$ to open subsets of $\mathbb R^n$ whose transition maps $\varphi_j\varphi_i^{-1}$ are $C^\infty$. Compatible atlases define the same structure. A map is smooth if it is so in charts. Every topological manifold of dimension $\le3$ has a unique smooth structure up to diffeomorphism; in dimension 4 there are some with none and some with infinitely many.
needs: topological-space derivative
lean: IsManifold
Immersion and submersion | def | differential-topology
A smooth map $f:M\to N$ has a differential $df_p:T_pM\to T_{f(p)}N$. It is an immersion if every $df_p$ is injective and a submersion if every $df_p$ is surjective. In suitable charts it is then $x\mapsto(x,0)$ or $(x,y)\mapsto x$. An injective immersion with compact domain is an embedding; a line of irrational slope in the torus shows that compactness is needed.
needs: tangent-bundle inverse-function-theorem
lean: Manifold.IsImmersion, Manifold.IsSubmersion
Embedded submanifold | def | sards-theorem whitney-embedding-theorem
A subset $S\subset M$ that in suitable charts of $M$ is $\mathbb R^k\subset\mathbb R^n$; equivalently the image of an immersion that is a homeomorphism onto its image. If $q$ is a regular value of $f:M\to N$, i.e. $df_p$ is surjective for all $p\in f^{-1}(q)$, then $f^{-1}(q)$ is an embedded submanifold of codimension $\dim N$ with tangent space $\ker df_p$.
needs: immersion-and-submersion
Tensor field | def | tensor-product
A smooth section of $TM^{\otimes r}\otimes T^*M^{\otimes s}$. Equivalently, a map $\Omega^1(M)^r\times\mathfrak X(M)^s\to C^\infty(M)$ that is $C^\infty(M)$-multilinear; this criterion shows that curvature and torsion are tensors, whereas $(X,Y)\mapsto\nabla_XY$ and $[X,Y]$ are not. Riemannian metrics and differential forms are examples. Tensors with lower indices pull back along every smooth map.
needs: vector-field differential-form
Volume form | def | haar-measure
A nowhere vanishing $n$-form on an $n$-manifold. One exists iff $M$ is orientable, i.e. has an atlas whose transition maps have positive Jacobian determinant. On an oriented manifold compactly supported $n$-forms have a coordinate-independent integral. An oriented Riemannian manifold has the volume form $\sqrt{\det g}\,dx^1\wedge\cdots\wedge dx^n$. On a closed connected manifold two volume forms with equal integral are related by a diffeomorphism (Moser).
needs: differential-form
De Rham cohomology | def | algebraic-topology
$H^k_{dR}(M)=\ker(d:\Omega^k\to\Omega^{k+1})/d\Omega^{k-1}$, closed forms modulo exact ones, a graded-commutative ring under $\wedge$. Homotopic smooth maps induce the same homomorphism, and open covers $M=U\cup V$ give Mayer–Vietoris sequences. For a closed connected oriented $n$-manifold integration gives $H^n_{dR}(M)\cong\mathbb R$. On $\mathbb R^2\setminus0$ the class of $d\theta$ generates $H^1$.
needs: differential-form
Poincaré lemma | thm | sheaf-theory
On a contractible manifold, e.g. a star-shaped open subset of $\mathbb R^n$, every closed $k$-form with $k\ge1$ is exact. For a domain star-shaped about 0 a primitive of $\omega$ is $\int_0^1t^{k-1}\iota_x\omega_{tx}\,dt$. So the sheaf complex $0\to\mathbb R\to\Omega^0\to\Omega^1\to\cdots$ is exact on every manifold.
needs: de-rham-cohomology
Distribution on a manifold | def | foliations sub-riemannian-geometry contact-geometry
A subbundle $D\subset TM$ of rank $k$, given locally by $k$ independent vector fields or as the common kernel of $n-k$ independent 1-forms. Its integral manifolds are submanifolds with $T_pN=D_p$. It is integrable if one of dimension $k$ passes through each point. At the other extreme are distributions whose sections generate $TM$ by iterated brackets, such as $\ker(dz-y\,dx)$ on $\mathbb R^3$.
needs: vector-field
## curves-surfaces
First fundamental form | def | riemannian-geometry
The restriction $\mathrm I_p=\langle\cdot,\cdot\rangle|_{T_pS}$ of the inner product of $\mathbb R^3$ to the tangent planes of a surface. For a parametrisation $x(u,v)$ it is $E\,du^2+2F\,du\,dv+G\,dv^2$ with $E=\langle x_u,x_u\rangle$, $F=\langle x_u,x_v\rangle$, $G=\langle x_v,x_v\rangle$. It determines lengths, angles and the area element $\sqrt{EG-F^2}\,du\,dv$.
needs: embedded-submanifold
Gauss map | def | minimal-surfaces degree-of-a-map
For an oriented surface $S\subset\mathbb R^3$ the map $N:S\to S^2$ sending $p$ to the unit normal. Its differential is an endomorphism of $T_pS$; the shape operator $-dN_p$ is self-adjoint with determinant the Gauss curvature. For closed $S$ the degree of $N$ is $\frac12\chi(S)$, with the outward normal. For hypersurfaces in $\mathbb R^{n+1}$ the definitions are the same.
needs: embedded-submanifold
Second fundamental form | def | riemannian-geometry
$\mathrm{II}(v,w)=\langle-dN(v),w\rangle$, a symmetric form on $T_pS$; $\mathrm{II}(v,v)$ is the normal component of the acceleration of a curve in $S$ with velocity $v$. For a submanifold $S$ of a Riemannian manifold it is the normal part of $\nabla_XY$, with values in the normal bundle. It vanishes identically iff $S$ is totally geodesic, i.e. geodesics of $S$ are geodesics of the ambient space.
needs: gauss-map
Principal curvatures | def | eigenvalue
The eigenvalues $\kappa_1,\kappa_2$ of the shape operator, i.e. the extreme values of $\mathrm{II}(v,v)$ on unit tangent vectors. The curvature in direction $\theta$ from the first eigenvector is $\kappa_1\cos^2\theta+\kappa_2\sin^2\theta$ (Euler). The mean curvature is $H=\frac12(\kappa_1+\kappa_2)$, or $\kappa_1+\kappa_2$ in part of the literature. A connected surface with $\kappa_1=\kappa_2$ everywhere lies in a plane or sphere.
needs: second-fundamental-form
Theorema Egregium | thm | riemann-curvature-tensor
The Gauss curvature $\kappa_1\kappa_2$ can be expressed by the coefficients of the first fundamental form and their derivatives up to order 2, so it is invariant under local isometries (Gauss 1827). In orthogonal coordinates $K=-\frac1{2\sqrt{EG}}\big[\big(\frac{E_v}{\sqrt{EG}}\big)_v+\big(\frac{G_u}{\sqrt{EG}}\big)_u\big]$. Hence no open part of a sphere is isometric to a plane region.
needs: first-fundamental-form gauss-curvature
Fundamental theorem of surface theory | thm | cartan-geometry
The forms $\mathrm I,\mathrm{II}$ satisfy the Gauss equation, which expresses $\det\mathrm{II}/\det\mathrm I$ by $\mathrm I$, and the Codazzi equations $(\nabla_X\mathrm{II})(Y,Z)=(\nabla_Y\mathrm{II})(X,Z)$. Conversely, a positive definite and a symmetric form on a simply connected domain that satisfy them come from an immersion in $\mathbb R^3$, unique up to rigid motion (Bonnet 1867).
needs: first-fundamental-form second-fundamental-form
Geodesic curvature | def | geodesic
For a unit speed curve $\gamma$ on an oriented surface, $\kappa_g=\langle\gamma'',N\times\gamma'\rangle$, the tangential part of the acceleration. With the normal curvature it satisfies $\kappa^2=\kappa_g^2+\mathrm{II}(\gamma',\gamma')^2$. It depends only on the first fundamental form, and it vanishes iff $\gamma$ is a geodesic. A circle of latitude at angle $\varphi$ from the equator of the unit sphere has $|\kappa_g|=\tan\varphi$.
needs: second-fundamental-form
Developable surface | def |
A surface in $\mathbb R^3$ with $K=0$, i.e. locally isometric to the plane. Near each point of an open dense subset it is part of a plane, a cylinder, a cone or the surface swept out by the tangents of a space curve; in particular it is ruled. A complete one is a cylinder over a plane curve (Hartman–Nirenberg). The helicoid is ruled but not developable.
needs: theorema-egregium
Four-vertex theorem | thm |
The curvature of a simple closed smooth curve in the plane has at least four local extrema; an ellipse that is not a circle has exactly four (Mukhopadhyaya for convex curves, Kneser in general). Conversely, a continuous function on the circle that is a nonzero constant or has at least two local maxima and two local minima is the curvature of a simple closed curve (Gluck, Dahlberg).
needs: frenet-formulas
Hilbert's theorem on surfaces of negative curvature | thm | hyperbolic-plane
No complete surface of constant negative curvature has a smooth isometric immersion in $\mathbb R^3$ (Hilbert 1901), so the hyperbolic plane is not a surface in space. More generally there is none with $K\le-c<0$ (Efimov). The pseudosphere realises a part of the hyperbolic plane, and by the Nash–Kuiper theorem $C^1$ isometric embeddings exist.
needs: gauss-curvature hopf-rinow-theorem
## riemannian-geometry
Riemannian metric | def | partition-of-unity
An inner product $g_p$ on each tangent space $T_pM$, depending smoothly on $p$; in coordinates a positive definite symmetric matrix $(g_{ij})$. The length of a curve is $\int\sqrt{g(\dot\gamma,\dot\gamma)}\,dt$, and the infimum of lengths of curves from $p$ to $q$ is a distance on a connected $M$ that induces its topology. Every manifold has a metric, by partitions of unity.
needs: tensor-field
lean: Bundle.ContMDiffRiemannianMetric, IsRiemannianManifold
Parallel transport | def | connection-on-a-principal-bundle
For a connection $\nabla$ on a vector bundle and a curve $\gamma$ from $p$ to $q$, the linear isomorphism $E_p\to E_q$ taking $s(0)$ to $s(1)$ for the solution of $\nabla_{\dot\gamma}s=0$. For the Levi-Civita connection it is an isometry of tangent spaces. Around a small parallelogram with sides $\varepsilon X,\varepsilon Y$ it differs from the identity by $\varepsilon^2R(X,Y)$ up to sign and higher order.
needs: connection-on-a-vector-bundle picard-lindelof-theorem
Riemannian exponential map | def | exponential-map
$\exp_p(v)=\gamma_v(1)$ for the geodesic with $\gamma_v(0)=p$, $\dot\gamma_v(0)=v$. It is a diffeomorphism near $0\in T_pM$ and gives normal coordinates, in which $g_{ij}=\delta_{ij}-\frac13R_{ikjl}x^kx^l+O(|x|^3)$, where $R_{ijij}$ is the sectional curvature of the plane of $e_i,e_j$. For a bi-invariant metric on a Lie group it is, at the identity, the Lie group exponential.
needs: geodesic
Hopf–Rinow theorem | thm | length-space
For a connected Riemannian manifold the following are equivalent: $M$ is complete as a metric space; closed bounded sets are compact; $\exp_p$ is defined on all of $T_pM$ for one $p$, or for all $p$. Then any two points are joined by a geodesic of length $d(p,q)$. The converse of the last statement fails for an open ball in $\mathbb R^n$.
needs: riemannian-exponential-map
Sectional curvature | def | gauss-curvature
$K(\sigma)=\frac{\langle R(X,Y)Y,X\rangle}{|X|^2|Y|^2-\langle X,Y\rangle^2}$ for the plane $\sigma\subset T_pM$ spanned by $X,Y$; it is the Gauss curvature at $p$ of the surface $\exp_p(\sigma)$. A complete simply connected manifold with constant $K$ is a sphere, Euclidean space or hyperbolic space up to scale (Killing–Hopf). If $n\ge3$ and $M$ is connected, $K(\sigma)=f(p)$ implies that $f$ is constant (Schur).
needs: riemann-curvature-tensor
Scalar curvature | def | positive-scalar-curvature
$\mathrm{scal}=\operatorname{tr}_g\mathrm{Ric}=\sum_{i\ne j}K(e_i,e_j)$ for an orthonormal basis, equal to $2K$ on surfaces and $n(n-1)$ on the unit sphere $S^n$. It measures the volume of small balls: $\operatorname{vol}B_r(p)=\omega_nr^n\big(1-\frac{\mathrm{scal}(p)}{6(n+2)}r^2+O(r^4)\big)$. Every closed manifold of dimension $\ge3$ has a metric with $\mathrm{scal}=-1$.
needs: ricci-curvature
Killing vector field | def | noethers-theorem
A vector field $X$ with $\mathcal L_Xg=0$, i.e. $\langle\nabla_YX,Z\rangle+\langle Y,\nabla_ZX\rangle=0$; its flow consists of isometries. The isometry group is a Lie group (Myers–Steenrod) of dimension at most $\frac{n(n+1)}2$. Along a geodesic $\langle X,\dot\gamma\rangle$ is constant. A closed manifold with $\mathrm{Ric}<0$ has no nonzero Killing field, so its isometry group is finite (Bochner).
needs: levi-civita-connection lie-derivative
Bishop–Gromov inequality | thm | metric-geometry
If $M^n$ is complete with $\mathrm{Ric}\ge(n-1)k$ and $V_k(r)$ is the volume of an $r$-ball in the simply connected space of constant curvature $k$, then $\operatorname{vol}B_r(p)/V_k(r)$ is nonincreasing in $r$, with limit 1 at 0. Hence $\operatorname{vol}B_r\le V_k(r)$. It implies uniform bounds on the number of disjoint small balls and polynomial growth of finitely generated subgroups of $\pi_1$ for $k=0$ (Milnor).
needs: ricci-curvature
## symmetric-spaces
Riemannian symmetric space | def | homogeneous-space
A connected Riemannian manifold such that for each $p$ there is an isometry $s_p$ with $s_p(p)=p$ and $d(s_p)_p=-1$. It is complete and homogeneous, $M=G/K$ with $G$ the identity component of the isometry group and $K$ compact, and its curvature tensor is parallel. $\mathbb R^n$, $S^n$, $\mathbb H^n$, Grassmannians and compact Lie groups with bi-invariant metric are examples.
needs: riemannian-metric geodesic
Cartan involution | def | iwasawa-decomposition
For a real semisimple Lie algebra $\mathfrak g$, an involution $\theta$ such that $-\kappa(X,\theta Y)$ is positive definite, $\kappa$ the Killing form. It exists and is unique up to inner automorphisms. The eigenspaces give $\mathfrak g=\mathfrak k\oplus\mathfrak p$ with $[\mathfrak k,\mathfrak p]\subset\mathfrak p$, $[\mathfrak p,\mathfrak p]\subset\mathfrak k$. On the group level $K\times\mathfrak p\to G$, $(k,X)\mapsto k\exp X$, is a diffeomorphism; for $SL_n(\mathbb R)$, $\theta(X)=-X^T$, it is the polar decomposition.
needs: killing-form lie-groups
Symmetric space of noncompact type | def | cartan-hadamard-theorem
$X=G/K$ with $G$ a connected semisimple Lie group with finite centre and without compact factors, and $K$ a maximal compact subgroup. On $\mathfrak p=T_KX$ the metric is a multiple of the Killing form on each simple factor and $R(X,Y)Z=-[[X,Y],Z]$. Hence the sectional curvature is $\le0$, and $X$ is diffeomorphic to $\mathbb R^n$. All maximal compact subgroups of $G$ are conjugate, by Cartan's fixed point theorem.
needs: riemannian-symmetric-space cartan-involution
Space of positive definite matrices | def | singular-value-decomposition information-geometry
$P_n=SL_n(\mathbb R)/SO(n)$, the positive definite symmetric matrices of determinant 1, with $g\cdot P=gPg^T$ and metric $\operatorname{tr}(P^{-1}dP\,P^{-1}dP)$. The distance is $d(P,Q)=\big(\sum\log^2\lambda_i\big)^{1/2}$, $\lambda_i$ the eigenvalues of $P^{-1}Q$. $P_2$ is the hyperbolic plane up to scale. Every symmetric space of noncompact type is, after rescaling its irreducible factors, a totally geodesic submanifold of some $P_n$.
needs: symmetric-space-of-noncompact-type
Duality of symmetric spaces | thm | lie-algebras
If $\mathfrak g=\mathfrak k\oplus\mathfrak p$ is the decomposition of a symmetric space of noncompact type, then $\mathfrak k\oplus i\mathfrak p\subset\mathfrak g\otimes\mathbb C$ is the Lie algebra of a compact group and defines a symmetric space of compact type, of curvature $\ge0$. This is a bijection of simply connected spaces. Examples are $\mathbb H^n\leftrightarrow S^n$, complex hyperbolic space $\leftrightarrow\mathbb{CP}^n$, and $G_{\mathbb C}/G\leftrightarrow G$ for $G$ compact.
needs: symmetric-space-of-noncompact-type
Rank of a symmetric space | def | tits-building
The dimension of a maximal totally geodesic flat subspace; for $G/K$ of noncompact type it is the dimension of a maximal abelian subspace of $\mathfrak p$, and all such subspaces are conjugate under $K$. $SL_n(\mathbb R)/SO(n)$ has rank $n-1$. Those of noncompact type and rank 1 are the hyperbolic spaces over $\mathbb R,\mathbb C,\mathbb H$ and the octonionic plane; they are the ones of strictly negative curvature.
needs: symmetric-space-of-noncompact-type
Cartan's classification of symmetric spaces | thm | dynkin-diagram
A simply connected symmetric space is a product of a Euclidean space and irreducible ones. The irreducible spaces of noncompact type correspond to noncompact simple real Lie algebras: $G/K$ with $G$ a complex simple group, or $G$ a noncompact real form of one. By duality the compact ones are simple compact groups and quotients $G/K$, in seven infinite families and twelve exceptional spaces (1926).
needs: duality-of-symmetric-spaces
Hermitian symmetric space | def | shimura-varieties several-complex-variables
A symmetric space with a complex structure for which the metric is Hermitian and the symmetries $s_p$ are holomorphic; it is then Kähler. An irreducible $G/K$ is Hermitian iff $K$ has infinite centre. The compact type contains $\mathbb P^n(\mathbb C)$, complex Grassmannians and smooth quadrics; in the noncompact type the disc, the Siegel upper half-space and two exceptional domains of dimensions 16 and 27 are examples.
needs: riemannian-symmetric-space complex-manifold
Locally symmetric space | def | group-cohomology
A Riemannian manifold with $\nabla R=0$; equivalently, geodesic symmetries are local isometries. A complete one is $\Gamma\backslash X$ with $X$ a simply connected symmetric space and $\Gamma$ acting discretely and freely. If $X$ is of noncompact type, $\Gamma\backslash X$ is aspherical with fundamental group $\Gamma$, so $H^*(\Gamma;\mathbb R)$ is computed on it. Hyperbolic manifolds are the case $X=\mathbb H^n$.
needs: riemannian-symmetric-space riemann-curvature-tensor
Spherical function | def | abstract-harmonic-analysis special-functions
A $K$-bi-invariant smooth function $\varphi$ on $G$ with $\varphi(1)=1$ that is an eigenfunction of all $G$-invariant differential operators on the symmetric space $G/K$. In the noncompact case $\varphi_\lambda(g)=\int_Ke^{(i\lambda-\rho)(H(gk))}dk$ with $H(g)$ the logarithm of the $A$-component in $G=KAN$ (Harish-Chandra). On $S^2$ they are the Legendre polynomials $P_l(\cos\theta)$.
needs: riemannian-symmetric-space iwasawa-decomposition
Harish-Chandra embedding | thm | shimura-varieties
For a Hermitian symmetric space $G/K$ of noncompact type, $\mathfrak g\otimes\mathbb C=\mathfrak p^+\oplus\mathfrak k_{\mathbb C}\oplus\mathfrak p^-$ with $\mathfrak p^\pm$ the $\pm i$-eigenspaces of the complex structure on $\mathfrak p_{\mathbb C}$. The map $\mathfrak p^+\to G_{\mathbb C}/K_{\mathbb C}P^-$, $X\mapsto\exp X$, is an open embedding whose image contains $G/K$, and $G/K$ is a bounded domain in $\mathfrak p^+\cong\mathbb C^n$. Conversely every bounded domain in which each point is an isolated fixed point of a holomorphic involution arises in this way.
needs: hermitian-symmetric-space symmetric-space-of-noncompact-type
Margulis arithmeticity theorem | thm | homogeneous-dynamics
Let $G$ be a connected semisimple Lie group with trivial centre, no compact factors and real rank $\ge2$, and $\Gamma$ an irreducible lattice, i.e. a discrete subgroup of finite covolume dense modulo each proper normal factor. Then there are a semisimple algebraic group $H$ over $\mathbb Q$ and a surjection $H(\mathbb R)^0\to G$ with compact kernel such that the image of $H(\mathbb Z)\cap H(\mathbb R)^0$ is commensurable with $\Gamma$. In $SO(n,1)$, $n\ge2$, there are lattices that are not arithmetic (Gromov–Piatetski-Shapiro for all $n$).
needs: rank-of-a-symmetric-space arithmetic-group margulis-superrigidity
## hyperbolic-geometry
Hyperbolic space | def | minkowski-space
$\mathbb H^n=\{x\in\mathbb R^{n+1}:-x_0^2+x_1^2+\cdots+x_n^2=-1,\ x_0>0\}$ with the induced metric, of constant curvature $-1$; $\cosh d(x,y)=-\langle x,y\rangle$ and the isometry group is $O^+(n,1)$. Other models are the ball with $\frac{4|dx|^2}{(1-|x|^2)^2}$ and the half-space $x_n>0$ with $\frac{|dx|^2}{x_n^2}$. Isometries extend to the sphere at infinity $S^{n-1}$ as Möbius transformations.
needs: riemannian-metric sectional-curvature
Classification of hyperbolic isometries | thm |
An isometry of $\mathbb H^n$ other than the identity is elliptic, with a fixed point in $\mathbb H^n$; parabolic, with none and exactly one at infinity; or loxodromic, with none and exactly two at infinity, whose joining geodesic it translates. For $\pm A\in PSL_2(\mathbb C)$, $A\ne\pm1$, these cases are $\operatorname{tr}^2A\in[0,4)$, $\operatorname{tr}^2A=4$ and $\operatorname{tr}^2A\notin[0,4]$.
needs: hyperbolic-space
Hyperbolic manifold | def | low-dimensional-topology
A Riemannian manifold of constant curvature $-1$. A complete connected one is $\mathbb H^n/\Gamma$ with $\Gamma\cong\pi_1$ a discrete torsion-free group of isometries. Closed orientable surfaces are hyperbolic iff the genus is at least 2. For even $n$ and finite volume, $\operatorname{vol}(M)=(-1)^{n/2}\frac12\operatorname{vol}(S^n)\chi(M)$ (Gauss–Bonnet). Ends of finite-volume manifolds are cusps, with flat cross-section.
needs: hyperbolic-space covering-space
Margulis lemma | thm | nilpotent-group
There is $\varepsilon_n>0$ such that for each discrete group $\Gamma$ of isometries of $\mathbb H^n$ and each $x$, the elements with $d(x,\gamma x)<\varepsilon_n$ generate a virtually nilpotent group. Hence the part of a complete orientable hyperbolic 3-manifold where the injectivity radius is less than $\varepsilon_3/2$ is a disjoint union of tubes about short closed geodesics and cusps. The rest is compact if the volume is finite.
needs: hyperbolic-manifold
Ideal tetrahedron | def | hyperbolic-volume
A geodesic tetrahedron in $\mathbb H^3$ with all vertices at infinity. The orientation-preserving isometry class is given by the cross-ratio $z$ of the vertices, $\operatorname{Im}z>0$, up to $z\mapsto\frac1{1-z}$, $1-\frac1z$. Volume is largest, $1.0149\ldots$, for the regular one, $z=e^{i\pi/3}$. Gluing gives a hyperbolic structure if around each edge the product of shapes is 1 with total angle $2\pi$ (Thurston); the figure-eight knot complement consists of two regular ones.
needs: hyperbolic-space cross-ratio
Hyperbolic Dehn surgery theorem | thm | hyperbolic-knot
Let $M$ be an orientable hyperbolic 3-manifold of finite volume with $k$ cusps. If finitely many slopes are excluded at each cusp, all remaining Dehn fillings of $M$ are hyperbolic. Their volumes are less than $\operatorname{vol}(M)$ and converge to it when all slopes tend to infinity (Thurston). So volumes of hyperbolic 3-manifolds accumulate, whereas for $n\ge4$ they form a discrete set (Wang).
needs: hyperbolic-manifold dehn-surgery
Hyperbolisation theorem | thm | ricci-flow
A closed orientable irreducible 3-manifold with infinite fundamental group that contains no subgroup $\mathbb Z^2$ is hyperbolic. Thurston proved it for Haken manifolds, i.e. if there is an incompressible surface, and for irreducible atoroidal manifolds with nonempty boundary of tori other than a few Seifert fibred ones. The general case follows from Perelman's proof of geometrisation.
needs: hyperbolic-manifold incompressible-surface
Geometrically finite Kleinian group | def |
A finitely generated $\Gamma\subset PSL_2(\mathbb C)$ whose convex core, the quotient by $\Gamma$ of the convex hull of its limit set, has finite volume. Equivalently, $\Gamma$ has a fundamental polyhedron with finitely many faces. Lattices are examples. Every finitely generated Kleinian group is an algebraic limit of geometrically finite ones (density theorem: Brock–Bromberg, Namazi–Souto, Ohshika).
needs: kleinian-group hyperbolic-space
Quasi-Fuchsian group | def | teichmuller-theory quasiconformal-maps
A Kleinian group isomorphic to a surface group whose limit set is a Jordan curve in $\mathbb P^1(\mathbb C)$ preserved with both sides. The quotients of the two sides are Riemann surfaces, and by Bers's simultaneous uniformisation each pair in $\mathcal T(S)\times\mathcal T(\overline S)$ occurs for exactly one group up to conjugation, for $S$ closed of genus $\ge2$. The limit set is a circle or has Hausdorff dimension $>1$ (Bowen).
needs: kleinian-group fuchsian-group
Tameness theorem | thm |
A complete hyperbolic 3-manifold with finitely generated fundamental group is homeomorphic to the interior of a compact manifold with boundary (Agol; Calegari–Gabai 2004). For surface groups and other indecomposable cases it is due to Bonahon. It implies Ahlfors's conjecture that the limit set has measure zero or is $\mathbb P^1(\mathbb C)$. For arbitrary open 3-manifolds it fails, e.g. for the contractible Whitehead manifold.
needs: hyperbolic-manifold kleinian-group
Ending lamination theorem | thm | curve-complex mapping-class-groups
A hyperbolic 3-manifold with finitely generated fundamental group is determined up to isometry by its topological type and its end invariants: the conformal structure at infinity for a geometrically finite end, and for a degenerate end the lamination that is the limit of simple closed geodesics leaving every compact set (Brock–Canary–Minsky). The invariants generalise the pair of Riemann surfaces of a quasi-Fuchsian group.
needs: tameness-theorem quasi-fuchsian-group
Virtual fibring theorem | thm | cat-0-cube-complex pseudo-anosov-map
Every closed hyperbolic 3-manifold has a finite cover that fibres over the circle, with pseudo-Anosov monodromy (Agol 2012). The proof uses surface subgroups (Kahn–Markovic) and shows that $\pi_1$ acts cocompactly on a CAT(0) cube complex and is virtually a subgroup of a right-angled Artin group (Wise, Agol). It implies that $\pi_1$ is linear over $\mathbb Z$ and that some finite cover has $b_1>0$.
needs: hyperbolic-manifold
## metric-geometry
Length space | def | geodesic
A metric space in which $d(x,y)$ is the infimum of the lengths of curves from $x$ to $y$, where length is the supremum of $\sum d(\gamma(t_i),\gamma(t_{i+1}))$. It is geodesic if the infimum is attained. A complete, locally compact length space is geodesic and its closed balls are compact (Hopf–Rinow, Cohn-Vossen). Riemannian manifolds and connected metric graphs are examples; $S^1\subset\mathbb R^2$ with the chordal distance is not.
needs: metric-space
Comparison triangle | def | cat-0-space
For a geodesic triangle in a metric space, a triangle with the same side lengths in the simply connected surface $M_\kappa^2$ of constant curvature $\kappa$; it is unique up to congruence if the perimeter is less than $2\pi/\sqrt\kappa$ when $\kappa>0$. A geodesic space is CAT($\kappa$) if distances between points on the sides are at most those between corresponding points of the comparison triangle. A Riemannian manifold is locally CAT($\kappa$) iff its sectional curvature is $\le\kappa$.
needs: length-space sectional-curvature
Toponogov's theorem | thm | alexandrov-space
In a complete Riemannian manifold with sectional curvature $\ge\kappa$, distances between points on the sides of a triangle of minimising geodesics are at least those between corresponding points of the comparison triangle in $M^2_\kappa$, and its angles are at least the comparison angles. It implies Gromov's bound on Betti numbers of complete manifolds of nonnegative curvature by a constant depending only on the dimension.
needs: comparison-triangle
Gromov's precompactness theorem | thm | gromovs-polynomial-growth-theorem
The closed Riemannian $n$-manifolds with $\mathrm{Ric}\ge(n-1)\kappa$ and diameter $\le D$ form a precompact set for the Gromov–Hausdorff distance. The proof bounds the size of $\varepsilon$-nets by the Bishop–Gromov inequality. Limits are compact length spaces, possibly of lower dimension: flat tori $S^1\times S^1_\varepsilon$ converge to $S^1$.
needs: gromov-hausdorff-distance bishop-gromov-inequality
Tangent cone of a metric space | def | geometric-measure-theory
A pointed Gromov–Hausdorff limit of $(X,r_i^{-1}d,x)$ for some sequence $r_i\to0$. On a Riemannian manifold it is $T_xM$. For a finite-dimensional Alexandrov space it is unique and equals the Euclidean cone over the space of directions at $x$. For Gromov–Hausdorff limits of manifolds with a lower Ricci bound it can depend on the sequence.
needs: gromov-hausdorff-distance
Reshetnyak gluing theorem | thm |
If $X_1,X_2$ are complete CAT(0) spaces with closed convex subsets $A_i\subset X_i$ and $A_1\cong A_2$ is an isometry, then $X_1\cup_{A_1\cong A_2}X_2$ with the induced length metric is a CAT(0) space. For lower curvature bounds, two Alexandrov spaces of curvature $\ge\kappa$ and equal dimension may be glued along isometric boundaries (Petrunin), so the double of a convex body has curvature $\ge0$.
needs: cat-0-space
Boundary at infinity | def | random-walks-groups tits-building
$\partial_\infty X$ for a complete CAT(0) space $X$: geodesic rays modulo being at bounded distance. Each class has exactly one ray from a given point; for proper $X$ the cone topology makes $X\cup\partial_\infty X$ compact. For $\mathbb H^n$ and $\mathbb R^n$ it is $S^{n-1}$. Quasi-isometries of Gromov hyperbolic spaces extend to the boundary, but a group can act geometrically on CAT(0) spaces with different boundaries (Croke–Kleiner).
needs: cat-0-space
Doubling metric space | def | harmonic-analysis banach-space-geometry
A metric space in which each ball is covered by $C$ balls of half the radius, $C$ independent of the ball. For $0<\alpha<1$ the space $(X,d^\alpha)$ then has a bi-Lipschitz embedding in some $\mathbb R^N$ (Assouad). This fails for $\alpha=1$, by the example of the Heisenberg group with its Carnot–Carathéodory distance. Complete Riemannian manifolds with $\mathrm{Ric}\ge0$ are doubling.
needs: metric-space
Ricci limit space | def | geometric-analysis
A pointed Gromov–Hausdorff limit $X$ of complete $n$-manifolds with $\mathrm{Ric}\ge-(n-1)$. If $X$ is a limit with $\mathrm{Ric}\ge-\varepsilon_i\to0$ and contains a line, it splits as $\mathbb R\times Y$. If volumes of unit balls are bounded below, $X$ has Hausdorff dimension $n$ and the points with a non-Euclidean tangent cone form a set of codimension at least 2 (Cheeger–Colding); codimension at least 4 if $|\mathrm{Ric}|$ is bounded (Cheeger–Naber).
needs: gromovs-precompactness-theorem tangent-cone-of-a-metric-space
Perelman's stability theorem | thm | riemannian-geometry
Let $X$ be a compact $n$-dimensional Alexandrov space of curvature $\ge\kappa$. There is $\varepsilon=\varepsilon(X)>0$ such that each compact $n$-dimensional Alexandrov space of curvature $\ge\kappa$ at Gromov–Hausdorff distance less than $\varepsilon$ from $X$ is homeomorphic to $X$. With Gromov's precompactness theorem it follows that closed Riemannian $n$-manifolds with sectional curvature $\ge\kappa$, diameter $\le D$ and volume $\ge v>0$ have only finitely many homeomorphism types (Grove–Petersen–Wu).
needs: alexandrov-space gromov-hausdorff-distance
## complex-geometry
Complex manifold | def | riemann-surfaces stein-manifold
A manifold with charts in $\mathbb C^n$ and holomorphic transition maps. By the maximum principle, holomorphic functions on a compact connected one are constant, so none of positive dimension embeds in $\mathbb C^N$. $\mathbb P^n(\mathbb C)$, smooth projective varieties, tori $\mathbb C^n/\Lambda$ and Hopf manifolds are examples. The underlying smooth manifold is oriented and of even dimension.
needs: smooth-manifold holomorphic-function
Newlander–Nirenberg theorem | thm | elliptic-pde
An almost complex structure $J$ on a smooth manifold comes from a complex structure iff its Nijenhuis tensor $N(X,Y)=[X,Y]+J[JX,Y]+J[X,JY]-[JX,JY]$ vanishes. Equivalently, the bundle $T^{1,0}\subset TM\otimes\mathbb C$ is closed under brackets, or $\bar\partial^2=0$ (1957). In real dimension 2 the condition is empty. For real analytic $J$ it follows from a complex version of the Frobenius theorem.
needs: almost-complex-structure complex-manifold
Dolbeault cohomology | def | hodge-theory
On a complex manifold $d=\partial+\bar\partial$, where $\bar\partial$ maps forms of type $(p,q)$ to type $(p,q+1)$ and $\bar\partial^2=0$. $H^{p,q}(X)=\ker\bar\partial/\operatorname{im}\bar\partial$ on $(p,q)$-forms. It is isomorphic to the sheaf cohomology $H^q(X,\Omega^p)$ of holomorphic $p$-forms (Dolbeault's theorem), since $\bar\partial$-closed forms of type $(p,q)$, $q\ge1$, are locally exact.
needs: complex-manifold differential-form cech-cohomology
Holomorphic vector bundle | def | vector-bundles-moduli coherent-sheaves
A complex vector bundle $E\to X$ on a complex manifold with holomorphic transition functions. Equivalently, a smooth complex bundle with an operator $\bar\partial_E:\Omega^0(E)\to\Omega^{0,1}(E)$ satisfying the Leibniz rule and $\bar\partial_E^2=0$. On a compact $X$ the space of holomorphic sections has finite dimension. On $\mathbb P^1$ each one is $\bigoplus\mathcal O(a_i)$ with unique integers $a_i$ up to order (Birkhoff–Grothendieck).
needs: complex-manifold vector-bundle
Chern connection | def | chern-class
For a Hermitian metric $h$ on a holomorphic vector bundle, the unique connection with $\nabla h=0$ and $\nabla^{0,1}=\bar\partial_E$. Its curvature $F$ has type $(1,1)$. For a line bundle $F=-\partial\bar\partial\log h(s,s)$ for any local nonvanishing holomorphic section $s$, and $\frac i{2\pi}F$ represents $c_1(L)$ in de Rham cohomology. For $TX$ with a Kähler metric it is the Levi-Civita connection.
needs: holomorphic-vector-bundle connection-on-a-vector-bundle
Positive line bundle | def | ample-line-bundle kodaira-vanishing-theorem
A holomorphic line bundle with a Hermitian metric whose curvature $F$ satisfies $iF(v,Jv)>0$ for $v\ne0$; then $iF$ is a Kähler form. $\mathcal O(1)$ on $\mathbb P^n$ is positive, with $iF$ proportional to the Fubini–Study form. On a compact complex manifold positivity is equivalent to ampleness, by Kodaira's embedding theorem. $L$ on a compact Riemann surface is positive iff $\deg L>0$.
needs: chern-connection
Exponential sequence | def | algebraic-surfaces
$0\to\mathbb Z\to\mathcal O_X\xrightarrow{\exp(2\pi i\,\cdot)}\mathcal O_X^\times\to0$, exact on each complex manifold. Its cohomology sequence contains $H^1(X,\mathcal O)\to\operatorname{Pic}(X)\xrightarrow{c_1}H^2(X,\mathbb Z)\to H^2(X,\mathcal O)$. For compact Kähler $X$ the image of $c_1$ consists of the integral classes that are of type $(1,1)$ (Lefschetz), and its kernel is the complex torus $H^1(X,\mathcal O)/H^1(X,\mathbb Z)$.
needs: line-bundle cech-cohomology complex-manifold
Cartan–Serre finiteness theorem | thm | gaga
If $X$ is a compact complex space and $\mathcal F$ a coherent analytic sheaf, then $H^q(X,\mathcal F)$ has finite dimension for all $q$ and vanishes for $q>\dim X$. For vector bundles on compact manifolds it also follows from elliptic theory for $\bar\partial$. The relative version states that higher direct images of coherent sheaves under proper holomorphic maps are coherent (Grauert).
needs: coherent-sheaves cech-cohomology
Chow's theorem | thm | gaga algebraic-varieties
Every closed analytic subset of $\mathbb P^n(\mathbb C)$, i.e. one given locally by zeros of holomorphic functions, is the zero set of homogeneous polynomials (1949). So compact complex submanifolds of $\mathbb P^n$ are smooth projective varieties, and holomorphic maps between projective varieties are regular. Compactness is essential: the graph of $\exp$ in $\mathbb C^2$ is not algebraic.
needs: projective-space complex-manifold
Algebraic dimension | def | birational-geometry
The transcendence degree $a(X)$ over $\mathbb C$ of the field of meromorphic functions on a compact connected complex manifold $X$; $0\le a(X)\le\dim X$ (Siegel, Thimm). If $a(X)=\dim X$, $X$ is called Moishezon and becomes projective after finitely many blow-ups; it is projective iff it is Kähler (Moishezon). A general complex torus of dimension $\ge2$ has $a=0$.
needs: complex-manifold transcendence-degree
Frankel conjecture | thm | harmonic-map
A compact Kähler manifold of dimension $n$ with positive holomorphic bisectional curvature $R(X,JX,JY,Y)$ is biholomorphic to $\mathbb P^n(\mathbb C)$. Siu and Yau (1980) proved it by harmonic spheres. Mori (1979) proved the stronger algebraic form of Hartshorne: a smooth projective variety with ample tangent bundle over an algebraically closed field is $\mathbb P^n$. In the nonnegative case Hermitian symmetric spaces occur as well (Mok).
needs: kahler-manifold sectional-curvature
## kahler-geometry
Kähler manifold | def | hodge-theory symplectic-geometry
A complex manifold with a Hermitian metric $g$, i.e. $g(JX,JY)=g(X,Y)$, whose form $\omega(X,Y)=g(JX,Y)$ is closed. Equivalently $\nabla J=0$; or in suitable holomorphic coordinates at each point $g$ is Euclidean up to second order; or locally $\omega=i\partial\bar\partial\varphi$ with a real potential $\varphi$. Complex submanifolds inherit the property. If compact, $b_{2k}>0$ for $k\le\dim_{\mathbb C}X$ and odd Betti numbers are even.
needs: complex-manifold riemannian-metric de-rham-cohomology
Kähler identities | thm | hard-lefschetz-theorem hodge-decomposition
On a Kähler manifold let $L=\omega\wedge\cdot$ and $\Lambda=L^*$. Then $[\Lambda,\bar\partial]=-i\partial^*$ and $[\Lambda,\partial]=i\bar\partial^*$. It follows that $\Delta_d=2\Delta_{\bar\partial}=2\Delta_\partial$ and that $L$, $\Lambda$ commute with $\Delta_d$. So on a compact manifold types and the $\mathfrak{sl}_2$-action of $L,\Lambda$ pass to harmonic forms, which gives the Hodge decomposition and the hard Lefschetz theorem.
needs: kahler-manifold dolbeault-cohomology
$\partial\bar\partial$-lemma | thm | rational-homotopy deformation-theory
On a compact Kähler manifold a $d$-closed form of type $(p,q)$ that is $d$-, $\partial$- or $\bar\partial$-exact is $\partial\bar\partial\beta$ for some $\beta$. In particular two Kähler forms in one class differ by $i\partial\bar\partial\varphi$ with a real function $\varphi$, unique up to a constant. It holds on every Moishezon manifold and implies that the real homotopy type is determined by the cohomology ring (Deligne–Griffiths–Morgan–Sullivan).
needs: kahler-identities
Kähler class | def | ample-line-bundle
The class $[\omega]\in H^{1,1}(X,\mathbb R)$ of a Kähler form. On a compact Kähler manifold these form an open convex cone, whose integral points are the classes $c_1(L)$ of ample line bundles. It is a connected component of the set of $\alpha\in H^{1,1}(X,\mathbb R)$ with $\int_Y\alpha^{\dim Y}>0$ for all irreducible closed analytic subsets $Y$ of positive dimension (Demailly–Păun).
needs: kahler-manifold
Ricci form | def | canonical-bundle
$\rho(X,Y)=\mathrm{Ric}(JX,Y)$ on a Kähler manifold, a closed real $(1,1)$-form. In local holomorphic coordinates $\rho=-i\partial\bar\partial\log\det(g_{j\bar k})$. It is $i$ times the curvature of the Chern connection on $K_X^{-1}$ and represents $2\pi c_1(X)$ for every Kähler metric. $\rho=0$ iff the holonomy of the Levi-Civita connection is locally contained in $SU(n)$.
needs: kahler-manifold ricci-curvature chern-connection
Wirtinger's inequality | thm | calibration minimal-surfaces
For orthonormal vectors $v_1,\dots,v_{2k}$ in a Hermitian vector space with form $\omega$, $\big|\frac{\omega^k}{k!}(v_1,\dots,v_{2k})\big|\le1$, with equality iff they span a complex subspace. Hence a compact $k$-dimensional complex submanifold $Y$ of a Kähler manifold has volume $\int_Y\omega^k/k!$ and minimises volume in its homology class.
needs: kahler-manifold
Miyaoka–Yau inequality | thm | algebraic-surfaces hyperbolic-geometry
Let $X$ be compact of dimension $n\ge2$ with $K_X$ ample. Then $\big(2(n+1)c_2(X)-n\,c_1(X)^2\big)\cdot(-c_1(X))^{n-2}\ge0$, with equality iff the universal cover of $X$ is the ball in $\mathbb C^n$ (Yau, using the Kähler–Einstein metric). For surfaces it reads $c_1^2\le3c_2$, which Miyaoka proved for all surfaces of general type.
needs: kahler-einstein-metric chern-class canonical-bundle
Futaki invariant | def | k-stability
Let $X$ be a compact complex manifold with $c_1(X)>0$ and $\omega\in2\pi c_1(X)$ Kähler with $\mathrm{Ric}(\omega)-\omega=i\partial\bar\partial h$. The map $v\mapsto\int_Xv(h)\,\omega^n$ on holomorphic vector fields is independent of $\omega$ and vanishes if $X$ has a Kähler–Einstein metric. It is nonzero for $\mathbb P^2$ blown up in one point. Its extension to degenerations of $X$ is used to define K-stability.
needs: ricci-form partialbarpartial-lemma
Constant scalar curvature Kähler metric | def | k-stability
A Kähler metric whose scalar curvature $S$ is constant; on a compact $X$ the constant is determined by $c_1(X)$ and $[\omega]$. Kähler–Einstein metrics are examples. More generally, critical points of $\int S^2\omega^n$ in a class are called extremal (Calabi); for them the gradient of $S$ is a holomorphic vector field. Existence is equivalent to a properness condition on Mabuchi's K-energy modulo automorphisms (Chen–Cheng).
needs: kahler-class scalar-curvature
## symplectic-geometry
Symplectic vector space | def | kahler-geometry
A finite-dimensional real vector space with a nondegenerate alternating form $\omega$. It has a basis $e_i,f_i$ with $\omega(e_i,f_j)=\delta_{ij}$, $\omega(e_i,e_j)=\omega(f_i,f_j)=0$, so the dimension $2n$ is the only invariant. The automorphism group $Sp_{2n}(\mathbb R)$ has dimension $n(2n+1)$ and maximal compact subgroup $U(n)$. A subspace $L$ is Lagrangian if it equals its orthogonal complement for $\omega$; then $\dim L=n$.
needs: vector-space exterior-algebra
Symplectic manifold | def | hamiltonian-systems
A manifold $M^{2n}$ with a closed 2-form $\omega$ that is nondegenerate at each point, i.e. $\omega^n$ is a volume form. If $M$ is closed, $[\omega]^k\ne0$ in $H^{2k}(M;\mathbb R)$ for $k\le n$, so $S^{2n}$ with $n\ge2$ is not symplectic. Cotangent bundles with $\sum dp_i\wedge dq_i$, oriented surfaces, Kähler manifolds and coadjoint orbits are examples. Every finitely presented group is $\pi_1$ of a closed symplectic 4-manifold (Gompf).
needs: symplectic-vector-space de-rham-cohomology
Hamiltonian vector field | def | hamiltons-equations poisson-bracket
For $H\in C^\infty(M)$ on a symplectic manifold, the field $X_H$ with $\iota_{X_H}\omega=-dH$; for $\omega=\sum dp_i\wedge dq_i$ its flow is given by Hamilton's equations. The opposite sign is also in use. The flow preserves $\omega$ and $H$. Time-one maps for time-dependent $H$ form the group $\mathrm{Ham}(M)$, normal in the group of symplectomorphisms and, for closed $M$, simple (Banyaga).
needs: symplectic-manifold vector-field
Compatible almost complex structure | def | pseudoholomorphic-curve
An almost complex structure $J$ on $(M,\omega)$ such that $g(X,Y)=\omega(X,JY)$ is a Riemannian metric; it is tame if only $\omega(X,JX)>0$ for $X\ne0$. The space of compatible $J$ is nonempty and contractible, so $TM$ has well-defined Chern classes. $J$ is integrable iff $M$ is Kähler with it. Thurston constructed a closed symplectic 4-manifold with $b_1=3$, which is not Kähler.
needs: symplectic-manifold almost-complex-structure
Symplectic reduction | thm | invariant-theory
Let a compact Lie group $G$ act on $(M,\omega)$ with moment map $\mu$, and freely on $\mu^{-1}(0)$. Then $M/\!/G=\mu^{-1}(0)/G$ is a manifold of dimension $\dim M-2\dim G$ with a unique symplectic form pulling back to $\omega|_{\mu^{-1}(0)}$ (Marsden–Weinstein, Meyer). $\mathbb P^n(\mathbb C)$ is the reduction of $\mathbb C^{n+1}$ by $S^1$ at a nonzero level. For linear actions the reduction is a GIT quotient (Kempf–Ness).
needs: moment-map symplectic-manifold
Duistermaat–Heckman theorem | thm | equivariant-cohomology
Let a torus $T$ act effectively on $(M^{2n},\omega)$ with proper moment map $\mu:M\to\mathfrak t^*$. The push-forward under $\mu$ of the measure $\omega^n/n!$ is a piecewise polynomial density of degree at most $n-\dim T$ times Lebesgue measure. Equivalently, the class of the reduced form varies linearly with the level between critical values. For $S^2\to[-1,1]$ it is Archimedes's theorem that area is proportional to height.
needs: symplectic-reduction
Delzant's theorem | thm | toric-geometry polytopes
Closed connected symplectic manifolds $M^{2n}$ with an effective Hamiltonian action of the torus $T^n$ correspond, by the image of the moment map, to polytopes in $\mathbb R^n$ such that exactly $n$ edges meet at each vertex and are spanned by a basis of $\mathbb Z^n$. The correspondence is bijective up to equivariant symplectomorphism and translation. Each such $M$ is a smooth projective toric variety.
needs: moment-map
Maslov index | def | floer-homology
The Grassmannian of Lagrangian subspaces of $\mathbb R^{2n}$ is $U(n)/O(n)$, with $\pi_1\cong\mathbb Z$ via $\det^2$. The integer of a loop is its Maslov index. A disc $u:(D^2,\partial D^2)\to(M,L)$ with boundary on a Lagrangian submanifold gives a loop, hence $\mu(u)$. Unparametrised pseudoholomorphic discs in the class of $u$ have expected dimension $n+\mu(u)-3$.
needs: symplectic-vector-space lagrangian-submanifold fundamental-group
Hofer metric | def | symplectic-capacity
On the group $\mathrm{Ham}(M,\omega)$ of compactly supported Hamiltonian diffeomorphisms, $\|\varphi\|=\inf_H\int_0^1(\max H_t-\min H_t)\,dt$ over all $H$ with time-one map $\varphi$, and $d(\varphi,\psi)=\|\varphi\psi^{-1}\|$. It is bi-invariant and nondegenerate (Hofer for $\mathbb R^{2n}$, Lalonde–McDuff in general). A diffeomorphism that displaces a set $A$ has norm at least a positive constant times the Gromov width of $A$.
needs: hamiltonian-vector-field
Liouville domain | def | contact-geometry
A compact manifold with boundary with an exact symplectic form $\omega=d\lambda$ such that the vector field $Z$ with $\iota_Z\omega=\lambda$ points outwards along $\partial W$; then $\lambda|_{\partial W}$ is a contact form. It is a Weinstein domain if $Z$ is gradient-like for a Morse function constant on $\partial W$; its critical points then have index at most $n=\frac12\dim W$. Disc cotangent bundles and the sublevel sets of Stein manifolds are examples.
needs: symplectic-manifold contact-structure
Nearby Lagrangian conjecture | conj | fukaya-category
For a closed manifold $N$, every closed exact Lagrangian submanifold $L\subset T^*N$ is Hamiltonian isotopic to the zero section (Arnold). Known for $N=S^1$, $S^2$ (Hind) and $T^2$ (Dimitroglou Rizell–Goodman–Ivrii). In general $L\to N$ is a homotopy equivalence (Abouzaid, Kragh). A counterexample for a product $N=S^9\times S^m$ was announced in 2026 (OpenAI, not yet refereed).
needs: lagrangian-submanifold hamiltonian-vector-field
Atiyah–Guillemin–Sternberg convexity theorem | thm | convex-hull toric-geometry
Let a torus $T$ act on a closed connected symplectic manifold $M$ with moment map $\mu:M\to\mathfrak t^*$. Then the fibres of $\mu$ are connected and $\mu(M)$ is the convex hull of the finite set $\mu(M^T)$ (1982). For the maximal torus acting on a coadjoint orbit of $U(n)$ it says that the diagonals of Hermitian matrices with given spectrum $\lambda$ form the convex hull of the permutations of $\lambda$ (Schur–Horn). For a compact group $G$ the set $\mu(M)\cap\mathfrak t^*_+$ is a convex polytope (Kirwan).
needs: moment-map symplectic-manifold
## contact-geometry
Contact structure | def | sub-riemannian-geometry
A field of hyperplanes $\xi$ on $M^{2n+1}$, locally $\ker\alpha$ with $\alpha\wedge(d\alpha)^n\ne0$, so that $d\alpha|_\xi$ is symplectic. Integral submanifolds have dimension at most $n$. Near each point $\alpha=dz-\sum y_i\,dx_i$ in suitable coordinates (Darboux). Unit spheres in $\mathbb C^{n+1}$ with their complex tangencies and unit cotangent bundles are examples. A closed $M$ has a cooriented one iff the structure group of $TM$ reduces to $U(n)\times1$ (Martinet; Borman–Eliashberg–Murphy).
needs: distribution-on-a-manifold symplectic-vector-space
Gray's stability theorem | thm | darbouxs-theorem
If $\xi_t$, $t\in[0,1]$, is a smooth family of contact structures on a closed manifold, there are diffeomorphisms $\psi_t$ with $\psi_0=\mathrm{id}$ and $(\psi_t)_*\xi_0=\xi_t$. So contact structures have no continuous moduli. The statement fails for contact forms, since the dynamics of the Reeb field changes, and for open manifolds.
needs: contact-structure
Legendrian submanifold | def | knot-theory
A submanifold of dimension $n$ of a contact manifold $M^{2n+1}$ that is tangent to $\xi$. In the space of 1-jets $J^1(N)$ with $\alpha=dz-p\,dq$ the graphs $(q,df_q,f(q))$ are examples. A null-homologous Legendrian knot in a tight 3-manifold satisfies $\operatorname{tb}(K)+|\operatorname{rot}(K)|\le2g(\Sigma)-1$ for each Seifert surface $\Sigma$ (Bennequin, Eliashberg), where $\operatorname{tb}$ compares the framing by $\xi$ with that by $\Sigma$.
needs: contact-structure
Symplectisation | def | pseudoholomorphic-curve
$\mathbb R\times M$ with $\omega=d(e^t\alpha)$ for a contact form $\alpha$ on $M$. Conversely a hypersurface in a symplectic manifold has contact type if near it there is a vector field $Z$ transverse to it with $\mathcal L_Z\omega=\omega$; then $\iota_Z\omega$ restricts to a contact form. For $S^{2n-1}\subset\mathbb R^{2n}$, $Z$ radial, the symplectisation is $\mathbb R^{2n}\setminus0$. Pseudoholomorphic curves in it asymptotic to closed Reeb orbits define contact homology.
needs: contact-structure symplectic-manifold
Overtwisted contact structure | def | h-principle
A contact structure $\xi$ on a 3-manifold that has an embedded disc $D$ with $T_pD=\xi_p$ for all $p\in\partial D$; otherwise it is tight. An example is $\ker(\cos r\,dz+r\sin r\,d\theta)$ on $\mathbb R^3$, with the disc $z=0$, $r\le\pi$; the standard structure is tight (Bennequin). $S^3$ has exactly one positive tight structure up to isotopy; the Poincaré sphere has none for one of its orientations (Etnyre–Honda).
needs: contact-structure
Giroux correspondence | thm | mapping-class-groups
An open book of a closed oriented 3-manifold $M$ is a link $B$ with a fibration $M\setminus B\to S^1$ whose fibres are the interiors of surfaces bounded by $B$. It supports $\xi=\ker\alpha$ if $\alpha>0$ on $B$ and $d\alpha>0$ on the fibres. This induces a bijection between contact structures up to isotopy and open books up to isotopy and positive stabilisation. $\xi$ is Stein fillable iff some supporting monodromy is a product of positive Dehn twists.
needs: contact-structure dehn-twist
Symplectic filling | def | four-manifolds
A compact symplectic manifold $(W,\omega)$ with boundary the contact manifold $(M,\xi)$; it is strong if near the boundary $\omega=d\lambda$ with $\xi=\ker\lambda|_M$, compatibly with orientations, and exact if this holds on all of $W$. Fillable contact 3-manifolds are tight (Gromov, Eliashberg); not all tight ones are fillable (Etnyre–Honda). Strong fillings of $S^3$ without exceptional spheres are diffeomorphic to $B^4$.
needs: overtwisted-contact-structure liouville-domain
Weinstein conjecture | conj | hamiltonian-systems
Every Reeb vector field on a closed contact manifold has a closed orbit. Proved for hypersurfaces of contact type in $\mathbb R^{2n}$ (Viterbo 1987) and for all closed 3-manifolds (Taubes 2007, by Seiberg–Witten Floer homology); in general open from dimension 5 on. Without the contact condition there are counterexamples: vector fields on $S^3$ without closed orbits (Schweitzer, Kuperberg).
needs: reeb-vector-field
Eliashberg's classification of overtwisted contact structures | thm | h-principle
On a closed oriented 3-manifold every homotopy class of cooriented plane fields contains a positive overtwisted contact structure, unique up to isotopy (1989). Hence every such manifold has a contact structure, and overtwisted ones carry no information beyond homotopy theory; tight ones do not obey such a principle. In dimension $2n+1$ the same holds for homotopy classes of almost contact structures, with a suitable definition of overtwistedness (Borman–Eliashberg–Murphy 2015).
needs: overtwisted-contact-structure
## poisson-geometry
Poisson manifold | def | poisson-bracket
A manifold with a Lie bracket on $C^\infty(M)$ satisfying $\{f,gh\}=\{f,g\}h+g\{f,h\}$. Equivalently, a bivector field $\pi\in\Gamma(\Lambda^2TM)$ with $\{f,g\}=\pi(df,dg)$ and $\sum_{\mathrm{cyc}}\{f,\{g,h\}\}=0$. Each $H$ gives a Hamiltonian vector field $X_H=\{\cdot,H\}$. If $\pi$ is nondegenerate its inverse is a symplectic form. On $\mathbb R^2$ every $f\,\partial_x\wedge\partial_y$ is Poisson.
needs: symplectic-manifold tensor-field
Schouten–Nijenhuis bracket | def | l-infinity-algebra
The extension of the Lie bracket of vector fields to multivector fields $\Gamma(\Lambda^pTM)$, of degree $-1$, with $[X,f]=Xf$, $[P,Q]=-(-1)^{(p-1)(q-1)}[Q,P]$ and $[P,Q\wedge R]=[P,Q]\wedge R+(-1)^{(p-1)q}Q\wedge[P,R]$. A bivector $\pi$ is Poisson iff $[\pi,\pi]=0$. With shifted degree it is a graded Lie algebra, the one in Kontsevich's formality theorem.
needs: tensor-field lie-derivative
Symplectic leaf | def | coadjoint-orbit foliations
The image of $\pi^\#:T^*M\to TM$, $\xi\mapsto\pi(\cdot,\xi)$, is spanned by Hamiltonian vector fields. A Poisson manifold is the disjoint union of immersed connected submanifolds tangent to this image, each with an induced symplectic form. Points in one leaf are joined by Hamiltonian flows. Dimensions of leaves are even and may vary. Functions with $\{f,\cdot\}=0$, called Casimir functions, are constant on leaves.
needs: poisson-manifold
Weinstein splitting theorem | thm | darbouxs-theorem
Near a point $x$ where $\pi$ has rank $2r$ there are coordinates $(q_i,p_i,y_j)$ vanishing at $x$ with $\pi=\sum_{i=1}^r\partial_{q_i}\wedge\partial_{p_i}+\frac12\sum_{j,k}\varphi_{jk}(y)\,\partial_{y_j}\wedge\partial_{y_k}$ and $\varphi_{jk}(0)=0$ (1983). So locally a Poisson manifold is a product of a symplectic one and one vanishing at a point. If the rank is constant near $x$, $\varphi=0$.
needs: symplectic-leaf
Lie–Poisson structure | def | orbit-method
For a finite-dimensional real Lie algebra $\mathfrak g$, the bracket $\{f,g\}(\xi)=\xi([df_\xi,dg_\xi])$ on $C^\infty(\mathfrak g^*)$, where $df_\xi\in\mathfrak g^{**}=\mathfrak g$. Poisson structures on a vector space with linear coefficients are exactly these. The leaves are the orbits of the coadjoint action of the connected group. For $\mathfrak{so}(3)$ these are the origin and concentric spheres, and $\frac12\sum\xi_i^2/I_i$ generates Euler's equations for the rigid body.
needs: poisson-manifold lie-algebras
Conn's linearisation theorem | thm | lie-algebra-cohomology
Let $\pi$ be a Poisson structure vanishing at $x$. Its linear part at $x$ is the Lie–Poisson structure of a Lie algebra $\mathfrak g_x=T_x^*M$. If $\mathfrak g_x$ is semisimple of compact type, $\pi$ is isomorphic to its linear part near $x$ (Conn 1985). For analytic $\pi$ semisimplicity suffices for an analytic isomorphism. For $\mathfrak{sl}_2(\mathbb R)$ there are smooth counterexamples.
needs: lie-poisson-structure
Poisson cohomology | def | de-rham-cohomology
The cohomology of multivector fields with $d_\pi=[\pi,\cdot]$. $H^0_\pi$ consists of the Casimir functions, $H^1_\pi$ of the vector fields preserving $\pi$ modulo Hamiltonian ones, and $H^2_\pi$ of infinitesimal deformations of $\pi$ modulo those from diffeomorphisms. In the symplectic case it is $H^*_{dR}(M)$. For linear $\pi$ on $\mathfrak g^*$ it is the Lie algebra cohomology $H^*(\mathfrak g;C^\infty(\mathfrak g^*))$.
needs: schouten-nijenhuis-bracket poisson-manifold
Symplectic groupoid | def | quantization
A Lie groupoid $\mathcal G\rightrightarrows M$ with a symplectic form such that the graph of multiplication is Lagrangian in $\mathcal G\times\mathcal G\times\overline{\mathcal G}$. The base has a unique Poisson structure for which the target map is Poisson. $T^*G\rightrightarrows\mathfrak g^*$ is an example. $(M,\pi)$ arises from one iff the Lie algebroid $T^*M$ with $[df,dg]=d\{f,g\}$ integrates to a Lie groupoid.
needs: lie-groupoid poisson-manifold lagrangian-submanifold
Poisson–Lie group | def | quantum-groups yang-baxter-equation
A Lie group $G$ with a Poisson structure for which multiplication $G\times G\to G$ is a Poisson map. Then $\pi(1)=0$, and the derivative of $\pi$ at 1 makes $\mathfrak g$ a Lie bialgebra. This gives an equivalence between connected and simply connected Poisson–Lie groups and finite-dimensional real Lie bialgebras (Drinfeld). They are the semiclassical limits of quantum groups.
needs: poisson-manifold lie-bialgebra lie-groups
Crainic–Fernandes integrability theorem | thm | lie-groups
For a Lie algebroid $A\to M$ the monodromy group at $x$ is a subgroup $N_x$ of the centre of the isotropy Lie algebra $\ker\rho_x$, the image of $\pi_2$ of the leaf through $x$. $A$ is the Lie algebroid of a Lie groupoid iff the $N_x$ are discrete, uniformly for $x$ in compact sets (2003). For $A=TM\oplus\mathbb R$ with bracket twisted by a closed 2-form $\omega$ on connected $M$, the condition is that the integrals of $\omega$ over spheres $S^2\to M$ form a discrete subgroup of $\mathbb R$.
needs: lie-algebroid lie-groupoid homotopy-groups
## gauge-theory
Connection on a vector bundle | def | levi-civita-connection
An operator $\nabla:\Gamma(E)\to\Omega^1(E)$, linear over constants, with $\nabla(fs)=df\otimes s+f\nabla s$. In a local frame $\nabla=d+A$ with a matrix $A$ of 1-forms; the difference of two connections lies in $\Omega^1(\operatorname{End}E)$. The curvature is the endomorphism-valued 2-form $F(X,Y)=[\nabla_X,\nabla_Y]-\nabla_{[X,Y]}$, locally $dA+A\wedge A$. Every vector bundle has a connection.
needs: vector-bundle differential-form
lean: CovariantDerivative
Gauge transformation | def |
An automorphism $u$ of a principal $G$-bundle $P\to M$ covering the identity, locally a map $M\to G$. It acts on connections by $A\mapsto u^{-1}Au+u^{-1}du$ and on curvature by $F\mapsto u^{-1}Fu$. The group $\mathcal G$ of all of them acts on the affine space $\mathcal A$ of connections. The stabiliser of $A$ is the centraliser of its holonomy group; $A$ is irreducible if this is the centre of $G$.
needs: connection-on-a-principal-bundle
Flat connection | def | local-system
A connection with curvature 0; equivalently, near each point there is a frame of parallel sections. Parallel transport then depends only on homotopy classes of paths. On a connected manifold $M$ this gives a bijection between flat connections on principal $G$-bundles up to gauge equivalence and homomorphisms $\pi_1(M)\to G$ up to conjugation. All rational Chern classes of a flat complex vector bundle vanish.
needs: gauge-transformation fundamental-group
Yang–Mills equations | def | yang-mills-mass-gap
$d_A{*F_A}=0$, the Euler–Lagrange equations of $\int_M|F_A|^2$ for connections with compact structure group on a Riemannian manifold; $d_AF_A=0$ holds always. For $G=U(1)$ they are Maxwell's equations. In dimension 4 the functional is conformally invariant, and for $SU(2)$-bundles $\int|F_A|^2\ge8\pi^2|c_2|$ with $|F|^2=-\operatorname{tr}F_{ij}F_{ij}/2$; equality holds iff $*F_A=\pm F_A$.
needs: connection-on-a-principal-bundle euler-lagrange-equation
Uhlenbeck compactness theorem | thm | elliptic-regularity
Let $G$ be compact and $A_i$ connections on bundles over a closed $n$-manifold with $\|F_{A_i}\|_{L^p}$ bounded, $p>n/2$. After gauge transformations a subsequence converges weakly in $W^{1,p}$. For anti-self-dual connections on a 4-manifold with $\|F_{A_i}\|_{L^2}$ bounded, a subsequence converges smoothly up to gauge outside finitely many points, at which energy of at least a fixed amount is lost; the limit extends over these points.
needs: gauge-transformation instanton
Moduli space of anti-self-dual connections | def | four-manifolds
$\mathcal M_k=\{A:*F_A=-F_A\}/\mathcal G$ for the $SU(2)$-bundle with $c_2=k$ on a closed oriented 4-manifold $M$. For generic metrics its irreducible part is a smooth oriented manifold of dimension $8k-3(1-b_1+b_2^+)$. It is compactified by adding connections of lower charge together with points of $M$. For $b_2^+>1$ integrals of cohomology classes over it give Donaldson's polynomial invariants of the smooth structure.
needs: uhlenbeck-compactness-theorem
Hitchin's equations | def | integrable-systems
For a Hermitian bundle of degree 0 on a compact Riemann surface, a unitary connection $A$ and $\varphi\in\Omega^{1,0}(\operatorname{End}E)$ with $F_A+[\varphi,\varphi^*]=0$, $\bar\partial_A\varphi=0$. Solutions up to gauge correspond to polystable Higgs bundles, and by $\nabla_A+\varphi+\varphi^*$ to semisimple flat bundles (Hitchin, Donaldson, Corlette, Simpson). The smooth part of the moduli space is hyperkähler. The equations are a reduction of anti-self-duality on $\mathbb R^4$.
needs: higgs-bundle flat-connection
Magnetic monopole | def | integrable-systems
A solution of $F_A=*d_A\Phi$ on $\mathbb R^3$ for a connection $A$ and a section $\Phi$ of the adjoint bundle of an $SU(2)$-bundle with finite energy and $|\Phi|\to1$ at infinity. The degree of $\Phi/|\Phi|$ on a large sphere is the charge $k$. The space of framed monopoles of charge $k\ge1$ is a complete hyperkähler manifold of dimension $4k$. These are anti-self-dual or self-dual connections on $\mathbb R^4$ invariant under a translation.
needs: connection-on-a-principal-bundle
Taubes's theorem on Seiberg–Witten and Gromov invariants | thm | pseudoholomorphic-curve
Let $(M,\omega)$ be a closed symplectic 4-manifold with $b_2^+>1$. For $e\in H^2(M;\mathbb Z)$ the Seiberg–Witten invariant of the $\mathrm{spin}^c$ structure $E\oplus(K^{-1}\otimes E)$, $c_1(E)=e$, equals up to sign the number of pseudoholomorphic curves in the class dual to $e$, suitably counted. In particular the canonical class is represented by such a curve, and $\mathbb{CP}^2\#\mathbb{CP}^2\#\mathbb{CP}^2$ has no symplectic form.
needs: seiberg-witten-invariants symplectic-manifold
Uhlenbeck's removable singularity theorem | thm | elliptic-regularity
Let $A$ be a smooth Yang–Mills connection, with compact structure group, on a bundle over the punctured ball $B^4\setminus0$ with $\int|F_A|^2<\infty$. Then there is a gauge in which $A$ extends to a smooth connection on a bundle over $B^4$ (1982). By conformal invariance finite-energy instantons on $\mathbb R^4$ thus extend to $S^4$, so $\frac1{8\pi^2}\int|F_A|^2$ is an integer for $SU(2)$. The theorem is used in compactifying moduli spaces.
needs: yang-mills-equations gauge-transformation
Atiyah–Bott theorem on Yang–Mills theory over Riemann surfaces | thm | equivariant-cohomology moment-map
On the space $\mathcal A$ of unitary connections of a bundle of rank $n$ and degree $d$ over a closed Riemann surface, curvature is a moment map for the gauge group $\mathcal G$. The stratification by Harder–Narasimhan type of the holomorphic structure is equivariantly perfect: the $\mathcal G$-equivariant Poincaré series of $\mathcal A$ is the sum of those of the strata, shifted by codimension (1983). For coprime $n,d$ this gives recursively the Betti numbers of the moduli space of stable bundles.
needs: yang-mills-equations gauge-transformation slope-stability
## index-theory
Elliptic operator on a manifold | def | elliptic-pde microlocal-analysis
A linear differential operator $D:\Gamma(E)\to\Gamma(F)$ of order $m$, in charts $\sum_{|\alpha|\le m}a_\alpha\partial^\alpha$, has the principal symbol $\sigma(D)(x,\xi)=\sum_{|\alpha|=m}a_\alpha(x)(i\xi)^\alpha:E_x\to F_x$ for $\xi\in T_x^*M$. $D$ is elliptic if this is invertible for all $\xi\ne0$. On a closed manifold $D$ is then Fredholm between Sobolev spaces and its kernel consists of smooth sections. The Laplacian has symbol $-|\xi|^2$.
needs: vector-bundle fredholm-operator
Elliptic complex | def | de-rham-cohomology
Differential operators $\Gamma(E_0)\xrightarrow{D_0}\Gamma(E_1)\to\cdots\to\Gamma(E_k)$ with $D_{i+1}D_i=0$ whose principal symbols form an exact sequence for each $\xi\ne0$. On a closed manifold its cohomology groups have finite dimension and are represented by the kernels of $D_i^*D_i+D_{i-1}D_{i-1}^*$. The de Rham and Dolbeault complexes are examples. Its Euler characteristic is the index of $\sum(D_i+D_i^*)$ from even to odd degree.
needs: elliptic-operator-on-a-manifold exact-sequence
Index formula for Dirac operators | thm | hirzebruch-riemann-roch-theorem
Let $M$ be a closed spin manifold of even dimension and $E$ a Hermitian bundle with connection. The index of $D_E:\Gamma(S^+\otimes E)\to\Gamma(S^-\otimes E)$ is $\int_M\hat A(M)\operatorname{ch}(E)$, where $\hat A=\prod\frac{x_i/2}{\sinh(x_i/2)}=1-\frac{p_1}{24}+\cdots$. So $\hat A(M)$ is an integer for spin $M$, and it is even if $\dim M\equiv4\pmod8$, which implies Rokhlin's theorem.
needs: dirac-operator spinor-bundle pontryagin-class
McKean–Singer formula | thm | heat-equation
$\operatorname{ind}D=\operatorname{Tr}e^{-tD^*D}-\operatorname{Tr}e^{-tDD^*}$ for all $t>0$, $D$ an elliptic operator on a closed manifold, because the nonzero spectra of $D^*D$ and $DD^*$ agree. As $t\to0$ the right side becomes the integral of a local expression in the coefficients. For Dirac operators this expression converges to the characteristic form $\hat A\wedge\mathrm{ch}$ (Gilkey, Patodi, Getzler), which proves the index formula.
needs: elliptic-operator-on-a-manifold trace-class-operator
Eta invariant | def | spectral-geometry
For a self-adjoint elliptic operator $A$ on a closed manifold, $\eta(s)=\sum_{\lambda\ne0}\operatorname{sign}(\lambda)|\lambda|^{-s}$ over eigenvalues with multiplicity converges for large $\operatorname{Re}s$. It has a meromorphic continuation, regular at 0, and $\eta(A)=\eta(0)$ measures the asymmetry of the spectrum. It is not local. When $A$ varies, $\eta(A)$ varies smoothly up to jumps by even integers where eigenvalues cross 0.
needs: elliptic-operator-on-a-manifold analytic-continuation
Atiyah–Patodi–Singer index theorem | thm | chern-simons-functional
Let $M$ be a compact even-dimensional spin manifold whose metric is a product near $\partial M$. With the boundary condition that the restriction to $\partial M$ has no component in the span of eigenvectors of $D_{\partial M}$ with eigenvalue $\ge0$, $\operatorname{ind}D^+=\int_M\hat A(M)-\frac{h+\eta(D_{\partial M})}2$, $h=\dim\ker D_{\partial M}$. For the signature one gets $\operatorname{sign}(M)=\int_ML-\eta$ with $\eta$ of an operator on even forms of $\partial M$.
needs: eta-invariant index-formula-for-dirac-operators
Families index theorem | thm | characteristic-classes
A continuous family of elliptic operators $D_b$ on the fibres of a bundle $\pi:X\to B$ of closed manifolds, $B$ compact, has an index in $K^0(B)$, equal to $[\ker D]-[\operatorname{coker}D]$ if the dimensions are constant. It is the image of the symbol class under the push-forward in K-theory (Atiyah–Singer). For Dirac operators twisted by $E$ its Chern character is $\int_{X/B}\hat A(T_{X/B})\operatorname{ch}(E)$; Bismut gave a proof with heat kernels.
needs: atiyah-singer-index-theorem topological-k-theory
Atiyah–Bott fixed point formula | thm | weyl-character-formula
Let $f:M\to M$ be a map of a closed manifold with $\det(1-df_p)\ne0$ at each fixed point and let $\varphi_i:f^*E_i\to E_i$ define an endomorphism of an elliptic complex. Then $\sum_i(-1)^i\operatorname{tr}(H^i)=\sum_{f(p)=p}\frac{\sum_i(-1)^i\operatorname{tr}\varphi_i(p)}{|\det(1-df_p)|}$. The de Rham complex gives Lefschetz's formula, line bundles on flag manifolds Weyl's character formula.
needs: elliptic-complex lefschetz-fixed-point-theorem
## spin-geometry
Spin group | def | quadratic-forms
$\mathrm{Spin}(n)$, the products of an even number of unit vectors in the Clifford algebra of $\mathbb R^n$. It acts on $\mathbb R^n$ by conjugation, which gives a double cover of $SO(n)$, universal for $n\ge3$. In low dimensions $\mathrm{Spin}(3)=SU(2)$, $\mathrm{Spin}(4)=SU(2)\times SU(2)$, $\mathrm{Spin}(5)=Sp(2)$, $\mathrm{Spin}(6)=SU(4)$. $\mathrm{Spin}(7)$ acts transitively on $S^7$ with stabiliser $G_2$.
needs: clifford-algebra orthogonal-group
lean: spinGroup
Spinor representation | def | spin
The complex Clifford algebra of $\mathbb R^n$ is a matrix algebra $M_{2^m}(\mathbb C)$ for $n=2m$ and a sum of two of them for $n=2m+1$. Its simple module $\Delta_n$ of dimension $2^{\lfloor n/2\rfloor}$, restricted to $\mathrm{Spin}(n)$, is the spinor representation; $-1$ acts as $-1$, so it does not descend to $SO(n)$. For even $n$ it splits into two inequivalent irreducible half-spinor representations $\Delta_n^\pm$, exchanged by multiplication with vectors.
needs: spin-group
Spin structure | def | characteristic-classes
On an oriented Riemannian manifold, a principal $\mathrm{Spin}(n)$-bundle that is a double cover of the bundle of oriented orthonormal frames, compatibly with $\mathrm{Spin}(n)\to SO(n)$. It exists iff $w_2(M)=0$, and then the isomorphism classes are a torsor under $H^1(M;\mathbb Z/2)$. $\mathbb{CP}^n$ is spin iff $n$ is odd. Every orientable 3-manifold is spin; a surface of genus $g$ has $2^{2g}$ spin structures.
needs: spin-group fiber-bundles stiefel-whitney-class
Spinor bundle | def | dirac-operator
$S=P_{\mathrm{Spin}}\times_{\mathrm{Spin}(n)}\Delta_n$ for a spin structure on $M$. Tangent vectors act by Clifford multiplication with $v\cdot v=-|v|^2$, and the Levi-Civita connection lifts to $S$. The Dirac operator is $D\psi=\sum e_i\cdot\nabla_{e_i}\psi$. In even dimensions $S=S^+\oplus S^-$ and $D$ exchanges the summands. A real structure or quaternionic structure on $S$ depends on $n$ modulo 8.
needs: spin-structure spinor-representation levi-civita-connection
Spin-c structure | def | seiberg-witten-invariants
A lift of the frame bundle to $\mathrm{Spin}^c(n)=(\mathrm{Spin}(n)\times U(1))/\{\pm1\}$. It has a determinant line bundle $L$ with $c_1(L)\equiv w_2(M)\pmod2$, and one exists iff $w_2(M)$ is the reduction of an integral class. Every orientable manifold of dimension $\le4$ and every almost complex manifold has one; $SU(3)/SO(3)$ has none. Existence is equivalent to orientability of $M$ for complex K-theory.
needs: spin-structure
Lichnerowicz formula | thm | bochner-formula
$D^2=\nabla^*\nabla+\frac14\mathrm{scal}$ on spinors, and $D_E^2=\nabla^*\nabla+\frac14\mathrm{scal}+\mathcal R^E$ with $\mathcal R^E=\frac12\sum_{i,j}e_ie_j\cdot F^E(e_i,e_j)$ for a twisting bundle $E$. On a closed spin manifold with $\mathrm{scal}>0$ hence $\ker D=0$ and $\hat A(M)=0$. The K3 surface has $\hat A=2$ and so no metric of positive scalar curvature.
needs: spinor-bundle scalar-curvature
Gromov–Lawson–Stolz theorem | thm | cobordism
Let $M$ be closed and simply connected of dimension $n\ge5$. If $M$ is not spin, it has a metric of positive scalar curvature (Gromov–Lawson). If $M$ is spin, it has one iff $\alpha(M)=0$ in $KO_n(\mathrm{pt})$ (Hitchin, Stolz), where $\alpha$ equals $\hat A(M)$ if $n\equiv0$, $\frac12\hat A(M)$ if $n\equiv4\pmod8$, and is a $\mathbb Z/2$-invariant if $n\equiv1,2\pmod8$. Some exotic spheres in dimensions $n\equiv1,2\pmod8$, $n\ge9$, have $\alpha\ne0$.
needs: positive-scalar-curvature spin-structure
Killing spinor | def | special-holonomy
A nonzero spinor field with $\nabla_X\psi=\lambda X\cdot\psi$ for a constant $\lambda$. Then $M$ is Einstein with $\mathrm{scal}=4n(n-1)\lambda^2$. For $\lambda=0$ the spinor is parallel, $M$ is Ricci-flat and its holonomy fixes a spinor. For real $\lambda\ne0$ Killing spinors on $M$ correspond to parallel spinors on the metric cone over $M$ (Bär), e.g. for spheres, Sasaki–Einstein and nearly Kähler 6-manifolds.
needs: spinor-bundle
Gromov–Lawson theorem on enlargeable manifolds | thm | coarse-geometry
A closed Riemannian $n$-manifold is enlargeable if for each $\varepsilon>0$ it has a spin covering with an $\varepsilon$-Lipschitz map to $S^n$ that is constant outside a compact set and of nonzero degree. Such a manifold has no metric of positive scalar curvature. Tori and closed manifolds of nonpositive sectional curvature with spin universal cover are enlargeable, as are connected sums of enlargeable spin manifolds with spin manifolds. The proof uses Dirac operators twisted by bundles of small curvature.
needs: positive-scalar-curvature spin-structure degree-of-a-map
## special-holonomy
Holonomy principle | thm |
For a connection on a vector bundle over a connected manifold, evaluation at $p$ is a bijection from parallel sections to vectors in $E_p$ fixed by the holonomy group at $p$. For a Riemannian manifold parallel tensors thus correspond to invariant tensors on $T_pM$: holonomy in $SO(n)$ means a parallel volume form, in $U(m)$ a parallel complex structure (Kähler), in $SU(m)$ in addition a parallel form of type $(m,0)$.
needs: parallel-transport
De Rham decomposition theorem | thm | kahler-geometry
A complete simply connected Riemannian manifold is isometric to a product $\mathbb R^k\times M_1\times\cdots\times M_r$, unique up to order, where each $M_i$ is not flat and has irreducible holonomy representation on its tangent space. The holonomy group is the product of those of the factors. Without completeness and simple connectedness the decomposition holds locally.
needs: riemannian-metric
Berger's classification of holonomy groups | thm | lie-groups
The holonomy group of a simply connected Riemannian $n$-manifold that is irreducible and not locally symmetric is one of $SO(n)$; $U(m)$, $SU(m)$ for $n=2m$; $Sp(m)$, $Sp(m)Sp(1)$ for $n=4m$, $m\ge2$; $G_2$ for $n=7$; $\mathrm{Spin}(7)$ for $n=8$ (1955; $\mathrm{Spin}(9)$ was excluded by Alekseevskii). All occur, and all but $Sp(m)Sp(1)$ are known to occur on closed manifolds. These groups act transitively on the unit sphere (Simons).
needs: de-rham-decomposition-theorem symmetric-spaces
G2-manifold | def | octonions
A 7-manifold with holonomy in $G_2\subset SO(7)$, the automorphism group of the octonions and the stabiliser of a 3-form $\varphi$ on $\mathbb R^7$. Equivalently, a pointwise equivalent 3-form with $d\varphi=0$, $d{*_\varphi\varphi}=0$ (Fernández–Gray). It is Ricci-flat. The first complete examples are due to Bryant and Salamon. A compact one has holonomy equal to $G_2$ iff $\pi_1$ is finite.
needs: holonomy-principle
Quaternion-Kähler manifold | def | twistor-theory
A Riemannian manifold of dimension $4m$, $m\ge2$, with holonomy in $Sp(m)Sp(1)$. It is Einstein; it is locally hyperkähler iff $\mathrm{scal}=0$. $\mathbb{HP}^m$ is an example, though it is not Kähler. LeBrun and Salamon conjectured that complete ones with $\mathrm{scal}>0$ are symmetric and showed that in each dimension there are only finitely many; a proof of the conjecture was announced in October 2026 (OpenAI, not yet refereed).
needs: holonomy-principle
Calibration | def | minimal-surfaces
A closed $k$-form $\varphi$ on a Riemannian manifold with $\varphi(e_1,\dots,e_k)\le1$ for all orthonormal vectors. An oriented submanifold on whose tangent spaces it equals 1 is calibrated; a compact one minimises volume in its homology class, since $\operatorname{vol}(N)=\int_N\varphi=\int_{N'}\varphi\le\operatorname{vol}(N')$ (Harvey–Lawson 1982). Examples are $\omega^k/k!$ on Kähler manifolds and the forms $\varphi$, $*\varphi$ on $G_2$-manifolds.
needs: riemannian-metric de-rham-cohomology
Special Lagrangian submanifold | def | syz-conjecture
A submanifold $L^m$ of a Calabi–Yau manifold, with Kähler form $\omega$ and holomorphic $(m,0)$-form $\Omega$ normalised by $\frac{\omega^m}{m!}=(-1)^{m(m-1)/2}(\frac i2)^m\Omega\wedge\overline\Omega$, that is calibrated by $\operatorname{Re}\Omega$. Equivalently $\omega|_L=0$ and $\operatorname{Im}\Omega|_L=0$, for one orientation. If $L$ is compact its deformations of this type form a smooth manifold of dimension $b_1(L)$ (McLean).
needs: calibration calabi-yau-manifold lagrangian-submanifold
Beauville–Bogomolov decomposition | thm | k3-surface
A compact Kähler manifold with $c_1(X)=0$ in $H^2(X,\mathbb R)$ has a finite étale cover $T\times\prod Y_i\times\prod Z_j$ with $T$ a complex torus, $Y_i$ simply connected with holonomy $SU(m_i)$, $m_i\ge3$, and $Z_j$ simply connected compact hyperkähler with holonomy $Sp(r_j)$. The proof combines Yau's Ricci-flat metrics with the decompositions of de Rham and Cheeger–Gromoll. In particular $\pi_1(X)$ is virtually abelian.
needs: calabi-yau-theorem hyperkahler-manifold de-rham-decomposition-theorem
Joyce's theorem on compact G2-manifolds | thm | elliptic-pde
Let $M$ be a compact 7-manifold with a $G_2$-structure $\varphi$ with $d\varphi=0$ whose torsion is sufficiently small relative to its curvature and injectivity radius. Then there is $\tilde\varphi=\varphi+d\eta$ close to $\varphi$ with $d\tilde\varphi=0$, $d{*\tilde\varphi}=0$. Applied to resolutions of orbifolds $T^7/\Gamma$ this gives the first compact manifolds with holonomy $G_2$ (1996). Torsion-free $G_2$-structures on $M$ modulo diffeomorphisms isotopic to the identity form a manifold of dimension $b_3(M)$.
needs: g2-manifold
## geometric-analysis
Bochner formula | thm | lichnerowicz-formula
$\frac12\Delta|\nabla u|^2=|\nabla^2u|^2+\langle\nabla u,\nabla\Delta u\rangle+\mathrm{Ric}(\nabla u,\nabla u)$ for a smooth function on a Riemannian manifold, $\Delta=\operatorname{div}\nabla$. For 1-forms $(dd^*+d^*d)\alpha=\nabla^*\nabla\alpha+\mathrm{Ric}(\alpha)$. Hence on a closed manifold with $\mathrm{Ric}\ge0$ harmonic 1-forms are parallel and $b_1\le n$; if moreover $\mathrm{Ric}>0$ at some point, $b_1=0$.
needs: laplace-beltrami-operator ricci-curvature
Laplacian comparison theorem | thm | bishop-gromov-inequality
Let $M^n$ be complete with $\mathrm{Ric}\ge(n-1)k$ and $r=d(p,\cdot)$. Then $\Delta r\le(n-1)\frac{s_k'(r)}{s_k(r)}$ where $r$ is smooth, and everywhere on $M\setminus p$ in the sense of distributions; $s_k''+ks_k=0$, $s_k(0)=0$, $s_k'(0)=1$. For $k=0$ the bound is $\frac{n-1}r$. It follows from the Bochner formula applied to $r$ and implies the Bishop–Gromov inequality by integration.
needs: bochner-formula
Heat kernel on a Riemannian manifold | def | heat-equation brownian-motion
The least positive fundamental solution $p_t(x,y)$ of $\partial_tu=\Delta u$; it is smooth, symmetric, satisfies $p_{s+t}(x,y)=\int p_s(x,z)p_t(z,y)\,dz$, and is the transition density of Brownian motion. On a closed manifold $p_t(x,y)=\sum e^{-\lambda_jt}\varphi_j(x)\varphi_j(y)$. As $t\to0$, $-4t\log p_t(x,y)\to d(x,y)^2$ (Varadhan). If $M$ is complete with $\mathrm{Ric}\ge0$, it is comparable to $\operatorname{vol}(B_{\sqrt t}(x))^{-1}e^{-d^2/ct}$ (Li–Yau).
needs: laplace-beltrami-operator
Yau's Liouville theorem | thm | harmonic-function
On a complete Riemannian manifold with $\mathrm{Ric}\ge0$ every positive harmonic function is constant (1975). It follows from the gradient estimate $\sup_{B_{R/2}}|\nabla\log u|\le C(n)\frac{1+\sqrt KR}R$ for positive harmonic $u$ on $B_R$ with $\mathrm{Ric}\ge-(n-1)K$ (Cheng–Yau). For $\mathrm{Ric}\ge0$ the space of harmonic functions of growth $O(r^d)$ has finite dimension for each $d$ (Colding–Minicozzi). $\mathbb H^n$ has many bounded harmonic functions.
needs: bochner-formula
Eells–Sampson theorem | thm | parabolic-pde
Let $M,N$ be closed Riemannian manifolds and let $N$ have sectional curvature $\le0$. Then every smooth map $M\to N$ is homotopic to a harmonic map, the limit for a sequence of times of the solution of $\partial_tu=\tau(u)$, $\tau$ the trace of the second covariant derivative (1964). If the curvature is negative, the harmonic map is unique in its homotopy class unless its image is a point or a closed geodesic (Hartman). For degree 1 maps $T^2\to S^2$ no harmonic map exists.
needs: harmonic-map sectional-curvature
Epsilon-regularity theorem | thm | geometric-measure-theory
A statement that small scale-invariant energy implies smoothness. For harmonic maps: there is $\varepsilon(n,N)>0$ such that an energy minimising $u:B_r\subset\mathbb R^n\to N$, $N$ closed, with $r^{2-n}\int_{B_r}|du|^2<\varepsilon$ is smooth on $B_{r/2}$ (Schoen–Uhlenbeck). By covering, the singular set has measure zero in dimension $n-2$. Analogues hold for area-minimising currents (Allard, De Giorgi), Yang–Mills connections and Ricci flow.
needs: harmonic-map hausdorff-measure
Bubbling | def | pseudoholomorphic-curve uhlenbeck-compactness-theorem
Loss of compactness by concentration of a conformally invariant energy. If $u_i:\Sigma\to N$ are harmonic maps of a closed surface with bounded energy, a subsequence converges smoothly outside finitely many points; rescaling there gives nonconstant harmonic maps $S^2\to N$, and the energy of the limit plus that of all such spheres is $\lim E(u_i)$. If $\pi_2(N)\ne0$, there is a nonconstant minimal sphere in $N$ (Sacks–Uhlenbeck).
needs: harmonic-map epsilon-regularity-theorem
Conformal Laplacian | def | yamabe-problem conformal-geometry
$L_g=-\frac{4(n-1)}{n-2}\Delta_g+\mathrm{scal}_g$ on a Riemannian manifold of dimension $n\ge3$. For $\tilde g=u^{4/(n-2)}g$ one has $L_{\tilde g}v=u^{-\frac{n+2}{n-2}}L_g(uv)$ and so $\mathrm{scal}_{\tilde g}=u^{-\frac{n+2}{n-2}}L_gu$. On a closed connected manifold the sign of the first eigenvalue of $L_g$ is a conformal invariant, equal to the sign of the constant scalar curvature of a metric in the class.
needs: scalar-curvature laplace-beltrami-operator
Kazdan–Warner theorem | thm | positive-scalar-curvature gauss-bonnet-theorem
Closed connected manifolds of dimension $n\ge3$ fall into three classes: those on which every smooth function is the scalar curvature of some metric; those on which exactly the functions that are identically 0 or negative somewhere are; and those on which exactly the functions negative somewhere are. $S^n$, $T^n$ and closed hyperbolic manifolds are respective examples. On surfaces the sign condition given by Gauss–Bonnet is the only obstruction.
needs: scalar-curvature
Harmonic coordinates | def | cauchy-problem-for-einsteins-equations
Local coordinates with $\Delta_gx^i=0$. They exist near each point, and in them $\mathrm{Ric}_{ij}=-\frac12g^{kl}\partial_k\partial_lg_{ij}+Q_{ij}(g,\partial g)$, so prescribing the Ricci tensor is a quasilinear elliptic system for $g$. The metric has optimal regularity in them, and Einstein metrics are real analytic (DeTurck–Kazdan). In general coordinates $g\mapsto\mathrm{Ric}(g)$ is not elliptic because of diffeomorphism invariance.
needs: ricci-curvature laplace-beltrami-operator
Cheeger–Gromov compactness theorem | thm | gromovs-precompactness-theorem
For given $n,K,D,v>0$ let $M_i$ be closed Riemannian $n$-manifolds with $|\mathrm{sec}|\le K$, diameter $\le D$ and volume $\ge v$. Then there are only finitely many diffeomorphism types among them (Cheeger), and a subsequence converges in $C^{1,\alpha}$ after pull-back by diffeomorphisms, for each $\alpha<1$. Without the volume bound sequences may collapse, e.g. Berger spheres to $S^2$; then infranil fibrations appear (Cheeger–Fukaya–Gromov).
needs: sectional-curvature
## ricci-flow
Ricci flow equation | def | geometrisation-theorem
A family of metrics with $\partial_tg=-2\,\mathrm{Ric}(g)$ (Hamilton 1982). For every initial metric on a closed manifold it has a unique solution on a maximal interval $[0,T)$, and $|R|$ is unbounded if $T<\infty$. The curvature satisfies $\partial_t\mathrm{scal}=\Delta\,\mathrm{scal}+2|\mathrm{Ric}|^2$, so positive scalar curvature is preserved. An Einstein metric with $\mathrm{Ric}=\lambda g$ evolves by $g(t)=(1-2\lambda t)g(0)$.
needs: ricci-curvature
DeTurck trick | thm | harmonic-coordinates
The Ricci flow is only weakly parabolic, since its right side is invariant under diffeomorphisms. For a fixed background metric $\bar g$ let $W^k=g^{ij}(\Gamma^k_{ij}-\bar\Gamma^k_{ij})$. The modified equation $\partial_tg=-2\,\mathrm{Ric}(g)+\mathcal L_Wg$ is strictly parabolic, so it has solutions for short time, and pulling back by the flow of $-W$ gives a solution of the Ricci flow. The method applies to other geometric flows with a symmetry group.
needs: ricci-flow-equation lie-derivative
Ricci soliton | def | kahler-einstein-metric
A metric with $\mathrm{Ric}+\frac12\mathcal L_Xg=\lambda g$, called shrinking, steady or expanding for $\lambda>0$, $=0$, $<0$; a gradient soliton if $X=\nabla f$. It evolves under Ricci flow by scaling and diffeomorphisms. Gaussian solitons $(\mathbb R^n,f=\frac\lambda2|x|^2)$, round cylinders and the rotationally symmetric steady Bryant solitons are examples. Closed steady and expanding ones are Einstein. They model singularities.
needs: ricci-flow-equation lie-derivative
Hamilton's theorem on positive Ricci curvature | thm | low-dimensional-topology
On a closed 3-manifold with $\mathrm{Ric}>0$ the Ricci flow becomes singular in finite time, and the metrics rescaled to constant volume converge smoothly to a metric of constant positive curvature (1982). So the manifold is $S^3/\Gamma$ with $\Gamma\subset SO(4)$ finite. In all dimensions the same convergence holds for positive curvature operator (Böhm–Wilking) and for pointwise strictly $\frac14$-pinched sectional curvature (Brendle–Schoen).
needs: ricci-flow-equation
Hamilton–Ivey estimate | thm | alexandrov-space
Let $g(t)$ be a Ricci flow on a closed 3-manifold and $\lambda\ge\mu\ge\nu$ the eigenvalues of the curvature operator, normalised so that $\mathrm{scal}=\lambda+\mu+\nu$. If $\nu\ge-1$ at $t=0$, then $\mathrm{scal}\ge|\nu|(\log|\nu|-3)$ wherever $\nu<0$ at later times. Hence negative curvature is small relative to $\mathrm{scal}$ where that is large, and limits of rescalings at a singularity have nonnegative sectional curvature.
needs: ricci-flow-equation sectional-curvature
Kappa-solution | def | perelmans-entropy
A complete nonflat ancient solution of the Ricci flow, i.e. defined for $t\in(-\infty,0]$, with bounded nonnegative curvature operator that is $\kappa$-noncollapsed on all scales. In dimension 3, up to scaling and quotients, these are the round shrinking spheres and cylinders, the Bryant soliton (Brendle) and Perelman's rotationally symmetric ancient solution on $S^3$ (Brendle–Daskalopoulos–Šešum). In a 3-dimensional flow every point of high curvature has a neighbourhood close to a part of one (Perelman).
needs: ricci-soliton
Ricci flow with surgery | def | poincare-conjecture
Perelman's continuation of the 3-dimensional Ricci flow past singular times: necks close to $S^2\times I$ are cut, caps are glued in, and components covered by canonical neighbourhoods are removed. Surgery times do not accumulate, and each surgery undoes a connected sum. For a simply connected closed manifold the flow becomes extinct in finite time, which proves the Poincaré conjecture; in general the long-time behaviour of the thick and thin parts proves geometrisation.
needs: kappa-solution geometrisation-theorem
Kähler–Ricci flow | def | birational-geometry
$\partial_t\omega=-\rho(\omega)$, $\rho$ the Ricci form, for Kähler forms on a compact complex manifold $X$; it is the Ricci flow up to the scale of time and reduces to a scalar parabolic Monge–Ampère equation. The solution exists exactly as long as $[\omega_0]-2\pi t\,c_1(X)$ is a Kähler class (Tian–Zhang). If $c_1(X)=0$ it converges to the Ricci-flat metric in $[\omega_0]$ (Cao). If $K_X$ is nef it exists for all time.
needs: ricci-flow-equation ricci-form kahler-class
Huisken's theorem on convex hypersurfaces | thm | convex-geometry
A closed hypersurface in $\mathbb R^{n+1}$, $n\ge2$, with all principal curvatures positive stays convex under mean curvature flow, contracts to a point in finite time, and after rescaling to constant area converges smoothly to a round sphere (1984). Nonconvex surfaces can form other singularities first: a dumbbell with a thin neck pinches off along a shrinking cylinder. For $n=1$ see the theorem of Gage, Hamilton and Grayson.
needs: mean-curvature-flow principal-curvatures
Inverse mean curvature flow | def | general-relativity
Hypersurfaces moving outwards with normal speed $1/H$, $H>0$ the mean curvature; the area grows as $e^t$. In a 3-manifold of nonnegative scalar curvature the Hawking mass $\sqrt{\frac{|\Sigma|}{16\pi}}\big(1-\frac1{16\pi}\int_\Sigma H^2\big)$ of a connected $\Sigma_t$ is nondecreasing (Geroch). Huisken and Ilmanen constructed weak solutions that may jump and deduced the Penrose inequality $m\ge\sqrt{A/16\pi}$ for the area $A$ of a connected horizon.
needs: principal-curvatures scalar-curvature
Perelman's no local collapsing theorem | thm | bishop-gromov-inequality
Let $g(t)$, $t\in[0,T)$, $T<\infty$, be a Ricci flow on a closed $n$-manifold and $\rho>0$. There is $\kappa>0$, depending on $g(0),T,\rho$, such that if $|R|\le r^{-2}$ on the ball $B_{g(t)}(x,r)$ and $r\le\rho$, then $\operatorname{vol}_{g(t)}B_{g(t)}(x,r)\ge\kappa r^n$ (2002). It follows from the monotonicity of the $\mathcal W$-functional. Hence rescalings at a finite-time singularity have injectivity radii bounded below, and a subsequence converges to an ancient solution.
needs: ricci-flow-equation perelmans-entropy
Canonical neighbourhood theorem | thm | geometrisation-theorem
Let $g(t)$, $t\in[0,T)$, $T<\infty$, be a Ricci flow on a closed orientable 3-manifold and $\varepsilon>0$. There is $r>0$ such that each $(x,t)$ with $\mathrm{scal}(x,t)\ge r^{-2}$ has a neighbourhood that, after rescaling to $\mathrm{scal}(x,t)=1$, is $\varepsilon$-close to an open subset of a $\kappa$-solution. For small $\varepsilon$, $x$ lies in a neck close to $S^2\times I$, in a cap (a ball or punctured $\mathbb{RP}^3$ ending in a neck), or in a component of positive curvature.
needs: kappa-solution perelmans-no-local-collapsing-theorem
Gage–Hamilton–Grayson theorem | thm | isoperimetric-inequality
A closed embedded smooth curve in the plane moving by its curvature vector, $\partial_t\gamma=\kappa N$, stays embedded, becomes convex, and shrinks to a point in finite time while its rescalings to constant enclosed area converge smoothly to a round circle (Gage–Hamilton 1986 for convex curves, Grayson 1987). The enclosed area decreases at rate $2\pi$, so the time is $A_0/2\pi$. Immersed curves can form cusps, and embedded surfaces in $\mathbb R^3$ can pinch.
needs: mean-curvature-flow frenet-formulas
## minimal-surfaces
Minimal surface | def | calculus-of-variations
An immersed submanifold $\Sigma^k\subset M$ with mean curvature vector $\vec H=\operatorname{tr}\mathrm{II}=0$. By the first variation formula $\frac d{dt}\operatorname{vol}(\Sigma_t)=-\int_\Sigma\langle\vec H,X\rangle$, $X$ compactly supported, this means that $\Sigma$ is a critical point of volume. In $\mathbb R^n$ it is equivalent that the coordinate functions are harmonic on $\Sigma$; so there are no closed ones. For a graph $u$ the equation is $\operatorname{div}\frac{\nabla u}{\sqrt{1+|\nabla u|^2}}=0$.
needs: second-fundamental-form riemannian-metric
Weierstrass–Enneper representation | thm | riemann-surfaces
A conformal minimal immersion of a simply connected Riemann surface in $\mathbb R^3$ that is not a plane with $g=\infty$ has the form $x=\operatorname{Re}\int\big(\frac12f(1-g^2),\frac i2f(1+g^2),fg\big)dz$ with $g$ meromorphic and $f$ holomorphic, with a zero of order $2m$ exactly where $g$ has a pole of order $m$. Here $g$ is the Gauss map after stereographic projection. $f=1,g=z$ gives Enneper's surface.
needs: minimal-surface gauss-map holomorphic-function
Catenoid and helicoid | def | developable-surface
The catenoid $\sqrt{x^2+y^2}=\cosh z$ and the helicoid $(s\cos t,s\sin t,t)$ are minimal surfaces that are locally isometric, by a deformation through minimal surfaces. The catenoid is up to similarity the only minimal surface of revolution besides the plane. The plane and the helicoid are the only complete embedded simply connected minimal surfaces in $\mathbb R^3$ (Meeks–Rosenberg, using work of Colding–Minicozzi).
needs: minimal-surface
Second variation of area | thm | jacobi-field
For a minimal hypersurface $\Sigma$ with unit normal $\nu$ and a normal variation $\varphi\nu$ with compact support, $\frac{d^2}{dt^2}\operatorname{vol}(\Sigma_t)=\int_\Sigma|\nabla\varphi|^2-(|\mathrm{II}|^2+\mathrm{Ric}(\nu,\nu))\varphi^2$. $\Sigma$ is stable if this is $\ge0$ for all $\varphi$; its index is the number of negative directions. In a manifold with $\mathrm{Ric}>0$ no closed two-sided hypersurface is stable (Simons). A complete stable two-sided minimal surface in $\mathbb R^3$ is a plane (do Carmo–Peng, Fischer-Colbrie–Schoen, Pogorelov).
needs: minimal-surface ricci-curvature
Monotonicity formula for minimal submanifolds | thm | geometric-measure-theory
If $\Sigma^k\subset\mathbb R^n$ is minimal, $x\in\mathbb R^n$ and $\Sigma$ has no boundary in $B_R(x)$, then $r\mapsto\frac{|\Sigma\cap B_r(x)|}{\omega_kr^k}$ is nondecreasing for $r<R$, and constant only if $\Sigma\cap B_R(x)$ is a cone with vertex $x$. The limit for $r\to0$ is the density at $x$, equal to 1 at points where $\Sigma$ is embedded. So $|\Sigma\cap B_r(x)|\ge\omega_kr^k$ for $x\in\Sigma$, and limits of rescalings are cones.
needs: minimal-surface
Bernstein's theorem on minimal graphs | thm | regularity-of-area-minimising-currents
A function $u:\mathbb R^n\to\mathbb R$ whose graph is minimal is affine if $n\le7$ (Bernstein $n=2$, De Giorgi $n=3$, Almgren $n=4$, Simons $n\le7$). For $n\ge8$ there are others (Bombieri–De Giorgi–Giusti 1969), built from the cone $\{|x|=|y|\}\subset\mathbb R^4\times\mathbb R^4$, which minimises area. For every $n$, $u$ is affine if $\nabla u$ is bounded (Moser).
needs: minimal-surface
Almgren–Pitts min-max theory | thm | morse-theory mountain-pass-theorem
On a closed Riemannian manifold $M^{n+1}$ let the width $W$ be the infimum over sweep-outs of $M$ by hypersurfaces of the maximal area of a slice. For $2\le n\le6$ it is attained by a closed embedded minimal hypersurface, possibly disconnected and with multiplicities; for $n\ge7$ with a singular set of dimension at most $n-7$ (Almgren, Pitts, Schoen–Simon). Families with more parameters give widths $W_1\le W_2\le\cdots\to\infty$.
needs: minimal-surface varifold
Yau's conjecture on minimal surfaces | thm |
Every closed Riemannian 3-manifold contains infinitely many immersed closed minimal surfaces. Song (2018) proved that a closed manifold of dimension 3 to 7 contains infinitely many embedded closed minimal hypersurfaces, after Marques and Neves had treated positive Ricci curvature. For generic metrics their union is dense (Irie–Marques–Neves), and there is one of each Morse index (Marques–Neves, Zhou).
needs: almgren-pitts-min-max-theory
## geometric-measure-theory
Current | def | distribution-theory
A continuous linear functional $T$ on compactly supported smooth $m$-forms on $\mathbb R^n$ (de Rham). An oriented $m$-dimensional submanifold gives $T(\omega)=\int_M\omega$. The boundary is $\partial T(\omega)=T(d\omega)$, consistent with Stokes's theorem, and the mass is $\mathbf M(T)=\sup\{T(\omega):\|\omega\|\le1\}$, the volume in the example. An integer rectifiable current is integration over an oriented $m$-rectifiable set with integer multiplicity.
needs: differential-form rectifiable-set
Federer–Fleming compactness theorem | thm | plateaus-problem direct-method
Call an integer rectifiable current integral if its boundary is so too. A sequence of integral $m$-currents in a fixed ball of $\mathbb R^n$ with $\mathbf M(T_i)+\mathbf M(\partial T_i)$ bounded has a subsequence converging weakly to an integral current (1960). Mass is lower semicontinuous, so every integral $(m-1)$-current $S$ with compact support and $\partial S=0$, $m\ge2$, bounds an integral current of least mass.
needs: current
Set of finite perimeter | def | calculus-of-variations
A measurable $E\subset\mathbb R^n$ whose indicator function has as distributional gradient a finite vector measure; $P(E)$ is its total variation. De Giorgi: this measure is carried by an $(n-1)$-rectifiable set $\partial^*E$, $P(E)=\mathcal H^{n-1}(\partial^*E)$, and the divergence theorem holds with a normal on $\partial^*E$. Families of bounded perimeter in a ball are compact in $L^1$. Balls minimise $P$ for given volume.
needs: weak-derivative rectifiable-set
Regularity of area-minimising currents | thm | bernsteins-theorem-on-minimal-graphs
An area-minimising integral current of dimension $m$ is a smooth submanifold in the interior outside a closed singular set. In codimension 1 this set has dimension at most $m-7$ and is discrete for $m=7$ (Federer, using Simons). In higher codimension its dimension is at most $m-2$ (Almgren; new proof by De Lellis–Spadaro). Both bounds are optimal: the cone over $S^3\times S^3$, and $\{z^2=w^3\}\subset\mathbb C^2$.
needs: federer-fleming-compactness-theorem hausdorff-dimension
Varifold | def | minimal-surfaces
A Radon measure on $U\times G(n,m)$, $U\subset\mathbb R^n$ open, $G(n,m)$ the space of $m$-planes; a submanifold gives its volume measure together with its tangent planes. The first variation $\delta V(X)=\int\operatorname{div}_PX\,dV(x,P)$ generalises mean curvature; $V$ is stationary if $\delta V=0$. In contrast to currents there is no cancellation: mass is continuous under weak convergence if the supports stay in a fixed compact set.
needs: measure-theory grassmannian
Allard's regularity theorem | thm | elliptic-regularity
Let $V$ be a rectifiable $m$-varifold in $B_1\subset\mathbb R^n$ with density $\ge1$ almost everywhere, $0\in\operatorname{spt}V$ and generalised mean curvature in $L^p$, $p>m$. If its mass is at most $(1+\varepsilon)\omega_m$ and the $L^p$ norm at most $\varepsilon$, $\varepsilon=\varepsilon(m,n,p)$, then near 0 the support is the graph of a $C^{1,1-m/p}$ function (1972). So the regular set of a stationary integral varifold is open and dense in the support.
needs: varifold
Besicovitch–Federer projection theorem | thm | marstrands-projection-theorem
Let $A\subset\mathbb R^n$ be Borel with $\mathcal H^m(A)<\infty$, $0<m<n$ an integer. $A$ is purely $m$-unrectifiable, i.e. meets each Lipschitz image of $\mathbb R^m$ in an $\mathcal H^m$-null set, iff its orthogonal projections to almost all $m$-planes have $\mathcal H^m$-measure 0. Every set of finite $\mathcal H^m$-measure is the union of a rectifiable and a purely unrectifiable part. The four-corner Cantor set in the plane is purely 1-unrectifiable.
needs: rectifiable-set hausdorff-measure
Preiss's theorem | thm | harmonic-analysis
Let $\mu$ be a locally finite Borel measure on $\mathbb R^n$ and $m\ge0$ such that $\lim_{r\to0}r^{-m}\mu(B(x,r))$ exists and is positive and finite for $\mu$-almost every $x$. Then $m$ is an integer (Marstrand), $\mu$ is absolutely continuous with respect to $\mathcal H^m$, and it is carried by an $m$-rectifiable set (Preiss 1987). For $m=1$ and sets in the plane it is due to Besicovitch. The proof studies tangent measures, the weak limits of rescalings of $\mu$.
needs: rectifiable-set hausdorff-measure
## fractal-geometry
Box dimension | def | metric-geometry
For a bounded set $E\subset\mathbb R^n$ let $N(\varepsilon)$ be the least number of balls of radius $\varepsilon$ covering $E$. The upper and lower box dimensions are the $\limsup$ and $\liminf$ of $\frac{\log N(\varepsilon)}{\log1/\varepsilon}$ as $\varepsilon\to0$. $\dim_HE$ is at most the lower one. A set and its closure have equal box dimensions, so $\mathbb Q\cap[0,1]$ has box dimension 1 and Hausdorff dimension 0. For self-similar sets all three agree.
needs: compact-space
Open set condition | def | cantor-set
Similarities $f_1,\dots,f_m$ of $\mathbb R^n$ with ratios $r_i<1$ satisfy it if there is a nonempty bounded open $V$ with $f_i(V)\subset V$ pairwise disjoint. Then the attractor $K$ has Hausdorff dimension $s$ with $\sum r_i^s=1$ and $0<\mathcal H^s(K)<\infty$ (Moran, Hutchinson). Conversely $\mathcal H^s(K)>0$ for this $s$ implies the condition (Schief). The Cantor set has dimension $\frac{\log2}{\log3}$, the Sierpiński triangle $\frac{\log3}{\log2}$.
needs: iterated-function-system hausdorff-measure
Frostman's lemma | thm | potential-theory
For a Borel set $E\subset\mathbb R^n$ and $s>0$, $\mathcal H^s(E)>0$ iff there is a nonzero finite Borel measure $\mu$ with compact support in $E$ and $\mu(B(x,r))\le r^s$ for all $x,r$. Consequently $\dim_HE$ is the supremum of $s$ for which $E$ carries a probability measure of finite energy $\iint|x-y|^{-s}d\mu\,d\mu=c\int|\hat\mu(\xi)|^2|\xi|^{s-n}d\xi$, $0<s<n$. This brings Fourier analysis into dimension theory.
needs: hausdorff-measure hausdorff-dimension
Marstrand's projection theorem | thm | besicovitch-federer-projection-theorem
Let $E\subset\mathbb R^2$ be Borel and $\pi_\theta$ the orthogonal projection to the line of direction $\theta$. For almost every $\theta$, $\dim_H\pi_\theta(E)=\min(1,\dim_HE)$, and if $\dim_HE>1$, $\pi_\theta(E)$ has positive length (1954). In $\mathbb R^n$ the same holds for almost all $m$-planes with $m$ in place of 1 (Mattila). For $s<\min(1,\dim_HE)$ the exceptional $\theta$ with $\dim_H\pi_\theta(E)<s$ have dimension at most $s$ (Kaufman).
needs: frostmans-lemma
Furstenberg set | def | incidence-geometry kakeya-conjecture
For $0<s\le1$, $0<t\le2$, a set $F\subset\mathbb R^2$ for which there is a family of lines of Hausdorff dimension at least $t$, in the 2-dimensional space of lines, each meeting $F$ in a set of dimension at least $s$. Ren and Wang (2023, following Orponen and Shmerkin) proved the optimal bound $\dim_HF\ge\min\{s+t,\frac{3s+t}2,s+1\}$. It is a continuous analogue of the Szemerédi–Trotter theorem.
needs: hausdorff-dimension
## convex-geometry
Convex hull | def | convex-hull-algorithms
The smallest convex set containing $S\subset\mathbb R^d$, i.e. the set of combinations $\sum\lambda_ix_i$ with $x_i\in S$, $\lambda_i\ge0$, $\sum\lambda_i=1$. At most $d+1$ points suffice for each element (Carathéodory), so the hull of a compact set is compact. Any $d+2$ points can be divided into two sets with intersecting convex hulls (Radon). The hull of a closed set need not be closed.
needs: affine-space
lean: convexHull, convexHull_eq_union
Convex body | def | banach-space-geometry
A compact convex set $K\subset\mathbb R^n$, often assumed to have nonempty interior. Those symmetric about 0 with nonempty interior are the unit balls of norms on $\mathbb R^n$. A uniformly bounded sequence of convex bodies has a subsequence converging in the Hausdorff distance (Blaschke's selection theorem). Polytopes are dense, and $K$ is the convex hull of its extreme points (Minkowski).
needs: convex-hull
lean: ConvexBody
Support function | def | legendre-transform
$h_K(u)=\max_{x\in K}\langle x,u\rangle$ for a nonempty compact convex $K\subset\mathbb R^n$. It is convex and positively homogeneous of degree 1, and every such function comes from exactly one $K=\{x:\langle x,u\rangle\le h_K(u)\ \forall u\}$. It is additive for the Minkowski sum, $h_{K+L}=h_K+h_L$, and the Hausdorff distance of $K$ and $L$ is $\max_{|u|=1}|h_K(u)-h_L(u)|$.
needs: convex-body
Polar body | def | mahlers-conjecture
$K^\circ=\{y:\langle x,y\rangle\le1\ \forall x\in K\}$ for a convex body $K$ with 0 in its interior. Then $K^{\circ\circ}=K$, $(AK)^\circ=A^{-T}K^\circ$, and inclusions are reversed. For the unit ball of a norm it is the unit ball of the dual norm. The polar of a polytope is a polytope with reversed face lattice, e.g. cube and cross-polytope.
needs: convex-body
Blaschke–Santaló inequality | thm | symplectic-capacity
For a convex body $K\subset\mathbb R^n$ with centroid 0, $|K||K^\circ|\le\omega_n^2$, $\omega_n$ the volume of the unit ball, with equality exactly for ellipsoids. In the functional form (Ball), $\int e^{-f}\int e^{-f^*}\le(2\pi)^n$ for even $f$ with Legendre transform $f^*$. The best lower bound for $|K||K^\circ|$ is the subject of Mahler's conjecture.
needs: polar-body
Mixed volume | def | bkk-theorem intersection-theory
For convex bodies in $\mathbb R^n$ and $\lambda_i\ge0$, $|\sum\lambda_iK_i|=\sum_{i_1,\dots,i_n}V(K_{i_1},\dots,K_{i_n})\lambda_{i_1}\cdots\lambda_{i_n}$ with unique symmetric coefficients (Minkowski). $V$ is nonnegative, additive in each argument and monotone, and $V(K,\dots,K)=|K|$. If $B$ is the unit ball, $nV(K,\dots,K,B)$ is the surface area.
needs: convex-body
Aleksandrov–Fenchel inequality | thm | hodge-index-theorem lorentzian-polynomial
$V(K,L,C_3,\dots,C_n)^2\ge V(K,K,C_3,\dots,C_n)\,V(L,L,C_3,\dots,C_n)$ for convex bodies in $\mathbb R^n$ (1936). It implies the Brunn–Minkowski inequality and the log-concavity of $i\mapsto V(K[i],L[n-i])$. For lattice polytopes it follows from the Hodge index theorem on toric varieties. The equality cases are known for polytopes $C_i$ (Shenfeld–van Handel).
needs: mixed-volume
Minkowski problem | thm | monge-ampere-equation
The surface area measure of a convex body $K$ assigns to $A\subset S^{n-1}$ the area of the boundary points with outer normal in $A$. A finite Borel measure $\mu$ on $S^{n-1}$ is of this form iff $\int u\,d\mu=0$ and $\mu$ is not concentrated on a great subsphere; $K$ is then unique up to translation. For a polytope $\mu$ records normals and areas of facets. For smooth $K$ the equation is $\det(\nabla^2h_K+h_K)=1/\kappa$ with $\kappa$ the Gauss curvature.
needs: support-function
Bourgain's slicing problem | thm | concentration-of-measure high-dimensional-statistics
There is $c>0$ such that for each $n$ every convex body of volume 1 in $\mathbb R^n$ has a hyperplane section of $(n-1)$-dimensional volume at least $c$ (Klartag–Lehec 2024, using a bound of Guan). Equivalently $\det(\operatorname{Cov}K)^{1/2n}$ is bounded independently of $n$ for the uniform measure on such $K$. It would follow from the conjecture of Kannan, Lovász and Simonovits on the isoperimetric constant of log-concave measures.
needs: convex-body
## discrete-geometry
Packing density | def | lattice tilings
For a family of congruent copies of a body $K\subset\mathbb R^n$ with disjoint interiors, $\limsup_{R\to\infty}$ of the proportion of the ball $B_R$ that is covered. The packing constant of $K$ is the supremum. For balls centred at the points of a lattice $\Lambda$ with least distance $r$ it is $\operatorname{vol}(B_{r/2})/\operatorname{covol}(\Lambda)$. In the plane the hexagonal lattice gives $\pi/\sqrt{12}$, optimal among all packings by discs (Thue, Fejes Tóth).
needs: lebesgue-measure
Cohn–Elkies linear programming bound | thm | poisson-summation-formula coding-theory
Let $f:\mathbb R^n\to\mathbb R$ be a Schwartz function with $f(0)=\hat f(0)>0$, $\hat f\ge0$ and $f(x)\le0$ for $|x|\ge r$. Then every sphere packing in $\mathbb R^n$ has density at most $\operatorname{vol}(B_{r/2})$. For lattice packings this follows from Poisson summation. Functions giving the exact bound exist for $n=8$ (Viazovska) and $n=24$; for $n=2$ they are conjectured, and in most dimensions the bound is not sharp.
needs: packing-density fourier-transform
Viazovska's theorem | thm | leech-lattice
The $E_8$ lattice packing has the greatest density, $\pi^4/384$, among sphere packings in $\mathbb R^8$ (2016). The proof constructs a function with equality in the Cohn–Elkies bound as an integral transform of quasimodular forms for $SL_2(\mathbb Z)$ and modular forms for $\Gamma(2)$. The same method shows that the Leech lattice, of density $\pi^{12}/12!$, is optimal in $\mathbb R^{24}$ (Cohn–Kumar–Miller–Radchenko–Viazovska).
needs: cohn-elkies-linear-programming-bound e8-lattice modular-forms
Bieberbach's theorems | thm | flat-connection
A discrete cocompact group $\Gamma$ of isometries of $\mathbb R^n$ contains $n$ independent translations, and its translations form a normal subgroup of finite index. Two such groups are isomorphic iff they are conjugate by an affine map. For each $n$ there are finitely many up to isomorphism. Hence each closed flat Riemannian manifold is finitely covered by a torus, and flat manifolds with isomorphic $\pi_1$ are affinely diffeomorphic.
needs: crystallographic-group
Cauchy's rigidity theorem | thm | polytopes
If two convex polytopes in $\mathbb R^3$ have a bijection of faces preserving incidence such that corresponding faces are congruent, they are congruent (1813). More generally, each metric on $S^2$ that is flat except for finitely many cone points of angle $<2\pi$ is that of a convex polytope, possibly degenerate, unique up to isometry (Alexandrov). There are flexible nonconvex polyhedra (Connelly); their volume stays constant (Sabitov).
needs: convex-body euclidean-isometry
Borsuk's problem | thm | extremal-combinatorics
Can every bounded set in $\mathbb R^n$ be divided into $n+1$ parts of smaller diameter? Yes for $n\le3$ and for smooth convex bodies in all dimensions (Hadwiger). No for large $n$: Kahn and Kalai (1993) gave finite counterexamples, which need at least $c^{\sqrt n}$ parts with $c>1$; the dimension was lowered to 64 by Bondarenko and Jenrich. A counterexample for $n=9$ was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
needs: metric-space
Erdős–Szekeres theorem on convex polygons | thm | ramsey-theory
For each $n\ge3$ there is a least $N(n)$ such that among $N(n)$ points in the plane, no three on a line, there are $n$ that are the vertices of a convex polygon (1935). $N(n)\ge2^{n-2}+1$, with equality conjectured and known for $n\le6$; $N(n)\le2^{n+o(n)}$ (Suk 2017). In contrast, there are arbitrarily large sets without an empty convex heptagon (Horton), whereas empty hexagons occur in all large sets (Gerken, Nicolás).
needs: convex-hull
## integral-geometry
Invariant measure on affine subspaces | def | 
The space $A(n,k)$ of $k$-dimensional affine subspaces of $\mathbb R^n$ has a measure invariant under rigid motions, unique up to a factor: choose a direction in the Grassmannian by the rotation-invariant measure and a translation by Lebesgue measure on the orthogonal complement. For lines $x\cos\theta+y\sin\theta=p$ in the plane it is $dp\,d\theta$. With this normalisation the measure of the lines meeting a convex body equals its perimeter (Cauchy).
needs: affine-space haar-measure
Steiner formula | thm | mixed-volume
For a convex body $K\subset\mathbb R^n$ and $r\ge0$, $\operatorname{vol}(K+rB^n)=\sum_{j=0}^n\kappa_{n-j}V_j(K)r^{n-j}$, $\kappa_i=\operatorname{vol}(B^i)$. The coefficients $V_j(K)$ are the intrinsic volumes. $V_n$ is volume, $V_{n-1}$ half the surface area, $V_1$ a multiple of the mean width and $V_0=1$ for $K\ne\varnothing$. They do not depend on the dimension of the ambient space.
needs: convex-body
Valuation on convex bodies | def | euler-characteristic
A function $\varphi$ on convex bodies with $\varphi(K\cup L)+\varphi(K\cap L)=\varphi(K)+\varphi(L)$ whenever $K\cup L$ is convex. Volume, mixed volumes $K\mapsto V(K[i],C_{i+1},\dots,C_n)$ and the number of lattice points are examples. A continuous translation-invariant one is a sum of homogeneous ones of degrees $0,\dots,n$ (McMullen), and mixed volumes span a dense subspace (Alesker). Dehn's solution of Hilbert's third problem uses one that is not continuous.
needs: convex-body
Hadwiger's theorem | thm | mixed-volume
The continuous valuations on convex bodies in $\mathbb R^n$ that are invariant under rigid motions form a space of dimension $n+1$ with basis $V_0,\dots,V_n$, the intrinsic volumes (1957). Many integral formulas follow by evaluating constants on balls: for instance the measure of the $k$-planes meeting $K$ is a multiple of $V_{n-k}(K)$.
needs: valuation-on-convex-bodies steiner-formula
Principal kinematic formula | thm | euler-characteristic
$\int_{\mathrm{Isom}^+(\mathbb R^n)}\chi(K\cap gL)\,dg=\sum_{i=0}^nc_{n,i}V_i(K)V_{n-i}(L)$, $c_{n,i}=\frac{i!\kappa_i(n-i)!\kappa_{n-i}}{n!\kappa_n}$, for convex bodies, with $dg$ the product of Lebesgue measure and the probability measure on $SO(n)$; $\kappa_i$ is the volume of the unit $i$-ball (Blaschke, Santaló, Chern). For convex sets in the plane it is $A(K)+A(L)+\frac1{2\pi}P(K)P(L)$ with areas and perimeters.
needs: hadwigers-theorem
Cauchy's surface area formula | thm |
The surface area of a convex body $K\subset\mathbb R^n$ is $\frac1{\kappa_{n-1}}\int_{S^{n-1}}\operatorname{vol}_{n-1}(K|u^\perp)\,du$, with $K|u^\perp$ the orthogonal projection and $\kappa_{n-1}$ the volume of the unit $(n-1)$-ball. So in $\mathbb R^3$ the mean area of the shadows is a quarter of the surface area. In the plane the perimeter is $\pi$ times the mean width.
needs: convex-body
Weyl's tube formula | thm | gauss-bonnet-theorem
Let $M^m\subset\mathbb R^n$ be a closed submanifold and $r$ small. The volume of the $r$-neighbourhood is a polynomial $\sum_{0\le j\le m,\,j\text{ even}}c_{n,m,j}\,k_j(M)\,r^{n-m+j}$, where $k_0=\operatorname{vol}(M)$, $k_2$ is a multiple of $\int\mathrm{scal}$, and each $k_j$ is an integral of a polynomial in the curvature tensor, hence independent of the embedding (1939). For even $m$, $k_m$ is a multiple of $\chi(M)$.
needs: riemann-curvature-tensor embedded-submanifold
X-ray transform | def | inverse-problems
$Xf(\ell)=\int_\ell f$ for a function on $\mathbb R^n$ and lines $\ell$; for $n=2$ it is the Radon transform. The Fourier transform of $Xf$ over the lines of direction $\theta$ is $\hat f$ restricted to $\theta^\perp$, so $f\in L^1$ is determined. On a compact simply connected Riemannian manifold with strictly convex boundary and without conjugate points, integrals over geodesics determine a smooth function (Mukhometov).
needs: radon-transform
Radon inversion formula | thm | inverse-problems
For a Schwartz function $f$ on $\mathbb R^n$ and $Rf(\theta,s)=\int_{x\cdot\theta=s}f$: if $n$ is odd, $f(x)=\frac{(-1)^{(n-1)/2}}{2(2\pi)^{n-1}}\int_{S^{n-1}}(\partial_s^{n-1}Rf)(\theta,x\cdot\theta)\,d\theta$. For $n=2$, $f(x)=\frac1{4\pi^2}\int_{S^1}\mathrm{p.v.}\!\int_{\mathbb R}\frac{\partial_sRf(\theta,s)}{x\cdot\theta-s}\,ds\,d\theta$ (Radon 1917). In odd dimensions only integrals over hyperplanes near $x$ enter. Reconstruction is unstable: it loses $\frac{n-1}2$ derivatives in Sobolev norms.
needs: radon-transform fourier-transform
## lorentzian-geometry
Lorentzian manifold | def | general-relativity
A manifold $M^{n+1}$ with a symmetric tensor $g$ of signature $(-,+,\dots,+)$ at each point. A vector $v\ne0$ is timelike, null or spacelike if $g(v,v)<0$, $=0$, $>0$. There is a unique torsion-free connection with $\nabla g=0$, and geodesics keep their type. A closed manifold has such a metric iff $\chi=0$. A spacetime is a connected Lorentzian manifold with a continuous choice of future timelike half-cones.
needs: tensor-field levi-civita-connection
Causal structure of a spacetime | def | black-hole
$q\in J^+(p)$ if $q=p$ or there is a future-directed curve from $p$ to $q$ with timelike or null velocity, and $q\in I^+(p)$ if it can be chosen timelike. $I^+(p)$ is open. The structure depends only on the conformal class of $g$. Timelike geodesics locally maximise proper time $\int\sqrt{-g(\dot\gamma,\dot\gamma)}\,dt$ among causal curves. Compact spacetimes contain closed timelike curves.
needs: lorentzian-manifold
Globally hyperbolic spacetime | def | cauchy-problem-for-einsteins-equations hyperbolic-pde
A spacetime without closed causal curves in which all sets $J^+(p)\cap J^-(q)$ are compact. Equivalently, it has a Cauchy hypersurface, a set met exactly once by every inextendible timelike curve (Geroch). Minkowski, de Sitter and the maximally extended Schwarzschild spacetime are examples. If $q\in J^+(p)$, some causal geodesic from $p$ to $q$ has maximal length. Anti-de Sitter space is not globally hyperbolic.
needs: causal-structure-of-a-spacetime
De Sitter space | def | hyperbolic-space
The quadric $-x_0^2+x_1^2+\cdots+x_{n+1}^2=1$ in Minkowski space $\mathbb R^{n+1,1}$, a Lorentzian manifold of constant curvature 1 and dimension $n+1$, diffeomorphic to $\mathbb R\times S^n$; its metric is $-dt^2+\cosh^2t\,g_{S^n}$. The analogue of curvature $-1$ is anti-de Sitter space, $-x_0^2-x_1^2+x_2^2+\cdots+x_{n+1}^2=-1$, which contains closed timelike curves, removed by passing to the universal cover.
needs: minkowski-space lorentzian-manifold
Raychaudhuri equation | thm | jacobi-field
For a hypersurface-orthogonal congruence of timelike geodesics with unit tangent $T$ in dimension $n+1$, the expansion $\theta=\operatorname{div}T$ satisfies $\dot\theta=-\frac{\theta^2}n-|\sigma|^2-\mathrm{Ric}(T,T)$, $\sigma$ the shear. If $\mathrm{Ric}(T,T)\ge0$ and $\theta_0<0$ at some point, then $\theta\to-\infty$ within time $n/|\theta_0|$ if the geodesic extends so far, and it ceases to maximise length. For null congruences $n$ is replaced by $n-1$.
needs: lorentzian-manifold ricci-curvature
Trapped surface | def | black-hole
A closed spacelike submanifold $S$ of codimension 2 in a spacetime for which both families of future-directed null geodesics orthogonal to $S$ have negative expansion at $S$, so that the area of $S$ decreases to first order along both. Such an $S$ cannot occur in a globally hyperbolic, null geodesically complete spacetime with noncompact Cauchy hypersurface and $\mathrm{Ric}(k,k)\ge0$ for null $k$ (Penrose). Round spheres $r=\mathrm{const}<2m$ in the black hole region of Schwarzschild are trapped; spheres in Minkowski space are not.
needs: raychaudhuri-equation causal-structure-of-a-spacetime
Hawking singularity theorem | thm | einstein-field-equations
Let $M^{n+1}$ be globally hyperbolic with $\mathrm{Ric}(X,X)\ge0$ for all timelike $X$, and let $S$ be a smooth spacelike Cauchy hypersurface whose future unit normals have expansion $\theta\ge C>0$. Then no past-directed timelike curve starting at $S$ has length greater than $n/C$; in particular $M$ is timelike geodesically incomplete to the past. It applies to expanding cosmological models without assuming symmetry.
needs: globally-hyperbolic-spacetime raychaudhuri-equation
Lorentzian splitting theorem | thm | ricci-curvature
Let $M$ be a spacetime that is timelike geodesically complete or globally hyperbolic, with $\mathrm{Ric}(X,X)\ge0$ for all timelike $X$, and containing a complete timelike geodesic that maximises length between any two of its points. Then $M$ is isometric to $(\mathbb R\times S,-dt^2+h)$ with $(S,h)$ a complete Riemannian manifold (Eschenburg, Galloway, Newman). It is the analogue of the Cheeger–Gromoll theorem.
needs: globally-hyperbolic-spacetime
Geroch–Bernal–Sánchez splitting theorem | thm | cauchy-problem-for-einsteins-equations
A globally hyperbolic spacetime $M$ is homeomorphic to $\mathbb R\times S$, with each $\{t\}\times S$ a Cauchy hypersurface (Geroch 1970). More precisely, $M$ is isometric to $\mathbb R\times S$ with $g=-\beta\,dt^2+h_t$, where $\beta>0$ is a smooth function, $h_t$ a Riemannian metric on $\{t\}\times S$, and each $\{t\}\times S$ a smooth spacelike Cauchy hypersurface (Bernal–Sánchez 2005). So all Cauchy hypersurfaces are homeomorphic, and closed ones prevent topology change.
needs: globally-hyperbolic-spacetime
## foliations
Foliation | def | frobenius-theorem
A decomposition of $M^n$ into connected immersed submanifolds of dimension $n-q$, the leaves, given by an atlas with transition maps $(x,y)\mapsto(h(x,y),k(y))$, $y\in\mathbb R^q$; leaves are locally $y=\mathrm{const}$. $q$ is the codimension. Fibres of submersions, orbits of locally free Lie group actions and lines of irrational slope in the torus, where each leaf is dense, are examples. By the Frobenius theorem they are the integrable subbundles of $TM$.
needs: smooth-manifold distribution-on-a-manifold
Holonomy of a leaf | def | lie-groupoid
For a leaf $L$ of a foliation and a small transversal $T$ through $x\in L$, sliding $T$ along paths in the leaves gives a homomorphism from $\pi_1(L,x)$ to the group of germs at $x$ of diffeomorphisms of $T$. Its image is the holonomy group of $L$. The leaves with trivial holonomy form a dense $G_\delta$ (Epstein–Millett–Tischler). Classes of paths with equal holonomy form a Lie groupoid over $M$, possibly non-Hausdorff.
needs: foliation fundamental-group
Reeb stability theorem | thm |
If a compact leaf $L$ has finite holonomy group, it has a neighbourhood that is a union of compact leaves, each a finite cover of $L$. Global version: a transversely oriented codimension-one foliation of a closed connected manifold with a compact leaf of finite fundamental group is a fibration over $S^1$, with all leaves diffeomorphic. Thurston weakened the hypothesis to $H^1(L;\mathbb R)=0$.
needs: holonomy-of-a-leaf
Novikov's compact leaf theorem | thm | low-dimensional-topology
A codimension-one foliation of a closed 3-manifold with finite fundamental group contains a Reeb component, i.e. a solid torus foliated as in the Reeb foliation; in particular it has a compact leaf. The same holds if some leaf $L$ has $\pi_1(L)\to\pi_1(M)$ not injective (1965). If a closed orientable 3-manifold not covered by $S^2\times S^1$ has a foliation without Reeb components, its universal cover is $\mathbb R^3$ (Palmeira).
needs: reeb-foliation foliation
Taut foliation | def | heegaard-floer-homology seifert-surface
A codimension-one foliation of a closed 3-manifold such that each leaf meets a closed curve transverse to the foliation. It has no Reeb component; a compact leaf has least genus, more precisely least Thurston norm, in its homology class (Thurston). The fibration of a fibred 3-manifold over the circle is an example. For rational homology spheres the existence of a transversely oriented one implies that the manifold is not an L-space (Ozsváth–Szabó).
needs: novikovs-compact-leaf-theorem
Thurston's existence theorem for foliations | thm | h-principle
Every codimension-one plane field on a closed manifold is homotopic to the tangent bundle of a $C^\infty$ foliation (1976). So a closed connected manifold has a codimension-one foliation iff its Euler characteristic is 0. For codimension $q\ge2$ one needs in addition a lift of the classifying map of the normal bundle to Haefliger's space $B\Gamma_q$, and Bott's theorem gives an obstruction: the real Pontryagin classes of $TM/T\mathcal F$ vanish in degrees $>2q$.
needs: foliation euler-characteristic
Godbillon–Vey class | def | characteristic-classes
For a transversely oriented codimension-one foliation $\ker\omega$ choose $\eta$ with $d\omega=\eta\wedge\omega$. Then $\eta\wedge d\eta$ is closed and its class in $H^3(M;\mathbb R)$ depends only on the foliation. On foliations of $S^3$ it takes all real values (Thurston), so foliations have continuous cobordism invariants. If it is nonzero, some leaf has a holonomy with contraction and returns near itself (Duminy); in particular there are leaves of exponential growth.
needs: foliation de-rham-cohomology
Transverse measure of a foliation | def | ergodic-theory current
A Borel measure on transversals, finite on compact sets, that is invariant under the holonomy maps. A compact leaf gives one by counting intersections, and a foliation by a closed nonvanishing 1-form gives $|\omega|$. Together with integration over leaves it defines a closed current (Ruelle–Sullivan), hence a homology class. A leaf of subexponential growth in a closed manifold gives a nontrivial one (Plante).
needs: holonomy-of-a-leaf measure-theory
Gabai's theorem on taut foliations | thm | knot-theory
Let $M$ be a compact connected irreducible oriented 3-manifold whose boundary is empty or consists of tori, and let $S$ be a properly embedded oriented surface of least Thurston norm in a nonzero class of $H_2(M,\partial M)$, all components incompressible. Then $M$ has a taut foliation of finite depth with $S$ among its compact leaves (1983). Applied to Seifert surfaces of least genus it shows that 0-surgery on a nontrivial knot in $S^3$ is not $S^2\times S^1$ (Property R).
needs: taut-foliation incompressible-surface
## noncommutative-geometry
Fredholm module | def | operator-theory
For a unital algebra $A$, a representation on a Hilbert space $H$ and an operator $F=F^*$, $F^2=1$, with $[F,a]$ compact for all $a\in A$; it is even if $H$ is graded, $A$ acts by even and $F$ by odd operators. For an idempotent $e\in A$ the compression $eFe$ from the even to the odd part of $eH$ is Fredholm, so an even module gives a map $K_0(A)\to\mathbb Z$. A spectral triple with invertible $D$ gives $F=D|D|^{-1}$.
needs: fredholm-operator k-theory-of-operator-algebras
Crossed product C*-algebra | def | 
For an action $\alpha$ of a discrete group $G$ on a C*-algebra $A$, the completion of the finite sums $\sum a_gu_g$ with $u_gau_g^*=\alpha_g(a)$, $u_g$ unitary, in the largest C*-norm; the norm from $\ell^2(G)\otimes H$ gives the reduced version, equal for amenable $G$. $C(X)\rtimes G$ replaces the quotient $X/G$: for a free proper action it is Morita equivalent to $C_0(X/G)$. Rotation by $\theta$ on the circle gives $A_\theta$.
needs: c-algebra group-action
Groupoid C*-algebra | def | foliations
For a locally compact Hausdorff groupoid $\mathcal G$ whose source map is a local homeomorphism, the completion of $C_c(\mathcal G)$ with $(f*g)(\gamma)=\sum_{\alpha\beta=\gamma}f(\alpha)g(\beta)$, $f^*(\gamma)=\overline{f(\gamma^{-1})}$; in general one uses a Haar system of measures (Renault). Group C*-algebras and crossed products are examples. The holonomy groupoid gives the C*-algebra of a foliation (Connes), whose K-theory contains the indices of leafwise elliptic operators.
needs: c-algebra lie-groupoid
Pimsner–Voiculescu sequence | thm | noncommutative-torus
For an automorphism $\alpha$ of a C*-algebra $A$ there is a cyclic exact sequence $K_0(A)\xrightarrow{1-\alpha_*}K_0(A)\to K_0(A\rtimes\mathbb Z)\to K_1(A)\xrightarrow{1-\alpha_*}K_1(A)\to K_1(A\rtimes\mathbb Z)\to K_0(A)$. For $A=C(S^1)$ and a rotation it gives $K_0(A_\theta)\cong K_1(A_\theta)\cong\mathbb Z^2$. For irrational $\theta$ the trace maps $K_0(A_\theta)$ isomorphically onto $\mathbb Z+\mathbb Z\theta$.
needs: crossed-product-c-algebra k-theory-of-operator-algebras exact-sequence
Cyclic cocycle | def | cyclic-homology chern-class
A multilinear form $\varphi(a_0,\dots,a_n)$ on an algebra with $\varphi(a_n,a_0,\dots,a_{n-1})=(-1)^n\varphi(a_0,\dots,a_n)$ and $b\varphi=0$, $b$ the Hochschild coboundary. For $n=0$ it is a trace. For $n$ even $\varphi(e,\dots,e)$ depends only on the class of an idempotent $e$ in $K_0$, which gives the pairing with K-theory (Connes). $\int_Mf_0\,df_1\wedge\cdots\wedge df_n$ on a closed oriented $M^n$ is an example; on the noncommutative torus a 2-cocycle takes integral values.
needs: k-theory-of-operator-algebras hochschild-homology
Dixmier trace | def | weyls-law
For a positive compact operator $T$ with eigenvalues $\mu_0\ge\mu_1\ge\cdots$ and $\sum_{j<N}\mu_j=O(\log N)$, $\operatorname{Tr}_\omega(T)=\lim_\omega\frac1{\log N}\sum_{j<N}\mu_j$ for a suitable generalised limit $\omega$. It extends to a trace on an ideal and vanishes on trace-class operators. If $\mu_j\sim c/j$, then $\operatorname{Tr}_\omega(T)=c$ for every $\omega$; by Weyl's law this applies to $(1-\Delta)^{-n/2}$ on a closed $n$-manifold.
needs: trace-class-operator compact-operator
Connes's reconstruction theorem | thm | spin-geometry
A spectral triple $(\mathcal A,H,D)$ with $\mathcal A$ commutative that satisfies Connes's axioms, among them $\mu_j(|D|^{-1})=O(j^{-1/n})$, smoothness of $a$ and $[D,a]$ for the derivation $[|D|,\cdot]$, $[[D,a],b]=0$, finite projectivity of the smooth part of $H$ and an orientation cycle, has $\mathcal A\cong C^\infty(M)$ for a closed oriented $n$-manifold $M$ (2013). If $\mathcal A''$ acts with multiplicity $2^{\lfloor n/2\rfloor}$, $M$ is $\mathrm{spin}^c$.
needs: spectral-triple gelfand-duality
Local index formula | thm | atiyah-singer-index-theorem
Let $(\mathcal A,H,D)$ be a finitely summable regular spectral triple for which the functions $z\mapsto\operatorname{Tr}(b|D|^{-z})$, $b$ in the algebra generated by $\mathcal A$, $[D,\mathcal A]$ and their iterated commutators with $|D|$, extend meromorphically with poles in a discrete set. The map $K_*(\mathcal A)\to\mathbb Z$ given by the index is then the pairing with a cyclic cocycle built from finitely many residues of such functions (Connes–Moscovici 1995). For Dirac operators it gives $\hat A\wedge\mathrm{ch}$.
needs: spectral-triple cyclic-cocycle fredholm-module
Connes's trace theorem | thm | weyls-law
Let $P$ be a classical pseudodifferential operator of order $-n$ on a closed Riemannian manifold of dimension $n$, with principal symbol $\sigma_{-n}$. Then $\operatorname{Tr}_\omega(P)=\frac1{n(2\pi)^n}\int_{S^*M}\operatorname{tr}\sigma_{-n}$ for every Dixmier trace (1988), i.e. $\frac1n$ times the Wodzicki residue. In particular $\operatorname{Tr}_\omega(f(1-\Delta)^{-n/2})=c_n\int_Mf\,d\mathrm{vol}$, so for spectral triples $a\mapsto\operatorname{Tr}_\omega(a|D|^{-n})$ is the analogue of integration.
needs: dixmier-trace pseudodifferential-operator
## sub-riemannian-geometry
Bracket-generating distribution | def | controllability
A subbundle $\mathcal D\subset TM$ such that the iterated Lie brackets of its sections span $T_qM$ at each $q$. With $\mathcal D^1=\mathcal D$, $\mathcal D^{i+1}=\mathcal D^i+[\mathcal D,\mathcal D^i]$, the least $s$ with $\mathcal D^s_q=T_qM$ is the step at $q$, and $q$ is regular if the ranks of the $\mathcal D^i$ are constant near $q$. Contact structures have step 2; $\ker(dz-y^2dx)$ on $\mathbb R^3$ has step 3 where $y=0$.
needs: distribution-on-a-manifold
Sub-Riemannian manifold | def | control-theory
A manifold $M$ with a bracket-generating distribution $\mathcal D\subset TM$ and an inner product on $\mathcal D$. A Lipschitz curve is horizontal if it is tangent to $\mathcal D$ almost everywhere; only such curves have a length. Locally they solve $\dot q=\sum u_i(t)X_i(q)$ for an orthonormal frame $X_i$ of $\mathcal D$. Examples are contact manifolds with a metric on $\xi$ and principal bundles with connection over a Riemannian manifold.
needs: bracket-generating-distribution riemannian-metric
Carnot–Carathéodory distance | def | length-space
$d(p,q)$ on a sub-Riemannian manifold is the infimum of the lengths of horizontal curves from $p$ to $q$. It is finite on connected $M$ by the Chow–Rashevskii theorem and induces the topology of $M$. If $(M,d)$ is complete, any two points are joined by a shortest curve. In the Heisenberg group, $X=\partial_x-\frac y2\partial_z$, $Y=\partial_y+\frac x2\partial_z$, shortest curves project to arcs of circles or line segments in the $xy$-plane, and $z$ is the area enclosed with the chord.
needs: sub-riemannian-manifold
Chow–Rashevskii theorem | thm | controllability
If $\mathcal D$ is a bracket-generating distribution on a connected manifold, any two points are joined by a curve tangent to $\mathcal D$ (1938–39). The proof uses that the commutator $e^{-tY}e^{-tX}e^{tY}e^{tX}$ of flows moves points by $t^2[X,Y]+O(t^3)$. Conversely, for real analytic $\mathcal D$ accessibility implies the bracket condition. If $\mathcal D$ is integrable, one stays in a leaf.
needs: bracket-generating-distribution
Ball–box theorem | thm | hausdorff-dimension
Near a regular point $q$ choose coordinates adapted to $\mathcal D^1\subset\mathcal D^2\subset\cdots$ in the privileged sense, with weight $w_j=i$ for directions in $\mathcal D^i/\mathcal D^{i-1}$. For small $\varepsilon$ the ball $B(q,\varepsilon)$ lies between the boxes $\{|x_j|\le c\,\varepsilon^{w_j}\}$ and $\{|x_j|\le C\varepsilon^{w_j}\}$. Hence the Hausdorff dimension is $\sum_ii(\operatorname{rk}\mathcal D^i-\operatorname{rk}\mathcal D^{i-1})$ (Mitchell), e.g. $2n+2$ for contact manifolds of dimension $2n+1$.
needs: carnot-caratheodory-distance
Carnot group | def | heisenberg-group
A simply connected Lie group whose Lie algebra has a grading $\mathfrak g=V_1\oplus\cdots\oplus V_s$ with $[V_1,V_i]=V_{i+1}$, $V_{s+1}=0$, and an inner product on $V_1$, which defines a left-invariant sub-Riemannian metric. The automorphisms $\delta_\lambda=\lambda^i$ on $V_i$ scale the distance by $\lambda$. Left translates of $V_1$ form a bracket-generating distribution of step $s$. $\mathbb R^n$ and the Heisenberg groups are examples.
needs: carnot-caratheodory-distance nilpotent-group lie-groups
Pansu's theorem | thm | quasi-isometry doubling-metric-space
A Lipschitz map $f:G\to H$ between Carnot groups is differentiable at almost every $x$: $\delta_{1/t}\big(f(x)^{-1}f(x\,\delta_tv)\big)$ converges for $t\to0$ to a homomorphism $G\to H$ commuting with dilations (1989). So bi-Lipschitz equivalent Carnot groups are isomorphic, and a nonabelian one has no bi-Lipschitz embedding in $\mathbb R^N$. Pansu deduced that quasi-isometries of quaternionic hyperbolic spaces of dimension $\ge2$ are close to isometries.
needs: carnot-group
Normal sub-Riemannian geodesic | def | pontryagins-maximum-principle
The projection to $M$ of a solution of Hamilton's equations on $T^*M$ for $H(q,p)=\frac12\sum_i\langle p,X_i(q)\rangle^2$, $X_i$ an orthonormal frame of $\mathcal D$. It is smooth and locally shortest. $H$ is degenerate, so there is no Levi-Civita connection, and a normal geodesic is not determined by its initial velocity but by an initial covector. If $\mathcal D=TM$ these are the Riemannian geodesics.
needs: sub-riemannian-manifold hamiltonian-vector-field
Abnormal extremal | def | pontryagins-maximum-principle
A horizontal curve $\gamma$ that is a critical point of the endpoint map $u\mapsto\gamma_u(1)$ on controls $u$ with $\gamma_u(0)$ fixed; this does not depend on the metric on $\mathcal D$. By Pontryagin's principle a shortest curve is a normal geodesic or abnormal, possibly both. Some shortest curves are abnormal and not normal (Montgomery 1994). For contact structures only constant curves are abnormal.
needs: normal-sub-riemannian-geodesic
Sub-Laplacian | def | brownian-motion heisenberg-group
$L=\sum X_i^2+X_0$ with vector fields $X_1,\dots,X_m$ spanning $\mathcal D$ and $X_0$ a section of $\mathcal D$, e.g. $\operatorname{div}\circ\nabla_{\mathcal D}$ for a volume form. It is not elliptic if $\mathcal D\ne TM$, but hypoelliptic if $\mathcal D$ is bracket-generating: $Lu\in C^\infty$ implies $u\in C^\infty$ (Hörmander 1967, also for $X_0$ needed for the brackets, as in Kolmogorov's operator $\partial_x^2+x\partial_y-\partial_t$).
needs: bracket-generating-distribution elliptic-operator-on-a-manifold
Mitchell's theorem on tangent cones | thm | heisenberg-group
At a regular point $q$ of a sub-Riemannian manifold the rescaled spaces $(M,\lambda d,q)$ converge for $\lambda\to\infty$, in the pointed Gromov–Hausdorff sense, to a Carnot group (1985). Its Lie algebra is $\bigoplus_i\mathcal D^i_q/\mathcal D^{i-1}_q$ with the bracket induced by that of vector fields. For contact manifolds it is the Heisenberg group. At points that are not regular the limit is a quotient of a Carnot group by a subgroup (Bellaïche).
needs: carnot-group tangent-cone-of-a-metric-space
Sard conjecture for the endpoint map | conj | sards-theorem
For a sub-Riemannian manifold $M$ and $q\in M$, the set of endpoints of abnormal curves starting at $q$, i.e. of critical values of the endpoint map, has measure zero. The usual theorem of Sard does not apply, since the space of controls has infinite dimension. Known for Carnot groups of step 2 and some others (Le Donne–Montgomery–Ottazzi–Pansu–Vittone). It would imply that the distance from $q$ is smooth on a set of full measure in the complete case.
needs: abnormal-extremal
## cartan-geometry
Maurer–Cartan form | def | lie-algebras
The $\mathfrak g$-valued 1-form $\theta$ on a Lie group $G$ with $\theta_g(v)=(dL_{g^{-1}})v$, written $g^{-1}dg$ for matrix groups. It satisfies $d\theta+\frac12[\theta,\theta]=0$. Conversely a $\mathfrak g$-valued 1-form $\omega$ on a simply connected manifold with $d\omega+\frac12[\omega,\omega]=0$ is $f^*\theta$ for a map $f$ to $G$, unique up to left translation (Cartan, Darboux). Many uniqueness theorems for submanifolds, such as Bonnet's, are special cases.
needs: lie-groups differential-form
G-structure | def | special-holonomy
For a closed subgroup $G\subset GL_n(\mathbb R)$, a reduction of the frame bundle of $M^n$ to a principal $G$-bundle. $O(n)$ gives Riemannian metrics, $GL_n^+$ orientations, $Sp_{2m}(\mathbb R)$ nondegenerate 2-forms, $GL_m(\mathbb C)$ almost complex structures. It is integrable if around each point there are coordinates whose frames belong to it; the first obstruction is the intrinsic torsion, the part of the torsion common to all compatible connections.
needs: fiber-bundles tangent-bundle
Cartan connection | def | erlangen-programme
For a closed subgroup $H\subset G$ and a principal $H$-bundle $P\to M$, $\dim M=\dim G/H$, a form $\omega\in\Omega^1(P,\mathfrak g)$ that is an isomorphism $T_uP\to\mathfrak g$ for each $u$, satisfies $R_h^*\omega=\operatorname{Ad}(h^{-1})\omega$, and reproduces generators of the $H$-action. Its curvature $d\omega+\frac12[\omega,\omega]$ vanishes iff $(P,\omega)$ is locally isomorphic to $G\to G/H$ with the Maurer–Cartan form. For $G=\mathbb R^n\rtimes O(n)$, $H=O(n)$, with zero torsion, it is the Levi-Civita connection.
needs: maurer-cartan-form fiber-bundles
Cartan's method of equivalence | algo | differential-algebra
To decide whether two $G$-structures are locally isomorphic: lift the problem to adapted coframes on the $G$-bundles, compute the exterior derivatives, normalise torsion coefficients to reduce $G$, and if necessary prolong. If the procedure ends with a canonical coframe $\theta^i$, $d\theta^i=\sum c^i_{jk}\theta^j\wedge\theta^k$, the functions $c^i_{jk}$ and their derivatives form a complete set of local invariants at regular points. For Riemannian metrics these are the curvature and its covariant derivatives.
needs: g-structure maurer-cartan-form
Weyl tensor | def | yamabe-problem
The trace-free part $W$ of the Riemann tensor for $n\ge3$: with the Schouten tensor $P=\frac1{n-2}\big(\mathrm{Ric}-\frac{\mathrm{scal}}{2(n-1)}g\big)$, $R_{ijkl}=W_{ijkl}+g_{ik}P_{jl}-g_{il}P_{jk}+g_{jl}P_{ik}-g_{jk}P_{il}$, where $R_{ijij}$ is the sectional curvature. As a tensor of type $(1,3)$ it is conformally invariant. It vanishes identically for $n=3$. In an Einstein manifold the curvature is determined by $W$ and $\mathrm{scal}$.
needs: riemann-curvature-tensor scalar-curvature
Projective structure on a manifold | def | 
A class of torsion-free connections on $TM$ with the same geodesics up to parametrisation; $\nabla$ and $\nabla'$ are equivalent iff $\nabla'_XY=\nabla_XY+\Upsilon(X)Y+\Upsilon(Y)X$ with a 1-form $\Upsilon$ (Weyl). It is flat if locally the geodesics are straight lines in suitable coordinates. The structure of a Riemannian metric is flat iff its sectional curvature is constant (Beltrami). The flat model is $\mathbb{RP}^n=PGL_{n+1}(\mathbb R)/P$.
needs: connection-on-a-vector-bundle geodesic
CR structure | def | several-complex-variables
On $M^{2n+1}$, a subbundle $\mathcal H\subset TM$ of rank $2n$ with $J:\mathcal H\to\mathcal H$, $J^2=-1$, whose $i$-eigenbundle in $\mathcal H\otimes\mathbb C$ is closed under brackets. Real hypersurfaces in $\mathbb C^{n+1}$ have one. It is strictly pseudoconvex if the Levi form $d\alpha(X,JY)$, $\ker\alpha=\mathcal H$, is definite; then $\mathcal H$ is a contact structure and there is a canonical Cartan connection modelled on $S^{2n+1}$ (Cartan, Tanaka, Chern–Moser). Generic hypersurfaces are thus not locally equivalent.
needs: contact-structure almost-complex-structure
Parabolic geometry | def | algebraic-groups flag-variety
A Cartan geometry of type $(G,P)$ with $G$ semisimple and $P$ parabolic, i.e. $\mathfrak g=\mathfrak g_{-k}\oplus\cdots\oplus\mathfrak g_k$ graded with $\mathfrak p=\bigoplus_{i\ge0}\mathfrak g_i$. Conformal structures ($G=SO(p+1,q+1)$, $P$ the stabiliser of a null line), projective structures and strictly pseudoconvex CR structures are examples. With normalisation conditions on the curvature, the Cartan connection is determined by the underlying geometric structure (Tanaka, Morimoto, Čap–Schichl).
needs: cartan-connection
BGG sequence | thm | category-o verma-module
For a parabolic geometry of type $(G,P)$ and a finite-dimensional irreducible representation $V$ of $G$, a canonical sequence of invariant differential operators between bundles associated to the representations $H_k(\mathfrak p_+,V)$ of $P$ (Čap–Slovák–Souček 2001). On the flat model $G/P$ it is a resolution of the constant sheaf $V$, dual to the resolution of $V$ by generalised Verma modules (Bernstein–Gelfand–Gelfand, Lepowsky). The de Rham complex is the case of projective structures and $V$ trivial.
needs: parabolic-geometry
Weyl–Schouten theorem | thm | conformal-map
A Riemannian metric $g$ on $M^n$ is locally conformal to the Euclidean metric iff the Weyl tensor vanishes, for $n\ge4$, or the Cotton tensor $C_{ijk}=\nabla_iP_{jk}-\nabla_jP_{ik}$ vanishes, for $n=3$; $P$ is the Schouten tensor. For $n=2$ it always is, by isothermal coordinates. A closed simply connected manifold with this property is conformally equivalent to the round $S^n$ (Kuiper). Products $S^k\times\mathbb H^m$ of curvatures $1,-1$ are examples.
needs: weyl-tensor conformal-geometry
Cartan–Kähler theorem | thm | pde
Let $I$ be an ideal of real analytic forms on $M$, closed under $d$, without functions. An $n$-plane $E\subset T_xM$ on which $I$ vanishes is tangent to an $n$-dimensional submanifold on which $I$ vanishes, provided $E$ contains a flag $E_0\subset\cdots\subset E_{n-1}$ such that near each $E_k$, $k<n$, the linear equations for enlarging integral $k$-planes have constant rank and the integral $k$-planes form a manifold. It gives local isometric embeddings of analytic metrics in $\mathbb R^{n(n+1)/2}$ (Janet, Cartan).
needs: differential-form cauchy-kovalevskaya-theorem
## spectral-geometry
Min-max principle for Laplace eigenvalues | thm | spectral-theorem
On a closed manifold $\lambda_k=\min_{\dim V=k+1}\max_{u\in V\setminus0}\frac{\int|\nabla u|^2}{\int u^2}$ over subspaces $V$ of $H^1(M)$, $k\ge0$; so $\lambda_1$ is the least quotient on functions with $\int u=0$. For a bounded domain with Dirichlet conditions $V\subset H^1_0$, and the eigenvalues decrease when the domain grows. If $g$ is changed to $g'$ with $c^{-1}g\le g'\le cg$, eigenvalues change at most by a factor depending on $c$ and $n$.
needs: laplace-beltrami-operator
Heat trace asymptotics | thm | heat-kernel-on-a-riemannian-manifold
On a closed $n$-manifold $\sum_je^{-\lambda_jt}\sim(4\pi t)^{-n/2}\sum_{k\ge0}a_kt^k$ as $t\to0$, with $a_k$ integrals of polynomials in the curvature and its derivatives (Minakshisundaram–Pleijel). $a_0=\operatorname{vol}(M)$, $a_1=\frac16\int\mathrm{scal}$. So the spectrum determines dimension, volume and total scalar curvature, for closed surfaces hence the Euler characteristic. For smooth plane domains with Dirichlet conditions the expansion also contains the length of the boundary.
needs: laplace-beltrami-operator scalar-curvature
Cheeger's inequality | thm | expander-graph
$\lambda_1\ge\frac{h^2}4$ for a closed Riemannian manifold, where $h=\inf\frac{\operatorname{area}(\partial A)}{\operatorname{vol}(A)}$ over $A$ with smooth boundary and $0<\operatorname{vol}(A)\le\frac12\operatorname{vol}(M)$ (1970). In the other direction, if $\mathrm{Ric}\ge-(n-1)\delta^2$, then $\lambda_1\le2\delta(n-1)h+10h^2$ (Buser). For graphs analogous bounds relate the spectral gap to expansion.
needs: min-max-principle-for-laplace-eigenvalues
Lichnerowicz–Obata theorem | thm | bonnet-myers-theorem
If a closed $n$-manifold, $n\ge2$, has $\mathrm{Ric}\ge(n-1)k>0$, then $\lambda_1\ge nk$ (Lichnerowicz 1958), with equality only for the round sphere of curvature $k$ (Obata 1962). The proof integrates the Bochner formula for an eigenfunction. If only $\mathrm{Ric}\ge0$, then $\lambda_1\ge\pi^2/D^2$ with $D$ the diameter (Zhong–Yang).
needs: bochner-formula
Faber–Krahn inequality | thm | 
Among bounded open sets in $\mathbb R^n$ of given volume balls minimise the first Dirichlet eigenvalue, and up to null sets of capacity zero only they do. The proof replaces the eigenfunction by its symmetric decreasing rearrangement, which does not increase $\int|\nabla u|^2$. The second eigenvalue is least for two disjoint equal balls (Krahn, Szegő). For the first nonzero Neumann eigenvalue balls are maximisers (Szegő, Weinberger).
needs: min-max-principle-for-laplace-eigenvalues isoperimetric-inequality
Courant's nodal domain theorem | thm |
Order the eigenvalues of $-\Delta$ on a compact connected manifold as $\lambda_0\le\lambda_1\le\cdots$ (with Dirichlet conditions if there is a boundary). The complement of the zero set of an eigenfunction for $\lambda_k$ has at most $k+1$ components. So the first eigenfunction has no zeros and $\lambda_0$ is simple. In dimension $\ge2$ equality holds for only finitely many $k$ in the case of plane domains (Pleijel).
needs: min-max-principle-for-laplace-eigenvalues
Yau's conjecture on nodal sets | conj | harmonic-function
On a closed $n$-manifold there are $c,C>0$ with $c\sqrt\lambda\le\mathcal H^{n-1}(\{u=0\})\le C\sqrt\lambda$ for all eigenfunctions $-\Delta u=\lambda u$, $\lambda>0$. Proved for real analytic metrics (Donnelly–Fefferman); the lower bound holds for all smooth metrics (Logunov 2018). In October 2026 a proof of the upper bound for smooth surfaces and counterexamples to it in dimensions 3 to 5 were announced (OpenAI, with a Lean formalisation, not yet refereed).
needs: laplace-beltrami-operator hausdorff-measure
Length spectrum | def | trace-formula
The set of lengths of closed geodesics, with multiplicities. For closed hyperbolic surfaces it determines the Laplace spectrum and conversely (Huber), since by Selberg's trace formula $\sum_jh(r_j)=\frac{\operatorname{area}}{4\pi}\int_{\mathbb R}rh(r)\tanh(\pi r)\,dr+\sum_\gamma\sum_{k\ge1}\frac{\ell(\gamma)}{2\sinh(k\ell(\gamma)/2)}\hat h(k\ell(\gamma))$. Here $\lambda_j=\frac14+r_j^2$, $\hat h(u)=\frac1{2\pi}\int h(r)e^{-iru}dr$, and $\gamma$ runs over oriented primitive closed geodesics.
needs: closed-geodesic hyperbolic-manifold laplace-beltrami-operator
Analytic torsion | def | algebraic-topology
For a flat unitary bundle $E$ over a closed Riemannian manifold, $\log T=\frac12\sum_q(-1)^{q+1}q\log\det\Delta_q$, with $\log\det\Delta_q=-\zeta_q'(0)$ for the continuation of $\zeta_q(s)=\sum_{\lambda\ne0}\lambda^{-s}$ over the eigenvalues on $E$-valued $q$-forms (Ray–Singer). If $n$ is odd and $E$ is acyclic, it is independent of the metric and equals the Reidemeister torsion computed from a triangulation (Cheeger, Müller). It distinguishes homotopy equivalent lens spaces.
needs: laplace-beltrami-operator flat-connection analytic-continuation
## information-geometry
Regular statistical model | def | mathematical-statistics
A family of probability densities $p_\theta$ with respect to a fixed measure, $\theta$ in an open $\Theta\subset\mathbb R^n$, with $\theta\mapsto p_\theta$ injective and smooth and the score functions $\partial_i\log p_\theta$ square integrable and linearly independent. It is regarded as an $n$-dimensional manifold with the Fisher metric. The interior of the simplex of distributions on $m+1$ points has dimension $m$; with this metric it is an open part of a sphere of radius 2, by $p\mapsto2\sqrt p$.
needs: fisher-information smooth-manifold
Chentsov's theorem | thm | sufficient-statistic
On the simplices $\Delta_m^\circ$ of positive distributions on $m+1$ points, $m\ge1$, consider Riemannian metrics for which every map $\Delta_m^\circ\to\Delta_k^\circ$ induced by a Markov kernel that has a Markov left inverse is an isometric embedding. They are exactly the positive multiples of the Fisher metric (1972). Such maps are the ones inverse to sufficient statistics. Extensions to infinite sample spaces need regularity assumptions (Ay–Jost–Lê–Schwachhöfer).
needs: regular-statistical-model
Statistical manifold | def | affine-space
A Riemannian manifold $(M,g)$ with two torsion-free connections that are dual: $X\,g(Y,Z)=g(\nabla_XY,Z)+g(Y,\nabla^*_XZ)$. Equivalently (Lauritzen), $g$ together with a symmetric cubic tensor $C=\nabla g$. The mean $\frac12(\nabla+\nabla^*)$ is the Levi-Civita connection, and $\nabla$ is flat iff $\nabla^*$ is. Every such manifold comes from a statistical model (Lê).
needs: levi-civita-connection connection-on-a-vector-bundle
Alpha-connection | def | exponential-family
On a statistical model with $\ell=\log p_\theta$, the connection with $\Gamma^{(\alpha)}_{ij,k}=\mathbb E_\theta\big[\big(\partial_i\partial_j\ell+\frac{1-\alpha}2\partial_i\ell\,\partial_j\ell\big)\partial_k\ell\big]$ (Chentsov, Amari). $\nabla^{(\alpha)}$ and $\nabla^{(-\alpha)}$ are dual for the Fisher metric, and $\nabla^{(0)}$ is its Levi-Civita connection. Exponential families are flat for $\alpha=1$, with affine coordinates the natural parameters; mixtures $\sum\eta_ip_i$ are flat for $\alpha=-1$.
needs: statistical-manifold regular-statistical-model
Divergence function | def | relative-entropy
A smooth $D:M\times M\to[0,\infty)$ vanishing exactly on the diagonal such that $g_{ij}(p)=-\partial_i\partial'_jD(p,p')|_{p'=p}$ is positive definite, $\partial'$ acting on the second argument. It induces dual torsion-free connections with $\Gamma_{ij,k}=-\partial_i\partial_j\partial'_kD|_{p'=p}$ and $\Gamma^*_{ij,k}=-\partial'_i\partial'_j\partial_kD|_{p'=p}$ (Eguchi). Relative entropy induces the Fisher metric and the connections $\nabla^{(\pm1)}$.
needs: statistical-manifold
Bregman divergence | def | convex-optimization
$D_\psi(x,y)=\psi(x)-\psi(y)-\langle\nabla\psi(y),x-y\rangle\ge0$ for a differentiable strictly convex $\psi$ on a convex set. $\psi=|x|^2$ gives $|x-y|^2$, and negative entropy $\sum x_i\log x_i$ relative entropy on the simplex. For an exponential family with log-partition function $A$, $D(P_{\theta_1}\|P_{\theta_2})=D_A(\theta_2,\theta_1)$. With $\psi^*$ the Legendre transform, $D_\psi(x,y)=D_{\psi^*}(\nabla\psi(y),\nabla\psi(x))$.
needs: derivative convex-analysis
Dually flat manifold | def | mirror-symmetry
A statistical manifold with $\nabla$ and $\nabla^*$ flat. Locally there are $\nabla$-affine coordinates $\theta$, $\nabla^*$-affine coordinates $\eta$ and convex functions $\psi(\theta),\varphi(\eta)$ with $\eta=\nabla\psi$, $\theta=\nabla\varphi$, $\psi+\varphi=\langle\theta,\eta\rangle$ and $g_{ij}=\partial_i\partial_j\psi$. The canonical divergence is $D(p,q)=\psi(\theta_q)+\varphi(\eta_p)-\langle\theta_q,\eta_p\rangle$. For exponential families $\psi$ is the log-partition function, $\eta$ the mean parameter and $D$ relative entropy.
needs: statistical-manifold legendre-transform
Generalised Pythagorean theorem | thm | maximum-likelihood-estimator
In a dually flat manifold with canonical divergence $D(p,r)=D(p,q)+D(q,r)$ iff $\langle\theta_q-\theta_r,\eta_p-\eta_q\rangle=0$, i.e. the $\eta$-straight segment from $p$ to $q$ is orthogonal at $q$ to the $\theta$-straight segment from $q$ to $r$ (Csiszár, Amari–Nagaoka). So the point $q$ of a $\theta$-affine submanifold nearest to $p$, minimising $D(p,\cdot)$, is an orthogonal projection. For exponential families this is maximum likelihood estimation.
needs: dually-flat-manifold
Natural gradient | algo | theory-deep-learning stochastic-gradient-descent
For a function $L$ on a statistical model the vector $I(\theta)^{-1}\nabla_\theta L$, the gradient for the Fisher metric; the iteration is $\theta_{t+1}=\theta_t-\epsilon I(\theta_t)^{-1}\nabla L(\theta_t)$ (Amari 1998). It is the direction of steepest descent for steps of fixed small relative entropy and to first order in $\epsilon$ independent of the parametrisation. For log-likelihood it is Fisher scoring, which for the natural parameters of an exponential family is Newton's method.
needs: fisher-information gradient-descent riemannian-metric
Cramér–Rao inequality | thm | mathematical-statistics
Let $T$ be a statistic with values in $\mathbb R^k$ and finite variance on a regular model, with $\psi(\theta)=\mathbb E_\theta T$ differentiable under the integral sign. Then $\operatorname{Cov}_\theta T\ge J\,I(\theta)^{-1}J^T$ in the order of symmetric matrices, $J=D\psi$, $I$ the Fisher information. For unbiased estimators of $\theta$ it is $I(\theta)^{-1}$, or $\frac1nI(\theta)^{-1}$ for $n$ independent observations. Equality for all $\theta$ forces an exponential family with $T$ as sufficient statistic, up to an affine map.
needs: regular-statistical-model fisher-information

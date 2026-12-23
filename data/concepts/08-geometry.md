## projective-geometry
Euclid's axioms | def | formal-verification
Five postulates on points, lines and circles. The fifth, equivalent to the uniqueness of parallels, is independent of the others, shown by hyperbolic geometry. Hilbert gave a complete system in 1899; Tarski's first-order version is complete and decidable.
Cross-ratio | def | complex-analysis
$(a,b;c,d)=\frac{(a-c)(b-d)}{(a-d)(b-c)}$ for four points on a line. It is the only invariant of four distinct points under $PGL_2$. On $\mathbb P^1(\mathbb C)$ it is real iff the points lie on a circle or line.
Desargues's theorem | thm | noncommutative-rings
If two triangles are in perspective from a point, corresponding sides meet in collinear points. It holds in projective spaces of dimension $\ge3$ automatically, and in a projective plane iff the plane comes from a division ring.
Pythagorean theorem | thm | elementary-number-theory
$a^2+b^2=c^2$ in a right triangle of the Euclidean plane; equivalently the length is given by an inner product. Integral solutions are, up to exchanging $a$ and $b$, integral multiples of $(m^2-n^2,2mn,m^2+n^2)$.

## smooth-manifolds
Tangent bundle | def | fiber-bundles
$TM=\bigsqcup_pT_pM$, where $T_pM$ is the space of derivations of germs of functions at $p$. Its sections are vector fields, which form a Lie algebra under $[X,Y]=XY-YX$. $TS^n$ is trivial only for $n=1,3,7$, and $n=0$.
Differential form | def | algebraic-topology
A section of $\Lambda^kT^*M$. The exterior derivative is the unique operator $d$ with $d^2=0$, extending the differential of functions, and $d(\alpha\wedge\beta)=d\alpha\wedge\beta+(-1)^{|\alpha|}\alpha\wedge d\beta$.
Stokes's theorem | thm | real-analysis
$\int_Md\omega=\int_{\partial M}\omega$ for a compactly supported $(n-1)$-form on an oriented $n$-manifold with boundary. The theorems of Gauss and Green and the fundamental theorem of calculus are special cases.
De Rham theorem | thm | sheaf-theory
Integration induces $H^k_{dR}(M)\cong H^k(M;\mathbb R)$, an isomorphism of rings. The sheaf-theoretic proof uses that $0\to\mathbb R\to\Omega^0\to\Omega^1\to\cdots$ is an acyclic resolution.
Lie derivative | def | dynamical-systems
$\mathcal L_XT=\frac d{dt}\big|_0\varphi_t^*T$ for the flow $\varphi_t$ of $X$. On forms $\mathcal L_X=d\iota_X+\iota_Xd$ (Cartan). On vector fields $\mathcal L_XY=[X,Y]$, which vanishes iff the flows commute.
Frobenius theorem | thm | foliations
A subbundle of $TM$ is tangent to a foliation iff its sections are closed under the Lie bracket. For $\ker\alpha$ the condition is $\alpha\wedge d\alpha=0$.
Lie groupoid | def | poisson-geometry noncommutative-geometry
A groupoid with manifolds of objects and arrows and submersive source and target. Groups, group actions, foliations and equivalence relations give examples. Its infinitesimal object is a Lie algebroid.
Lie algebroid | def | poisson-geometry
A vector bundle $A\to M$ with a Lie bracket on sections and a map $\rho:A\to TM$ with $[a,fb]=f[a,b]+(\rho(a)f)b$. Not all integrate to Lie groupoids; the obstruction is discreteness of monodromy groups (Crainic–Fernandes).

## curves-surfaces
Gauss curvature | def | riemannian-geometry
$K=\kappa_1\kappa_2=\det(\mathrm{II})/\det(\mathrm I)$. It is determined by the first fundamental form (Theorema Egregium): $K=\lim_{r\to0}\frac{3(2\pi r-L(r))}{\pi r^3}$ with $L(r)$ the length of a geodesic circle.
Gauss–Bonnet theorem | thm | characteristic-classes
$\int_MK\,dA+\int_{\partial M}\kappa_g\,ds=2\pi\chi(M)$ for a compact surface. For a geodesic triangle the angle sum is $\pi+\int K$. Chern generalised it to even dimensions with the Pfaffian of the curvature.
Frenet formulas | thm | ode
$T'=\kappa N$, $N'=-\kappa T+\tau B$, $B'=-\tau N$ for a unit speed curve in $\mathbb R^3$ with $\kappa>0$. Curvature and torsion determine it up to rigid motion. A closed curve has total curvature at least $2\pi$, and at least $4\pi$ if knotted (Fáry–Milnor).
Isoperimetric inequality | thm | convex-geometry calculus-of-variations
$4\pi A\le L^2$ for a closed plane curve, with equality only for circles. In $\mathbb R^n$, $|\partial E|\ge n\omega_n^{1/n}|E|^{(n-1)/n}$, equivalent to the Sobolev inequality for $p=1$. Quantitative versions control the distance to a ball.

## riemannian-geometry
Levi-Civita connection | def |
The unique connection on $TM$ with $\nabla g=0$ and $\nabla_XY-\nabla_YX=[X,Y]$. In coordinates $\Gamma^k_{ij}=\frac12g^{kl}(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij})$. It defines parallel transport.
Geodesic | def | calculus-of-variations
A curve with $\nabla_{\dot\gamma}\dot\gamma=0$, locally the shortest connection. $M$ is complete as a metric space iff geodesics extend for all time (Hopf–Rinow), and then any two points are joined by a shortest one.
Riemann curvature tensor | def |
$R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$. It vanishes iff $M$ is locally Euclidean. It has $\frac{n^2(n^2-1)}{12}$ independent components, and it is determined by sectional curvatures.
Ricci curvature | def | optimal-transport
$\mathrm{Ric}(X,Y)=\operatorname{tr}(Z\mapsto R(Z,X)Y)$. It controls volume growth: $\mathrm{Ric}\ge0$ implies that $\operatorname{vol}B_r/r^n$ is nonincreasing (Bishop–Gromov), and that a line splits off isometrically (Cheeger–Gromoll).
Sphere theorem | thm | ricci-flow
A complete simply connected manifold with sectional curvature in $(\frac14,1]$ is homeomorphic to a sphere (Berger, Klingenberg) and diffeomorphic to it (Brendle–Schoen). $\mathbb{CP}^n$ shows that $\frac14$ is optimal.
Nash embedding theorem | thm | pde
Every Riemannian manifold embeds isometrically and smoothly in some $\mathbb R^N$. In class $C^1$ any short embedding in codimension $\geq1$ can be approximated by isometric ones (Nash–Kuiper), so there are $C^1$ flat tori in $\mathbb R^3$.
Closed geodesic | def | morse-theory
Every closed Riemannian manifold has one (Lyusternik–Fet), and every metric on $S^2$ has infinitely many (Bangert, Franks). Whether every closed manifold has infinitely many is open; for $S^n$, $n\ge3$, a proof was announced in October 2026 (OpenAI, without a Lean formalisation, not yet refereed).
Hopf conjecture | conj | characteristic-classes
A closed even-dimensional manifold of positive sectional curvature has positive Euler characteristic; and $S^2\times S^2$ has no metric of positive sectional curvature. Counterexamples to both were given in 2026 preprints: a metric on $S^2\times S^2$ by Brendle and Hung, with a further construction by Li and Petersen, and one on $S^3\times S^3$, where $\chi=0$, by Guo, Fang and Lu (found by an AI system, not yet refereed).
Bonnet–Myers theorem | thm |
A complete $n$-manifold with $\mathrm{Ric}\ge(n-1)k>0$ has diameter at most $\pi/\sqrt k$, hence is compact with finite fundamental group. Equality holds only for the round sphere (Cheng).

## symmetric-spaces
Margulis superrigidity | thm | homogeneous-dynamics
For an irreducible lattice $\Gamma$ in a semisimple Lie group of real rank $\ge2$, homomorphisms to a noncompact simple group over a local field with unbounded, Zariski dense image extend to the ambient group. Consequently $\Gamma$ is arithmetic.
Siegel upper half-space | def | abelian-varieties
Symmetric complex $g\times g$ matrices with positive definite imaginary part, $Sp_{2g}(\mathbb R)/U(g)$. The quotient by $Sp_{2g}(\mathbb Z)$ parametrises principally polarised abelian varieties of dimension $g$.

## hyperbolic-geometry
Hyperbolic plane | def | complex-analysis
$\mathbb H=\{\operatorname{Im}z>0\}$ with $ds^2=\frac{dx^2+dy^2}{y^2}$, complete and of curvature $-1$. Orientation-preserving isometries are $PSL_2(\mathbb R)$. Geodesics are half-circles and lines orthogonal to the real axis. Area of discs grows exponentially.
Mostow rigidity theorem | thm | lie-groups
An isomorphism of fundamental groups of finite-volume complete hyperbolic $n$-manifolds, $n\ge3$, is induced by a unique isometry (Mostow, Prasad). Volume is thus a topological invariant.
Kleinian group | def | complex-dynamics
A discrete subgroup of $PSL_2(\mathbb C)=\mathrm{Isom}^+(\mathbb H^3)$. Its limit set in $\mathbb P^1(\mathbb C)$ is the closure of the orbit accumulation points; if finitely generated it is null or everything (Ahlfors's conjecture, a consequence of tameness).
Fuchsian group | def | modular-forms
A discrete subgroup of $PSL_2(\mathbb R)$. Triangle groups, $SL_2(\mathbb Z)/\pm1$ and surface groups are examples. The quotient has area $2\pi(2g-2+\sum(1-1/e_i)+s)$, and at least $\pi/21$.
Hyperbolic volume | def | algebraic-k-theory
Volumes of finite-volume hyperbolic 3-manifolds form a well-ordered closed set of order type $\omega^\omega$ (Jørgensen–Thurston); the least for closed orientable ones is that of the Weeks manifold, $0.9427\ldots$. Ideal tetrahedra have volume given by the Bloch–Wigner dilogarithm.

## metric-geometry
CAT(0) space | def | geometric-group-theory
A geodesic space whose triangles are at least as thin as their comparison triangles in $\mathbb R^2$. Geodesics are unique, the space is contractible, and a finite group of isometries of a complete one has a fixed point. Trees, Hadamard manifolds and Euclidean buildings are examples.
Gromov–Hausdorff distance | def |
$d_{GH}(X,Y)$, the infimum of Hausdorff distances under isometric embeddings in a common space. It is a metric on isometry classes of compact metric spaces. A family of uniformly bounded diameter is precompact iff $\varepsilon$-nets have uniformly bounded size.
Alexandrov space | def |
A complete length space with curvature bounded below in the sense of triangle comparison. Finite-dimensional ones have integer dimension and are manifolds on an open dense subset. A noncollapsing sequence with fixed bounds is eventually homeomorphic to its limit (Perelman).

## complex-geometry
Kodaira embedding theorem | thm | coherent-sheaves
A compact complex manifold with a positive line bundle embeds in projective space. Equivalently, a compact Kähler manifold whose Kähler class is rational is projective.
Almost complex structure | def |
$J\in\mathrm{End}(TM)$ with $J^2=-1$. It comes from complex coordinates iff $[JX,JY]=[X,Y]+J[JX,Y]+J[X,JY]$ (Newlander–Nirenberg). Among spheres only $S^2$ and $S^6$ have one; $S^2$ is complex, for $S^6$ a complex structure was announced in 2026 (Alpöge, using Claude; written proof by Engel, preprint).
Hopf manifold | def |
$(\mathbb C^n\setminus0)/\langle z\mapsto2z\rangle$, diffeomorphic to $S^1\times S^{2n-1}$. For $n\ge2$ its second Betti number is 0, so it is a compact complex manifold that is not Kähler.
Kobayashi hyperbolicity | def | value-distribution
$X$ is hyperbolic if the largest pseudodistance making all holomorphic maps from the disc contracting is a distance. A compact $X$ is hyperbolic iff there is no nonconstant holomorphic map $\mathbb C\to X$ (Brody). General hypersurfaces of large degree are (Brotbek, Siu).

## kahler-geometry
Calabi–Yau theorem | thm | elliptic-pde
On a compact Kähler manifold with form $\omega$ and a volume form $e^F\omega^n$ of the same total mass there is a unique Kähler form $\omega+i\partial\bar\partial\varphi$ with this volume form. The equation is of complex Monge–Ampère type; Yau solved it by a priori estimates.
Fubini–Study metric | def | quantum-mechanics
The $U(n+1)$-invariant Kähler metric on $\mathbb P^n(\mathbb C)$, $\omega=\frac i{2\pi}\partial\bar\partial\log|z|^2$. Submanifolds inherit it, with volume the degree up to a factor (Wirtinger).

## symplectic-geometry
Darboux's theorem | thm |
Near each point of a symplectic manifold there are coordinates with $\omega=\sum dp_i\wedge dq_i$. More generally, cohomologous symplectic forms on a compact manifold joined by a path of such forms are isotopic (Moser).
Moment map | def | invariant-theory
$\mu:M\to\mathfrak g^*$, equivariant with $d\langle\mu,X\rangle=\iota_{X_M}\omega$. For a torus on a compact connected $M$ the image is a convex polytope, the hull of the images of fixed points. $\mu^{-1}(0)/G$ is symplectic if the action on $\mu^{-1}(0)$ is free.
Gromov's non-squeezing theorem | thm | quantum-mechanics
If the ball $B^{2n}(r)$ embeds symplectically in $B^2(R)\times\mathbb R^{2n-2}$, then $r\le R$. Hence the group of symplectomorphisms is $C^0$-closed among diffeomorphisms (Eliashberg, Gromov).
Lagrangian submanifold | def | hamiltonian-systems
An $n$-dimensional submanifold of $M^{2n}$ on which $\omega$ vanishes. Its neighbourhood is symplectomorphic to one of the zero section in $T^*L$ (Weinstein). Graphs of closed 1-forms and of symplectomorphisms are examples.
Arnold conjecture | thm | floer-homology
A nondegenerate Hamiltonian diffeomorphism of a closed symplectic manifold has at least $\sum_ib_i(M;k)$ fixed points: for $k=\mathbb Q$ by Fukaya–Ono, Liu–Tian, for finite fields by Abouzaid–Blumberg, Bai–Xu. The bound by the least number of critical points of a Morse function is not known; counterexamples were announced in October 2026 (OpenAI, this case without a Lean formalisation, not yet refereed).
Symplectic capacity | def | convex-geometry
A monotone conformal invariant with $c(B^{2n}(1))=c(B^2(1)\times\mathbb R^{2n-2})=\pi$. Viterbo's conjecture $c(K)^n\le n!\operatorname{vol}(K)$ for convex bodies was disproved in 2024 by Haim-Kislev and Ostrover.

## contact-geometry
Reeb vector field | def | dynamical-systems
For a contact form $\alpha$, the field with $\alpha(R)=1$, $\iota_Rd\alpha=0$. On the unit cotangent bundle it generates the geodesic flow. On closed 3-manifolds it has at least two closed orbits (Cristofaro-Gardiner–Hutchings).

## poisson-geometry
Kontsevich's formality theorem | thm | quantization hochschild-homology
The DG Lie algebra of polydifferential operators on a manifold is $L_\infty$-quasi-isomorphic to that of polyvector fields. Hence each Poisson structure has a star product, canonical up to gauge. On $\mathbb R^d$ there is an explicit formula by sums over graphs.

## gauge-theory
Connection on a principal bundle | def | cartan-geometry
A $\mathfrak g$-valued 1-form on $P$, equivariant and reproducing generators of the action. Its curvature $F=dA+\frac12[A,A]$ satisfies $d_AF=0$. Holonomy around loops lies in $G$; flat connections correspond to representations of $\pi_1$.
Instanton | def | four-manifolds
A connection on a bundle over a 4-manifold with $*F_A=-F_A$. For $SU(2)$ and charge $k$ on $S^4$ they form an $(8k-3)$-dimensional space, described by matrices (Atiyah–Drinfeld–Hitchin–Manin). Such connections are absolute minima of the Yang–Mills energy.
Chern–Simons functional | def | tqft floer-homology
$\frac k{4\pi}\int_M\operatorname{tr}(A\wedge dA+\frac23A^3)$ for a connection on a 3-manifold; well defined modulo $2\pi k$ for $SU(n)$. Critical points are flat connections. Its gradient flow lines are instantons on $M\times\mathbb R$.

## index-theory
Dirac operator | def | spin-geometry
$D=\sum e_i\cdot\nabla_{e_i}$ on sections of a Clifford bundle, first-order, elliptic and self-adjoint, with $D^2$ a Laplacian plus curvature. $d+d^*$ and $\sqrt2(\bar\partial+\bar\partial^*)$ on Kähler manifolds are examples.
Atiyah–Singer index theorem | thm | algebraic-topology
For an elliptic operator $D$ on a closed manifold, $\dim\ker D-\dim\operatorname{coker}D=\int_{T^*M}\mathrm{ch}(\sigma(D))\,\mathrm{td}(TM\otimes\mathbb C)$ up to sign. Proofs use cobordism, K-theory or the heat kernel.
Fredholm operator | def | operator-theory
A bounded operator with finite-dimensional kernel and cokernel; equivalently invertible modulo compact operators (Atkinson). The index is a bijection between path components and $\mathbb Z$ on a separable infinite-dimensional Hilbert space. The space of all represents $K^0$ (Atiyah–Jänich).

## spin-geometry
Positive scalar curvature | def | surgery-theory
Tori have no such metric (Schoen–Yau, Gromov–Lawson). Existence is preserved by surgeries in codimension $\ge3$. Closed orientable 3-manifolds with such a metric are connected sums of spherical space forms and copies of $S^2\times S^1$.

## geometric-analysis
Yamabe problem | thm | elliptic-pde
Every conformal class on a closed manifold of dimension $n\ge3$ contains a metric of constant scalar curvature, found by minimising a functional with critical Sobolev exponent $\frac{2n}{n-2}$. If $M$ is not conformal to the round sphere, the set of solutions is compact for $n\le24$ (Khuri–Marques–Schoen); for $n\ge25$ this fails in general (Brendle, Brendle–Marques).
Harmonic map | def | calculus-of-variations
A critical point of $\int_M|df|^2$. Maps from surfaces bubble off spheres in the limit (Sacks–Uhlenbeck). Weakly harmonic maps from surfaces are smooth (Hélein); minimising ones in general are smooth outside codimension 3 (Schoen–Uhlenbeck).

## ricci-flow
Perelman's entropy | def | statistical-mechanics
$\mathcal W(g,f,\tau)=\int[\tau(R+|\nabla f|^2)+f-n](4\pi\tau)^{-n/2}e^{-f}dV$ is nondecreasing under Ricci flow with $f$ evolving by the conjugate heat equation. Hence there is no local collapsing at finite singular times.
Mean curvature flow | def | minimal-surfaces
$\partial_tx=\vec H$, the gradient flow of area. Closed embedded curves in the plane become convex and shrink to round points (Gage–Hamilton, Grayson). Generic initial surfaces have only spherical and cylindrical singularities (Colding–Minicozzi; Chodosh–Choi–Mantoulidis–Schulze and others).

## minimal-surfaces
Plateau's problem | thm |
Each rectifiable Jordan curve in $\mathbb R^3$ bounds a disc of least area (Douglas, Radó 1930–31), which is immersed (Osserman, Gulliver). For surfaces of arbitrary topology or in higher dimension one uses currents.
Willmore conjecture | thm |
$\int_\Sigma H^2dA\ge2\pi^2$ for each immersed torus in $\mathbb R^3$, $H$ the mean of the principal curvatures, with equality for the Clifford torus and its conformal images (Marques–Neves 2012). The proof is by min-max theory in $S^3$.

## geometric-measure-theory
Hausdorff measure | def | fractal-geometry
$\mathcal H^s(E)=\lim_{\delta\to0}\inf\sum(\operatorname{diam}U_i)^s$ over covers with $\operatorname{diam}U_i\le\delta$. For $s=n$ in $\mathbb R^n$ it is Lebesgue measure up to a constant. It is defined in every metric space.
Rectifiable set | def | harmonic-analysis
Covered up to $\mathcal H^m$-measure zero by countably many Lipschitz images of $\mathbb R^m$. For sets of finite measure equivalent to the existence almost everywhere of approximate tangent planes, or of density 1 (Preiss, Mattila).
Coarea formula | thm | measure-theory
$\int_{\mathbb R^n}g|\nabla f|dx=\int_{\mathbb R}\int_{f^{-1}(t)}g\,d\mathcal H^{n-1}dt$ for $f$ Lipschitz and $g\geq0$ measurable. It turns isoperimetric into Sobolev inequalities.

## fractal-geometry
Hausdorff dimension | def | metric-geometry
$\inf\{s:\mathcal H^s(E)=0\}$. It is invariant under bi-Lipschitz maps, is at least the topological dimension and at most the lower box dimension. The graph of Brownian motion in dimension 1 has dimension $3/2$.
Kakeya conjecture | conj | harmonic-analysis
A subset of $\mathbb R^n$ containing a unit segment in each direction has Hausdorff dimension $n$. Known for $n=2$ (Davies); for $n=3$ proved by Wang and Zahl (2025). A proof for all $n$ was announced in 2026 (OpenAI, with a Lean formalisation, not yet refereed). Over finite fields it is a theorem of Dvir.
Falconer's distance conjecture | conj | geometric-measure-theory
If $E\subset\mathbb R^d$, $d\ge2$, is compact with $\dim_HE>d/2$, then $\{|x-y|:x,y\in E\}$ has positive Lebesgue measure. In the plane $\dim_HE>5/4$ suffices (Guth–Iosevich–Ou–Wang). A proof for all $d$ was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
Iterated function system | def | probability-theory
Contractions $f_1,\dots,f_m$ of a complete metric space; there is a unique nonempty compact $K=\bigcup f_i(K)$. For similarities in $\mathbb R$ with algebraic parameters and no exact overlaps the dimension is $\min(1,s)$, $\sum r_i^s=1$ (Hochman).

## convex-geometry
Brunn–Minkowski inequality | thm | probability-theory
$|(1-t)A+tB|^{1/n}\ge(1-t)|A|^{1/n}+t|B|^{1/n}$ for nonempty compact $A,B\subset\mathbb R^n$. The functional form is due to Prékopa and Leindler. It implies that marginals of log-concave measures are log-concave.
Helly's theorem | thm | discrete-geometry
If finitely many convex sets in $\mathbb R^d$, at least $d+1$ of them, have the property that each $d+1$ intersect, then all intersect. Related are Carathéodory's theorem and Radon's lemma.
Mahler's conjecture | conj | functional-analysis
$|K||K^\circ|\ge4^n/n!$ for centrally symmetric convex bodies, with equality for cubes. Known for $n\le3$ (Mahler; Iriyeh–Shibata), and up to a factor $c^n$ in general (Bourgain–Milman). A proof for all $n$ was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed).
John's ellipsoid | thm | banach-space-geometry
Each convex body contains a unique ellipsoid of maximal volume. If it is the unit ball, then $K\subset nB$, and $K\subset\sqrt nB$ for symmetric $K$. Hence $n$-dimensional normed spaces are within distance $\sqrt n$ of Euclidean space.

## discrete-geometry
Sphere packing problem | thm | modular-forms
Find the greatest density of a packing of equal balls in $\mathbb R^n$. Solved for $n=1,2,3,8,24$. In high dimensions the best lower bounds are of the form $cn^2 2^{-n}$ (Klartag 2025), and the best upper bound is $2^{-(0.599\ldots+o(1))n}$ (Kabatiansky–Levenshtein).
Kissing number | def | coding-theory
The greatest number of unit balls touching a given one: $2,6,12,24,240,196560$ in dimensions $1,2,3,4,8,24$. In other dimensions only bounds are known. Musin solved dimension 4 in 2003.
Crystallographic group | def | group-theory
A discrete cocompact group of isometries of $\mathbb R^n$. It contains $\mathbb Z^n$ as translations with finite index (Bieberbach). There are 17 types for $n=2$; 230 for $n=3$ and 4894 for $n=4$ if mirror images are distinguished, otherwise 219 and 4783.
Erdős distinct distances problem | thm | incidence-geometry
$n$ points in the plane determine at least $cn/\log n$ distances (Guth–Katz 2010). The square grid has about $n/\sqrt{\log n}$. In dimension $d\ge3$ the order $n^{2/d}$ is conjectured; a proof was announced in October 2026 (OpenAI, without a Lean formalisation, not yet refereed). The related bound for unit distances is $O(n^{4/3})$.
Hadwiger–Nelson problem | conj | graph-theory
The least number of colours for the plane such that points at distance 1 differ. It is at least 5 (de Grey 2018) and at most 7; the lower bound 6 was announced in October 2026 (OpenAI, with a Lean formalisation, not yet refereed). The answer may depend on the axioms of set theory.

## integral-geometry
Radon transform | def | inverse-problems
$Rf(\theta,s)=\int_{x\cdot\theta=s}f$. The Fourier transform of $Rf(\theta,\cdot)$ is the restriction of $\hat f$ to the line in direction $\theta$, so $f$ is recovered. In odd dimensions the inversion is local.
Crofton's formula | thm | probability-theory
The length of a plane curve is $\frac12\iint n(\ell)\,dp\,d\theta$, $n(\ell)$ the number of intersections with the line $\ell$ at distance $p$ and direction $\theta$. A needle of length $\ell\le d$ dropped on lines at distance $d$ crosses one with probability $\frac{2\ell}{\pi d}$ (Buffon).

## lorentzian-geometry
Minkowski space | def | general-relativity
$\mathbb R^{n+1}$ with $-dt^2+dx_1^2+\cdots+dx_n^2$. Its isometries form the Poincaré group. Maps preserving causality in both directions are compositions of Poincaré transformations and dilations for $n\ge2$ (Alexandrov, Zeeman).
Penrose singularity theorem | thm | general-relativity
A globally hyperbolic spacetime with noncompact Cauchy surface, $\mathrm{Ric}(k,k)\ge0$ for null $k$ and a closed trapped surface is null geodesically incomplete (1965).

## foliations
Reeb foliation | def |
A foliation of $S^1\times D^2$ by the boundary torus and planes spiralling towards it. Two copies give a foliation of $S^3$. It is smooth, but $S^3$ has no real analytic codimension-one foliation (Haefliger).

## noncommutative-geometry
Noncommutative torus | def | operator-algebras
The universal C*-algebra $A_\theta$ of unitaries with $VU=e^{2\pi i\theta}UV$. For irrational $\theta$ it is simple with a unique trace, and $A_\theta\cong A_{\theta'}$ iff $\theta'\equiv\pm\theta\pmod1$. Morita equivalence corresponds to the action of $GL_2(\mathbb Z)$ on $\theta$ (Rieffel).
Spectral triple | def | index-theory
An algebra $\mathcal A$ on a Hilbert space with a self-adjoint $D$ of compact resolvent and bounded commutators $[D,a]$. For $(C^\infty(M),L^2(S),D)$ on a closed spin manifold it recovers dimension, metric and the manifold (Connes).

## spectral-geometry
Laplace–Beltrami operator | def | geometric-analysis
$\Delta f=\operatorname{div}\nabla f$ on a Riemannian manifold. On a closed manifold $-\Delta$ has eigenvalues $0=\lambda_0<\lambda_1\le\cdots\to\infty$ and smooth eigenfunctions forming an orthonormal basis of $L^2$. On $S^n$ they are $k(k+n-1)$.
Weyl's law | thm | microlocal-analysis
$N(\lambda)=\frac{\omega_n\operatorname{vol}(M)}{(2\pi)^n}\lambda^{n/2}+O(\lambda^{(n-1)/2})$ for the number of Laplace eigenvalues $\le\lambda$. The error is optimal for spheres and $o$ of this order if the periodic geodesics have measure zero (Duistermaat–Guillemin).
Isospectral manifolds | def | finite-groups
Manifolds with the same Laplace spectrum that are not isometric. Sunada constructs them from subgroups $H_1,H_2$ of a finite group with equal permutation characters. Plane domains with piecewise smooth boundary exist (Gordon–Webb–Wolpert); for smooth boundary it is open.

## special-holonomy
Holonomy group | def | lie-groups
The group of parallel transports around loops at a point. Berger listed the possible groups for irreducible simply connected nonsymmetric Riemannian manifolds. The holonomy algebra is generated by curvature (Ambrose–Singer).
Hyperkähler manifold | def | algebraic-surfaces
A Riemannian manifold with holonomy in $Sp(n)$: parallel complex structures $I,J,K$ with the quaternion relations. It is Ricci-flat and holomorphic symplectic. Compact examples are K3 surfaces, their Hilbert schemes of points, generalised Kummer varieties and two sporadic types of O'Grady.

## cartan-geometry
Conformal geometry | def | complex-analysis
Studies metrics up to $g\sim e^{2f}g$. In dimension $\ge4$ local flatness is equivalent to vanishing Weyl tensor, in dimension 3 to vanishing Cotton tensor; surfaces are locally flat. For $n\ge3$ local conformal maps of $\mathbb R^n$ are Möbius transformations (Liouville).

## information-geometry
Fisher information | def | mathematical-statistics
$I(\theta)_{ij}=E_\theta[\partial_i\log p_\theta\,\partial_j\log p_\theta]$. An unbiased estimator has covariance at least $I(\theta)^{-1}$ (Cramér–Rao). For normal laws on $\mathbb R$ the metric is hyperbolic.

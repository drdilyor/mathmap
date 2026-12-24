# geom | Geometry | #17c6bd

## projective-geometry | Classical & projective geometry | 2 | 51
near: algebraic-varieties linear-algebra finite-geometry curves-surfaces
pre: linear-algebra
thm: Fundamental theorem of projective geometry; Desargues's and Pappus's theorems; Pascal's theorem; Hilbert's Grundlagen
Studies incidence geometry axiomatically and through coordinates. Projective space $\mathbb P(V)$ is the set of lines in a vector space $V$; its collineations for $\dim V\ge3$ are induced by semilinear maps. A projective plane is coordinatised by a division ring iff Desargues's theorem holds, and by a field iff Pappus's does. In Klein's Erlangen programme a geometry is a homogeneous space $G/H$: Euclidean, affine and hyperbolic geometry arise from subgroups of projective groups.

## smooth-manifolds | Smooth manifolds | 3 | 58A, 57R
near: riemannian-geometry differential-topology lie-groups curves-surfaces sub-riemannian-geometry
pre: real-analysis general-topology linear-algebra
thm: Stokes's theorem; De Rham's theorem; Frobenius theorem; Whitney embedding theorem
Spaces locally modelled on $\mathbb R^n$ with smooth transition maps, on which calculus is defined without coordinates. The basic objects are the tangent bundle, vector fields, differential forms and the exterior derivative, with $\int_Md\omega=\int_{\partial M}\omega$. The cohomology of the complex $(\Omega^*(M),d)$ is isomorphic to singular cohomology with real coefficients. A distribution is tangent to a foliation iff it is closed under Lie brackets.

## curves-surfaces | Curves & surfaces | 2 | 53A
near: riemannian-geometry smooth-manifolds minimal-surfaces ricci-flow
pre: real-analysis linear-algebra
thm: Gauss's Theorema Egregium; Gauss–Bonnet theorem; Bonnet's fundamental theorem; Four-vertex theorem
Differential geometry in $\mathbb R^3$. A surface is described by its first and second fundamental forms, subject to the Gauss–Codazzi equations, and is determined by them up to rigid motion. The Gauss curvature $K=\kappa_1\kappa_2$ depends only on the first fundamental form, so it is invariant under isometric bending. For a closed oriented surface $\int_SK\,dA=2\pi\chi(S)$. By Hilbert's theorem no complete regular surface of constant negative curvature is isometrically immersed in $\mathbb R^3$.

## riemannian-geometry | Riemannian geometry | 3 | 53B, 53C
near: smooth-manifolds geometric-analysis metric-geometry curves-surfaces lorentzian-geometry
pre: smooth-manifolds
thm: Hopf–Rinow theorem; Bonnet–Myers theorem; Cartan–Hadamard theorem; Differentiable sphere theorem; Nash embedding theorem
Studies manifolds with a smoothly varying inner product $g$ on tangent spaces. It determines lengths, geodesics, a unique torsion-free metric connection and the curvature tensor. Comparison theorems link curvature to topology: complete with $\mathrm{Ric}\ge(n-1)k>0$ implies compact with finite $\pi_1$; complete, simply connected with $K\le0$ implies diffeomorphic to $\mathbb R^n$. A closed simply connected manifold with pointwise strictly $\frac14$-pinched positive curvature is diffeomorphic to a sphere (Brendle–Schoen).

## symmetric-spaces | Symmetric spaces | 2 | 53C35
near: lie-groups riemannian-geometry homogeneous-dynamics special-holonomy
pre: riemannian-geometry lie-groups lie-algebras
thm: Cartan's classification; Margulis superrigidity and arithmeticity; Harish-Chandra embedding
Riemannian manifolds in which each point is an isolated fixed point of an involutive isometry. Simply connected ones are products of a Euclidean space and irreducible quotients $G/K$, classified by Cartan through real simple Lie algebras. Duality exchanges compact and noncompact types, e.g. $S^n$ and $H^n$. Irreducible lattices in semisimple groups of real rank at least 2 are arithmetic (Margulis), and their finite-dimensional representations essentially extend to the ambient group. Hermitian symmetric spaces are the universal covers of Shimura varieties.

## hyperbolic-geometry | Hyperbolic geometry & Kleinian groups | 3 | 51M10, 30F40, 57K32
near: low-dimensional-topology teichmuller-theory symmetric-spaces riemann-surfaces
pre: riemannian-geometry
thm: Mostow rigidity; Thurston's Dehn surgery theorem; Ending lamination theorem; Tameness theorem; Jørgensen–Thurston theorem
Geometry of the space $\mathbb H^n$ of constant curvature $-1$, in which the angle sum of a triangle is $\pi-\mathrm{area}$. Hyperbolic manifolds are quotients $\mathbb H^n/\Gamma$ by discrete torsion-free groups. For $n\ge3$ a finite-volume one is determined up to isometry by its fundamental group, whereas closed surfaces of genus $g$ have a $(6g-6)$-dimensional space of hyperbolic structures. Infinite-volume 3-manifolds with finitely generated $\pi_1$ are classified by topology and end invariants (Brock–Canary–Minsky).

## metric-geometry | Metric geometry | 2 | 51K, 53C23
near: riemannian-geometry geometric-group-theory convex-geometry coarse-geometry
pre: general-topology riemannian-geometry
thm: Gromov's compactness theorem; Reshetnyak gluing theorem; Perelman's stability theorem; Toponogov's theorem
Studies length spaces without smooth structure. Curvature bounds are defined by comparing geodesic triangles with triangles in a model plane: CAT($\kappa$) spaces satisfy an upper bound, Alexandrov spaces a lower one. Riemannian manifolds of dimension $n$ with $\mathrm{Ric}\ge-(n-1)$ and bounded diameter form a precompact set in the Gromov–Hausdorff distance. Limits under lower Ricci bounds have a regularity theory (Cheeger–Colding). A complete CAT(0) space is contractible, with unique geodesics.

## complex-geometry | Complex geometry | 3 | 32Q, 53C55
near: kahler-geometry several-complex-variables riemann-surfaces hodge-theory
pre: smooth-manifolds complex-analysis sheaf-theory
thm: Kodaira embedding theorem; Newlander–Nirenberg theorem; Hirzebruch–Riemann–Roch theorem; Siu–Yau (Frankel conjecture)
Studies manifolds with holomorphic transition maps and holomorphic bundles on them. An almost complex structure $J$ comes from a complex structure iff its Nijenhuis tensor vanishes. A compact complex manifold is projective iff it has a positive line bundle (Kodaira). Compact complex manifolds carry only constant holomorphic functions, so sheaf cohomology is the main tool. In 2026 a construction of a complex structure on $S^6$ was announced (Alpöge, using Claude, with a Lean formalisation), followed by a self-contained written proof by Engel (preprint).

## kahler-geometry | Kähler geometry | 2 | 53C55, 32Q15
near: complex-geometry symplectic-geometry hodge-theory geometric-analysis special-holonomy
pre: complex-geometry riemannian-geometry
thm: Calabi–Yau theorem; Aubin–Yau theorem; Hard Lefschetz theorem; $\partial\bar\partial$-lemma
A Kähler manifold carries compatible complex, Riemannian and symplectic structures; equivalently its Hermitian form $\omega$ is closed, or $J$ is parallel. Submanifolds of $\mathbb P^n(\mathbb C)$ are examples. Yau proved Calabi's conjecture: on a compact Kähler manifold each form representing $2\pi c_1(X)$ is the Ricci form of a unique Kähler metric in each Kähler class. In particular $c_1(X)=0$ implies a Ricci-flat metric. For $c_1>0$ the existence of Kähler–Einstein metrics is equivalent to K-polystability.

## symplectic-geometry | Symplectic geometry & topology | 3 | 53D
near: contact-geometry poisson-geometry floer-homology hamiltonian-systems kahler-geometry
pre: smooth-manifolds
thm: Darboux's theorem; Gromov's non-squeezing theorem; Marsden–Weinstein reduction; Atiyah–Guillemin–Sternberg convexity
Studies manifolds with a closed nondegenerate 2-form $\omega$, such as cotangent bundles with $\sum dp_i\wedge dq_i$. There are no local invariants. Global rigidity was discovered by Gromov using pseudoholomorphic curves: a ball $B^{2n}(r)$ embeds symplectically in $B^2(R)\times\mathbb R^{2n-2}$ only if $r\le R$. The moment map image of a Hamiltonian torus action on a compact connected manifold is a convex polytope. Lagrangian submanifolds and their intersections are organised by the Fukaya category.

## contact-geometry | Contact geometry | 1 | 53D10
near: symplectic-geometry low-dimensional-topology sub-riemannian-geometry smooth-manifolds
pre: symplectic-geometry
thm: Gray's stability theorem; Giroux correspondence; Eliashberg's classification of overtwisted structures; Weinstein conjecture in dimension 3 (Taubes)
Odd-dimensional counterpart of symplectic geometry: a contact structure on $M^{2n+1}$ is a hyperplane field $\xi=\ker\alpha$ with $\alpha\wedge(d\alpha)^n\ne0$, i.e. maximally non-integrable. Every closed oriented 3-manifold admits one (Martinet). Overtwisted structures are classified by homotopy data, tight ones are rigid. On closed 3-manifolds contact structures up to isotopy correspond to open book decompositions up to positive stabilisation. Taubes proved that each Reeb vector field on a closed 3-manifold has a closed orbit.

## poisson-geometry | Poisson geometry | 1 | 53D17
near: symplectic-geometry quantization foliations lie-algebras
pre: symplectic-geometry
thm: Weinstein's splitting theorem; Kontsevich formality theorem; Crainic–Fernandes integrability theorem; Conn's linearisation theorem
A Poisson structure is a Lie bracket on $C^\infty(M)$ that is a derivation in each argument, given by a bivector $\pi$ with $[\pi,\pi]=0$. The manifold decomposes into symplectic leaves of varying dimension; on the dual $\mathfrak g^*$ of a Lie algebra these are coadjoint orbits. The cotangent bundle becomes a Lie algebroid, and Crainic and Fernandes determined when it integrates to a symplectic groupoid. Kontsevich proved that every Poisson manifold has a deformation quantisation.

## gauge-theory | Gauge theory | 3 | 53C07, 58E15, 81T13
near: four-manifolds fiber-bundles geometric-analysis vector-bundles-moduli
pre: fiber-bundles riemannian-geometry
thm: Donaldson's theorem; Uhlenbeck's compactness theorem; Atiyah–Drinfeld–Hitchin–Manin construction; Taubes's SW = Gr
Studies connections $A$ on principal bundles modulo automorphisms, through equations on the curvature $F_A$. Yang–Mills connections are critical points of $\int|F_A|^2$; in dimension 4 those with $F_A=\pm{*F_A}$ are absolute minima. Moduli spaces of anti-self-dual connections give Donaldson invariants of smooth 4-manifolds. The Seiberg–Witten equations, with abelian gauge group and compact moduli spaces, yield mostly equivalent information with simpler analysis. For symplectic 4-manifolds their invariants count pseudoholomorphic curves (Taubes).

## index-theory | Index theory | 2 | 58J20, 19K56
near: elliptic-pde topological-k-theory characteristic-classes noncommutative-geometry spin-geometry
pre: elliptic-pde characteristic-classes topological-k-theory
thm: Atiyah–Singer index theorem; Atiyah–Patodi–Singer theorem; Families index theorem; Lefschetz fixed point formula (Atiyah–Bott)
An elliptic operator $D$ on a closed manifold has finite-dimensional kernel and cokernel, and $\operatorname{ind}D=\dim\ker D-\dim\operatorname{coker}D$ is invariant under deformation. Atiyah and Singer computed it topologically; for the Dirac operator on a spin manifold twisted by $E$ it is $\int_M\hat A(M)\operatorname{ch}(E)$. Gauss–Bonnet–Chern, the signature theorem and Hirzebruch–Riemann–Roch are special cases. On manifolds with boundary there is a correction by the spectral $\eta$-invariant.

## spin-geometry | Spin geometry | 1 | 53C27, 15A66
near: index-theory riemannian-geometry special-holonomy
pre: riemannian-geometry characteristic-classes
thm: Lichnerowicz's theorem; Gromov–Lawson–Stolz theorem; Witten's proof of the positive mass theorem
Studies manifolds whose frame bundle lifts to the double cover $\mathrm{Spin}(n)\to SO(n)$; an oriented manifold admits a lift iff $w_2(M)=0$. Clifford algebras yield spinor bundles and the Dirac operator, with $D^2=\nabla^*\nabla+\frac{\mathrm{scal}}4$. Thus on a closed spin manifold with positive scalar curvature the index of $D$ vanishes, so $\hat A(M)=0$. A simply connected closed manifold of dimension $\ge5$ admits positive scalar curvature iff it is not spin or its $\alpha$-invariant vanishes.

## special-holonomy | Special holonomy | 1 | 53C29
near: kahler-geometry riemannian-geometry string-mathematics
pre: riemannian-geometry lie-groups
thm: Berger's classification; Joyce's compact $G_2$ and Spin(7) manifolds; Beauville–Bogomolov decomposition
The holonomy group of a Riemannian manifold consists of parallel transports around loops. For simply connected, irreducible, non-symmetric manifolds it is one of $SO(n)$, $U(m)$, $SU(m)$, $Sp(m)$, $Sp(m)Sp(1)$, $G_2$, $\mathrm{Spin}(7)$. Those with holonomy in $SU(m),Sp(m),G_2,\mathrm{Spin}(7)$ are Ricci-flat and carry parallel spinors. Compact examples with holonomy $G_2$ were first constructed by Joyce. Calibrated submanifolds, such as special Lagrangians, minimise volume in their homology class.

## geometric-analysis | Geometric analysis | 3 | 58J, 53C21
near: riemannian-geometry elliptic-pde ricci-flow minimal-surfaces spectral-geometry
pre: riemannian-geometry elliptic-pde
thm: Solution of the Yamabe problem; Positive mass theorem (Schoen–Yau); Eells–Sampson theorem; Li–Yau estimates
Uses partial differential equations to study geometric structures, and conversely. The Yamabe problem, whether each conformal class on a closed manifold contains a metric of constant scalar curvature, was solved by Trudinger, Aubin and Schoen, the last step using the positive mass theorem. A map from a closed manifold to one of nonpositive curvature is homotopic to a harmonic map. Bubbling, monotonicity formulas and compactness modulo singularities are recurring themes.

## ricci-flow | Ricci flow & geometric flows | 2 | 53E
near: geometric-analysis low-dimensional-topology parabolic-pde riemannian-geometry
pre: geometric-analysis parabolic-pde
thm: Perelman's no local collapsing and canonical neighbourhoods; Hamilton's theorem for positive Ricci curvature; Huisken's theorem; Grayson's theorem
Deforms a metric by $\partial_tg=-2\,\mathrm{Ric}(g)$, a weakly parabolic system that behaves like a nonlinear heat equation. A closed 3-manifold with positive Ricci curvature flows, after rescaling, to constant curvature. Perelman introduced monotone entropy functionals, classified singularity models and continued the flow through surgery, proving geometrisation. Mean curvature flow evolves hypersurfaces with normal velocity equal to mean curvature; closed convex ones shrink to round points, and in the plane all embedded closed curves do.

## minimal-surfaces | Minimal surfaces | 2 | 53A10, 49Q05
near: geometric-analysis geometric-measure-theory curves-surfaces calculus-of-variations
pre: riemannian-geometry elliptic-pde
thm: Douglas–Radó theorem; Bernstein's theorem; Marques–Neves (Willmore conjecture); Song's proof of Yau's conjecture
Critical points of area, characterised by vanishing mean curvature. Each Jordan curve of finite length in $\mathbb R^3$ bounds an area-minimising disc. An entire minimal graph in $\mathbb R^{n+1}$ is a hyperplane if $n\le7$, and there are counterexamples for $n\ge8$ (Bombieri–De Giorgi–Giusti). Area-minimising hypersurfaces are smooth outside a set of codimension at least 7. Every closed Riemannian 3-manifold contains infinitely many closed minimal surfaces, by min-max methods.

## geometric-measure-theory | Geometric measure theory | 1 | 49Q15, 28A75
near: minimal-surfaces measure-theory fractal-geometry calculus-of-variations
pre: measure-theory smooth-manifolds
thm: Federer–Fleming compactness theorem; Besicovitch–Federer projection theorem; Preiss's theorem; Almgren's regularity theorem
Studies sets and generalised surfaces by measure-theoretic means. A set is $m$-rectifiable if, up to an $\mathcal H^m$-null set, it is covered by countably many Lipschitz images of $\mathbb R^m$. Purely unrectifiable sets of finite measure project to null sets in almost all directions. Integral currents, a completion of the oriented surfaces, satisfy a compactness theorem that solves Plateau's problem in all dimensions. Interior singularities of area-minimising $m$-dimensional currents in higher codimension have dimension at most $m-2$.

## fractal-geometry | Fractal geometry | 1 | 28A80
near: geometric-measure-theory complex-dynamics dimension-theory harmonic-analysis
pre: measure-theory
thm: Hutchinson's theorem; Marstrand's projection theorem; Frostman's lemma; Kakeya in $\mathbb R^3$ (Wang–Zahl)
Studies sets with non-integer or otherwise irregular dimension. The Hausdorff dimension of $E$ is the infimum of $s$ with $\mathcal H^s(E)=0$. The attractor of similarities with ratios $r_i$ satisfying the open set condition has dimension $s$ determined by $\sum r_i^s=1$. A Borel set of dimension $s$ in the plane projects to dimension $\min(s,1)$ in almost every direction. Kakeya sets, containing a unit segment in each direction, may be null; Wang and Zahl proved in 2025 that in $\mathbb R^3$ they have dimension 3; a proof in all dimensions, via local smoothing, was announced in 2026 (OpenAI, with a Lean formalisation).

## convex-geometry | Convex geometry | 2 | 52A
near: polytopes discrete-geometry banach-space-geometry convex-analysis
pre: linear-algebra measure-theory
thm: Brunn–Minkowski inequality; Helly's theorem; John's theorem; Aleksandrov–Fenchel inequality; Blaschke–Santaló inequality
Studies convex bodies in $\mathbb R^n$. For compact nonempty sets $|A+B|^{1/n}\ge|A|^{1/n}+|B|^{1/n}$, which implies the isoperimetric inequality. The volume of $\sum\lambda_iK_i$ is a polynomial in the $\lambda_i$ whose coefficients are mixed volumes. Each convex body has a unique inscribed ellipsoid $E$ of maximal volume, and $K\subset nE$ if $E$ is centred at 0. In high dimension, volume concentrates: Klartag and Lehec proved the slicing conjecture in 2024, using a bound of Guan.

## discrete-geometry | Discrete geometry & packing | 2 | 52C
near: convex-geometry polytopes incidence-geometry geometry-of-numbers coding-theory
pre: linear-algebra
thm: Viazovska's theorem ($E_8$); Hales's theorem (Kepler conjecture); Guth–Katz distinct distances theorem; Bieberbach's theorems
Studies arrangements, packings and coverings by discrete families of objects. The densest sphere packings are known in dimensions 1, 2, 3 (Hales, formally verified in 2014), 8 (Viazovska) and 24 (Cohn–Kumar–Miller–Radchenko–Viazovska), the last two by linear programming bounds and modular forms. A set of $n$ points in the plane determines at least $cn/\log n$ distances (Guth–Katz). In each dimension there are only finitely many crystallographic groups up to isomorphism.

## integral-geometry | Integral geometry | 1 | 53C65, 44A12
near: convex-geometry inverse-problems abstract-harmonic-analysis
pre: measure-theory lie-groups
thm: Crofton's formula; Hadwiger's theorem; Radon inversion formula; Chern–Federer kinematic formula
Studies measures on spaces of geometric objects such as lines, and transforms defined by integration over them. The length of a plane curve is half the measure of the lines meeting it, counted with multiplicity. Continuous rigid-motion invariant valuations on convex bodies in $\mathbb R^n$ are spanned by the $n+1$ intrinsic volumes (Hadwiger). The Radon transform $Rf(\xi)=\int_\xi f$ over hyperplanes is injective on Schwartz functions with an explicit inverse, the mathematical basis of tomography.

## lorentzian-geometry | Lorentzian geometry | 1 | 53C50
near: riemannian-geometry general-relativity hyperbolic-pde twistor-theory
pre: riemannian-geometry
thm: Penrose and Hawking singularity theorems; Geroch's splitting theorem; Bernal–Sánchez theorem
Geometry of metrics of signature $(n,1)$, in which tangent vectors are timelike, null or spacelike. Unlike in the Riemannian case, compact Lorentzian manifolds may be geodesically incomplete, and there is no Hopf–Rinow theorem. The causal structure replaces distance: a globally hyperbolic spacetime is diffeomorphic to $\mathbb R\times S$ with $S$ a Cauchy hypersurface. Energy conditions together with trapped surfaces imply incomplete causal geodesics.

## foliations | Foliations | 1 | 57R30, 53C12
near: smooth-manifolds noncommutative-geometry low-dimensional-topology dynamical-systems
pre: smooth-manifolds
thm: Novikov's compact leaf theorem; Reeb stability theorem; Thurston's existence theorem; Gabai's theorem
Decompositions of a manifold into immersed submanifolds of constant dimension that are locally the fibres of a submersion. The topology of the leaves and their holonomy may be complicated: each codimension-one foliation of $S^3$ has a compact leaf. A closed manifold has a codimension-one foliation iff its Euler characteristic is zero (Thurston). The Godbillon–Vey class is a characteristic class in $H^3$ that varies continuously. Taut foliations determine the Thurston norm of 3-manifolds.

## noncommutative-geometry | Noncommutative geometry | 2 | 58B34, 46L87
near: operator-algebras index-theory hochschild-homology foliations
pre: operator-algebras index-theory
thm: Connes–Moscovici local index formula; Connes's reconstruction theorem; Kasparov's KK-theory; Pimsner–Voiculescu sequence
Treats noncommutative algebras as functions on virtual spaces. By Gelfand duality commutative C*-algebras are the same as locally compact Hausdorff spaces; ill-behaved quotients such as leaf spaces of foliations are replaced by groupoid C*-algebras. A spectral triple $(\mathcal A,H,D)$ encodes metric geometry, with distance $d(\varphi,\psi)=\sup\{|\varphi(a)-\psi(a)|:\|[D,a]\|\le1\}$. Cyclic cohomology pairs with K-theory. The Baum–Connes conjecture, proved for many groups, computes the K-theory of $C^*_r(G)$ geometrically; counterexamples were announced in 2026.

## sub-riemannian-geometry | Sub-Riemannian geometry | 1 | 53C17
near: contact-geometry control-theory metric-geometry riemannian-geometry
pre: riemannian-geometry
thm: Chow–Rashevskii theorem; Ball–box theorem; Pansu's differentiability theorem; Hörmander's theorem
Studies manifolds where a metric is given only on a subbundle $\mathcal D\subset TM$ and curves must be tangent to $\mathcal D$. If iterated brackets of sections of $\mathcal D$ span $TM$, any two points of a connected manifold are joined by such a curve. The Hausdorff dimension of the resulting metric exceeds the topological one: it is 4 for the three-dimensional Heisenberg group. Tangent cones at regular points are Carnot groups. Length minimisers need not be smooth: Chitour, Jean, Monti, Rifford, Sacchelli, Sigalotti and Socionovo found one in 2025 that is $C^2$ but not $C^3$ (preprint).

## cartan-geometry | Cartan & parabolic geometry | 1 | 53C15, 58A15
near: lie-groups riemannian-geometry projective-geometry twistor-theory
pre: lie-groups fiber-bundles
thm: Cartan's equivalence method; Fundamental theorem of Riemannian geometry as a Cartan connection; Čap–Slovák–Souček BGG sequences
A Cartan geometry modelled on $G/H$ is a principal $H$-bundle $P\to M$ with a form $\omega\in\Omega^1(P,\mathfrak g)$ identifying each $T_pP$ with $\mathfrak g$, as in the flat case $G\to G/H$. Its curvature $d\omega+\frac12[\omega,\omega]$ vanishes iff $M$ is locally isomorphic to the model. Riemannian, conformal, projective and CR structures are examples; in the latter three $H$ is a parabolic subgroup. Cartan's method decides local equivalence of geometric structures by differential invariants.

## spectral-geometry | Spectral geometry | 2 | 58J50, 35P
near: riemannian-geometry spectral-theory quantum-chaos
pre: riemannian-geometry spectral-theory
thm: Weyl's law; Gordon–Webb–Wolpert theorem; Cheeger's inequality; Faber–Krahn inequality; Selberg trace formula
Relates the geometry of a Riemannian manifold to the spectrum of its Laplacian. The number of eigenvalues up to $\lambda$ is asymptotic to $\frac{\omega_n}{(2\pi)^n}\mathrm{vol}(M)\lambda^{n/2}$, so dimension and volume are spectral invariants. The spectrum does not determine the manifold up to isometry: Milnor found isospectral tori in dimension 16, and Gordon, Webb and Wolpert isospectral plane domains. The first eigenvalue is bounded below by $h^2/4$, where $h$ is the isoperimetric constant.

## information-geometry | Information geometry | 1 | 53B12, 62B11
near: riemannian-geometry mathematical-statistics information-theory
pre: riemannian-geometry mathematical-statistics
thm: Chentsov's theorem; Cramér–Rao inequality; Generalised Pythagorean theorem (Amari)
Studies families of probability distributions as manifolds with the Fisher metric $g_{ij}(\theta)=\mathbb E[\partial_i\log p_\theta\,\partial_j\log p_\theta]$. On finite sample spaces it is, up to scale, the only metric invariant under sufficient statistics (Chentsov). A one-parameter family of connections $\nabla^{(\alpha)}$, dual in pairs with respect to $g$, generalises the Levi-Civita connection. Exponential families are flat for $\alpha=1$ and mixture families for $\alpha=-1$. The Kullback–Leibler divergence induces the metric to second order.

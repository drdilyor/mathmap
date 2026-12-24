# an | Analysis | #3fa9ff

## real-analysis | Real analysis | 3 | 26
near: measure-theory complex-analysis fourier-analysis general-topology
pre:
thm: Bolzano–Weierstrass theorem; Fundamental theorem of calculus; Arzelà–Ascoli theorem; Implicit function theorem; Rademacher's theorem
Develops limits, continuity, differentiation and integration on $\mathbb R^n$ from the completeness of $\mathbb R$: every nonempty bounded set has a supremum. Uniform convergence preserves continuity, pointwise convergence does not. A sequence of uniformly bounded, equicontinuous functions on a compact metric space has a uniformly convergent subsequence. Lipschitz functions are differentiable almost everywhere, whereas a generic continuous function, in the sense of Baire category, is nowhere differentiable.

## measure-theory | Measure theory | 3 | 28
near: real-analysis probability-theory functional-analysis geometric-measure-theory
pre: real-analysis
thm: Carathéodory's extension theorem; Dominated convergence theorem; Radon–Nikodym theorem; Fubini–Tonelli theorem; Riesz representation theorem
A measure is a countably additive function on a $\sigma$-algebra. The Lebesgue integral built from it behaves well under limits: if $f_n\to f$ almost everywhere and $|f_n|\le g\in L^1$, then $\int f_n\to\int f$. The spaces $L^p$ are complete. Assuming choice there are non-measurable subsets of $\mathbb R$, and in dimension $\ge3$ the Banach–Tarski paradox excludes finitely additive isometry-invariant extensions to all subsets. Positive functionals on $C_c(X)$, $X$ locally compact Hausdorff, are the regular Borel measures.

## complex-analysis | Complex analysis | 3 | 30
near: real-analysis riemann-surfaces several-complex-variables potential-theory
pre: real-analysis
thm: Cauchy's integral theorem; Residue theorem; Riemann mapping theorem; Picard's theorems; Montel's theorem
Studies functions of one complex variable that are complex differentiable on an open set. Such functions are analytic, are determined by their values on a set with an accumulation point in a connected domain, and satisfy $f(z)=\frac1{2\pi i}\oint\frac{f(w)}{w-z}dw$. Every simply connected domain $\ne\mathbb C$ is conformally equivalent to the disc. An entire nonconstant function omits at most one value. De Branges proved the Bieberbach conjecture: if $f(z)=z+\sum a_nz^n$ is injective on the disc, then $|a_n|\le n$.

## riemann-surfaces | Riemann surfaces | 2 | 30F
near: complex-analysis algebraic-curves teichmuller-theory hyperbolic-geometry
pre: complex-analysis general-topology
thm: Uniformisation theorem; Riemann existence theorem; Abel–Jacobi theorem; Riemann–Roch theorem
One-dimensional complex manifolds, the natural domains of multivalued analytic functions. The universal cover of a connected one is $\mathbb P^1$, $\mathbb C$ or the disc; hence every surface of genus $\ge2$ is a quotient of the hyperbolic plane. Compact Riemann surfaces are the same as smooth projective complex curves, and finite branched covers are given by monodromy permutations. A divisor of degree 0 is principal iff its image in the Jacobian $H^0(\Omega^1)^*/H_1(X,\mathbb Z)$ is zero.

## teichmuller-theory | Teichmüller theory | 2 | 30F60, 32G15
near: riemann-surfaces mapping-class-groups moduli-spaces quasiconformal-maps homogeneous-dynamics
pre: riemann-surfaces hyperbolic-geometry
thm: Teichmüller's theorem; Bers embedding; Wolpert's formula; Mirzakhani's volume recursion; Royden's theorem
The Teichmüller space $\mathcal T_g$ parametrises complex structures on a surface of genus $g\ge2$ with a marking. It is homeomorphic to $\mathbb R^{6g-6}$ and is a contractible complex manifold. Between two marked surfaces there is a unique quasiconformal map of minimal dilatation in its isotopy class, described by a quadratic differential. Mirzakhani computed Weil–Petersson volumes recursively and counted simple closed geodesics. With Eskin and Mohammadi she showed that $GL_2^+(\mathbb R)$-orbit closures of translation surfaces are linear submanifolds.

## quasiconformal-maps | Quasiconformal & univalent maps | 1 | 30C
near: complex-analysis teichmuller-theory complex-dynamics
pre: complex-analysis measure-theory
thm: Measurable Riemann mapping theorem; Astala's area distortion theorem; Mori's theorem; Loewner's differential equation
Homeomorphisms $f\in W^{1,2}_{loc}$ with $\partial_{\bar z}f=\mu\,\partial_zf$ and $\|\mu\|_\infty<1$; they distort infinitesimal circles to ellipses of bounded eccentricity. For each such measurable $\mu$ on the plane there is a unique normalised solution, depending holomorphically on $\mu$. Quasiconformal surgery and Sullivan's no wandering domains theorem rest on this. A $K$-quasiconformal map is Hölder continuous with exponent $1/K$. In dimension $\ge3$ conformal maps are Möbius (Liouville).

## several-complex-variables | Several complex variables | 2 | 32
near: complex-analysis complex-geometry sheaf-theory microlocal-analysis
pre: complex-analysis sheaf-theory
thm: Hartogs's extension theorem; Oka's solution of the Levi problem; Cartan's theorems A and B; Hörmander's $L^2$ estimates
Studies holomorphic functions on domains in $\mathbb C^n$. For $n\ge2$ every function holomorphic outside a compact subset $K$ of a domain $\Omega$, with $\Omega\setminus K$ connected, extends to $\Omega$. Domains of holomorphy are characterised by pseudoconvexity of the boundary. The ball and polydisc are not biholomorphic, so there is no Riemann mapping theorem. On Stein manifolds higher cohomology of coherent analytic sheaves vanishes. The $\bar\partial$-Neumann problem connects the subject with PDE.

## value-distribution | Entire functions & Nevanlinna theory | 1 | 30D
near: complex-analysis complex-geometry diophantine-approximation
pre: complex-analysis
thm: Nevanlinna's main theorems; Hadamard factorisation theorem; Ahlfors's theory of covering surfaces
Studies the growth and value distribution of entire and meromorphic functions. An entire function of finite order is determined up to $e^{P(z)}$, $P$ a polynomial, by its zeros. The second main theorem bounds, for a nonconstant meromorphic $f$ and distinct $a_j$, $\sum_j m(r,a_j)\le2T(r,f)+S(r,f)$ outside an exceptional set, so the sum of defects is at most 2, which refines Picard's theorem. Vojta's dictionary compares this with Roth's theorem and conjectures on rational points.

## functional-analysis | Functional analysis | 3 | 46
near: operator-theory banach-space-geometry measure-theory distribution-theory noncommutative-geometry
pre: real-analysis linear-algebra measure-theory
thm: Hahn–Banach theorem; Open mapping theorem; Banach–Steinhaus theorem; Banach–Alaoglu theorem; Krein–Milman theorem
Studies infinite-dimensional topological vector spaces, in particular Banach and Hilbert spaces, and continuous linear maps between them. Bounded functionals on a subspace extend with the same norm. A bijective bounded operator between Banach spaces has bounded inverse. The closed unit ball of a dual space is weak-* compact, although the norm-closed ball is compact only in finite dimension. A Hilbert space is isometric to its dual, conjugate-linearly, and is determined by the cardinality of an orthonormal basis.

## banach-space-geometry | Geometry of Banach spaces | 1 | 46B
near: functional-analysis convex-geometry concentration-of-measure
pre: functional-analysis
thm: Dvoretzky's theorem; Enflo's counterexample to approximation; Gowers's dichotomy; Grothendieck's inequality; Johnson–Lindenstrauss lemma
Studies the isomorphic and isometric structure of Banach spaces and their finite-dimensional subspaces. For each $k$ and $\varepsilon$, normed spaces of sufficiently large dimension contain a $k$-dimensional subspace $(1+\varepsilon)$-isomorphic to Euclidean space. Not every separable Banach space has a Schauder basis. Gowers and Maurey constructed a space without unconditional basic sequence, and Gowers solved Banach's hyperplane problem. A space isomorphic to all its infinite-dimensional closed subspaces is a Hilbert space.

## function-spaces | Sobolev & function spaces | 2 | 46E
near: functional-analysis elliptic-pde harmonic-analysis distribution-theory pde
pre: functional-analysis measure-theory
thm: Sobolev embedding theorem; Rellich–Kondrachov theorem; Trace theorem; Meyers–Serre theorem
The Sobolev space $W^{k,p}(\Omega)$ consists of functions whose weak derivatives up to order $k$ lie in $L^p$. For $kp<n$ it embeds in $L^q(\mathbb R^n)$ with $\frac1q=\frac1p-\frac kn$, and for $kp>n$ in Hölder continuous functions, $k - n/p$ being the effective smoothness. On bounded Lipschitz domains subcritical embeddings are compact, which gives existence of solutions of variational problems. Besov and Triebel–Lizorkin spaces refine the scale through Littlewood–Paley decomposition.

## distribution-theory | Distributions | 2 | 46F
near: functional-analysis fourier-analysis pde microlocal-analysis
pre: functional-analysis
thm: Schwartz kernel theorem; Malgrange–Ehrenpreis theorem; Paley–Wiener–Schwartz theorem; Bochner–Schwartz theorem
A distribution on $\Omega\subset\mathbb R^n$ is a continuous linear functional on test functions $C_c^\infty(\Omega)$. Each locally integrable function defines one, and each has derivatives of all orders by $\langle\partial u,\varphi\rangle=-\langle u,\partial\varphi\rangle$. Every nonzero linear differential operator with constant coefficients has a fundamental solution $P(D)E=\delta$. The Fourier transform extends to tempered distributions. Products of distributions are not defined in general, as Schwartz showed.

## fourier-analysis | Fourier analysis | 3 | 42A
near: harmonic-analysis real-analysis abstract-harmonic-analysis distribution-theory functional-analysis
pre: measure-theory
thm: Plancherel theorem; Carleson's theorem; Fejér's theorem; Poisson summation formula; Fefferman's ball multiplier theorem
Decomposes functions into frequencies through $\hat f(\xi)=\int f(x)e^{-2\pi ix\cdot\xi}dx$. The transform is unitary on $L^2(\mathbb R^n)$, exchanges differentiation with multiplication, and convolution with product. Fourier series of $L^2$ functions converge almost everywhere (Carleson), extended to $L^p$, $p>1$, by Hunt; there are $L^1$ functions whose series diverge everywhere (Kolmogorov). In dimension $n\ge2$ the ball is not an $L^p$ multiplier for $p\ne2$. Poisson summation, $\sum_nf(n)=\sum_n\hat f(n)$, links analysis and arithmetic.

## harmonic-analysis | Harmonic analysis | 3 | 42B
near: fourier-analysis function-spaces dispersive-pde wavelets measure-theory
pre: fourier-analysis functional-analysis
thm: Calderón–Zygmund theorem; Hardy–Littlewood maximal theorem; $T(1)$ theorem; Bourgain–Demeter decoupling; Stein–Tomas restriction theorem
Studies quantitative bounds for operators such as maximal functions, singular integrals and oscillatory integrals. A Calderón–Zygmund operator bounded on $L^2$ is bounded on $L^p$ for $1<p<\infty$. The restriction conjecture asks for which exponents the Fourier transform of an $L^p$ function restricts to a curved hypersurface; it implies the Kakeya conjecture. Decoupling inequalities compare a function with its frequency-localised pieces and imply the main conjecture in Vinogradov's mean value theorem.

## abstract-harmonic-analysis | Abstract harmonic analysis | 2 | 43
near: topological-groups unitary-representations fourier-analysis operator-algebras
pre: topological-groups functional-analysis
thm: Pontryagin duality; Bochner's theorem; Peter–Weyl theorem; Følner's criterion for amenability
Fourier analysis on locally compact groups. For abelian $G$ characters form a dual group $\hat G$ and the Fourier transform is unitary $L^2(G)\to L^2(\hat G)$ for suitable Haar measures. For compact $G$ matrix coefficients of irreducible representations span a dense subspace of $C(G)$. For general groups the dual may be a non-Hausdorff space and operator algebras are required. $G$ is amenable if $L^\infty(G)$ has an invariant mean, equivalently if the trivial representation is weakly contained in $L^2(G)$.

## wavelets | Wavelets & time–frequency analysis | 1 | 42C40
near: harmonic-analysis signal-processing approximation-theory
pre: fourier-analysis
thm: Daubechies's compactly supported wavelets; Mallat–Meyer multiresolution analysis; Balian–Low theorem; Heisenberg uncertainty principle
Represents functions by translates and dilates $2^{j/2}\psi(2^jx-k)$ of a single function, localised both in space and in frequency. Daubechies constructed orthonormal bases of $L^2(\mathbb R)$ with $\psi$ compactly supported and of any prescribed finite smoothness. Wavelet coefficients characterise Besov, Hardy and Hölder spaces. Gabor systems use translations and modulations instead; by the Balian–Low theorem an orthonormal Gabor basis cannot be well localised in both variables.

## operator-theory | Operator theory | 2 | 47
near: functional-analysis spectral-theory operator-algebras
pre: functional-analysis
thm: Spectral theorem; Fredholm alternative; Lomonosov's theorem; Sz.-Nagy dilation theorem; Beurling's theorem
Studies single operators and families on Hilbert and Banach spaces. A bounded normal operator on a Hilbert space is unitarily equivalent to multiplication by a bounded function on some $L^2(X,\mu)$. Compact operators have discrete spectrum away from 0. Fredholm operators, invertible modulo compact ones, have an integer index locally constant in norm. The invariant subspace problem has a negative answer for Banach spaces (Enflo, Read); for separable Hilbert spaces a counterexample was announced in December 2026 (Anthropic, with a Lean formalisation, not yet refereed).

## spectral-theory | Spectral theory of differential operators | 2 | 47A10, 35P, 34L
near: operator-theory schrodinger-operators elliptic-pde spectral-geometry
pre: operator-theory distribution-theory
thm: Von Neumann's self-adjoint extension theory; Weyl's criterion; Stone's theorem; Birman–Schwinger principle; Sturm–Liouville theory
Analyses unbounded self-adjoint operators, whose spectrum lies in $\mathbb R$ and splits into pure point, absolutely continuous and singular continuous parts. A symmetric operator has self-adjoint extensions iff its deficiency indices agree. Self-adjoint operators are precisely the generators of strongly continuous one-parameter unitary groups $e^{itA}$. The essential spectrum is stable under relatively compact perturbations. On compact intervals or manifolds elliptic self-adjoint problems have complete orthonormal systems of eigenfunctions.

## operator-algebras | C*-algebras | 3 | 46L
near: von-neumann-algebras operator-theory noncommutative-geometry abstract-harmonic-analysis
pre: functional-analysis operator-theory
thm: Gelfand–Naimark theorem; GNS construction; Classification of simple nuclear $\mathcal Z$-stable C*-algebras; Brown–Douglas–Fillmore theorem
A C*-algebra is a Banach *-algebra with $\|a^*a\|=\|a\|^2$; each is isometrically isomorphic to a norm-closed *-algebra of operators on a Hilbert space. The commutative ones are $C_0(X)$. Nuclear ones are those with finite-dimensional completely positive approximations. Simple separable unital nuclear $\mathcal Z$-stable C*-algebras satisfying the universal coefficient theorem are classified by K-theory and traces. Whether all separable nuclear C*-algebras satisfy the UCT is open.

## von-neumann-algebras | Von Neumann algebras | 2 | 46L10
near: operator-algebras subfactors free-probability ergodic-theory
pre: functional-analysis operator-theory
thm: Double commutant theorem; Connes's classification of injective factors; Tomita–Takesaki theory; Popa's deformation/rigidity theorems
*-algebras of operators on a Hilbert space that are closed in the weak operator topology, equivalently equal to their double commutant. Those with trivial centre are factors, of type I, II or III by the behaviour of projections; type II$_1$ factors have a unique finite trace. There is a unique injective II$_1$ factor with separable predual (Connes). The free group factors $L(\mathbb F_n)$, $2\le n\le\infty$, are all isomorphic, according to a proof announced in 2026 (OpenAI, with a Lean formalisation). Connes's embedding problem has a negative answer by $\mathrm{MIP}^*=\mathrm{RE}$.

## subfactors | Subfactors | 1 | 46L37
near: von-neumann-algebras tensor-categories knot-theory
pre: von-neumann-algebras
thm: Jones's index theorem; Popa's reconstruction theorem; Ocneanu's ADE classification below index 4
Studies inclusions $N\subset M$ of II$_1$ factors. Jones proved that the index $[M:N]=\dim_NL^2(M)$ takes only values in $\{4\cos^2(\pi/n):n\ge3\}\cup[4,\infty]$. The iterated basic construction yields projections satisfying the Temperley–Lieb relations, a trace on braid groups, and from it the Jones polynomial. The standard invariant is a planar algebra or, equivalently, a unitary tensor category with an algebra object, and determines amenable subfactors of the injective factor.

## microlocal-analysis | Microlocal & semiclassical analysis | 2 | 35A27, 35S
near: distribution-theory pde d-modules symplectic-geometry spectral-geometry
pre: distribution-theory pde
thm: Hörmander's propagation of singularities; Egorov's theorem; Sharp Gårding inequality; Lewy's example
Localises functions in position and frequency simultaneously, that is, on the cotangent bundle. The wave front set $WF(u)\subset T^*X\setminus0$ records where and in which directions $u$ fails to be smooth. Pseudodifferential operators with symbol $a(x,\xi)$ are elliptic, and invertible modulo smoothing, where the principal symbol is nonzero. For operators of real principal type, singularities of solutions of $Pu\in C^\infty$ propagate along the Hamiltonian flow of the symbol. Semiclassical analysis studies the limit $h\to0$.

## potential-theory | Potential theory | 1 | 31
near: complex-analysis brownian-motion elliptic-pde
pre: measure-theory complex-analysis
thm: Riesz decomposition theorem; Wiener's criterion; Frostman's theorem; Fekete–Szegő theorem
Studies harmonic and superharmonic functions, capacity and equilibrium measures. A superharmonic function is locally the sum of the potential of a positive measure and a harmonic function. Wiener's criterion determines through capacities which boundary points are regular for the Dirichlet problem. Harmonic measure from $x$ is the exit distribution of Brownian motion started at $x$. In the complex plane logarithmic capacity equals transfinite diameter. Pluripotential theory replaces the Laplacian by the complex Monge–Ampère operator.

## calculus-of-variations | Calculus of variations | 2 | 49
near: elliptic-pde minimal-surfaces optimal-transport classical-mechanics convex-analysis
pre: functional-analysis function-spaces
thm: Direct method (Tonelli, Hilbert); De Giorgi–Nash–Moser theorem; Mountain pass theorem; Morrey's quasiconvexity theorem; Noether's theorem
Studies minima and critical points of functionals $\int_\Omega L(x,u,\nabla u)\,dx$. Critical points satisfy the Euler–Lagrange equations $\partial_uL-\operatorname{div}\partial_pL=0$. The direct method obtains minimisers from coercivity and weak lower semicontinuity; for vector-valued $u$ the latter is equivalent, under growth conditions, to quasiconvexity of $L$. Hilbert's 19th problem on regularity was solved by De Giorgi and Nash for scalar $u$; for systems minimisers may be singular. $\Gamma$-convergence studies limits of functionals.

## convex-analysis | Convex & nonsmooth analysis | 1 | 26B25, 49J52
near: convex-geometry convex-optimization functional-analysis calculus-of-variations
pre: real-analysis functional-analysis
thm: Fenchel–Moreau theorem; Alexandrov's theorem; Brøndsted–Rockafellar theorem; Ekeland's variational principle
Studies convex functions on vector spaces and generalised derivatives. The conjugate $f^*(y)=\sup_x(\langle x,y\rangle-f(x))$ satisfies $f^{**}=f$ iff $f$ is convex and lower semicontinuous (for proper $f$). The subdifferential $\partial f(x)$ is the set of slopes of affine minorants touching at $x$; $x$ is a minimum iff $0\in\partial f(x)$, and $\partial f$ is a maximal monotone operator on Banach spaces. Convex functions on $\mathbb R^n$ are twice differentiable almost everywhere (Alexandrov).

## special-functions | Special functions | 2 | 33
near: orthogonal-polynomials partitions-q-series ode asymptotic-analysis
pre: complex-analysis
thm: Bohr–Mollerup theorem; Gauss's summation theorem; Schwarz's list; Wilf–Zeilberger method
Studies functions such as $\Gamma$, Bessel, hypergeometric and elliptic functions, through differential equations, integral representations and symmetry. The hypergeometric function ${}_2F_1(a,b;c;z)=\sum\frac{(a)_n(b)_n}{(c)_n}\frac{z^n}{n!}$ solves the general second-order Fuchsian equation with three singular points, after normalisation; Schwarz determined when it is algebraic. Many special functions are matrix coefficients of group representations. Hypergeometric identities can be proved algorithmically (Zeilberger).

## orthogonal-polynomials | Orthogonal polynomials | 1 | 42C05, 33C45
near: special-functions random-matrix-theory approximation-theory spectral-theory
pre: measure-theory
thm: Favard's theorem; Szegő's theorem; Askey scheme classification; Riemann–Hilbert characterisation (Fokas–Its–Kitaev)
For a positive measure $\mu$ on $\mathbb R$ with finite moments, Gram–Schmidt applied to $1,x,x^2,\dots$ gives polynomials with a three-term recurrence $xp_n=a_{n+1}p_{n+1}+b_np_n+a_np_{n-1}$; conversely such recurrences come from measures. Thus they are the spectral theory of Jacobi matrices. Zeros are real, simple and interlace. The polynomials of the Askey scheme, which includes those of Hermite, Laguerre and Jacobi, are eigenfunctions of second-order operators. Asymptotics yield universality in random matrix theory.

## approximation-theory | Approximation theory | 1 | 41
near: numerical-analysis orthogonal-polynomials wavelets function-spaces functional-analysis
pre: real-analysis
thm: Stone–Weierstrass theorem; Chebyshev's alternation theorem; Jackson and Bernstein theorems; Mergelyan's theorem; Kolmogorov superposition theorem
Studies how well functions can be approximated by simpler ones. A subalgebra of $C(X,\mathbb R)$, $X$ compact, that separates points and contains constants is dense. The best uniform approximation of $f\in C[a,b]$ by polynomials of degree $\le n$ is unique, characterised by an error that attains its maximum with alternating sign at $n+2$ points. The rate of approximation is equivalent to smoothness: for periodic $f$ and $0<\alpha<1$ the error is $O(n^{-\alpha})$ iff $f$ is $\alpha$-Hölder. Widths and entropy numbers measure optimal rates.

## asymptotic-analysis | Asymptotic analysis | 1 | 41A60, 34E
near: special-functions ode microlocal-analysis analytic-combinatorics
pre: complex-analysis
thm: Watson's lemma; Method of steepest descent; Borel–Ritt theorem; Écalle's theory of resurgence
Studies functions near a limit through expansions $f(x)\sim\sum a_nx^{-n}$, which need not converge: it is required that $f(x)-\sum_{n<N}a_nx^{-n}=O(x^{-N})$ for each $N$. Laplace's method gives $\int e^{-t\varphi}\sim e^{-t\varphi(x_0)}\sqrt{2\pi/(t\varphi''(x_0))}$ for a nondegenerate minimum. Every formal series is the expansion of some function, so uniqueness requires extra conditions such as those of Borel summability. The coefficients of expansions can jump across Stokes lines.

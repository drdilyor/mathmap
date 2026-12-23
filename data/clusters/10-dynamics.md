# dyn | Differential Equations & Dynamics | #6f78ff

## ode | Ordinary differential equations | 3 | 34
near: dynamical-systems pde real-analysis special-functions
pre: real-analysis linear-algebra
thm: Picard–Lindelöf theorem; Peano's existence theorem; Floquet's theorem; Poincaré–Bendixson theorem; Lyapunov stability theorems
Studies equations $\dot x=f(t,x)$ for functions of one variable. If $f$ is continuous and locally Lipschitz in $x$, there is a unique maximal solution through each initial value, depending continuously on it. Linear systems $\dot x=A(t)x$ have an $n$-dimensional space of solutions. A bounded trajectory in the plane whose limit set contains no equilibrium approaches a periodic orbit. Hilbert's 16th problem, a uniform bound on limit cycles of polynomial planar systems of degree $d$, is not established even for $d=2$.

## isomonodromy | Painlevé equations & isomonodromy | 1 | 34M55
near: ode integrable-systems random-matrix-theory d-modules
pre: ode complex-analysis
thm: Painlevé–Gambier classification; Schlesinger equations; Bolibrukh's counterexample to Hilbert's 21st problem
The Painlevé equations are six families of nonlinear second-order equations $y''=R(z,y,y')$ whose solutions have no movable branch points and are not, in general, expressible by classical functions. They describe deformations of linear systems $\frac{dY}{dz}=A(z)Y$ that preserve monodromy. Not every representation of the fundamental group of a punctured sphere is the monodromy of a Fuchsian system (Bolibrukh), though it is that of a regular singular one. Tracy–Widom distributions are given by Painlevé II.

## pde | Partial differential equations | 3 | 35
near: elliptic-pde parabolic-pde hyperbolic-pde ode distribution-theory
pre: real-analysis functional-analysis
thm: Cauchy–Kovalevskaya theorem; Holmgren's theorem; Lax–Milgram theorem; Lewy's example
Studies equations relating the partial derivatives of an unknown function. A problem is well posed if a solution exists, is unique and depends continuously on the data in specified function spaces. Linear second-order equations are divided by the signature of the principal symbol into elliptic, parabolic and hyperbolic types with different behaviour. There is no general existence theory: Lewy found a linear equation with smooth coefficients and right-hand side without local solutions. Weak solutions separate existence from regularity.

## elliptic-pde | Elliptic equations | 3 | 35J
near: pde function-spaces calculus-of-variations geometric-analysis potential-theory
pre: pde function-spaces
thm: De Giorgi–Nash–Moser theorem; Schauder estimates; Calderón–Zygmund estimates; Hopf's maximum principle; Krylov–Safonov Harnack inequality
Studies equations such as $-\operatorname{div}(A\nabla u)=f$ with $A$ uniformly positive definite, which describe equilibria. Solutions gain two derivatives over the data in Hölder and $L^p$ spaces, $1<p<\infty$, for sufficiently regular coefficients. For merely bounded measurable $A$, weak solutions of the homogeneous equation are Hölder continuous. Solutions satisfy maximum principles, and on bounded domains the theory of compact operators applies. Fully nonlinear examples include the Monge–Ampère equation $\det D^2u=f$.

## parabolic-pde | Parabolic equations | 2 | 35K
near: pde elliptic-pde ricci-flow stochastic-calculus
pre: pde function-spaces
thm: Li–Yau and Hamilton Harnack inequalities; Aronson's Gaussian bounds; Fujita's blow-up theorem; Hille–Yosida theorem
Studies evolution equations modelled on the heat equation $u_t=\Delta u$, with fundamental solution $(4\pi t)^{-n/2}e^{-|x|^2/4t}$. Initial data are smoothed instantly, and backward evolution is ill posed. Analytic semigroups provide an abstract framework. For the semilinear equation $u_t=\Delta u+u^p$ on $\mathbb R^n$, no nontrivial nonnegative global solutions exist if $1<p\le1+2/n$. Reaction–diffusion systems show travelling waves and pattern formation. Transition densities of diffusions solve parabolic equations.

## hyperbolic-pde | Hyperbolic equations | 2 | 35L
near: pde dispersive-pde conservation-laws lorentzian-geometry
pre: pde
thm: Finite speed of propagation; Klainerman–Christodoulou null condition; Christodoulou's shock formation; John's blow-up theorem
Studies equations modelled on the wave equation $u_{tt}=\Delta u$, for which signals propagate at finite speed and singularities persist. Energy estimates give local well-posedness for symmetric hyperbolic systems with data in $H^s$, $s>\frac n2+1$. In odd space dimension $\ge3$ the free wave equation satisfies Huygens's strong principle. In three dimensions small data for quadratic nonlinearities may blow up in finite time, unless a structural condition such as the null condition holds. The Einstein equations are of this type in suitable gauges.

## conservation-laws | Conservation laws & shock waves | 1 | 35L65
near: hyperbolic-pde fluid-dynamics numerical-pde
pre: hyperbolic-pde
thm: Glimm's theorem; Kruzhkov's theorem; Bressan's uniqueness theory; Lax's shock conditions
Studies systems $u_t+\operatorname{div}f(u)=0$. Even for smooth data solutions develop discontinuities in finite time, so one considers weak solutions; these are not unique without an entropy condition. For scalar equations in any dimension Kruzhkov proved existence and uniqueness of bounded entropy solutions, with $L^1$ contraction. For strictly hyperbolic one-dimensional systems with small total variation Glimm proved global existence, and Bressan with coauthors stability. In several space dimensions there is no satisfactory theory of systems.

## dispersive-pde | Dispersive equations | 2 | 35Q55, 35Q53
near: harmonic-analysis hyperbolic-pde integrable-systems schrodinger-operators
pre: pde harmonic-analysis
thm: Strichartz estimates; Kenig–Merle rigidity method; Dodson's scattering theorem; Bourgain's periodic theory
Studies equations in which waves of different frequency travel at different velocity, such as the Schrödinger equation $iu_t+\Delta u=\pm|u|^{p-1}u$ and the Korteweg–de Vries equation. The free evolution conserves $L^2$ but decays pointwise, which is quantified by Strichartz estimates. The nonlinearity is critical with respect to a Sobolev norm invariant under scaling. In the defocusing case solutions typically scatter to free ones; in the focusing case solitons and blow-up occur. The soliton resolution conjecture is known in some cases.

## fluid-dynamics | Mathematical fluid dynamics | 2 | 35Q30, 76
near: pde conservation-laws kinetic-theory parabolic-pde
pre: pde function-spaces
thm: Leray's weak solutions; Caffarelli–Kohn–Nirenberg partial regularity; Isett's theorem (Onsager's conjecture); Beale–Kato–Majda criterion
Studies the Euler and Navier–Stokes equations $u_t+(u\cdot\nabla)u=\nu\Delta u-\nabla p$, $\operatorname{div}u=0$. In two dimensions smooth solutions exist globally (Ladyzhenskaya, Yudovich). In three dimensions global weak solutions exist for finite energy data when $\nu>0$, but they need not be unique (Hou–Wang–Yang, computer-assisted preprint). Global smoothness is a Millennium problem; blow-up with a smooth force (OpenAI; Lei–Ren) and without force (Alpöge–Buckmaster) was announced in 2026 and is under evaluation. The singular set of suitable weak solutions has one-dimensional parabolic Hausdorff measure zero. Convex integration produces Hölder continuous Euler flows of exponent $<1/3$ that dissipate energy.

## kinetic-theory | Kinetic theory | 1 | 35Q20, 82C40
near: fluid-dynamics statistical-mechanics optimal-transport
pre: pde measure-theory
thm: DiPerna–Lions renormalised solutions; Lanford's theorem; Mouhot–Villani Landau damping; Boltzmann's H-theorem
Studies the density $f(t,x,v)$ of particles in phase space, governed by equations such as Boltzmann's $\partial_tf+v\cdot\nabla_xf=Q(f,f)$ or Vlasov's. The entropy $-\int f\log f$ is nondecreasing for the Boltzmann equation, although the underlying particle dynamics is reversible. Lanford derived the equation from hard spheres in a dilute limit for short times; Deng, Hani and Ma extended this to the lifespan of the solution (preprint). DiPerna and Lions proved global existence of weak solutions for large data. Fluid equations arise in the limit of small mean free path.

## viscosity-solutions | Hamilton–Jacobi equations & viscosity solutions | 1 | 35D40, 49L25
near: elliptic-pde stochastic-control calculus-of-variations conservation-laws
pre: pde
thm: Crandall–Lions uniqueness theorem; Jensen's maximum principle; Hopf–Lax formula; Barles–Souganidis convergence theorem
A notion of weak solution for fully nonlinear equations $F(x,u,Du,D^2u)=0$ obeying a monotonicity condition. A continuous $u$ is a subsolution if $F\le0$ holds with derivatives of a smooth $\varphi$ replacing those of $u$ whenever $u-\varphi$ has a local maximum; supersolutions are symmetric. The notion is stable under uniform limits and leads to comparison principles. The value function of an optimal control problem is the viscosity solution of its Hamilton–Jacobi–Bellman equation, even where it is not differentiable.

## homogenization | Homogenisation | 1 | 35B27
near: elliptic-pde calculus-of-variations percolation
pre: elliptic-pde
thm: De Giorgi–Spagnolo G-convergence; Tartar's div–curl lemma; Papanicolaou–Varadhan theorem; Armstrong–Smart quantitative theory
Studies differential equations with rapidly oscillating coefficients, such as $-\operatorname{div}(A(x/\varepsilon)\nabla u_\varepsilon)=f$ with $A$ periodic or stationary ergodic. As $\varepsilon\to0$ the solutions converge to that of an equation with a constant matrix $\bar A$, which is not the average of $A$ but is found from corrector equations: in one dimension it is the harmonic mean. In the random case quantitative rates of convergence were obtained by Gloria and Otto and by Armstrong, Kuusi, Mourrat and Smart.

## inverse-problems | Inverse problems | 1 | 35R30, 65J22
near: elliptic-pde integral-geometry signal-processing microlocal-analysis
pre: pde functional-analysis
thm: Sylvester–Uhlmann theorem; Tikhonov regularisation; Gelfand–Levitan theory; Pestov–Uhlmann boundary rigidity in dimension two
Determines coefficients or sources in an equation from observations of solutions. Such problems are typically ill posed: solutions, if unique, do not depend continuously on data, so regularisation is required. In Calderón's problem the conductivity $\gamma$ in $\operatorname{div}(\gamma\nabla u)=0$ is sought from the map $u|_{\partial\Omega}\mapsto\gamma\partial_\nu u$; it is uniquely determined for smooth $\gamma$ in dimension $\ge3$, and for bounded measurable $\gamma$ in the plane (Astala–Päivärinta). Tomography inverts the Radon transform.

## dynamical-systems | Dynamical systems | 3 | 37
near: ode ergodic-theory hyperbolic-dynamics bifurcation-theory symbolic-dynamics
pre: ode general-topology
thm: Poincaré recurrence theorem; Hartman–Grobman theorem; Conley's decomposition theorem; Sharkovskii's theorem
Studies the long-term behaviour of iterates $f^n$ of a map or of a flow. The basic objects are periodic orbits, invariant sets, attractors and conjugacy between systems. Near a hyperbolic fixed point a diffeomorphism is topologically conjugate to its derivative. Any continuous flow on a compact metric space splits into a chain recurrent part and a gradient-like part. If a continuous map of an interval has a point of period 3, it has points of all periods. Topological entropy measures exponential growth of distinguishable orbits.

## ergodic-theory | Ergodic theory | 3 | 37A
near: dynamical-systems homogeneous-dynamics symbolic-dynamics probability-theory von-neumann-algebras
pre: measure-theory
thm: Birkhoff's ergodic theorem; Ornstein's isomorphism theorem; Furstenberg's multiple recurrence; Oseledets's theorem; Kolmogorov–Sinai theorem
Studies measure-preserving transformations $T$ of a probability space. If $T$ is ergodic, then $\frac1n\sum_{k<n}f(T^kx)\to\int f\,d\mu$ for almost every $x$ and each $f\in L^1$. Bernoulli shifts are classified up to isomorphism by entropy. Furstenberg proved Szemerédi's theorem by showing that $\liminf_N\frac1N\sum_{n\le N}\mu(A\cap T^{-n}A\cap\dots\cap T^{-kn}A)>0$ if $\mu(A)>0$. Free ergodic actions of infinite amenable groups are all orbit equivalent (Ornstein–Weiss).

## hyperbolic-dynamics | Hyperbolic dynamics | 2 | 37D
near: dynamical-systems ergodic-theory symbolic-dynamics riemannian-geometry
pre: dynamical-systems smooth-manifolds
thm: Stable manifold theorem; Structural stability theorem (Robbin, Robinson, Mañé); Sinai–Ruelle–Bowen measures; Anosov's theorem on geodesic flows
Studies systems whose tangent bundle over an invariant set splits as $E^s\oplus E^u$, with uniform contraction and expansion. Uniformly hyperbolic systems are structurally stable and are coded by Markov partitions as subshifts of finite type. Smale's horseshoe shows that transverse homoclinic points imply infinitely many periodic orbits. The geodesic flow of a closed manifold of negative curvature is an ergodic Anosov flow. Pesin theory treats nonuniform hyperbolicity with nonzero Lyapunov exponents.

## complex-dynamics | Complex dynamics | 2 | 37F
near: dynamical-systems quasiconformal-maps fractal-geometry riemann-surfaces
pre: complex-analysis dynamical-systems
thm: Sullivan's no wandering domains theorem; Douady–Hubbard connectivity of $\mathcal M$; Thurston's characterisation of rational maps; Shishikura's theorem
Studies iteration of holomorphic maps, in particular rational maps of $\mathbb P^1$ of degree $\ge2$. The Fatou set is where iterates form a normal family; its complement, the Julia set, is the closure of repelling periodic points. Every Fatou component is eventually periodic. For $z^2+c$ the Julia set is connected iff the orbit of 0 is bounded, i.e. $c\in\mathcal M$, the Mandelbrot set. The boundary of $\mathcal M$ has Hausdorff dimension 2. The conjecture that $\mathcal M$ is locally connected is open.

## symbolic-dynamics | Symbolic dynamics | 1 | 37B10
near: ergodic-theory dynamical-systems automata-theory combinatorics-on-words
pre: dynamical-systems
thm: Curtis–Hedlund–Lyndon theorem; Williams's theorem; Berger's undecidability theorem; Krieger's embedding theorem
Studies closed shift-invariant subsets of $A^{\mathbb Z}$ for a finite alphabet $A$. A subshift of finite type is given by a finite list of forbidden words, equivalently a nonnegative integer matrix $M$; its entropy is $\log$ of the spectral radius of $M$. Continuous maps commuting with the shift are given by finite block codes. Conjugacy of subshifts of finite type corresponds to strong shift equivalence of matrices, whose decidability is open. In $A^{\mathbb Z^2}$, emptiness of a subshift of finite type is undecidable.

## bifurcation-theory | Bifurcation theory | 1 | 37G, 34C23
near: dynamical-systems singularity-theory ode mathematical-biology
pre: dynamical-systems
thm: Hopf bifurcation theorem; Centre manifold theorem; Crandall–Rabinowitz theorem; Feigenbaum universality (Lanford, Sullivan, McMullen, Lyubich)
Studies qualitative changes of a system $\dot x=f(x,\lambda)$ as parameters vary. Bifurcation of equilibria requires an eigenvalue of the linearisation on the imaginary axis; the centre manifold reduces the problem to few dimensions, and normal forms simplify it. If a simple pair of eigenvalues crosses the axis transversally, a family of periodic orbits emerges. Period-doubling cascades in unimodal maps occur at a universal geometric rate $\delta=4.669\ldots$, explained by a hyperbolic fixed point of renormalisation.

## hamiltonian-systems | Hamiltonian systems & KAM theory | 2 | 37J, 70H
near: symplectic-geometry classical-mechanics integrable-systems dynamical-systems
pre: ode symplectic-geometry
thm: Kolmogorov–Arnold–Moser theorem; Liouville–Arnold theorem; Nekhoroshev's theorem; Poincaré–Birkhoff theorem
Studies flows $\dot q=\partial_pH$, $\dot p=-\partial_qH$ on symplectic manifolds, which preserve $H$ and volume. If there are $n$ independent commuting integrals with compact connected common levels, these are tori carrying linear motion. Under small perturbations of a nondegenerate integrable system most such tori, those with Diophantine frequencies, persist. For $n\ge3$ the complement is connected and orbits may drift (Arnold diffusion), but in steep systems only over exponentially long times.

## integrable-systems | Integrable systems | 2 | 37K
near: hamiltonian-systems dispersive-pde isomonodromy exactly-solved-models algebraic-curves
pre: hamiltonian-systems
thm: Inverse scattering transform (Gardner–Greene–Kruskal–Miura); Lax pairs; Krichever's construction; Sato's Grassmannian
Studies equations with enough conserved quantities to be solved explicitly. Many can be written as $\dot L=[M,L]$, so that the spectrum of $L$ is conserved; for the KdV equation $u_t=6uu_x-u_{xxx}$, $L=-\partial_x^2+u$. Scattering data evolve linearly, and solitons correspond to eigenvalues. Quasi-periodic solutions are given by theta functions of the spectral curve. Tau functions of the KP hierarchy are points of an infinite-dimensional Grassmannian; Shiota used them to characterise Jacobians.

## homogeneous-dynamics | Homogeneous dynamics | 2 | 37A17, 22F30
near: ergodic-theory geometry-of-numbers diophantine-approximation symmetric-spaces
pre: ergodic-theory lie-groups
thm: Ratner's theorems; Margulis's proof of the Oppenheim conjecture; Einsiedler–Katok–Lindenstrauss theorem; Howe–Moore theorem
Studies actions of subgroups of a Lie group $G$ on $G/\Gamma$ for a lattice $\Gamma$. If $U$ is generated by unipotent one-parameter subgroups, then each orbit closure $\overline{Ux}$ is an orbit $Lx$ of a closed subgroup (Ratner). For $SL_n(\mathbb R)/SL_n(\mathbb Z)$, the space of unimodular lattices, dynamics encodes Diophantine properties. Einsiedler, Katok and Lindenstrauss showed that the exceptions to Littlewood's conjecture have Hausdorff dimension 0. Diagonal actions are only partially understood.

## optimal-transport | Optimal transport | 2 | 49Q22
near: calculus-of-variations metric-geometry probability-theory elliptic-pde
pre: measure-theory convex-analysis
thm: Kantorovich duality; Brenier's theorem; Otto calculus (JKO scheme); Lott–Sturm–Villani synthetic Ricci bounds; Caffarelli's regularity theory
Minimises the cost $\int c(x,y)\,d\pi(x,y)$ over measures $\pi$ with marginals $\mu,\nu$. For $c=|x-y|^2$ on $\mathbb R^n$ and $\mu$ absolutely continuous with finite second moments, the unique optimal plan is given by the gradient of a convex function, which solves a Monge–Ampère equation. The optimal cost defines the Wasserstein distance $W_2$ on probability measures. The heat equation is the gradient flow of entropy in $W_2$, and convexity of entropy along geodesics characterises lower Ricci bounds, also in metric measure spaces.

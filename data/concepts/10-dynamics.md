## ode
Picard–Lindelöf theorem | thm | general-topology
If $f(t,x)$ is continuous and locally Lipschitz in $x$, then $\dot x=f(t,x)$, $x(t_0)=x_0$ has a unique maximal solution. It is the fixed point of $x\mapsto x_0+\int_{t_0}^tf(s,x(s))ds$. A maximal solution that is not global leaves every compact set.
Matrix exponential | def | lie-groups
$e^{tA}=\sum t^nA^n/n!$ solves $\dot x=Ax$. $e^{A+B}=e^Ae^B$ if $AB=BA$. All solutions tend to 0 as $t\to\infty$ iff all eigenvalues of $A$ have negative real part.
Lyapunov function | def | control-theory
$V$ with a strict minimum at an equilibrium and $\dot V\le0$ along solutions implies stability; $\dot V<0$ elsewhere implies asymptotic stability. A converse holds for asymptotically stable equilibria (Massera, Kurzweil).
Poincaré–Bendixson theorem | thm | dynamical-systems
A nonempty compact limit set of a $C^1$ flow in the plane without equilibria is a periodic orbit. Chaotic behaviour of flows thus requires dimension at least 3 or nontrivial topology.
Floquet theory | thm | hamiltonian-systems
For $\dot x=A(t)x$ with $A$ of period $T$ a fundamental matrix is $P(t)e^{tB}$ with $P$ periodic. Stability is decided by the eigenvalues of the monodromy matrix $e^{TB}$.
Hilbert's sixteenth problem | conj | real-algebraic-geometry
Second part: is the number of limit cycles of $\dot x=P(x,y)$, $\dot y=Q(x,y)$ bounded in terms of $\max(\deg P,\deg Q)$? Each system has finitely many (Écalle, Ilyashenko; a gap in the latter's proof has been reported). For degree 2 four occur and no bound is established; a finite bound for each degree was announced in September 2026 (OpenAI, not yet refereed; the Lean files cover only quintic Liénard systems).
Gronwall's inequality | thm |
If $u(t)\le a+\int_0^tb(s)u(s)ds$ with $b\ge0$ and $u,b$ continuous, then $u(t)\le a\exp\int_0^tb$. It gives uniqueness and continuous dependence on data.
Green's function | def | distribution-theory
The kernel $G(x,y)$ with $L_xG=\delta_y$ and given boundary conditions, so that $u(x)=\int G(x,y)f(y)dy$ solves $Lu=f$. For $-u''$ on $[0,1]$ with zero boundary values, $G(x,y)=\min(x,y)(1-\max(x,y))$.

## isomonodromy
Painlevé property | def | integrable-systems
The only movable singularities of solutions are poles. Among equations $y''=R(z,y,y')$, $R$ rational in $y,y'$, exactly six families have it and are not reducible to linear equations or elliptic functions. $y''=6y^2+z$ is the first.
Frobenius manifold | def | enumerative-geometry singularity-theory
A manifold with a flat metric and a commutative associative product on the tangent spaces, given locally by third derivatives of a potential $F$ satisfying the WDVV equations (Dubrovin). Quantum cohomology and unfoldings of singularities give examples.

## pde
Heat equation | def | brownian-motion
$u_t=\Delta u$. On $\mathbb R^n$ solutions are $u(t,x)=(4\pi t)^{-n/2}\int e^{-|x-y|^2/4t}u_0(y)dy$, smooth for $t>0$. Solutions are unique under the growth bound $|u|\le Ce^{c|x|^2}$ (Tychonoff) but not in general.
Wave equation | def |
$u_{tt}=c^2\Delta u$. In dimension 1 $u=f(x-ct)+g(x+ct)$. The solution at $(t,x)$ depends only on data in the ball $B_{ct}(x)$, and in odd dimension $\ge3$ only on its boundary. $\int|u_t|^2+c^2|\nabla u|^2$ is conserved.
Laplace equation | def | potential-theory
$\Delta u=0$, or with a source Poisson's equation $-\Delta u=f$. Weakly harmonic functions are smooth (Weyl's lemma). It is the Euler–Lagrange equation of $\int|\nabla u|^2$.
Weak solution | def | function-spaces
$u$ satisfying the equation after multiplication by test functions and integration by parts, e.g. $\int\nabla u\cdot\nabla\varphi=\int f\varphi$ for all $\varphi\in H_0^1$. Existence follows from functional analysis; uniqueness and regularity are separate questions.
Lax–Milgram theorem | thm | functional-analysis numerical-pde
A bounded coercive bilinear form $a$ on a Hilbert space represents each functional: there is a unique $u$ with $a(u,v)=\ell(v)$ for all $v$, and $\|u\|\le\|\ell\|/\alpha$.
Cauchy–Kovalevskaya theorem | thm | complex-analysis
A Cauchy problem with analytic coefficients and data on a noncharacteristic analytic hypersurface has a unique analytic solution near it. It says nothing on continuous dependence: for Laplace's equation this fails (Hadamard).
Maximum principle | thm | elliptic-pde
If $Lu=a_{ij}\partial_{ij}u+b_i\partial_iu\ge0$ with $L$ uniformly elliptic with bounded coefficients on a bounded domain, $u$ attains its maximum on the boundary, and if it does so inside a connected domain it is constant (Hopf).

## elliptic-pde
Elliptic regularity | thm | function-spaces
If $Lu=f$ with $L$ elliptic of order $m$ with smooth coefficients and $f\in H^s_{loc}$, then $u\in H^{s+m}_{loc}$. In particular $u$ is smooth where $f$ is, and analytic if everything is.
De Giorgi–Nash–Moser theorem | thm | calculus-of-variations
Weak solutions of $\partial_i(a_{ij}\partial_ju)=0$ with bounded measurable uniformly elliptic coefficients are Hölder continuous, and nonnegative ones satisfy Harnack's inequality. For systems this fails (De Giorgi).
Monge–Ampère equation | def | optimal-transport kahler-geometry
$\det D^2u=f(x,u,\nabla u)$, elliptic on convex $u$ for $f>0$. It prescribes Gauss curvature of graphs and describes optimal maps. For $f$ bounded between positive constants strictly convex solutions are $C^{1,\alpha}$ (Caffarelli).
Allen–Cahn equation and De Giorgi's conjecture | conj | minimal-surfaces
Bounded entire solutions of $\Delta u=u^3-u$ with $\partial_nu>0$ should depend on one variable only for $n\le8$. Proved for $n=2,3$ (Ghoussoub–Gui, Ambrosio–Cabré), for $4\le n\le8$ under a limit condition (Savin); false for $n\ge9$ (del Pino–Kowalczyk–Wei). An unconditional proof for $n=8$, hence for $n\le8$, was announced in September 2026 (OpenAI, not refereed, without a formalisation).
Obstacle problem | def | calculus-of-variations
Minimise $\int|\nabla u|^2$ among $u\ge\psi$. Solutions are $C^{1,1}$ for smooth $\psi$. The boundary of $\{u=\psi\}$ is smooth outside a singular set, which generically is small (Caffarelli; Figalli–Ros-Oton–Serra).

## parabolic-pde
Reaction–diffusion equation | def | mathematical-biology
$u_t=D\Delta u+f(u)$. Different diffusion rates may destabilise a homogeneous state stable for the kinetics (Turing). For scalar equations comparison principles hold and fronts with $f=u(1-u)$ spread at speed $2\sqrt D$.
Porous medium equation | def | optimal-transport
$u_t=\Delta(u^m)$, $m>1$, $u\ge0$. Diffusion degenerates at $u=0$, so compact supports spread at finite speed. The self-similar Barenblatt solutions describe the long-time behaviour. It is a gradient flow in the Wasserstein space (Otto).

## hyperbolic-pde
Nonlinear wave equations and the null condition | thm | general-relativity
In $\mathbb R^{3+1}$, $\Box u=Q(\partial u,\partial u)$ has global solutions for small smooth localised data if $Q(\xi,\xi)=0$ for null $\xi$ (Christodoulou, Klainerman). For $\Box u=(\partial_tu)^2$ all nontrivial compactly supported data lead to blow-up (John).
Characteristics | def | conservation-laws
Hypersurfaces on which the Cauchy problem is degenerate, given by $p_m(x,\nabla\varphi)=0$ for the principal symbol. First-order scalar equations reduce to ordinary differential equations along characteristic curves. Singularities of solutions travel along them.

## conservation-laws
Burgers's equation | def | kpz-universality
$u_t+uu_x=\nu u_{xx}$. For $\nu>0$ it is transformed into the heat equation by $u=-2\nu\partial_x\log\varphi$ (Cole–Hopf). For $\nu=0$ smooth solutions break down at time $-1/\min u_0'$ if this is positive.
Entropy solution | def |
A weak solution with $\partial_t\eta(u)+\operatorname{div}q(u)\le0$ for each convex entropy $\eta$ with flux $q$. For scalar laws it exists uniquely for bounded data (Kruzhkov), and is the limit of vanishing viscosity. For multidimensional Euler systems uniqueness fails (De Lellis–Székelyhidi).

## dispersive-pde
Nonlinear Schrödinger equation | def | quantum-mechanics
$iu_t+\Delta u=\pm|u|^{p-1}u$. Mass and energy are conserved. For the focusing sign and $p\ge1+4/n$ solutions of negative energy with finite variance blow up (Glassey). It is integrable for $n=1$, $p=3$. It is the mean-field limit of many bosons (Erdős–Schlein–Yau).
Korteweg–de Vries equation | def | integrable-systems
$u_t+u_{xxx}+6uu_x=0$, with solitons $u=\frac c2\operatorname{sech}^2(\frac{\sqrt c}2(x-ct))$, that pass through each other with a phase shift. It is well posed in $H^s(\mathbb R)$ exactly for $s\geq-1$ (Killip–Vişan).
Strichartz estimate | thm | harmonic-analysis
$\|e^{it\Delta}f\|_{L^q_tL^r_x}\le C\|f\|_{L^2}$ for $\frac2q+\frac nr=\frac n2$, $q,r\ge2$, $(q,r,n)\ne(2,\infty,2)$. The endpoint is due to Keel and Tao. For $q=r$ it is a restriction theorem for the paraboloid.
Soliton | def | algebraic-curves
A localised wave of permanent shape. The soliton resolution conjecture asserts that generic solutions decompose for large time into finitely many solitons and a dispersive part. Known for integrable equations and for radial energy-critical waves (Duyckaerts–Kenig–Merle, Jendrej–Lawrie).

## fluid-dynamics
Navier–Stokes equations | def | numerical-pde
$u_t+(u\cdot\nabla)u=\nu\Delta u-\nabla p+f$, $\operatorname{div}u=0$. Leray proved global existence of weak solutions in $\mathbb R^3$ (1934). They are smooth as long as $u\in L^\infty_tL^3_x$ (Escauriaza–Seregin–Šverák).
Navier–Stokes regularity problem | conj |
Do smooth, rapidly decaying divergence-free initial data on $\mathbb R^3$ always lead to global smooth solutions? It is a Millennium problem. Blow-up without force was announced in November 2026 (Alpöge–Buckmaster, with Lean code) and is not confirmed. Tao constructed blow-up for an averaged equation with the same energy identity. Weaker classes of solutions are not unique (Buckmaster–Vicol).
Euler equations | def | symplectic-geometry
$u_t+(u\cdot\nabla)u=-\nabla p$, $\operatorname{div}u=0$: geodesics of the $L^2$ metric on volume-preserving diffeomorphisms (Arnold). Vorticity is transported in dimension 2. In dimension 3 blow-up occurs for $C^{1,\alpha}$ data with small $\alpha>0$ (Elgindi); with boundary, smooth data also blow up (Chen–Hou, computer-assisted). For smooth periodic data without boundary blow-up was announced in November 2026 (Alpöge–Buckmaster–Coiculescu, preprint with a Lean formalisation).
Onsager's conjecture | thm | differential-topology
Weak solutions of the Euler equations in $C^{0,\alpha}$ conserve energy if $\alpha>\frac13$ (Constantin–E–Titi), and for each $\alpha<\frac13$ there are solutions that do not (Isett 2016, by convex integration).

## kinetic-theory
Boltzmann equation | def | statistical-mechanics
$\partial_tf+v\cdot\nabla_xf=\int\int(f'f'_*-ff_*)B\,d\sigma\,dv_*$. Collision invariants $1,v,|v|^2$ give conservation laws. $\int f\log f$ is nonincreasing and stationary only at Maxwellians, up to dependence on $x$.

## inverse-problems
Calderón problem | thm | elliptic-pde
Determine $\gamma$ in $\operatorname{div}(\gamma\nabla u)=0$ from boundary voltages and currents. Unique for $n\ge3$ and smooth or Lipschitz $\gamma$ (Sylvester–Uhlmann; Caro–Rogers), and for $n=2$ and $\gamma\in L^\infty$. Stability is only logarithmic (Alessandrini). For anisotropic $\gamma$ diffeomorphisms are an obstruction.
Tikhonov regularisation | algo | high-dimensional-statistics
Replaces an ill-posed equation $Ax=y$ by minimising $\|Ax-y\|^2+\alpha\|x\|^2$, solved by $(A^*A+\alpha)^{-1}A^*y$. If the noise level $\delta\to0$ with $\alpha\to0$ and $\delta^2/\alpha\to0$, solutions converge to the one of least norm.

## dynamical-systems
Lyapunov exponent | def | ergodic-theory
$\lim\frac1n\log\|Df^n(x)v\|$. For an invariant probability measure and $\log^+\|Df^{\pm1}\|$ integrable, it exists for almost all $x$ and all $v\ne0$ and takes at most $\dim M$ values (Oseledets). Positivity indicates sensitive dependence.
Topological entropy | def | information-theory
$h(f)=\lim_{\varepsilon\to0}\limsup\frac1n\log N(n,\varepsilon)$, with $N$ the greatest number of orbits of length $n$ distinguishable at scale $\varepsilon$. It is the supremum of measure entropies over invariant probability measures (variational principle).
Attractor | def | fractal-geometry
A compact invariant set to which nearby orbits converge. The Lorenz equations have a strange attractor, of dimension numerically about $2.06$; Tucker (1999) proved with computer assistance that it is described by the geometric model.
Period three theorem | thm | combinatorics-on-words
Order $3\succ5\succ7\succ\cdots\succ2\cdot3\succ2\cdot5\succ\cdots\succ4\succ2\succ1$. If a continuous map of an interval has a point of least period $m$ and $m\succ n$, it has one of period $n$ (Sharkovskii). Conversely each nonempty final segment of the order is the set of least periods of some such map.
Hartman–Grobman theorem | thm | ode
Near a hyperbolic fixed point a $C^1$ diffeomorphism is conjugate by a homeomorphism to its derivative; likewise for flows. The conjugacy is smooth if eigenvalues satisfy no resonances (Sternberg).
Rotation number | def | diophantine-approximation
$\rho(f)=\lim\frac{F^n(x)-x}n\bmod1$ for an orientation-preserving circle homeomorphism with lift $F$. It is rational iff there is a periodic point. A $C^2$ diffeomorphism with irrational $\rho$ is conjugate to a rotation (Denjoy), smoothly so for Diophantine $\rho$ (Herman, Yoccoz).
Conley index | def | algebraic-topology morse-theory
A pointed homotopy type attached to an isolated invariant set of a flow, invariant under continuation. For a hyperbolic equilibrium with $k$ unstable directions it is $S^k$. Nontriviality implies that the invariant set is nonempty.
Billiards | def | teichmuller-theory
Motion of a point in a domain with elastic reflection. Dispersing billiards are ergodic (Sinai). Billiards in sufficiently smooth convex domains with boundary of positive curvature have caustics near the boundary (Lazutkin); if the curvature vanishes at a point there are none there (Mather). Whether each triangle has a periodic trajectory is a well-known problem: yes for angles up to 100° (Schwartz) and 112.3° (Tokarsky–Garber–Marinov–Moore, computer-assisted); a proof for all polygons was announced in June 2026 (Forni, preprint).

## ergodic-theory
Birkhoff's ergodic theorem | thm | probability-theory
For measure-preserving $T$ on a probability space and $f\in L^1$, $\frac1n\sum_{k<n}f\circ T^k$ converges almost everywhere to the conditional expectation on invariant sets. The strong law of large numbers is a special case.
Ergodicity | def |
Invariant sets have measure 0 or 1. Each invariant probability measure on a compact metric space is a unique mixture of ergodic ones. Irrational rotations are ergodic but not mixing; Bernoulli shifts are mixing.
Kolmogorov–Sinai entropy | def | information-theory
$h_\mu(T)=\sup_\xi\lim\frac1nH(\bigvee_{k<n}T^{-k}\xi)$, attained by a generating partition. For smooth maps of compact manifolds it is at most the integral of the sum of positive Lyapunov exponents (Ruelle), with equality for volume and $C^{1+\alpha}$ (Pesin).
Furstenberg correspondence principle | thm | additive-combinatorics
For $A\subset\mathbb Z$ of positive upper density there are a measure-preserving system and $E$ with $\mu(E)=\bar d(A)$ and $\bar d(\bigcap(A-n_i))\ge\mu(\bigcap T^{-n_i}E)$. It converts recurrence to patterns in $A$.
Orbit equivalence | def | von-neumann-algebras
Actions of $\Gamma,\Lambda$ on probability spaces with an isomorphism mapping orbits to orbits. All free ergodic probability-measure-preserving actions of countably infinite amenable groups are equivalent (Dye, Ornstein–Weiss); countable nonamenable groups have continuum many inequivalent ones (Epstein).
Furstenberg's x2 x3 conjecture | conj | elementary-number-theory
The only nonatomic probability measure on $\mathbb R/\mathbb Z$ that is ergodic for the joint action of $x\mapsto2x$ and $x\mapsto3x$ is Lebesgue measure. Known if some element has positive entropy (Rudolph). The closed invariant sets are finite or everything (Furstenberg).

## hyperbolic-dynamics
Anosov diffeomorphism | def | low-dimensional-topology
$TM=E^s\oplus E^u$, uniformly contracted and expanded. $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ on $\mathbb T^2$ is the standard example. They are structurally stable. All known ones are conjugate to automorphisms of infranilmanifolds.
Smale horseshoe | def | symbolic-dynamics
A square stretched and folded over itself; the invariant set is a Cantor set on which the map is conjugate to the full 2-shift. It occurs near each transverse homoclinic point (Smale–Birkhoff).
SRB measure | def | statistical-mechanics
An invariant measure with absolutely continuous conditional measures on unstable manifolds. For Axiom A attractors it describes time averages for Lebesgue almost all points in the basin (Sinai, Ruelle, Bowen). It is an equilibrium state for $-\log|\det Df|_{E^u}|$.

## complex-dynamics
Mandelbrot set | def | fractal-geometry
$\{c\in\mathbb C:z\mapsto z^2+c\text{ has bounded orbit of }0\}$, compact, connected (Douady–Hubbard), with boundary of dimension 2 (Shishikura). Local connectivity would imply that hyperbolic parameters are dense; density is known for real $c$ (Lyubich, Graczyk–Świątek).
Julia set | def |
The complement of the largest open set where iterates are equicontinuous; the closure of the repelling periodic points. For polynomials it is the boundary of the basin of $\infty$. There are quadratic ones of positive area (Buff–Chéritat) and noncomputable ones (Braverman–Yampolsky).

## symbolic-dynamics
Subshift of finite type | def | linear-algebra
Bi-infinite paths in a finite directed graph with adjacency matrix $M$. The number of points of period $n$ is $\operatorname{tr}M^n$, the zeta function is $1/\det(1-tM)$, and entropy is $\log$ of the spectral radius.
Cellular automaton | def | computability-theory
A continuous map of $A^{\mathbb Z^d}$ commuting with shifts, given by a local rule. If it is injective it is bijective; it is surjective iff injective on finite configurations (Moore, Myhill). Rule 110 and Conway's Game of Life are Turing complete.

## bifurcation-theory
Hopf bifurcation | thm | ode
If a simple pair of eigenvalues $\alpha(\lambda)\pm i\omega(\lambda)$ of an equilibrium crosses the imaginary axis with $\alpha'(0)\ne0$, $\omega(0)\neq0$ and no other lies on it, a one-parameter family of periodic orbits emerges, stable or not by the sign of a cubic coefficient.
Logistic map | def | ergodic-theory
$x\mapsto rx(1-x)$ on $[0,1]$. Period doublings accumulate at $r\approx3.5699$ with ratio $\delta\approx4.669$. For almost each $r$ the map has a periodic attractor or an absolutely continuous invariant measure (Lyubich); both sets have positive measure (Jakobson).

## hamiltonian-systems
KAM theorem | thm | diophantine-approximation
For a sufficiently small smooth perturbation of a nondegenerate integrable Hamiltonian system, invariant tori with frequencies satisfying $|\langle k,\omega\rangle|\ge\gamma|k|^{-\tau}$ persist, deformed; the measure of the complement tends to 0 with the perturbation.
Arnold–Liouville theorem | thm | symplectic-geometry
Let $F_1=H,\dots,F_n$ commute under the Poisson bracket and be independent on a compact connected common level. The level is a torus, and near it there are coordinates $(I,\theta)$ with $\dot I=0$, $\dot\theta=\omega(I)$.
Three-body problem | def | classical-mechanics
The motion of three masses under Newtonian attraction. There is no complete set of analytic integrals (Poincaré). Central configurations are the solutions of Euler and Lagrange. Oscillatory motions exist (Sitnikov, Alekseev). For $n$ positive masses, finiteness of the number of planar central configurations is known for $n\le4$ (Hampton–Moeckel) and for generic masses if $n=5$ (Albouy–Kaloshin); for all masses with $n=5$ it was announced in October 2026 (Chen–Tong, Tomar, Liu–Liu, preprints).

## integrable-systems
Lax pair | def | operator-theory
Operators with $\dot L=[M,L]$, so $L(t)$ is conjugate to $L(0)$ and its eigenvalues are conserved. With a spectral parameter, $L(z)$ defines a spectral curve on whose Jacobian the flow is linear.
Toda lattice | def | lie-algebras
Particles on a line with $H=\frac12\sum p_i^2+\sum e^{q_i-q_{i+1}}$. The Lax matrix is tridiagonal (Flaschka). It is solved by factorisation in $GL_n$ (Kostant), and at integer times performs the QR algorithm (Symes).
KP hierarchy | def | symmetric-functions
Infinite system of commuting flows on pseudodifferential operators $L=\partial+u_1\partial^{-1}+\cdots$. Solutions are given by tau functions $u=2\partial_x^2\log\tau$, with coefficients in Schur functions satisfying Plücker relations (Sato).

## homogeneous-dynamics
Ratner's theorems | thm | lie-groups
For a lattice $\Gamma\subset G$ and a subgroup $U$ generated by unipotent one-parameter groups: orbit closures on $G/\Gamma$ are homogeneous, ergodic invariant probability measures are homogeneous, and unipotent orbits are equidistributed in their closures.
Oppenheim conjecture | thm | quadratic-forms
An indefinite nondegenerate real quadratic form in $n\ge3$ variables that is not proportional to a rational one takes values arbitrarily near 0 at nonzero integer points, and its values on $\mathbb Z^n$ are dense in $\mathbb R$ (Margulis 1987).

## optimal-transport
Wasserstein distance | def | metric-geometry
$W_p(\mu,\nu)=\inf_\pi(\int d(x,y)^pd\pi)^{1/p}$ over couplings. It metrises weak convergence with convergence of $p$-th moments. $W_1(\mu,\nu)=\sup\int f\,d(\mu-\nu)$ over 1-Lipschitz $f$ (Kantorovich–Rubinstein).
Brenier's theorem | thm | convex-analysis
For $\mu$ absolutely continuous and $\mu,\nu$ with finite second moments on $\mathbb R^n$, there is a unique optimal map for $|x-y|^2$, and it is $\nabla\varphi$ with $\varphi$ convex. Each vector field $u$ on $\Omega$, nondegenerate, factors as $\nabla\varphi\circ s$ with $s$ measure-preserving.
Sinkhorn algorithm | algo | numerical-linear-algebra
Alternately rescales rows and columns of $K_{ij}=e^{-c_{ij}/\varepsilon}$ to given marginals. It converges linearly in Hilbert's projective metric to the optimal plan with entropic penalty $\varepsilon$, which approximates optimal transport.

# app | Applied & Computational Mathematics | #b3a68c

## numerical-analysis | Numerical analysis | 3 | 65
near: numerical-linear-algebra numerical-pde approximation-theory ode
pre: real-analysis linear-algebra
thm: Lax equivalence theorem; Dahlquist's barriers; Newton–Kantorovich theorem; Gauss quadrature
Designs and analyses algorithms for problems of continuous mathematics. The error is separated into conditioning, a property of the problem, and stability, a property of the algorithm. For a well-posed linear initial value problem a consistent difference scheme converges iff it is stable. Newton's method converges quadratically near a simple zero. Runge–Kutta methods are described by rooted trees, whose algebra (the Butcher group) is a group of characters of a Hopf algebra. Symplectic integrators nearly preserve energy over exponentially long times.

## numerical-linear-algebra | Numerical linear algebra | 2 | 65F
near: numerical-analysis linear-algebra random-matrix-theory high-dimensional-statistics
pre: linear-algebra numerical-analysis
thm: Backward stability of Householder QR (Wilkinson); Eckart–Young theorem; Convergence of conjugate gradients; Global convergence of shifted QR (Banks–Garza-Vargas–Srivastava)
Studies algorithms for linear systems, least squares, eigenvalues and singular values in finite precision. The relative error in $Ax=b$ is controlled by the condition number $\kappa(A)=\|A\|\|A^{-1}\|$. For symmetric positive definite $A$ the error of conjugate gradients decreases at least like $2\left(\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\right)^k$ in the energy norm. The best rank $k$ approximation is obtained by truncating the singular value decomposition; randomised projections compute it nearly optimally. For nonnormal matrices pseudospectra are more informative than eigenvalues.

## numerical-pde | Numerical PDE & finite elements | 2 | 65M, 65N
near: numerical-analysis elliptic-pde conservation-laws function-spaces pde
pre: numerical-analysis elliptic-pde
thm: Céa's lemma; Bramble–Hilbert lemma; Babuška–Brezzi condition; Courant–Friedrichs–Lewy condition; Godunov's theorem; Finite element exterior calculus
Approximates solutions of partial differential equations by finite-dimensional problems. The finite element method solves the weak formulation in a space $V_h$ of piecewise polynomials; for coercive problems the error is at most a constant times the best approximation error in $V_h$. Saddle point problems need an inf–sup condition, for which discretisations of the de Rham complex (Arnold–Falk–Winther) give a systematic explanation. Linear monotone schemes for conservation laws are at most first order accurate. Multigrid solves elliptic systems in linear time.

## convex-optimization | Convex optimisation | 3 | 90C25
near: convex-analysis linear-integer-programming high-dimensional-statistics control-theory
pre: convex-analysis linear-algebra
thm: Karush–Kuhn–Tucker theorem; Nesterov's accelerated gradient method; Nesterov–Nemirovski interior point theory; Lasserre hierarchy
Minimises convex functions over convex sets, where each local minimum is global. Under Slater's condition the optimal value equals that of the dual problem, and optimality is characterised by multipliers. For functions with Lipschitz gradient, gradient descent has error $O(1/k)$ after $k$ steps and accelerated methods $O(1/k^2)$, which is optimal for first-order methods in high dimension. Interior point methods solve linear and semidefinite programs in polynomial time to given accuracy. Sums of squares yield semidefinite relaxations of polynomial problems.

## linear-integer-programming | Linear & combinatorial optimisation | 2 | 90C05, 90C27
near: convex-optimization polytopes algorithms matroid-theory
pre: linear-algebra
thm: Strong duality theorem; Khachiyan's ellipsoid theorem; Lenstra's theorem; Edmonds's matching polytope theorem; Fiorini et al. extension complexity
Optimises linear functions over polyhedra or their integer points. If $\max\{c^Tx:Ax\le b\}$ is finite it equals $\min\{b^Ty:A^Ty=c,\,y\ge0\}$. Linear programming is solvable in polynomial time; the simplex method is exponential in the worst case for the common pivot rules but polynomial under small random perturbations (Spielman–Teng). Integer programming is NP-hard, and polynomial in fixed dimension. Totally unimodular systems have integral polyhedra. The travelling salesman polytope has no extended formulation of polynomial size.

## control-theory | Control theory | 2 | 93
near: ode stochastic-control sub-riemannian-geometry convex-optimization
pre: ode linear-algebra
thm: Pontryagin's maximum principle; Kalman rank condition; Lions's Hilbert uniqueness method; Brockett's necessary condition; Youla parametrisation
Studies systems $\dot x=f(x,u)$ whose input $u$ may be chosen. A linear system $\dot x=Ax+Bu$ on $\mathbb R^n$ is controllable iff $\operatorname{rank}(B,AB,\dots,A^{n-1}B)=n$. For nonlinear systems, accessibility is decided by Lie brackets of vector fields. Optimal controls maximise a Hamiltonian along a solution of the adjoint equation (Pontryagin). With linear dynamics and quadratic cost the optimal control is a linear feedback obtained from a Riccati equation. Not every controllable system is stabilisable by continuous state feedback.

## stochastic-control | Stochastic control & mean field games | 1 | 93E20, 91A16
near: control-theory stochastic-calculus viscosity-solutions mathematical-finance game-theory
pre: stochastic-calculus control-theory
thm: Dynamic programming principle; Pardoux–Peng theorem on BSDEs; Lasry–Lions uniqueness; Cardaliaguet–Delarue–Lasry–Lions master equation
Optimises expected cost for diffusions $dX=b(X,\alpha)dt+\sigma(X,\alpha)dB$. The value function satisfies the Hamilton–Jacobi–Bellman equation in the viscosity sense. Backward stochastic differential equations prescribe the terminal value and yield a nonlinear Feynman–Kac formula. In mean field games a representative agent reacts to the distribution of all, which leads to a backward Hamilton–Jacobi equation coupled to a forward Fokker–Planck equation; solutions give approximate Nash equilibria for large finite populations.

## game-theory | Game theory | 2 | 91A
near: social-choice linear-integer-programming combinatorial-game-theory stochastic-control
pre: convex-analysis probability-theory
thm: Von Neumann's minimax theorem; Nash's existence theorem; Aumann's agreement theorem; Folk theorem; Shapley value; PPAD-completeness of Nash
Studies strategic interaction. In a finite two-person zero-sum game $\max_p\min_qp^TAq=\min_q\max_pp^TAq$. Every finite game has an equilibrium in mixed strategies, a profile from which no player gains by deviating alone; the proof uses the fixed point theorems of Brouwer or Kakutani. Computing one is complete for the class PPAD, even for two players (Chen–Deng). In repeated games all feasible, individually rational payoffs arise for patient players, under a dimension condition. Cooperative theory studies coalitions, the core and the Shapley value.

## social-choice | Social choice & mechanism design | 1 | 91B14, 91B03
near: game-theory boolean-functions
pre: game-theory
thm: Arrow's theorem; Gibbard–Satterthwaite theorem; Gale–Shapley theorem; Revelation principle; Myerson's optimal auction theorem
Studies the aggregation of individual preferences and the design of rules with good equilibria. With at least three alternatives and finitely many voters, a rule producing a ranking that satisfies unanimity and independence of irrelevant alternatives is a dictatorship. Every nondictatorial voting rule with at least three possible outcomes can be manipulated. Stable matchings always exist in two-sided markets and form a distributive lattice. Vickrey–Clarke–Groves mechanisms make truthful reporting a dominant strategy and are efficient.

## mathematical-finance | Mathematical finance | 1 | 91G
near: stochastic-calculus stochastic-control convex-analysis
pre: stochastic-calculus
thm: Fundamental theorem of asset pricing (Harrison–Pliska, Delbaen–Schachermayer); Black–Scholes formula; Kramkov's optional decomposition; Representation of coherent risk measures
Models prices as semimartingales. A market has no free lunch with vanishing risk iff there is an equivalent measure under which discounted (locally bounded) prices are local martingales; it is complete iff this measure is unique. In the Black–Scholes model prices of derivatives solve $V_t+\frac12\sigma^2S^2V_{SS}+rSV_S-rV=0$. In incomplete markets there is an interval of arbitrage-free prices. Coherent risk measures are suprema of expected losses over sets of probability measures. Rough volatility models use fractional processes of Hurst index below $1/2$.

## queueing-theory | Queueing & stochastic networks | 1 | 60K25, 90B22
near: markov-chains stochastic-processes network-science
pre: markov-chains
thm: Little's law; Pollaczek–Khinchin formula; Jackson's theorem; Halfin–Whitt regime
Studies systems in which customers arrive, wait and are served at random. In a stationary system the mean number present equals arrival rate times mean sojourn time, $L=\lambda W$, irrespective of distributions. A single-server queue with load $\rho<1$ is stable, and with Poisson arrivals its mean waiting time is $\frac{\rho}{1-\rho}\cdot\frac{1+c_s^2}2$ mean service times. Open networks of exponential servers have product-form stationary laws. In heavy traffic queue lengths converge to reflected Brownian motion.

## mathematical-biology | Mathematical biology | 2 | 92
near: bifurcation-theory parabolic-pde network-science markov-chains
pre: ode probability-theory
thm: Turing instability; Kermack–McKendrick threshold theorem; KPP–Fisher wave speed; Kingman's coalescent; Deficiency zero theorem (Feinberg–Horn–Jackson)
Formulates and analyses models of biological processes. In the epidemic model $\dot S=-\beta SI$, $\dot I=\beta SI-\gamma I$ the infection grows initially iff $\beta S_0/\gamma>1$. Diffusion can destabilise a homogeneous equilibrium that is stable without it, giving patterns. The equation $u_t=Du_{xx}+ru(1-u)$ has travelling waves exactly for speeds $\ge2\sqrt{rD}$. Genealogies in large neutral populations converge to a coalescent in which each pair of lineages merges at rate 1. Certain chemical reaction networks have a unique stable equilibrium for all rate constants.

## network-science | Network science | 1 | 05C82, 91D30
near: random-graphs spectral-graph-theory mathematical-biology queueing-theory
pre: graph-theory probability-theory
thm: Bollobás–Riordan–Spencer–Tusnády degree theorem; Molloy–Reed criterion; Kleinberg's navigability theorem; Stochastic block model threshold (Mossel–Neeman–Sly, Massoulié)
Studies models of large empirical networks and processes on them. In preferential attachment graphs the proportion of vertices of degree $k$ decays like $k^{-3}$ in the basic model. A random graph with given degree sequence has a giant component iff $\sum k(k-2)p_k>0$, under regularity conditions. In the symmetric two-community block model with edge probabilities $a/n$ within and $b/n$ between communities, partial recovery is possible iff $(a-b)^2>2(a+b)$. Claims that real networks follow power laws often fail statistical tests.

## signal-processing | Compressed sensing & sampling | 1 | 94A12, 94A20
near: wavelets high-dimensional-statistics convex-optimization inverse-problems
pre: fourier-analysis linear-algebra probability-theory
thm: Whittaker–Shannon sampling theorem; Candès–Romberg–Tao and Donoho recovery theorems; Donoho–Tanner phase transition; Landau's density theorem
Studies recovery of signals from limited measurements. A function in $L^2(\mathbb R)$ with Fourier transform supported in $[-B,B]$ is determined by its values at the points $n/2B$. A vector $x\in\mathbb R^N$ with $s$ nonzero entries is recovered exactly from $m\ge Cs\log(N/s)$ random Gaussian measurements $y=Ax$ with high probability by minimising $\|x\|_1$ subject to $Ax=y$; sufficient is the restricted isometry property. Low-rank matrices are recovered similarly by minimising the nuclear norm.

## theory-deep-learning | Mathematics of neural networks | 1 | 68T07
near: empirical-processes convex-optimization approximation-theory random-matrix-theory
pre: empirical-processes approximation-theory
thm: Universal approximation theorem (Cybenko, Hornik, Leshno et al.); Neural tangent kernel limit (Jacot–Gabriel–Hongler); Barron's theorem; Benign overfitting (Bartlett et al.)
Studies function classes $x\mapsto W_L\sigma(W_{L-1}\cdots\sigma(W_1x))$ and their training by gradient methods. One hidden layer is dense in $C(K)$ for compact $K$ iff the continuous activation $\sigma$ is not a polynomial (with biases). Some functions computed by small deep networks need exponentially larger shallow ones (Telgarsky, Eldan–Shamir). In a suitable infinite-width limit training is linear and equals kernel regression; in the mean-field scaling it is a Wasserstein gradient flow. Why overparametrised networks generalise is only partially explained.

## continuum-mechanics | Elasticity & continuum mechanics | 1 | 74
near: calculus-of-variations fluid-dynamics numerical-pde homogenization
pre: pde calculus-of-variations
thm: Korn's inequality; Ball's existence theorem; Friesecke–James–Müller rigidity theorem; Eshelby's inclusion theorem
Describes deformable bodies by a deformation $y:\Omega\to\mathbb R^3$. In hyperelasticity equilibrium states minimise $\int_\Omega W(\nabla y)\,dx$ with $W$ invariant under rotations and $W(F)\to\infty$ as $\det F\to0^+$, hence not convex; Ball proved existence of minimisers for polyconvex $W$. Linear elasticity is well posed by Korn's inequality $\|\nabla u\|_{L^2}\le C(\|e(u)\|_{L^2}+\|u\|_{L^2})$ with $e(u)$ the symmetrised gradient. Plate and shell theories are obtained as $\Gamma$-limits for vanishing thickness. Nonconvex energies model microstructure in martensites.

## data-assimilation | Filtering & data assimilation | 1 | 93E11, 62M20
near: stochastic-calculus bayesian-statistics inverse-problems control-theory
pre: stochastic-calculus bayesian-statistics
thm: Kalman–Bucy filter; Zakai and Kushner–Stratonovich equations; Del Moral's convergence theorems for particle filters
Estimates the state of a dynamical system from noisy observations. For linear dynamics with Gaussian noise the conditional law of the state given the observations is Gaussian, with mean and covariance given recursively by the Kalman filter. In the nonlinear case the unnormalised conditional density solves a linear stochastic partial differential equation (Zakai), and finite-dimensional filters exist only exceptionally. Particle filters approximate the conditional law by weighted samples, with error $O(N^{-1/2})$ but with constants typically exponential in the dimension.

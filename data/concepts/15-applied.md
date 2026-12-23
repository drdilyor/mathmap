## numerical-analysis
Runge–Kutta methods | algo | ode
One-step methods for $\dot y=f(t,y)$ with several evaluations of $f$ per step. The classical four-stage method has order 4. An explicit one of order $p\ge5$ needs more than $p$ stages (Butcher). Gauss methods with $s$ stages have order $2s$ and preserve quadratic invariants.
Condition number | def | numerical-linear-algebra
The factor by which relative errors in data may be amplified in the result; for linear systems $\|A\|\|A^{-1}\|$, the inverse relative distance to singular matrices. An algorithm is backward stable if its result is exact for data perturbed by rounding.
Interpolation | def | approximation-theory
A unique polynomial of degree $\le n$ takes given values at $n+1$ distinct points. For equidistant points interpolants of $1/(1+25x^2)$ on $[-1,1]$ diverge (Runge). Cubic splines with prescribed end slopes have error $O(h^4)$ for $C^4$ functions; natural ones in general only $O(h^2)$ near the ends.
Gaussian quadrature | algo | orthogonal-polynomials
$\int fw\approx\sum_{i=1}^nw_if(x_i)$, exact for polynomials of degree $\le2n-1$ if the nodes are the zeros of the $n$-th orthogonal polynomial for $w$. The weights are positive. Nodes are eigenvalues of a Jacobi matrix (Golub–Welsch).
Monte Carlo integration | algo | probability-theory
$\frac1N\sum f(X_i)\to\int f$ with error $\sigma(f)/\sqrt N$ in any dimension. Quasi-Monte Carlo uses points of low discrepancy and has error $O((\log N)^d/N)$ for functions of bounded variation (Koksma–Hlawka).
Symplectic integrator | algo | hamiltonian-systems
A numerical scheme that is a symplectic map in each step, such as Störmer–Verlet. It is the exact flow, up to exponentially small error, of a nearby Hamiltonian, so energy errors stay bounded over exponentially long times for analytic $H$.
Interval arithmetic | algo | proof-assistants
Computes with intervals containing the exact values, rounding outwards. With Newton–Kantorovich type arguments it yields rigorous computer-assisted proofs, for instance of the Lorenz attractor and of blow-up scenarios in fluid equations.

## numerical-linear-algebra
QR algorithm | algo | linear-algebra
$A_k=Q_kR_k$, $A_{k+1}=R_kQ_k$, with shifts and reduction to Hessenberg form, computes all eigenvalues in $O(n^3)$ operations in practice. For symmetric matrices with Wilkinson's shift convergence is global.
Conjugate gradient method | algo | convex-optimization orthogonal-polynomials
Solves $Ax=b$, $A$ symmetric positive definite, by minimising the energy norm of the error over Krylov spaces $\langle b,Ab,\dots,A^{k-1}b\rangle$. In exact arithmetic it stops after at most as many steps as $A$ has distinct eigenvalues.
Krylov subspace | def | operator-theory
$K_k(A,b)=\langle b,Ab,\dots,A^{k-1}b\rangle$. Lanczos's and Arnoldi's algorithms build orthonormal bases in which $A$ is tridiagonal or Hessenberg. Convergence is governed by polynomial approximation on the spectrum, and for nonnormal $A$ not by the spectrum alone.

## numerical-pde
Finite element method | algo | elliptic-pde
Solves $a(u,v)=\ell(v)$ on a space of piecewise polynomials on a mesh. For second-order elliptic problems and degree $p$, the energy error is $O(h^p)$ for $u\in H^{p+1}$. Adaptive refinement achieves optimal rates (Stevenson; Cascón et al.).
CFL condition | thm | hyperbolic-pde
An explicit scheme for a hyperbolic equation can converge only if its numerical domain of dependence contains the true one asymptotically, for one-dimensional transport with three-point stencils $|c|\Delta t\le\Delta x$ (Courant–Friedrichs–Lewy 1928).
Multigrid method | algo | numerical-linear-algebra
Alternates smoothing iterations on a fine grid with corrections computed recursively on coarser grids. For elliptic discretisations the error is reduced by a factor independent of mesh size at a cost proportional to the number of unknowns.

## convex-optimization
KKT conditions | thm | convex-analysis
For $\min f(x)$ subject to $g_i(x)\le0$: $\nabla f+\sum\lambda_i\nabla g_i=0$, $\lambda_i\ge0$, $\lambda_ig_i=0$. They are necessary under a constraint qualification and, for convex problems, sufficient.
Semidefinite programming | algo | real-algebraic-geometry
Minimise $\operatorname{tr}(CX)$ subject to $\operatorname{tr}(A_iX)=b_i$, $X\succeq0$. It contains linear programming and is solvable to given accuracy in polynomial time under boundedness assumptions. Exact feasibility is not known to be in NP.
Lagrange duality | thm | game-theory
$\sup_{\lambda\ge0}\inf_x(f(x)+\langle\lambda,g(x)\rangle)\le\inf_{g(x)\le0}f(x)$, with equality for convex problems with a strictly feasible point (Slater). It is a minimax statement for the Lagrangian.
Interior point method | algo | linear-integer-programming
Follows minimisers of $tf+\phi$ with a self-concordant barrier $\phi$ by Newton steps as $t\to\infty$. $O(\sqrt\nu\log\frac1\varepsilon)$ steps suffice for barrier parameter $\nu$ (Nesterov–Nemirovski). For linear programs it runs in polynomial time (Karmarkar).
Sum-of-squares hierarchy | algo | approximation-hardness proof-complexity
Bounds a polynomial from below on $\{g_i\ge0\}$ by certificates $p-\gamma=\sigma_0+\sum\sigma_ig_i$ of degree $\le2d$ with $\sigma_i$ sums of squares, a semidefinite program. The bounds converge under Archimedean conditions (Putinar, Lasserre, Parrilo).
Stochastic gradient descent | algo | stochastic-processes theory-deep-learning
$x_{k+1}=x_k-\eta_kg_k$ with $E[g_k]=\nabla f(x_k)$. It converges to stationary points if $\sum\eta_k=\infty$, $\sum\eta_k^2<\infty$ under regularity (Robbins–Monro). For convex Lipschitz $f$ the error is of order $1/\sqrt k$, optimal for noisy first-order methods.

## linear-integer-programming
Simplex algorithm | algo | polytopes
Moves along edges of the feasible polyhedron to vertices of larger objective value (Dantzig 1947). Common pivot rules take exponentially many steps on perturbed cubes (Klee–Minty). Whether some rule is polynomial is open.
Linear programming duality | thm | convex-geometry
$\max\{c^Tx:Ax\le b\}=\min\{b^Ty:A^Ty=c,y\ge0\}$ if one side is finite. It is equivalent to Farkas's lemma: either $Ax\le b$ is solvable or there is $y\ge0$ with $A^Ty=0$, $b^Ty<0$.
Travelling salesman problem | def | graph-algorithms
Find a shortest closed tour through $n$ cities. NP-hard; exact solutions by cutting planes and branch and bound exist for instances with 85,900 cities. In the Euclidean plane there is a polynomial-time approximation scheme (Arora, Mitchell).
Totally unimodular matrix | def | matroid-theory
Each square submatrix has determinant $0,\pm1$. Then $\{Ax\le b,x\geq0\}$ has integral vertices for integral $b$, and conversely (Hoffman–Kruskal). Incidence matrices of directed graphs are examples; Seymour's decomposition of regular matroids gives a polynomial-time test.
Branch and bound | algo | algorithms
Splits the feasible set recursively and discards parts whose relaxation bound is worse than a known solution. With cutting planes valid for the integer hull it solves large integer programs in practice, but is exponential in the worst case.

## control-theory
Pontryagin's maximum principle | thm | calculus-of-variations
An optimal control $u^*$ maximises $H(x,p,u)=\langle p,f(x,u)\rangle-L(x,u)$ for almost all $t$, where $\dot p=-\partial_xH$ (normal case). It is a necessary condition, extending Weierstrass's condition to constrained controls.
Controllability | def | lie-algebras
Ability to steer between any two states. For $\dot x=Ax+Bu$ equivalent to $\operatorname{rank}(B,AB,\dots,A^{n-1}B)=n$ (Kalman). For $\dot x=\sum u_if_i(x)$ on a connected manifold it suffices that iterated brackets span the tangent spaces.
Linear–quadratic regulator | algo | linear-algebra
Minimises $\int_0^\infty x^TQx+u^TRu$ for $\dot x=Ax+Bu$. $u=-R^{-1}B^TPx$ with $A^TP+PA-PBR^{-1}B^TP+Q=0$. For stabilisable and detectable systems there is a unique solution $P\ge0$ that stabilises.

## stochastic-control
Hamilton–Jacobi–Bellman equation | def | viscosity-solutions
$V_t+\inf_a\{b(x,a)\cdot\nabla V+\frac12\operatorname{tr}\sigma\sigma^TD^2V+f(x,a)\}=0$ with terminal value $g$. The value function of the control problem is its viscosity solution; if smooth, minimisers $a(t,x)$ are optimal feedback.
Reinforcement learning | algo | markov-chains
Finds optimal policies in Markov decision processes from samples. Value functions are fixed points of a $\gamma$-contraction (Bellman). Tabular Q-learning converges almost surely if all state–action pairs are visited infinitely often with suitable step sizes (Watkins–Dayan).

## game-theory
Nash equilibrium | def | algebraic-topology
A profile of strategies in which no player gains by changing only their own. It exists in mixed strategies for finite games (Nash 1950), by Kakutani's fixed point theorem. Already for three players all equilibria may be irrational.
Minimax theorem | thm | linear-integer-programming
$\max_x\min_yx^TAy=\min_y\max_xx^TAy$ over probability vectors (von Neumann 1928). More generally it holds for convex–concave functions with one compact domain (Sion). It is equivalent to linear programming duality.
Shapley value | thm | social-choice
$\varphi_i(v)=\sum_{S\not\ni i}\frac{|S|!(n-|S|-1)!}{n!}(v(S\cup i)-v(S))$, the only efficient, symmetric, additive rule giving nothing to null players in cooperative games with transferable utility.
Prisoner's dilemma | def |
Two-player game in which defection strictly dominates although mutual cooperation is better for both. In finite repetition only defection survives in equilibrium; in infinite repetition with little discounting cooperation is an equilibrium outcome.
Evolutionarily stable strategy | def | mathematical-biology ode
$x$ with $u(x,x)>u(y,x)$, or equality and $u(x,y)>u(y,y)$, for all $y\ne x$ (Maynard Smith–Price). It is an asymptotically stable rest point of the replicator dynamics $\dot x_i=x_i((Ax)_i-x^TAx)$.

## social-choice
Arrow's impossibility theorem | thm | set-theory
For at least three alternatives and finitely many voters, a map from profiles of rankings to rankings that respects unanimity and independence of irrelevant alternatives is dictatorial. For infinite electorates ultrafilters give other rules.
Gale–Shapley algorithm | algo | graph-algorithms
Finds a stable matching between two sides with preference lists: one side proposes, the other tentatively accepts its best offer. The result is optimal for each proposer among stable matchings, and truthful reporting is dominant for proposers.
Vickrey–Clarke–Groves mechanism | algo | mathematical-finance
Chooses the outcome maximising the sum of reported values and charges each agent the loss imposed on the others. Truth-telling is dominant. For one object it is the second-price auction.

## mathematical-finance
Black–Scholes formula | thm | parabolic-pde
The arbitrage-free price of a call is $SN(d_1)-Ke^{-rT}N(d_2)$, $d_{1,2}=\frac{\log(S/K)+(r\pm\sigma^2/2)T}{\sigma\sqrt T}$, if the price is a geometric Brownian motion with volatility $\sigma$. The drift does not appear.
Fundamental theorem of asset pricing | thm | functional-analysis
For finitely many trading times, absence of arbitrage is equivalent to existence of an equivalent martingale measure (Dalang–Morton–Willinger). In continuous time the condition is no free lunch with vanishing risk and the measure is one for local, or sigma-, martingales.

## mathematical-biology
Lotka–Volterra equations | def | ode
$\dot x=x(a-by)$, $\dot y=y(-c+dx)$. The function $dx-c\log x+by-a\log y$ is conserved, so solutions in the positive quadrant are periodic. For competitive systems of three species limit cycles occur; in dimension $\ge5$ any behaviour is possible (Smale).
SIR model | def | network-science
$\dot S=-\beta SI$, $\dot I=\beta SI-\gamma I$, $\dot R=\gamma I$ with $S+I+R=1$. The final fraction of susceptibles satisfies $s_\infty=s_0e^{-R_0(1-s_\infty)}$, $R_0=\beta/\gamma$, for few initial infected and no immune.
Turing pattern | def | parabolic-pde
A stationary inhomogeneous solution arising when unequal diffusion coefficients destabilise a homogeneous equilibrium (Turing 1952). For two species it requires an activator diffusing more slowly than the inhibitor.
Kingman's coalescent | def | stochastic-processes
Markov process on partitions in which each pair of blocks merges at rate 1. From infinitely many lineages it comes down to finitely many immediately. It is dual to the Wright–Fisher diffusion $dX=\sqrt{X(1-X)}dB$.
Hodgkin–Huxley equations | def | bifurcation-theory
Four coupled equations for membrane voltage and gating variables of a nerve fibre (1952). Reduced to two variables (FitzHugh–Nagumo) it shows excitability and relaxation oscillations. With diffusion there are travelling pulses.

## network-science
Preferential attachment | def | random-graphs
New vertices attach to existing ones with probability proportional to degree (Barabási–Albert). Degrees follow a power law with exponent 3, proved by Bollobás, Riordan, Spencer and Tusnády. The diameter is $\sim\frac{\log n}{\log\log n}$ for $m\ge2$ edges per vertex.
Small-world network | def | algorithms
Graphs with short distances and many triangles (Watts–Strogatz). In a grid with random long links with probability $\propto d^{-r}$, greedy routing finds paths of length $O(\log^2n)$ iff $r$ equals the dimension (Kleinberg).

## signal-processing
Nyquist–Shannon sampling theorem | thm | fourier-analysis
$f(t)=\sum_nf(\frac n{2B})\operatorname{sinc}(2Bt-n)$ for $f\in L^2(\mathbb R)$ with $\hat f$ supported in $[-B,B]$. With a lower sampling rate frequencies differing by multiples of the rate cannot be distinguished.
Compressed sensing | thm | banach-space-geometry
An $s$-sparse $x\in\mathbb R^N$ is recovered by $\ell^1$ minimisation from $m\sim s\log(N/s)$ random measurements (Candès–Romberg–Tao, Donoho 2004–06). Up to constants this number is necessary for stable recovery, by widths of $\ell^1$ balls.

## theory-deep-learning
Universal approximation theorem | thm | approximation-theory
Functions $\sum c_i\sigma(\langle w_i,x\rangle+b_i)$ are dense in $C(K)$, $K\subset\mathbb R^d$ compact, iff the continuous $\sigma$ is not a polynomial (Leshno–Lin–Pinkus–Schocken). For functions with $s$ derivatives $N$ units achieve error of order $N^{-s/d}$ at best under continuity of the parameter choice.
Backpropagation | algo | numerical-analysis
Computes the gradient of a composition by the chain rule from output to input, at a cost at most a small constant times that of evaluating the function. It is reverse mode automatic differentiation (Linnainmaa 1970).
Neural tangent kernel | def | functional-analysis
$\Theta(x,x')=\langle\nabla_\theta f(x),\nabla_\theta f(x')\rangle$. As width tends to infinity in a suitable parametrisation it is deterministic and constant during training, so gradient flow on squared loss is kernel regression (Jacot–Gabriel–Hongler 2018).
Transformer | def | algorithms
Architecture alternating self-attention, $\mathrm{softmax}(QK^T/\sqrt d)V$ with $Q,K,V$ linear in the tokens, and pointwise networks. With bounded precision and depth and polynomial size its functions lie in $\mathsf{TC}^0$ (Merrill–Sabharwal); with step-by-step output it can simulate Turing machines.

## data-assimilation
Kalman filter | algo | control-theory
For $x_{k+1}=Ax_k+w_k$, $y_k=Cx_k+v_k$ with Gaussian noise the conditional law of $x_k$ is $N(\hat x_k,P_k)$, where $\hat x_k$ is corrected by $K_k(y_k-C\hat x_k^-)$ and $P_k$ follows a Riccati recursion. It is optimal among linear filters without normality.

## queueing-theory
Little's law | thm | ergodic-theory
$L=\lambda W$: in a stationary system the mean number of customers equals arrival rate times mean time in the system, whatever the distributions and the service discipline.
M/M/1 queue | def | markov-chains
Poisson arrivals at rate $\lambda$, exponential service at rate $\mu$, one server. For $\rho=\lambda/\mu<1$ the stationary length is geometric, $P(n)=(1-\rho)\rho^n$, and the departure process is Poisson of rate $\lambda$ (Burke).

## continuum-mechanics
Cauchy stress theorem | thm | linear-algebra
If the contact force per area depends only on position and unit normal $n$, balance of momentum implies that it is linear in $n$: $t=\sigma n$. Balance of angular momentum gives $\sigma^T=\sigma$.

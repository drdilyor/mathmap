## numerical-analysis
Euler method | algo | ode
$y_{k+1}=y_k+hf(t_k,y_k)$ for $\dot y=f(t,y)$. If $f$ is Lipschitz in $y$ with constant $L>0$ and $|\ddot y|\le M$, then $|y(t_k)-y_k|\le\frac{hM}{2L}\left(e^{L(t_k-t_0)}-1\right)$ in exact arithmetic: a local error $O(h^2)$ per step gives a global error $O(h)$. The implicit method $y_{k+1}=y_k+hf(t_{k+1},y_{k+1})$ has the same order and better stability.
needs: picard-lindelof-theorem taylors-theorem
Lax equivalence theorem | thm | uniform-boundedness-principle
Let $\dot u=Au$ be a well-posed linear initial value problem in a Banach space and $u^{n+1}=C(\Delta t)u^n$ a consistent scheme. The scheme converges for all initial values iff it is stable: $\|C(\Delta t)^n\|\le K$ for all small $\Delta t$ and $n\Delta t\le T$ (Lax–Richtmyer 1956). Necessity follows from the uniform boundedness principle. For nonlinear problems consistency and stability must be combined in other ways.
needs: finite-difference-method semigroup-methods-for-evolution-equations
Linear multistep method | algo | generating-function
$\sum_{j=0}^k\alpha_jy_{n+j}=h\sum_{j=0}^k\beta_jf(t_{n+j},y_{n+j})$, $\alpha_k\ne0$, with polynomials $\rho(z)=\sum\alpha_jz^j$, $\sigma(z)=\sum\beta_jz^j$. It converges iff it is consistent, $\rho(1)=0$ and $\rho'(1)=\sigma(1)$, and zero-stable: the zeros of $\rho$ satisfy $|z|\le1$, those on the unit circle being simple (Dahlquist 1956). Adams methods and backward differentiation formulas (zero-stable for $k\le6$) are examples.
needs: euler-method
A-stability | def | runge-kutta-methods
A method applied to $\dot y=\lambda y$ with step $h$ depends on $z=h\lambda$; one-step methods give $y_{k+1}=R(z)y_k$. It is A-stable if solutions stay bounded for all $z$ with $\operatorname{Re}z\le0$, that is, $|R(z)|\le1$ there. Explicit Runge–Kutta methods have polynomial $R$ and are not; the implicit Euler method, $R(z)=\frac1{1-z}$, and Gauss methods are. For stiff systems, with widely different decay rates, the step is otherwise limited by the fastest one.
needs: euler-method
Dahlquist's barriers | thm | analytic-combinatorics
A zero-stable linear $k$-step method has order at most $k+2$ for even $k$, $k+1$ for odd $k$, and $k$ if it is explicit. An A-stable linear multistep method is implicit and has order at most 2; among those of order 2 the trapezoidal rule $y_{n+1}=y_n+\frac h2(f_n+f_{n+1})$ has the smallest error constant (Dahlquist 1956, 1963). Implicit Runge–Kutta methods are not subject to the second barrier.
needs: linear-multistep-method a-stability
Newton–Kantorovich theorem | thm | interval-arithmetic
Let $F:D\subset X\to Y$ be $C^1$ between Banach spaces, $D$ open convex, $F'(x_0)$ invertible, $\|F'(x_0)^{-1}F(x_0)\|\le\eta$ and $\|F'(x_0)^{-1}(F'(x)-F'(y))\|\le K\|x-y\|$ on $D$. If $K\eta\le\frac12$ and $D$ contains the closed ball about $x_0$ of radius $t^*=\frac{1-\sqrt{1-2K\eta}}K$, Newton's iteration from $x_0$ converges to a zero of $F$ in this ball, quadratically if $K\eta<\frac12$.
needs: newtons-method banach-space derivative
Backward stability | def | gaussian-elimination
An algorithm for $f$ is backward stable if the computed result is $f(\tilde x)$ with $\|\tilde x-x\|\le C\mathbf u\|x\|$, $\mathbf u$ the unit roundoff and $C$ of moderate size depending only on dimensions. The relative error is then to first order at most $C\mathbf u$ times the condition number of the problem. Computing inner products and solving triangular systems are backward stable; computing the outer product $xy^T$ is not, since the result in general has rank larger than 1.
needs: floating-point-arithmetic condition-number
Trapezoidal rule | algo | gaussian-quadrature
$T_h=h\left(\frac12f(a)+f(a+h)+\cdots+f(b-h)+\frac12f(b)\right)$, with $\int_a^bf-T_h=-\frac{b-a}{12}h^2f''(\xi)$ for $f\in C^2$. The Euler–Maclaurin formula expands the error in even powers of $h$, so extrapolation raises the order; $\frac13(4T_{h/2}-T_h)$ is Simpson's rule. For periodic $f$ analytic in $|\operatorname{Im}z|<c$ and bounded there, over a full period, the error is $O(e^{-2\pi c/h})$.
needs: riemann-integral taylors-theorem
lean: trapezoidalIntegral trapezoidalError_le_of_c2

## numerical-linear-algebra
LU decomposition | algo |
$PA=LU$ with a permutation matrix $P$, $L$ unit lower and $U$ upper triangular, computed by Gaussian elimination in $\frac23n^3+O(n^2)$ operations. An invertible $A$ has such a factorisation with $P=1$ iff all leading principal minors are nonzero. With partial pivoting $|l_{ij}|\le1$; the computation is backward stable if the entries do not grow, but the growth factor can be $2^{n-1}$ (Wilkinson).
needs: gaussian-elimination backward-stability
Cholesky decomposition | algo | normal-distribution
A Hermitian matrix $A$ is positive definite iff $A=LL^*$ with $L$ lower triangular with positive diagonal; $L$ is then unique. It costs $\frac13n^3+O(n^2)$ operations, half of an LU decomposition, and is backward stable without pivoting. The variant $A=LDL^*$ with unit triangular $L$ avoids square roots. If $z$ is a standard normal vector, $Lz$ has covariance $A$.
needs: gaussian-elimination eigenvalue
lean: LDL.lower LDL.lower_conj_diag
QR decomposition | algo | least-squares iwasawa-decomposition
$A=QR$ for an $m\times n$ matrix, $m\ge n$, with $Q$ having orthonormal columns and $R$ upper triangular; unique for $A$ of rank $n$ if $r_{ii}>0$. Householder's method applies reflections $1-2vv^*/v^*v$ and is backward stable; classical Gram–Schmidt orthogonalisation loses orthogonality. The least squares problem $\min\|Ax-b\|$ becomes $Rx=Q^*b$, avoiding $A^*A$, whose condition number is that of $A$ squared.
needs: backward-stability unitary-group
Eckart–Young theorem | thm | principal-component-analysis
For $A=\sum_i\sigma_iu_iv_i^*$ with $\sigma_1\ge\sigma_2\ge\cdots$ and $A_k=\sum_{i\le k}\sigma_iu_iv_i^*$, every $B$ of rank $\le k$ satisfies $\|A-B\|\ge\|A-A_k\|$, with values $\sigma_{k+1}$ for the operator norm and $\left(\sum_{i>k}\sigma_i^2\right)^{1/2}$ for the Frobenius norm; Mirsky extended it to all unitarily invariant norms. The Frobenius minimiser is unique iff $\sigma_k>\sigma_{k+1}$ or $\sigma_{k+1}=0$. For tensors of order $\ge3$ best approximations of given rank need not exist.
needs: singular-value-decomposition
Bauer–Fike theorem | thm |
If $A=V\Lambda V^{-1}$ with $\Lambda$ diagonal, each eigenvalue $\mu$ of $A+E$ has distance at most $\kappa(V)\|E\|$ from some eigenvalue of $A$, in the operator norm, $\kappa(V)=\|V\|\|V^{-1}\|$. For normal $A$ one has $\kappa(V)=1$; for Hermitian $A,E$ the ordered eigenvalues satisfy $|\lambda_k(A+E)-\lambda_k(A)|\le\|E\|$ (Weyl). For a Jordan block of size $n$ a perturbation $\varepsilon$ can move the eigenvalue by $\varepsilon^{1/n}$.
needs: eigenvalue condition-number
Power iteration | algo | pagerank stationary-distribution
$x_{k+1}=Ax_k/\|Ax_k\|$. If $|\lambda_1|>|\lambda_2|\ge\cdots$ and $A$ is diagonalisable, the direction of $x_k$ converges to the eigenvector for $\lambda_1$ at rate $|\lambda_2/\lambda_1|^k$, for starting vectors with nonzero component along it. Applied to $(A-\mu)^{-1}$ it finds the eigenvalue nearest to $\mu$; with $\mu$ updated as Rayleigh quotient convergence is locally cubic for Hermitian $A$.
needs: eigenvalue
Jacobi and Gauss–Seidel methods | algo | multigrid-method
Iterations $x_{k+1}=M^{-1}((M-A)x_k+b)$ for $Ax=b$ with $M$ the diagonal of $A$ (Jacobi) or its lower triangular part including the diagonal (Gauss–Seidel). Such an iteration converges for all $x_0$ iff the spectral radius of $1-M^{-1}A$ is less than 1. Strict diagonal dominance suffices for both, positive definiteness for Gauss–Seidel. For the discrete Laplacian with mesh size $h$ the radius is $1-O(h^2)$.
needs: eigenvalue fixed-point-iteration
GMRES | algo | conjugate-gradient-method
Minimises $\|b-Ax\|$ over the Krylov space $\langle b,Ab,\dots,A^{k-1}b\rangle$ for invertible $A$, using an orthonormal basis built by Arnoldi's algorithm (Saad–Schultz 1986). If $A=V\Lambda V^{-1}$, $\|r_k\|\le\kappa(V)\min_{p(0)=1,\deg p\le k}\max_{\lambda\in\sigma(A)}|p(\lambda)|\,\|b\|$. Any nonincreasing sequence of residual norms reaching 0 at step $n$ occurs, with any prescribed nonzero eigenvalues (Greenbaum–Pták–Strakoš).
needs: krylov-subspace
Preconditioner | def | multigrid-method
An invertible $M$, cheap to apply inversely, such that $M^{-1}A$ is better conditioned or has clustered eigenvalues; one solves $M^{-1}Ax=M^{-1}b$ by a Krylov method. For the conjugate gradient method $M$ must be positive definite and $\kappa(A)$ is replaced by $\kappa(M^{-1/2}AM^{-1/2})$. Examples are incomplete factorisations, multigrid cycles and domain decomposition; for elliptic discretisations the last two give bounds independent of the mesh size.
needs: condition-number krylov-subspace
Pseudospectrum | def |
$\sigma_\varepsilon(A)=\{z:\|(z-A)^{-1}\|>1/\varepsilon\}=\bigcup_{\|E\|<\varepsilon}\sigma(A+E)$, with $\sigma(A)$ included. For normal $A$ it is the $\varepsilon$-neighbourhood of the spectrum; otherwise it can be much larger and governs transient growth of $\|A^n\|$ and $\|e^{tA}\|$. Kreiss's matrix theorem: if $\|(z-A)^{-1}\|\le\frac K{|z|-1}$ for $|z|>1$, then $\|A^n\|\le eNK$ for $N\times N$ matrices (Spijker's constant).
needs: spectrum-of-an-operator
Randomised singular value decomposition | algo | johnson-lindenstrauss-lemma
For an $m\times n$ matrix $A$ and target rank $k$ draw a Gaussian $n\times(k+p)$ matrix $\Omega$, orthonormalise $A\Omega=QR$ and decompose the small matrix $Q^*A$. Then $E\|A-QQ^*A\|\le\left(1+\sqrt{\frac k{p-1}}\right)\sigma_{k+1}+\frac{e\sqrt{k+p}}p\left(\sum_{j>k}\sigma_j^2\right)^{1/2}$ for $k,p\ge2$ (Halko–Martinsson–Tropp). Power iterations with $(AA^*)^q$ sharpen it for slowly decaying singular values.
needs: eckart-young-theorem qr-decomposition normal-distribution
Convergence of the conjugate gradient method | thm | chebyshev-polynomials
For Hermitian positive definite $A$ with condition number $\kappa=\lambda_{\max}/\lambda_{\min}$ the error $e_k$ satisfies $\|e_k\|_A\le2\left(\frac{\sqrt\kappa-1}{\sqrt\kappa+1}\right)^k\|e_0\|_A$, $\|e\|_A^2=e^*Ae$. It follows from $\|e_k\|_A\le\min_{p(0)=1,\deg p\le k}\max_{\lambda\in\sigma(A)}|p(\lambda)|\,\|e_0\|_A$ by inserting Chebyshev polynomials; clustered eigenvalues give faster convergence. In floating-point arithmetic orthogonality is lost and convergence can be delayed.
needs: conjugate-gradient-method condition-number

## numerical-pde
Galerkin method | algo | direct-method
For a variational problem $a(u,v)=\ell(v)$ for all $v\in V$, $V$ a Hilbert space, takes a finite-dimensional $V_h\subset V$ and solves $a(u_h,v)=\ell(v)$ for all $v\in V_h$, a linear system with matrix $a(\varphi_j,\varphi_i)$. If $a$ is bounded and coercive there is a unique solution by the Lax–Milgram theorem. The error satisfies $a(u-u_h,v)=0$ for $v\in V_h$. Petrov–Galerkin methods use different spaces for $u_h$ and $v$.
needs: lax-milgram-theorem
Céa's lemma | thm | lax-milgram-theorem
If $|a(u,v)|\le C\|u\|\|v\|$ and $a(v,v)\ge\alpha\|v\|^2$ on a real Hilbert space $V$, the Galerkin solution satisfies $\|u-u_h\|\le\frac C\alpha\inf_{v\in V_h}\|u-v\|$; for symmetric $a$ the constant improves to $\sqrt{C/\alpha}$, since $u_h$ is the orthogonal projection in the energy norm. Convergence thus reduces to approximation by $V_h$.
needs: galerkin-method
Finite element | def | simplicial-complex-and-face-ring
A triple $(K,P,N)$ of a polyhedron $K\subset\mathbb R^d$, a finite-dimensional space $P$ of functions on $K$, usually polynomials, and a basis $N$ of $P^*$, the degrees of freedom (Ciarlet). Example: a simplex, polynomials of degree $\le1$, values at the vertices. On a mesh the degrees of freedom shared by neighbouring cells determine the continuity of the assembled space $V_h$; values at vertices give subspaces of $H^1$.
needs: vector-space polynomial-ring
Bramble–Hilbert lemma | thm | function-spaces
On a bounded connected Lipschitz domain $\Omega$, $\inf_{\deg q\le k}\|u-q\|_{W^{k+1,p}}\le C|u|_{W^{k+1,p}}$, $1\le p\le\infty$, where $|\cdot|$ contains only the derivatives of order $k+1$. So a bounded functional on $W^{k+1,p}$ vanishing on polynomials of degree $\le k$ is bounded by $C|u|_{W^{k+1,p}}$. By scaling, interpolation of degree $k$ on shape-regular meshes of size $h$ has error $O(h^{k+1-m})$ in $H^m$, $m=0,1$, for $u\in H^{k+1}$ if $k+1>d/2$.
needs: sobolev-space finite-element
Inf–sup condition | thm | minimax-theorem
The saddle point problem $a(u,v)+b(v,p)=f(v)$, $b(u,q)=g(q)$ on Hilbert spaces $V,Q$, $a,b$ bounded, is well posed if $a$ is coercive on $\{v:b(v,\cdot)=0\}$ and $\inf_q\sup_v\frac{b(v,q)}{\|v\|\|q\|}\ge\beta>0$ (Brezzi). Discrete spaces need the same with $\beta$ independent of $h$. For the Stokes equations continuous piecewise linear velocity and pressure violate it; quadratic velocity with linear pressure (Taylor–Hood) satisfies it.
needs: galerkin-method
Von Neumann stability analysis | algo |
For a linear one-step scheme with constant coefficients on a uniform infinite or periodic grid, inserting $u_j^n=g^ne^{ij\xi}$ gives the amplification factor $g(\xi)$. A scalar scheme is stable in $\ell^2$ iff $|g(\xi)|\le1+C\Delta t$ for all $\xi$, with $C$ independent of $\Delta t,\xi$. For the transport equation forward differences in time with central ones in space have $|g|^2=1+\nu^2\sin^2\xi$, $\nu=c\Delta t/\Delta x$, unstable for fixed $\nu\ne0$.
needs: lax-equivalence-theorem fourier-series
Finite volume method | algo | conservation-laws
For $u_t+f(u)_x=0$ updates cell averages by $U_i^{n+1}=U_i^n-\frac{\Delta t}{\Delta x}(F_{i+1/2}-F_{i-1/2})$ with numerical fluxes consistent with $f$, so that $\sum_iU_i$ is conserved. If such a scheme converges boundedly almost everywhere, the limit is a weak solution (Lax–Wendroff); monotone schemes converge to the entropy solution. Linear monotone schemes for the transport equation are at most first order accurate (Godunov 1959), hence nonlinear flux limiters.
needs: finite-difference-method entropy-solution
Spectral method | algo | chebyshev-polynomials fast-fourier-transform
Approximates the solution by a truncated expansion in global functions, trigonometric for periodic problems and Chebyshev or Legendre polynomials on intervals, determined by the Galerkin condition or by collocation. If the solution is $C^\infty$ the error decreases faster than each power of the number $N$ of modes, and geometrically if it is analytic. Products cost $O(N\log N)$ by fast transforms. Discontinuities cause Gibbs oscillations.
needs: galerkin-method fourier-series
A posteriori error estimate | thm |
For $-\Delta u=f$ in a polygon with $u=0$ on the boundary and piecewise linear $u_h$, let $\eta_K^2=h_K^2\|f\|_{L^2(K)}^2+\sum_{e\subset\partial K}h_e\|[\partial_nu_h]\|^2_{L^2(e)}$ over interior edges. Then $\|\nabla(u-u_h)\|^2\le C\sum_K\eta_K^2$, and conversely $\eta_K$ is bounded by the error near $K$ plus oscillation of $f$. The constants depend only on shape regularity. Refining cells with large $\eta_K$ gives adaptive methods.
needs: finite-element-method
Finite element exterior calculus | def | de-rham-theorem
Discretises Hodge Laplace problems by finite element spaces $V_h^k$ of polynomial differential forms that form a subcomplex of the de Rham complex, with projections from it that commute with $d$ and are bounded uniformly in $h$. Then the cohomology is preserved and mixed methods are stable with quasi-optimal error (Arnold–Falk–Winther 2006). In dimension 3 the lowest order spaces are continuous piecewise linear functions, Nédélec's edge elements, Raviart–Thomas face elements and piecewise constants.
needs: finite-element differential-form inf-sup-condition

## convex-optimization
Convex optimisation problem | def |
To minimise a convex function $f$ over a convex set $C\subset\mathbb R^n$, typically $C=\{g_i(x)\le0,\ Ax=b\}$ with $g_i$ convex. Each local minimum is global, and the set of minimisers is convex, a single point at most if $f$ is strictly convex. For differentiable $f$ the point $x\in C$ is optimal iff $\langle\nabla f(x),y-x\rangle\ge0$ for all $y\in C$. Convexity alone does not give tractability: minimisation over the copositive cone is NP-hard.
needs: convex-function
Strong convexity | def |
$f$ is $\mu$-strongly convex, $\mu>0$, if $f-\frac\mu2\|x\|^2$ is convex, and $L$-smooth if $\nabla f$ is Lipschitz with constant $L$; for $C^2$ functions $\mu\le\nabla^2f\le L$. Then $f$ has a unique minimiser $x^*$ and gradient descent with step $1/L$ satisfies $f(x_k)-f(x^*)\le(1-\mu/L)^k(f(x_0)-f(x^*))$. The condition number $L/\mu$ governs first-order methods.
needs: convex-function gradient-descent
lean: StrongConvexOn
Nesterov's accelerated gradient method | algo |
For convex $L$-smooth $f$ with minimiser $x^*$: $x_{k+1}=y_k-\frac1L\nabla f(y_k)$, $y_{k+1}=x_{k+1}+\frac{t_k-1}{t_{k+1}}(x_{k+1}-x_k)$, $t_{k+1}=\frac{1+\sqrt{1+4t_k^2}}2$, $t_0=1$, $y_0=x_0$. Then $f(x_k)-f(x^*)\le\frac{2L\|x_0-x^*\|^2}{(k+1)^2}$. The order $k^{-2}$ is optimal for methods using only gradients while $k$ is smaller than half the dimension (Nemirovski–Yudin, Nesterov 1983).
needs: gradient-descent convex-optimisation-problem
Mirror descent | algo | multiplicative-weights
$x_{k+1}=\arg\min_{x\in C}\left(\eta\langle g_k,x\rangle+D_\phi(x,x_k)\right)$, $g_k\in\partial f(x_k)$, with the Bregman divergence $D_\phi(x,y)=\phi(x)-\phi(y)-\langle\nabla\phi(y),x-y\rangle$ of a strongly convex $\phi$. For $\phi=\frac12\|x\|^2$ it is the projected subgradient method. On the probability simplex with $\phi=\sum x_i\log x_i$ the error is $O(G\sqrt{\log n/k})$ if $\|g_k\|_\infty\le G$, almost independent of the dimension.
needs: subgradient-method strong-convexity bregman-divergence
Conic programming | def | semidefinite-programming
Minimise $\langle c,x\rangle$ subject to $Ax=b$, $x\in K$, for a closed convex cone $K$. The dual is to maximise $\langle b,y\rangle$ subject to $c-A^Ty\in K^*$. The optimal values agree and the dual value is attained if the primal has a feasible point in the interior of $K$ and finite value; otherwise there may be a gap. Every convex problem can be so written; orthants, Lorentz cones and semidefinite matrices give linear, second-order cone and semidefinite programming.
needs: lagrange-duality convex-geometry
Self-concordant function | def | interior-point-method
A convex $C^3$ function on an open convex set with $|D^3\phi(x)[v,v,v]|\le2(D^2\phi(x)[v,v])^{3/2}$. The condition is affine invariant, and Newton's method converges at a rate not depending on conditioning. $\phi$ is a barrier of parameter $\nu$ if it tends to infinity at the boundary and $(D\phi(x)[v])^2\le\nu D^2\phi(x)[v,v]$. Examples: $-\sum\log x_i$ on the orthant and $-\log\det X$ on positive matrices of size $n$, both with $\nu=n$.
needs: newtons-method convex-function
Alternating direction method of multipliers | algo | proximal-operator
For $\min f(x)+g(z)$ subject to $Ax+Bz=c$, $f,g$ convex, lower semicontinuous and proper, minimises $L_\rho=f(x)+g(z)+\langle y,Ax+Bz-c\rangle+\frac\rho2\|Ax+Bz-c\|^2$ alternately in $x$ and in $z$, then sets $y\leftarrow y+\rho(Ax+Bz-c)$. If the Lagrangian has a saddle point and the subproblems are solvable, objective values and residuals converge for each $\rho>0$. It is Douglas–Rachford splitting applied to the dual (Gabay).
needs: lagrange-duality

## linear-integer-programming
Linear programme | def | polytopes simplex-algorithm
To maximise $c^Tx$ subject to $Ax\le b$, $x\in\mathbb R^n$; an equivalent standard form is $Ax=b$, $x\ge0$. It is infeasible, unbounded or has an optimal solution. If the feasible polyhedron contains no line and the optimum is finite, it is attained at a vertex; in standard form with $A$ of rank $m$ the vertices are the basic feasible solutions, supported on $m$ linearly independent columns.
needs: vector-space
Integer programme | def | np-completeness
A linear programme $\max\{c^Tx:Ax\le b\}$ with the additional condition $x\in\mathbb Z^n$. For rational data the convex hull of the feasible points is a polyhedron (Meyer), so the problem is a linear programme with in general exponentially many unknown inequalities. Dropping integrality gives the linear relaxation, whose value is an upper bound. Feasibility is NP-complete already for variables in $\{0,1\}$.
needs: linear-programme
Khachiyan's theorem | thm | interior-point-method
Linear programmes with rational data can be solved exactly in time polynomial in the number of bits of $A,b,c$ (1979). The ellipsoid method decides feasibility, since a nonempty $\{Ax<b\}$ within a ball contains a ball whose radius is bounded below by the bit length; duality reduces optimisation to feasibility. Smale's ninth problem asks for a bound on the number of arithmetic operations polynomial in the dimensions alone; a positive answer was announced in November 2026 (OpenAI, not yet refereed).
needs: linear-programme ellipsoid-method complexity-theory
Lenstra's theorem | thm | lll-algorithm
For each fixed $n$ there is a polynomial-time algorithm deciding whether $\{x\in\mathbb Z^n:Ax\le b\}$ is nonempty, for rational $A,b$ (1983). By lattice reduction one finds either an integer point or an integral direction in which the polyhedron has width bounded by a function of $n$, and recurses on the bounded number of hyperplanes. Kannan improved the running time to $n^{O(n)}$ times a polynomial, Reis and Rothvoss to $(\log n)^{O(n)}$ times a polynomial.
needs: integer-programme lattice
Cutting plane | algo | branch-and-bound
An inequality valid for all integer points of a polyhedron $P$ but violated by a given point of $P$. If $a^Tx\le\beta$ holds on $P$ with $a$ integral, $a^Tx\le\lfloor\beta\rfloor$ is a Chvátal–Gomory cut. For rational $P$ adding all such cuts gives a polyhedron, and finitely many repetitions give the convex hull of $P\cap\mathbb Z^n$ (Chvátal, Schrijver). Gomory's algorithm reads the cuts off the simplex tableau.
needs: integer-programme
Matching polytope theorem | thm | edmondss-blossom-algorithm
For a finite graph $G=(V,E)$ the convex hull of the incidence vectors of matchings is $\{x\in\mathbb R^E_{\ge0}:x(\delta(v))\le1\ (v\in V),\ x(E[U])\le\frac{|U|-1}2\ (U\subset V,|U|\text{ odd})\}$, $\delta(v)$ the edges at $v$ and $E[U]$ those inside $U$ (Edmonds 1965). For bipartite $G$ the conditions for $U$ are redundant; for perfect matchings of $K_{n,n}$ this is Birkhoff's theorem on doubly stochastic matrices.
needs: linear-programme graph
Extension complexity | def | communication-complexity
The least number of facets of a polytope $Q$ with a linear projection onto a given polytope $P$. It equals the nonnegative rank of the slack matrix $(b_i-a_iv_j)_{i,j}$ over inequalities and vertices of $P$ (Yannakakis). It can be much smaller than the number of facets of $P$: the permutohedron has $2^n-2$ facets and extension complexity of order $n\log n$ (Goemans).
needs: linear-programme polytopes
Exponential extension complexity of the travelling salesman polytope | thm | set-disjointness
The convex hull of the incidence vectors of Hamiltonian cycles of $K_n$ has no extended formulation with polynomially many inequalities (Fiorini, Massar, Pokutta, Tiwary and de Wolf 2012). This does not assume $\mathrm P\ne\mathrm{NP}$. Rothvoss improved the lower bound to $2^{\Omega(n)}$ and proved the same for the perfect matching polytope, although optimisation over it is possible in polynomial time.
needs: extension-complexity travelling-salesman-problem
Submodular function | def | matroid
$f:2^E\to\mathbb R$ with $f(A)+f(B)\ge f(A\cup B)+f(A\cap B)$; equivalently $f(A\cup e)-f(A)$ is nonincreasing in $A\not\ni e$. Examples are matroid rank, entropy and the cut function of a graph. A submodular function given by an oracle can be minimised in polynomial time (Grötschel–Lovász–Schrijver). For monotone $f\ge0$ with $f(\varnothing)=0$ the greedy algorithm maximises $f$ over sets of size $k$ within the factor $1-\frac1e$ (Nemhauser–Wolsey–Fisher).
needs: greedy-algorithm

## control-theory
Linear control system | def | ode
$\dot x=Ax+Bu$, $y=Cx+Du$ with state $x\in\mathbb R^n$, input $u$ and output $y$. Its solution is $x(t)=e^{tA}x_0+\int_0^te^{(t-s)A}Bu(s)\,ds$. Triples related by $x\mapsto Tx$ have the same input–output map. A system realises its transfer function with the smallest possible $n$ iff it is controllable and observable, and minimal realisations are unique up to such $T$ (Kalman).
needs: matrix-exponential
Observability | def | controllability
$\dot x=Ax$, $y=Cx$ is observable if $y$ on some interval $[0,T]$, $T>0$, determines $x(0)$. Equivalently $\bigcap_{k<n}\ker CA^k=0$, or $\operatorname{rank}\begin{pmatrix}A-\lambda\\C\end{pmatrix}=n$ for all $\lambda\in\mathbb C$ (Hautus). $(A,C)$ is observable iff $(A^T,C^T)$ is controllable. It is detectable if $y=0$ implies $x(t)\to0$; the Hautus condition is then needed only for $\operatorname{Re}\lambda\ge0$.
needs: linear-control-system
Luenberger observer | algo | kalman-filter
$\dot{\hat x}=A\hat x+Bu+L(y-C\hat x)$ estimates the state of $\dot x=Ax+Bu$, $y=Cx$: the error $e=x-\hat x$ satisfies $\dot e=(A-LC)e$. If $(A,C)$ is observable, $L$ can be chosen with any prescribed eigenvalues of $A-LC$, closed under conjugation. With the feedback $u=K\hat x$ the closed loop has the eigenvalues of $A+BK$ and $A-LC$ together, so both can be designed separately.
needs: observability feedback-stabilisation
Bang–bang principle | thm | pontryagins-maximum-principle
For $\dot x=Ax+Bu$ with $u(t)\in[-1,1]^m$ measurable, every state reachable from $x_0$ in time $T$ is reachable in time $T$ by controls with values in $\{-1,1\}^m$ (LaSalle); it follows from Lyapunov's convexity theorem for vector measures. If each column of $B$ alone gives a controllable system, time-optimal controls are unique and of this kind, and for $m=1$ and $A$ with real spectrum they switch at most $n-1$ times.
needs: linear-control-system
Control Lyapunov function | def | feedback-stabilisation
For $\dot x=f(x)+\sum u_ig_i(x)$, $f(0)=0$: a smooth proper positive definite $V$ such that for $x\ne0$ $L_{g_i}V(x)=0$ for all $i$ implies $L_fV(x)<0$. If one exists, there is a stabilising feedback smooth outside 0 (Artstein), explicitly for one input $u=-\frac{a+\sqrt{a^2+b^4}}b$ for $b\ne0$ and $u=0$ otherwise, $a=L_fV$, $b=L_gV$ (Sontag).
needs: lyapunov-function
Youla parametrisation | thm | hardy-space
Let a proper rational plant be $P=N/M$ with $N,M$ stable proper rational functions and $XN+YM=1$ for stable proper $X,Y$. The controllers $C$ for which the negative feedback loop is internally stable are exactly $C=\frac{X+MQ}{Y-NQ}$ with $Q$ stable proper and $Y-NQ\ne0$ (Youla–Jabr–Bongiorno 1976, Kučera). All closed loop transfer functions are affine in $Q$, so many design problems become convex.
needs: transfer-function
H-infinity control | algo | operator-theory
For a stable system the norm $\|G\|_\infty=\sup_\omega\|G(i\omega)\|$ is the operator norm of the input–output map on $L^2(0,\infty)$. A loop of two stable systems with $\|G_1\|_\infty\|G_2\|_\infty<1$ is stable (small gain theorem). One seeks a controller making the norm from disturbance to error less than $\gamma$; for finite-dimensional systems, under regularity conditions, it exists iff two algebraic Riccati equations have suitable solutions (Doyle–Glover–Khargonekar–Francis 1989).
needs: transfer-function linear-quadratic-regulator
Hilbert uniqueness method | thm | wave-equation
A linear evolution equation in Hilbert spaces is exactly controllable in time $T$ iff the adjoint equation satisfies an observability inequality $\|\varphi(0)\|^2\le C\int_0^T\|B^*\varphi\|^2dt$; the control of least norm then minimises a quadratic functional (Lions 1988). For the wave equation controlled on an open set $\omega$ of a compact manifold it holds if every geodesic of length $T$ meets $\omega$, and this is almost necessary (Rauch–Taylor, Bardos–Lebeau–Rauch).
needs: controllability hilbert-space

## stochastic-control
Controlled diffusion | def | hamilton-jacobi-bellman-equation
$dX_s=b(X_s,\alpha_s)\,ds+\sigma(X_s,\alpha_s)\,dB_s$, $X_t=x$, where the control $\alpha$ is a progressively measurable process with values in a set $A$, $b,\sigma$ Lipschitz in $x$ uniformly in $a$. The value function is $V(t,x)=\inf_\alpha E\left[\int_t^Tf(X_s,\alpha_s)\,ds+g(X_T)\right]$. A control of the form $\alpha_s=a(s,X_s)$ is called Markovian or feedback control.
needs: stochastic-differential-equation
Dynamic programming principle | thm | dynamic-programming
For the value function of a controlled diffusion, with $f,g$ continuous of polynomial growth, and all stopping times $\tau$ with values in $[t,T]$: $V(t,x)=\inf_\alpha E\left[\int_t^\tau f(X_s,\alpha_s)\,ds+V(\tau,X_\tau)\right]$. Letting $\tau\downarrow t$ and using Itô's formula yields the Hamilton–Jacobi–Bellman equation for smooth $V$, and in the viscosity sense in general.
needs: controlled-diffusion stopping-time
Markov decision process | def | dynamic-programming
States $S$, actions $A$, transition probabilities $P(s'|s,a)$, bounded rewards $r(s,a)$ and discount $\gamma<1$. For finite $S,A$ the maximal expected value of $\sum\gamma^tr(s_t,a_t)$ is the unique solution of $V(s)=\max_a\left(r(s,a)+\gamma\sum_{s'}P(s'|s,a)V(s')\right)$, and choosing a maximising action in each state is an optimal policy. Value iteration converges since the right side is a $\gamma$-contraction.
needs: markov-chains banach-fixed-point-theorem
Pardoux–Peng theorem | thm | feynman-kac-formula
Let $\xi$ be square integrable and $\mathcal F_T$-measurable for a Brownian filtration and $f(s,y,z)$ uniformly Lipschitz in $(y,z)$, adapted, with $E\int_0^T|f(s,0,0)|^2ds<\infty$. Then there is a unique square integrable adapted pair $(Y,Z)$ with $Y_t=\xi+\int_t^Tf(s,Y_s,Z_s)\,ds-\int_t^TZ_s\,dB_s$ (1990). If $\xi=g(X_T)$ and $f$ depends on a diffusion $X$, $Y_t=u(t,X_t)$ with $u$ solving a semilinear parabolic equation.
needs: itos-formula stochastic-differential-equation
Stochastic maximum principle | thm | pontryagins-maximum-principle
For $dX=b(X,\alpha)dt+\sigma(X)dB$ with smooth data and cost $E[\int f(X,\alpha)dt+g(X_T)]$ to be minimised, let $-dp=\partial_xH\,dt-q\,dB$, $p_T=\partial_xg(X_T)$, $H=b\cdot p+\operatorname{tr}(\sigma^Tq)+f$. An optimal control minimises $a\mapsto H(X_t,a,p_t,q_t)$ almost surely for almost all $t$. If $\sigma$ depends on the control and the control set is not convex, a second adjoint equation enters (Peng 1990).
needs: controlled-diffusion pardoux-peng-theorem
Mean field game | def | optimal-transport
System for the value function $u$ of a representative player and the distribution $m$ of players on $[0,T]\times\mathbb T^d$: $-\partial_tu-\nu\Delta u+H(x,\nabla u)=F(x,m)$, $\partial_tm-\nu\Delta m-\operatorname{div}(m\,\partial_pH(x,\nabla u))=0$, $u(T)=G(x,m(T))$, $m(0)=m_0$ (Lasry–Lions, Huang–Caines–Malhamé 2006). For $\nu>0$ and regular data a solution gives an $\varepsilon_N$-Nash equilibrium of the $N$-player game with $\varepsilon_N\to0$.
needs: hamilton-jacobi-bellman-equation nash-equilibrium
Lasry–Lions uniqueness theorem | thm |
The mean field game system has at most one classical solution if $H$ is convex in $p$ and $\int(F(x,m)-F(x,m'))\,d(m-m')(x)\ge0$ for all probability measures $m,m'$, similarly for $G$, provided either $H$ is strictly convex or these inequalities are strict for $m\ne m'$. The proof computes $\frac d{dt}\int(u-u')\,d(m-m')$. Without monotonicity there can be several solutions.
needs: mean-field-game
Master equation of mean field games | def | wasserstein-distance
Equation for $U(t,x,m)$, $m$ a probability measure on $\mathbb T^d$: $-\partial_tU-\nu\Delta_xU+H(x,D_xU)-\nu\int\operatorname{div}_yD_mU\,dm(y)+\int D_mU(t,x,m,y)\cdot H_p(y,D_xU(t,y,m))\,dm(y)=F(x,m)$, $U(T)=G$. Its characteristics are the mean field game system. Under monotonicity it has a unique classical solution, which gives convergence of the Nash equilibria of the $N$-player games as $N\to\infty$ (Cardaliaguet–Delarue–Lasry–Lions 2019).
needs: mean-field-game

## game-theory
Normal form game | def | prisoners-dilemma
Players $1,\dots,n$, a set $S_i$ of strategies for each and payoffs $u_i:S_1\times\cdots\times S_n\to\mathbb R$. A mixed strategy is a probability measure on $S_i$, and payoffs are extended by expectation under independent choices. A strategy is a best response to those of the others if it maximises $u_i$. $s_i$ is strictly dominated if some mixed strategy gives a larger payoff against all choices of the others; such strategies are never played in equilibrium.
needs: probability-space
Folk theorem for repeated games | thm | prisoners-dilemma
In the infinite repetition of a finite game with payoffs $(1-\delta)\sum\delta^tu_i$, let $v$ be in the convex hull of the payoff vectors with $v_i$ larger for all $i$ than the minmax value, the least payoff to which the others can hold $i$. For $\delta$ close to 1 $v$ is the payoff of a Nash equilibrium. If the set of such $v$ has dimension equal to the number of players, it is that of a subgame perfect equilibrium (Fudenberg–Maskin 1986).
needs: nash-equilibrium
PPAD-completeness of Nash equilibrium | thm | sperners-lemma
Computing a Nash equilibrium of a two-player game with rational payoffs is complete for the class PPAD (Chen–Deng 2006), after Daskalakis, Goldberg and Papadimitriou for three and more players with approximation. PPAD contains the search problems reducible to: given a directed graph on $\{0,1\}^n$ with in- and outdegrees at most 1, presented by circuits, and a source, find another vertex of degree 1. It is not known to be different from polynomial time.
needs: nash-equilibrium np-completeness
Aumann's agreement theorem | thm |
Let two agents have a common prior and information partitions $\mathcal P_1,\mathcal P_2$ of a probability space with positive atoms. If at $\omega$ it is common knowledge that their posterior probabilities of an event $A$ are $q_1$ and $q_2$, then $q_1=q_2$ (1976). An event is common knowledge at $\omega$ if it contains the member containing $\omega$ of the finest common coarsening of the partitions, on which both posteriors average to the same number.
needs: conditional-expectation
Core of a cooperative game | def | shapley-value
For $v:2^N\to\mathbb R$, $v(\varnothing)=0$, the payoffs $x\in\mathbb R^N$ with $\sum_{i\in N}x_i=v(N)$ and $\sum_{i\in S}x_i\ge v(S)$ for all $S$. By linear programming duality it is nonempty iff $\sum_S\lambda_Sv(S)\le v(N)$ whenever $\lambda_S\ge0$ and $\sum_{S\ni i}\lambda_S=1$ for all $i$ (Bondareva, Shapley). For supermodular $v$ it is nonempty and contains the Shapley value. Simple majority among three players has empty core.
needs: linear-programming-duality
Potential game | def | algorithms
A game with a function $\Phi$ on strategy profiles such that $u_i(s_i',s_{-i})-u_i(s)=\Phi(s_i',s_{-i})-\Phi(s)$ for all $i$ and all unilateral changes (Monderer–Shapley). If the strategy sets are finite, maximisers of $\Phi$ are equilibria in pure strategies, and successive improvements by single players reach an equilibrium. Congestion games, in which costs depend on the number of users of each resource, are examples (Rosenthal), and up to isomorphism all finite ones.
needs: nash-equilibrium

## social-choice
Social choice function | def | game-theory
For a finite set $A$ of alternatives and $n$ voters, a map $f:L(A)^n\to A$ from profiles of linear orders; a social welfare function has values in the weak orders on $A$. Usual properties are unanimity, anonymity, neutrality and monotonicity. For two alternatives and odd $n$ the majority rule is the only one that is anonymous, neutral and monotone (May 1952, who also treats indifference).
needs: partially-ordered-set
Condorcet paradox | def | graph-theory
Pairwise majority may be cyclic: with orders $a>b>c$, $b>c>a$, $c>a>b$ two of three voters prefer $a$ to $b$, $b$ to $c$ and $c$ to $a$. Every tournament is the majority relation of some profile (McGarvey). If the preferences are single-peaked with respect to a line and the number of voters is odd, majority is transitive and its maximum is the median of the peaks (Black).
needs: social-choice-function
Gibbard–Satterthwaite theorem | thm | arrows-impossibility-theorem
Let $f:L(A)^n\to A$ be surjective with $|A|\ge3$ and strategy-proof: no voter can obtain an outcome they prefer by reporting another order. Then $f$ is a dictatorship, always choosing the top alternative of one fixed voter (1973, 1975). On restricted domains it fails: for single-peaked preferences the median of the peaks is strategy-proof.
needs: social-choice-function
Strategy-proof mechanism | def | bayesian-game
Agents have private types $t_i$ giving values $v_i(o,t_i)$ to outcomes and payoffs $v_i-p_i$. A mechanism chooses an outcome $o(t)$ and payments $p_i(t)$ from reports; it is strategy-proof if reporting $t_i$ truthfully is optimal for each $i$ whatever the others report. For one-parameter types, $v_i=t_ix_i$, this holds iff $x_i(t)$ is nondecreasing in $t_i$ and $p_i=t_ix_i(t)-\int_0^{t_i}x_i(z,t_{-i})\,dz$ up to a function of $t_{-i}$.
needs: normal-form-game
Revenue equivalence theorem | thm | vickrey-clarke-groves-mechanism
Let $n$ risk-neutral bidders have independent private values with positive densities on an interval. Two auctions with Bayesian equilibria that give the object to each type with the same expected probability, and the lowest type the same expected payoff, yield the seller the same expected revenue (Vickrey, Myerson). For equally distributed values first-price, second-price and all-pay sealed bid auctions have revenue the expected second highest value.
needs: bayesian-game
Myerson's optimal auction theorem | thm | vickrey-clarke-groves-mechanism
Let bidders have independent values with densities $f_i>0$ on intervals and distribution functions $F_i$. The expected revenue of an incentive compatible mechanism giving payoff 0 to the lowest types is $E\left[\sum_i\varphi_i(t_i)x_i(t)\right]$, $\varphi_i(t)=t-\frac{1-F_i(t)}{f_i(t)}$ (1981). If all $\varphi_i$ are increasing, it is maximal to give the object to the bidder with largest $\varphi_i(t_i)$ if this is $\ge0$. For equally distributed values this is a second-price auction with reserve price $\varphi^{-1}(0)$.
needs: strategy-proof-mechanism bayesian-game

## mathematical-finance
Arbitrage | def | fundamental-theorem-of-asset-pricing
In a market with bond $S^0_t>0$ and assets $S_t\in\mathbb R^d$ at times $0,\dots,T$, a self-financing strategy is a predictable process $(\xi^0,\xi)$ with $\xi^0_tS^0_t+\xi_t\cdot S_t=\xi^0_{t+1}S^0_t+\xi_{t+1}\cdot S_t$. An arbitrage is one whose value satisfies $V_0\le0$, $V_T\ge0$ almost surely and $P(V_T>0)>0$. In terms of discounted prices $X=S/S^0$ the discounted value is $V_0/S_0^0+\sum_t\xi_t\cdot(X_t-X_{t-1})$.
needs: martingale
Equivalent martingale measure | def | girsanovs-theorem
A probability $Q$ with the same null sets as the given $P$ under which the discounted asset prices are martingales. Discounted values of self-financing strategies are then local martingales, which excludes arbitrage among strategies of value bounded below. $E_Q[H/S^0_T]$ is an arbitrage-free price at time 0 (if $S^0_0=1$) of a claim $H$; different $Q$ may give different prices.
needs: arbitrage martingale radon-nikodym-theorem
Complete market | def | black-scholes-formula
An arbitrage-free market in which every bounded claim at time $T$ is the final value of a self-financing strategy. For finitely many trading times this holds iff the equivalent martingale measure is unique (Harrison–Pliska), and then the probability space consists up to null sets of at most $(d+1)^T$ atoms, $d$ the number of risky assets. The Black–Scholes model is complete by the martingale representation theorem; with additional independent noise in the volatility it is not.
needs: equivalent-martingale-measure
Binomial option pricing model | algo | central-limit-theorem
In each period the bond grows by $1+r$ and the stock by a factor $u$ or $d$, $0<d<1+r<u$. The unique martingale measure gives up-moves probability $q=\frac{1+r-d}{u-d}$, and prices follow by backward recursion $V_t=\frac1{1+r}(qV_{t+1}^u+(1-q)V_{t+1}^d)$; the hedge holds $\frac{V^u-V^d}{S(u-d)}$ shares. With $u,d=e^{\pm\sigma\sqrt{T/n}}$ call prices converge to the Black–Scholes formula (Cox–Ross–Rubinstein 1979).
needs: complete-market
American option | def | obstacle-problem optimal-stopping
A claim paying $g(S_\tau)$ at a time $\tau\le T$ chosen by the holder. In a complete market with interest rate $r$ its price is $\sup_\tau E_Q[e^{-r\tau}g(S_\tau)]$ over stopping times, and the discounted price process is the smallest supermartingale dominating $e^{-rt}g(S_t)$ (Snell envelope). In the Black–Scholes model it solves a parabolic obstacle problem with a free exercise boundary. A call on a stock without dividends is never exercised early if $r\ge0$.
needs: equivalent-martingale-measure stopping-time
Superhedging duality | thm | fenchel-rockafellar-duality
In an arbitrage-free market the least initial capital from which some admissible self-financing strategy ends above a claim $H\ge0$ is, for $S^0_0=1$, $\sup_QE_Q[H/S^0_T]$ over all equivalent (local) martingale measures $Q$ (El Karoui–Quenez, Kramkov). It follows from the optional decomposition theorem: a process that is a supermartingale under all such $Q$ is a stochastic integral of discounted prices minus an increasing process.
needs: equivalent-martingale-measure
Coherent risk measure | def | fenchel-moreau-theorem
A map $\rho:L^\infty(\Omega,P)\to\mathbb R$ that is decreasing, subadditive, positively homogeneous and satisfies $\rho(X+c)=\rho(X)-c$. If $\rho(X)\le\liminf\rho(X_n)$ for bounded sequences $X_n\to X$ almost surely, there is a set $\mathcal Q$ of probability measures absolutely continuous with respect to $P$ with $\rho(X)=\sup_{Q\in\mathcal Q}E_Q[-X]$ (Artzner et al., Delbaen). Expected shortfall is coherent; quantiles (value at risk) are not subadditive.
needs: lp-space convex-function
Merton's portfolio problem | thm | hamilton-jacobi-bellman-equation
Maximise $E[U(X_T)]$, $U(x)=\frac{x^{1-\gamma}}{1-\gamma}$, $0<\gamma\ne1$, over portfolios of a bond with rate $r$ and a stock $dS=S(\mu\,dt+\sigma\,dB)$. It is optimal to hold the constant fraction $\pi=\frac{\mu-r}{\gamma\sigma^2}$ of wealth in the stock, and the value function is $U(x)\exp\left((1-\gamma)\left(r+\frac{(\mu-r)^2}{2\gamma\sigma^2}\right)(T-t)\right)$ (1969). For logarithmic utility $\gamma=1$.
needs: controlled-diffusion

## queueing-theory
Lindley's recursion | thm |
In a single-server queue served in order of arrival let $S_n$ be service times and $T_n$ interarrival times, independent and identically distributed sequences with finite means. The waiting times satisfy $W_{n+1}=\max(W_n+S_n-T_n,0)$. If $\rho=E[S]/E[T]<1$, $W_n$ converges in law to the supremum of the random walk with steps $S_k-T_k$ started at 0; if $\rho>1$, $W_n\to\infty$ almost surely.
needs: law-of-large-numbers
Poisson arrivals see time averages | thm |
Let $X_t$ be the state of a system with Poisson arrivals, future arrivals being independent of its past. If the proportion of time spent in a set $B$ converges almost surely, the proportion of arrivals finding $X$ in $B$ has the same limit (Wolff 1982). For other arrival processes it fails: with interarrival times 2 and service times 1 no customer finds the server busy, though it is busy half of the time.
needs: poisson-process
Pollaczek–Khinchin formula | thm | m-m-1-queue
Consider Poisson arrivals at rate $\lambda$, independent service times distributed as $S$ with $\rho=\lambda E[S]<1$, one server and order of arrival. The stationary waiting time has mean $\frac{\lambda E[S^2]}{2(1-\rho)}$, and the number of customers has generating function $\frac{(1-\rho)(1-z)G(z)}{G(z)-z}$, $G(z)=E[e^{-\lambda(1-z)S}]$. For the same $\rho$ and mean service time deterministic service halves the mean waiting time of exponential service.
needs: poisson-process generating-function
Erlang's loss formula | thm | m-m-1-queue
With $c$ servers, no waiting room, Poisson arrivals at rate $\lambda$ and mean service time $1/\mu$, the stationary probability that all servers are busy is $\frac{a^c/c!}{\sum_{k=0}^ca^k/k!}$, $a=\lambda/\mu$ (1917). The number of busy servers has the Poisson law of mean $a$ conditioned to be $\le c$. The result depends on the service time distribution only through its mean.
needs: poisson-process stationary-distribution
Jackson's theorem on queueing networks | thm |
Stations $i=1,\dots,J$ have one exponential server of rate $\mu_i$, external Poisson arrivals of rate $\gamma_i$, and customers move from $i$ to $j$ with probability $p_{ij}$, eventually leaving. Let $\lambda_i=\gamma_i+\sum_j\lambda_jp_{ji}$ and $\rho_i=\lambda_i/\mu_i<1$. The stationary law of the queue lengths is the product $\prod_i(1-\rho_i)\rho_i^{n_i}$ (1957), although the arrival processes at the stations are in general not Poisson.
needs: m-m-1-queue stationary-distribution
Heavy traffic limit | thm | donskers-theorem
In a single-server queue with independent interarrival and service times of squared coefficients of variation $c_a^2,c_s^2$ not both 0, $(1-\rho)W$ converges in law as $\rho\to1$ to an exponential variable of mean $\frac{c_a^2+c_s^2}2E[S]$, $W$ the stationary waiting time (Kingman 1961). The rescaled queue length process converges to Brownian motion with negative drift reflected at 0; for open networks the limits are reflected Brownian motions in the orthant (Reiman).
needs: lindleys-recursion brownian-motion
Halfin–Whitt regime | thm |
Let queues with Poisson arrivals of rate $\lambda_n$, exponential service of rate $\mu$ and $n$ servers satisfy $\sqrt n(1-\rho_n)\to\beta>0$, $\rho_n=\lambda_n/n\mu$. Then the stationary probability of having to wait converges to $\left(1+\beta\frac{\Phi(\beta)}{\varphi(\beta)}\right)^{-1}\in(0,1)$, $\Phi,\varphi$ the standard normal distribution function and density (1981). The number in the system, centred at $n$ and divided by $\sqrt n$, converges to a diffusion.
needs: m-m-1-queue normal-distribution

## mathematical-biology
Logistic growth equation | def | logistic-map
$\dot x=rx\left(1-\frac xK\right)$ for a population of size $x$ with growth rate $r>0$ and capacity $K>0$ (Verhulst 1838). Solutions are $x(t)=\frac K{1+(K/x_0-1)e^{-rt}}$, and for $x_0>0$ tend to $K$. With delay, $\dot x=rx(t)(1-x(t-\tau)/K)$, the equilibrium $K$ loses stability at $r\tau=\frac\pi2$ and periodic solutions appear (Hutchinson's equation). With diffusion it is the Fisher–KPP equation.
needs: ode
Basic reproduction number | def |
For a compartment model linearised in the infected compartments at the disease-free equilibrium as $\dot x=(F-V)x$, $F\ge0$ new infections and $V$ transitions, a nonsingular M-matrix, $R_0$ is the spectral radius of $FV^{-1}$. If the equilibrium is stable without infection, it is locally asymptotically stable for $R_0<1$ and unstable for $R_0>1$ (Diekmann–Heesterbeek–Metz; van den Driessche–Watmough). For the SIR model with all susceptible $R_0=\beta/\gamma$.
needs: eigenvalue sir-model
Fisher–KPP wave speed | thm |
Let $f\in C^1$, $f(0)=f(1)=0$ and $0<f(u)\le f'(0)u$ on $(0,1)$. The equation $u_t=Du_{xx}+f(u)$ has a decreasing travelling wave $u=U(x-ct)$ from 1 to 0 iff $c\ge c^*=2\sqrt{Df'(0)}$ (Fisher; Kolmogorov–Petrovsky–Piskunov 1937). Solutions with compactly supported initial values $0\le u_0\le1$, $u_0\not\equiv0$, spread with speed $c^*$; for $D=f'(0)=1$ the front is at $2t-\frac32\log t+O(1)$ (Bramson).
needs: reaction-diffusion-equation
Wright–Fisher model | def | kingmans-coalescent
A population of constant size $N$ in which each individual of a generation chooses its parent uniformly in the preceding one. The number $X_n$ of carriers of an allele is a Markov chain with $X_{n+1}\sim\operatorname{Bin}(N,X_n/N)$ and a martingale, so it is eventually fixed with probability $X_0/N$. With time in units of $N$ generations $X/N$ converges to the diffusion $dX=\sqrt{X(1-X)}\,dB$ and genealogies to Kingman's coalescent.
needs: markov-chains martingale
Keller–Segel system | def | hardy-littlewood-sobolev-inequality
$\rho_t=\Delta\rho-\operatorname{div}(\rho\nabla c)$, $-\Delta c=\rho$ on $\mathbb R^2$, for cells of density $\rho$ attracted by a substance $c$ they emit. For initial density with finite second moment and entropy solutions exist globally if the mass $\int\rho$ is less than $8\pi$ and blow up in finite time if it is larger (Dolbeault–Perthame, Blanchet–Dolbeault–Perthame), since $\frac d{dt}\int|x|^2\rho=4M\left(1-\frac M{8\pi}\right)$. In dimension 1 there is no blow-up.
needs: heat-equation

## network-science
Power-law degree distribution | def | preferential-attachment
The proportion $p_k$ of vertices of degree $k$ behaves like $Ck^{-\tau}$ as $k\to\infty$. The mean is finite iff $\tau>2$, the variance iff $\tau>3$; in random graphs with given degrees and $2<\tau<3$ typical distances are of order $\log\log n$, for $\tau>3$ of order $\log n$. Exponents should be estimated by maximum likelihood with goodness-of-fit tests, not by regression on a log-log plot (Clauset–Shalizi–Newman).
needs: graph
Clustering coefficient | def | small-world-network
Of a graph: $C=\frac{3\cdot\#\text{triangles}}{\#\text{paths of length }2}$, the probability that two random neighbours of a common vertex are adjacent; the local version at $v$ is the proportion of adjacent pairs among its neighbours, and its average over $v$ is in general a different number. For random graphs with $n$ vertices and edge probability $c/n$ it tends to 0; for the cycle with edges to the $k$ nearest neighbours on each side it is $\frac{3(k-1)}{2(2k-1)}$.
needs: graph
Configuration model | def | random-graphs
Random multigraph with prescribed degrees $d_1,\dots,d_n$ of even sum: attach $d_i$ half-edges to vertex $i$ and pair all half-edges uniformly (Bollobás). Conditioned on having no loops and multiple edges it is a uniform simple graph with these degrees. If the empirical degree law converges to $D$ with second moments, the probability of being simple tends to $e^{-\nu/2-\nu^2/4}$, $\nu=\frac{E[D(D-1)]}{E[D]}$.
needs: graph convergence-in-distribution
Molloy–Reed criterion | thm | giant-component
In the configuration model with degree law converging to $D$, $0<E[D^2]<\infty$ with convergent second moments and $P(D=2)<1$: if $E[D(D-2)]>0$, the largest component contains with high probability a positive proportion of the vertices and the second largest $o(n)$; if $E[D(D-2)]\le0$, the largest has $o(n)$ (1995). The proportion is the survival probability of a branching process whose offspring law, after the root, is the size-biased law of $D$ minus 1.
needs: configuration-model
Kleinberg's navigability theorem | thm |
On the grid $\{1,\dots,n\}^2$ let each vertex have one additional directed edge to a vertex at distance $d$ chosen with probability proportional to $d^{-r}$. For $r=2$ passing a message always to the neighbour nearest to the target takes expected time $O(\log^2n)$. For $r\ne2$ every decentralised algorithm, using only the long edges of vertices already visited, needs expected time at least $cn^\alpha$ with $\alpha=\alpha(r)>0$ (2000).
needs: small-world-network
Community detection threshold | thm | spectral-graph-theory
Split $n$ vertices at random into two classes, join pairs in the same class with probability $a/n$ and others with $b/n$. A partition correlated with the classes can be found from the graph with probability tending to 1 iff $(a-b)^2>2(a+b)$; below the threshold the graph is not even distinguishable from a uniform one (Mossel–Neeman–Sly, Massoulié). With probabilities $a\frac{\log n}n,b\frac{\log n}n$ exact recovery is possible for $|\sqrt a-\sqrt b|>\sqrt2$ and impossible for $<$ (Abbe–Bandeira–Hall).
needs: random-graphs
Centrality | def | pagerank
Functions measuring the position of vertices of a connected graph: degree; closeness, the inverse of the sum of distances to all vertices; betweenness $\sum_{s\ne v\ne t}\frac{\sigma_{st}(v)}{\sigma_{st}}$ with $\sigma_{st}$ the number of shortest paths from $s$ to $t$ and $\sigma_{st}(v)$ of those through $v$; the entries of the positive eigenvector of the adjacency matrix. For unweighted graphs all betweenness values are computed in time $O(|V||E|)$ (Brandes).
needs: graph perron-frobenius-theorem

## signal-processing
Digital filter | def |
A linear time-invariant map on sequences, $y=h*x$, with impulse response $h$ and transfer function $H(z)=\sum_nh_nz^{-n}$. It multiplies $e^{i\omega n}$ by $H(e^{i\omega})$ and is bounded on $\ell^\infty$ iff $h\in\ell^1$. Recursive filters $\sum a_ky_{n-k}=\sum b_kx_{n-k}$ have rational $H$; a causal one in lowest terms is stable iff all poles lie in $|z|<1$. Filters with finite $h$ are always stable and can have exactly linear phase.
needs: convolution fourier-series
Landau's density theorem | thm | paley-wiener-theorem
Let $S\subset\mathbb R^d$ be bounded and measurable and $PW_S$ the functions in $L^2(\mathbb R^d)$ with Fourier transform (kernel $e^{-2\pi ix\cdot\xi}$) supported in $S$. If a uniformly discrete $\Lambda$ satisfies $A\|f\|^2\le\sum_{\lambda\in\Lambda}|f(\lambda)|^2$ on $PW_S$ with $A>0$, its lower Beurling density is at least $|S|$; if every $\ell^2$ sequence is interpolated on $\Lambda$ by some $f\in PW_S$, the upper density is at most $|S|$ (1967). Neither condition is sufficient in general.
needs: fourier-transform nyquist-shannon-sampling-theorem
Null space property | thm | convex-optimization
For $A\in\mathbb R^{m\times N}$ every $x$ with at most $s$ nonzero entries is the unique minimiser of $\|z\|_1$ subject to $Az=Ax$ iff $\|v_S\|_1<\|v_{S^c}\|_1$ for all $v\in\ker A\setminus\{0\}$ and all index sets $S$ of size at most $s$, $v_S$ the restriction to $S$. In particular nonzero kernel vectors must have more than $2s$ nonzero entries. Deciding the property is NP-hard in general.
needs: vector-space
Restricted isometry property | def | johnson-lindenstrauss-lemma null-space-property
$A\in\mathbb R^{m\times N}$ has constant $\delta_s$ if $(1-\delta_s)\|x\|^2\le\|Ax\|^2\le(1+\delta_s)\|x\|^2$ for all $x$ with at most $s$ nonzero entries. If $\delta_{2s}<\frac1{\sqrt2}$, $\ell^1$ minimisation recovers all such $x$, stably under noise (Candès–Tao; constant by Cai–Zhang). Matrices with independent $N(0,\frac1m)$ entries have $\delta_s\le\delta$ with high probability for $m\ge C\delta^{-2}s\log(eN/s)$.
needs: compressed-sensing
Donoho–Tanner phase transition | thm | polytopes
Let $A$ be an $m\times N$ Gaussian matrix, $m,s,N\to\infty$ with $m/N\to\delta\in(0,1)$ and $s/m\to\rho$. There is a curve $\rho^*(\delta)$, computed from angles of polytopes, such that a fixed vector with $s$ nonzero entries is recovered by $\ell^1$ minimisation with probability tending to 1 if $\rho<\rho^*(\delta)$ and to 0 if $\rho>\rho^*(\delta)$. Geometrically it counts the faces of the cross-polytope that survive a random projection.
needs: compressed-sensing normal-distribution

## theory-deep-learning
Feedforward neural network | def | graph
A function $f(x)=W_L\sigma(W_{L-1}\cdots\sigma(W_1x+b_1)\cdots+b_{L-1})+b_L$ with matrices $W_l$, vectors $b_l$ and a fixed $\sigma:\mathbb R\to\mathbb R$ applied to each coordinate. $L-1$ is the number of hidden layers, the sizes of the matrices are the widths. With $\sigma(t)=\max(t,0)$ these are exactly the continuous piecewise linear functions with finitely many pieces (Arora et al.). Different parameters can give the same function, for instance after permuting units.
needs: vector-space
Barron's theorem | thm | monte-carlo-integration
Let $f:\mathbb R^d\to\mathbb R$ have a Fourier representation with $C_f=\int|\omega||\hat f(\omega)|\,d\omega<\infty$, $\sigma$ be sigmoidal and $\mu$ a probability measure on the ball of radius $r$. For each $n$ there is a network $f_n$ with one hidden layer of $n$ units with $\int|f-f_n|^2d\mu\le\frac{(2rC_f)^2}n$ (1993). The exponent does not depend on $d$, whereas linear approximation from $n$ fixed functions has worst squared error at least of order $n^{-2/d}$ on this class, with constants depending on $d$.
needs: feedforward-neural-network fourier-transform
Depth separation theorem | thm | circuit-complexity
For each $k\ge1$ there are functions $[0,1]\to[0,1]$ computed by networks with $\max(t,0)$ activation of depth $O(k^3)$ and bounded width whose $L^1$ distance from every such network of depth at most $k$ with at most $2^k$ units is at least $\frac1{64}$ (Telgarsky 2016). The proof counts oscillations of iterated tent maps. In dimension $d$ there are radial functions separating two from one hidden layers by exponential width in $d$ (Eldan–Shamir).
needs: feedforward-neural-network
Implicit bias of gradient descent | thm | least-squares
Among several minimisers the algorithm selects a particular one. For underdetermined least squares, gradient descent from 0 converges to the solution of least Euclidean norm. For the logistic loss on linearly separable data the iterates of gradient descent on $w$ diverge, but $w/\|w\|$ converges to the direction maximising the margin $\min_iy_i\langle w,x_i\rangle/\|w\|$ (Soudry et al. 2018), at rate $1/\log t$.
needs: gradient-descent
Mean-field limit of neural networks | thm | wasserstein-distance
For $f(x)=\frac1N\sum_{i=1}^N\phi(x,\theta_i)$ trained by gradient flow, with learning rate of order $N$, the empirical measure of the $\theta_i$ converges as $N\to\infty$ to a solution of $\partial_t\rho=\operatorname{div}(\rho\nabla\frac{\delta R}{\delta\rho})$, the Wasserstein gradient flow of the risk $R(\rho)$, for smooth bounded $\phi$ (Mei–Montanari–Nguyen, Rotskoff–Vanden-Eijnden, Sirignano–Spiliopoulos, Chizat–Bach). $R$ is convex in $\rho$ for convex losses.
needs: feedforward-neural-network optimal-transport
Benign overfitting | thm | double-descent
For linear regression with Gaussian covariates of covariance eigenvalues $\lambda_1\ge\lambda_2\ge\cdots$ and noise of variance $\sigma^2$, let $r_k=\frac{\sum_{i>k}\lambda_i}{\lambda_{k+1}}$, $R_k=\frac{(\sum_{i>k}\lambda_i)^2}{\sum_{i>k}\lambda_i^2}$ and $k^*=\min\{k:r_k\ge bn\}$. The variance part of the excess risk of the interpolator of least norm is of order $\sigma^2\left(\frac{k^*}n+\frac n{R_{k^*}}\right)$ for a constant $b$ (Bartlett–Long–Lugosi–Tsigler 2020). So interpolating noisy data can be consistent if the eigenvalues have a long flat tail.
needs: least-squares normal-distribution

## continuum-mechanics
Deformation gradient | def | riemannian-metric
$F=\nabla y$ for a deformation $y:\Omega\to\mathbb R^3$, $\det F>0$. $C=F^TF$ is the metric pulled back by $y$; $C=1$ on a connected $\Omega$ iff $y$ is a rigid motion. The strain is $E=\frac12(C-1)=e(u)+\frac12\nabla u^T\nabla u$ for the displacement $u=y-x$, with linearisation $e(u)=\frac12(\nabla u+\nabla u^T)$. By polar decomposition $F=RU$ with $R\in SO(3)$ and $U=\sqrt C$.
needs: derivative
Balance laws of continuum mechanics | def | euler-equations navier-stokes-equations
For density $\rho$, velocity $v$, stress $\sigma$ and body force $b$ per mass: $\partial_t\rho+\operatorname{div}(\rho v)=0$ and $\rho(\partial_tv+v\cdot\nabla v)=\operatorname{div}\sigma+\rho b$, $\sigma=\sigma^T$. They follow from conservation of mass and momentum for every part of the body and hold for all materials; a constitutive law for $\sigma$ completes them, e.g. $\sigma=-p$ for ideal fluids, $\sigma=-p+2\mu\,e(v)$ for incompressible Newtonian ones.
needs: cauchy-stress-theorem stokess-theorem
Linear elasticity | def | elliptic-pde
$-\operatorname{div}\sigma=f$, $\sigma=2\mu\,e(u)+\lambda\operatorname{tr}e(u)\,1$ for the displacement $u:\Omega\to\mathbb R^3$ of an isotropic body with Lamé constants $\mu,\lambda$, $e(u)=\frac12(\nabla u+\nabla u^T)$. If $\mu>0$ and $3\lambda+2\mu>0$ the energy $\int\mu|e(u)|^2+\frac\lambda2(\operatorname{tr}e(u))^2$ is coercive, and with $u$ prescribed on a part of the boundary of positive area there is a unique weak solution.
needs: cauchy-stress-theorem weak-solution deformation-gradient
Korn's inequality | thm | poincare-inequality
On a bounded connected Lipschitz domain $\Omega\subset\mathbb R^n$ and for $1<p<\infty$, $\|\nabla u\|_{L^p}\le C(\|e(u)\|_{L^p}+\|u\|_{L^p})$ with $e(u)=\frac12(\nabla u+\nabla u^T)$; moreover $\min_A\|\nabla u-A\|_{L^p}\le C\|e(u)\|_{L^p}$ over constant skew-symmetric $A$. For $u\in H^1_0$ one has $\|\nabla u\|_{L^2}^2\le2\|e(u)\|_{L^2}^2$. For $p=1$ and $p=\infty$ it is false (Ornstein).
needs: sobolev-space
Hyperelastic material | def | calculus-of-variations
A material with stored energy $W(F)$ of the deformation gradient, whose equilibria are critical points of $\int_\Omega W(\nabla y)-f\cdot y\,dx$, $-\operatorname{div}\partial_FW(\nabla y)=f$. Frame indifference requires $W(RF)=W(F)$ for $R\in SO(3)$, isotropy $W(FR)=W(F)$. With $W(F)\to\infty$ as $\det F\to0^+$ these exclude convexity of $W$ in $F$. Example: $W=\frac\mu2(|F|^2-3)-\mu\log\det F+\frac\lambda2(\log\det F)^2$ (neo-Hookean).
needs: deformation-gradient euler-lagrange-equation
Ball's existence theorem | thm | quasiconvexity-in-the-sense-of-morrey
Let $W(F)=g(F,\operatorname{cof}F,\det F)$ with $g$ convex (polyconvexity), $W\to\infty$ as $\det F\to0^+$, $W=\infty$ for $\det F\le0$, and $W(F)\ge c(|F|^p+|\operatorname{cof}F|^q+|\det F|^r)-C$ with $p\ge2$, $q\ge\frac p{p-1}$, $r>1$. Then $\int_\Omega W(\nabla y)$ has a minimiser in $W^{1,p}$ with given values on a part of $\partial\Omega$ of positive area, if some admissible $y$ has finite energy (1977). Whether minimisers satisfy the equilibrium equations is open in general.
needs: hyperelastic-material direct-method sobolev-space
Friesecke–James–Müller rigidity theorem | thm | korns-inequality
For a bounded connected Lipschitz domain $\Omega\subset\mathbb R^n$, $n\ge2$, there is $C$ such that for each $y\in H^1(\Omega,\mathbb R^n)$ there is a constant $R\in SO(n)$ with $\|\nabla y-R\|_{L^2}\le C\|\operatorname{dist}(\nabla y,SO(n))\|_{L^2}$ (2002). $C$ is invariant under scaling of $\Omega$. It is the nonlinear version of Korn's inequality, and strengthens the rigidity of maps with $\nabla y\in SO(n)$ almost everywhere (Reshetnyak).
needs: sobolev-space orthogonal-group
Kirchhoff plate theory | thm |
For a hyperelastic plate $S\times(-\frac h2,\frac h2)$ whose energy density $W\ge c\operatorname{dist}^2(F,SO(3))$ vanishes on $SO(3)$ and is $C^2$ near it, $h^{-3}\int W(\nabla y)$ $\Gamma$-converges as $h\to0$ to $\frac1{24}\int_SQ_2(\mathrm{II})\,dx'$ on isometric immersions $S\to\mathbb R^3$ in $H^2$, and to $\infty$ otherwise; $\mathrm{II}$ is the second fundamental form, $Q_2$ the quadratic form $D^2W(1)$ minimised over the normal components (Friesecke–James–Müller 2002).
needs: hyperelastic-material gamma-convergence second-fundamental-form
Eshelby's inclusion theorem | thm | newtonian-potential
In an infinite homogeneous linearly elastic body let a stress-free strain $e^*$, constant on a bounded region $D$ and 0 outside, be imposed. If $D$ is an ellipsoid, the resulting strain is constant in $D$ (1957). Conversely, for isotropic material in dimension 3, if this holds for every constant $e^*$ and $D$ is a bounded Lipschitz domain with connected complement, $D$ is an ellipsoid (Kang–Milton, Liu 2008).
needs: linear-elasticity

## data-assimilation
Filtering problem | def | hidden-markov-model
Given a Markov process $X$, the signal, and observations $Y$, for instance $Y_k=h(X_k)+V_k$ or $dY=h(X)\,dt+dW$ with noise independent of $X$, determine the conditional law $\pi_t$ of $X_t$ given $(Y_s)_{s\le t}$. $\int f\,d\pi_t=E[f(X_t)|\mathcal F^Y_t]$ is the best estimate of $f(X_t)$ in mean square. The law of $X_t$ given later observations too is called smoothing, given only earlier ones prediction.
needs: conditional-expectation stochastic-processes
Bayesian filtering recursion | algo |
For a Markov chain with transition density $p(x'|x)$ and observations with conditional density $g(y|x)$, the filtering density is updated in two steps: prediction $\pi_{k|k-1}(x')=\int p(x'|x)\pi_{k-1}(x)\,dx$, and correction $\pi_k(x)=\frac{g(y_k|x)\pi_{k|k-1}(x)}{\int g(y_k|z)\pi_{k|k-1}(z)\,dz}$. For finite state space this is the forward algorithm, for linear Gaussian models the Kalman filter.
needs: filtering-problem bayess-theorem
Kalman–Bucy filter | thm | linear-quadratic-regulator
For $dX=AX\,dt+dB$, $dY=CX\,dt+dW$ with independent Brownian motions of covariances $Q$ and $R>0$ and Gaussian $X_0$ the conditional law of $X_t$ is $N(m_t,P_t)$ with $dm=Am\,dt+PC^TR^{-1}(dY-Cm\,dt)$, $\dot P=AP+PA^T+Q-PC^TR^{-1}CP$ (1961). $P$ does not depend on the observations. The equation for $P$ is dual to the Riccati equation of the linear–quadratic regulator.
needs: filtering-problem stochastic-differential-equation
Zakai equation | thm | spdes
Let $dX=b(X)\,dt+\sigma(X)\,dB$ with generator $L$, $dY=h(X)\,dt+dW$ with independent standard Brownian motions and $h$ bounded. The conditional law of $X_t$ has density $p/\int p$, where $dp=L^*p\,dt+h\,p\cdot dY$, if a sufficiently regular solution $p$ exists. The normalised law satisfies the nonlinear Kushner–Stratonovich equation $d\pi(f)=\pi(Lf)\,dt+(\pi(hf)-\pi(h)\pi(f))\cdot(dY-\pi(h)\,dt)$.
needs: filtering-problem girsanovs-theorem itos-formula
Particle filter | algo | monte-carlo-integration
Approximates the filtering law by $N$ points: move each by the Markov transition, give it weight $g(y_k|x)$, and draw $N$ new points with probabilities proportional to the weights (Gordon–Salmond–Smith 1993). For bounded positive $g$ and bounded $f$ the error of $\int f\,d\pi_k$ in $L^2$ is at most $C_kN^{-1/2}$, with a central limit theorem (Del Moral); $C_k$ is bounded in $k$ under strong mixing. In high dimension the weights typically degenerate.
needs: bayesian-filtering-recursion
Ensemble Kalman filter | algo |
Represents the state by $N$ vectors, moves each by the possibly nonlinear dynamics, and corrects each by $x\mapsto x+K(y+\eta-Cx)$, where $K$ is the Kalman gain computed from the empirical covariance and $\eta$ is a sample of the observation noise (Evensen 1994; Burgers et al.). For linear Gaussian models it converges to the Kalman filter as $N\to\infty$; for nonlinear dynamics the limit is in general not the conditional law. The covariance matrix need not be stored.
needs: kalman-filter
4D-Var | algo | tikhonov-regularisation backpropagation
Estimates the initial state of $x_{k+1}=M_k(x_k)$ by minimising $J(x_0)=\frac12\|x_0-x_b\|^2_{B^{-1}}+\frac12\sum_k\|y_k-H_k(x_k)\|^2_{R_k^{-1}}$ for a background $x_b$, $\|v\|^2_A=v^TAv$. For Gaussian prior $N(x_b,B)$ and noise $N(0,R_k)$ the minimiser maximises the posterior density of $x_0$. The gradient is computed by one integration backwards of the adjoint of the linearised model. For linear $M_k,H_k$ the final state agrees with the Kalman filter.
needs: bayess-theorem normal-distribution
Stability of the optimal filter | thm | mixing-time
The filter forgets a wrong initial law: if the transition kernel satisfies $\varepsilon\nu\le P(x,\cdot)\le\varepsilon^{-1}\nu$ for a probability measure $\nu$ and $g>0$, filters started from any two laws approach each other exponentially in total variation, at a rate depending only on $\varepsilon$ (Atar–Zeitouni, Del Moral–Guionnet). For the Kalman filter it holds if $(A,C)$ is detectable and $(A,Q^{1/2})$ stabilisable. Ergodicity of the signal alone does not suffice.
needs: bayesian-filtering-recursion

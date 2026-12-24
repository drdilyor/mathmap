## ode
Initial value problem | def |
For $f:D\to\mathbb R^n$ continuous on an open set $D\subset\mathbb R\times\mathbb R^n$: find a $C^1$ curve $x$ on an interval around $t_0$ with $\dot x=f(t,x)$ and $x(t_0)=x_0$. Equivalently $x(t)=x_0+\int_{t_0}^tf(s,x(s))ds$ with $x$ continuous. An equation of order $m$ becomes a first-order system for $(x,\dot x,\dots,x^{(m-1)})$, and a nonautonomous one becomes autonomous by adding $t$ as an unknown with $\dot t=1$.
needs: derivative fundamental-theorem-of-calculus
Peano's existence theorem | thm | functional-analysis
If $f$ is continuous near $(t_0,x_0)\in\mathbb R\times\mathbb R^n$, the problem $\dot x=f(t,x)$, $x(t_0)=x_0$ has at least one solution on some interval around $t_0$. Uniqueness may fail: $\dot x=3x^{2/3}$, $x(0)=0$ has the solutions $0$ and $t^3$. In every infinite-dimensional Banach space there is a continuous $f$ without local solutions (Godunov).
needs: initial-value-problem arzela-ascoli-theorem
Linear system of differential equations | def | matrix-exponential
$\dot x=A(t)x$ with $A$ a continuous $n\times n$ matrix function on an interval $I$. Solutions exist on all of $I$ and form a vector space of dimension $n$. A fundamental matrix $\Phi$ has a basis of solutions as columns; $\det\Phi(t)=\det\Phi(t_0)\exp\int_{t_0}^t\operatorname{tr}A(s)ds$ (Liouville). In general $\Phi$ is not $\exp\int A$, unless the matrices involved commute.
needs: initial-value-problem vector-space determinant
Variation of constants | thm | semigroup-methods-for-evolution-equations
If $\Phi$ is a fundamental matrix of $\dot x=A(t)x$, the solution of $\dot x=A(t)x+b(t)$ with $x(t_0)=x_0$ is $x(t)=\Phi(t)\Phi(t_0)^{-1}x_0+\int_{t_0}^t\Phi(t)\Phi(s)^{-1}b(s)ds$. For constant $A$ this is $e^{(t-t_0)A}x_0+\int_{t_0}^te^{(t-s)A}b(s)ds$. Applied to $\dot x=Ax+g(x)$ it gives an integral equation for nonlinear perturbations.
needs: linear-system-of-differential-equations
Dependence on initial values | thm | dynamical-systems
Let $f(t,x)$ be continuous and $C^k$ in $x$ with these derivatives continuous, $k\ge1$. Then the solution $\phi_t(x_0)$ of $\dot x=f(t,x)$, $x(t_0)=x_0$ is $C^k$ in $x_0$ on the open set where it exists, and $Y(t)=D\phi_t(x_0)$ solves the variational equation $\dot Y=D_xf(t,\phi_t(x_0))Y$, $Y(t_0)=I$. For autonomous $f$ the maps satisfy $\phi_{t+s}=\phi_t\circ\phi_s$ where defined.
needs: picard-lindelof-theorem linear-system-of-differential-equations
Stability of an equilibrium | def | feedback-stabilisation
An equilibrium $x^*$ of $\dot x=f(x)$ is stable if for each neighbourhood $U$ of $x^*$ there is a neighbourhood $V$ whose solutions stay in $U$ for all $t\ge0$; it is asymptotically stable if moreover solutions starting near $x^*$ tend to it. For $f\in C^1$: if all eigenvalues of $Df(x^*)$ have negative real part it is asymptotically stable, and if one has positive real part it is unstable (Lyapunov).
needs: initial-value-problem eigenvalue
LaSalle's invariance principle | thm | control-theory
Let $K$ be a compact positively invariant set of $\dot x=f(x)$, $f$ locally Lipschitz, and $V$ a $C^1$ function with $\dot V=\nabla V\cdot f\le0$ on $K$. Every solution starting in $K$ approaches the largest invariant subset of $\{x\in K:\dot V(x)=0\}$. It proves asymptotic stability of the lower equilibrium of the damped pendulum with the energy as $V$, where $\dot V$ is not negative definite.
needs: lyapunov-function
Regular singular point | def | hypergeometric-function
The equation $y''+p(z)y'+q(z)y=0$ has a regular singular point at $z_0$ if it is singular there, $p$ has a pole of order at most 1 and $q$ one of order at most 2. With $p_0,q_0$ the coefficients of $(z-z_0)^{-1}$, $(z-z_0)^{-2}$, there is a solution $(z-z_0)^\rho\sum_{k\ge0}a_k(z-z_0)^k$ for the root $\rho$ of $\rho(\rho-1)+p_0\rho+q_0=0$ of larger real part; a second one may contain a logarithm if the roots differ by an integer (Fuchs, Frobenius).
needs: linear-system-of-differential-equations power-series

## isomonodromy
Fuchsian system | def | hypergeometric-function
$\frac{dY}{dz}=\sum_{i=1}^n\frac{A_i}{z-a_i}Y$ with constant $m\times m$ matrices $A_i$ and distinct points $a_i\in\mathbb C$; the residue at $\infty$ is $-\sum A_i$. If no two eigenvalues of $A_i$ differ by a nonzero integer, the local monodromy at $a_i$ is conjugate to $e^{2\pi iA_i}$. For $m=2$ and three singular points including $\infty$ solutions are given by hypergeometric functions.
needs: regular-singular-point
Monodromy of a linear differential equation | def | monodromy covering-space
For $Y'=A(z)Y$ with $A$ holomorphic on $X=\mathbb P^1\setminus S$, $S$ finite, analytic continuation of a fundamental matrix along a loop $\gamma$ gives $YM_\gamma$ with $M_\gamma\in GL_m(\mathbb C)$ constant. With a suitable order of composition of loops, $\gamma\mapsto M_\gamma$ is a representation of $\pi_1(X)$, defined up to conjugation. For $zy'=\alpha y$ the loop around $0$ gives $e^{2\pi i\alpha}$.
needs: linear-system-of-differential-equations analytic-continuation fundamental-group
Hilbert's twenty-first problem | thm | riemann-hilbert-correspondence
Is every representation $\pi_1(\mathbb P^1\setminus S)\to GL_m(\mathbb C)$ the monodromy of a Fuchsian system with singularities in $S$? Yes for $m=2$ (Dekkers) and for irreducible representations (Bolibrukh, Kostov); no in general, the first counterexample having $m=3$ and four singular points (Bolibrukh 1989). Systems with regular singularities, where solutions grow at most polynomially, exist for every representation (Plemelj).
needs: fuchsian-system monodromy-of-a-linear-differential-equation
Schlesinger equations | def | integrable-systems
$\frac{\partial A_i}{\partial a_j}=\frac{[A_i,A_j]}{a_i-a_j}$ for $j\ne i$, $\frac{\partial A_i}{\partial a_i}=-\sum_{j\ne i}\frac{[A_i,A_j]}{a_i-a_j}$. They describe deformations of the Fuchsian system with residues $A_i$ at $a_i$ which keep its monodromy constant. Solutions continue meromorphically to the universal covering of the space of distinct $(a_1,\dots,a_n)$ (Malgrange, Miwa). For $2\times2$ matrices and four singular points they reduce to the sixth Painlevé equation.
needs: fuchsian-system monodromy-of-a-linear-differential-equation
Painlevé equations | def | tracy-widom-distribution stokes-phenomenon airy-function
Six families $\mathrm P_{\mathrm I},\dots,\mathrm P_{\mathrm{VI}}$, among them $y''=6y^2+z$ and $y''=2y^3+zy+\alpha$; $\mathrm P_{\mathrm{VI}}$ has four parameters and degenerates to the others. Each is the condition that a $2\times2$ linear system keeps its monodromy and Stokes data. The solution $q$ of $\mathrm P_{\mathrm{II}}$ with $\alpha=0$ and $q\sim\operatorname{Ai}$ at $+\infty$ gives the Tracy–Widom distribution $F_2(s)=\exp(-\int_s^\infty(x-s)q(x)^2dx)$.
needs: painleve-property
Riemann–Hilbert problem | def | riemann-hilbert-problem-for-orthogonal-polynomials random-matrix-theory
Given an oriented contour $\Sigma\subset\mathbb C$ and $v:\Sigma\to GL_m(\mathbb C)$, find $Y$ holomorphic on $\mathbb C\setminus\Sigma$ with boundary values satisfying $Y_+=Y_-v$ on $\Sigma$ and $Y\to I$ at $\infty$. If $v-I\in L^2\cap L^\infty$, the problem posed in $L^2$ is equivalent to a singular integral equation on $\Sigma$. Integrable equations, orthogonal polynomials and Painlevé functions have such descriptions; asymptotics follow by deforming $\Sigma$ (Deift–Zhou steepest descent).
needs: holomorphic-function cauchys-integral-formula

## pde
Elliptic, parabolic and hyperbolic equations | def | quadratic-forms
$\sum a_{ij}(x)\partial_{ij}u+\sum b_i\partial_iu+cu=f$ with $(a_{ij})$ symmetric is elliptic at $x$ if $(a_{ij}(x))$ is definite, and hyperbolic if it is nondegenerate with exactly one eigenvalue of the opposite sign. It is parabolic if exactly one eigenvalue is 0, the others have one sign, and the first-order part does not vanish in the null direction. The type may change: $yu_{xx}+u_{yy}=0$ is elliptic for $y>0$ and hyperbolic for $y<0$ (Tricomi).
needs: sylvesters-law-of-inertia
Boundary condition | def | dirichlet-problem
Dirichlet: $u=g$ on $\partial\Omega$; Neumann: $\partial_\nu u=g$; Robin: $\partial_\nu u+\beta u=g$. The first is imposed on the function space, the second appears from integration by parts in the weak formulation. On a bounded connected Lipschitz domain $-\Delta u=f$, $\partial_\nu u=g$ is solvable iff $\int_\Omega f+\int_{\partial\Omega}g=0$, and then uniquely up to constants.
needs: laplace-equation
Well-posed problem | def | inverse-problems
A problem for which, in specified function spaces, a solution exists, is unique and depends continuously on the data (Hadamard). The Cauchy problem $u_{xx}+u_{yy}=0$, $u(x,0)=0$, $u_y(x,0)=\frac1n\sin nx$ is not: the data tend to 0 but $u=\frac1{n^2}\sin nx\sinh ny$ is unbounded for $y\ne0$. For evolution equations one also asks that the solution be continuous in time with values in the space of the data.
needs: function-spaces
Energy estimate | thm | function-spaces
Multiplying an equation by $u$ or $u_t$ and integrating by parts bounds norms of $u$ by the data. For $u_t=\Delta u$ with zero boundary values, $\frac12\|u(t)\|_{L^2}^2+\int_0^t\|\nabla u\|_{L^2}^2ds=\frac12\|u(0)\|_{L^2}^2$. For linear problems it gives uniqueness and continuous dependence; applied uniformly to approximate solutions it gives existence by weak compactness.
needs: heat-equation boundary-condition
Duhamel's principle | thm | dispersive-pde
If $S(t)u_0$ solves a linear equation $u_t=Lu$, $u(0)=u_0$, then $u(t)=S(t)u_0+\int_0^tS(t-s)f(s)ds$ solves $u_t=Lu+f$. For $u_{tt}=\Delta u+f$ with zero data, $u(t)=\int_0^tv_s(t)ds$, where $v_s$ solves the free equation with $v_s=0$, $\partial_tv_s=f(s)$ at time $s$. With $f=F(u)$ it turns a semilinear equation into a fixed point problem.
needs: variation-of-constants
Faedo–Galerkin method | algo | finite-element-method
Replaces an evolution equation in a space $V$ with basis $(w_k)$ by the ordinary differential equations for $u_m=\sum_{k\le m}c_k(t)w_k$ obtained by testing with $w_1,\dots,w_m$. Energy estimates uniform in $m$ give a weakly convergent subsequence. To pass to the limit in nonlinear terms one needs strong convergence, provided e.g. by the Aubin–Lions lemma from a bound on $\partial_tu_m$.
needs: weak-solution energy-estimate picard-lindelof-theorem
Holmgren's uniqueness theorem | thm | distribution-theory
Let $P$ be a linear differential operator with analytic coefficients and $S$ a noncharacteristic $C^1$ hypersurface. A distribution solution of $Pu=0$ near a point of $S$ that vanishes on one side of $S$ vanishes in a neighbourhood of the point. So solutions of the Cauchy problem are unique also among nonanalytic functions. The proof solves the transposed equation by the Cauchy–Kovalevskaya theorem; for smooth coefficients uniqueness can fail.
needs: cauchy-kovalevskaya-theorem

## elliptic-pde
Uniformly elliptic operator | def | pseudodifferential-operator
$Lu=-\partial_i(a_{ij}\partial_ju)+b_i\partial_iu+cu$ (divergence form) or $-a_{ij}\partial_{ij}u+b_i\partial_iu+cu$ with $\lambda|\xi|^2\le a_{ij}(x)\xi_i\xi_j\le\Lambda|\xi|^2$ for all $x,\xi$ and constants $0<\lambda\le\Lambda$. The first form has weak solutions for measurable $a_{ij}$; the second is treated with strong or viscosity solutions. An operator of order $m$ is elliptic if its principal symbol satisfies $p_m(x,\xi)\ne0$ for real $\xi\ne0$.
needs: elliptic-parabolic-and-hyperbolic-equations weak-solution
Caccioppoli inequality | thm | calculus-of-variations
If $\operatorname{div}(A\nabla u)=0$ weakly in $B_{2r}$ with $A$ bounded measurable and uniformly elliptic, then $\int_{B_r}|\nabla u|^2\le\frac C{r^2}\int_{B_{2r}}|u-c|^2$ for every constant $c$, with $C$ depending only on $\lambda,\Lambda$. One tests with $\eta^2(u-c)$, $\eta$ a cutoff function. With the Sobolev–Poincaré inequality and Gehring's lemma it yields $\nabla u\in L^{2+\varepsilon}_{loc}$ (Meyers).
needs: uniformly-elliptic-operator
Harnack inequality | thm | harmonic-function
Let $u\ge0$ be a weak solution of $\operatorname{div}(A\nabla u)=0$ in $B_{2r}$ with $A$ measurable and uniformly elliptic. Then $\sup_{B_r}u\le C\inf_{B_r}u$ with $C$ depending only on the dimension and the ellipticity constants (Moser 1961). It implies Hölder continuity and Liouville's theorem: solutions on $\mathbb R^n$ bounded from below are constant.
needs: uniformly-elliptic-operator
Schauder estimates | thm |
Let $a_{ij}\partial_{ij}u=f$ in $B_1$ with $a_{ij}$ uniformly elliptic and $a_{ij},f\in C^\alpha$, $0<\alpha<1$. Then $\|u\|_{C^{2,\alpha}(B_{1/2})}\le C(\|f\|_{C^\alpha(B_1)}+\|u\|_{L^\infty(B_1)})$. For $\alpha=0$ this fails: $\Delta u=f$ with $f$ continuous need not have a $C^2$ solution. With estimates up to the boundary, the continuity method solves the Dirichlet problem in $C^{2,\alpha}$.
needs: uniformly-elliptic-operator holder-continuity
Calderón–Zygmund estimates | thm | function-spaces
If $\Delta u=f$ in $B_1$ and $1<p<\infty$, then $\|D^2u\|_{L^p(B_{1/2})}\le C(\|f\|_{L^p(B_1)}+\|u\|_{L^p(B_1)})$. The same holds for $a_{ij}\partial_{ij}u=f$ with $a_{ij}$ uniformly elliptic and continuous, or of vanishing mean oscillation (Chiarenza–Frasca–Longo). It is false for $p=1$ and $p=\infty$, where $D^2u$ lies in weak $L^1$ and in BMO respectively.
needs: calderon-zygmund-theorem uniformly-elliptic-operator
Fredholm alternative for elliptic equations | thm | spectral-geometry
Let $L$ be uniformly elliptic in divergence form with bounded coefficients on a bounded domain $\Omega$. Either $Lu=f$ has a unique solution $u\in H_0^1(\Omega)$ for each $f\in H^{-1}(\Omega)$, or $Lu=0$ has a nonzero solution. The kernels of $L$ and its adjoint $L^*$ have equal finite dimension, and $Lu=f$ is solvable iff $f$ annihilates $\ker L^*$. The spectrum of $L$ is discrete.
needs: fredholm-alternative uniformly-elliptic-operator sobolev-space
Krylov–Safonov theorem | thm | stochastic-control
Nonnegative strong solutions of $a_{ij}(x)\partial_{ij}u=0$ with merely measurable uniformly elliptic coefficients satisfy Harnack's inequality, hence are Hölder continuous. The proof uses the Aleksandrov–Bakelman–Pucci bound of $\sup u$ by the $L^n$ norm of the right-hand side. For concave $F$ it leads to $C^{2,\alpha}$ solutions of $F(D^2u)=0$ (Evans, Krylov); without concavity there are singular solutions in dimension $\ge5$ (Nadirashvili–Tkachev–Vlăduţ).
needs: harnack-inequality
Method of sub- and supersolutions | thm | viscosity-solutions
Let $f(x,u)$ be $C^1$ and $\Omega$ bounded and smooth. If $\underline u\le\overline u$ are smooth with $-\Delta\underline u\le f(x,\underline u)$, $-\Delta\overline u\ge f(x,\overline u)$ and $\underline u\le0\le\overline u$ on $\partial\Omega$, then $-\Delta u=f(x,u)$, $u|_{\partial\Omega}=0$ has a solution with $\underline u\le u\le\overline u$. It is the limit of the monotone iteration $(-\Delta+K)u_{k+1}=f(x,u_k)+Ku_k$ with $K$ large.
needs: maximum-principle
Pohozaev identity | thm | sobolev-inequality
If $-\Delta u=g(u)$ in a bounded smooth domain $\Omega\subset\mathbb R^n$, $u=0$ on $\partial\Omega$ and $G(u)=\int_0^ug$, then $n\int_\Omega G(u)-\frac{n-2}2\int_\Omega|\nabla u|^2=\frac12\int_{\partial\Omega}|\partial_\nu u|^2\,x\cdot\nu$. Hence for $\Omega$ star-shaped, $n\ge3$ and $p\ge\frac{n+2}{n-2}$ the equation $-\Delta u=u^p$ has no positive solution vanishing on $\partial\Omega$. In an annulus there are such solutions.
needs: laplace-equation boundary-condition
Gidas–Ni–Nirenberg theorem | thm | geometric-analysis
Positive solutions $u\in C^2(\overline B)$ of $-\Delta u=f(u)$ in a ball with $u=0$ on the boundary and $f$ Lipschitz are radially symmetric and decreasing in $|x|$. The proof compares $u$ with its reflections in moving planes (Aleksandrov, Serrin). By the same method, if $-\Delta u=1$ in a smooth bounded domain, $u=0$ and $\partial_\nu u$ is constant on the boundary, the domain is a ball (Serrin).
needs: maximum-principle
P-Laplace equation | def | calculus-of-variations
$\operatorname{div}(|\nabla u|^{p-2}\nabla u)=0$, $1<p<\infty$, the Euler–Lagrange equation of $\int|\nabla u|^p$; degenerate for $p>2$ and singular for $p<2$ where $\nabla u=0$. Weak solutions are $C^{1,\alpha}$ (Uraltseva, Uhlenbeck), but in general not $C^2$. With given boundary values in $W^{1,p}$ there is a unique weak solution, by strict convexity.
needs: weak-solution euler-lagrange-equation
Unique continuation | thm | inverse-problems
Let $a_{ij}$ be Lipschitz and uniformly elliptic on a connected open set, and $|a_{ij}\partial_{ij}u|\le C(|u|+|\nabla u|)$. If $u$ vanishes to infinite order at a point, then $u=0$ (Aronszajn, Cordes). The proof uses Carleman estimates, $L^2$ inequalities with weights $e^{\tau\varphi}$ uniform for large $\tau$. For $n\ge3$ there are counterexamples with $a_{ij}$ Hölder continuous of each exponent $<1$ (Pliś, Miller).
needs: uniformly-elliptic-operator

## parabolic-pde
Parabolic maximum principle | thm | ricci-flow
Let $u_t-a_{ij}\partial_{ij}u-b_i\partial_iu\le0$ in $\Omega\times(0,T]$ with $\Omega$ bounded, coefficients bounded and $(a_{ij})$ uniformly elliptic. Then $\max u$ over $\overline\Omega\times[0,T]$ is attained at $t=0$ or on $\partial\Omega$. If it is also attained at an interior point at time $t_0>0$ and $\Omega$ is connected, $u$ is constant for $t\le t_0$ (Nirenberg). Consequently ordered solutions of $u_t=\Delta u+f(u)$, $f$ Lipschitz, stay ordered.
needs: maximum-principle heat-equation
Parabolic Harnack inequality | thm | markov-chains
For nonnegative weak solutions of $u_t=\partial_i(a_{ij}\partial_ju)$ in $B_{2r}\times(0,4r^2)$, $a_{ij}$ measurable and uniformly elliptic, $\sup_{B_r\times(r^2,2r^2)}u\le C\inf_{B_r\times(3r^2,4r^2)}u$ with $C$ depending on the dimension and ellipticity constants only (Moser 1964). The gap in time is necessary, already for the heat equation. It implies Hölder continuity of weak solutions (Nash).
needs: harnack-inequality heat-equation
Aronson's Gaussian bounds | thm | stochastic-differential-equation
Let $\Gamma(t,x,y)$ be the fundamental solution of $u_t=\partial_i(a_{ij}(x)\partial_ju)$ on $\mathbb R^n$ with $a_{ij}$ measurable and uniformly elliptic. Then $C^{-1}t^{-n/2}e^{-C|x-y|^2/t}\le\Gamma(t,x,y)\le Ct^{-n/2}e^{-|x-y|^2/Ct}$ with $C$ depending only on $n,\lambda,\Lambda$. On complete manifolds such bounds, with volumes of balls instead of $t^{n/2}$, are equivalent to volume doubling and a Poincaré inequality (Grigor'yan, Saloff-Coste).
needs: parabolic-harnack-inequality fundamental-solution
Li–Yau inequality | thm | heat-kernel-on-a-riemannian-manifold perelmans-entropy
A positive solution of $u_t=\Delta u$ on a complete Riemannian $n$-manifold with nonnegative Ricci curvature satisfies $\frac{|\nabla u|^2}{u^2}-\frac{u_t}u\le\frac n{2t}$, with equality for the heat kernel of $\mathbb R^n$. Integration along geodesics gives $u(x,s)\le u(y,t)\left(\frac ts\right)^{n/2}e^{d(x,y)^2/4(t-s)}$ for $0<s<t$. Hamilton proved analogues for the Ricci flow.
needs: heat-equation ricci-curvature
Hille–Yosida theorem | thm | feller-process
A linear operator $A$ on a Banach space generates a strongly continuous semigroup with $\|e^{tA}\|\le Me^{\omega t}$, $t\ge0$, iff it is closed and densely defined and every $\lambda>\omega$ lies in its resolvent set with $\|(\lambda-A)^{-k}\|\le\frac M{(\lambda-\omega)^k}$ for all $k\ge1$ (Hille, Yosida 1948 for $M=1$, where $k=1$ suffices; Feller, Miyadera, Phillips). In Hilbert spaces $A$ generates contractions iff it is densely defined, $\operatorname{Re}\langle Ax,x\rangle\le0$ and $\lambda-A$ is surjective for some $\lambda>0$ (Lumer–Phillips).
needs: one-parameter-semigroup resolvent closed-operator
Analytic semigroup | def | spectral-theory
A strongly continuous semigroup $e^{tA}$ on a Banach space that extends holomorphically to a sector around $(0,\infty)$, bounded near 0 on smaller sectors. Equivalently, for some $\omega\in\mathbb R$, $\delta>0$ the sector $|\arg(\lambda-\omega)|<\frac\pi2+\delta$ lies in the resolvent set and $\|(\lambda-A)^{-1}\|\le\frac C{|\lambda-\omega|}$ there. Then $\|Ae^{tA}\|\le C/t$ for $0<t\le1$. The Laplacian on $L^p(\mathbb R^n)$, $1\le p<\infty$, generates one; translations do not.
needs: one-parameter-semigroup holomorphic-function
Fujita exponent | thm | nonlinear-schrodinger-equation
For $u_t=\Delta u+u^p$ on $\mathbb R^n$ with bounded continuous $u_0\ge0$, $u_0\not\equiv0$: if $1<p\le1+\frac2n$ every solution blows up in finite time; if $p>1+\frac2n$ sufficiently small, decaying data give global solutions, and large data blow up (Fujita 1966; the critical case is due to Hayakawa and Kobayashi–Sirao–Tanaka). Blow-up at time $T$ satisfies $\|u(t)\|_\infty\ge((p-1)(T-t))^{-1/(p-1)}$.
needs: heat-equation parabolic-maximum-principle
Travelling wave | def | mathematical-biology
A solution $u(t,x)=U(x-ct)$. For $u_t=u_{xx}+f(u)$ the profile solves $U''+cU'+f(U)=0$; fronts correspond to orbits connecting two equilibria. For $f=u(1-u)$ fronts from 1 at $-\infty$ to 0 at $+\infty$ with $0\le U\le1$ exist iff $c\ge2$ (Fisher, Kolmogorov–Petrovsky–Piskunov). For $f=u(1-u)(u-a)$, $0<a<1$, there is one speed only, $c=(1-2a)/\sqrt2$.
needs: reaction-diffusion-equation
Fokker–Planck equation | def | stochastic-processes
$\partial_t\rho=\partial_i\partial_j(a_{ij}\rho)-\partial_i(b_i\rho)$ describes the density of a diffusion $dX=b\,dt+\sigma\,dW$ with $a=\frac12\sigma\sigma^T$. For $\rho_t=\Delta\rho+\operatorname{div}(\rho\nabla V)$ with $Z=\int e^{-V}<\infty$ the equilibrium is $e^{-V}/Z$; if $D^2V\ge\kappa>0$, relative entropy with respect to it decays at least as $e^{-2\kappa t}$ (Bakry–Émery).
needs: stochastic-differential-equation heat-equation
Global attractor | def | navier-stokes-equations
For a continuous semigroup $S(t)$ on a Banach space, a compact set $\mathcal A$ with $S(t)\mathcal A=\mathcal A$ that attracts every bounded set uniformly. It is unique, and exists if some bounded set absorbs all bounded sets and $S(t)$ is compact for some $t>0$. For the two-dimensional Navier–Stokes equations on a bounded domain and many reaction–diffusion systems it has finite fractal dimension.
needs: attractor semigroup-methods-for-evolution-equations

## hyperbolic-pde
Hyperbolic operator | def | propagation-of-singularities
A linear operator of order $m$ in $(t,x)$ with principal symbol $p_m$ such that $\{t=\text{const}\}$ is noncharacteristic and all roots $\tau$ of $p_m(t,x,\tau,\xi)=0$ are real for real $\xi$; strictly hyperbolic if they are distinct for $\xi\ne0$. The Cauchy problem for strictly hyperbolic operators with smooth coefficients is well posed in Sobolev spaces; well-posedness in $C^\infty$ implies that the roots are real (Lax, Mizohata).
needs: wave-equation characteristics well-posed-problem
Symmetric hyperbolic system | def | general-relativity
$A_0u_t+\sum_jA_j\partial_ju+Bu=f$ for vector-valued $u$ with $A_0,A_j$ symmetric matrices depending on $(t,x)$ and $A_0$ uniformly positive definite (Friedrichs). The energy $\int A_0u\cdot u\,dx$ satisfies a Gronwall estimate, which gives well-posedness in $L^2$ and, for smooth coefficients, in all $H^s$. Maxwell's equations and the wave equation, written as a first-order system, are of this form.
needs: energy-estimate gronwalls-inequality
Finite speed of propagation | thm | causal-structure-of-a-spacetime
If $u_{tt}=c^2\Delta u$ and $u,u_t$ vanish at $t=0$ on $B_R(x_0)$, then $u=0$ on the cone $|x-x_0|\le R-ct$, $0\le t\le R/c$. The proof shows that $\int_{B_{R-ct}(x_0)}(u_t^2+c^2|\nabla u|^2)dx$ is nonincreasing. The same holds for symmetric hyperbolic systems with a speed bounded by the coefficients. For the heat equation it fails: $u>0$ everywhere for $t>0$ if $u_0\ge0$ is not zero.
needs: wave-equation energy-estimate
Kirchhoff's formula | thm | classical-mechanics
The solution of $u_{tt}=\Delta u$ on $\mathbb R^3$ with $u=u_0$, $u_t=u_1$ at $t=0$ is, for $t>0$, $u(t,x)=\partial_t\left(\frac1{4\pi t}\int_{\partial B_t(x)}u_0\,dS\right)+\frac1{4\pi t}\int_{\partial B_t(x)}u_1\,dS$. For smooth compactly supported data $|u|\le C/t$. The solution can be one derivative less regular than the data in the $C^k$ scale, by focusing. In dimension 2 the formula follows by descent from dimension 3.
needs: wave-equation
Huygens's principle | thm | wave-front-set
In the strong form: the solution of $u_{tt}=\Delta u$ at $(t,x)$ depends only on the data and their derivatives on the sphere $|y-x|=t$. It holds for odd $n\ge3$ and fails for even $n$ and for $n=1$, where $\frac12\int_{x-t}^{x+t}u_1$ depends on the interior. Hence a signal of short duration in $\mathbb R^3$ is received with short duration, while in $\mathbb R^2$ it leaves a decaying tail.
needs: kirchhoffs-formula finite-speed-of-propagation
Klein–Gordon equation | def | quantum-field-theory
$u_{tt}-\Delta u+m^2u=0$, $m>0$. Plane waves $e^{i(x\cdot\xi-\omega t)}$ satisfy $\omega^2=|\xi|^2+m^2$, so frequencies travel at different speeds less than 1. The energy $\frac12\int u_t^2+|\nabla u|^2+m^2u^2$ is conserved, and for smooth compactly supported data solutions on $\mathbb R^n$ decay as $t^{-n/2}$, faster than the rate $t^{-(n-1)/2}$ of the wave equation.
needs: wave-equation fourier-transform
Geometric optics approximation | algo | method-of-stationary-phase
Inserting $u=e^{i\varphi/\varepsilon}(a_0+\varepsilon a_1+\cdots)$ into $u_{tt}=c(x)^2\Delta u$ gives, order by order in $\varepsilon$, the eikonal equation $\varphi_t^2=c^2|\nabla\varphi|^2$ and linear transport equations for $a_k$ along its characteristics, the rays. The expansion approximates true solutions to any order in $\varepsilon$ until rays focus on a caustic, beyond which Fourier integral operators or Maslov's method are used.
needs: wave-equation characteristics
Local existence for quasilinear hyperbolic systems | thm | euler-equations
Let $A_0(u)u_t+\sum_jA_j(u)\partial_ju=0$ be symmetric hyperbolic on $\mathbb R^n$ with smooth coefficients and $u_0\in H^s$, $s>\frac n2+1$. There is a unique solution in $C([0,T);H^s)$ on a maximal interval. If $T<\infty$, then $\int_0^T\|\nabla u\|_{L^\infty}dt=\infty$ or $u$ leaves every compact subset of the domain where the system is defined (Kato, Majda). In general $T<\infty$, as for Burgers's equation.
needs: symmetric-hyperbolic-system sobolev-inequality
Christodoulou's shock formation theorem | thm | compressible-euler-equations
For irrotational relativistic perfect fluids in $\mathbb R^3$ let the initial data coincide with a constant state outside a ball and be sufficiently close to it in a high Sobolev norm. The theorem describes the boundary of the maximal smooth development: where it is singular, the density of the characteristic hypersurfaces becomes infinite, and first derivatives of velocity and density blow up while these quantities stay bounded. An integral condition on the data ensures that this occurs in finite time (2007).
needs: local-existence-for-quasilinear-hyperbolic-systems characteristics
Klainerman–Sobolev inequality | thm | minkowski-space
Let $\Gamma$ run over the vector fields generating translations, rotations, Lorentz boosts and scaling of $\mathbb R^{1+n}$. For $t\ge0$ and $u$ decaying at spatial infinity, $(1+t+|x|)^{\frac{n-1}2}(1+|t-|x||)^{\frac12}|u(t,x)|\le C\sum_{|\alpha|\le k}\|\Gamma^\alpha u(t)\|_{L^2}$ if $k>\frac n2$. Since the fields commute with $\Box$ up to multiples of $\Box$, energy estimates give decay of solutions of the wave equation without use of a formula.
needs: wave-equation sobolev-inequality lie-derivative
Strauss exponent | thm | minkowski-space
For $u_{tt}-\Delta u=|u|^p$ on $\mathbb R^n$, $n\ge2$, let $p_S(n)$ be the positive root of $(n-1)p^2-(n+1)p-2=0$; $p_S(3)=1+\sqrt2$ (John). If $1<p\le p_S(n)$, suitable arbitrarily small smooth compactly supported data lead to blow-up. If $p_S(n)<p\le\frac{n+3}{n-1}$, small smooth compactly supported data give global solutions (Georgiev–Lindblad–Sogge, Tataru).
needs: wave-equation

## conservation-laws
System of conservation laws | def | continuum-mechanics
$u_t+f(u)_x=0$ with $u(t,x)\in\mathbb R^N$ and smooth flux $f$; for solutions vanishing at infinity $\int u\,dx$ is constant. It is strictly hyperbolic if $Df(u)$ has real eigenvalues $\lambda_1(u)<\dots<\lambda_N(u)$. With right eigenvectors $r_i$, the $i$-th field is genuinely nonlinear if $\nabla\lambda_i\cdot r_i\ne0$ everywhere, linearly degenerate if it is 0 everywhere. Weak solutions satisfy $\iint u\varphi_t+f(u)\varphi_x=0$ for test functions $\varphi$ on $t>0$.
needs: weak-solution eigenvalue
Compressible Euler equations | def | euler-equations
$\rho_t+\operatorname{div}(\rho u)=0$, $(\rho u)_t+\operatorname{div}(\rho u\otimes u)+\nabla p=0$, $E_t+\operatorname{div}((E+p)u)=0$ with $E=\frac12\rho|u|^2+\rho e$ and an equation of state, for an ideal gas $p=(\gamma-1)\rho e$. In one dimension the characteristic speeds are $u-c,u,u+c$ with $c^2=\gamma p/\rho$; the middle field is linearly degenerate. Smooth data may form shocks in finite time (Sideris in three dimensions).
needs: system-of-conservation-laws
Rankine–Hugoniot condition | thm | hyperbolic-pde
A piecewise $C^1$ function with values $u_l,u_r$ on the left and right of a curve $x=\xi(t)$ is a weak solution of $u_t+f(u)_x=0$ iff it solves the equation off the curve and $\dot\xi(u_r-u_l)=f(u_r)-f(u_l)$ on it. For $f=u^2/2$ the speed is $\frac{u_l+u_r}2$. The condition does not determine solutions: $u_0=0$ for $x<0$, $1$ for $x>0$ admits both a shock and a continuous solution.
needs: system-of-conservation-laws
Lax entropy condition | def |
A discontinuity of speed $s$ between $u_l$ and $u_r$ is a $k$-shock if $\lambda_k(u_l)>s>\lambda_k(u_r)$ and $\lambda_{k-1}(u_l)<s<\lambda_{k+1}(u_r)$, so that $k$-characteristics run into it from both sides. For scalar equations with $f''>0$ it says $u_l>u_r$. For weak shocks in genuinely nonlinear fields it is equivalent to the inequality $\eta(u)_t+q(u)_x\le0$ for a strictly convex entropy $\eta$.
needs: rankine-hugoniot-condition
Riemann problem | def | numerical-pde
The Cauchy problem for $u_t+f(u)_x=0$ with $u_0=u_l$ for $x<0$ and $u_r$ for $x>0$. If the system is strictly hyperbolic with each field genuinely nonlinear or linearly degenerate and $|u_l-u_r|$ is small, it has a solution depending on $x/t$, consisting of $N+1$ constant states separated by shocks, rarefaction waves or contact discontinuities (Lax 1957). For Burgers's equation with $u_l<u_r$ the solution is $x/t$ for $u_lt<x<u_rt$.
needs: lax-entropy-condition
Kruzhkov's theorem | thm | viscosity-solutions
For $u_t+\operatorname{div}f(u)=0$ on $\mathbb R^n$ with $u$ scalar, $f\in C^1$ and $u_0\in L^\infty$, there is exactly one bounded entropy solution. Two solutions satisfy $\|u(t)-v(t)\|_{L^1}\le\|u_0-v_0\|_{L^1}$, and $u_0\le v_0$ implies $u\le v$ (1970). It suffices to use the entropies $|u-k|$, $k\in\mathbb R$; the proof doubles the variables.
needs: entropy-solution
Glimm's theorem | thm | functional-analysis
Let $u_t+f(u)_x=0$ be a strictly hyperbolic $N\times N$ system with each field genuinely nonlinear or linearly degenerate. If the total variation of $u_0$ is sufficiently small, there is a global entropy solution with total variation bounded uniformly in time (1965). Approximations solve Riemann problems on a grid, and a functional measuring future wave interactions decreases. The solutions form a unique semigroup, Lipschitz in $L^1$ (Bressan and coauthors).
needs: riemann-problem entropy-solution
Vanishing viscosity limit | thm | parabolic-pde
If $u_0$ has sufficiently small total variation and $A(u)$ is strictly hyperbolic, solutions of $u_t+A(u)u_x=\varepsilon u_{xx}$ have total variation bounded uniformly in $t$ and $\varepsilon$ and converge in $L^1_{loc}$ as $\varepsilon\to0$ (Bianchini–Bressan 2005). If $A=Df$ the limit is the entropy solution of $u_t+f(u)_x=0$. For the full compressible Navier–Stokes equations, whose viscosity matrix is degenerate, this theorem does not apply.
needs: glimms-theorem

## dispersive-pde
Dispersion relation | def | klein-gordon-equation
A linear equation with constant coefficients has solutions $e^{i(x\cdot\xi-\omega(\xi)t)}$ for a function $\omega$, its dispersion relation. Crests move with phase velocity $\omega\xi/|\xi|^2$, wave packets near frequency $\xi$ with group velocity $\nabla\omega(\xi)$. The equation is dispersive if $\omega$ is real and $\nabla\omega$ is not constant: $\omega=|\xi|^2$ for $iu_t+\Delta u=0$, $\omega=-\xi^3$ for $u_t+u_{xxx}=0$.
needs: fourier-transform
Dispersive estimate | thm | method-of-stationary-phase
The free Schrödinger evolution has kernel $(4\pi it)^{-n/2}e^{i|x-y|^2/4t}$, hence $\|e^{it\Delta}f\|_{L^\infty}\le(4\pi|t|)^{-n/2}\|f\|_{L^1}$. Interpolation with conservation of the $L^2$ norm gives $\|e^{it\Delta}f\|_{L^{p}}\le(4\pi|t|)^{-n(\frac12-\frac1p)}\|f\|_{L^{p'}}$ for $2\le p\le\infty$. A duality argument with fractional integration in time deduces Strichartz estimates from it.
needs: dispersion-relation interpolation-of-operators
Critical Sobolev regularity | def | function-spaces
If $u$ solves $iu_t+\Delta u=\pm|u|^{p-1}u$, so does $\lambda^{2/(p-1)}u(\lambda^2t,\lambda x)$, and this scaling preserves the $\dot H^{s_c}$ norm of the data for $s_c=\frac n2-\frac2{p-1}$. The equation is mass-critical if $s_c=0$, $p=1+\frac4n$, and energy-critical if $s_c=1$, $p=1+\frac4{n-2}$. For data in $H^s$ with $s>s_c$ the time of existence is bounded below by the norm; for $s=s_c$ it depends on the profile.
needs: nonlinear-schrodinger-equation fourier-transform
Local well-posedness of the nonlinear Schrödinger equation | thm | semigroup-methods-for-evolution-equations
Let $0\le s$, $s\ge s_c=\frac n2-\frac2{p-1}$ and let $p$ be an odd integer. For $u_0\in H^s(\mathbb R^n)$ the equation $iu_t+\Delta u=\pm|u|^{p-1}u$ has a unique local solution in $C([0,T];H^s)$ intersected with a Strichartz space, depending continuously on $u_0$; it is global for small data if $s=s_c$ (Cazenave–Weissler). One solves Duhamel's formula by contraction. In the defocusing case with $s=1>s_c$ energy conservation makes it global.
needs: strichartz-estimate critical-sobolev-regularity duhamels-principle
Ground state of the nonlinear Schrödinger equation | def | concentration-compactness
The positive radial decaying solution $Q$ of $-\Delta Q+Q=Q^p$ on $\mathbb R^n$, $1<p<\frac{n+2}{n-2}$ ($p>1$ if $n\le2$), unique by Kwong; $e^{it}Q(x)$ solves $iu_t+\Delta u=-|u|^{p-1}u$. It is orbitally stable iff $p<1+\frac4n$ (Cazenave–Lions, Weinstein). For $p=1+\frac4n$ data in $H^1$ with $\|u_0\|_{L^2}<\|Q\|_{L^2}$ give global solutions (Weinstein).
needs: nonlinear-schrodinger-equation soliton
Bourgain space | def | restriction-conjecture
For a dispersion relation $\omega$, the space $X^{s,b}$ with norm $\|\langle\xi\rangle^s\langle\tau+\omega(\xi)\rangle^b\hat u(\tau,\xi)\|_{L^2_{\tau,\xi}}$, $\langle\xi\rangle=(1+|\xi|^2)^{1/2}$. It measures the distance of the space-time Fourier transform from the surface carrying free solutions. For $b>\frac12$ it embeds in $C_tH^s_x$. Bilinear estimates in $X^{s,b}$ give global well-posedness of the periodic Korteweg–de Vries equation in $L^2(\mathbb T)$ (Bourgain 1993).
needs: dispersion-relation fourier-transform
Morawetz estimate | thm | hyperbolic-pde
For the defocusing equation $iu_t+\Delta u=|u|^{p-1}u$ on $\mathbb R^3$, $\iint\frac{|u|^{p+1}}{|x|}dx\,dt\le C\sup_t\|u(t)\|_{\dot H^{1/2}}^2$. It follows from the monotonicity of $\operatorname{Im}\int\bar u\,\frac x{|x|}\cdot\nabla u\,dx$ and shows that solutions cannot stay near the origin. The interaction version bounds $\|u\|_{L^4_{t,x}}^4$ by $\|u_0\|_{L^2}^2\sup_t\|u\|_{\dot H^{1/2}}^2$ (Colliander–Keel–Staffilani–Takaoka–Tao).
needs: nonlinear-schrodinger-equation
Scattering for nonlinear dispersive equations | def | scattering-theory
A global solution $u$ of $iu_t+\Delta u=\pm|u|^{p-1}u$ scatters in $H$ if there are $u_\pm\in H$ with $\|u(t)-e^{it\Delta}u_\pm\|_H\to0$ as $t\to\pm\infty$. In the defocusing case this holds for all data in $\dot H^1$ if $p=1+\frac4{n-2}$, $n\ge3$ (Colliander–Keel–Staffilani–Takaoka–Tao, Ryckman–Vişan, Vişan). Solitons do not scatter.
needs: critical-sobolev-regularity
Dodson's scattering theorem | thm | decoupling-theorem
For every $n\ge1$ and $u_0\in L^2(\mathbb R^n)$ the defocusing mass-critical equation $iu_t+\Delta u=|u|^{4/n}u$ has a unique global solution in $C_tL^2_x\cap L^{2(n+2)/n}_{t,x}$, and it scatters in $L^2$. For the focusing equation $iu_t+\Delta u=-|u|^{4/n}u$ the same holds if $\|u_0\|_{L^2}<\|Q\|_{L^2}$, $Q$ the ground state; at equality it fails, as $e^{it}Q$ shows (Dodson 2012–2016). The proof follows the concentration compactness method with frequency-localised interaction Morawetz estimates.
needs: scattering-for-nonlinear-dispersive-equations ground-state-of-the-nonlinear-schrodinger-equation strichartz-estimate
Kenig–Merle rigidity method | algo | concentration-compactness
Proves scattering below a threshold for critical equations. If it failed, a profile decomposition would give a solution of minimal energy that does not scatter and whose orbit is precompact modulo symmetries; a virial or Morawetz identity excludes it. Applied to the focusing energy-critical nonlinear Schrödinger equation (radial data, $n=3,4,5$) and wave equation it gives scattering for energy and gradient norm below those of the ground state (2006, 2008).
needs: scattering-for-nonlinear-dispersive-equations concentration-compactness

## fluid-dynamics
Vorticity | def | differential-form
$\omega=\operatorname{curl}u$. For solutions of the Navier–Stokes equations with gradient force, $\omega_t+(u\cdot\nabla)\omega=(\omega\cdot\nabla)u+\nu\Delta\omega$. In dimension 2 the stretching term $(\omega\cdot\nabla)u$ vanishes and all $L^p$ norms of $\omega$ are nonincreasing. On $\mathbb R^3$ the velocity is recovered by $u(x)=\frac1{4\pi}\int\omega(y)\times\frac{x-y}{|x-y|^3}dy$ (Biot–Savart). For $\nu=0$ circulation around closed curves moving with the fluid is conserved (Kelvin).
needs: navier-stokes-equations euler-equations
Leray projection | def | hodge-decomposition
The orthogonal projection $P$ of $L^2(\mathbb R^n;\mathbb R^n)$ onto divergence-free fields; its kernel consists of gradients (Helmholtz decomposition). It is the Fourier multiplier $\delta_{ij}-\xi_i\xi_j/|\xi|^2$, bounded on $L^p$ for $1<p<\infty$. It eliminates the pressure: $u_t+P(u\cdot\nabla)u=\nu\Delta u$, and $p$ is recovered from $-\Delta p=\partial_i\partial_j(u_iu_j)$.
needs: navier-stokes-equations fourier-transform
Reynolds number | def | continuum-mechanics
$\mathrm{Re}=UL/\nu$ for typical velocity $U$, length $L$ and viscosity $\nu$. In units $U,L$ the Navier–Stokes equations read $u_t+(u\cdot\nabla)u=-\nabla p+\mathrm{Re}^{-1}\Delta u$, so flows with equal $\mathrm{Re}$ and similar geometry are similar. Neglecting inertia for small $\mathrm{Re}$ gives the linear Stokes equations $-\nu\Delta u+\nabla p=f$, $\operatorname{div}u=0$. Turbulence occurs for large $\mathrm{Re}$.
needs: navier-stokes-equations
Leray–Hopf weak solution | def | faedo-galerkin-method
A divergence-free $u\in L^\infty_tL^2_x\cap L^2_tH^1_x$, weakly continuous in $L^2$, that solves the Navier–Stokes equations in the sense of distributions and satisfies $\frac12\|u(t)\|_{L^2}^2+\nu\int_0^t\|\nabla u\|_{L^2}^2ds\le\frac12\|u_0\|_{L^2}^2$ for all $t$. It exists globally for $u_0\in L^2$ and equals the smooth solution as long as one exists. It is unique in dimension 2; in dimension 3 with a force uniqueness fails (Albritton–Brué–Colombo).
needs: weak-solution navier-stokes-equations energy-estimate
Caffarelli–Kohn–Nirenberg theorem | thm | geometric-measure-theory
Suitable weak solutions of the Navier–Stokes equations in $\mathbb R^3$, i.e. those satisfying a local energy inequality, are bounded near every space-time point outside a closed set of one-dimensional parabolic Hausdorff measure 0 (1982). There is $\varepsilon>0$ such that $\limsup_{r\to0}\frac1r\iint_{Q_r(t,x)}|\nabla u|^2<\varepsilon$, with $Q_r=(t-r^2,t)\times B_r(x)$, implies regularity at $(t,x)$.
needs: leray-hopf-weak-solution hausdorff-measure
Beale–Kato–Majda criterion | thm | navier-stokes-regularity-problem
Let $u$ be the solution of the Euler equations on $\mathbb R^3$ with divergence-free $u_0\in H^s$, $s>\frac52$, on its maximal interval $[0,T)$. If $T<\infty$, then $\int_0^T\|\omega(t)\|_{L^\infty}dt=\infty$ for the vorticity $\omega$ (1984). The same holds for the Navier–Stokes equations. In dimension 2 vorticity stays bounded, so smooth solutions are global.
needs: vorticity
Yudovich's theorem | thm | transport-equation
For $\omega_0\in L^1\cap L^\infty(\mathbb R^2)$ the Euler equations have a unique global weak solution with vorticity in $L^\infty_t(L^1\cap L^\infty)$ (1963). The velocity satisfies $|u(x)-u(y)|\le C|x-y|(1+\log^+\frac1{|x-y|})$, which suffices for a unique flow, and $\omega$ is transported by it. If $\omega_0$ is the indicator function of a domain with $C^{1,\alpha}$ boundary, the boundary keeps this regularity (Chemin).
needs: vorticity
Prandtl boundary layer equations | def | asymptotic-analysis
Formal limit of the Navier–Stokes equations near a wall $y=0$ in a layer of thickness $\sqrt\nu$: $u_t+uu_x+vu_y=-P_x+u_{yy}$, $u_x+v_y=0$, $u=v=0$ at $y=0$, $u\to U(t,x)$ as $y\to\infty$, with $-P_x=U_t+UU_x$ given by the outer Euler flow. Locally well posed for data monotone in $y$ (Oleinik) or analytic (Sammartino–Caflisch), ill posed in Sobolev spaces in general (Gérard-Varet–Dormy).
needs: navier-stokes-equations euler-equations
Kolmogorov's theory of turbulence | def | probability-theory
Assumes that for large Reynolds number the mean dissipation rate $\epsilon$ stays positive and that at scales $\ell$ between the dissipative and the largest ones velocity increments depend statistically only on $\epsilon$ and $\ell$. It predicts $\langle|\delta_\ell u|^p\rangle\sim(\epsilon\ell)^{p/3}$ and an energy spectrum $E(k)\sim\epsilon^{2/3}k^{-5/3}$ (1941). Measured exponents deviate for $p\ne3$. There is no derivation from the Navier–Stokes equations.
needs: reynolds-number

## kinetic-theory
Transport equation | def | characteristics
$\partial_tf+v\cdot\nabla_xf=0$ for the density $f(t,x,v)\ge0$ of free particles at position $x$ with velocity $v$; the solution is $f(t,x,v)=f_0(x-tv,v)$. With a force $F(t,x)$ the term $F\cdot\nabla_vf$ is added, and $f$ is constant along $\dot x=v$, $\dot v=F$. Macroscopic density, momentum and energy are $\int f\,dv$, $\int vf\,dv$, $\int\frac{|v|^2}2f\,dv$. On $\mathbb R^n$, $\|\int f\,dv\|_{L^\infty_x}\le t^{-n}\|f_0\|_{L^1_xL^\infty_v}$.
needs: initial-value-problem
Maxwellian | def | normal-distribution
$M(v)=\frac\rho{(2\pi T)^{n/2}}e^{-|v-u|^2/2T}$ with density $\rho$, mean velocity $u$ and temperature $T$. Among densities with given $\int f$, $\int vf$ and $\int|v|^2f$ it is the unique maximiser of $-\int f\log f$. A density satisfies $f'f'_*=ff_*$ for almost all collisions, and so is annihilated by the Boltzmann collision operator, iff it is Maxwellian; $\rho,u,T$ may depend on $(t,x)$ (local Maxwellian).
needs: boltzmann-equation
H-theorem | thm | shannon-entropy
For sufficiently regular decaying solutions of the Boltzmann equation, $\frac d{dt}\iint f\log f\,dv\,dx=-\frac14\int\!\!\iiint(f'f'_*-ff_*)\log\frac{f'f'_*}{ff_*}B\,d\sigma\,dv\,dv_*\,dx\le0$, with equality iff $f$ is a local Maxwellian (Boltzmann 1872). On the torus it leads to convergence to a global Maxwellian; under a priori bounds on smoothness and tails the rate is faster than any power of $t$ (Desvillettes–Villani).
needs: maxwellian
Vlasov equation | def | propagation-of-chaos liouvilles-theorem-on-phase-volume
$\partial_tf+v\cdot\nabla_xf+F\cdot\nabla_vf=0$ with $F=-\nabla\phi$ generated by $\rho=\int f\,dv$. In the Vlasov–Poisson system $-\Delta\phi=\rho$ for charges of one sign and $\Delta\phi=\rho$ for gravitation. Energy and all $\int\beta(f)$ are conserved. In $\mathbb R^3$ smooth compactly supported data give global smooth solutions (Pfaffelmoser, Lions–Perthame). Every spatially homogeneous $f(v)$ with a neutralising background is an equilibrium.
needs: transport-equation laplace-equation
Mean-field limit | thm | propagation-of-chaos
Let $\dot x_i=v_i$, $\dot v_i=\frac1N\sum_{j}F(x_i-x_j)$ with $F$ bounded and Lipschitz. The empirical measures $\frac1N\sum\delta_{(x_i,v_i)}$ are weak solutions of the Vlasov equation with force $F*\rho$, and two such solutions satisfy $W_1(\mu_t,\nu_t)\le e^{Ct}W_1(\mu_0,\nu_0)$ (Dobrushin). So convergence of the initial empirical measures to $f_0$ as $N\to\infty$ persists. The estimate does not cover the Coulomb force, which is singular at 0.
needs: vlasov-equation wasserstein-distance
Averaging lemma | thm | fourier-analysis
If $f,g\in L^2(\mathbb R_t\times\mathbb R^n_x\times\mathbb R^n_v)$ satisfy $\partial_tf+v\cdot\nabla_xf=g$, then $\int f\psi(v)\,dv\in H^{1/2}(\mathbb R\times\mathbb R^n)$ for each $\psi\in C_c^\infty$ (Golse–Lions–Perthame–Sentis). The function $f$ itself gains no regularity. The lemma provides the compactness needed to pass to the limit in nonlinear kinetic equations.
needs: transport-equation fractional-sobolev-space
Renormalised solution | def | weak-solution
A function $f\ge0$ such that $\beta(f)$ satisfies the equation obtained by formally multiplying the Boltzmann equation by $\beta'(f)$, for every $\beta\in C^1$ with $|\beta'(t)|\le\frac C{1+t}$; $Q(f,f)$ itself need not be locally integrable. For cut-off kernels and data with $\iint f_0(1+|x|^2+|v|^2+|\log f_0|)<\infty$ such solutions exist globally (DiPerna–Lions 1989). Their uniqueness is open.
needs: h-theorem averaging-lemma
Lanford's theorem | thm | statistical-mechanics
Take $N$ hard spheres of diameter $\varepsilon$ in $\mathbb R^3$ with $N\varepsilon^2$ fixed (Boltzmann–Grad limit) and initially independent up to exclusion, with density $f_0$ continuous and of Gaussian decay in $v$. As $N\to\infty$ the one-particle density converges to the solution of the Boltzmann equation on a time interval of the order of a fraction of the mean free time (1975). The limit equation is irreversible although the particle dynamics is reversible.
needs: boltzmann-equation independence
Hydrodynamic limit of the Boltzmann equation | thm | euler-equations
For $\partial_tf+v\cdot\nabla_xf=\frac1\varepsilon Q(f,f)$ and $\varepsilon\to0$, $f$ approaches a local Maxwellian whose parameters solve the compressible Euler equations, as long as these have a smooth solution (Caflisch). For $\varepsilon\partial_tf+v\cdot\nabla_xf=\frac1\varepsilon Q(f,f)$ with $f=M(1+\varepsilon g)$, the velocity field of $g$ converges to Leray solutions of the incompressible Navier–Stokes equations (Golse–Saint-Raymond).
needs: maxwellian renormalised-solution leray-hopf-weak-solution compressible-euler-equations
Landau damping | thm | statistical-mechanics
Let $f^0(v)$ be an analytic homogeneous equilibrium of the Vlasov–Poisson system on $\mathbb T^n\times\mathbb R^n$ satisfying Penrose's linear stability condition. For analytic, or sufficiently regular Gevrey, small perturbations the force decays to 0 faster than any power of $t$ and $f(t,x+vt,v)$ converges (Mouhot–Villani 2011). Landau (1946) found the linear effect. No dissipation is present: $f$ converges only weakly, by mixing in phase space.
needs: vlasov-equation
Landau equation | def | fokker-planck-equation
$\partial_tf+v\cdot\nabla_xf=\partial_{v_i}\int a_{ij}(v-v_*)(f_*\partial_{v_j}f-f\,\partial_{v_{*j}}f_*)\,dv_*$ with $a_{ij}(z)=|z|^{\gamma+2}(\delta_{ij}-z_iz_j/|z|^2)$; $\gamma=-3$ for Coulomb interaction. It arises from the Boltzmann equation when small deflections dominate and has the same conservation laws and entropy inequality. In the spatially homogeneous Coulomb case smooth solutions are global, since Fisher information decreases (Guillen–Silvestre 2025).
needs: boltzmann-equation

## viscosity-solutions
Hamilton–Jacobi equation | def | hamiltonian-systems
$u_t+H(x,\nabla u)=0$ or $H(x,u,\nabla u)=0$. For smooth solutions of the first, $\nabla u$ is transported along $\dot x=\partial_pH$, $\dot p=-\partial_xH$; smooth solutions generally exist only for short time. Lipschitz functions solving the equation almost everywhere are not unique: $|u'|=1$ on $(-1,1)$, $u(\pm1)=0$ has infinitely many, among which $1-|x|$ is the viscosity solution.
needs: characteristics hamiltons-equations
Degenerate elliptic equation | def | monge-ampere-equation
$F(x,u,Du,D^2u)=0$ with $F$ nonincreasing in the symmetric matrix $D^2u$, i.e. $F(x,r,p,X)\le F(x,r,p,Y)$ if $X\ge Y$; proper if also nondecreasing in $r$. Examples are $-\Delta u=f$, all first-order equations, $-\det D^2u+f=0$ on convex functions, and Bellman equations $\sup_a(-\operatorname{tr}(A_aD^2u)-b_a\cdot Du-f_a)=0$ with $A_a\ge0$.
needs: uniformly-elliptic-operator
Viscosity solution | def | weak-solution
Let $F$ be continuous and degenerate elliptic. An upper semicontinuous $u$ is a subsolution of $F(x,u,Du,D^2u)=0$ if $F(x_0,u(x_0),D\varphi(x_0),D^2\varphi(x_0))\le0$ whenever $\varphi\in C^2$ and $u-\varphi$ has a local maximum at $x_0$. Lower semicontinuous supersolutions are defined with minimum and $\ge0$; a solution is both. $C^2$ functions are viscosity solutions iff they are classical ones. The sign matters: solutions of $F=0$ and $-F=0$ differ (Crandall–Lions 1983).
needs: degenerate-elliptic-equation
Crandall–Lions uniqueness theorem | thm | kruzhkovs-theorem
Let $H:\mathbb R^n\times\mathbb R^n\to\mathbb R$ be uniformly continuous on $\mathbb R^n\times B_R$ for each $R$ and satisfy $|H(x,p)-H(y,p)|\le\omega(|x-y|(1+|p|))$ with $\omega(s)\to0$ as $s\to0$. For $u_0$ bounded and uniformly continuous, $u_t+H(x,\nabla u)=0$, $u(0)=u_0$ has at most one viscosity solution bounded and uniformly continuous on $\mathbb R^n\times[0,T]$, and two solutions satisfy $\|u(t)-v(t)\|_\infty\le\|u_0-v_0\|_\infty$ (1983). The proof doubles the variables.
needs: hamilton-jacobi-equation viscosity-solution
Comparison principle for viscosity solutions | thm | maximum-principle
Let $\Omega$ be bounded, $F(x,r,p,X)-\gamma r$ nondecreasing in $r$ for some $\gamma>0$, and $F$ continuous and degenerate elliptic with a structural bound on its dependence on $x$, satisfied if $F$ does not depend on $x$. A subsolution $u$ and a supersolution $v$ with $u\le v$ on $\partial\Omega$ satisfy $u\le v$ in $\Omega$ (Jensen, Ishii). So the Dirichlet problem has at most one solution. For $\gamma=0$ it can fail, already for first-order equations.
needs: viscosity-solution
Jensen–Ishii lemma | thm | convex-analysis
Let $u$ and $-v$ be upper semicontinuous and let $u(x)-v(y)-\frac\alpha2|x-y|^2$ have a local maximum at $(\hat x,\hat y)$. Then there are symmetric matrices $X\le Y$ such that $(\alpha(\hat x-\hat y),X)$ is a limit of first and second derivatives of test functions touching $u$ from above at points tending to $\hat x$, likewise $(\alpha(\hat x-\hat y),Y)$ for $v$ from below, and $\|X\|,\|Y\|\le3\alpha$. It replaces $D^2u\le D^2v$ at a maximum of $u-v$ in proofs of comparison.
needs: viscosity-solution
Perron's method for viscosity solutions | thm | dirichlet-problem
Suppose comparison holds for $F=0$ in $\Omega$ and there are a subsolution $\underline u$ and a supersolution $\overline u$, continuous on $\overline\Omega$ and equal on $\partial\Omega$. Then $u(x)=\sup\{w(x):\underline u\le w\le\overline u,\ w\text{ a subsolution}\}$ is a continuous viscosity solution with the same boundary values (Ishii 1987). Existence is thus reduced to the construction of barriers.
needs: comparison-principle-for-viscosity-solutions
Stability of viscosity solutions | thm | gamma-convergence
If $F_k\to F$ and $u_k\to u$ locally uniformly and $u_k$ is a viscosity solution of $F_k=0$, then $u$ is one of $F=0$; no convergence of derivatives is needed. If $u_k$ is only locally bounded, $\limsup_{k\to\infty,y\to x}u_k(y)$ is a subsolution and the corresponding $\liminf$ a supersolution, and a comparison principle shows that they agree (Barles–Perthame). Vanishing viscosity limits $-\varepsilon\Delta u_\varepsilon+H(x,Du_\varepsilon)=0$ are a special case.
needs: viscosity-solution
Hopf–Lax formula | thm | optimal-transport
If $H:\mathbb R^n\to\mathbb R$ is convex and superlinear with Legendre transform $L$ and $u_0$ is Lipschitz, then $u(t,x)=\min_y\left(u_0(y)+tL(\frac{x-y}t)\right)$ is the viscosity solution of $u_t+H(\nabla u)=0$, $u(0)=u_0$. For $H=\frac12|p|^2$ the function $u(t,\cdot)-\frac{|x|^2}{2t}$ is concave. In dimension 1, $u_x$ is the entropy solution of $v_t+H(v)_x=0$ (Lax, Oleinik).
needs: hamilton-jacobi-equation legendre-transform viscosity-solution
Barles–Souganidis theorem | thm | finite-difference-method
Numerical schemes $S_h(x,u_h(x),u_h)=0$ for a degenerate elliptic equation converge locally uniformly to its viscosity solution as $h\to0$ if they are monotone ($S_h$ is nonincreasing in the values of $u_h$ at other points), stable (solutions $u_h$ exist and are bounded uniformly in $h$) and consistent, provided the limit equation satisfies a comparison principle for semicontinuous functions (1991).
needs: stability-of-viscosity-solutions
Weak KAM theorem | thm | kam-theorem
Let $H$ be a smooth Hamiltonian on $T^*M$, $M$ closed, strictly convex with positive definite Hessian and superlinear in $p$. There is exactly one $c\in\mathbb R$ for which $H(x,d_xu)=c$ has a viscosity solution $u$ on $M$ (Lions–Papanicolaou–Varadhan, Fathi). It is Mañé's critical value, and $-c$ is the minimum of $\int L\,d\mu$ over probability measures on $TM$ invariant under the Euler–Lagrange flow (Mather).
needs: hamilton-jacobi-equation viscosity-solution lagrangian-mechanics

## homogenization
Homogenised equation | def | calculus-of-variations
Let $A$ be bounded, uniformly elliptic and $\mathbb Z^n$-periodic, and $-\operatorname{div}(A(\frac x\varepsilon)\nabla u_\varepsilon)=f$ in a bounded domain with $u_\varepsilon\in H_0^1$. There is a constant matrix $\bar A$, independent of $f$ and the domain, such that $u_\varepsilon\to\bar u$ weakly in $H^1$ and strongly in $L^2$, where $-\operatorname{div}(\bar A\nabla\bar u)=f$, and the fluxes converge weakly. In dimension 1 $\bar A$ is the harmonic mean of $A$. In general $\nabla u_\varepsilon$ does not converge strongly.
needs: weak-solution uniformly-elliptic-operator
Corrector | def | central-limit-theorem
The $\mathbb Z^n$-periodic solution $\chi_i$ with mean 0 of $-\operatorname{div}(A(y)(e_i+\nabla\chi_i))=0$, so that $x_i+\chi_i$ is $A$-harmonic. The homogenised matrix is $\bar Ae_i=\int_{[0,1]^n}A(e_i+\nabla\chi_i)dy$. For smooth $\bar u$ the function $\bar u+\varepsilon\sum\chi_i(\frac x\varepsilon)\partial_i\bar u$ approximates $u_\varepsilon$ in $H^1$, up to a boundary layer, with error $O(\varepsilon^{1/2})$.
needs: homogenised-equation lax-milgram-theorem
Two-scale expansion | algo | geometric-optics-approximation
Inserts $u_\varepsilon=u_0(x,\frac x\varepsilon)+\varepsilon u_1(x,\frac x\varepsilon)+\varepsilon^2u_2(x,\frac x\varepsilon)+\cdots$, periodic in $y=\frac x\varepsilon$, with $\nabla=\nabla_x+\frac1\varepsilon\nabla_y$. For $-\operatorname{div}(A(\frac x\varepsilon)\nabla u_\varepsilon)=f$ the orders $\varepsilon^{-2},\varepsilon^{-1},\varepsilon^0$ give: $u_0$ does not depend on $y$, $u_1=\sum\chi_i(y)\partial_iu_0$, and the homogenised equation as the condition that $u_2$ exists. The derivation is formal.
needs: corrector
H-convergence | def | gamma-convergence
A sequence of uniformly elliptic matrix functions $A_k$ (with the same constants) H-converges to $A$ on $\Omega$ if for each $f\in H^{-1}(\Omega)$ the solutions in $H_0^1$ of $-\operatorname{div}(A_k\nabla u_k)=f$ satisfy $u_k\rightharpoonup u$ in $H^1$ and $A_k\nabla u_k\rightharpoonup A\nabla u$ in $L^2$, with $-\operatorname{div}(A\nabla u)=f$. Each such sequence has an H-convergent subsequence (Spagnolo for symmetric matrices, Murat–Tartar). No periodicity is needed.
needs: homogenised-equation
Div–curl lemma | thm | conservation-laws
Let $v_k\rightharpoonup v$ and $w_k\rightharpoonup w$ weakly in $L^2(\Omega;\mathbb R^n)$, with $\operatorname{div}v_k$ and $\operatorname{curl}w_k$ in compact subsets of $H^{-1}(\Omega)$. Then $v_k\cdot w_k\to v\cdot w$ in the sense of distributions (Murat, Tartar), although products of weakly convergent sequences do not converge in general. In homogenisation it is applied to fluxes $A_k\nabla u_k$ and gradients.
needs: weak-topology sobolev-space
Two-scale convergence | def | measure-theory
A bounded sequence $u_\varepsilon$ in $L^2(\Omega)$ two-scale converges to $u_0(x,y)$ if $\int u_\varepsilon(x)\varphi(x,\frac x\varepsilon)dx\to\int_\Omega\int_{[0,1]^n}u_0\varphi\,dy\,dx$ for all smooth $\varphi$ periodic in $y$. Every bounded sequence has a two-scale convergent subsequence. If $u_\varepsilon\rightharpoonup u$ in $H^1$, then along a subsequence $\nabla u_\varepsilon$ two-scale converges to $\nabla u(x)+\nabla_yu_1(x,y)$ (Nguetseng, Allaire), which justifies the two-scale expansion.
needs: two-scale-expansion weak-topology
Stochastic homogenisation | thm | percolation
Let $A$ be a random uniformly elliptic coefficient field whose law is stationary and ergodic under translations of $\mathbb R^n$. Almost surely the solutions of $-\operatorname{div}(A(\frac x\varepsilon)\nabla u_\varepsilon)=f$ converge to those of an equation with a constant deterministic matrix $\bar A$ (Kozlov, Papanicolaou–Varadhan). Correctors have stationary gradients and grow sublinearly; under quantitative mixing assumptions they can be chosen stationary if $n\ge3$ (Gloria–Otto).
needs: corrector ergodicity
Quantitative stochastic homogenisation | thm | central-limit-theorem
Let $A$ be a random stationary uniformly elliptic field on $\mathbb R^n$ whose restrictions to sets of distance at least 1 are independent. For $f\in C_c^\infty$ let $u_\varepsilon,\bar u$ be the decaying solutions of $-\operatorname{div}(A(\frac x\varepsilon)\nabla u_\varepsilon)=\operatorname{div}f$ and $-\operatorname{div}(\bar A\nabla\bar u)=\operatorname{div}f$. Then $\mathbb E[\|u_\varepsilon-\bar u\|_{L^2}^2]^{1/2}\le C\varepsilon$ if $n\ge3$ and $\le C\varepsilon|\log\varepsilon|^{1/2}$ if $n=2$, for $\varepsilon\le\frac12$ (Gloria–Otto; Armstrong–Kuusi–Mourrat, after Armstrong–Smart).
needs: stochastic-homogenisation independence
Bounds on effective coefficients | thm | continuum-mechanics
For symmetric $A$, $\left(\int A^{-1}\right)^{-1}\le\bar A\le\int A$. If an isotropic composite has conductivity $\alpha$ on volume fraction $\theta$ and $\beta>\alpha$ elsewhere, the Hashin–Shtrikman bounds $\alpha+\frac{n(1-\theta)\alpha(\beta-\alpha)}{n\alpha+\theta(\beta-\alpha)}\le\bar a\le\beta-\frac{n\theta\beta(\beta-\alpha)}{n\beta-(1-\theta)(\beta-\alpha)}$ hold and are attained, e.g. by assemblages of coated spheres.
needs: homogenised-equation
Avellaneda–Lin theorem | thm | schauder-estimates
Let $A$ be $\mathbb Z^n$-periodic, uniformly elliptic and Hölder continuous. Solutions of $\operatorname{div}(A(\frac x\varepsilon)\nabla u_\varepsilon)=0$ in $B_1$ satisfy $\|\nabla u_\varepsilon\|_{L^\infty(B_{1/2})}\le C\|u_\varepsilon\|_{L^2(B_1)}$ with $C$ independent of $\varepsilon$ (1987). The proof transfers regularity from the homogenised equation across scales. In the random case analogous estimates hold above a random minimal scale (Armstrong–Smart).
needs: homogenised-equation
Effective Hamiltonian | def | weak-kam-theorem
For $H(y,p)$ continuous, periodic in $y$ and coercive in $p$, there is for each $p$ exactly one number $\bar H(p)$ such that $H(y,p+Dv)=\bar H(p)$ has a periodic viscosity solution $v$. Solutions of $u^\varepsilon_t+H(\frac x\varepsilon,Du^\varepsilon)=0$ converge locally uniformly to that of $u_t+\bar H(Du)=0$ (Lions–Papanicolaou–Varadhan). For $n=1$, $H=\frac12p^2+V(y)$, $\bar H(p)=\max V$ if $|p|\le\int_0^1\sqrt{2(\max V-V)}$.
needs: hamilton-jacobi-equation viscosity-solution

## inverse-problems
Ill-posed linear inverse problem | def | well-posed-problem
$Ax=y$ with $A$ compact of infinite rank between Hilbert spaces: the range is not closed and the inverse on it is unbounded. With singular values $\sigma_k\to0$ and singular vectors $u_k,v_k$, $y$ in the closure of the range has a solution iff $\sum|\langle y,u_k\rangle|^2/\sigma_k^2<\infty$ (Picard), and then $x=\sum\sigma_k^{-1}\langle y,u_k\rangle v_k$ has least norm. Noise in the $k$-th component is multiplied by $\sigma_k^{-1}$: about $k$ for differentiation, $e^{ck^2}$ for the backward heat equation on an interval.
needs: compact-operator singular-value-decomposition
Discrepancy principle | algo | high-dimensional-statistics
Given $y^\delta$ with $\|y^\delta-Ax\|\le\delta$, choose the regularisation parameter $\alpha$ so that $\|Ax_\alpha^\delta-y^\delta\|=\tau\delta$ with fixed $\tau>1$ (Morozov). For Tikhonov regularisation the solutions then converge to that of least norm as $\delta\to0$, with rate $O(\delta^{1/2})$ if it lies in the range of $A^*$. No rule that uses only $y^\delta$ and not $\delta$ converges for every admissible perturbation if the range of $A$ is not closed (Bakushinskii).
needs: tikhonov-regularisation ill-posed-linear-inverse-problem
Dirichlet-to-Neumann map | def | sobolev-inequality
For $\gamma\ge c>0$ bounded on a bounded Lipschitz domain, $\Lambda_\gamma:H^{1/2}(\partial\Omega)\to H^{-1/2}(\partial\Omega)$ sends $f$ to $\gamma\partial_\nu u$, where $\operatorname{div}(\gamma\nabla u)=0$, $u|_{\partial\Omega}=f$. It is symmetric with $\langle\Lambda_\gamma f,f\rangle=\int_\Omega\gamma|\nabla u|^2$. For the unit disc and $\gamma=1$, $\Lambda e^{ik\theta}=|k|e^{ik\theta}$. The map $\gamma\mapsto\Lambda_\gamma$ is nonlinear.
needs: boundary-condition weak-solution
Complex geometrical optics solution | def | fourier-transform
A solution $u=e^{x\cdot\zeta}(1+r)$ of $-\Delta u+qu=0$, $q\in L^\infty$ of compact support, with $\zeta\in\mathbb C^n$, $\zeta\cdot\zeta=0$ and $\|r\|_{L^2(\Omega)}=O(|\zeta|^{-1})$ (Sylvester–Uhlmann). If $n\ge3$, each $k\in\mathbb R^n$ is $-i(\zeta_1+\zeta_2)$ with such $\zeta_1,\zeta_2$ arbitrarily large, so products of solutions tend to $e^{ik\cdot x}$; hence boundary data determine $\hat q$. The equation $\operatorname{div}(\gamma\nabla w)=0$ reduces to this form with $q=\gamma^{-1/2}\Delta\gamma^{1/2}$.
needs: dirichlet-to-neumann-map
Inverse scattering problem | def | schrodinger-operators
Determine a potential $q$ from the amplitude $a(k,\theta,\omega)$ in $u=e^{ikx\cdot\omega}+\frac{e^{ik|x|}}{|x|}a(k,\frac x{|x|},\omega)+o(\frac1{|x|})$, where $-\Delta u+qu=k^2u$ on $\mathbb R^3$. As $k\to\infty$, $a$ tends to $-\frac1{4\pi}\hat q(k(\theta-\omega))$ (Born approximation), so data at high energy determine $q$. For bounded $q$ of compact support the amplitude at one fixed $k>0$ suffices (Novikov, Nachman, Ramm).
needs: scattering-theory
Gelfand–Levitan–Marchenko equation | thm | inverse-scattering-transform
Let $-\partial_x^2+q$ with $\int(1+|x|)|q|dx<\infty$ have right reflection coefficient $R(k)$, eigenvalues $-\kappa_j^2$ and norming constants $c_j$, and put $F(x)=\sum c_j^2e^{-\kappa_jx}+\frac1{2\pi}\int R(k)e^{ikx}dk$. The equation $K(x,y)+F(x+y)+\int_x^\infty K(x,z)F(z+y)dz=0$, $y>x$, has a unique solution, and $q(x)=-2\frac d{dx}K(x,x)$. So $R$, $\kappa_j$ and $c_j$ determine $q$.
needs: scattering-theory
Boundary rigidity problem | conj | geodesic
Is a simple Riemannian metric (compact ball with strictly convex boundary and no conjugate points) determined by the distances between boundary points, up to isometries fixing the boundary (Michel)? Yes in dimension 2 (Pestov–Uhlmann 2005), and in higher dimension for generic simple metrics (Stefanov–Uhlmann) and metrics close to the Euclidean one (Burago–Ivanov); open in general. The linearisation is the inversion of the geodesic X-ray transform.
needs: riemannian-geometry jacobi-field
Boundary control method | thm | control-theory
On a compact connected Riemannian manifold $M$ with boundary, the map $f\mapsto\partial_\nu u|_{\partial M\times(0,\infty)}$ for $u_{tt}=\Delta_gu$, $u|_{\partial M}=f$, $u=u_t=0$ at $t=0$, determines $(M,g)$ up to isometry (Belishev–Kurylev). Equivalent data are the Dirichlet eigenvalues with the normal derivatives on $\partial M$ of the normalised eigenfunctions. It uses approximate controllability, which follows from Tataru's unique continuation theorem.
needs: wave-equation dirichlet-to-neumann-map riemannian-geometry

## dynamical-systems
Topological dynamical system | def | group-action
A continuous map $f:X\to X$ of a topological space, usually compact metric, or a flow, a continuous action $\varphi:\mathbb R\times X\to X$, $\varphi_{t+s}=\varphi_t\varphi_s$. The orbit of $x$ is $\{f^n(x)\}$ with $n\ge0$, or $n\in\mathbb Z$ if $f$ is a homeomorphism; $x$ is periodic if $f^n(x)=x$ for some $n\ge1$, and the smallest such $n$ is its least period. $Y\subset X$ is invariant if $f(Y)\subset Y$. The solutions of $\dot x=v(x)$ on a closed manifold form a flow.
needs: compact-space limit-and-continuity
lean: Flow, Function.IsPeriodicPt, Function.minimalPeriod
Limit set | def | attractor
$\omega(x)=\bigcap_{N}\overline{\{f^n(x):n\ge N\}}$, the set of accumulation points of the forward orbit; $\alpha(x)$ is defined with $n\to-\infty$ for invertible $f$. If $X$ is compact, $\omega(x)$ is nonempty, closed and satisfies $f(\omega(x))=\omega(x)$, and for flows it is connected. A point is recurrent if $x\in\omega(x)$, and nonwandering if every neighbourhood $U$ satisfies $f^n(U)\cap U\ne\emptyset$ for some $n\ge1$.
needs: topological-dynamical-system
lean: omegaLimit
Topological conjugacy | def | hartman-grobman-theorem
A homeomorphism $h$ with $h\circ f=g\circ h$; if $h$ is only continuous and surjective, $g$ is a factor of $f$. Periodic points, limit sets and topological entropy are preserved. Flows are topologically equivalent if a homeomorphism maps orbits to orbits preserving direction, not necessarily time. On $[0,1]$ let $f$ be the tent map $x\mapsto1-|2x-1|$ and $g(x)=4x(1-x)$; then $h(x)=\sin^2(\frac{\pi x}2)$ is a conjugacy.
needs: topological-dynamical-system
Minimal set | def | equidistribution
A nonempty closed invariant set containing no smaller one; equivalently each of its orbits is dense in it. Every compact system has a minimal set, by Zorn's lemma. In compact metric spaces $x$ lies in a minimal set iff for each neighbourhood $U$ of $x$ the times $n$ with $f^n(x)\in U$ have bounded gaps (Birkhoff). Rotations of the circle by irrational angles are minimal.
needs: limit-set zorns-lemma
lean: MulAction.IsMinimal, AddAction.IsMinimal
Hyperbolic periodic point | def | smale-horseshoe
A point $p$ with $f^n(p)=p$, $n$ its least period, such that $Df^n(p)$ has no eigenvalue of absolute value 1; for an equilibrium of $\dot x=v(x)$, $Dv(p)$ has no purely imaginary eigenvalue, 0 included. It is a sink if all $|\lambda|<1$, a source if all $|\lambda|>1$ and a saddle otherwise. By the implicit function theorem it persists under $C^1$-small perturbations with the same type.
needs: topological-dynamical-system eigenvalue derivative
Structural stability | def | anosov-diffeomorphism
A $C^1$ diffeomorphism $f$ of a closed manifold is structurally stable if every $g$ sufficiently $C^1$-close to $f$ is topologically conjugate to it; flows are compared up to topological equivalence. On closed orientable surfaces the structurally stable $C^1$ vector fields are open and dense, with finitely many equilibria and periodic orbits, all hyperbolic (Peixoto). In higher dimensions they are not dense (Smale).
needs: topological-conjugacy smooth-manifolds
Conley's decomposition theorem | thm | conley-index lyapunov-function
In a compact metric space $x$ is chain recurrent for a homeomorphism $f$ if for each $\varepsilon>0$ there are $x=x_0,\dots,x_n=x$, $n\ge1$, with $d(f(x_i),x_{i+1})<\varepsilon$. There is a continuous $L:X\to\mathbb R$ which strictly decreases along orbits outside the chain recurrent set $R$ and takes on $R$ a nowhere dense set of values, each on one chain component. So $f$ is gradient-like outside $R$ (1978).
needs: limit-set

## ergodic-theory
Measure-preserving transformation | def | hamiltonian-systems
A measurable $T:X\to X$ on a probability space with $\mu(T^{-1}A)=\mu(A)$ for all measurable $A$; equivalently $\int f\circ T\,d\mu=\int f\,d\mu$ for $f\in L^1$. Examples are rotations of compact groups with Haar measure, $x\mapsto2x$ on $\mathbb R/\mathbb Z$, and shifts of stationary processes. Two systems are isomorphic if an invertible measure-preserving map between subsets of full measure intertwines them.
needs: probability-space
lean: MeasureTheory.MeasurePreserving
Poincaré recurrence theorem | thm | liouvilles-theorem-on-phase-volume
If $T$ preserves a finite measure and $\mu(A)>0$, then almost every $x\in A$ satisfies $T^nx\in A$ for infinitely many $n\ge1$. For infinite measures it fails: $x\mapsto x+1$ on $\mathbb R$. If $T$ is ergodic and $\mu$ a probability, the first return time $n_A$ has mean $\frac1{\mu(A)}\int_An_A\,d\mu=\frac1{\mu(A)}$ (Kac).
needs: measure-preserving-transformation
lean: MeasureTheory.Conservative.ae_mem_imp_frequently_image_mem, MeasureTheory.MeasurePreserving.conservative
Koopman operator | def | unitary-representations
$U_Tf=f\circ T$ on $L^2(X,\mu)$, an isometry, unitary if $T$ is invertible. $T$ is ergodic iff the eigenvalue 1 of $U_T$ is simple. Systems with unitarily equivalent Koopman operators need not be isomorphic: all nontrivial Bernoulli shifts have the same spectral type, countable Lebesgue spectrum on the complement of the constants, but different entropies.
needs: measure-preserving-transformation hilbert-space
Von Neumann's mean ergodic theorem | thm | amenable-group
If $U$ is a linear contraction of a Hilbert space $H$, then $\frac1n\sum_{k<n}U^kf\to Pf$ in norm for each $f\in H$, with $P$ the orthogonal projection onto $\{f:Uf=f\}$. For the Koopman operator of an ergodic $T$ the averages of $f\in L^2$ converge in $L^2$ to $\int f\,d\mu$ (1932).
needs: hilbert-space koopman-operator
lean: ContinuousLinearMap.tendsto_birkhoffAverage_orthogonalProjection
Mixing of a measure-preserving transformation | def | topological-mixing-and-chaos
$T$ is (strongly) mixing if $\mu(A\cap T^{-n}B)\to\mu(A)\mu(B)$ for all measurable $A,B$, and weakly mixing if $\frac1n\sum_{k<n}|\mu(A\cap T^{-k}B)-\mu(A)\mu(B)|\to0$. Weak mixing is equivalent to ergodicity of $T\times T$ and to the absence of nonconstant eigenfunctions of $U_T$. Mixing implies weak mixing, which implies ergodicity, and both converses fail. Whether mixing implies mixing of order 3 is open (Rokhlin).
needs: ergodicity koopman-operator
Unique ergodicity | def | equidistribution
Every continuous map $T$ of a nonempty compact metric space has an invariant Borel probability measure (Krylov–Bogolyubov). $T$ is uniquely ergodic if there is only one; equivalently $\frac1n\sum_{k<n}f(T^kx)$ converges uniformly to a constant for each continuous $f$. Irrational rotations are uniquely ergodic, which gives Weyl's equidistribution theorem. Minimal systems need not be uniquely ergodic.
needs: ergodicity banach-alaoglu-theorem topological-dynamical-system
Ornstein's isomorphism theorem | thm | random-walks-groups
The Bernoulli shift with probabilities $(p_1,\dots,p_k)$ is the shift on $\{1,\dots,k\}^{\mathbb Z}$ with product measure; its entropy is $-\sum p_i\log p_i$. Two Bernoulli shifts of equal entropy are isomorphic (1970); the converse is due to Kolmogorov. Ergodic automorphisms of tori, mixing Markov shifts and time-one maps of geodesic flows on closed negatively curved manifolds are isomorphic to Bernoulli shifts.
needs: kolmogorov-sinai-entropy
Shannon–McMillan–Breiman theorem | thm | shannon-entropy
Let $T$ be ergodic, $\xi$ a finite measurable partition and $\xi_n(x)$ the element of $\bigvee_{k<n}T^{-k}\xi$ containing $x$. Then $-\frac1n\log\mu(\xi_n(x))\to h_\mu(T,\xi)$ almost everywhere and in $L^1$. So for large $n$ all but a set of small measure is covered by about $e^{nh}$ elements of measure about $e^{-nh}$ (asymptotic equipartition).
needs: kolmogorov-sinai-entropy
Kingman's subadditive ergodic theorem | thm | percolation
Let $T$ preserve a probability measure and let measurable $g_n$ satisfy $g_{m+n}\le g_m+g_n\circ T^m$ and $g_1^+\in L^1$. Then $\frac1ng_n$ converges almost everywhere to a $T$-invariant function with values in $[-\infty,\infty)$; if $T$ is ergodic, it is the constant $\inf_n\frac1n\int g_n\,d\mu$ (1968). For $g_n=\log\|A(T^{n-1}x)\cdots A(x)\|$ it gives the largest Lyapunov exponent.
needs: birkhoffs-ergodic-theorem
Oseledets's multiplicative ergodic theorem | thm | random-walks-groups
Let $T$ be invertible and ergodic, $A:X\to GL_d(\mathbb R)$ with $\log^+\|A^{\pm1}\|\in L^1$ and $A^{(n)}(x)=A(T^{n-1}x)\cdots A(x)$, extended to $n<0$ as a cocycle. There are numbers $\lambda_1>\dots>\lambda_k$ and a measurable splitting $\mathbb R^d=\bigoplus E_i(x)$, invariant under $A$, with $\lim_{n\to\pm\infty}\frac1n\log\|A^{(n)}(x)v\|=\lambda_i$ for $0\ne v\in E_i(x)$. Moreover $\sum\lambda_i\dim E_i=\int\log|\det A|\,d\mu$ (1968).
needs: lyapunov-exponent kingmans-subadditive-ergodic-theorem
Furstenberg's multiple recurrence theorem | thm | additive-combinatorics
If $T$ preserves a probability measure, $\mu(A)>0$ and $k\ge1$, then $\liminf_N\frac1N\sum_{n\le N}\mu(A\cap T^{-n}A\cap\dots\cap T^{-kn}A)>0$ (1977). It is equivalent to Szemerédi's theorem on arithmetic progressions. The limit exists, and so do the $L^2$ limits of $\frac1N\sum f_1(T^nx)\cdots f_k(T^{kn}x)$; for ergodic $T$ they are determined by factors that are inverse limits of nilsystems (Host–Kra, Ziegler).
needs: poincare-recurrence-theorem furstenberg-correspondence-principle
Kronecker factor | def | pontryagin-duality
The factor of an ergodic system generated by the eigenfunctions of its Koopman operator; it is trivial iff the system is weakly mixing. If eigenfunctions span $L^2$, the system (on a standard probability space) is isomorphic to a rotation $x\mapsto x+a$ of a compact abelian group with Haar measure, and such systems are classified by their group of eigenvalues (Halmos–von Neumann).
needs: koopman-operator mixing-of-a-measure-preserving-transformation
Joining | def | coupling
A joining of $(X,\mu,T)$ and $(Y,\nu,S)$ is a $T\times S$-invariant probability measure on $X\times Y$ with marginals $\mu,\nu$. The systems are disjoint if $\mu\times\nu$ is the only one (Furstenberg). The identity is disjoint from every ergodic system, and systems of entropy 0 from Bernoulli shifts. Disjoint nontrivial systems have no common nontrivial factor; the converse fails (Rudolph).
needs: measure-preserving-transformation ergodicity

## hyperbolic-dynamics
Hyperbolic set | def | lyapunov-exponent
A compact invariant set $\Lambda$ of a diffeomorphism $f$ with a splitting $T_\Lambda M=E^s\oplus E^u$ into $Df$-invariant subbundles and constants $C>0$, $0<\lambda<1$ such that $\|Df^n|_{E^s}\|\le C\lambda^n$ and $\|Df^{-n}|_{E^u}\|\le C\lambda^n$ for $n\ge0$. The splitting is then continuous, even Hölder. If $\Lambda=M$, $f$ is an Anosov diffeomorphism; a hyperbolic periodic orbit is the simplest case.
needs: hyperbolic-periodic-point tangent-bundle
Stable manifold theorem | thm | foliations
Let $\Lambda$ be a hyperbolic set of a $C^k$ diffeomorphism, $k\ge1$. For small $\varepsilon$ and $x\in\Lambda$, $\{y:d(f^nx,f^ny)\le\varepsilon\ \forall n\ge0\}$ is an embedded $C^k$ disc tangent to $E^s(x)$ at $x$, on which distances contract exponentially. The stable manifold $W^s(x)=\{y:d(f^nx,f^ny)\to0\}$ is an injectively immersed copy of $\mathbb R^{\dim E^s}$. Unstable manifolds are those of $f^{-1}$.
needs: hyperbolic-set
Shadowing lemma | thm | interval-arithmetic
A hyperbolic set $\Lambda$ has a neighbourhood $U$ such that for each $\delta>0$ there is $\varepsilon>0$: every sequence in $U$ with $d(f(x_i),x_{i+1})<\varepsilon$, $i\in\mathbb Z$, admits $x$ with $d(f^i(x),x_i)<\delta$ for all $i$ (Anosov, Bowen). For small $\delta$ the point $x$ is unique, hence periodic if the sequence is. So a nearly closed orbit is close to a periodic one.
needs: hyperbolic-set
Smale's spectral decomposition theorem | thm | morse-theory
A diffeomorphism $f$ of a closed manifold satisfies Axiom A if its nonwandering set $\Omega$ is hyperbolic and periodic points are dense in it. Then $\Omega=\Omega_1\cup\dots\cup\Omega_k$ with disjoint closed invariant sets, on each of which $f$ has a dense orbit; each $\Omega_i$ splits into finitely many pieces permuted by $f$ on which the return map is topologically mixing. Horseshoes, hyperbolic attractors and hyperbolic periodic orbits occur as $\Omega_i$.
needs: hyperbolic-set limit-set topological-mixing-and-chaos
Structural stability theorem | thm | transversality
A $C^1$ diffeomorphism of a closed manifold is structurally stable iff it satisfies Axiom A and all stable and unstable manifolds of nonwandering points intersect transversally. Sufficiency is due to Robbin ($C^2$) and Robinson ($C^1$), necessity to Mañé (1988). The corresponding theorem for flows is due to Robinson and Hayashi. The proof of necessity depends on the $C^1$ topology; the $C^k$ case, $k\ge2$, is open.
needs: structural-stability smales-spectral-decomposition-theorem stable-manifold-theorem
Markov partition | def | teichmuller-theory
A finite cover of a locally maximal hyperbolic set by small sets $R_i$ with disjoint interiors, closed under $(x,y)\mapsto W^s_\varepsilon(x)\cap W^u_\varepsilon(y)$, such that $f$ maps stable slices of $R_i$ into stable slices and $f^{-1}$ unstable into unstable ones. It exists with arbitrarily small diameter (Sinai, Bowen) and gives a finite-to-one factor map from a subshift of finite type, injective on a residual set. For $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ on $\mathbb T^2$ parallelograms suffice.
needs: stable-manifold-theorem subshift-of-finite-type
Anosov flow | def | geodesic
A flow on a closed manifold with $TM=E^0\oplus E^s\oplus E^u$, $E^0$ spanned by the nonvanishing generating field, $E^s$ uniformly contracted and $E^u$ uniformly expanded. The geodesic flow on the unit tangent bundle of a closed manifold of negative sectional curvature is one. If a $C^2$ Anosov flow preserves a volume, it is ergodic (Anosov 1967). Another example is the suspension of an Anosov diffeomorphism, which is not topologically mixing if the return time is constant.
needs: hyperbolic-set ergodicity
Geodesic flow in negative curvature | thm | length-spectrum
On the unit tangent bundle of a closed Riemannian manifold with negative sectional curvature the geodesic flow is Anosov, and it is ergodic for the Liouville measure (Hopf for surfaces, Anosov 1967 in general). It is mixing, exponentially so (Dolgopyat, Liverani), and periodic orbits are dense. If $h$ is its topological entropy, the number of closed geodesics of length at most $T$, oriented and primitive, is asymptotic to $e^{hT}/(hT)$ (Margulis).
needs: anosov-flow geodesic sectional-curvature topological-entropy
Topological pressure | def | gibbs-measure
$P(\varphi)=\sup_\mu\left(h_\mu(f)+\int\varphi\,d\mu\right)$ over invariant probability measures, for $f$ continuous on a compact metric space and $\varphi$ continuous; $P(0)$ is the topological entropy. A measure attaining the supremum is an equilibrium state. For transitive Anosov diffeomorphisms or irreducible subshifts of finite type and Hölder $\varphi$ it is unique (Sinai, Ruelle, Bowen). In conformal expanding systems the root $s$ of $P(-s\log|f'|)=0$ is the dimension of the repeller.
needs: topological-entropy kolmogorov-sinai-entropy
Pesin theory | thm | oseledetss-multiplicative-ergodic-theorem
Let $f$ be a $C^{1+\alpha}$ diffeomorphism of a closed manifold and $\mu$ an invariant probability measure without zero Lyapunov exponents. Almost every point has local stable and unstable manifolds tangent to the sums of Oseledets spaces of negative and positive exponents; their size depends only measurably on the point (Pesin). If $\mu$ is ergodic and $h_\mu(f)>0$, there are horseshoes with entropy arbitrarily close to $h_\mu(f)$ (Katok). For $f$ merely $C^1$ the first statement fails (Pugh).
needs: lyapunov-exponent stable-manifold-theorem
Partially hyperbolic diffeomorphism | def | sub-riemannian-geometry
$TM=E^s\oplus E^c\oplus E^u$, $Df$-invariant, with $E^s$ uniformly contracted, $E^u$ uniformly expanded, and vectors of $E^c$ contracted less than those of $E^s$ and expanded less than those of $E^u$. Example: time-one maps of Anosov flows. If $f$ is $C^2$, volume preserving, centre bunched and any two points are joined by a path along stable and unstable leaves (accessibility), $f$ is ergodic (Burns–Wilkinson, after Pugh–Shub).
needs: hyperbolic-set ergodicity
Livšic theorem | thm | closed-geodesic
Let $f$ be a transitive Anosov diffeomorphism and $\varphi$ a Hölder function with $\sum_{k<n}\varphi(f^kp)=0$ whenever $f^n(p)=p$. Then $\varphi=u\circ f-u$ with $u$ Hölder, unique up to a constant (1972). So a Hölder function is determined up to such coboundaries by its sums over periodic orbits. If $f$ and $\varphi$ are smooth, so is $u$ (de la Llave–Marco–Moriyón).
needs: anosov-diffeomorphism shadowing-lemma

## complex-dynamics
Multiplier of a periodic point | def | hyperbolic-periodic-point
$\lambda=(f^n)'(z_0)$ for $f$ holomorphic and $z_0$ of least period $n$. The cycle is attracting if $|\lambda|<1$ (superattracting if $\lambda=0$), repelling if $|\lambda|>1$, and indifferent if $|\lambda|=1$; an indifferent one is parabolic if $\lambda$ is a root of unity and $f^n$ is not of finite order. The basin of an attracting cycle of a rational map of degree $d\ge2$ contains a critical point. There are at most $2d-2$ nonrepelling cycles (Shishikura).
needs: holomorphic-function topological-dynamical-system
Koenigs linearisation | thm | hartman-grobman-theorem
Let $f(z)=\lambda z+O(z^2)$ be holomorphic near 0 with $|\lambda|\ne0,1$. There is a unique holomorphic $\phi$ near 0 with $\phi'(0)=1$ and $\phi\circ f=\lambda\phi$ (1884). For $|\lambda|<1$, $\phi=\lim\lambda^{-n}f^n$, and it extends to the whole basin of attraction. For $\lambda$ a root of unity $f$ is linearisable iff it has finite order.
needs: multiplier-of-a-periodic-point
Siegel disc | def | diophantine-approximation
A periodic Fatou component on which the return map is conjugate to an irrational rotation of the disc. A germ $f(z)=e^{2\pi i\alpha}z+O(z^2)$ is linearisable if $\sum\frac{\log q_{k+1}}{q_k}<\infty$ for the denominators $q_k$ of the convergents of $\alpha$ (Siegel for Diophantine $\alpha$, Brjuno). For $e^{2\pi i\alpha}z+z^2$ the condition is also necessary (Yoccoz). For generic $\alpha$ this polynomial is not linearisable at 0 (Cremer).
needs: multiplier-of-a-periodic-point julia-set continued-fraction
Sullivan's no wandering domains theorem | thm | quasiconformal-maps
Every component $U$ of the Fatou set of a rational map $f$ of degree $\ge2$ is eventually periodic: $f^{m+n}(U)=f^m(U)$ for some $m\ge0$, $n\ge1$ (1985). The proof uses quasiconformal deformations: a wandering component would give an infinite-dimensional family of rational maps of the same degree. For transcendental entire functions wandering domains exist (Baker).
needs: julia-set beltrami-equation
Classification of periodic Fatou components | thm | riemann-surfaces
For a rational map of degree $\ge2$ a periodic Fatou component is of one of the following kinds: a component of the basin of an attracting or superattracting cycle, one of the basin of a parabolic cycle, a Siegel disc, or a Herman ring, an annulus on which the return map is conjugate to an irrational rotation (Fatou, Julia, Siegel, Herman). Polynomials have no Herman rings. Together with Sullivan's theorem this describes all orbits in the Fatou set.
needs: siegel-disc julia-set
Böttcher coordinate | def | potential-theory
For a monic polynomial $f$ of degree $d\ge2$ the holomorphic map $\phi$ near $\infty$ with $\phi(f(z))=\phi(z)^d$ and $\phi(z)/z\to1$. The function $g(z)=\lim d^{-n}\log^+|f^n(z)|$ equals $\log|\phi|$ near $\infty$ and is Green's function of the basin of $\infty$ with pole at $\infty$. The Julia set is connected iff all critical points in $\mathbb C$ have bounded orbits; then $\phi$ maps the basin conformally onto $\{|w|>1\}$.
needs: julia-set conformal-map
External ray | def | jordan-curve-theorem
For a polynomial $f$ of degree $d\ge2$ with connected Julia set $J$, $R_\theta=\{\phi^{-1}(re^{2\pi i\theta}):r>1\}$ with $\phi$ the Böttcher coordinate; $f(R_\theta)=R_{d\theta}$. For rational $\theta$ the ray lands at a point of $J$ that is eventually periodic, repelling or parabolic, and each repelling periodic point is the landing point of a rational ray (Douady–Hubbard, Sullivan). If $J$ is locally connected all rays land, and $J$ is a quotient of $\mathbb R/\mathbb Z$.
needs: bottcher-coordinate
Connectedness of the Mandelbrot set | thm | riemann-mapping-theorem
For $c\notin\mathcal M$ the Böttcher coordinate $\phi_c$ of $z^2+c$ extends to the critical value $c$, and $c\mapsto\phi_c(c)$ is a conformal isomorphism from $\mathbb C\setminus\mathcal M$ onto $\{|w|>1\}$, asymptotic to $c$ at $\infty$. Hence $\mathcal M$ is compact and connected with connected complement and has logarithmic capacity 1 (Douady–Hubbard 1982). The inverse images of radial lines are the parameter rays; those of rational argument land.
needs: mandelbrot-set bottcher-coordinate conformal-map
Hyperbolic rational map | def | structural-stability
A rational map of degree $\ge2$ whose critical points all tend to attracting cycles; equivalently $|(f^n)'|\ge C\lambda^n$ on the Julia set for some $C>0$, $\lambda>1$, in the spherical metric. Then the Julia set has Hausdorff dimension $<2$ (Sullivan), and nearby maps are conjugate to $f$ on their Julia sets. Whether hyperbolic maps are dense among those of given degree is open, already for $z^2+c$ (Fatou).
needs: multiplier-of-a-periodic-point julia-set
Polynomial-like map | def | feigenbaum-universality
A proper holomorphic map $f:U\to V$ of degree $d\ge2$ between simply connected domains with $\overline U$ a compact subset of $V$. Its filled Julia set is $\bigcap f^{-n}(V)$. By the straightening theorem $f$ is quasiconformally conjugate near this set to a polynomial of degree $d$, by a map with $\bar\partial h=0$ on it; the polynomial is unique up to affine conjugacy if the set is connected (Douady–Hubbard). This explains the small copies of the Mandelbrot set in itself.
needs: julia-set beltrami-equation
Local connectivity of the Mandelbrot set | conj | geometric-topology
The conjecture that $\mathcal M$ is locally connected (Douady–Hubbard). It implies that hyperbolic parameters are dense in the family $z^2+c$ and that $\mathcal M$ is homeomorphic to an explicit quotient of the disc. It holds at every $c$ for which $z^2+c$ is not infinitely renormalisable (Yoccoz), and at many infinitely renormalisable ones, including the Feigenbaum parameter (Dudko–Lyubich).
needs: mandelbrot-set polynomial-like-map connected-space
Thurston's characterisation of rational maps | thm | mapping-class-groups
Let $f:S^2\to S^2$ be an orientation-preserving branched covering of degree $\ge2$ with finite postcritical set $P$ and hyperbolic orbifold. It is equivalent to a rational map, up to isotopy relative to $P$, iff no invariant multicurve $\{\gamma_j\}$ in $S^2\setminus P$ has a matrix $\left(\sum_\alpha\frac1{\deg(f:\alpha\to\gamma_j)}\right)_{ij}$, $\alpha$ over components of $f^{-1}(\gamma_j)$ isotopic to $\gamma_i$, of spectral radius $\ge1$. The rational map is unique up to Möbius conjugacy.
needs: teichmuller-theory covering-space
Measure of maximal entropy of a rational map | thm | potential-theory
A rational map of degree $d\ge2$ has topological entropy $\log d$ and exactly one invariant probability measure of this entropy (Gromov, Lyubich, Freire–Lopes–Mañé). For all $a\in\mathbb P^1$ except at most two, the measures $d^{-n}\sum_{f^n(z)=a}\delta_z$, counted with multiplicity, converge to it; so do the uniform measures on points of period $n$. Its support is the Julia set. For polynomials it is harmonic measure seen from $\infty$ (Brolin).
needs: julia-set topological-pressure

## symbolic-dynamics
Shift space | def | cantor-set
For a finite alphabet $A$ with discrete topology, $A^{\mathbb Z}$ is compact and the shift $(\sigma x)_i=x_{i+1}$ a homeomorphism. A subshift is a closed set $X\subset A^{\mathbb Z}$ with $\sigma(X)=X$; equivalently the set of sequences avoiding a set of finite words. Its entropy is $\lim\frac1n\log|L_n(X)|$, $L_n(X)$ the set of words of length $n$ occurring in $X$. For binary sequences without $11$ it is $\log\frac{1+\sqrt5}2$.
needs: topological-dynamical-system tychonoffs-theorem
lean: SymbolicDynamics.FullShift.Subshift
Curtis–Hedlund–Lyndon theorem | thm | cellular-automaton
A map $\phi:X\to Y$ between subshifts is continuous and commutes with the shifts iff it is a sliding block code: $\phi(x)_i=\Phi(x_{i-m},\dots,x_{i+m})$ for some $m$ and some function $\Phi$ on words of length $2m+1$. A bijective one has an inverse of the same kind by compactness, so conjugacy of subshifts is a finite combinatorial datum.
needs: shift-space topological-conjugacy
Sofic shift | def | myhill-nerode-theorem
The set of label sequences of bi-infinite paths in a finite directed graph with labelled edges. Equivalently a factor of a subshift of finite type (Weiss), or a subshift whose set of words is a regular language. The even shift, binary sequences with an even number of 0s between consecutive 1s, is sofic but not of finite type. A subshift has only finitely many follower sets of words iff it is sofic.
needs: curtis-hedlund-lyndon-theorem subshift-of-finite-type finite-automaton
Strong shift equivalence | def | k-theory-of-operator-algebras
Square nonnegative integer matrices $M,N$ are elementarily equivalent if $M=RS$, $N=SR$ for rectangular nonnegative integer $R,S$; strong shift equivalence is the generated equivalence relation. The associated subshifts of finite type are conjugate iff $M,N$ are strong shift equivalent (Williams 1973). Shift equivalence, $MR=RN$, $SM=NS$, $M^\ell=RS$, $N^\ell=SR$ for some $\ell\ge1$, is decidable but strictly weaker, also for irreducible matrices (Kim–Roush).
needs: subshift-of-finite-type topological-conjugacy
Krieger's embedding theorem | thm | topological-entropy
Let $X$ be a subshift and $Y$ a mixing subshift of finite type with $h(X)<h(Y)$. Then $X$ is conjugate to a subshift of $Y$ iff for each $n\ge1$ the number of points of least period $n$ in $X$ is at most that in $Y$ (1982). The entropy inequality is necessary for $X$ to be conjugate to a proper subshift of $Y$, because proper subshifts of an irreducible subshift of finite type have smaller entropy.
needs: subshift-of-finite-type topological-conjugacy topological-entropy topological-mixing-and-chaos
Substitution subshift | def | thue-morse-sequence penrose-tiling
A substitution $\sigma:A\to A^*$ is primitive if for some $k$ every letter occurs in $\sigma^k(a)$ for every $a$. For primitive $\sigma$ with $|A|\ge2$ the sequences all of whose words occur in some $\sigma^n(a)$ form a minimal, uniquely ergodic subshift of entropy 0; letter frequencies are given by the Perron eigenvector of the incidence matrix. Examples are the Thue–Morse system and $a\mapsto ab$, $b\mapsto a$, which is Sturmian.
needs: shift-space perron-frobenius-theorem unique-ergodicity minimal-set
Parry measure | def | markov-chains
For the subshift of finite type of an irreducible nonnegative integer matrix $M$ with spectral radius $\lambda$ and positive eigenvectors $Mv=\lambda v$, $uM=\lambda u$, $\sum u_iv_i=1$: the Markov measure with transition probabilities $M_{ij}v_j/(\lambda v_i)$, divided equally among parallel edges, and initial distribution $u_iv_i$. It is the unique invariant probability measure of maximal entropy $\log\lambda$.
needs: subshift-of-finite-type perron-frobenius-theorem kolmogorov-sinai-entropy

## bifurcation-theory
Bifurcation point | def | singularity-theory
A parameter value $\lambda_0$ at which the family $\dot x=f(x,\lambda)$ is not topologically equivalent to its neighbours for $\lambda$ near $\lambda_0$. If all equilibria and periodic orbits in question are hyperbolic, they persist, so local bifurcations occur at nonhyperbolic ones. The codimension is the number of independent conditions, i.e. the number of parameters needed to meet the bifurcation in generic families.
needs: topological-conjugacy hyperbolic-periodic-point
Saddle-node bifurcation | thm | versal-deformation
Let $f(0,0)=0$, $f_x(0,0)=0$, $f_\lambda(0,0)\ne0$, $f_{xx}(0,0)\ne0$ for scalar smooth $f(x,\lambda)$. Near 0 the equation $\dot x=f(x,\lambda)$ is topologically equivalent to $\dot x=\lambda\pm x^2$ up to the sign of $\lambda$: two equilibria, one stable and one unstable, merge and disappear. If $f$ is odd in $x$, one finds generically the pitchfork $\dot x=\lambda x\pm x^3$ instead.
needs: bifurcation-point
Centre manifold theorem | thm | stable-manifold-theorem
Let $0$ be an equilibrium of $\dot x=f(x)$, $f\in C^k$, $1\le k<\infty$, and let $E^c$ be the sum of generalised eigenspaces of $Df(0)$ for eigenvalues with real part 0. There is a locally invariant $C^k$ manifold tangent to $E^c$ at 0. It need not be unique, nor $C^\infty$ for $f\in C^\infty$. If no eigenvalue has positive real part, 0 is (asymptotically) stable iff it is so for the equation restricted to the centre manifold (Pliss, Kelley, Carr).
needs: stability-of-an-equilibrium eigenvalue
Poincaré–Dulac normal form | thm | birkhoff-normal-form
Let $\dot x=Ax+\cdots$ be a formal vector field with $A$ diagonal with eigenvalues $\lambda_1,\dots,\lambda_n$. A formal change of variables tangent to the identity removes all monomials $x^me_j$, $|m|\ge2$, except the resonant ones, with $\lambda_j=\sum m_i\lambda_i$. If 0 is not in the convex hull of the $\lambda_i$, there are finitely many resonances, and for analytic fields the change can be chosen convergent (Poincaré). For $\lambda=\pm i\omega$ one obtains the normal form of the Hopf bifurcation.
needs: initial-value-problem eigenvalue power-series
Lyapunov–Schmidt reduction | algo | centre-manifold-theorem
Let $F(u,\lambda)$ be $C^k$ between Banach spaces, $F(0,0)=0$, with $D_uF(0,0)$ Fredholm with kernel $K$, range $R$ and projection $Q$ onto $R$. The implicit function theorem solves $QF(v+w,\lambda)=0$ for $w=w(v,\lambda)$ in a complement of $K$. Solutions near 0 then correspond to those of $(1-Q)F(v+w(v,\lambda),\lambda)=0$, finitely many equations in $\dim K$ unknowns and the parameter.
needs: banach-space inverse-function-theorem
Crandall–Rabinowitz theorem | thm | elliptic-pde
Let $F:X\times\mathbb R\to Y$ be $C^2$ with $F(0,\lambda)=0$, and suppose $D_uF(0,\lambda_0)$ has kernel spanned by $\varphi$ and range $R$ of codimension 1. If $D_\lambda D_uF(0,\lambda_0)\varphi\notin R$, the zeros of $F$ near $(0,\lambda_0)$ are the trivial ones and a $C^1$ curve $(s\varphi+o(s),\lambda(s))$, $\lambda(0)=\lambda_0$ (1971). For $F(u,\lambda)=u-\lambda Ku+o(\|u\|)$ with $K$ compact, bifurcation occurs at simple characteristic values of $K$.
needs: lyapunov-schmidt-reduction
Feigenbaum universality | thm | renormalisation-group
The operator $Rf(x)=\frac1af(f(ax))$, $a=f(1)$, on even unimodal analytic maps with $f(0)=1$ and nondegenerate critical point has a fixed point $g$, with $g(1)=-0.3995\ldots$ At $g$ it is hyperbolic with a single expanding eigenvalue $\delta=4.669\ldots$ (Lanford, computer-assisted; Sullivan, McMullen, Lyubich). Hence in generic families of unimodal maps with quadratic critical point the period-doubling parameters satisfy $\frac{\lambda_n-\lambda_{n-1}}{\lambda_{n+1}-\lambda_n}\to\delta$.
needs: logistic-map
Homoclinic bifurcation | def | smale-horseshoe
A homoclinic orbit tends to the same equilibrium as $t\to\pm\infty$. In the plane, breaking a homoclinic loop of a saddle whose eigenvalues have nonzero sum produces one limit cycle (Andronov–Leontovich). In $\mathbb R^3$, if the equilibrium has eigenvalues $\gamma>0$ and $-\rho\pm i\omega$ with $\omega\neq0$, $0<\rho<\gamma$, every neighbourhood of the homoclinic orbit contains infinitely many periodic orbits and horseshoes (Shilnikov 1965).
needs: hyperbolic-periodic-point limit-cycle

## hamiltonian-systems
Liouville's theorem on phase volume | thm | statistical-mechanics
The flow of a Hamiltonian $H$ on a symplectic manifold $(M^{2n},\omega)$ preserves $\omega$, hence the volume $\omega^n$; in coordinates, $\sum\partial_{q_i}\partial_{p_i}H-\partial_{p_i}\partial_{q_i}H=0$. On a compact regular energy level $\{H=c\}$ it preserves a finite smooth measure, so Poincaré's recurrence theorem applies. A Hamiltonian system has no asymptotically stable equilibria.
needs: hamiltonian-vector-field symplectic-manifold
Diophantine frequency vector | def | diophantine-approximation
$\omega\in\mathbb R^n$ with $|\langle k,\omega\rangle|\ge\gamma|k|^{-\tau}$ for all $k\in\mathbb Z^n\setminus0$ and some $\gamma>0$, $\tau\ge n-1$. For $\tau>n-1$ almost every $\omega$ satisfies this for some $\gamma$. It controls the small divisors in $\sum\omega_j\partial_ju=g$ on $\mathbb T^n$, $\int g=0$, solved by $\hat u_k=\hat g_k/(i\langle k,\omega\rangle)$ with a loss of finitely many derivatives. The set of these $\omega$ is of first Baire category.
needs: fourier-series baire-category-theorem
Birkhoff normal form | thm | poincare-dulac-normal-form
Let $H=\sum\frac{\omega_j}2(q_j^2+p_j^2)+O(3)$ near an elliptic equilibrium with $\langle k,\omega\rangle\ne0$ for integer $k$, $0<|k|\le N$. A symplectic change of coordinates near 0 gives $H=h(I_1,\dots,I_n)+O(N+1)$, $h$ a polynomial in $I_j=\frac12(q_j^2+p_j^2)$. The full formal series generally has a divergent normalising transformation (Siegel). If $h$ is nondegenerate, the KAM theorem applies near 0.
needs: hamiltons-equations darbouxs-theorem
Nekhoroshev's theorem | thm | asymptotic-analysis
Let $H(I,\theta)=h(I)+\varepsilon f(I,\theta)$ be analytic with $h$ steep, for example convex with nondegenerate Hessian. Then for small $\varepsilon$ all solutions satisfy $|I(t)-I(0)|\le C\varepsilon^b$ for $|t|\le C\exp(c\varepsilon^{-a})$, with $a,b>0$ depending on $h$ (1977); for convex $h$ one can take $a=b=\frac1{2n}$ (Lochak, Pöschel). In contrast to the KAM theorem it concerns every initial condition, but finite times.
needs: action-angle-variables
Arnold diffusion | def | weak-kam-theorem
Orbits of $H=h(I)+\varepsilon f(I,\theta)$ along which $I$ changes by an amount independent of $\varepsilon$, however small $\varepsilon>0$. For $n=2$ KAM tori separate energy levels and exclude it if $h$ is isoenergetically nondegenerate; for $n\ge3$ they do not. Arnold gave an example in 1964. For generic smooth perturbations of convex $h$ it was established by Cheng in 3 degrees of freedom and by Kaloshin–Zhang for time-periodic perturbations in 2; for generic analytic perturbations it is open.
needs: kam-theorem nekhoroshevs-theorem
Poincaré–Birkhoff theorem | thm | arnold-conjecture
An area-preserving homeomorphism of a closed annulus that is isotopic to the identity and has a lift moving the two boundary circles in opposite directions has at least two fixed points (conjectured by Poincaré, proved by Birkhoff 1913, 1925). Applied to iterates of area-preserving twist maps it gives periodic orbits of each rational rotation number between those of the boundary circles, e.g. for billiards in convex domains.
needs: rotation-number liouvilles-theorem-on-phase-volume
Aubry–Mather theory | thm | calculus-of-variations
A twist map is an area-preserving diffeomorphism $(x,y)\mapsto(x',y')$ of $\mathbb R/\mathbb Z\times[0,1]$ preserving the boundary circles with $\partial x'/\partial y>0$. For every rotation number between those of the boundary circles there is a nonempty closed invariant set of orbits minimising action, contained in a Lipschitz graph over the circle. For irrational rotation number its recurrent part is an invariant circle or a Cantor set, the remnant of a destroyed KAM circle.
needs: rotation-number kam-theorem
Averaging method | thm | homogenised-equation
For $\dot x=\varepsilon f(x,t)$ with $f$ smooth and $T$-periodic in $t$, let $\bar f(x)=\frac1T\int_0^Tf(x,t)dt$ and $\dot y=\varepsilon\bar f(y)$, $y(0)=x(0)$. Then $|x(t)-y(t)|\le C\varepsilon$ for $0\le t\le\frac L\varepsilon$ as long as $y$ stays in a compact set. A hyperbolic equilibrium of the averaged equation yields a $T$-periodic solution of the original one for small $\varepsilon$. With several incommensurable frequencies resonances must be excluded.
needs: initial-value-problem gronwalls-inequality

## integrable-systems
Liouville integrability | def | arnold-liouville-theorem
A Hamiltonian system on a symplectic manifold of dimension $2n$ is completely integrable if there are $n$ functions $F_1=H,\dots,F_n$ with $\{F_i,F_j\}=0$ whose differentials are linearly independent on a dense open set. Examples are the Kepler problem, geodesics on ellipsoids (Jacobi) and the tops of Euler, Lagrange and Kovalevskaya. For partial differential equations one asks for infinitely many commuting integrals, without a generally accepted definition.
needs: poisson-bracket hamiltons-equations
Inverse scattering transform | algo | fourier-transform
Solves $u_t=6uu_x-u_{xxx}$ for decaying data (Gardner–Greene–Kruskal–Miura 1967): compute the reflection coefficient $R(k)$, eigenvalues $-\kappa_j^2$ and norming constants $c_j$ of $-\partial_x^2+u_0$; let them evolve by $R(k,t)=e^{8ik^3t}R(k)$, $\kappa_j$ constant, $c_j(t)=e^{4\kappa_j^3t}c_j$; recover $u(t)$ from the Gelfand–Levitan–Marchenko equation. If $R=0$ one obtains the $N$-soliton solutions.
needs: lax-pair gelfand-levitan-marchenko-equation korteweg-de-vries-equation
Bi-Hamiltonian structure | def | poisson-geometry
Two Poisson structures $P_0,P_1$ whose sum is again Poisson, and a vector field $X=P_0dH_1=P_1dH_0$. If functions satisfy $P_0dH_{k+1}=P_1dH_k$ for all $k$, they commute with respect to both brackets (Lenard, Magri). For $u_t=6uu_x-u_{xxx}$ one takes $P_0=\partial_x$, $P_1=-\partial_x^3+4u\partial_x+2u_x$ and $H_0=\frac12\int u^2$, and obtains the infinite sequence of conservation laws.
needs: liouville-integrability
Bäcklund transformation | def | curves-surfaces
A system of first-order equations relating solutions $u,v$ of integrable equations. For the sine-Gordon equation $u_{xt}=\sin u$: $\left(\frac{v-u}2\right)_x=a\sin\frac{v+u}2$, $\left(\frac{v+u}2\right)_t=\frac1a\sin\frac{v-u}2$, whose compatibility implies that both $u$ and $v$ are solutions. From $u=0$ it gives $v=4\arctan e^{ax+t/a}$. Two such transformations commute, so further solutions follow algebraically (Bianchi). It arose from surfaces of curvature $-1$.
needs: soliton
Hirota bilinear method | algo | symmetric-functions
Writes $u=2\partial_x^2\log\tau$, which turns $u_t+6uu_x+u_{xxx}=0$ into $D_x(D_t+D_x^3)\tau\cdot\tau=0$, where $P(D)f\cdot g=P(\partial_y)f(x+y)g(x-y)|_{y=0}$. The expansion $\tau=1+\varepsilon f_1+\cdots$ with $f_1$ a sum of $N$ exponentials terminates and gives $N$-soliton solutions; for $N=1$, $\tau=1+e^{kx-k^3t}$. For the KP hierarchy the bilinear equations are the Plücker relations.
needs: korteweg-de-vries-equation soliton
Spectral curve of a Lax equation | def | jacobian-variety
For a Lax equation with matrices $L(z)$ depending rationally on a parameter $z$, the algebraic curve $\det(w-L(z))=0$, which is constant in time. The eigenvectors of $L(z)$ define a line bundle on it, which for the standard hierarchies moves linearly on the Jacobian. For $-\partial_x^2+u$ with $u$ periodic and finitely many gaps the curve is $w^2=\prod_{i=1}^{2g+1}(z-e_i)$ and $u(x)=-2\partial_x^2\log\theta(Ux+D)+c$ (Its–Matveev).
needs: lax-pair algebraic-curves riemann-theta-function
Krichever's construction | thm | kp-hierarchy jacobian-variety
Let $\Gamma$ be a smooth projective curve of genus $g$ with a point $P$, a local parameter $k^{-1}$ at $P$ and a generic effective divisor $D$ of degree $g$. There is a unique function $\psi(x,y,t;\cdot)$, meromorphic on $\Gamma\setminus P$ with poles in $D$, with $\psi e^{-kx-k^2y-k^3t}\to1$ at $P$. It satisfies $\psi_y=\psi_{xx}+u\psi$, where $u=2\partial_x^2\log\theta(Ux+Vy+Wt+z_0)+c$ solves the Kadomtsev–Petviashvili equation (1977). For $\Gamma$ hyperelliptic branched at $P$ one obtains solutions of the Korteweg–de Vries equation.
needs: algebraic-curves riemann-theta-function divisor-on-a-riemann-surface
Calogero–Moser system | def | hilbert-scheme-of-points-and-calogero-moser-space
$H=\frac12\sum p_i^2+g^2\sum_{i<j}(q_i-q_j)^{-2}$ on $\mathbb R^{2n}$. It has the Lax matrix $L_{ij}=p_i\delta_{ij}+\frac{ig(1-\delta_{ij})}{q_i-q_j}$, and $\frac1k\operatorname{tr}L^k$, $k=1,\dots,n$, are commuting integrals with $H=\frac12\operatorname{tr}L^2$ (Moser). The $q_i(t)$ are the eigenvalues of $Q+tL(0)$, $Q=\operatorname{diag}(q_i(0))$: the system is a symplectic reduction of free motion on Hermitian matrices (Kazhdan–Kostant–Sternberg).
needs: lax-pair liouville-integrability
Classical r-matrix | def | quantum-groups
A function $r(z)\in\mathfrak g\otimes\mathfrak g$ with $r_{12}(z)=-r_{21}(-z)$ and $[r_{12}(z_{12}),r_{13}(z_{13})]+[r_{12}(z_{12}),r_{23}(z_{23})]+[r_{13}(z_{13}),r_{23}(z_{23})]=0$, $z_{ij}=z_i-z_j$. If $\{L_1(z),L_2(w)\}=[r(z-w),L_1(z)+L_2(w)]$, the functions $\operatorname{tr}L(z)^k$ commute. For $\mathfrak{gl}_n$ the simplest solution is $P/z$, $P$ the permutation. For simple $\mathfrak g$ nondegenerate solutions are elliptic, trigonometric or rational (Belavin–Drinfeld).
needs: lax-pair poisson-bracket lie-algebras

## homogeneous-dynamics
Lattice in a Lie group | def | arithmetic-group margulis-arithmeticity-theorem
A discrete subgroup $\Gamma$ of a Lie group $G$ such that $G/\Gamma$ has finite $G$-invariant measure; $G$ is then unimodular. It is uniform if $G/\Gamma$ is compact. $\mathbb Z^n\subset\mathbb R^n$ is uniform; $SL_n(\mathbb Z)\subset SL_n(\mathbb R)$, $n\ge2$, is not. Fundamental groups of closed hyperbolic manifolds are uniform lattices in $SO^+(n,1)$. Integer points of semisimple algebraic groups over $\mathbb Q$ are lattices (Borel–Harish-Chandra).
needs: lie-groups haar-measure
Space of unimodular lattices | def | siegels-mean-value-formula
$X_n=SL_n(\mathbb R)/SL_n(\mathbb Z)$, in bijection with lattices $\Lambda\subset\mathbb R^n$ of covolume 1 by $g\mapsto g\mathbb Z^n$. It has an invariant probability measure and is not compact. For $X_2$ it is the unit tangent bundle of the modular surface. For $f\in C_c(\mathbb R^n)$, $n\ge2$, the mean of $\sum_{0\ne v\in\Lambda}f(v)$ over $X_n$ is $\int_{\mathbb R^n}f$ (Siegel).
needs: lattice lattice-in-a-lie-group
Mahler's compactness criterion | thm | minkowskis-convex-body-theorem
A set $K\subset SL_n(\mathbb R)/SL_n(\mathbb Z)$ is relatively compact iff there is $\varepsilon>0$ with $|v|\ge\varepsilon$ for all nonzero $v\in\Lambda$, $\Lambda\in K$ (1946). So a sequence of unimodular lattices leaves every compact set iff the lengths of their shortest nonzero vectors tend to 0. This translates statements on small values of forms at integer points into statements on orbits.
needs: space-of-unimodular-lattices compact-space
Unipotent flow | def | nilpotent-group
Left multiplication by $u_t=\exp(tN)$ on $G/\Gamma$, with $N\in\mathfrak g$ and $\operatorname{ad}N$ nilpotent. Since $\operatorname{Ad}(u_t)$ is polynomial in $t$, nearby points diverge only polynomially and the flow has entropy 0. For $G=SL_2(\mathbb R)$ it is the horocycle flow. In contrast, $\operatorname{diag}(e^{t/2},e^{-t/2})$ acts as the geodesic flow, with exponential divergence and orbit closures that may be fractal.
needs: lattice-in-a-lie-group exponential-map
Horocycle flow | def | fuchsian-group
Action of $u_s=\begin{pmatrix}1&s\\0&1\end{pmatrix}$ on $SL_2(\mathbb R)/\Gamma$. With $g_t=\operatorname{diag}(e^{t/2},e^{-t/2})$ one has $g_tu_sg_{-t}=u_{e^ts}$, so orbits of $u_s$ are the unstable manifolds of the geodesic flow. If $\Gamma$ is a uniform lattice, the flow is minimal (Hedlund) and uniquely ergodic (Furstenberg). If $\Gamma$ is nonuniform, each orbit is periodic or equidistributed (Dani–Smillie).
needs: unipotent-flow hyperbolic-plane unique-ergodicity
Howe–Moore theorem | thm | kazhdans-property-t
Let $G$ be a connected noncompact simple Lie group with finite centre and $\pi$ a unitary representation without nonzero $G$-invariant vectors. Then $\langle\pi(g)v,w\rangle\to0$ as $g\to\infty$ in $G$, for all $v,w$. Hence for a lattice $\Gamma\subset G$ every closed noncompact subgroup acts mixingly on $G/\Gamma$; in particular each unbounded one-parameter subgroup acts ergodically (Moore).
needs: unitary-representations lattice-in-a-lie-group mixing-of-a-measure-preserving-transformation
Nondivergence of unipotent flows | thm | ratners-theorems
For a unipotent flow $u_t$ on $G/\Gamma$, $\Gamma$ a lattice, $x\in G/\Gamma$ and $\varepsilon>0$ there is a compact $K\subset G/\Gamma$ with $|\{t\in[0,T]:u_tx\notin K\}|\le\varepsilon T$ for all $T>0$ (Dani, after Margulis). In particular no orbit tends to infinity. For $SL_n(\mathbb R)/SL_n(\mathbb Z)$ the proof uses that $|u_tv|^2$ is a polynomial in $t$; Kleinbock and Margulis gave a quantitative form for general polynomial-like maps.
needs: unipotent-flow mahlers-compactness-criterion
Dani correspondence | thm | littlewood-conjecture badly-approximable-number
For $\alpha\in\mathbb R$ let $\Lambda_\alpha=\{(q\alpha-p,q):p,q\in\mathbb Z\}$ and $g_t=\operatorname{diag}(e^t,e^{-t})$. The orbit $\{g_t\Lambda_\alpha:t\ge0\}$ is bounded in $X_2$ iff $\alpha$ is badly approximable, i.e. $q|q\alpha-p|\ge c>0$ for all $p$ and $q\geq1$, and it diverges iff $\alpha$ is rational. For systems of linear forms the analogous orbit in $X_{m+n}$ diverges iff the system is singular in Khinchin's sense.
needs: mahlers-compactness-criterion diophantine-approximation
Einsiedler–Katok–Lindenstrauss theorem | thm | furstenbergs-x2-x3-conjecture
Let $A$ be the group of positive diagonal matrices in $SL_n(\mathbb R)$, $n\ge3$, and $\mu$ an $A$-invariant ergodic probability measure on $SL_n(\mathbb R)/SL_n(\mathbb Z)$ for which some one-parameter subgroup of $A$ has positive entropy. Then $\mu$ is homogeneous: the invariant measure on a closed orbit of a closed subgroup containing $A$ (2006). It implies that exceptions to Littlewood's conjecture form a set of Hausdorff dimension 0. Without positive entropy the statement is conjectural (Margulis).
needs: space-of-unimodular-lattices kolmogorov-sinai-entropy ergodicity
Nilflow | def | additive-combinatorics
The action of a one-parameter subgroup $(g_t)$, or of the powers of one element, on a nilmanifold $N/\Gamma$, $N$ a simply connected nilpotent Lie group and $\Gamma$ a lattice, necessarily uniform. The orbit of a point is equidistributed iff its image in the torus $N/[N,N]\Gamma$ is dense (Auslander–Green–Hahn, Parry). Orbits of polynomial sequences are equidistributed in finite unions of subnilmanifolds (Leibman), quantitatively by Green–Tao.
needs: nilpotent-group lattice-in-a-lie-group equidistribution

## optimal-transport
Monge–Kantorovich problem | def | coupling
For probability measures $\mu,\nu$ on Polish spaces $X,Y$ and $c:X\times Y\to[0,\infty]$ lower semicontinuous, minimise $\int c\,d\pi$ over transport plans, probability measures $\pi$ on $X\times Y$ with marginals $\mu,\nu$. A minimiser exists. Monge's problem admits only $\pi=(\mathrm{id},T)_\#\mu$, i.e. maps with $T_\#\mu=\nu$; there may be none, as for $\mu$ a point mass and $\nu$ not. For finite sets it is a linear programme.
needs: probability-space polish-space
Kantorovich duality | thm | lagrange-duality
For lower semicontinuous $c\ge0$ on a product of Polish spaces, $\min_\pi\int c\,d\pi=\sup\left\{\int\varphi\,d\mu+\int\psi\,d\nu:\varphi(x)+\psi(y)\le c(x,y)\right\}$ with $\varphi,\psi$ bounded continuous. One may take $\psi(y)=\inf_x(c(x,y)-\varphi(x))$. If the supremum is attained by $(\varphi,\psi)$, a plan is optimal iff $\varphi+\psi=c$ holds $\pi$-almost everywhere.
needs: monge-kantorovich-problem
Cyclical monotonicity | def | convex-analysis
$S\subset X\times Y$ is $c$-cyclically monotone if $\sum_ic(x_i,y_i)\le\sum_ic(x_i,y_{i+1})$ for all finite families in $S$, $y_{N+1}=y_1$. For continuous $c\ge0$ and finite optimal cost a transport plan is optimal iff it is concentrated on such a set. For $c=|x-y|^2$ on $\mathbb R^n$ these are exactly the subsets of graphs of subdifferentials of convex functions (Rockafellar).
needs: monge-kantorovich-problem
Optimal transport on the line | thm | independence
For $c(x,y)=h(x-y)$ with $h$ convex on $\mathbb R$ and finite optimal cost, the monotone plan $(F_\mu^{-1},F_\nu^{-1})_\#\,\mathrm{Leb}_{[0,1]}$ is optimal, $F^{-1}$ being quantile functions. So $W_p(\mu,\nu)^p=\int_0^1|F_\mu^{-1}(s)-F_\nu^{-1}(s)|^pds$ for $p\ge1$, and $W_1=\int|F_\mu-F_\nu|dx$. If $\mu$ has no atoms the plan is given by the nondecreasing map $T=F_\nu^{-1}\circ F_\mu$.
needs: monge-kantorovich-problem wasserstein-distance
Displacement interpolation | def | geodesic
For the optimal map $T$ from $\mu_0$ to $\mu_1$ for $|x-y|^2$, the curve $\mu_t=((1-t)\mathrm{id}+tT)_\#\mu_0$, $0\le t\le1$. It is a geodesic: $W_2(\mu_s,\mu_t)=|s-t|W_2(\mu_0,\mu_1)$. Along it $\int\rho\log\rho$, $\int\rho^m$ for $m>1$ and $-\int\rho^{1-1/n}$ are convex in $t$ (McCann 1997). The last of these implies the Brunn–Minkowski inequality.
needs: breniers-theorem wasserstein-distance
Benamou–Brenier formula | thm | fluid-dynamics
$W_2(\mu_0,\mu_1)^2=\min\int_0^1\!\int_{\mathbb R^n}|v_t|^2d\mu_t\,dt$ over curves $\mu_t$ of measures joining $\mu_0$ to $\mu_1$ and velocity fields with $\partial_t\mu_t+\operatorname{div}(\mu_tv_t)=0$ (2000). The minimum is attained by the displacement interpolation, whose velocity is a gradient. In terms of $(\mu,\mu v)$ the problem is convex. It exhibits $W_2$ formally as a Riemannian distance with $|\dot\mu|^2=\int|\nabla\phi|^2d\mu$ (Otto).
needs: displacement-interpolation transport-equation
Jordan–Kinderlehrer–Otto scheme | algo | porous-medium-equation
For a functional $E$ on probability measures with finite second moment and step $\tau>0$, $\rho_{k+1}$ minimises $\frac1{2\tau}W_2(\rho,\rho_k)^2+E(\rho)$. For $E=\int\rho\log\rho+\int V\rho$ the interpolations converge as $\tau\to0$ to the solution of $\rho_t=\Delta\rho+\operatorname{div}(\rho\nabla V)$ (1998). So this equation is the gradient flow of $E$ in $W_2$; geodesic $\kappa$-convexity of $E$ gives contraction $W_2(\rho_t,\sigma_t)\le e^{-\kappa t}W_2(\rho_0,\sigma_0)$.
needs: wasserstein-distance fokker-planck-equation
Curvature-dimension condition | def | gromov-hausdorff-distance
A metric measure space $(X,d,m)$ satisfies $CD(K,\infty)$ if any two measures of finite entropy with finite second moments are joined by a $W_2$-geodesic along which $\mathrm{Ent}_m(\rho m)=\int\rho\log\rho\,dm$ is $K$-convex; $CD(K,N)$ is a refinement for finite $N$ (Lott–Villani, Sturm). A complete Riemannian manifold satisfies $CD(K,N)$ iff $\operatorname{Ric}\ge K$ and $\dim\le N$. The conditions are stable under measured Gromov–Hausdorff convergence.
needs: displacement-interpolation ricci-curvature
Regularity of optimal transport maps | thm | elliptic-pde
Let $\mu,\nu$ have densities bounded above and below by positive constants on bounded open sets $\Omega,\Omega'\subset\mathbb R^n$, $\Omega'$ convex. The optimal map for $|x-y|^2$ is locally $C^{0,\alpha}$ in $\Omega$, and $C^{k+1,\alpha}$ if the densities are $C^{k,\alpha}$ (Caffarelli). If $\Omega'$ is not convex the map may be discontinuous. For other costs a fourth-order condition on $c$ is needed (Ma–Trudinger–Wang, Loeper).
needs: breniers-theorem monge-ampere-equation

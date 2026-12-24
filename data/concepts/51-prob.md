## probability-theory
Variance and covariance | def | hilbert-space
$\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$ for square integrable variables, $\operatorname{Var}(X)=\operatorname{Cov}(X,X)$. The covariance matrix of a random vector is positive semidefinite. Independent variables are uncorrelated, but not conversely: take $X\sim N(0,1)$ and $Y=X^2$. Variances of uncorrelated variables add, and $P(|X-E[X]|\ge t)\le\operatorname{Var}(X)/t^2$ (Chebyshev).
needs: probability-space lp-space
lean: ProbabilityTheory.variance, ProbabilityTheory.covariance
Convergence in probability | def | convergence-in-distribution
$X_n\to X$ in probability if $P(|X_n-X|>\varepsilon)\to0$ for every $\varepsilon>0$. It follows from almost sure convergence and from convergence in $L^p$, and implies convergence in distribution. Conversely some subsequence converges almost surely. The indicators of $[k2^{-m},(k+1)2^{-m}]$, $0\le k<2^m$, enumerated in order, converge to 0 in probability on $[0,1]$ but at no point.
needs: probability-space
lean: MeasureTheory.TendstoInMeasure
Markov kernel | def | markov-chains bayesian-statistics
A map $\kappa(x,A)$ that is a probability measure in $A$ for each $x$ and measurable in $x$ for each measurable $A$. Kernels compose by $(\kappa\lambda)(x,A)=\int\kappa(x,dy)\lambda(y,A)$. For random variables $X,Y$ with values in Borel spaces there is a kernel with $P(Y\in A\mid X)=\kappa(X,A)$ almost surely, the regular conditional distribution, unique for almost all $x$ under the law of $X$.
needs: probability-space conditional-expectation
lean: ProbabilityTheory.Kernel, ProbabilityTheory.IsMarkovKernel, ProbabilityTheory.condDistrib
Kolmogorov's extension theorem | thm | stochastic-processes
Given Polish spaces $E_t$, $t\in T$, and probability measures $P_J$ on $\prod_{t\in J}E_t$ for finite $J\subseteq T$ that are compatible with projections, there is a unique probability measure on $\prod_{t\in T}E_t$ with the product $\sigma$-algebra having marginals $P_J$. So a process exists for each consistent family of finite-dimensional distributions; path regularity needs a separate argument.
needs: probability-space polish-space sigma-algebra
lean: MeasureTheory.isProjectiveLimit_projectiveLimit, MeasureTheory.projectiveLimit
Multivariate normal distribution | def | gaussian-free-field
A random vector $X$ in $\mathbb R^d$ is normal if every linear combination $\langle a,X\rangle$ is normal or constant. The law $N(\mu,\Sigma)$ is determined by mean and covariance matrix: $E[e^{i\langle t,X\rangle}]=e^{i\langle t,\mu\rangle-\frac12\langle t,\Sigma t\rangle}$. Uncorrelated components of $X$ are independent. Conditioned on some components the others are normal, with mean affine in the given values and a covariance not depending on them.
needs: normal-distribution variance-and-covariance characteristic-function
lean: ProbabilityTheory.multivariateGaussian, ProbabilityTheory.IsGaussian

## stochastic-processes
Filtered probability space | def | mathematical-finance
A probability space with an increasing family of $\sigma$-algebras $(\mathcal F_t)$, the filtration. A process is adapted if $X_t$ is $\mathcal F_t$-measurable for each $t$. In discrete time it is predictable if $X_{n+1}$ is $\mathcal F_n$-measurable. In continuous time the usual conditions are that $\mathcal F_0$ contains all null sets and $\mathcal F_t=\bigcap_{s>t}\mathcal F_s$.
needs: probability-space sigma-algebra
lean: MeasureTheory.Filtration, MeasureTheory.Adapted
Uniform integrability | def | functional-analysis
A family $(X_i)$ with $\sup_iE[|X_i|1_{|X_i|>K}]\to0$ as $K\to\infty$. If $X_n\to X$ in probability, then $X_n\to X$ in $L^1$ iff $(X_n)$ is uniformly integrable (Vitali). Boundedness in $L^p$, $p>1$, suffices. A martingale is uniformly integrable iff $X_n=E[X\mid\mathcal F_n]$ for some integrable $X$.
needs: convergence-in-probability lp-space
lean: MeasureTheory.UniformIntegrable, MeasureTheory.uniformIntegrable_iff
Doob–Meyer decomposition | thm | stochastic-calculus
A submartingale satisfies $E[X_t\mid\mathcal F_s]\ge X_s$. In discrete time $X=M+A$ uniquely with $M$ a martingale and $A$ predictable, increasing, $A_0=0$ (Doob). In continuous time, under the usual conditions, the same holds for right-continuous submartingales for which $\{X_\tau:\tau\text{ a finite stopping time}\}$ is uniformly integrable (Meyer).
needs: martingale filtered-probability-space stopping-time uniform-integrability
Gaussian process | def | reproducing-kernel-hilbert-space
A process $(X_t)_{t\in T}$ all of whose finite-dimensional distributions are normal. Its law is determined by the mean $m(t)$ and the covariance $K(s,t)$, and every positive semidefinite $K$ occurs. Brownian motion has $K(s,t)=\min(s,t)$. As a prior for an unknown function it gives a normal posterior after observations with normal noise.
needs: multivariate-normal-distribution kolmogorovs-extension-theorem
lean: ProbabilityTheory.IsGaussianProcess
Kolmogorov's continuity criterion | thm | gaussian-free-field
Let $(X_t)$, $t\in[0,1]^d$, take values in a complete metric space with $E[d(X_s,X_t)^\alpha]\le C|s-t|^{d+\beta}$, $\alpha,\beta>0$. Then $X$ has a modification whose paths are Hölder continuous of each exponent below $\beta/\alpha$. For Brownian motion $E|B_t-B_s|^{2k}=c_k|t-s|^k$ gives all exponents below $\frac12$. The Poisson process, with $E|N_t-N_s|\sim\lambda|t-s|$, shows that $\beta=0$ does not suffice.
needs: probability-space metric-space
Markov process | def | markov-chains
A process with $P(X_{t}\in A\mid\mathcal F_s)=p_{t-s}(X_s,A)$ for $s\le t$, where the kernels satisfy $p_{s+t}=p_sp_t$ (Chapman–Kolmogorov). Then $T_tf(x)=\int f(y)p_t(x,dy)$ is a semigroup of positive operators with $T_t1=1$. Together with the initial law it determines the law of the process. The generator is $Lf=\lim_{t\to0}(T_tf-f)/t$.
needs: markov-kernel filtered-probability-space
Feller process | def | levy-processes interacting-particles
A Markov process on a locally compact space with countable base whose semigroup maps $C_0(E)$ into itself and is strongly continuous there. It has a version with right-continuous paths with left limits and then the strong Markov property. The generators are characterised by the Hille–Yosida theorem together with the positive maximum principle. Lévy processes are examples.
needs: markov-process one-parameter-semigroup
Point process | def | queueing-theory
A random locally finite set of points, possibly with multiplicity, viewed as a random counting measure $N$. The correlation functions $\rho_k$ describe factorial moments: $E[N(A_1)\cdots N(A_k)]=\int_{A_1\times\dots\times A_k}\rho_k$ for disjoint $A_i$. The law of a simple point process on a Polish space is determined by the probabilities $P(N(A)=0)$ for bounded Borel sets $A$ (Rényi).
needs: probability-space
Doob's martingale convergence theorem | thm | conditional-expectation
A submartingale with $\sup_nE[X_n^+]<\infty$ converges almost surely to an integrable limit; in particular every nonnegative supermartingale converges. The proof bounds the expected number of upcrossings of each interval. A martingale converges in $L^1$ iff it is uniformly integrable. For $X\in L^1$, $E[X\mid\mathcal F_n]\to E[X\mid\mathcal F_\infty]$ almost surely and in $L^1$ (Lévy). The critical Galton–Watson process converges to 0 but not in $L^1$.
needs: martingale uniform-integrability filtered-probability-space
lean: MeasureTheory.Submartingale.ae_tendsto_limitProcess
Optional stopping theorem | thm | optimal-stopping
If $X$ is a martingale and $\sigma\le\tau$ are bounded stopping times, then $E[X_\tau\mid\mathcal F_\sigma]=X_\sigma$. For unbounded finite $\tau$ it remains true if $X$ is uniformly integrable, or in discrete time if $E[\tau]<\infty$ and $|X_{n+1}-X_n|\le c$. An adapted integrable process is a martingale iff $E[X_\tau]=E[X_0]$ for all bounded $\tau$. A symmetric random walk from $k$ leaves $(0,n)$ at $n$ with probability $k/n$.
needs: martingale stopping-time
lean: MeasureTheory.Martingale.stoppedValue_ae_eq_condExp_of_le

## brownian-motion
Wiener measure | def | functional-analysis
The law of Brownian motion on $C[0,\infty)$, the unique Borel probability measure for which the coordinate process has $B_0=0$ and independent increments $B_t-B_s\sim N(0,t-s)$ (Wiener 1923). It exists by Kolmogorov's extension and continuity theorems, or as an almost surely uniformly convergent series $\sum_n\xi_ne_n(t)$ with independent normal $\xi_n$ and $e_n$ the integrals of the Haar basis (Lévy, Ciesielski).
needs: gaussian-process kolmogorovs-continuity-criterion
lean: ProbabilityTheory.IsBrownianReal
Strong Markov property | thm | markov-chains
For a stopping time $\tau$, on $\{\tau<\infty\}$ the process $(B_{\tau+t}-B_\tau)_{t\ge0}$ is a Brownian motion independent of $\mathcal F_\tau$. The analogue holds for Feller processes with right-continuous paths and for discrete Markov chains. It fails at random times that are not stopping times, such as the last zero of $B$ before time 1.
needs: stopping-time markov-process
Reflection principle for Brownian motion | thm | enumerative-combinatorics
If $\tau$ is the first time that $B=a>0$, then the path reflected at $a$ after $\tau$ is again a Brownian motion. Hence $P(\max_{s\le t}B_s\ge a)=2P(B_t\ge a)$, and $\tau$ has density $\frac{a}{\sqrt{2\pi t^3}}e^{-a^2/2t}$, with infinite mean. For simple random walks the same argument counts paths and proves the ballot theorem.
needs: strong-markov-property
Law of the iterated logarithm | thm | law-of-large-numbers
$\limsup_{t\to\infty}\frac{B_t}{\sqrt{2t\log\log t}}=1$ almost surely, and by inversion $\limsup_{t\to0}\frac{B_t}{\sqrt{2t\log\log(1/t)}}=1$ (Khinchin). For sums $S_n$ of i.i.d. centred variables of variance 1, $\limsup\frac{S_n}{\sqrt{2n\log\log n}}=1$ almost surely (Hartman–Wintner). In probability, however, the quotient tends to 0.
needs: borel-cantelli-lemma normal-distribution
Brownian bridge | def | empirical-processes
Brownian motion on $[0,1]$ conditioned on $B_1=0$: the centred Gaussian process with covariance $s(1-t)$ for $s\le t$. It is realised as $B_t-tB_1$, which is independent of $B_1$. $P(\max|b|>x)=2\sum_{k\ge1}(-1)^{k+1}e^{-2k^2x^2}$ is the limit law in the Kolmogorov–Smirnov test.
needs: gaussian-process
Brownian excursion | def | continuum-random-tree
The normalised excursion is the Brownian bridge conditioned to be positive on $(0,1)$; it is a three-dimensional Bessel bridge from 0 to 0. Exchanging the two parts of a bridge at its minimum gives an excursion (Vervaat). The excursions of $B$ away from 0, indexed by the local time at 0, form a Poisson point process (Itô).
needs: brownian-bridge poisson-process local-time
Bessel process | def | sle
For $\delta\ge1$ the nonnegative process with $dX=dB+\frac{\delta-1}{2X}dt$, for $\delta=1$ to be read as $|B|$; for integers $\delta$ it is the norm of a $\delta$-dimensional Brownian motion. Its square solves $dZ=2\sqrt Z\,dB+\delta\,dt$, which defines it for all $\delta\ge0$. Started away from 0 it reaches 0 iff $\delta<2$. For $\delta=3$ it is Brownian motion conditioned to stay positive.
needs: stochastic-differential-equation
Lévy's characterisation of Brownian motion | thm | stochastic-calculus
A continuous local martingale with $M_0=0$ and $\langle M\rangle_t=t$ is a Brownian motion; in $\mathbb R^d$ the condition is $\langle M^i,M^j\rangle_t=\delta_{ij}t$. A continuous local martingale with $\langle M\rangle_\infty=\infty$ is a Brownian motion run at time $\langle M\rangle_t$ (Dambis, Dubins–Schwarz). Continuity is needed: $N_t-t$ for a Poisson process of rate 1 has predictable bracket $t$.
needs: local-martingale quadratic-variation
Conformal invariance of planar Brownian motion | thm | complex-analysis
If $f$ is holomorphic and not constant on $D\subseteq\mathbb C$, then $f(B_t)$, up to the exit time of $D$, is a planar Brownian motion run with the clock $\int_0^t|f'(B_s)|^2ds$ (Lévy). Hence harmonic measure is conformally invariant. The proof is Itô's formula with the Cauchy–Riemann equations.
needs: itos-formula holomorphic-function levys-characterisation-of-brownian-motion
Fractional Brownian motion | def | rough-paths
The centred Gaussian process with covariance $\frac12(s^{2H}+t^{2H}-|t-s|^{2H})$, Hurst parameter $H\in(0,1)$. Up to a constant factor it is the only Gaussian process with stationary increments and $X_{ct}\sim c^HX_t$. Paths are Hölder continuous of each exponent below $H$. For $H\ne\frac12$ it is not a semimartingale and increments are correlated, positively for $H>\frac12$.
needs: gaussian-process

## markov-chains
Transition matrix | def | linear-algebra
A matrix with $P(x,y)\ge0$ and $\sum_yP(x,y)=1$, where $P(x,y)$ is the probability of a step from $x$ to $y$. The $n$-step probabilities are the entries of $P^n$. The chain is irreducible if for all $x,y$ some $P^n(x,y)>0$, and aperiodic if moreover $\gcd\{n\ge1:P^n(x,x)>0\}=1$. The lazy chain $\frac12(I+P)$ is always aperiodic.
needs: probability-space
lean: Matrix.rowStochastic, Matrix.IsIrreducible
Recurrent state | def | recurrence-and-transience
A state $x$ with $P_x(\tau_x^+<\infty)=1$, $\tau_x^+$ the first return time; otherwise it is transient. It is recurrent iff $\sum_nP^n(x,x)=\infty$. It is positive recurrent if moreover $E_x[\tau_x^+]<\infty$. In an irreducible chain all states are of the same type, positive recurrent if the state space is finite. Simple random walk on $\mathbb Z$ is recurrent but not positive recurrent.
needs: transition-matrix
Convergence theorem for Markov chains | thm | ergodic-theory
For an irreducible, aperiodic, positive recurrent chain with stationary law $\pi$, $\|P^n(x,\cdot)-\pi\|_{TV}\to0$ for each $x$, exponentially fast and uniformly if the state space is finite. Without aperiodicity $\frac1n\sum_{k<n}f(X_k)\to\int f\,d\pi$ still holds almost surely for $f\in L^1(\pi)$. The usual proof couples the chain with a stationary copy.
needs: transition-matrix stationary-distribution recurrent-state coupling
Spectral gap of a Markov chain | def | spectral-graph-theory
If $P$ is reversible with respect to $\pi$, it is self-adjoint on $L^2(\pi)$ with eigenvalues $1=\lambda_1\ge\lambda_2\ge\dots\ge-1$, and $\gamma=1-\lambda_2$. With $\mathcal E(f,f)=\frac12\sum_{x,y}\pi(x)P(x,y)(f(x)-f(y))^2$ one has $\gamma=\min\mathcal E(f,f)/\operatorname{Var}_\pi(f)$. For lazy chains $\operatorname{Var}_\pi(P^nf)\le(1-\gamma)^{2n}\operatorname{Var}_\pi(f)$.
needs: stationary-distribution spectral-theorem variance-and-covariance
Conductance of a Markov chain | def | randomized-algorithms
$\Phi=\min_{0<\pi(S)\le1/2}\frac{\sum_{x\in S,y\notin S}\pi(x)P(x,y)}{\pi(S)}$, the probability of leaving the worst set in one step from stationarity. For reversible chains $\Phi^2/2\le\gamma\le2\Phi$ (Jerrum–Sinclair, Lawler–Sokal), a form of Cheeger's inequality. Two cliques of size $n$ joined by an edge have $\Phi$ of order $n^{-2}$.
needs: spectral-gap-of-a-markov-chain
Cutoff phenomenon | def | random-walks-groups
A sequence of chains has cutoff if $t^{(n)}_{mix}(\varepsilon)/t^{(n)}_{mix}(1-\varepsilon)\to1$ for each $\varepsilon\in(0,\frac12)$: the distance to stationarity drops from near 1 to near 0 in a time short compared with the mixing time. Random transpositions of $n$ cards have it at $\frac12n\log n$ (Diaconis–Shahshahani). For reversible chains it requires $\gamma\,t_{mix}\to\infty$, which is not sufficient. Random walk on the $n$-cycle has none.
needs: mixing-time
Gibbs sampler | algo | statistical-mechanics bayesian-statistics
To sample from $\pi$ on $S^V$, choose a coordinate and resample it from its conditional law under $\pi$ given the others. The chain is reversible for $\pi$. For spin systems it is called Glauber dynamics. For the Ising model on an $L\times L$ box with free boundary the mixing time is polynomial in $L$ for $\beta\le\beta_c$ and exponential in $L$ for $\beta>\beta_c$ (Martinelli, Lubetzky–Sly).
needs: stationary-distribution conditional-expectation
Random walk on a network | def | graph-theory potential-theory
On a graph with edge conductances $c(x,y)>0$ and finite $c(x)=\sum_yc(x,y)$, step from $x$ to $y$ with probability $c(x,y)/c(x)$. Every reversible chain is of this form. Hitting probabilities are voltages of an electrical network. The walk is recurrent iff the effective resistance to infinity is infinite; hence a connected subgraph of a recurrent graph is recurrent (Rayleigh monotonicity).
needs: transition-matrix recurrent-state graph
Continuous-time Markov chain | def | queueing-theory
A Markov process on a countable set given by rates $q(x,y)\ge0$, $x\ne y$. It waits in $x$ for an exponential time of rate $q(x)=\sum_yq(x,y)$, then jumps to $y$ with probability $q(x,y)/q(x)$. With $Q(x,x)=-q(x)$ and bounded rates $P_t=e^{tQ}$. With unbounded rates there may be infinitely many jumps in finite time, e.g. for $q(n,n+1)=n^2$.
needs: transition-matrix markov-process matrix-exponential
Diaconis–Shahshahani theorem | thm | random-walks-groups cutoff-phenomenon
Exchange two cards at positions chosen independently and uniformly. For $n$ cards the total variation distance to uniform after $\frac12n\log n+cn$ steps is at most $Ce^{-2c}$ for $c>0$, $C$ universal, and is close to 1 if $c$ is very negative and $n$ large (1981). The proof uses the upper bound lemma $4\|\mu^{*k}-U\|_{TV}^2\le\sum_{\rho\ne1}d_\rho\operatorname{tr}(\hat\mu(\rho)^k(\hat\mu(\rho)^k)^*)$ over irreducible representations.
needs: mixing-time symmetric-group character

## stochastic-calculus
Local martingale | def |
An adapted process $M$ with stopping times $\tau_n\uparrow\infty$ such that each stopped process $M_{t\wedge\tau_n}-M_0$ is a martingale. A nonnegative one with $E[M_0]<\infty$ is a supermartingale. It is a martingale if $E[\sup_{s\le t}|M_s|]<\infty$ for each $t$. For Brownian motion in $\mathbb R^3$ started at $x\ne0$, $1/|B_t|$ is a local martingale bounded in $L^2$ but not a martingale.
needs: martingale stopping-time filtered-probability-space
Quadratic variation | def | brownian-motion
For a continuous local martingale $M$ the limit in probability $\langle M\rangle_t=\lim\sum_i(M_{t_{i+1}}-M_{t_i})^2$ over partitions of $[0,t]$ with mesh tending to 0. It is the unique continuous increasing process with $\langle M\rangle_0=0$ such that $M^2-\langle M\rangle$ is a local martingale. $\langle B\rangle_t=t$, and $\langle M\rangle=0$ iff $M$ is constant. By polarisation $\langle M,N\rangle=\frac14(\langle M+N\rangle-\langle M-N\rangle)$.
needs: local-martingale convergence-in-probability
Itô integral | def | functional-analysis
$\int_0^TH\,dB=\sum_iH_i(B_{t_{i+1}}-B_{t_i})$ for step processes with $H_i$ bounded and $\mathcal F_{t_i}$-measurable. By the isometry $E[(\int_0^TH\,dB)^2]=E[\int_0^TH_t^2dt]$ it extends to progressively measurable $H$ with finite right-hand side, and then $t\mapsto\int_0^tH\,dB$ is a continuous martingale. If only $\int_0^TH_t^2dt<\infty$ almost surely, one obtains a local martingale.
needs: wiener-measure filtered-probability-space hilbert-space local-martingale
Semimartingale | def | mathematical-finance
A process $X=M+A$ with $M$ a local martingale and $A$ adapted of finite variation, both right-continuous with left limits. For continuous $X$ both can be taken continuous and are then unique up to $M_0$. These are exactly the adapted processes with such paths for which $H\mapsto\int H\,dX$ on simple predictable processes is continuous from uniform convergence to convergence in probability (Bichteler–Dellacherie).
needs: local-martingale filtered-probability-space convergence-in-probability
Stratonovich integral | def | rough-paths
$\int Y\circ dX=\int Y\,dX+\frac12\langle Y,X\rangle$ for continuous semimartingales, the limit of sums with $\frac12(Y_{t_i}+Y_{t_{i+1}})$ in place of $Y_{t_i}$. It satisfies the ordinary chain rule $df(X)=f'(X)\circ dX$, so it is suited to manifolds, but it is not a local martingale for $X=B$ in general. Solutions of equations driven by piecewise linear approximations of $B$ converge to the Stratonovich solution (Wong–Zakai).
needs: ito-integral semimartingale quadratic-variation
Strong solution of a stochastic differential equation | def |
A process adapted to the completed filtration of the given Brownian motion $B$ that satisfies $X_t=x+\int_0^tb(X)ds+\int_0^t\sigma(X)dB$. For a weak solution $B$ and the probability space are part of the solution. If $b,\sigma$ are Lipschitz, a strong solution exists and any two solutions agree almost surely (Itô). Tanaka's equation $dX=\operatorname{sgn}(X)dB$ has weak solutions, unique in law, but no strong one.
needs: stochastic-differential-equation ito-integral
Yamada–Watanabe theorem | thm |
If a stochastic differential equation has a weak solution for every initial law, and any two solutions on the same space with the same $B$ and $X_0$ agree almost surely, then it has a strong solution, and solutions are unique in law. In dimension one such pathwise uniqueness holds if $b$ is Lipschitz and $\sigma$ is Hölder continuous of exponent $\frac12$, e.g. for $dX=\sqrt{|X|}\,dB$.
needs: strong-solution-of-a-stochastic-differential-equation
Diffusion process | def | parabolic-pde
A strong Markov process with continuous paths whose generator is $L=\frac12\sum a_{ij}(x)\partial_{ij}+\sum b_i(x)\partial_i$ on $C_c^\infty$, $a=\sigma\sigma^T$; for Lipschitz $b,\sigma$ it is the solution of $dX=b\,dt+\sigma\,dB$. $u(t,x)=E_x[f(X_t)]$ solves $u_t=Lu$, and densities solve $p_t=L^*p$. A density $e^{-V}$ is reversible for $dX=-\frac12\nabla V\,dt+dB$.
needs: stochastic-differential-equation markov-process strong-markov-property
Martingale problem | def | interacting-particles
To find a law on $C([0,\infty),\mathbb R^d)$ with $X_0=x$ such that $f(X_t)-\int_0^tLf(X_s)ds$ is a martingale for every $f\in C_c^\infty$. For $L=\frac12\sum(\sigma\sigma^T)_{ij}\partial_{ij}+\sum b_i\partial_i$ with locally bounded coefficients solutions correspond to weak solutions of the stochastic differential equation. If there is exactly one for each $x$, they form a strong Markov process (Stroock–Varadhan).
needs: martingale stochastic-differential-equation diffusion-process
Martingale representation theorem | thm | malliavin-calculus mathematical-finance
Let $(\mathcal F_t)$ be the completed filtration of a Brownian motion $B$. Each $F\in L^2(\mathcal F_T)$ is $F=E[F]+\int_0^TH\,dB$ for a unique predictable $H$ with $E\int_0^TH_t^2dt<\infty$. Hence every local martingale for $(\mathcal F_t)$ has a continuous version and is a stochastic integral. In the Black–Scholes model $H$ gives the hedging strategy.
needs: ito-integral local-martingale
Burkholder–Davis–Gundy inequalities | thm | harmonic-analysis
For each $p\in(0,\infty)$ there are constants $c_p,C_p>0$ with $c_pE[\langle M\rangle_T^{p/2}]\le E[\sup_{t\le T}|M_t|^p]\le C_pE[\langle M\rangle_T^{p/2}]$ for all continuous local martingales with $M_0=0$ and all stopping times $T$. For $p\ge1$ they hold for all local martingales with the sum of squared increments in place of $\langle M\rangle$.
needs: quadratic-variation stopping-time
Backward stochastic differential equation | def | stochastic-control parabolic-pde
$Y_t=\xi+\int_t^Tf(s,Y_s,Z_s)ds-\int_t^TZ_sdB_s$ with prescribed terminal value $\xi\in L^2(\mathcal F_T)$. There is a unique adapted square integrable pair $(Y,Z)$ if $f$ is Lipschitz in $(y,z)$ and $f(\cdot,0,0)$ is square integrable (Pardoux–Peng 1990). If $\xi=g(X_T)$ and $f$ depends on $\omega$ only through a diffusion $X_s$, then $Y_t=u(t,X_t)$ with $u$ a solution of a semilinear parabolic equation.
needs: martingale-representation-theorem diffusion-process

## malliavin-calculus
Isonormal Gaussian process | def | gaussian-free-field
A family $(W(h))_{h\in H}$ of centred, jointly normal variables indexed by a real separable Hilbert space with $E[W(h)W(g)]=\langle h,g\rangle$. For $H=L^2[0,T]$ it is $W(h)=\int h\,dB$ with $B_t=W(1_{[0,t]})$. It has no version that is almost surely a continuous linear functional on $H$ if $\dim H=\infty$.
needs: gaussian-process hilbert-space
Cameron–Martin space | def | reproducing-kernel-hilbert-space
For Wiener measure on $[0,T]$, the Hilbert space of absolutely continuous $h$ with $h(0)=0$ and $\|h\|^2=\int_0^T|h'|^2dt<\infty$. For a centred Gaussian measure $\mu$ on a separable Banach space $E$ it consists of the elements $\int x\,\ell(x)\mu(dx)$ with $\ell$ in the $L^2(\mu)$-closure of $E^*$, normed by $\|\ell\|_{L^2}$. It determines $\mu$, and has measure zero if it is infinite-dimensional.
needs: wiener-measure hilbert-space
Cameron–Martin theorem | thm | girsanovs-theorem
For Wiener measure $\mu$ and its Cameron–Martin space $H$, the translate of $\mu$ by $h$ is equivalent to $\mu$ if $h\in H$, with density $\exp\left(\int_0^Th'dB-\frac12\int_0^T|h'|^2dt\right)$, and mutually singular to $\mu$ if $h\notin H$. The same dichotomy holds for every Gaussian measure. Integration by parts on Wiener space is the derivative of this formula in $h$.
needs: cameron-martin-space ito-integral radon-nikodym-theorem
Wiener chaos | def | free-field
Let $He_n$ be the Hermite polynomials for the standard normal law. The $n$-th chaos $\mathcal H_n$ is the closed span in $L^2$ of $He_n(W(h))$, $\|h\|=1$. If $\mathcal G$ is generated by $W$, then $L^2(\mathcal G)=\bigoplus_{n\ge0}\mathcal H_n$ (Wiener, Itô). For Brownian motion $\mathcal H_n$ consists of the iterated integrals $\int_{t_1<\dots<t_n}f\,dB_{t_1}\cdots dB_{t_n}$ with $f\in L^2$.
needs: isonormal-gaussian-process hermite-polynomials ito-integral
Malliavin derivative | def | functional-analysis
For $F=f(W(h_1),\dots,W(h_n))$ with $f$ smooth of polynomial growth, $DF=\sum_i\partial_if(W(h_1),\dots,W(h_n))h_i$, a random element of $H$. The operator is closable; the domain of its closure in $L^2$ is $\mathbb D^{1,2}=\{F:\sum_nn\|J_nF\|^2<\infty\}$, $J_n$ the projection to the $n$-th chaos. For $H=L^2[0,T]$, $D_tB_s=1_{t\le s}$.
needs: isonormal-gaussian-process wiener-chaos unbounded-operator
Skorokhod integral | def |
The adjoint $\delta$ of the Malliavin derivative, also called the divergence: $E[F\delta(u)]=E[\langle DF,u\rangle]$ for $F\in\mathbb D^{1,2}$. On square integrable adapted processes it is the Itô integral (Gaveau–Trauber), but it is defined for some non-adapted $u$. $\delta(Fh)=FW(h)-\langle DF,h\rangle$. The operator $\delta D$ acts on the $n$-th chaos as multiplication by $n$; its negative generates the Ornstein–Uhlenbeck semigroup.
needs: malliavin-derivative ito-integral
Clark–Ocone formula | thm | mathematical-finance
For $F\in\mathbb D^{1,2}$ on the Wiener space of Brownian motion, $F=E[F]+\int_0^TE[D_tF\mid\mathcal F_t]dB_t$. It makes the integrand in the martingale representation theorem explicit. Since $\operatorname{Var}F=E\int_0^TE[D_tF\mid\mathcal F_t]^2dt$, it implies the Poincaré inequality $\operatorname{Var}F\le E\|DF\|^2$.
needs: malliavin-derivative martingale-representation-theorem
Malliavin matrix | def | stochastic-differential-equation
$\gamma_{ij}=\langle DF_i,DF_j\rangle_H$ for $F=(F_1,\dots,F_d)$ with $F_i\in\mathbb D^{1,2}$. If it is invertible almost surely, the law of $F$ has a density (Bouleau–Hirsch). If $F$ has Malliavin derivatives of all orders in all $L^p$ and $(\det\gamma)^{-1}\in L^p$ for all $p<\infty$, the density is smooth. The proof integrates by parts to bound $|E[\partial^\alpha\varphi(F)]|\le C_\alpha\|\varphi\|_\infty$.
needs: malliavin-derivative skorokhod-integral
Hörmander's condition | thm | sub-riemannian-geometry pde
Let $X$ solve $dX=V_0dt+\sum_{i=1}^kV_i\circ dB^i$ with smooth vector fields having bounded derivatives. If $V_1,\dots,V_k$ and the iterated brackets of $V_0,\dots,V_k$, except $V_0$ itself, span $\mathbb R^d$ at $X_0$, then $X_t$ has a smooth density for $t>0$ (Hörmander 1967; probabilistic proof by Malliavin). It holds for $dx=dB$, $dy=x\,dt$, where the noise acts in one direction only.
needs: malliavin-matrix stratonovich-integral lie-derivative
Nelson's hypercontractivity theorem | thm | logarithmic-sobolev-inequality hypercontractivity
Let $P_tF=\sum_ne^{-nt}J_nF$ be the Ornstein–Uhlenbeck semigroup, $J_n$ the projection to the $n$-th chaos. For $1<p\le q<\infty$, $\|P_tF\|_q\le\|F\|_p$ holds for all $F$ iff $e^{2t}\ge\frac{q-1}{p-1}$. Hence $\|F\|_q\le(q-1)^{n/2}\|F\|_2$ for $F$ in the $n$-th chaos and $q\ge2$, so all $L^p$ norms, $1\le p<\infty$, are equivalent there.
needs: wiener-chaos lp-space
Fourth moment theorem | thm | steins-method
Let $F_n$ lie in a fixed Wiener chaos of order $q\ge2$ with $E[F_n^2]=1$. Then $F_n\to N(0,1)$ in law iff $E[F_n^4]\to3$, iff $\|DF_n\|^2\to q$ in $L^2$ (Nualart–Peccati, Nualart–Ortiz-Latorre). Combined with Stein's method one obtains $d_{TV}(F,N(0,1))\le2\sqrt{\frac{q-1}{3q}(E[F^4]-3)}$ (Nourdin–Peccati).
needs: wiener-chaos convergence-in-distribution malliavin-derivative

## levy-processes
Infinitely divisible distribution | def | stable-distribution
A law $\mu$ on $\mathbb R^d$ that is for each $n$ the law of a sum of $n$ i.i.d. variables. These are exactly the laws of $X_1$ for Lévy processes $X$, and the possible limits in law of row sums of arrays with i.i.d. entries in each row. Normal, Poisson, gamma and stable laws are infinitely divisible; a law with bounded support is so only if it is a point mass.
needs: convolution convergence-in-distribution independence
Compound Poisson process | def | queueing-theory
$X_t=\sum_{i=1}^{N_t}Y_i$ with $N$ a Poisson process of rate $\lambda$ and $Y_i$ i.i.d. of law $\mu$, independent of $N$. $E[e^{i\theta X_t}]=\exp\left(t\lambda\int(e^{i\theta y}-1)\mu(dy)\right)$. These are the Lévy processes with piecewise constant paths. In the Cramér–Lundberg model of ruin, claims form a compound Poisson process.
needs: poisson-process characteristic-function
Lévy–Khinchin formula | thm | bochners-theorem
A law on $\mathbb R$ is infinitely divisible iff its characteristic function is $\exp\left(ib\theta-\frac{\sigma^2\theta^2}2+\int(e^{i\theta x}-1-i\theta x1_{|x|<1})\nu(dx)\right)$, where $b\in\mathbb R$, $\sigma\ge0$ and $\nu$, the Lévy measure, satisfies $\nu(\{0\})=0$ and $\int\min(1,x^2)\nu(dx)<\infty$. The triple $(b,\sigma^2,\nu)$ is unique. For the associated process $\nu(A)$ is the expected number of jumps in $A$ per unit time.
needs: infinitely-divisible-distribution characteristic-function
Lévy–Itô decomposition | thm | semimartingale
A Lévy process with triple $(b,\sigma^2,\nu)$ is $X_t=bt+\sigma B_t+\sum_{s\le t}\Delta X_s1_{|\Delta X_s|\ge1}+M_t$ with independent summands. The jumps $(s,\Delta X_s)$ form a Poisson process with intensity $ds\,\nu(dx)$, and $M$ is the $L^2$ limit as $\varepsilon\to0$ of the sums of jumps of size in $[\varepsilon,1)$ minus their means. Paths have finite variation on bounded intervals iff $\sigma=0$ and $\int\min(1,|x|)\nu(dx)<\infty$.
needs: levy-khinchin-formula poisson-process compound-poisson-process
Subordinator | def | one-parameter-semigroup
A Lévy process with nondecreasing paths. $E[e^{-\lambda S_t}]=e^{-t\varphi(\lambda)}$ with $\varphi(\lambda)=d\lambda+\int_0^\infty(1-e^{-\lambda x})\nu(dx)$, $d\ge0$, $\int\min(1,x)\nu(dx)<\infty$. First passage times of Brownian motion form one with $\varphi(\lambda)=\sqrt{2\lambda}$. Running a Markov process at an independent time $S_t$ replaces its generator $L$ by $-\varphi(-L)$.
needs: levy-khinchin-formula
Stable process | def | harmonic-analysis
A Lévy process with $(X_{ct})_t\sim(c^{1/\alpha}X_t)_t$ for all $c>0$, $\alpha\in(0,2]$. The rotation invariant one on $\mathbb R^d$ has $E[e^{i\langle\theta,X_t\rangle}]=e^{-t|\theta|^\alpha}$ and generator $-(-\Delta)^{\alpha/2}$, for $\alpha<2$ with jump intensity $c_{d,\alpha}|x|^{-d-\alpha}dx$. For $\alpha<2$, $E|X_t|^p<\infty$ iff $p<\alpha$. It is the scaling limit of random walks with symmetric steps of tail $|x|^{-\alpha}$.
needs: stable-distribution levy-khinchin-formula
Continuous-state branching process | def | continuum-random-tree
A Markov process on $[0,\infty)$ whose value started from $x+y$ is distributed as the sum of independent copies from $x$ and $y$. $E_x[e^{-\lambda X_t}]=e^{-xu_t(\lambda)}$ with $\partial_tu=-\psi(u)$, $u_0=\lambda$, for a $\psi$ of Lévy–Khinchin form (Silverstein). These are the scaling limits of Galton–Watson processes (Lamperti). Feller's diffusion $dX=\sqrt X\,dB$ has $\psi(\lambda)=\frac12\lambda^2$.
needs: galton-watson-process markov-process levy-khinchin-formula
Kesten–Stigum theorem | thm |
For a Galton–Watson process with offspring law $p$ of mean $m\in(1,\infty)$ and $Z_0=1$, the martingale $Z_n/m^n$ converges almost surely to some $W$. The following are equivalent: $E[W]=1$; $P(W>0)$ is the survival probability; $\sum_kp_kk\log k<\infty$. Otherwise $W=0$ almost surely. Lyons, Pemantle and Peres gave a proof by comparing with a size-biased tree.
needs: galton-watson-process martingale
Aldous's theorem on conditioned Galton–Watson trees | thm | random-graphs
Let $T_n$ be a Galton–Watson tree with offspring law of mean 1 and variance $\sigma^2\in(0,\infty)$ conditioned to have $n$ vertices, for $n$ of positive probability. Then $T_n$ with distances multiplied by $\sigma/\sqrt n$ converges in law, in the Gromov–Hausdorff sense, to the tree coded by $2e$, $e$ the normalised Brownian excursion. The limit does not depend on the offspring law.
needs: galton-watson-process continuum-random-tree gromov-hausdorff-distance brownian-excursion

## large-deviations
Large deviation principle | def | probability-theory
Laws $\mu_n$ on a Polish space satisfy it with speed $a_n\to\infty$ and lower semicontinuous rate function $I\ge0$ if $\limsup\frac1{a_n}\log\mu_n(F)\le-\inf_FI$ for closed $F$ and $\liminf\frac1{a_n}\log\mu_n(G)\ge-\inf_GI$ for open $G$. $I$ is unique, and called good if the sets $\{I\le c\}$ are compact. If the upper bound is known only for compact sets, it extends to closed sets when $(\mu_n)$ is exponentially tight.
needs: probability-space polish-space
Cumulant generating function | def | exponential-family
$\Lambda(\theta)=\log E[e^{\theta X}]\in(-\infty,\infty]$. It is convex by Hölder's inequality and analytic in the interior of $\{\Lambda<\infty\}$; its derivatives at 0 are the cumulants, the first two being mean and variance. It is additive for independent sums. $P(X\ge x)\le e^{-\sup_{\theta\ge0}(\theta x-\Lambda(\theta))}$ for every $x$ (Chernoff). For $N(\mu,\sigma^2)$ it is $\mu\theta+\frac12\sigma^2\theta^2$.
needs: probability-space variance-and-covariance
lean: ProbabilityTheory.cgf
Exponential tilting | algo | exponential-family monte-carlo-integration
Replaces $P$ by $dP_\theta=e^{\theta X-\Lambda(\theta)}dP$, $\Lambda(\theta)=\log E[e^{\theta X}]$, under which $X$ has mean $\Lambda'(\theta)$. If $\Lambda'(\theta)=x$, the event that a mean of $n$ copies is near $x$ becomes typical, and its original probability is about $e^{-n(\theta x-\Lambda(\theta))}$. This proves the lower bound in Cramér's theorem and is used for importance sampling of rare events.
needs: cumulant-generating-function radon-nikodym-theorem
lean: MeasureTheory.Measure.tilted
Contraction principle | thm |
If $\mu_n$ satisfies a large deviation principle with good rate function $I$ and $f$ is continuous, the image laws satisfy one with the same speed and good rate function $J(y)=\inf\{I(x):f(x)=y\}$. Applied to the mean of a measure on a bounded interval it derives Cramér's theorem from Sanov's: $\Lambda^*(y)=\inf\{H(\nu\mid\mu):\int x\,d\nu=y\}$.
needs: large-deviation-principle
Varadhan's lemma | thm | statistical-mechanics
If the laws of $X_n$ satisfy a large deviation principle with speed $n$ and good rate function $I$, and $\varphi$ is continuous with $\limsup\frac1n\log E[e^{\gamma n\varphi(X_n)}]<\infty$ for some $\gamma>1$, then $\frac1n\log E[e^{n\varphi(X_n)}]\to\sup_x(\varphi(x)-I(x))$. This generalises Laplace's method. Conversely, for exponentially tight laws such limits for all bounded continuous $\varphi$ imply a large deviation principle (Bryc).
needs: large-deviation-principle
Gärtner–Ellis theorem | thm | convex-analysis
For random vectors $X_n$ in $\mathbb R^d$ let $\Lambda(\theta)=\lim\frac1n\log E[e^{n\langle\theta,X_n\rangle}]\in(-\infty,\infty]$ exist for all $\theta$ and be finite near 0. If $\Lambda$ is lower semicontinuous, differentiable in the interior of its domain, and $|\nabla\Lambda|\to\infty$ at the boundary points of the domain, then $X_n$ satisfies a large deviation principle with speed $n$ and rate $\Lambda^*$. No independence is required.
needs: large-deviation-principle cumulant-generating-function legendre-transform
Schilder's theorem | thm | malliavin-calculus
The laws of $\sqrt\varepsilon B$ on $C_0[0,1]$ satisfy a large deviation principle with speed $1/\varepsilon$ and good rate function $I(\varphi)=\frac12\int_0^1|\varphi'(t)|^2dt$, infinite unless $\varphi$ is absolutely continuous. Strassen's functional law of the iterated logarithm follows. For a centred Gaussian measure on a Banach space the rate is half the squared Cameron–Martin norm.
needs: large-deviation-principle wiener-measure
Freidlin–Wentzell theory | thm | dynamical-systems
Solutions of $dX=b(X)dt+\sqrt\varepsilon\,dB$, $b$ Lipschitz, satisfy on $C[0,T]$ a large deviation principle with rate $\frac12\int_0^T|\varphi'-b(\varphi)|^2dt$. Let $D$ be a bounded smooth domain attracted to a stable equilibrium $x_0\in D$, with $b$ pointing inwards on $\partial D$. The exit time satisfies $\varepsilon\log E[\tau]\to\min_{\partial D}V$, $V(y)$ the least cost of paths from $x_0$ to $y$; for $b=-\nabla U$ it is $2(U(y)-U(x_0))$ for $y$ near $x_0$.
needs: schilders-theorem stochastic-differential-equation contraction-principle
Donsker–Varadhan theory | thm | markov-chains schrodinger-operators
For an irreducible continuous-time Markov chain on a finite set the occupation measures $L_t=\frac1t\int_0^t\delta_{X_s}ds$ satisfy a large deviation principle with speed $t$ and rate $I(\mu)=\sup_{u>0}\left(-\int\frac{Lu}u\,d\mu\right)$, $L$ the generator. In the reversible case $I(\mu)=\mathcal E(\sqrt f,\sqrt f)$, $f=d\mu/d\pi$. The largest eigenvalue of $L+V$ is $\sup_\mu(\int V\,d\mu-I(\mu))$.
needs: large-deviation-principle continuous-time-markov-chain spectral-gap-of-a-markov-chain

## concentration-of-measure
Sub-Gaussian random variable | def | high-dimensional-statistics
$X$ with $E[e^{\lambda(X-E[X])}]\le e^{\sigma^2\lambda^2/2}$ for all $\lambda\in\mathbb R$. Then $P(|X-E[X]|\ge t)\le2e^{-t^2/2\sigma^2}$; conversely such a tail bound implies the first condition with another constant. A variable with values in $[a,b]$ satisfies it with $\sigma=\frac{b-a}2$ (Hoeffding's lemma). For independent summands the $\sigma^2$ add.
needs: cumulant-generating-function
lean: ProbabilityTheory.HasSubgaussianMGF, ProbabilityTheory.hasSubgaussianMGF_of_mem_Icc
Bernstein's inequality for sums of independent variables | thm | empirical-processes
For independent centred $X_i$ with $|X_i|\le M$ and $\sigma^2=\sum_iE[X_i^2]$, $P(\sum_iX_i\ge t)\le\exp\left(-\frac{t^2/2}{\sigma^2+Mt/3}\right)$. For $t\ll\sigma^2/M$ this is the normal tail with the true variance, which Hoeffding's inequality does not see; for larger $t$ the tail is exponential.
needs: cumulant-generating-function independence variance-and-covariance
Efron–Stein inequality | thm | boolean-functions
For independent $X_1,\dots,X_n$, square integrable $Z=f(X_1,\dots,X_n)$, and $Z_i'$ obtained by replacing $X_i$ by an independent copy, $\operatorname{Var}(Z)\le\frac12\sum_iE[(Z-Z_i')^2]$. Equality holds for sums. If changing the $i$-th coordinate changes $f$ by at most $c_i$, then $\operatorname{Var}(Z)\le\frac14\sum_ic_i^2$.
needs: variance-and-covariance independence conditional-expectation
Gaussian Poincaré inequality | thm | spectral-geometry
$\operatorname{Var}_\gamma(f)\le\int|\nabla f|^2d\gamma$ for the standard Gaussian measure $\gamma$ on $\mathbb R^n$ and $f\in C^1$ with square integrable gradient, with equality for affine $f$. It says that the Ornstein–Uhlenbeck generator has spectral gap 1. For $\mu=e^{-V}dx$ with $V$ strictly convex, $\operatorname{Var}_\mu(f)\le\int\langle(\nabla^2V)^{-1}\nabla f,\nabla f\rangle d\mu$ (Brascamp–Lieb).
needs: multivariate-normal-distribution variance-and-covariance
Gaussian isoperimetric inequality | thm | isoperimetric-inequality
Among Borel sets of given measure for the standard Gaussian $\gamma$ on $\mathbb R^n$ half-spaces have the smallest $t$-neighbourhoods: $\gamma(A_t)\ge\Phi(\Phi^{-1}(\gamma(A))+t)$ for $t\ge0$, $\Phi$ the normal distribution function (Borell, Sudakov–Tsirelson). In particular $\gamma(A)\ge\frac12$ implies $\gamma(A_t)\ge1-\frac12e^{-t^2/2}$. It follows from Lévy's inequality on spheres of growing dimension.
needs: multivariate-normal-distribution
Borell–TIS inequality | thm |
Let $(X_t)_{t\in T}$ be a centred Gaussian process on a countable set, almost surely bounded, and $\sigma^2=\sup_tE[X_t^2]$. Then $E[\sup_tX_t]<\infty$ and $P(|\sup_tX_t-E[\sup_tX_t]|\ge u)\le2e^{-u^2/2\sigma^2}$ (Borell; Tsirelson–Ibragimov–Sudakov). The bound depends on $T$ only through $\sigma$. For the largest eigenvalue of a GUE matrix it gives fluctuations of order at most 1.
needs: gaussian-isoperimetric-inequality gaussian-process
Talagrand's convex distance inequality | thm | randomized-algorithms
For $A\subseteq\prod_{i\le n}\Omega_i$ put $d_T(x,A)=\sup_{|\alpha|_2=1}\inf_{y\in A}\sum_{i:x_i\ne y_i}|\alpha_i|$. For independent $X_i$, $P(X\in A)\,P(d_T(X,A)\ge t)\le e^{-t^2/4}$. Hence a convex 1-Lipschitz function of independent $X_i\in[0,1]$ satisfies $P(|f(X)-m|\ge t)\le4e^{-t^2/4}$, $m$ a median. Without convexity this fails.
needs: independence
Transport–entropy inequality | def | sanovs-theorem
$W_p(\nu,\mu)\le\sqrt{2C\,H(\nu\mid\mu)}$ for all $\nu\ll\mu$, denoted $T_p(C)$. $T_1(C)$ holds iff $\int e^{\lambda(f-\int f\,d\mu)}d\mu\le e^{C\lambda^2/2}$ for all 1-Lipschitz $f$ and all $\lambda$ (Bobkov–Götze). $T_2(C)$ passes to products with the same $C$; the standard Gaussian satisfies $T_2(1)$ (Talagrand). A logarithmic Sobolev inequality implies $T_2$ (Otto–Villani).
needs: wasserstein-distance relative-entropy sub-gaussian-random-variable
Matrix Bernstein inequality | thm | random-matrix-theory randomized-algorithms
For independent centred self-adjoint $d\times d$ matrices $X_i$ with $\|X_i\|\le M$ and $\sigma^2=\|\sum_iE[X_i^2]\|$, $P(\lambda_{\max}(\sum_iX_i)\ge t)\le d\exp\left(-\frac{t^2/2}{\sigma^2+Mt/3}\right)$ (Tropp, after Ahlswede–Winter). The proof uses Lieb's concavity theorem. The factor $d$ is needed, as diagonal matrices show.
needs: bernsteins-inequality-for-sums-of-independent-variables spectral-theorem
Lévy's isoperimetric inequality | thm | dvoretzkys-theorem
Among closed subsets of the sphere $S^n$ of given measure the geodesic balls have the smallest $t$-neighbourhoods. For the normalised measure $\sigma$ it follows that $\sigma(A)\ge\frac12$ implies $\sigma(A_t)\ge1-e^{-(n-1)t^2/2}$, so a 1-Lipschitz function deviates from its median by more than $t$ with probability at most $2e^{-(n-1)t^2/2}$. Milman used this to prove Dvoretzky's theorem.
needs: probability-space isoperimetric-inequality

## random-matrix-theory
Empirical spectral distribution | def | convergence-in-distribution
$\mu_A=\frac1n\sum_i\delta_{\lambda_i(A)}$ for an $n\times n$ matrix with eigenvalues $\lambda_i$. For Hermitian $A$ its moments are $\int x^kd\mu_A=\frac1n\operatorname{tr}A^k$, the basis of the moment method. Changing $A$ by a matrix of rank $r$ changes its distribution function by at most $r/n$. For matrices that are not normal, traces do not control $\mu_A$ under small perturbations, and one uses $\log|\det(A-z)|$ instead.
needs: eigenvalue probability-space
Stieltjes transform | def | free-probability moment-problem
$m_\mu(z)=\int\frac{\mu(dx)}{x-z}$ for $\operatorname{Im}z>0$, with the opposite sign in part of the literature. It determines $\mu$: the measures $\frac1\pi\operatorname{Im}m_\mu(x+i\eta)dx$ tend weakly to $\mu$ as $\eta\to0$. For probability measures, pointwise convergence to $m_\mu$ with $\mu$ a probability measure is equivalent to weak convergence. For $\mu_A$ it is $\frac1n\operatorname{tr}(A-z)^{-1}$; for the semicircle law $m^2+zm+1=0$.
needs: empirical-spectral-distribution holomorphic-function
Wigner matrix | def | wigners-semicircle-law
A Hermitian or real symmetric $n\times n$ random matrix $H$ whose entries on and above the diagonal are independent and centred, with $E|H_{ij}|^2=\frac1n$ for $i\ne j$. The spectrum then fills $[-2,2]$ in the limit. $\|H\|\to2$ almost surely for i.i.d. entries $\sqrt nH_{ij}$ above the diagonal iff their fourth moment is finite, with diagonal entries of finite variance (Bai–Yin).
needs: independence eigenvalue variance-and-covariance
Sine kernel | def | montgomerys-pair-correlation-conjecture
$K(x,y)=\frac{\sin\pi(x-y)}{\pi(x-y)}$. The determinantal process with this kernel is the limit of GUE eigenvalues in the bulk, rescaled to mean spacing 1. Its pair correlation is $1-\left(\frac{\sin\pi(x-y)}{\pi(x-y)}\right)^2$, so points repel. The probability of no point in $[0,s]$ is the Fredholm determinant $\det(1-K)_{L^2[0,s]}$, expressed by a Painlevé V function (Jimbo–Miwa–Mori–Sato).
needs: determinantal-point-process gaussian-unitary-ensemble
Airy kernel | def | tracy-widom-distribution
$K(x,y)=\frac{\mathrm{Ai}(x)\mathrm{Ai}'(y)-\mathrm{Ai}'(x)\mathrm{Ai}(y)}{x-y}=\int_0^\infty\mathrm{Ai}(x+t)\mathrm{Ai}(y+t)dt$. The determinantal process with this kernel is the limit of $n^{1/6}(\lambda_i-2\sqrt n)$ for GUE eigenvalues $\lambda_i$ with entries of variance 1. It has a largest point, and $P(\text{no point in }(s,\infty))=\det(1-K)_{L^2(s,\infty)}=F_2(s)$ is the Tracy–Widom distribution.
needs: determinantal-point-process gaussian-unitary-ensemble
Circular unitary ensemble | def | riemann-zeta-function
A Haar distributed unitary matrix $U\in U(n)$. The eigenvalues have density $\frac1{n!(2\pi)^n}\prod_{j<k}|e^{i\theta_j}-e^{i\theta_k}|^2$ (Weyl's integration formula), and tend locally to the sine process. $E|\operatorname{tr}U^k|^2=\min(k,n)$ for $k\ge1$, and $(\operatorname{tr}U^k/\sqrt k)_k$ converges to independent standard complex normal variables (Diaconis–Shahshahani). The moments of $|\det(1-U)|$ model those of $\zeta$ on the critical line (Keating–Snaith).
needs: haar-measure unitary-group determinantal-point-process
Wishart distribution | def | marchenko-pastur-law
The law of $W=X^TX$ for an $n\times p$ matrix $X$ whose rows are independent with law $N(0,\Sigma)$. For $n\ge p$ and invertible $\Sigma$ it has density proportional to $\det(W)^{(n-p-1)/2}e^{-\frac12\operatorname{tr}\Sigma^{-1}W}$ on positive definite matrices. For $\Sigma=I$ the eigenvalues have density proportional to $\prod_{i<j}|\lambda_i-\lambda_j|\prod_i\lambda_i^{(n-p-1)/2}e^{-\lambda_i/2}$. For $p=1$ it is the $\chi^2_n$ law up to scale.
needs: multivariate-normal-distribution
Ginibre ensemble | def | circular-law
An $n\times n$ matrix with independent standard complex normal entries. Its eigenvalues have density proportional to $\prod_{j<k}|z_j-z_k|^2e^{-\sum|z_j|^2}$ and form a determinantal process whose limit is given by $\frac1\pi e^{z\bar w-\frac12|z|^2-\frac12|w|^2}$, invariant in law under all isometries of the plane. The empirical spectral distribution of $n^{-1/2}G$ tends to the uniform law on the disc.
needs: determinantal-point-process eigenvalue
Local semicircle law | thm | universality-of-local-eigenvalue-statistics
Let $H$ be a Wigner matrix such that all moments of $\sqrt nH_{ij}$ are bounded uniformly in $n$, $m_n(z)=\frac1n\operatorname{tr}(H-z)^{-1}$, and $m$ the Stieltjes transform of the semicircle law. For all $\varepsilon,D>0$, $|m_n(z)-m(z)|\le\frac{n^\varepsilon}{n\eta}$ holds for all $z=E+i\eta$, $|E|\le3$, $n^{-1+\varepsilon}\le\eta\le1$, with probability at least $1-n^{-D}$ for large $n$ (Erdős–Schlein–Yau and others). So eigenvectors are delocalised.
needs: wigner-matrix stieltjes-transform wigners-semicircle-law
Genus expansion | thm | enumerative-combinatorics moduli-space-of-curves
For a GUE matrix with $E|H_{ij}|^2=1$, $E[\operatorname{tr}H^{2k}]=\sum_{g\ge0}\varepsilon_g(k)n^{k+1-2g}$, where $\varepsilon_g(k)$ counts the pairings of the sides of a $2k$-gon that give an oriented surface of genus $g$. $\varepsilon_0(k)$ is the Catalan number, which gives the semicircle law. Harer and Zagier found all $\varepsilon_g(k)$ and used them to compute the orbifold Euler characteristic of moduli spaces of curves.
needs: gaussian-unitary-ensemble genus catalan-numbers

## free-probability
Noncommutative probability space | def | gns-construction
A unital complex algebra $A$ with a linear functional $\varphi$, $\varphi(1)=1$; usually $A$ is a C*-algebra and $\varphi$ a state. The distribution of $a_1,\dots,a_n$ is the collection of all $\varphi(a_{i_1}\cdots a_{i_k})$. For self-adjoint $a$ in a C*-algebra there is a compactly supported law $\mu$ on $\mathbb R$ with $\varphi(a^k)=\int x^kd\mu$. Examples are $L^\infty(\Omega)$ with $E$, and random matrices with $\frac1nE\operatorname{tr}$.
needs: c-algebra probability-space
Free cumulant | def | enumerative-combinatorics
The multilinear functionals $\kappa_n$ with $\varphi(a_1\cdots a_n)=\sum_{\pi\in NC(n)}\prod_{V\in\pi}\kappa_{|V|}(a_i:i\in V)$, sums over noncrossing partitions; sums over all partitions give classical cumulants. $\kappa_1(a)=\varphi(a)$ and $\kappa_2(a,b)=\varphi(ab)-\varphi(a)\varphi(b)$. Subalgebras are free iff all $\kappa_n$, $n\ge2$, with arguments from at least two of them vanish (Speicher). For the standard semicircle law only $\kappa_2=1$ is nonzero.
needs: noncommutative-probability-space noncrossing-partition free-independence
Free convolution | def | convolution
For compactly supported laws $\mu,\nu$ on $\mathbb R$, $\mu\boxplus\nu$ is the law of $a+b$ for free self-adjoint $a,b$ with laws $\mu,\nu$; it extends to all laws. It is the limit of the spectrum of $A_n+U_nB_nU_n^*$ with $U_n$ Haar unitary. Free convolution of $\frac12(\delta_{-1}+\delta_1)$ with itself is the arcsine law $\frac{dx}{\pi\sqrt{4-x^2}}$, so sums of discrete laws can have densities.
needs: free-independence noncommutative-probability-space
R-transform | def | stieltjes-transform
With $G(z)=\varphi((z-a)^{-1})$ for large $|z|$, the power series with $G(R(z)+\frac1z)=z$ near 0. Then $R(z)=\sum_{n\ge0}\kappa_{n+1}(a)z^n$ and $R_{a+b}=R_a+R_b$ for free $a,b$ (Voiculescu). It plays the role of the logarithm of the characteristic function and makes free convolution computable. $R(z)=z$ for the standard semicircle law, $R(z)=\frac{\lambda}{1-z}$ for the free Poisson law of rate $\lambda$.
needs: free-cumulant free-convolution
Free central limit theorem | thm | central-limit-theorem
Let $a_1,a_2,\dots$ be free, self-adjoint and identically distributed with $\varphi(a_i)=0$, $\varphi(a_i^2)=1$. Then the moments of $\frac1{\sqrt n}(a_1+\dots+a_n)$ converge to those of the semicircle law $\frac1{2\pi}\sqrt{4-x^2}\,dx$ (Voiculescu 1985). The proof with free cumulants is immediate, since $\kappa_k$ of the sum is $n^{1-k/2}\kappa_k(a_1)$.
needs: free-independence free-cumulant
Asymptotic freeness of random matrices | thm | random-matrix-theory
Let $X_n^{(1)},\dots,X_n^{(k)}$ be independent GUE matrices with entries of variance $\frac1n$, and $D_n$ deterministic with uniformly bounded norms and convergent moments $\frac1n\operatorname{tr}D_n^j$. In the limit the $X^{(i)}$ are free semicircular elements, free from the limit of $D_n$, with respect to $\frac1n\operatorname{tr}$, in expectation and almost surely (Voiculescu 1991). The same holds for independent Haar unitary matrices.
needs: free-independence gaussian-unitary-ensemble noncommutative-probability-space
Haagerup–Thorbjørnsen theorem | thm | operator-algebras
For independent GUE matrices $X_n^{(i)}$ with entries of variance $\frac1n$, a free semicircular family $s_i$, and every noncommutative polynomial $p$, $\|p(X_n^{(1)},\dots,X_n^{(k)})\|\to\|p(s_1,\dots,s_k)\|$ almost surely (2005). So no eigenvalues stay away from the limiting spectrum. It follows that $\mathrm{Ext}(C^*_r(F_2))$ is not a group.
needs: asymptotic-freeness-of-random-matrices c-algebra
Free entropy | def | hyperfinite-ii1-factor
$\chi(X_1,\dots,X_n)$ is the normalised limit of logarithms of volumes of sets of tuples of $k\times k$ Hermitian matrices whose moments approximate those of $(X_i)$ (Voiculescu). For one variable of law $\mu$, $\chi=\iint\log|x-y|\,d\mu\,d\mu+\frac34+\frac12\log2\pi$, maximal at given variance for the semicircle law. It was used to show that free group factors have no Cartan subalgebra.
needs: noncommutative-probability-space gaussian-unitary-ensemble shannon-entropy

## percolation
Harris–Kesten theorem | thm | planar-graph
For bond percolation on $\mathbb Z^2$, $p_c=\frac12$, and there is almost surely no infinite cluster at $p=\frac12$. Harris (1960) proved the absence at $\frac12$, Kesten (1980) existence above it. The value reflects self-duality: closed edges give percolation with parameter $1-p$ on the dual lattice, and at $p=\frac12$ an $(n+1)\times n$ rectangle is crossed the long way with probability exactly $\frac12$.
needs: critical-percolation-threshold
BK inequality | thm | extremal-combinatorics
For product measure on $\{0,1\}^n$ let $A\circ B$ be the event that $A$ and $B$ occur on disjoint sets of coordinates, each of which already forces the event. Then $P(A\circ B)\le P(A)P(B)$, proved for increasing events by van den Berg and Kesten, for all events by Reimer. With the opposite FKG inequality $P(A\cap B)\ge P(A)P(B)$ for increasing events it is the basic tool for connection probabilities.
needs: independence
Russo's formula | thm | boolean-functions kkl-theorem
Let $A$ be an increasing event depending on finitely many edges. Then $\frac d{dp}P_p(A)=\sum_eP_p(e\text{ is pivotal for }A)$, where $e$ is pivotal if $A$ occurs with $e$ open and not with $e$ closed, the other edges being unchanged (Margulis, Russo). Lower bounds for the sum of these influences show that $P_p(A)$ rises from near 0 to near 1 on a short interval.
needs: critical-percolation-threshold
Uniqueness of the infinite cluster | thm | amenable-group ergodicity
For Bernoulli percolation on $\mathbb Z^d$ and each $p$ there is almost surely either no infinite open cluster or exactly one (Aizenman–Kesten–Newman). Burton and Keane's proof counts branching points against the boundary of boxes and applies to all amenable transitive graphs. On a regular tree of degree at least 3 there are infinitely many infinite clusters for $p_c<p<1$.
needs: critical-percolation-threshold
Sharpness of the percolation phase transition | thm | phase-transition
On $\mathbb Z^d$, $d\ge2$: for $p<p_c$ there is $c>0$ with $P_p(0\leftrightarrow\partial[-n,n]^d)\le e^{-cn}$, and for $p>p_c$, $P_p(0\leftrightarrow\infty)\ge\frac{p-p_c}{p(1-p_c)}$ (Menshikov, Aizenman–Barsky; short proof by Duminil-Copin and Tassion). Hence the mean cluster size is finite for all $p<p_c$. The statement holds on every infinite transitive graph of bounded degree.
needs: critical-percolation-threshold russos-formula
Russo–Seymour–Welsh theorem | thm | conformal-map
For critical bond percolation on $\mathbb Z^2$ and each $\rho>0$ the probability that an open path crosses a $\rho n\times n$ rectangle between the sides at distance $\rho n$ lies between constants $c(\rho)>0$ and $1-c(\rho)$ for all large $n$. Hence there are open circuits at every scale, $P(0\leftrightarrow\partial[-n,n]^2)$ is bounded by a negative power of $n$, and interfaces have subsequential scaling limits.
needs: harris-kesten-theorem
Cardy's formula | thm | conformal-field-theory conformal-map
For critical site percolation on the triangular lattice of mesh tending to 0 in a Jordan domain with four boundary points, the probability of a crossing between two opposite arcs has a conformally invariant limit (Smirnov 2001). If the domain is an equilateral triangle $ABC$ with side 1 and $X\in CA$, the limit for a crossing from $AB$ to $CX$ is $|CX|$ (Carleson's form). Universality for other lattices is open.
needs: russo-seymour-welsh-theorem riemann-mapping-theorem
Continuity of the percolation transition | conj | phase-transition
There is no infinite cluster at $p_c$ on $\mathbb Z^d$ for all $d\ge2$. Known for $d=2$ (Harris, Kesten) and, by the lace expansion, for $d\ge11$ (Hara–Slade, Fitzner–van der Hofstad). For $3\le d\le10$ AI-assisted proofs, building on a reduction by Kozma and Nitzan, were announced in 2026 with Lean formalisations, not yet refereed. Benjamini and Schramm conjecture it for all transitive graphs with $p_c<1$.
needs: critical-percolation-threshold
First-passage percolation | def | kpz-universality metric-geometry
Edges of $\mathbb Z^d$ carry i.i.d. weights $\tau_e\ge0$; $T(x,y)$ is the least total weight of a path. If $E[\tau_e]<\infty$, $T(0,nx)/n\to\mu(x)$ almost surely. If moreover $P(\tau_e=0)<p_c$ and $E[\min(\tau_1,\dots,\tau_{2d})^d]<\infty$ for independent copies, $\{x:T(0,x)\le t\}/t$ converges to a deterministic convex body (Cox–Durrett). For $d=2$ fluctuations of $T(0,nx)$ are conjectured to be of order $n^{1/3}$.
needs: critical-percolation-threshold independence
Uniform spanning tree | def | determinantal-point-process matrix-tree-theorem
A uniformly chosen spanning tree of a finite connected graph. Wilson's algorithm generates it by adding loop-erased random walks started from successive vertices. The edges form a determinantal process (Burton–Pemantle). Limits along boxes exhausting $\mathbb Z^d$ exist; the limit is one tree for $d\le4$ and consists of infinitely many trees for $d\ge5$ (Pemantle). In the plane its scaling limit is described by $\mathrm{SLE}_2$ and $\mathrm{SLE}_8$.
needs: tree probability-space

## sle
Domain Markov property | def | percolation
Let $P_{D,a,b}$ be laws of random curves in simply connected domains $D$ from $a$ to $b\in\partial D$. The property says that, given an initial segment $\gamma[0,t]$, the rest of the curve has law $P_{D_t,\gamma(t),b}$, $D_t$ the component of $D\setminus\gamma[0,t]$ with $b$ on its boundary. Many interfaces in lattice models have it exactly, e.g. exploration paths of percolation and Ising domain walls. In the scaling limit it combines with conformal invariance.
needs: conditional-expectation
Schramm's principle | thm | conformal-field-theory
Let laws of non-self-crossing random curves in simply connected planar domains, between two boundary points, be conformally invariant and have the domain Markov property. Then the driving function of Loewner's equation in the half-plane, parametrised by half-plane capacity, is continuous with independent stationary increments and invariant under Brownian scaling, so it is $\sqrt\kappa B_t$ for some $\kappa\ge0$ (Schramm 2000), and the curve is $\mathrm{SLE}_\kappa$.
needs: domain-markov-property loewner-equation conformal-map
Phases of Schramm–Loewner evolution | thm | hausdorff-dimension
$\mathrm{SLE}_\kappa$ is almost surely generated by a continuous curve tending to $\infty$. It is simple for $\kappa\le4$, has double points and swallows regions for $4<\kappa<8$, and fills the half-plane for $\kappa\ge8$ (Rohde–Schramm; Lawler–Schramm–Werner for $\kappa=8$). For $x>0$, $(g_t(x)-W_t)/\sqrt\kappa$ is a Bessel process of dimension $1+\frac4\kappa$, which reaches 0 iff $\kappa>4$. The dimension of the curve is $\min(1+\frac\kappa8,2)$ (Beffara).
needs: loewner-equation bessel-process
Loop-erased random walk | def | random-walks-groups
The simple path obtained from a transient or stopped random walk by erasing loops in the order in which they appear. The path between two vertices in a uniform spanning tree has this law (Pemantle). In the plane it converges to $\mathrm{SLE}_2$ and has dimension $\frac54$; for $d\ge4$ the scaling limit is Brownian motion, for $d=4$ with a logarithmic correction (Lawler).
needs: recurrence-and-transience graph
Conformal restriction | def | self-avoiding-walk
A conformally invariant law on closed connected sets $K$ without holes joining 0 and $\infty$ in the half-plane $\mathbb H$ satisfies it if, conditioned on $K\cap A=\emptyset$, it is the law for $\mathbb H\setminus A$. Then $P(K\cap A=\emptyset)=\Phi_A'(0)^\alpha$, $\Phi_A:\mathbb H\setminus A\to\mathbb H$ with $\Phi_A(0)=0$, $\Phi_A(z)\sim z$ at $\infty$; such laws exist iff $\alpha\ge\frac58$. Only $\mathrm{SLE}_{8/3}$, $\alpha=\frac58$, is a simple curve (Lawler–Schramm–Werner).
needs: conformal-map domain-markov-property
Conformal loop ensemble | def | gaussian-free-field
A random collection $\mathrm{CLE}_\kappa$, $\frac83<\kappa\le8$, of noncrossing loops in a simply connected domain, each locally like $\mathrm{SLE}_\kappa$ (Sheffield). For $\kappa\le4$ the loops are simple and disjoint, and these are the only such non-nested families that are conformally invariant and satisfy a Markov property under exploration (Sheffield–Werner). It describes all interfaces at once: $\mathrm{CLE}_3$ for Ising, $\mathrm{CLE}_6$ for percolation on the triangular lattice.
needs: phases-of-schramm-loewner-evolution domain-markov-property
Dimension of the Brownian frontier | thm | brownian-motion fractal-geometry
The boundary of the unbounded component of $\mathbb C\setminus B[0,1]$, $B$ planar Brownian motion, has almost surely Hausdorff dimension $\frac43$, as conjectured by Mandelbrot. The set of cut points of $B[0,1]$ has dimension $\frac34$ (Lawler–Schramm–Werner 2001). The proof computes intersection exponents by $\mathrm{SLE}_6$, using that $\mathrm{SLE}_6$ and Brownian motion depend on the domain only locally.
needs: hausdorff-dimension phases-of-schramm-loewner-evolution conformal-invariance-of-planar-brownian-motion
Convergence of lattice interfaces to SLE | thm | ising-model fortuin-kasteleyn-model
Proved for critical models: loop-erased random walk to $\mathrm{SLE}_2$ and the contour of the uniform spanning tree to $\mathrm{SLE}_8$ (Lawler–Schramm–Werner), site percolation on the triangular lattice to $\mathrm{SLE}_6$ (Smirnov, Camia–Newman), level lines of the discrete Gaussian free field to $\mathrm{SLE}_4$ (Schramm–Sheffield), Ising interfaces on $\mathbb Z^2$ to $\mathrm{SLE}_3$ and its random cluster interfaces to $\mathrm{SLE}_{16/3}$ (Chelkak, Duminil-Copin, Hongler, Kemppainen, Smirnov).
needs: schramms-principle phases-of-schramm-loewner-evolution
Random planar map | def | generating-function
A graph embedded in the sphere up to orientation preserving homeomorphism, chosen at random, e.g. uniformly among rooted quadrangulations with $n$ faces, of which there are $\frac{2\cdot3^n}{(n+1)(n+2)}\binom{2n}n$ (Tutte). Schaeffer's bijection with labelled trees encodes distances from a vertex, which are of order $n^{1/4}$. Boltzmann maps weighted by statistical models are discrete versions of Liouville quantum gravity.
needs: planar-graph probability-space

## gaussian-free-field
Discrete Gaussian free field | def |
On a finite connected graph with nonempty boundary set $\partial$, the Gaussian vector with density proportional to $\exp\left(-\frac12\sum_{x\sim y}(h_x-h_y)^2\right)$ and $h=0$ on $\partial$. Its covariance is the inverse of the graph Laplacian with Dirichlet conditions, i.e. the Green function of random walk killed at $\partial$ divided by degrees. On a box of side $N$ in $\mathbb Z^d$ the variance is of order $N$ for $d=1$, $\log N$ for $d=2$, bounded for $d\ge3$.
needs: multivariate-normal-distribution graph-laplacian
Markov property of the Gaussian free field | thm | dirichlet-problem
For the field $h$ on $D$ with zero boundary values and open $U\subset D$, $h=h_U+\varphi$ with $h_U$ and $\varphi$ independent, $h_U$ a Gaussian free field on $U$ with zero boundary values, and $\varphi$ harmonic in $U$ and equal to $h$ outside. So conditionally on $h$ outside $U$ the mean is the harmonic extension. It follows from the orthogonal decomposition $H_0^1(D)=H_0^1(U)\oplus\{\text{harmonic in }U\}$.
needs: harmonic-function isonormal-gaussian-process discrete-gaussian-free-field
Log-correlated field | def | branching-random-walk
A centred Gaussian random distribution $h$ on $D\subseteq\mathbb R^d$ with covariance $-\log|x-y|+g(x,y)$, $g$ continuous on $D\times D$. The averages of $h$ over balls of radius $\varepsilon$ have variance $\log\frac1\varepsilon+O(1)$. The planar Gaussian free field, multiplied by $\sqrt{2\pi}$ if its covariance is $(-\Delta)^{-1}$, is an example with $d=2$, and its restriction to a line one with $d=1$. Branching random walks have the same structure on a tree.
needs: gaussian-process dirac-delta
Gaussian multiplicative chaos | def | harmonic-analysis
For a log-correlated field $h$ on $D\subseteq\mathbb R^d$ with mollifications $h_\varepsilon$, the limit $\mu_\gamma=\lim_{\varepsilon\to0}e^{\gamma h_\varepsilon-\frac{\gamma^2}2E[h_\varepsilon^2]}dx$ in probability in the space of measures. It is nonzero iff $\gamma^2<2d$ and does not depend on the mollifier (Kahane). For bounded $A$ with interior, $E[\mu_\gamma(A)^p]<\infty$ iff $p<2d/\gamma^2$. It is singular with respect to Lebesgue measure for $\gamma\ne0$. At $\gamma^2=2d$ another normalisation is needed.
needs: log-correlated-field
Thick point | def |
For the planar field with covariance $-\log|x-y|+O(1)$ and circle averages $h_\varepsilon(z)$, a point with $\lim_{\varepsilon\to0}h_\varepsilon(z)/\log\frac1\varepsilon=a$. A fixed point has almost surely $a=0$. The set of $a$-thick points has dimension $2-\frac{a^2}2$ for $0\le a\le2$ and is empty for $a>2$ (Hu–Miller–Peres). The measure $e^{\gamma h}dz$ is carried by the $\gamma$-thick points.
needs: gaussian-multiplicative-chaos hausdorff-dimension
Wick power | def | phi-four-model spdes
$:\!X^n\!:\,=\sigma^nHe_n(X/\sigma)$ for $X\sim N(0,\sigma^2)$, e.g. $:\!X^2\!:\,=X^2-\sigma^2$, $:\!X^3\!:\,=X^3-3\sigma^2X$. For the mollified free field in $d=2$ the variance diverges like $\log\frac1\varepsilon$, but $:\!h_\varepsilon^n\!:$ converges to a random distribution for every $n$. In $d=3$ this holds only for $n\le2$. $E[:\!X^n\!:\,:\!Y^m\!:]=\delta_{nm}n!\,E[XY]^n$ for jointly normal centred $X,Y$.
needs: hermite-polynomials normal-distribution
Knizhnik–Polyakov–Zamolodchikov relation | thm |
Let $h$ be a planar Gaussian free field with covariance $-\log|x-y|+O(1)$, $0<\gamma<2$, and $K$ a random set independent of $h$. Its Euclidean scaling exponent $x$, defined by $P(K\cap B_\varepsilon(z)\ne\emptyset)\approx\varepsilon^{2x}$, and its exponent $\Delta$ measured with balls of quantum area $\delta$ under $e^{\gamma h}dz$, are related by $x=\frac{\gamma^2}4\Delta^2+\left(1-\frac{\gamma^2}4\right)\Delta$ (Duplantier–Sheffield). It transfers exponents from random planar maps to the plane.
needs: gaussian-multiplicative-chaos liouville-quantum-gravity
Maximum of the two-dimensional discrete Gaussian free field | thm | branching-random-walk
On a box of side $N$ with zero boundary values, normalised so that the variance in the bulk is $\log N+O(1)$, the maximum is $2\log N-\frac34\log\log N+O(1)$ in probability (Bolthausen–Deuschel–Giacomin for the leading term, Bramson–Zeitouni). The centred maximum converges in law to a randomly shifted Gumbel variable (Bramson–Ding–Zeitouni). For independent variables of the same variance the correction would be $-\frac14\log\log N$.
needs: discrete-gaussian-free-field
Level lines of the Gaussian free field | thm | sle
Normalise the planar field so that its covariance is $-\log|x-y|+O(1)$, and let $\lambda=\frac\pi2$. With boundary values $-\lambda$ on the negative and $\lambda$ on the positive half-axis, there is a curve from 0 to $\infty$ determined by the field, of law $\mathrm{SLE}_4$, given which the field on its two sides is independent with boundary values $\mp\lambda$ along it (Schramm–Sheffield). It is the limit of level lines of the discrete field.
needs: markov-property-of-the-gaussian-free-field phases-of-schramm-loewner-evolution
DOZZ formula | thm |
An explicit formula, proposed by Dorn, Otto, Zamolodchikov and Zamolodchikov, for the three-point structure constant $C_\gamma(\alpha_1,\alpha_2,\alpha_3)$ of Liouville conformal field theory in terms of the special function $\Upsilon_{\gamma/2}$. Kupiainen, Rhodes and Vargas proved it for $\gamma\in(0,2)$, with the correlation functions defined by Gaussian multiplicative chaos; the constant is then a moment of the chaos measure with weight $\prod|x-z_i|^{-\gamma\alpha_i}$.
needs: gaussian-multiplicative-chaos conformal-field-theory

## interacting-particles
Spin system | def | ising-model gibbs-measure
A Markov process on $\{0,1\}^{\mathbb Z^d}$ in which the value at $x$ flips at rate $c(x,\eta)$, $\eta$ the current configuration. If $c$ is bounded, continuous in $\eta$ and $\sup_x\sum_y\sup_\eta|c(x,\eta^y)-c(x,\eta)|<\infty$, $\eta^y$ being $\eta$ flipped at $y$, the generator $Lf(\eta)=\sum_xc(x,\eta)(f(\eta^x)-f(\eta))$ on functions of finitely many coordinates defines a unique Feller process (Liggett). By compactness stationary laws exist.
needs: feller-process
Attractive spin system | def |
A spin system whose rates to flip $0\to1$ increase and rates $1\to0$ decrease in the other coordinates. Two copies with $\eta_0\le\zeta_0$ can then be coupled so that $\eta_t\le\zeta_t$ for all $t$. Started from all 0 and all 1 the laws converge to the least and greatest stationary laws, which coincide iff the stationary law is unique and attracts every initial state. The voter model, the contact process and ferromagnetic Glauber dynamics are examples.
needs: spin-system coupling
Duality of Markov processes | def | branching-random-walk
$X$ and $Y$ are dual with respect to $H$ if $E_x[H(X_t,y)]=E_y[H(x,Y_t)]$ for all $x,y,t$. A question about infinitely many particles thus becomes one about finitely many: the symmetric exclusion process is dual to itself, with finitely many particles, for $H(\eta,A)=\prod_{x\in A}\eta(x)$, and the voter model is dual to coalescing random walks.
needs: markov-process
Voter model | def |
Each site of $\mathbb Z^d$ has an opinion 0 or 1 and at rate 1 adopts that of a uniformly chosen neighbour. Tracing opinions back gives coalescing random walks, so for $d\le2$ any two sites agree with probability tending to 1 and the extremal stationary laws are the two constant ones; for $d\ge3$ there is one extremal translation invariant stationary law of each density $\rho\in[0,1]$ (Clifford–Sudbury, Holley–Liggett).
needs: spin-system duality-of-markov-processes recurrence-and-transience
Contact process | def | sir-model percolation
Infected sites of $\mathbb Z^d$ recover at rate 1 and infect each healthy neighbour at rate $\lambda$. The state without infection is absorbing. There is $\lambda_c\in(0,\infty)$ such that infection started at one site survives forever with positive probability for $\lambda>\lambda_c$ and dies out almost surely for $\lambda<\lambda_c$ (Harris 1974). It is self-dual, so survival from one site is equivalent to a second stationary law. At $\lambda_c$ it dies out (Bezuidenhout–Grimmett).
needs: attractive-spin-system
Liggett's theorem on the exclusion process | thm | de-finettis-theorem
Particles at distinct sites of $\mathbb Z^d$ jump at rate 1 according to an irreducible translation invariant kernel $p(y-x)$, jumps to occupied sites being suppressed. The extremal translation invariant stationary laws are the product measures with density $\rho\in[0,1]$. If $p$ is symmetric, these are all extremal stationary laws. For nearest neighbour jumps on $\mathbb Z$ with drift there are also blocking measures, concentrated on configurations empty far on one side and full on the other.
needs: exclusion-process stationary-distribution
Hydrodynamic limit of the exclusion process | thm | heat-equation burgerss-equation
Let the initial empirical measures $\frac1n\sum_x\eta(x)\delta_{x/n}$ on $\mathbb Z$ converge to $\rho_0dx$. If neighbours exchange contents at rate 1, then at time $n^2t$ they converge in probability to $\rho(t,x)dx$ with $\partial_t\rho=\partial_x^2\rho$. If particles jump only to the right at rate 1, then at time $nt$ the limit is the entropy solution of $\partial_t\rho+\partial_x(\rho(1-\rho))=0$ (Rost, Rezakhanlou).
needs: exclusion-process entropy-solution convergence-in-probability
Propagation of chaos | thm | kinetic-theory
Let $dX^i=dB^i+\frac1N\sum_{j}b(X^i,X^j)dt$, $i\le N$, with $b$ bounded and Lipschitz and i.i.d. initial values. As $N\to\infty$ any fixed number of particles become independent, each with the law of $dX=dB+\int b(X,y)\mu_t(dy)dt$, $\mu_t$ the law of $X_t$ (McKean–Vlasov equation), with error $E|X^i_t-\bar X^i_t|=O(N^{-1/2})$ for solutions driven by the same $B^i$ (Sznitman).
needs: stochastic-differential-equation independence

## kpz-universality
Last-passage percolation | def | longest-increasing-subsequence
For i.i.d. weights $w_{ij}\ge0$ on $\mathbb N^2$, $G(m,n)=\max_\pi\sum_{(i,j)\in\pi}w_{ij}$ over paths from $(1,1)$ to $(m,n)$ with steps to the right and up. It satisfies $G(m,n)=\max(G(m-1,n),G(m,n-1))+w_{mn}$. For exponential weights $G(m,n)$ is the time of the $n$-th jump of the $m$-th particle in the totally asymmetric exclusion process started from a step.
needs: independence
Totally asymmetric simple exclusion process | def | burgerss-equation
Particles on $\mathbb Z$ jump one step to the right at rate 1 if the target is free. Reading particles as down steps and holes as up steps gives a height function in which local minima turn into maxima, a random growth model. Product measures of density $\rho$ are stationary with flux $\rho(1-\rho)$. From the step initial condition $\{x\le0\}$ the density at $xt$ tends to $\frac{1-x}2$ for $|x|\le1$ (Rost).
needs: exclusion-process
Johansson's theorem on last-passage percolation | thm | wishart-distribution
For independent exponential weights of mean 1, $G(n,n)$ has the law of the largest eigenvalue of $XX^*$, $X$ an $n\times n$ matrix with independent standard complex normal entries, and $\frac{G(n,n)-4n}{2^{4/3}n^{1/3}}$ converges in law to the Tracy–Widom distribution $F_2$ (Johansson 2000). It was the first proof of fluctuation exponent $\frac13$ for a growth model of this type. The proof uses the Robinson–Schensted–Knuth correspondence.
needs: last-passage-percolation tracy-widom-distribution robinson-schensted-knuth-correspondence
Schur process | def |
The Schur measure gives a partition $\lambda$ weight $\prod_{i,j}(1-x_iy_j)\,s_\lambda(x)s_\lambda(y)$, $0\le x_iy_j<1$; the Schur process is the analogous measure on sequences of partitions built from skew Schur functions (Okounkov–Reshetikhin). The points $\lambda_i-i$ form a determinantal process with an explicit kernel, whose asymptotics give the Airy process. Last-passage percolation with geometric weights and plane partitions are special cases.
needs: schur-function determinantal-point-process
Airy process | def | dyson-brownian-motion
The stationary process $\mathcal A_2$ with $P(\mathcal A_2(t_1)\le s_1,\dots,\mathcal A_2(t_k)\le s_k)$ the Fredholm determinant of the extended Airy kernel; one-point laws are $F_2$. It is the limit of the largest eigenvalue in stationary Dyson Brownian motion and of the rescaled height profile started from a point, where $\mathcal A_2(x)-x^2$ appears (Prähofer–Spohn, Johansson). The process $\mathcal A_2(x)-x^2$ is locally absolutely continuous to Brownian motion of diffusivity 2.
needs: airy-kernel tracy-widom-distribution
Directed landscape | def | metric-geometry
The random continuous function $\mathcal L(x,s;y,t)$, $s<t$, that is independent over disjoint time intervals, satisfies $\mathcal L(x,r;y,t)=\max_z(\mathcal L(x,r;z,s)+\mathcal L(z,s;y,t))$ for $r<s<t$, and for fixed $s<t$ is given by the Airy sheet, with $y\mapsto\mathcal L(0,0;y,1)$ distributed as $\mathcal A_2(y)-y^2$. It is the scaling limit of Brownian and exponential last-passage percolation (Dauvergne–Ortmann–Virág).
needs: airy-process last-passage-percolation
KPZ fixed point | def | hamilton-jacobi-bellman-equation
The Markov process on upper semicontinuous functions $h_t(y)=\sup_x(h_0(x)+\mathcal L(x,0;y,t))$, $\mathcal L$ the directed landscape. Its law is invariant under $h_t(x)\mapsto\alpha^{-1}h_{\alpha^3t}(\alpha^2x)$. Matetski, Quastel and Remenik constructed it as the limit of the totally asymmetric exclusion process with transition probabilities given by Fredholm determinants. Brownian motion of diffusivity 2 is invariant up to height shifts.
needs: directed-landscape markov-process totally-asymmetric-simple-exclusion-process
Directed polymer in a random environment | def | kpz-equation
$Z_n=E[\exp(\beta\sum_{i\le n}\omega(i,S_i))]$ for simple random walk $S$ on $\mathbb Z^d$ and i.i.d. $\omega$ with finite exponential moments. $W_n=Z_n/E_\omega[Z_n]$ is a martingale. For $d\ge3$ and small $\beta$ its limit is positive and paths are diffusive (Imbrie–Spencer, Bolthausen); for $d\le2$ and every $\beta\ne0$ the limit is 0 (Carmona–Hu, Comets–Shiga–Yoshida). $\beta\to\infty$ gives last-passage percolation.
needs: martingale recurrence-and-transience
KPZ universality conjecture | conj | first-passage-percolation
For one-dimensional growth models with local random dynamics, smoothing and a slope dependent speed with nonvanishing second derivative, the height function, centred and rescaled by $\varepsilon^{1/2}h(\varepsilon^{-3/2}t,\varepsilon^{-1}x)$, should converge to the KPZ fixed point up to constants. It is proved for models with exact formulas, among them exponential last-passage percolation, the asymmetric exclusion process and the KPZ equation itself (Quastel–Sarkar, Virág). It is open e.g. for first-passage percolation.
needs: kpz-fixed-point kpz-equation

## rough-paths
Young integral | def | function-spaces
If $X$ is $\alpha$-Hölder and $Y$ is $\beta$-Hölder on $[0,T]$ with $\alpha+\beta>1$, the Riemann sums $\sum Y_{t_i}(X_{t_{i+1}}-X_{t_i})$ converge, and $\left|\int_s^tY\,dX-Y_s(X_t-X_s)\right|\le C\|Y\|_\beta\|X\|_\alpha|t-s|^{\alpha+\beta}$ (Young 1936). So $dY=f(Y)dX$ can be solved for $\alpha>\frac12$. For $\alpha+\beta\le1$ no continuous extension of the integral of smooth functions exists; Brownian paths are just excluded.
needs: riemann-integral
Lévy area | def | brownian-motion
$A_t=\frac12\int_0^t(B^1dB^2-B^2dB^1)$ for planar Brownian motion, the signed area between the path and its chord; $E[e^{i\lambda A_t}]=1/\cosh(\lambda t/2)$. Area is not a continuous function of the path: $\frac1n(\cos n^2t,\sin n^2t)$ tends to 0 uniformly, but its areas tend to $\frac t2$. For this reason solutions of $dY=\sum_if_i(Y)dX^i$ with noncommuting $f_i$ are not continuous in $X$ in the uniform norm.
needs: ito-integral
Rough path | def | path-signature
For $\alpha\in(\frac13,\frac12]$ a pair of $X:[0,T]\to\mathbb R^d$ and $\mathbb X:[0,T]^2\to\mathbb R^{d\times d}$ with $|X_t-X_s|\le C|t-s|^\alpha$, $|\mathbb X_{st}|\le C|t-s|^{2\alpha}$ and $\mathbb X_{st}-\mathbb X_{su}-\mathbb X_{ut}=(X_u-X_s)\otimes(X_t-X_u)$ (Chen's relation). $\mathbb X$ stands for $\int_s^t(X_r-X_s)\otimes dX_r$. Itô and Stratonovich integrals give two rough paths over the same Brownian path; the second is geometric, i.e. has symmetric part $\frac12(X_t-X_s)^{\otimes2}$.
needs: young-integral levy-area tensor-product
Sewing lemma | thm | rough-path
Let $\Xi_{st}$, $0\le s\le t\le T$, be continuous with values in a Banach space, $\Xi_{tt}=0$, and $|\Xi_{st}-\Xi_{su}-\Xi_{ut}|\le K|t-s|^\beta$ for $s\le u\le t$ and some $\beta>1$. Then there is a unique $I$ with $I_0=0$ and $|I_t-I_s-\Xi_{st}|\le CK|t-s|^\beta$, the limit of $\sum\Xi_{t_it_{i+1}}$ (Gubinelli, Feyel–de La Pradelle). $\Xi_{st}=Y_s(X_t-X_s)$ gives the Young integral.
needs: young-integral banach-space
Controlled rough path | def | taylors-theorem
Given $X\in C^\alpha$, $\alpha\in(\frac13,\frac12]$, a pair of $\alpha$-Hölder functions $(Y,Y')$ with $|Y_t-Y_s-Y'_s(X_t-X_s)|\le C|t-s|^{2\alpha}$ (Gubinelli). For fixed $X$ these form a Banach space, stable under composition with $C^2$ functions. For a rough path $(X,\mathbb X)$, $\int Y\,dX=\lim\sum(Y_{t_i}(X_{t_{i+1}}-X_{t_i})+Y'_{t_i}\mathbb X_{t_it_{i+1}})$ exists by the sewing lemma and is again controlled by $X$.
needs: rough-path sewing-lemma
Lyons's universal limit theorem | thm |
Let $(X,\mathbb X)$ be an $\alpha$-Hölder rough path, $\alpha\in(\frac13,\frac12]$, and $f\in C_b^3$. The equation $dY=f(Y)dX$ has a unique controlled solution for each $Y_0$, and $(Y_0,X,\mathbb X)\mapsto Y$ is locally Lipschitz continuous in the rough path metric (Lyons 1998). For Brownian motion with Itô or Stratonovich integrals it is almost surely the solution of the stochastic differential equation, with null sets independent of $f$ and $Y_0$.
needs: controlled-rough-path stochastic-differential-equation
Stroock–Varadhan support theorem | thm | control-theory
Let $dX=V_0(X)dt+\sum_iV_i(X)\circ dB^i$, $X_0=x$, with smooth vector fields bounded with all derivatives. The support of the law of $X$ on $C([0,T],\mathbb R^d)$ is the closure of the set of solutions of $\dot\varphi=V_0(\varphi)+\sum_iV_i(\varphi)\dot h^i$, $\varphi(0)=x$, with $h$ smooth (1972). With rough paths it follows from the support of the enhanced Brownian motion by continuity of the solution map.
needs: lyonss-universal-limit-theorem stratonovich-integral
Regularity structure | def | hopf-algebras
A graded space $T=\bigoplus_{\alpha\in A}T_\alpha$, $A\subset\mathbb R$ locally finite and bounded below, with a group $G$ of maps $\Gamma$ such that $\Gamma\tau-\tau\in\bigoplus_{\beta<\alpha}T_\beta$ for $\tau\in T_\alpha$ (Hairer 2014). A model assigns to each point $x$ a linear map $\Pi_x$ from $T$ to distributions with $\Pi_y=\Pi_x\Gamma_{xy}$ and $|\langle\Pi_x\tau,\varphi_x^\lambda\rangle|\lesssim\lambda^\alpha$ for test functions scaled by $\lambda$ at $x$. Polynomials with translations, and rough paths, are examples.
needs: rough-path taylors-theorem dirac-delta
Reconstruction theorem | thm | wavelets
Let $f$ be a function with values in a regularity structure that satisfies $\|f(x)-\Gamma_{xy}f(y)\|_\beta\lesssim|x-y|^{\gamma-\beta}$ for all $\beta<\gamma$. If $\gamma>0$, there is a unique distribution $\mathcal Rf$ with $|\langle\mathcal Rf-\Pi_xf(x),\varphi_x^\lambda\rangle|\lesssim\lambda^\gamma$ locally uniformly in $x$ (Hairer 2014). It generalises the sewing lemma to several variables and defines products of distributions once the model contains them.
needs: regularity-structure sewing-lemma
Paracontrolled distribution | def |
In Littlewood–Paley blocks $fg=f\prec g+f\circ g+f\succ g$. The paraproduct $f\prec g$ is always defined, the resonant term $f\circ g$ for $f\in C^\alpha,g\in C^\beta$ only if $\alpha+\beta>0$. A distribution $u$ is paracontrolled by $X$ if $u-u'\prec X$ is more regular than $u$. Then $u\circ\xi$ is defined once $X\circ\xi$ is given, by a commutator estimate. This solves singular equations by Fourier methods (Gubinelli–Imkeller–Perkowski).
needs: littlewood-paley-theory controlled-rough-path

## spdes
Space–time white noise | def | isonormal-gaussian-process
The centred Gaussian family $\xi(f)$, $f\in L^2(\mathbb R\times\mathbb R^d)$, with $E[\xi(f)\xi(g)]=\langle f,g\rangle$, formally with covariance $\delta(t-s)\delta(x-y)$. It is a random distribution of parabolic Hölder regularity below $-\frac{d+2}2$, where time counts twice. In law $\xi(\lambda^2t,\lambda x)$ equals $\lambda^{-(d+2)/2}\xi(t,x)$. White noise in space only is defined likewise and has regularity below $-\frac d2$.
needs: gaussian-process dirac-delta
Cylindrical Wiener process | def | trace-class-operator
$W_t=\sum_k\beta_k(t)e_k$ with independent Brownian motions $\beta_k$ and an orthonormal basis $(e_k)$ of a Hilbert space $U$. The sum diverges in $U$ if $\dim U=\infty$, but converges in every larger space into which $U$ embeds by a Hilbert–Schmidt operator. $\int\Phi\,dW$ is defined for adapted $\Phi$ with values in Hilbert–Schmidt operators $U\to H$ and $E\|\int_0^T\Phi\,dW\|^2=E\int_0^T\|\Phi\|_{HS}^2dt$. For $U=L^2(\mathbb R^d)$, $\partial_tW$ is space–time white noise.
needs: wiener-measure hilbert-space ito-integral
Mild solution of a stochastic evolution equation | def | semigroup-methods-for-evolution-equations
For $dX=(AX+F(X))dt+G(X)dW$ with $A$ the generator of a semigroup on a Hilbert space, an adapted process with $X_t=e^{tA}X_0+\int_0^te^{(t-s)A}F(X_s)ds+\int_0^te^{(t-s)A}G(X_s)dW_s$. If $F,G$ are Lipschitz, $G$ with values in Hilbert–Schmidt operators, there is a unique one for each $X_0\in L^2$ (Da Prato–Zabczyk). For $A=\Delta$ on a bounded domain and $G=1$ the last term takes values in $L^2$ iff $d=1$.
needs: cylindrical-wiener-process one-parameter-semigroup
Stochastic heat equation | def | brownian-bridge feynman-kac-formula
Additive: $\partial_tu=\frac12\partial_x^2u+\xi$ with space–time white noise in $d=1$ has continuous solutions, Hölder of each exponent below $\frac12$ in $x$ and $\frac14$ in $t$; on $[0,1]$ with zero boundary values the Brownian bridge is stationary. Multiplicative: $\partial_tZ=\frac12\partial_x^2Z+Z\xi$ with Itô integrals (Walsh); $Z>0$ for $t>0$ if $Z_0\ge0$ is not zero (Mueller), and $\log Z$ is the Cole–Hopf solution of the KPZ equation.
needs: space-time-white-noise mild-solution-of-a-stochastic-evolution-equation heat-equation
Variational solution of a stochastic PDE | thm | porous-medium-equation
Let $V\subset H\subset V^*$ with $V$ a reflexive Banach space densely embedded in the Hilbert space $H$, and let $A:V\to V^*$, $B:V\to HS(U,H)$ be hemicontinuous with $2\langle A(u)-A(v),u-v\rangle+\|B(u)-B(v)\|^2\le c\|u-v\|_H^2$, coercive and of matching polynomial growth. Then $dX=A(X)dt+B(X)dW$ has a unique solution, continuous in $H$ (Pardoux, Krylov–Rozovskii). It covers the stochastic $p$-Laplace equation.
needs: cylindrical-wiener-process lax-milgram-theorem weak-derivative
Strong Feller property | def | markov-chains
A Markov semigroup has it if $P_t$ maps bounded measurable functions to continuous ones for $t>0$. If moreover every open set is reached from every point with positive probability, there is at most one stationary law (Khasminskii, Doob). It requires sufficiently nondegenerate noise and usually fails if noise acts on finitely many modes. Hairer and Mattingly's asymptotic strong Feller property, a gradient bound that holds only as $t\to\infty$, suffices for the same conclusion.
needs: markov-process stationary-distribution
Hairer–Mattingly theorem | thm |
Consider the Navier–Stokes equations for the vorticity on the two-dimensional torus, forced by independent white noises in time acting on finitely many Fourier modes $k\in Z$, $Z=-Z$. If $Z$ generates $\mathbb Z^2$ as a group and contains two vectors of different length, there is exactly one stationary law, for every viscosity $\nu>0$ (2006). The noise reaches other modes through the nonlinearity, and a version of Malliavin calculus controls it.
needs: strong-feller-property navier-stokes-equations
Stochastic quantisation | def | osterwalder-schrader-theorem
Realises a measure $e^{-S(u)}du/Z$ as stationary law of $\partial_tu=-\frac{\delta S}{\delta u}+\sqrt2\,\xi$ (Parisi–Wu). For the $\Phi^4_d$ measure this is $\partial_tu=\Delta u-u^3+\infty u+\sqrt2\,\xi$, the infinite term denoting renormalisation. It was solved for $d=2$ by Da Prato and Debussche and for $d=3$ locally by Hairer; Mourrat and Weber proved global existence on the torus, which gives a construction of the measure.
needs: space-time-white-noise phi-four-model diffusion-process
Da Prato–Debussche method | algo | regularity-structure
For $\partial_tu=\Delta u-u^3+\xi$ on the two-dimensional torus write $u=z+v$ with $\partial_tz=\Delta z+\xi$. Replacing $z^2,z^3$ by Wick powers $:\!z^2\!:,:\!z^3\!:$, which have every negative regularity, the remainder solves $\partial_tv=\Delta v-(v^3+3v^2z+3v:\!z^2\!:+:\!z^3\!:)$ with $v$ of every regularity below 2, so all products are defined and a fixed point argument applies (2003). In dimension 3 one such step does not suffice.
needs: wick-power space-time-white-noise
Subcritical singular stochastic PDE | def | renormalisation-group
$\partial_tu=\Delta u+F(u,\nabla u,\xi)$ is subcritical if under the scaling that preserves the linear equation with noise the nonlinear terms tend to 0 on small scales. For $-u^3+\xi$ this means $d<4$, for $|\nabla u|^2+\xi$, $d<2$. Then a local expansion of the solution involves finitely many terms of negative degree, whence finitely many renormalisation constants. For Gaussian noise the renormalised products converge under conditions on these degrees (Chandra–Hairer).
needs: space-time-white-noise regularity-structure

## random-walks-groups
Harmonic function on a group | def | harmonic-function
For a probability measure $\mu$ on a discrete group $G$, a function with $f(g)=\sum_s\mu(s)f(gs)$; equivalently $f(X_n)$ is a martingale for the walk $X_n=g_1\cdots g_n$ with steps of law $\mu$. $(G,\mu)$ is called Liouville if all bounded ones are constant on the subgroup generated by the support. This holds for abelian and nilpotent groups and fails for nonamenable groups with every nondegenerate $\mu$.
needs: group martingale
Spectral radius of a random walk | def | hyperbolic-group
$\rho(\mu)=\limsup_nP(X_n=e)^{1/n}$ for the walk with step law $\mu$ on a discrete group. For symmetric $\mu$ it is the norm of convolution by $\mu$ on $\ell^2(G)$, and $P(X_{2n}=e)\le\rho^{2n}$. Simple random walk on the free group of rank $k$ has $\rho=\frac{\sqrt{2k-1}}k$, the smallest possible value for $k$ generators and their inverses (Kesten).
needs: group convolution
Kesten's amenability criterion | thm | expander-graph
Let $\mu$ be a symmetric probability measure on a countable group $G$ whose support generates $G$. Then $\rho(\mu)=1$ iff $G$ is amenable (Kesten 1959). For a finitely generated group $F_k/N$ with $k\ge2$ this is equivalent to $|N\cap S_n|^{1/n}\to2k-1$ along even $n$, $S_n$ the words of length $n$ (Grigorchuk, Cohen). Hence on nonamenable groups return probabilities decay exponentially.
needs: spectral-radius-of-a-random-walk amenable-group
Varopoulos's theorem | thm | gromovs-polynomial-growth-theorem
Let $\mu$ be symmetric with finite support generating $G$, and let $V(n)$ be the size of balls in the Cayley graph. If $V(n)\ge cn^d$, then $P(X_{2n}=e)\le Cn^{-d/2}$. Together with Gromov's theorem it follows that the walk is recurrent iff $G$ is finite or has a subgroup of finite index isomorphic to $\mathbb Z$ or $\mathbb Z^2$.
needs: recurrence-and-transience cayley-graph
Asymptotic entropy | def | kolmogorov-sinai-entropy
$h(\mu)=\lim_{n\to\infty}\frac1nH(X_n)$ for a random walk whose step law has finite entropy $H(\mu)$, introduced by Avez. The limit exists since $H(X_{n+m})\le H(X_n)+H(X_m)$. Almost surely $-\frac1n\log\mu^{*n}(X_n)\to h$. With $\ell$ the speed of the walk and $v$ the exponential growth rate of the group, $h\le\ell v$ (Guivarc'h).
needs: shannon-entropy speed-of-a-random-walk
Kaimanovich–Vershik entropy criterion | thm | ergodic-theory
Let $\mu$ have finite entropy. The Poisson boundary of $(G,\mu)$ is trivial iff $h(\mu)=0$ (Avez, Derriennic, Kaimanovich–Vershik). Hence groups of subexponential growth have trivial boundary for $\mu$ of finite support. The lamplighter group $(\mathbb Z/2)\wr\mathbb Z^d$ is amenable, but simple random walk on it has nontrivial boundary for $d\ge3$, as each lamp is changed finitely often.
needs: asymptotic-entropy poisson-boundary
Speed of a random walk | def | geometric-group-theory
$\ell=\lim\frac1n|X_n|$, $|\cdot|$ a word length, exists almost surely and is constant if $E|X_1|<\infty$, by subadditivity (Kingman). For simple random walk on the free group of rank $k$, $\ell=\frac{k-1}k$. It is positive on nonamenable groups. For symmetric $\mu$ of finite support $\ell>0$ iff there are nonconstant bounded harmonic functions (Varopoulos), so on groups of polynomial growth $\ell=0$.
needs: cayley-graph harmonic-function-on-a-group
Stationary measure of a group action | def | homogeneous-dynamics
For a probability measure $\mu$ on $G$ acting on a space $X$, a probability measure with $\nu=\mu*\nu=\int g_*\nu\,\mu(dg)$. It always exists for continuous actions on compact metrisable $X$, while invariant measures may not: $SL_2(\mathbb R)$ preserves no measure on the projective line. For bounded $\varphi$ on $X$, $f(g)=\int\varphi(gx)\nu(dx)$ is a bounded harmonic function on $G$ (Furstenberg).
needs: harmonic-function-on-a-group group-action
Furstenberg's theorem on random matrix products | thm | anderson-localisation
Let $A_i\in SL_d(\mathbb R)$, $d\ge2$, be i.i.d. with $E\log\|A_1\|<\infty$. If the closed group generated by the support of their law is not compact and no finite union of proper nonzero subspaces of $\mathbb R^d$ is invariant, then the top Lyapunov exponent $\lim\frac1n\log\|A_n\cdots A_1\|$ is almost surely positive (1963). For $d=2$ and transfer matrices of a random Schrödinger operator this is the first step to localisation.
needs: lyapunov-exponent stationary-measure-of-a-group-action

## mathematical-statistics
Statistical model | def | information-geometry
A family $(P_\theta)_{\theta\in\Theta}$ of probability measures on a sample space, of which one is assumed to generate the data. It is identifiable if $\theta\mapsto P_\theta$ is injective, and dominated if all $P_\theta$ have densities $p_\theta$ with respect to one $\sigma$-finite measure; then $\theta\mapsto p_\theta(x)$ is the likelihood of $x$. Parametric models have $\Theta\subseteq\mathbb R^k$; in nonparametric ones $\theta$ is, e.g., a density.
needs: probability-space radon-nikodym-theorem
Minimax risk | def | game-theory
For a loss $L$, a decision rule $\delta$ has risk $R(\theta,\delta)=E_\theta L(\theta,\delta(X))$, and the minimax risk is $\inf_\delta\sup_\theta R(\theta,\delta)$. A rule is admissible if no other has risk at most as large everywhere and smaller somewhere. The minimax risk is at least the Bayes risk $\inf_\delta\int R(\theta,\delta)\pi(d\theta)$ for each prior $\pi$. $\bar X$ is minimax for the mean of $N(\theta,I_d)$ in every $d$ under squared error.
needs: statistical-model
lean: ProbabilityTheory.minimaxRisk
Neyman–Pearson lemma | thm | relative-entropy
To test $P_0$ against $P_1$ with densities $p_0,p_1$ at level $\alpha\in(0,1)$, there are $k\ge0$ and a test that rejects if $p_1>kp_0$, accepts if $p_1<kp_0$, randomises if equal, and has $P_0(\text{reject})=\alpha$. It has the greatest power $P_1(\text{reject})$ among all tests of level $\alpha$, and every most powerful test is of this form where $p_1\ne kp_0$, unless a test of smaller level has power 1.
needs: hypothesis-testing statistical-model
p-value | def | multiple-testing
A statistic $p(X)\in[0,1]$ with $P_\theta(p(X)\le u)\le u$ for all $u\in[0,1]$ and all $\theta$ in the null hypothesis. Rejecting if $p\le\alpha$ gives a test of level $\alpha$. If large values of $T$ speak against a simple hypothesis $P_0$, $p(x)=P_0(T\ge T(x))$ is one, uniform on $[0,1]$ under $P_0$ if $T$ has a continuous law. It is not the probability of the hypothesis.
needs: hypothesis-testing
Rao–Blackwell theorem | thm |
If $\delta$ is an integrable estimator of $g(\theta)$, $L(\theta,\cdot)$ is convex and $T$ is sufficient, then $\delta^*=E[\delta\mid T]$, which does not depend on $\theta$, has the same bias as $\delta$ and risk at most that of $\delta$, by Jensen's inequality. If $T$ is complete, i.e. $E_\theta f(T)=0$ for all $\theta$ implies $f(T)=0$ almost surely, then $\delta^*$ is the unique best unbiased estimator (Lehmann–Scheffé).
needs: sufficient-statistic conditional-expectation minimax-risk
Cramér–Rao bound | thm | heisenberg-uncertainty-principle
In a model with density $p_\theta$, $\theta\in\mathbb R$, for which differentiation in $\theta$ and integration may be exchanged and $0<I(\theta)<\infty$, every estimator with $E_\theta T=g(\theta)$ satisfies $\operatorname{Var}_\theta(T)\ge g'(\theta)^2/I(\theta)$; for $n$ i.i.d. observations $I$ is replaced by $nI$. It is Cauchy–Schwarz for $T$ and the score $\partial_\theta\log p_\theta$. Equality for all $\theta$ holds only in exponential families. The uniform law on $[0,\theta]$ violates the hypotheses and the bound.
needs: fisher-information statistical-model variance-and-covariance
Local asymptotic normality | def | bernstein-von-mises-theorem
$\log\frac{dP^n_{\theta+h/\sqrt n}}{dP^n_\theta}=h^T\Delta_n-\frac12h^TI(\theta)h+o_{P}(1)$ with $\Delta_n\to N(0,I(\theta))$ in law (Le Cam 1960). It holds for i.i.d. samples if $\theta\mapsto\sqrt{p_\theta}$ is differentiable in $L^2$. The model then behaves like one observation of $N(h,I(\theta)^{-1})$. Regular estimators have as limit laws convolutions of $N(0,I(\theta)^{-1})$ with another law (Hájek), so none is better than the normal one.
needs: statistical-model fisher-information convergence-in-distribution
M-estimator | def | maximum-likelihood-estimator
A minimiser $\hat\theta_n$ of $\frac1n\sum_im_\theta(X_i)$. If it is consistent for the minimiser $\theta_0$ of $E\,m_\theta(X)$, $m_\theta$ is smooth with integrable bounds and $A=E\nabla^2m_{\theta_0}$ is invertible, then $\sqrt n(\hat\theta_n-\theta_0)\to N(0,A^{-1}BA^{-1})$, $B=\operatorname{Cov}\nabla m_{\theta_0}$. Maximum likelihood is $m_\theta=-\log p_\theta$, where $A=B$ if the model is correct. The median, $m_\theta(x)=|x-\theta|$, is robust to outliers.
needs: central-limit-theorem statistical-model

## bayesian-statistics
Posterior distribution | def | hidden-markov-model
For a prior $\pi$ on $\Theta$ and a model $P_\theta$, the conditional law of $\theta$ given $x$ under the joint law $\pi(d\theta)P_\theta(dx)$. If the model is dominated with densities $p_\theta$, it is $\pi(d\theta\mid x)=\frac{p_\theta(x)\pi(d\theta)}{\int p_{\theta'}(x)\pi(d\theta')}$. The denominator is the marginal likelihood. With i.i.d. data it can be updated one observation at a time, and depends on the data only through a sufficient statistic.
needs: bayess-theorem markov-kernel statistical-model
lean: ProbabilityTheory.posterior
Conjugate prior | def |
A family of priors that contains the posterior for every sample. For $k$ successes in $n$ Bernoulli trials the prior $\mathrm{Beta}(a,b)$ gives $\mathrm{Beta}(a+k,b+n-k)$, with mean $\frac{a+k}{a+b+n}$. For $N(\theta,\sigma^2)$ with known $\sigma$ normal priors are conjugate, and the posterior precision is the sum of prior and data precision. Exponential families have the conjugate densities $\propto e^{\langle\theta,\tau\rangle-\nu A(\theta)}$.
needs: posterior-distribution exponential-family
Jeffreys prior | def | information-geometry
$\pi(\theta)\propto\sqrt{\det I(\theta)}$ with $I$ the Fisher information. It is the Riemannian volume of the Fisher metric, so it does not depend on the parametrisation. For a Bernoulli parameter it is $\mathrm{Beta}(\frac12,\frac12)$, for a location parameter Lebesgue measure. It can have infinite mass, and then one must check that the posterior is finite. It maximises the asymptotic information in the sample about $\theta$ in regular models.
needs: fisher-information posterior-distribution
Bayes estimator | def | conditional-expectation
A decision rule minimising the average risk $\int R(\theta,\delta)\pi(d\theta)$; it may be found for each $x$ separately by minimising the posterior expected loss. For squared loss it is the posterior mean, for absolute loss a posterior median. If its risk is constant in $\theta$, it is minimax. Apart from degenerate cases a posterior mean under a proper prior is biased.
needs: posterior-distribution minimax-risk
lean: ProbabilityTheory.IsBayesEstimator
Complete class theorem | thm | convex-geometry
Let $\Theta$ be finite and the set of risk vectors $(R(\theta,\delta))_{\theta}$ of randomised rules closed and bounded below. Then every admissible rule is a Bayes rule for some prior, and the admissible Bayes rules form a minimal complete class (Wald). The proof separates convex sets by a hyperplane, whose normal is the prior. Conversely a Bayes rule for a prior charging every $\theta$ is admissible. For infinite $\Theta$ limits of Bayes rules are needed.
needs: bayes-estimator minimax-risk hahn-banach-theorem
Posterior consistency | thm | bernstein-von-mises-theorem
The posterior is consistent at $\theta_0$ if its mass on each neighbourhood of $\theta_0$ tends to 1 almost surely under $P_{\theta_0}^\infty$. For identifiable models on Polish spaces it holds for $\pi$-almost all $\theta_0$ (Doob). It holds at $\theta_0$ if $\pi$ charges each set $\{\theta:H(P_{\theta_0}\mid P_\theta)<\varepsilon\}$ and there are uniformly consistent tests of $\theta_0$ against complements of neighbourhoods (Schwartz). In infinite dimensions natural priors can be inconsistent (Diaconis–Freedman).
needs: posterior-distribution relative-entropy hypothesis-testing
Bayes factor | def | hypothesis-testing
The ratio $B=\frac{m_1(x)}{m_0(x)}$ of marginal likelihoods $m_i(x)=\int p_\theta(x)\pi_i(d\theta)$ of two models; posterior odds are $B$ times prior odds. In regular models with $k_i$ parameters $\log B=\log\frac{\hat p_1(x)}{\hat p_0(x)}-\frac{k_1-k_0}2\log n+O_P(1)$, $\hat p_i$ the maximised likelihoods (Schwarz). For fixed $p$-value and $n\to\infty$ it favours the point null hypothesis (Lindley's paradox).
needs: posterior-distribution
Dirichlet process | def | polya-urn de-finettis-theorem
The random probability measure $G$ with $(G(A_1),\dots,G(A_k))\sim\mathrm{Dir}(\alpha G_0(A_1),\dots,\alpha G_0(A_k))$ for each finite measurable partition, $\alpha>0$ (Ferguson 1973). $G$ is almost surely discrete. Given a sample from $G$ the posterior is again such a process, with $\alpha G_0+\sum_i\delta_{X_i}$ in place of $\alpha G_0$. The sample has about $\alpha\log n$ distinct values if $G_0$ has no atoms. It is used as a prior in clustering.
needs: posterior-distribution conjugate-prior
Empirical Bayes method | algo | james-stein-estimator multiple-testing
Estimates the prior from many parallel problems and then uses the posterior. If $X_i\sim\mathrm{Poisson}(\theta_i)$ with $\theta_i$ from an unknown prior and $m$ is the marginal law of $X_i$, then $E[\theta\mid X=x]=(x+1)\frac{m(x+1)}{m(x)}$, where $m$ can be replaced by observed frequencies (Robbins). With a normal prior of unknown variance for normal means one obtains the James–Stein estimator (Efron–Morris).
needs: bayes-estimator
Variational inference | algo | expectation-maximisation-algorithm gibbs-measure
Approximates the posterior by the member of a tractable family $\mathcal Q$ maximising $E_q[\log p(x,\theta)-\log q(\theta)]=\log p(x)-H(q\mid\pi(\cdot\mid x))$, which needs no normalising constant. With product measures (mean field) one optimises the factors in turn, $q_i\propto\exp E_{q_{-i}}[\log p(x,\theta)]$. The result is generally biased and tends to underestimate posterior variances.
needs: posterior-distribution relative-entropy

## high-dimensional-statistics
Restricted eigenvalue condition | def | compressed-sensing
The design matrix $X\in\mathbb R^{n\times p}$ satisfies it on $S$ with constant $\kappa>0$ if $\frac1n\|Xv\|_2^2\ge\kappa\|v\|_2^2$ for all $v$ with $\|v_{S^c}\|_1\le3\|v_S\|_1$. Errors of the Lasso lie in this cone if $\lambda$ is large enough. For $p>n$ it can hold although $X^TX$ is singular; for rows $N(0,\Sigma)$ with $\Sigma$ well conditioned it holds with high probability if $n\ge C|S|\log p$.
needs: lasso
Oracle inequality for the Lasso | thm | compressed-sensing
Let $y=X\beta+\varepsilon$ with $\varepsilon\sim N(0,\sigma^2I_n)$, columns of $X$ of norm $\sqrt n$, $\beta$ supported on $S$, $|S|=s$, and the restricted eigenvalue condition on $S$ with constant $\kappa$. For $\lambda=A\sigma\sqrt{\log p/n}$ with a suitable constant $A$, with probability tending to 1 as $p\to\infty$, $\|\hat\beta-\beta\|_2^2\le C\kappa^{-2}\sigma^2\frac{s\log p}n$ (Bickel–Ritov–Tsybakov). The minimax rate is $\sigma^2\frac{s\log(p/s)}n$.
needs: lasso restricted-eigenvalue-condition
Soft thresholding | algo | wavelets
$\eta_\lambda(y)=\operatorname{sgn}(y)\max(|y|-\lambda,0)$ applied to each coordinate, the minimiser of $\frac12(y-b)^2+\lambda|b|$; it is the Lasso for orthonormal columns. For $y\sim N(\theta,\sigma^2I_n)$ and $\lambda=\sigma\sqrt{2\log n}$ the risk is at most $(2\log n+1)\left(\sigma^2+\sum_i\min(\theta_i^2,\sigma^2)\right)$ (Donoho–Johnstone), where the last sum is the risk of an oracle that knows which coordinates to keep.
needs: lasso minimax-risk
Ridge regression | algo | tikhonov-regularisation kernel-method
$\hat\beta_\lambda=(X^TX+\lambda I)^{-1}X^Ty$, the minimiser of $\|y-X\beta\|^2+\lambda\|\beta\|^2$, defined for each $\lambda>0$ also if $p>n$. It shrinks the component along the $i$-th singular vector by $\frac{d_i^2}{d_i^2+\lambda}$. If $X$ has full column rank, some $\lambda>0$ has smaller mean squared error than least squares (Hoerl–Kennard). It is the posterior mean for a centred normal prior on $\beta$.
needs: least-squares singular-value-decomposition
Fano's method | algo | shannon-entropy
A lower bound for minimax risk. If $\theta_1,\dots,\theta_M\in\Theta$ satisfy $d(\theta_i,\theta_j)\ge2\delta$ for $i\ne j$ and $\frac1{M^2}\sum_{i,j}H(P_{\theta_i}\mid P_{\theta_j})\le I$, then $\inf_{\hat\theta}\sup_\theta E_\theta d(\hat\theta,\theta)\ge\delta\left(1-\frac{I+\log2}{\log M}\right)$. One chooses many well separated parameters whose laws are close. For $s$-sparse means it gives the factor $\log(p/s)$ in the minimax rate.
needs: minimax-risk relative-entropy
Spiked covariance model | def | statistical-computational-gap
Samples from $N(0,\Sigma)$ in $\mathbb R^p$ with $\Sigma=I+\sum_{i\le r}(\ell_i-1)v_iv_i^T$, $\ell_i>1$, $v_i$ orthonormal and $r$ fixed (Johnstone). It is the standard model for principal component analysis with $p/n\to c>0$, where the sample covariance matrix does not converge to $\Sigma$ in norm. If $v_1$ is assumed sparse, it can be estimated from fewer samples than leading eigenvectors need.
needs: multivariate-normal-distribution principal-component-analysis
Baik–Ben Arous–Péché transition | thm |
In the spiked covariance model with one spike $\ell$ and $p/n\to c$ the largest eigenvalue of the sample covariance matrix tends to $(1+\sqrt c)^2$, the edge of the Marchenko–Pastur law, if $\ell\le1+\sqrt c$, and to $\ell\left(1+\frac c{\ell-1}\right)$ if $\ell>1+\sqrt c$. For fixed $\ell$ below the threshold fluctuations are of Tracy–Widom type and order $n^{-2/3}$, above it normal of order $n^{-1/2}$.
needs: spiked-covariance-model marchenko-pastur-law tracy-widom-distribution
Matrix completion | algo | semidefinite-programming compressed-sensing
Recovers an $n\times n$ matrix of rank $r$ from the entries in a random set $\Omega$ by minimising the sum of singular values subject to agreement on $\Omega$, a convex problem (Candès–Recht). If the singular vectors are incoherent, i.e. have no large entries, $|\Omega|\ge Cnr\log^2n$ uniformly random entries suffice with high probability (Gross, Recht); at least of order $nr\log n$ are necessary.
needs: singular-value-decomposition convex-optimization
Approximate message passing | algo | spin-glass
For $y=Ax+w$, $A$ of size $m\times n$ with i.i.d. $N(0,\frac1m)$ entries, iterates $x^{t+1}=\eta_t(x^t+A^Tz^t)$, $z^t=y-Ax^t+\frac nm z^{t-1}\langle\eta_{t-1}'\rangle$, where $\langle\cdot\rangle$ averages over coordinates. The last term makes $x^t+A^Tz^t$ behave like $x$ plus normal noise, whose variance follows a scalar recursion as $m/n\to\delta$ (Donoho–Maleki–Montanari; proved by Bayati–Montanari). With soft thresholds it computes the Lasso.
needs: soft-thresholding multivariate-normal-distribution

## empirical-processes
Empirical process | def | brownian-bridge
For i.i.d. $X_i$ of law $P$ and empirical measure $P_n=\frac1n\sum_{i\le n}\delta_{X_i}$, the process $G_nf=\sqrt n(P_nf-Pf)$ indexed by a class $\mathcal F$ of square integrable functions. For finitely many $f$ it converges to a normal vector with covariance $P(fg)-P(f)P(g)$. The class is called Glivenko–Cantelli if $\sup_{\mathcal F}|P_nf-Pf|\to0$ almost surely. The class of all measurable sets is not, if $P$ has no atoms.
needs: law-of-large-numbers central-limit-theorem
Covering number | def | metric-geometry
$N(\varepsilon,T,d)$, the least number of balls of radius $\varepsilon$ that cover $T$; its logarithm is the metric entropy. Up to a factor 2 in $\varepsilon$ it equals the largest number of points at mutual distance greater than $\varepsilon$. For the unit ball of a norm on $\mathbb R^d$, $\varepsilon^{-d}\le N(\varepsilon)\le(1+\frac2\varepsilon)^d$. For functions on $[0,1]^d$ bounded with $s$ derivatives $\log N$ is of order $\varepsilon^{-d/s}$ in the uniform norm (Kolmogorov).
needs: metric-space
lean: Metric.coveringNumber
Rademacher complexity | def | banach-space-geometry
$R_n(\mathcal F)=E\sup_{f\in\mathcal F}\frac1n\sum_{i\le n}\varepsilon_if(X_i)$ with independent signs $\varepsilon_i$. Symmetrisation gives $E\sup_{\mathcal F}(P_nf-Pf)\le2R_n(\mathcal F)$. If $0\le f\le1$, then with probability $1-\delta$ all $f$ satisfy $Pf\le P_nf+2R_n(\mathcal F)+\sqrt{\frac{\log(1/\delta)}{2n}}$. For linear functions with $\|w\|\le B$ on $\|x\|\le R$ it is at most $BR/\sqrt n$, independently of the dimension.
needs: empirical-process azuma-hoeffding-inequality
Vapnik–Chervonenkis theorem | thm | pac-learning
For a class $\mathcal A$ of sets, countable for measurability, that cuts out at most $S(n)$ subsets of any $n$ points, $P(\sup_{\mathcal A}|P_n(A)-P(A)|>\varepsilon)\le8S(n)e^{-n\varepsilon^2/32}$. If $\mathcal A$ has VC dimension $d<\infty$, $S(n)\le(n+1)^d$, so convergence is uniform in $A$ and in $P$. If the dimension is infinite, for each $n$ some $P$ has $\sup_{\mathcal A}|P_n(A)-P(A)|$ near 1.
needs: empirical-process vapnik-chervonenkis-dimension
Dudley's entropy bound | thm | generic-chaining
For a centred separable Gaussian process with $d(s,t)^2=E(X_s-X_t)^2$, $E\sup_{t\in T}X_t\le C\int_0^\infty\sqrt{\log N(\varepsilon,T,d)}\,d\varepsilon$, $N$ the covering number, $C$ universal. It holds for all processes with sub-Gaussian increments with respect to $d$, hence bounds Rademacher complexities. The proof is by chaining along nets of radius $2^{-k}$. For stationary processes on compact groups it is sharp up to constants (Fernique).
needs: covering-number gaussian-process sub-gaussian-random-variable
Donsker class | def | donskers-theorem
A class $\mathcal F$ of functions for which the empirical process converges in law in $\ell^\infty(\mathcal F)$ to a tight centred Gaussian process with covariance $P(fg)-P(f)P(g)$. For $\mathcal F=\{1_{(-\infty,t]}\}$ and uniform $P$ on $[0,1]$ the limit is the Brownian bridge. Suitably measurable classes of sets with finite VC dimension are Donsker for every $P$ (Dudley). It yields limit laws for statistics that are smooth functions of $P_n$.
needs: empirical-process gaussian-process convergence-in-distribution
Empirical risk minimisation | algo | convex-optimization
Chooses $\hat f\in\mathcal F$ minimising $\frac1n\sum_i\ell(f(X_i),Y_i)$. Its excess risk $R(\hat f)-\inf_{\mathcal F}R$ is at most $2\sup_{\mathcal F}|R_n-R|$, so it is consistent if this supremum tends to 0. For binary classification with a class of VC dimension $d$ the excess risk is $O(\sqrt{d/n})$. Taking a larger $\mathcal F$ decreases $\inf_{\mathcal F}R$ but increases this error. For the 0–1 loss minimisation is NP-hard already for half-spaces.
needs: empirical-process
Kolmogorov–Smirnov test | algo |
Rejects the hypothesis that i.i.d. data have continuous distribution function $F$ for large $D_n=\sup_x|F_n(x)-F(x)|$, $F_n$ the empirical distribution function. Under the hypothesis the law of $D_n$ does not depend on $F$, and $P(\sqrt nD_n>x)\to2\sum_{k\ge1}(-1)^{k+1}e^{-2k^2x^2}$ (Kolmogorov 1933), the law of the maximum of $|b|$ for a Brownian bridge $b$. Every fixed alternative is detected as $n\to\infty$.
needs: hypothesis-testing glivenko-cantelli-theorem brownian-bridge
Boosting | algo | multiplicative-weights
Combines classifiers $h_t$ with values $\pm1$ into $\operatorname{sgn}\sum_t\alpha_th_t$. AdaBoost reweights the examples in each round, multiplying the weight of an example by $e^{-\alpha_ty_ih_t(x_i)}$ and normalising, $\alpha_t=\frac12\log\frac{1-\varepsilon_t}{\varepsilon_t}$, $\varepsilon_t$ the weighted error of $h_t$. If $\varepsilon_t\le\frac12-\gamma$ for all $t\le T$, the training error is at most $e^{-2\gamma^2T}$ (Freund–Schapire). Hence weak learnability implies PAC learnability (Schapire).
needs: pac-learning

## causal-inference
Conditional independence | def |
$X\perp Y\mid Z$ if $P(X\in A,Y\in B\mid Z)=P(X\in A\mid Z)P(Y\in B\mid Z)$ almost surely for all $A,B$; for densities, $p(x,y,z)=a(x,z)b(y,z)$. Neither independence nor conditional independence implies the other: two fair coins become dependent given their sum. It satisfies $X\perp(Y,W)\mid Z\Leftrightarrow X\perp Y\mid Z$ and $X\perp W\mid(Y,Z)$, the basis of graphical reasoning.
needs: independence conditional-expectation
lean: ProbabilityTheory.CondIndepFun, ProbabilityTheory.CondIndep
Markov random field | def | gibbs-measure
Variables $(X_v)_{v\in V}$ indexed by the vertices of a finite undirected graph such that $X_A\perp X_B\mid X_S$ whenever $S$ separates $A$ from $B$. For positive densities this follows from the pairwise condition that non-adjacent variables are independent given the rest. The Ising model is an example; for $N(\mu,\Sigma)$ with $\Sigma$ invertible, edges are the nonzero off-diagonal entries of $\Sigma^{-1}$.
needs: conditional-independence graph
Hammersley–Clifford theorem | thm | gibbs-measure
A strictly positive density $p$ on a finite product of discrete spaces is a Markov random field for a graph $G$ iff $p(x)=\frac1Z\prod_C\psi_C(x_C)$ with functions $\psi_C>0$ over the cliques $C$ of $G$. The proof is Möbius inversion of $\log p$ over subsets of vertices. Factorisation always implies the Markov property; the converse can fail without positivity, e.g. for a uniform law on 8 states of a 4-cycle (Moussouris).
needs: markov-random-field mobius-inversion
d-separation | def | do-calculus
In a directed acyclic graph a path is blocked by a set $Z$ if it contains a vertex $m\in Z$ at which its arrows form a chain or a fork, or a collider $\to m\leftarrow$ such that neither $m$ nor a descendant of $m$ is in $Z$. $X$ and $Y$ are d-separated by $Z$ if all paths between them are blocked. Then $X\perp Y\mid Z$ for every law that factors along the graph, and for no larger set of triples (Verma–Pearl, Geiger–Pearl).
needs: conditional-independence bayesian-network
Structural causal model | def | game-theory
Variables $V_i=f_i(V_{pa(i)},U_i)$ on a directed acyclic graph with functions $f_i$ and independent noise variables $U_i$. The observed law then factors along the graph. The intervention $do(V_j=v)$ replaces the $j$-th equation by $V_j=v$ and leaves the others unchanged, so $P(x\mid do(v_j))=\prod_{i\ne j}p(x_i\mid x_{pa(i)})$ for $x_j=v_j$. Different models can have the same observed law but different interventional laws.
needs: bayesian-network independence
Potential outcomes | def | structural-causal-model
For a binary treatment $T$ each unit has outcomes $Y(0),Y(1)$, of which only $Y=Y(T)$ is observed (Neyman, Rubin). The average treatment effect is $E[Y(1)-Y(0)]$. If $T$ is randomised, i.e. independent of $(Y(0),Y(1))$, it equals $E[Y\mid T=1]-E[Y\mid T=0]$. In observational data one assumes $(Y(0),Y(1))\perp T\mid X$ for measured covariates $X$ and $0<P(T=1\mid X)<1$.
needs: conditional-independence
Propensity score | thm | monte-carlo-integration
$e(X)=P(T=1\mid X)$ for a binary treatment $T$ and covariates $X$. If $(Y(0),Y(1))\perp T\mid X$ and $0<e(X)<1$, then $(Y(0),Y(1))\perp T\mid e(X)$ (Rosenbaum–Rubin 1983), so comparing units with equal score removes confounding by $X$. The average treatment effect is $E\left[\frac{TY}{e(X)}-\frac{(1-T)Y}{1-e(X)}\right]$, estimated by inverse probability weighting.
needs: potential-outcomes
Instrumental variable | def | least-squares
A variable $Z$ that affects $Y$ only through $X$ and is independent of the unobserved common causes of $X$ and $Y$. In the linear model $Y=\beta X+U$ with $\operatorname{Cov}(Z,U)=0\ne\operatorname{Cov}(Z,X)$, $\beta=\frac{\operatorname{Cov}(Z,Y)}{\operatorname{Cov}(Z,X)}$, while least squares is biased if $\operatorname{Cov}(X,U)\ne0$. For binary $Z,X$ with $X$ monotone in $Z$ this ratio is the average effect on those whose $X$ is changed by $Z$ (Imbens–Angrist).
needs: potential-outcomes variance-and-covariance
Markov equivalence of directed acyclic graphs | thm |
Two directed acyclic graphs on the same vertices imply the same conditional independences iff they have the same adjacencies and the same induced subgraphs $a\to c\leftarrow b$ with $a,b$ not adjacent (Verma–Pearl 1990). So $a\to b\to c$ and $a\leftarrow b\to c$ cannot be told apart by observation. If the observed law has no independences beyond those implied, the class can be recovered from data by the PC algorithm (Spirtes–Glymour).
needs: d-separation
Completeness of the do-calculus | thm |
For a causal graph in which some variables are unobserved, $P(y\mid do(x))$ is a functional of the observed law, for all structural models with that graph and positive observed law, iff it can be derived by the three rules of the do-calculus and the axioms of probability (Huang–Valtorta, Shpitser–Pearl 2006). An algorithm of Tian and Pearl's type decides this in polynomial time and returns the formula or an obstructing subgraph.
needs: do-calculus structural-causal-model
Belief propagation | algo | ldpc-code statistical-mechanics
Computes marginals of $p(x)\propto\prod_{ij}\psi_{ij}(x_i,x_j)\prod_i\psi_i(x_i)$ on a graph by messages $m_{i\to j}(x_j)\propto\sum_{x_i}\psi_{ij}\psi_i\prod_{k\ne j}m_{k\to i}(x_i)$, $k$ over neighbours of $i$. On trees it is exact after two passes (Pearl); for hidden Markov models it is the forward–backward algorithm. On graphs with cycles its fixed points are the critical points of the Bethe free energy (Yedidia–Freeman–Weiss).
needs: markov-random-field

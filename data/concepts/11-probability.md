## probability-theory
Probability space | def | measure-theory
$(\Omega,\mathcal F,P)$ with $P$ a measure of total mass 1 (Kolmogorov 1933). A random variable is a measurable map, its law the image measure, its expectation the integral.
Independence | def |
$P(A\cap B)=P(A)P(B)$; for $\sigma$-algebras for all choices of members. Pairwise independence of three events does not imply independence. The joint law of independent variables is the product measure.
Conditional expectation | def | functional-analysis
$E[X\mid\mathcal G]$, the $\mathcal G$-measurable variable with $\int_GE[X\mid\mathcal G]=\int_GX$ for $G\in\mathcal G$. On $L^2$ it is the orthogonal projection. On Borel spaces regular conditional distributions exist.
Central limit theorem | thm | fourier-analysis
For i.i.d. $X_i$ with mean $\mu$ and variance $\sigma^2\in(0,\infty)$, $\frac{S_n-n\mu}{\sigma\sqrt n}\to N(0,1)$ in law. For independent non-identical summands Lindeberg's condition suffices. The error is at most $CE|X-\mu|^3/\sigma^3\sqrt n$ (Berry–Esseen).
Law of large numbers | thm | ergodic-theory
For pairwise independent identically distributed integrable $X_i$, $\frac1n\sum_{i\le n}X_i\to E[X_1]$ almost surely (Etemadi). If $E|X_1|=\infty$, averages of i.i.d. variables do not converge almost surely to a finite limit.
Characteristic function | def | fourier-analysis
$\varphi_X(t)=E[e^{itX}]$. It determines the law, and pointwise convergence to a function continuous at 0 is equivalent to convergence in law (Lévy). Sums of independent variables give products.
Borel–Cantelli lemma | thm |
If $\sum P(A_n)<\infty$, almost surely only finitely many $A_n$ occur. If the $A_n$ are independent, or pairwise so, and $\sum P(A_n)=\infty$, almost surely infinitely many occur.
Bayes's theorem | thm | bayesian-statistics
$P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$ if $P(B)>0$. For densities, the posterior is proportional to likelihood times prior.
Normal distribution | def | malliavin-calculus
Density $\frac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}$. It maximises entropy for given variance. If a sum of independent variables is normal, so are the summands (Cramér). $X$ is standard normal iff $E[f'(X)-Xf(X)]=0$ for suitable $f$ (Stein).
Stable distribution | def | levy-processes
A law such that sums of independent copies are, after affine rescaling, of the same law. These are the possible limits of normalised i.i.d. sums, with index $\alpha\in(0,2]$; for $\alpha<2$ tails decay like $x^{-\alpha}$. $\alpha=1$ symmetric is the Cauchy law.
De Finetti's theorem | thm | bayesian-statistics graph-limits
An infinite sequence whose law is invariant under finite permutations is a mixture of i.i.d. sequences. For $n$ of $N$ exchangeable variables it holds up to an error of order $n^2/N$ in general (Diaconis–Freedman).

## stochastic-processes
Martingale | def | harmonic-analysis
$E|X_n|<\infty$ and $E[X_{n+1}\mid\mathcal F_n]=X_n$. If $\sup E|X_n|<\infty$, $X_n$ converges almost surely (Doob). $P(\max_{k\le n}|X_k|\ge\lambda)\le E|X_n|/\lambda$.
Stopping time | def |
$\tau$ with $\{\tau\le t\}\in\mathcal F_t$ for all $t$. $E[X_\tau]=E[X_0]$ for a martingale if $\tau$ is bounded, or $X$ uniformly integrable. Simple random walk reaches 1 almost surely, so some condition is needed.
Poisson process | def | queueing-theory
Counts points such that numbers in disjoint sets are independent and Poisson distributed with mean the intensity measure. On the line with constant intensity $\lambda$ the gaps are independent exponential variables of mean $1/\lambda$. It is the limit of superpositions of many sparse independent processes.
Stationary Gaussian process | def | functional-analysis
Centred Gaussian with covariance $r(t-s)$, the Fourier transform of a spectral measure. It is ergodic iff this measure has no atoms (Maruyama). On an interval continuity of paths is characterised by an entropy integral (Dudley, Fernique).
Determinantal point process | def | random-matrix-theory
Correlation functions $\rho_n(x_1,\dots,x_n)=\det(K(x_i,x_j))$. For a Hermitian, locally trace class $K$ it exists iff $0\le K\le1$ (Macchi, Soshnikov). Eigenvalues of GUE, zeros of Gaussian power series and uniform spanning trees are examples.
Optimal stopping | def | mathematical-finance
Maximise $E[G_\tau]$ over stopping times. The value process is the least supermartingale dominating $G$ (Snell). For Markov processes it solves a free boundary problem.

## brownian-motion
Donsker's theorem | thm | functional-analysis
For i.i.d. centred steps of variance 1 the interpolated paths $t\mapsto S_{nt}/\sqrt n$ converge in law on $C[0,1]$ to Brownian motion. The steps can be coupled to a Brownian motion with error $O(\log n)$ if they have exponential moments (Komlós–Major–Tusnády).
Recurrence and transience | thm | random-walks-groups
Simple random walk on $\mathbb Z^d$ returns to 0 almost surely iff $d\le2$ (Pólya). In $d=3$ the return probability is about $0.3405$. Two independent paths of Brownian motion intersect iff $d\le3$.
Local time | def | stochastic-calculus
$L^x_t=\lim\frac1{2\varepsilon}|\{s\le t:|B_s-x|<\varepsilon\}|$, jointly continuous for one-dimensional Brownian motion (Trotter). $|B_t|-L^0_t$ is a Brownian motion (Tanaka). As a process in $x$ at suitable times it is a squared Bessel process (Ray–Knight).

## markov-chains
Stationary distribution | def |
$\pi$ with $\pi P=\pi$. An irreducible chain on a countable set has one iff it is positive recurrent, then $\pi(x)=1/E_x[\tau_x^+]$. If $\pi(x)P(x,y)=\pi(y)P(y,x)$ the chain is reversible.
Metropolis–Hastings algorithm | algo | bayesian-statistics statistical-mechanics
Propose $y$ from $q(x,\cdot)$ and accept with probability $\min\left(1,\frac{\pi(y)q(y,x)}{\pi(x)q(x,y)}\right)$. The chain is reversible for $\pi$, known only up to a constant. Convergence rates depend on geometry of $\pi$.
Coupling | def | optimal-transport
Construction of two processes on one space with given laws. $\|P^n(x,\cdot)-P^n(y,\cdot)\|_{TV}\le P(X_n\ne Y_n)$, with equality for a maximal one. Propp and Wilson's coupling from the past samples exactly from $\pi$.
Mixing time | def | spectral-graph-theory
Least $n$ with $\max_x\|P^n(x,\cdot)-\pi\|_{TV}\le\frac14$. For reversible lazy chains it is between $(\frac1\gamma-1)\log 2$ and $\frac1\gamma\log\frac4{\pi_{\min}}$, $\gamma$ the spectral gap. Seven riffle shuffles bring 52 cards close to uniform (Bayer–Diaconis).

## stochastic-calculus
Itô's formula | thm |
$df(t,X_t)=\partial_tf\,dt+f'(X_t)dX_t+\frac12f''(X_t)d\langle X\rangle_t$ for a continuous semimartingale and $f\in C^{1,2}$. For example $B_t^2=2\int_0^tB\,dB+t$.
Stochastic differential equation | def | parabolic-pde
$dX=b(X)dt+\sigma(X)dB$. Weak solutions exist for bounded continuous coefficients (Skorokhod), and are unique in law for uniformly elliptic continuous $\sigma$ (Stroock–Varadhan). The law $p(t,x)$ satisfies the Fokker–Planck equation.
Girsanov's theorem | thm | mathematical-finance
Under $dQ=\exp(\int_0^T\theta dB-\frac12\int_0^T\theta^2dt)dP$ the process $B_t-\int_0^t\theta ds$ is a Brownian motion, if the density has expectation 1; sufficient is $E\exp(\frac12\int\theta^2)<\infty$ (Novikov).
Feynman–Kac formula | thm | schrodinger-operators
$u(t,x)=E_x[e^{-\int_0^tV(B_s)ds}f(B_t)]$ solves $u_t=\frac12\Delta u-Vu$, $u(0)=f$. It expresses ground state energies as large time limits and is a rigorous form of path integrals in imaginary time.
Ornstein–Uhlenbeck process | def | malliavin-calculus
$dX=-\theta Xdt+\sigma dB$, the only stationary Gaussian Markov process with continuous paths, up to affine change. Stationary law $N(0,\sigma^2/2\theta)$. Its generator has the Hermite polynomials as eigenfunctions.

## levy-processes
Galton–Watson process | def | random-graphs
Each individual has independently a random number of children with law $p$. The extinction probability is the least fixed point in $[0,1]$ of $\sum p_ks^k$. In the supercritical case $Z_n/m^n$ has a nonzero limit iff $\sum p_kk\log k<\infty$ (Kesten–Stigum).
Continuum random tree | def | metric-geometry
The random real tree coded by a normalised Brownian excursion (Aldous). It is the scaling limit of uniform trees with $n$ vertices and distances divided by $\sqrt n$, and has Hausdorff dimension 2.

## large-deviations
Cramér's theorem | thm | convex-analysis
For i.i.d. $X_i$ with $\Lambda(\theta)=\log Ee^{\theta X}$ finite near 0, $\frac1n\log P(\frac{S_n}n\ge x)\to-\Lambda^*(x)$ for $x>E[X]$, $\Lambda^*$ the Legendre transform.
Sanov's theorem | thm | information-theory
Empirical measures of i.i.d. samples from $\mu$ satisfy a large deviation principle with rate $H(\nu\mid\mu)$. Conditioned on a rare event, the empirical law concentrates near the measure minimising relative entropy.

## concentration-of-measure
Azuma–Hoeffding inequality | thm | randomized-algorithms
$P(X_n-X_0\ge t)\le\exp(-t^2/2\sum c_i^2)$ for a martingale with $|X_i-X_{i-1}|\le c_i$. For a function of independent variables changing by at most $c_i$ in the $i$-th one obtains $\exp(-2t^2/\sum c_i^2)$ (McDiarmid).
Logarithmic Sobolev inequality | thm | functional-analysis
$\int f^2\log\frac{f^2}{\int f^2d\gamma}d\gamma\le2\int|\nabla f|^2d\gamma$ for Gaussian $\gamma$ in any dimension (Gross). It is equivalent to hypercontractivity of the Ornstein–Uhlenbeck semigroup and implies Gaussian concentration.
Generic chaining | thm | metric-geometry
$E\sup_tX_t$ for a centred Gaussian process is comparable to $\gamma_2(T,d)=\inf\sup_t\sum2^{n/2}d(t,T_n)$, over sets with $|T_n|\le2^{2^n}$ (Talagrand, Fernique). It improves Dudley's entropy integral.

## random-matrix-theory
Wigner's semicircle law | thm | free-probability enumerative-combinatorics
The empirical eigenvalue distribution of $\frac1{\sqrt n}W$, with $W$ Hermitian with i.i.d. centred entries of variance 1 above the diagonal, converges to $\frac1{2\pi}\sqrt{4-x^2}dx$. The moments are Catalan numbers, counting noncrossing pairings.
Tracy–Widom distribution | def | isomonodromy
$F_2(s)=\exp(-\int_s^\infty(x-s)q(x)^2dx)$, $q''=xq+2q^3$, $q\sim\mathrm{Ai}$. It is the limit law of $n^{1/6}(\lambda_{\max}-2\sqrt n)$ for GUE, and occurs in growth models and longest increasing subsequences.
Gaussian unitary ensemble | def | orthogonal-polynomials
Hermitian matrices with density $\propto e^{-\operatorname{tr}H^2/2}$. The eigenvalues have density $\propto\prod_{i<j}(\lambda_i-\lambda_j)^2e^{-\sum\lambda_i^2/2}$. With exponent $\beta=1,2,4$ one has real, complex and quaternionic matrices; tridiagonal models exist for all $\beta>0$ (Dumitriu–Edelman).
Marchenko–Pastur law | thm | high-dimensional-statistics
For $X$ of size $p\times n$ with i.i.d. standardised entries and $p/n\to c$, the spectrum of $\frac1nXX^T$ tends to a law with density $\frac{\sqrt{(b-x)(x-a)}}{2\pi cx}$ on $[a,b]$, $a,b=(1\mp\sqrt c)^2$, with an atom at 0 if $c>1$.
Circular law | thm |
The eigenvalues of $\frac1{\sqrt n}X$, $X$ with i.i.d. complex entries of mean 0 and variance 1, are asymptotically uniformly distributed in the unit disc (Tao–Vu 2010 under this minimal hypothesis, after Ginibre, Girko and Bai).

## free-probability
Free independence | def | combinatorial-group-theory
Subalgebras $A_i$ with $\varphi(a_1\cdots a_n)=0$ if all $\varphi(a_k)=0$ and consecutive $a_k$ belong to different $A_i$. It determines joint moments. Subgroup algebras in a free product are free with respect to the trace.
Noncrossing partition | def | coxeter-groups
A partition of $\{1,\dots,n\}$ without $a<b<c<d$, $a\sim c$, $b\sim d$ in different blocks. There are Catalan many, forming a lattice; analogues exist for each finite Coxeter group. Free cumulants are defined by summing over them.

## percolation
Critical percolation threshold | def | graph-theory
$p_c=\inf\{p:P_p(\text{infinite cluster})>0\}$. $p_c(\mathbb Z^2)=\frac12$ for bonds. On a transitive graph $p_c<1$ iff growth is superlinear (Duminil-Copin–Goswami–Raoufi–Severo–Yadin). Benjamini and Schramm conjecture that nonuniqueness phases occur exactly on nonamenable graphs.
Fortuin–Kasteleyn model | def | exactly-solved-models
Edge configurations with weight $p^{o}(1-p)^{c}q^{k}$, $k$ the number of clusters. $q=1$ is percolation, integers $q\ge2$ give the Potts model. On $\mathbb Z^2$, for $q\ge1$, the critical point is $\frac{\sqrt q}{1+\sqrt q}$ (Beffara–Duminil-Copin), and the transition is continuous iff $q\le4$.
Self-avoiding walk | def | enumerative-combinatorics
A lattice path without repeated vertices. The number of length $n$ grows like $\mu^{n+o(n)}$. On the hexagonal lattice $\mu=\sqrt{2+\sqrt2}$ (Duminil-Copin–Smirnov). The scaling limit in the plane is conjectured to be $\mathrm{SLE}_{8/3}$.

## sle
Brownian map | def | enumerative-combinatorics
The scaling limit of uniform random triangulations or quadrangulations of the sphere with distances divided by $n^{1/4}$ (Le Gall, Miermont). It is homeomorphic to $S^2$ and has Hausdorff dimension 4. It is isometric to Liouville quantum gravity with $\gamma=\sqrt{8/3}$ (Miller–Sheffield).

## interacting-particles
Exclusion process | def | algebraic-combinatorics
Particles on $\mathbb Z$ jump to the right at rate $p$ and left at rate $q$ if the target is free. For $p>q$ the fluctuation of the current from a step is of order $t^{1/3}$ with Tracy–Widom law (Johansson; Tracy–Widom). With open boundaries the stationary state is a matrix product.

## kpz-universality
KPZ equation | def | rough-paths
$\partial_th=\nu\partial_x^2h+\frac\lambda2(\partial_xh)^2+\sqrt D\xi$. The square is ill defined; $h=\frac{2\nu}\lambda\log Z$ with $\partial_tZ=\nu\partial_x^2Z+\frac{\lambda\sqrt D}{2\nu}Z\xi$ is by definition the Cole–Hopf solution, and Hairer gave an intrinsic theory. The one-point law is known (Amir–Corwin–Quastel).
Longest increasing subsequence | thm | symmetric-functions
For a uniform permutation of $n$ the length is $2\sqrt n+n^{1/6}\chi$ with $\chi$ of Tracy–Widom law (Logan–Shepp, Vershik–Kerov, Baik–Deift–Johansson). By RSK it is the first row of a Plancherel random partition.

## random-walks-groups
Poisson boundary | def | von-neumann-algebras
The space representing bounded functions harmonic for a random walk on a group. For free groups it is the space of ends, for lattices in $SL_n(\mathbb R)$ the flag variety (Furstenberg). For abelian and nilpotent groups it is trivial (Choquet–Deny).

## mathematical-statistics
Maximum likelihood estimator | def | information-geometry
$\hat\theta=\arg\max_\theta\prod p_\theta(X_i)$. In regular models it is consistent and $\sqrt n(\hat\theta-\theta)\to N(0,I(\theta)^{-1})$. $-2\log$ of the likelihood ratio is asymptotically $\chi^2$ (Wilks).
Sufficient statistic | def |
$T(X)$ such that the conditional law of $X$ given $T$ does not depend on $\theta$; equivalently $p_\theta(x)=g_\theta(T(x))h(x)$. Conditioning an estimator on it does not increase quadratic risk (Rao–Blackwell). Among families with fixed support, bounded dimension of $T$ characterises exponential families.
Hypothesis testing | def | information-theory
A test rejects $H_0$ on a set of data. For simple hypotheses the test rejecting for large $p_1/p_0$ maximises power at given level (Neyman–Pearson). The sum of error probabilities is at least $1-\|P_0-P_1\|_{TV}$.
James–Stein estimator | thm | high-dimensional-statistics
For $X\sim N(\theta,I_d)$, $d\ge3$, $\left(1-\frac{d-2}{|X|^2}\right)X$ has smaller mean squared error than $X$ for every $\theta$. For $d\le2$ the estimator $X$ is admissible.
Principal component analysis | algo | linear-algebra
Projects data on the leading eigenvectors of the sample covariance matrix, the linear subspace of given dimension minimising squared distance. If $p/n\to c$, leading eigenvectors are correlated with those of a spiked population only for spikes above $1+\sqrt c$.
Nonparametric regression | def | function-spaces
Estimate $f$ in $Y_i=f(X_i)+\varepsilon_i$ from a smoothness class. For $s$ derivatives in dimension $d$ the minimax rate in squared $L^2$ error is $n^{-2s/(2s+d)}$ (Stone).
Bootstrap | algo | empirical-processes
Approximates the law of $T(X_1,\dots,X_n;P)$ by that of $T(X^*_1,\dots,X^*_n;\hat P_n)$, resampling with replacement (Efron). It is consistent for smooth functionals of means but fails for instance for the maximum of a sample.
Least squares | algo | linear-algebra
$\hat\beta=(X^TX)^{-1}X^Ty$. If errors are uncorrelated with equal variance it has the least variance among linear unbiased estimators (Gauss–Markov). Geometrically $X\hat\beta$ is an orthogonal projection.

## bayesian-statistics
Bernstein–von Mises theorem | thm |
In a regular model of fixed finite dimension with a prior having positive continuous density, the posterior of $\sqrt n(\theta-\hat\theta_n)$ converges in total variation to $N(0,I(\theta_0)^{-1})$. Credible sets are then asymptotically confidence sets.

## high-dimensional-statistics
Lasso | algo | convex-optimization signal-processing
$\arg\min\frac1{2n}\|y-X\beta\|^2+\lambda\|\beta\|_1$. The solution is sparse. With $\lambda\sim\sigma\sqrt{\log p/n}$ and compatibility conditions it achieves nearly the error of least squares on the true support.
Statistical–computational gap | conj | complexity-theory
A clique of size $k$ planted in $G(n,\frac12)$ is detectable for $k>2\log_2n$, but no polynomial-time algorithm is known for $k=o(\sqrt n)$. Lower bounds hold for sums of squares (Barak et al.) and low-degree polynomials.

## empirical-processes
PAC learning | def | complexity-theory
A class $\mathcal H$ is learnable if from $m(\varepsilon,\delta)$ i.i.d. examples of any law one finds with probability $1-\delta$ a hypothesis with error within $\varepsilon$ of the best. For binary classification this holds iff the VC dimension is finite.
Glivenko–Cantelli theorem | thm |
$\sup_x|F_n(x)-F(x)|\to0$ almost surely for the empirical distribution function. The probability that it exceeds $\varepsilon$ is at most $2e^{-2n\varepsilon^2}$ (Dvoretzky–Kiefer–Wolfowitz, Massart).

## causal-inference
Bayesian network | def | graph-theory
A law factoring as $\prod_ip(x_i\mid x_{pa(i)})$ along a directed acyclic graph. All conditional independences implied by this are read off by d-separation (Verma–Pearl, Geiger–Pearl). Exact inference is #P-hard in general and tractable for bounded tree-width.
Do-calculus | def |
Three rules transforming expressions with interventions $do(x)$, valid under separation conditions in modified graphs. If $Z$ satisfies the back-door criterion, $P(y\mid do(x))=\sum_zP(y\mid x,z)P(z)$.

## rough-paths
Path signature | def | hopf-algebras
$S(X)=(1,\int dX,\int\!\!\int dX\otimes dX,\dots)$ in the tensor algebra. It is multiplicative under concatenation and satisfies shuffle relations. It determines a path of bounded variation up to tree-like equivalence (Chen; Hambly–Lyons).

## gaussian-free-field
Liouville quantum gravity | def | conformal-field-theory sle
Random surface with area measure $e^{\gamma h}dz$, $h$ a Gaussian free field, $\gamma\in(0,2)$. Its metric was constructed by Ding, Dubédat, Dunlap, Falconet, Gwynne and Miller. Dimensions of random sets in it and in the Euclidean metric are related by a quadratic formula (KPZ).

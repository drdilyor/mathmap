# prob | Probability & Statistics | #b5dcff

## probability-theory | Probability theory | 3 | 60
near: measure-theory stochastic-processes mathematical-statistics
pre: measure-theory
thm: Strong law of large numbers; Central limit theorem; Kolmogorov's extension theorem; Kolmogorov's 0–1 law; De Finetti's theorem
Models randomness by a measure space $(\Omega,\mathcal F,P)$ with $P(\Omega)=1$; random variables are measurable functions and expectation is integration. Independence, conditional expectation and convergence in law distinguish it from general measure theory. If $X_1,X_2,\dots$ are independent and identically distributed with mean $\mu$ and variance $\sigma^2\in(0,\infty)$, then $\frac1n\sum X_i\to\mu$ almost surely and $\frac{\sum X_i-n\mu}{\sigma\sqrt n}\to N(0,1)$ in law.

## stochastic-processes | Stochastic processes & martingales | 3 | 60G
near: probability-theory markov-chains brownian-motion stochastic-calculus
pre: probability-theory
thm: Doob's martingale convergence theorem; Optional stopping theorem; Kolmogorov's continuity criterion; Doob–Meyer decomposition
Studies families $(X_t)_{t\in T}$ of random variables. A martingale with respect to a filtration satisfies $E[X_t\mid\mathcal F_s]=X_s$ for $s\le t$. A martingale bounded in $L^1$ converges almost surely, and in $L^1$ iff it is uniformly integrable. Under suitable integrability no stopping rule changes the expected value. If $E|X_t-X_s|^\alpha\le C|t-s|^{1+\beta}$ on an interval, $X$ has a modification with Hölder continuous paths of every exponent $<\beta/\alpha$. Stationary, Gaussian and point processes are other main classes.

## brownian-motion | Brownian motion | 2 | 60J65
near: stochastic-processes stochastic-calculus potential-theory sle levy-processes probability-theory
pre: stochastic-processes
thm: Wiener's existence theorem; Donsker's invariance principle; Lévy's characterisation; Law of the iterated logarithm
The Gaussian process with $B_0=0$, independent increments $B_t-B_s\sim N(0,t-s)$ and continuous paths. It is the scaling limit of every random walk with centred steps of finite variance. Paths are almost surely nowhere differentiable, Hölder continuous of each exponent below $1/2$, and have quadratic variation $t$. It is recurrent in dimension 1, neighbourhood recurrent in dimension 2, and transient from dimension 3 on. The solution of the Dirichlet problem is $u(x)=E_x[f(B_\tau)]$, with $\tau$ the exit time.

## markov-chains | Markov chains & mixing | 2 | 60J
near: stochastic-processes spectral-graph-theory random-walks-groups interacting-particles
pre: probability-theory linear-algebra
thm: Convergence to stationarity; Pólya's recurrence theorem; Diaconis–Shahshahani theorem; Cutoff phenomenon
Processes whose future depends on the past only through the present state. An irreducible, aperiodic chain on a finite state space with transition matrix $P$ has a unique stationary law $\pi=\pi P$, and $P^n(x,\cdot)\to\pi$ exponentially fast. For reversible chains the rate is governed by the spectral gap, which is related to conductance by Cheeger's inequality. Some chains converge abruptly: random transpositions mix $n$ cards at time $\frac12n\log n$. Such results underlie Markov chain Monte Carlo.

## stochastic-calculus | Stochastic calculus | 3 | 60H
near: brownian-motion parabolic-pde mathematical-finance rough-paths stochastic-control
pre: brownian-motion
thm: Itô's formula; Girsanov's theorem; Martingale representation theorem; Feynman–Kac formula; Yamada–Watanabe theorem
Defines $\int H\,dX$ for integrators such as Brownian motion, whose paths have infinite variation. Itô's formula contains a second-order term: $df(B_t)=f'(B_t)dB_t+\frac12f''(B_t)dt$. The equation $dX=b(X)dt+\sigma(X)dB$ has a unique strong solution for Lipschitz coefficients, and $X$ is a diffusion with generator $\frac12\sum(\sigma\sigma^T)_{ij}\partial_{ij}+\sum b_i\partial_i$. Changing the measure absolutely continuously changes the drift only. Semimartingales are the most general good integrators (Bichteler–Dellacherie).

## malliavin-calculus | Malliavin calculus & Gaussian analysis | 1 | 60H07
near: stochastic-calculus functional-analysis concentration-of-measure
pre: stochastic-calculus functional-analysis
thm: Malliavin's proof of Hörmander's theorem; Clark–Ocone formula; Nualart–Peccati fourth moment theorem; Nelson's hypercontractivity; Cameron–Martin theorem
Differential calculus on Wiener space. The derivative $D$ in directions of the Cameron–Martin space is a closed operator on $L^2$; its adjoint $\delta$ extends the Itô integral. If the Malliavin matrix of a smooth functional $F$ is invertible with inverse in all $L^p$, then $F$ has a smooth density; this gives a probabilistic proof of hypoellipticity. $L^2$ of Wiener space is the orthogonal sum of chaoses, and in a fixed chaos of order $\geq 2$, normalised convergence in law to $N(0,1)$ is equivalent to $E[F_n^4]\to3$.

## levy-processes | Lévy & branching processes | 1 | 60G51, 60J80
near: stochastic-processes brownian-motion analytic-combinatorics probability-theory
pre: stochastic-processes
thm: Lévy–Khinchin formula; Lévy–Itô decomposition; Kesten–Stigum theorem; Aldous's continuum random tree
A Lévy process has stationary independent increments and right-continuous paths with left limits. Its law is determined by $E[e^{i\theta X_1}]=\exp\big(ib\theta-\frac{\sigma^2\theta^2}2+\int(e^{i\theta x}-1-i\theta x1_{|x|<1})\nu(dx)\big)$, and it is a sum of drift, Brownian motion and jumps. Stable processes are the self-similar ones. A Galton–Watson process, excluding the case of exactly one child, dies out almost surely iff the mean offspring number is at most 1. Rescaled critical trees of finite variance converge to the continuum random tree.

## large-deviations | Large deviations | 2 | 60F10
near: probability-theory statistical-mechanics information-theory convex-analysis
pre: probability-theory
thm: Cramér's theorem; Sanov's theorem; Varadhan's lemma; Gärtner–Ellis theorem; Freidlin–Wentzell theory
Studies the exponential decay of probabilities of rare events. A family satisfies a large deviation principle with rate function $I$ if, roughly, $P(X_n\in A)\approx e^{-n\inf_AI}$. For means of independent variables $I(x)=\sup_\theta(\theta x-\log E[e^{\theta X}])$, a Legendre transform. For empirical measures the rate is relative entropy $H(\nu\mid\mu)$. Freidlin and Wentzell applied this to paths of diffusions with small noise and computed transition times between stable equilibria.

## concentration-of-measure | Concentration of measure | 2 | 60E15
near: probability-theory banach-space-geometry high-dimensional-statistics convex-geometry
pre: probability-theory
thm: Lévy's isoperimetric inequality; Talagrand's inequalities; McDiarmid's inequality; Gross's logarithmic Sobolev inequality; Marton's transport method
Shows that a function of many independent variables that depends little on each one is almost constant. If $f$ is 1-Lipschitz on $\mathbb R^n$ and $\gamma$ is the standard Gaussian measure, then $\gamma(|f-\int f|>t)\le2e^{-t^2/2}$, independently of $n$. Such bounds follow from isoperimetry, logarithmic Sobolev inequalities, transport inequalities or martingales. For suprema of Gaussian processes the expectation is determined up to constants by Talagrand's generic chaining.

## random-matrix-theory | Random matrix theory | 3 | 60B20, 15B52
near: free-probability orthogonal-polynomials kpz-universality quantum-chaos
pre: probability-theory linear-algebra
thm: Wigner's semicircle law; Tracy–Widom law; Universality (Erdős–Schlein–Yau, Tao–Vu); Circular law; Marchenko–Pastur law
Studies eigenvalues and eigenvectors of large matrices with random entries. For Hermitian $n\times n$ matrices with independent centred entries of variance $1/n$ the empirical spectral distribution converges to $\frac1{2\pi}\sqrt{4-x^2}\,dx$. For unitarily invariant ensembles eigenvalues form a determinantal process, and local statistics converge to the sine kernel in the bulk and the Airy kernel at the edge. These limits do not depend on the entry distribution. The largest eigenvalue fluctuates on scale $n^{-2/3}$.

## free-probability | Free probability | 1 | 46L54
near: von-neumann-algebras random-matrix-theory enumerative-combinatorics
pre: probability-theory von-neumann-algebras
thm: Voiculescu's asymptotic freeness; Free central limit theorem; Speicher's free cumulants; Haagerup–Thorbjørnsen theorem
Probability for noncommuting variables, where a probability space is a unital algebra with a state $\varphi$. Subalgebras are free if $\varphi(a_1\cdots a_n)=0$ whenever all $\varphi(a_i)=0$ and neighbouring $a_i$ come from different subalgebras; this models free products as independence models tensor products. The semicircle law replaces the Gaussian. Independent large unitarily invariant random matrices become free. The $R$-transform linearises free convolution, and noncrossing partitions replace all partitions. Free entropy gives results on free group factors.

## percolation | Percolation & lattice models | 2 | 60K35, 82B43
near: statistical-mechanics sle random-graphs interacting-particles
pre: probability-theory
thm: Harris–Kesten theorem; Smirnov's conformal invariance; Aizenman–Barsky/Menshikov sharpness; Duminil-Copin–Tassion proofs
Opens each edge of a lattice independently with probability $p$ and studies the infinite clusters. There is a critical value $p_c$ above which an infinite cluster exists almost surely, and it is unique on $\mathbb Z^d$. For bond percolation on $\mathbb Z^2$, $p_c=\frac12$ (Kesten). Below $p_c$ the cluster size has exponential tails. At $p_c$ there is no infinite cluster for $d=2$ (Harris, Kesten) and $d\ge11$ (Hara–Slade, Fitzner–van der Hofstad); for $3\le d\le10$ AI-assisted proofs with Lean formalisations were announced in 2026 and are not yet refereed. Critical site percolation on the triangular lattice has a conformally invariant limit.

## sle | Schramm–Loewner evolution & random surfaces | 1 | 60J67
near: brownian-motion percolation conformal-field-theory quasiconformal-maps
pre: brownian-motion complex-analysis
thm: Schramm's characterisation; Lawler–Schramm–Werner Mandelbrot's conjecture; Smirnov's theorem; Miller–Sheffield, Le Gall, Miermont on Brownian map
$\mathrm{SLE}_\kappa$ is the random curve in the upper half-plane produced by Loewner's equation $\partial_tg_t(z)=\frac2{g_t(z)-W_t}$ with $W_t=\sqrt\kappa B_t$. By Schramm these are the only conformally invariant random curves with the domain Markov property. The curve is simple iff $\kappa\le4$, space-filling for $\kappa\ge8$, and has dimension $\min(1+\kappa/8,2)$. It describes interfaces: $\kappa=2$ loop-erased random walk, $3$ Ising, $6$ percolation, $8$ uniform spanning tree. Uniform random planar maps converge to the Brownian map.

## gaussian-free-field | Gaussian free field & multiplicative chaos | 1 | 60G15, 60G60
near: sle conformal-field-theory random-matrix-theory
pre: brownian-motion function-spaces
thm: Kahane's theory of multiplicative chaos; KPZ formula (Duplantier–Sheffield); DOZZ formula (Kupiainen–Rhodes–Vargas)
The Gaussian random distribution $h$ on a domain $D$ with covariance the Green function of the Laplacian; in one dimension it is the Brownian bridge. In the plane it is conformally invariant and is not a function but a distribution of every negative regularity. Measures $e^{\gamma h}dz$, $0<\gamma<2$, are defined by renormalisation and are random area measures of Liouville quantum gravity. Characteristic polynomials of random matrices and the zeta function on the critical line show the same logarithmically correlated behaviour.

## interacting-particles | Interacting particle systems | 1 | 60K35, 82C22
near: percolation markov-chains kpz-universality statistical-mechanics stochastic-processes
pre: markov-chains
thm: Liggett's theorem; Hydrodynamic limits (Kipnis–Landim, Varadhan); Harris's contact process theorem
Studies Markov processes with infinitely many locally interacting components, such as the voter model, the contact process and exclusion processes. In the simple exclusion process particles on $\mathbb Z^d$ perform random walks and jumps to occupied sites are suppressed; the extremal translation-invariant stationary laws are product Bernoulli measures. Under rescaling the empirical density converges to a deterministic solution of a PDE: the heat equation in the symmetric case and Burgers's equation in the asymmetric one.

## kpz-universality | KPZ universality | 1 | 60K35, 82C22
near: random-matrix-theory interacting-particles spdes symmetric-functions
pre: random-matrix-theory interacting-particles
thm: Baik–Deift–Johansson theorem; Matetski–Quastel–Remenik KPZ fixed point; Dauvergne–Ortmann–Virág directed landscape
Concerns random growing interfaces with fluctuations of order $t^{1/3}$ and spatial correlation at scale $t^{2/3}$. The length $\ell_n$ of the longest increasing subsequence of a uniform permutation satisfies $\frac{\ell_n-2\sqrt n}{n^{1/6}}\to TW_2$, the limit law of the largest eigenvalue of Hermitian random matrices. The proof uses exactly solvable structure from Schur functions and determinantal processes. The KPZ equation is $\partial_th=\partial_x^2h+(\partial_xh)^2+\xi$. Universality for general models is conjectural.

## rough-paths | Rough paths & regularity structures | 1 | 60L
near: stochastic-calculus spdes hopf-algebras
pre: stochastic-calculus
thm: Lyons's universal limit theorem; Hairer's reconstruction theorem; Gubinelli–Imkeller–Perkowski paracontrolled calculus
Solves $dY=f(Y)\,dX$ for paths $X$ of low regularity. If $X$ is only $\alpha$-Hölder with $\alpha\le\frac12$, the solution is not a continuous function of $X$, but it is one of $X$ enhanced with its iterated integrals up to order $\lfloor1/\alpha\rfloor$. This separates probability from analysis. Hairer's regularity structures generalise the idea to functions of several variables, with local expansions in abstract monomials, and give meaning to singular equations such as KPZ and $\Phi^4_3$ after renormalisation.

## spdes | Stochastic PDEs | 1 | 60H15
near: rough-paths parabolic-pde kpz-universality quantum-field-theory
pre: stochastic-calculus parabolic-pde
thm: Da Prato–Zabczyk theory; Hairer's solution of the KPZ equation; Hairer–Mattingly ergodicity of 2D stochastic Navier–Stokes
Studies partial differential equations with random forcing, often space–time white noise $\xi$, a distribution of parabolic regularity $-\frac{d+2}2-\varepsilon$. The stochastic heat equation $u_t=\Delta u+\xi$ has function-valued solutions only for $d=1$. For nonlinear equations in higher dimension products are undefined and infinite counterterms must be subtracted. The dynamical $\Phi^4_3$ model $u_t=\Delta u-u^3+\infty u+\xi$ has the Euclidean quantum field $\Phi^4_3$ as invariant measure.

## random-walks-groups | Random walks on groups | 1 | 60B15, 20F69
near: markov-chains geometric-group-theory ergodic-theory
pre: markov-chains group-theory
thm: Kesten's amenability criterion; Varopoulos's theorem; Furstenberg's Poisson boundary; Kaimanovich–Vershik entropy criterion
Studies products $X_n=g_1\cdots g_n$ of independent random elements of a group and their relation to its geometry. For a symmetric finitely supported generating measure the return probability decays exponentially iff the group is not amenable. The walk is recurrent iff the group is finite or virtually $\mathbb Z$ or $\mathbb Z^2$. The Poisson boundary represents bounded harmonic functions and is trivial iff the asymptotic entropy vanishes (for finite entropy). For random matrix products the top Lyapunov exponent is positive under Furstenberg's conditions.

## mathematical-statistics | Mathematical statistics | 3 | 62
near: probability-theory high-dimensional-statistics bayesian-statistics empirical-processes
pre: probability-theory
thm: Neyman–Pearson lemma; Cramér–Rao bound; Rao–Blackwell theorem; Le Cam's local asymptotic normality; Stein's paradox
Infers properties of an unknown distribution $P_\theta$, $\theta\in\Theta$, from samples. A decision rule is judged by its risk $R(\theta,\delta)=E_\theta L(\theta,\delta(X))$, compared by admissibility, minimaxity or average risk. The likelihood ratio test is most powerful for two simple hypotheses. In regular models the maximum likelihood estimator satisfies $\sqrt n(\hat\theta_n-\theta)\to N(0,I(\theta)^{-1})$, which is asymptotically optimal in a precise sense. The sample mean of a normal vector in dimension $\ge3$ is inadmissible for squared error.

## bayesian-statistics | Bayesian statistics | 1 | 62F15, 62C10
near: mathematical-statistics markov-chains
pre: mathematical-statistics
thm: De Finetti's theorem; Bernstein–von Mises theorem; Doob's and Schwartz's consistency theorems; Complete class theorem
Treats the parameter as random with a prior law $\pi$; inference is based on the posterior $\pi(\theta\mid x)\propto p_\theta(x)\pi(\theta)$. An infinite exchangeable sequence is a mixture of i.i.d. sequences, which gives a representation of prior and likelihood. In regular finite-dimensional models the posterior approaches a normal law centred at an efficient estimator, independently of the prior. In infinite dimensions this may fail and consistency depends on the prior (Diaconis–Freedman). Posteriors are computed by Markov chain Monte Carlo.

## high-dimensional-statistics | High-dimensional statistics | 2 | 62H, 62J07
near: mathematical-statistics concentration-of-measure random-matrix-theory signal-processing convex-optimization
pre: mathematical-statistics concentration-of-measure
thm: Oracle inequalities for the Lasso (Bickel–Ritov–Tsybakov); Baik–Ben Arous–Péché transition; Fano-type minimax lower bounds
Studies estimation when the number $p$ of parameters is comparable to or larger than the sample size $n$, where classical asymptotics fail. In the linear model $y=X\beta+\varepsilon$ with $\beta$ having $s$ nonzero entries, $\ell^1$-penalised least squares has squared error of order $\sigma^2s\log p/n$ under restricted eigenvalue conditions. When $p/n\to c$, sample covariance eigenvalues are spread out, and a spike in the population covariance is visible only above a threshold. Some problems show a gap between statistical and computational limits.

## empirical-processes | Empirical processes & learning theory | 2 | 60F17, 62G, 68Q32
near: mathematical-statistics concentration-of-measure theory-deep-learning
pre: probability-theory mathematical-statistics
thm: Glivenko–Cantelli theorem; Vapnik–Chervonenkis theorem; Dudley's entropy bound; Fundamental theorem of PAC learning
Studies the deviations $\sup_{f\in\mathcal F}\left|\frac1n\sum f(X_i)-Ef(X)\right|$ uniformly over a class of functions. For a class of sets uniform convergence over all distributions holds, under measurability conditions, iff the Vapnik–Chervonenkis dimension is finite. Equivalently, a binary class is PAC learnable iff its VC dimension $d$ is finite, with sample size of order $(d+\log\frac1\delta)/\varepsilon^2$ in the agnostic case. Rademacher complexity and chaining give sharper bounds. Donsker classes satisfy a uniform central limit theorem.

## causal-inference | Causal inference & graphical models | 1 | 62D20, 62H22
near: mathematical-statistics graph-theory probability-theory
pre: mathematical-statistics
thm: Hammersley–Clifford theorem; Completeness of the do-calculus; Rosenbaum–Rubin propensity score theorem; Verma–Pearl Markov equivalence
Graphical models express conditional independence by separation in a graph: a positive density is Markov with respect to an undirected graph iff it factors over cliques. In a structural causal model on a directed acyclic graph, an intervention $do(X=x)$ replaces the equation of $X$, and in general $P(y\mid do(x))\ne P(y\mid x)$. Pearl's rules decide whether interventional laws can be computed from observational ones; they are complete (Huang–Valtorta, Shpitser–Pearl). Two such graphs imply the same independences iff they share skeleton and v-structures.

## classical-mechanics
Noether's theorem | thm | lie-groups
Each one-parameter group of symmetries of an action functional gives a conserved quantity: time translation energy, space translation momentum, rotation angular momentum. For infinite-dimensional symmetry groups one obtains identities among the equations of motion instead.
Lagrangian mechanics | def | calculus-of-variations
Motions are critical points of $\int L(q,\dot q,t)dt$ with fixed ends: $\frac d{dt}\partial_{\dot q}L=\partial_qL$. For $L=T-V$ these are Newton's equations. The formulation is invariant under changes of coordinates on configuration space.
Hamilton's equations | def | hamiltonian-systems
$\dot q=\partial_pH$, $\dot p=-\partial_qH$, with $H=\langle p,\dot q\rangle-L$. The flow preserves $\sum dp_i\wedge dq_i$, hence volume (Liouville). $\dot f=\{f,H\}$ for observables.
Poisson bracket | def | poisson-geometry lie-algebras
$\{f,g\}=\sum\partial_{q_i}f\,\partial_{p_i}g-\partial_{p_i}f\,\partial_{q_i}g$. It is a Lie bracket and a derivation in each argument. $f$ is conserved iff $\{f,H\}=0$, and the bracket of conserved quantities is conserved.
Kepler problem | def | ode
Motion in the potential $-k/r$. Bounded orbits are ellipses with a focus at the centre. Besides angular momentum the Laplace–Runge–Lenz vector is conserved, giving symmetry $SO(4)$ for negative energy. Only $-k/r$ and $kr^2$ have all bounded orbits closed (Bertrand).

## quantum-mechanics
Schrödinger equation | def | dispersive-pde
$i\hbar\partial_t\psi=H\psi$, $H=-\frac{\hbar^2}{2m}\Delta+V$. If $H$ is self-adjoint then $\psi(t)=e^{-itH/\hbar}\psi(0)$ is unitary, so $\int|\psi|^2$ is conserved. Eigenfunctions of $H$ are the stationary states.
Canonical commutation relations | def | orbit-method
$[Q_j,P_k]=i\hbar\delta_{jk}$, not realisable by bounded operators. In exponentiated form the irreducible representation is unique for finitely many degrees of freedom (Stone–von Neumann). $\Delta Q\,\Delta P\ge\hbar/2$.
Harmonic oscillator | def | orthogonal-polynomials
$H=\frac12(P^2+Q^2)=a^*a+\frac12$, $[a,a^*]=1$, with simple eigenvalues $n+\frac12$ and Hermite functions as eigenvectors. Free quantum fields are infinite collections of oscillators.
Spin | def | lie-groups
Projective representations of $SO(3)$ are representations of $SU(2)$; the irreducible ones have dimension $2s+1$, $s\in\frac12\mathbb Z_{\ge0}$. For spin $\frac12$ observables are real combinations of the identity and the Pauli matrices. Rotation by $2\pi$ acts as $(-1)^{2s}$.
Density operator | def | quantum-information
A positive operator $\rho$ of trace 1, with expectation $\operatorname{tr}(\rho A)$. Pure states are rank one projections. By Gleason's theorem these are all the countably additive probability assignments to closed subspaces for $\dim H\ge3$, $H$ separable.
Path integral | def | stochastic-calculus
The formal expression $\int e^{iS[q]/\hbar}\mathcal Dq$ for the propagator (Feynman). There is no such complex measure (Cameron). In imaginary time it is the Wiener integral of the Feynman–Kac formula; in real time it is a limit of products (Trotter).

## schrodinger-operators
Anderson localisation | thm | probability-theory
For $-\Delta+\lambda V$ on $\mathbb Z^d$ with i.i.d. potential of bounded density, for large $\lambda$ the spectrum is pure point with exponentially decaying eigenfunctions (Fröhlich–Spencer, Aizenman–Molchanov). For $d=1$ this holds for all $\lambda\ne0$; for $d=2$ it is conjectured, and for $d\ge3$ absolutely continuous spectrum is conjectured at small $\lambda$. Proofs of both, for uniformly distributed potentials, were announced in September 2026 (OpenAI, not yet refereed).
Hofstadter butterfly | def | noncommutative-geometry fractal-geometry
The spectrum of $(Hu)_n=u_{n+1}+u_{n-1}+2\lambda\cos2\pi(\theta+n\alpha)u_n$ as a function of $\alpha$. For irrational $\alpha$, $\lambda\ne0$ it is a Cantor set (Avila–Jitomirskaya) of measure $4|1-|\lambda||$.
Stability of matter | thm | functional-analysis
The ground state energy of $N$ electrons and $K$ nuclei with Coulomb interaction is at least $-C(N+K)$ for bounded nuclear charges (Dyson–Lenard, Lieb–Thirring). It relies on the Pauli principle; for bosons it behaves like $-N^{5/3}$ with fixed nuclei, and like $-N^{7/5}$ if the nuclei too are mobile bosons.
Scattering theory | def | hyperbolic-pde
Compares $e^{-itH}$ with $e^{-itH_0}$ by $\Omega_\pm=\operatorname{s-lim}e^{itH}e^{-itH_0}$. If their ranges agree with the absolutely continuous subspace, $S=\Omega_+^*\Omega_-$ is unitary. It holds for potentials decaying faster than $|x|^{-1}$ (Agmon, Enss); Coulomb forces need modification.

## statistical-mechanics
Ising model | def | percolation
Spins $\pm1$ on a lattice with weight $\exp(\beta\sum_{x\sim y}\sigma_x\sigma_y)$. On $\mathbb Z^2$ $\beta_c=\frac12\log(1+\sqrt2)$ and magnetisation $(1-\sinh^{-4}2\beta)^{1/8}$ above it (Onsager, Yang). In dimension 1 there is no transition; for $d=3$ there is no exact solution, but the transition is continuous (Aizenman–Duminil-Copin–Sidoravicius).
Gibbs measure | def | probability-theory
$\mu\propto e^{-\beta H}$ in finite volume. In infinite volume, a measure whose conditional laws given the outside are of this form (Dobrushin, Lanford, Ruelle). They form a Choquet simplex, and more than one element means a phase transition.
Phase transition | def | asymptotic-analysis
A point where the free energy $\lim\frac1{|\Lambda|}\log Z_\Lambda$ is not analytic in the parameters. In finite volume it is analytic. Zeros of $Z$ in the complex plane accumulate there; for ferromagnetic Ising models they lie on the unit circle in $e^{-2h}$ (Lee–Yang).
Spin glass | def | concentration-of-measure
Models with random couplings, such as $H(\sigma)=\frac1{\sqrt N}\sum g_{ij}\sigma_i\sigma_j$. The limiting free energy is given by Parisi's variational formula (Guerra, Talagrand 2006), and the Gibbs measure is asymptotically ultrametric in a generic version (Panchenko).
Mermin–Wagner theorem | thm |
In dimension $\le2$ systems with compact continuous symmetry and short-range smooth interactions have no Gibbs state breaking it. The two-dimensional XY model still has a transition from exponential to power decay of correlations (Fröhlich–Spencer).

## exactly-solved-models
Dimer model | def | real-algebraic-geometry
Random perfect matchings of a planar graph. The partition function is $|\operatorname{Pf}K|$ for a signed adjacency matrix (Kasteleyn). For the $2m\times2n$ grid it is $\prod_{j=1}^m\prod_{k=1}^n\left(4\cos^2\frac{\pi j}{2m+1}+4\cos^2\frac{\pi k}{2n+1}\right)$. Height fluctuations are a Gaussian free field.
Bethe ansatz | algo | quantum-groups
Eigenvectors of the Heisenberg chain $\sum\vec\sigma_i\cdot\vec\sigma_{i+1}$ as superpositions of plane waves whose momenta satisfy algebraic equations. The algebraic version uses the Yang–Baxter equation. Completeness of the solutions is subtle.
Six-vertex model | def | enumerative-combinatorics
Orientations of $\mathbb Z^2$ with two arrows in and two out at each vertex, with weights $a,b,c$. The phase depends on $\Delta=\frac{a^2+b^2-c^2}{2ab}$. With domain wall boundary $Z$ is a determinant (Izergin–Korepin), and for $a=b=c$ counts alternating sign matrices.

## renormalization
Renormalisation group | def | dynamical-systems
The action of rescaling on a space of models. Critical models flow to a fixed point; the eigenvalues of the linearisation there determine the critical exponents, which explains universality. It is rigorous for hierarchical models and some small couplings.
Feynman diagram | def | graph-theory
A graph labelling a term in the expansion of $\int e^{-\frac12\langle x,Ax\rangle+\lambda V(x)}dx$ by Wick's theorem, with weight one over the order of the automorphism group. The series usually has radius of convergence 0 and is asymptotic.

## quantum-field-theory
Wightman axioms | def | distribution-theory
A Hilbert space with a unitary representation of the Poincaré group with spectrum in the forward cone, an invariant vacuum, and covariant operator-valued distributions that commute or anticommute at spacelike distance. They imply the spin–statistics and CPT theorems.
Yang–Mills mass gap | conj | gauge-theory
Construct quantum Yang–Mills theory on $\mathbb R^4$ for each compact simple group satisfying axioms at least as strong as Wightman's, and show that the spectrum of the Hamiltonian is contained in $\{0\}\cup[m,\infty)$, $m>0$. It is a Millennium problem. A proof of the existence part, without the mass gap, was announced in October 2026 (OpenAI, not yet refereed); the mass gap is open.
Osterwalder–Schrader theorem | thm | probability-theory
Euclidean invariant, symmetric correlation functions with reflection positivity and growth bounds are the analytic continuation of a Wightman theory. Random fields such as $\Phi^4_2$ and $\Phi^4_3$ thereby give quantum fields.
Haag–Kastler axioms | def | operator-algebras
A net $\mathcal O\mapsto\mathcal A(\mathcal O)$ of C*- or von Neumann algebras on spacetime regions, monotone, covariant, and commuting for spacelike separated regions. Superselection sectors form a tensor category, dual to a compact group in dimension 4 (Doplicher–Roberts).

## conformal-field-theory
Verlinde formula | thm | vector-bundles-moduli
Fusion multiplicities are $N_{ij}^k=\sum_s\frac{S_{is}S_{js}\overline{S_{ks}}}{S_{0s}}$, $S$ the matrix of $\tau\mapsto-1/\tau$ on characters. It gives the dimension of spaces of nonabelian theta functions on curves of genus $g$ as $\sum_sS_{0s}^{2-2g}$ (Faltings, Tsuchiya–Ueno–Yamada).
Knizhnik–Zamolodchikov equations | def | braid-groups quantum-groups
$\kappa\partial_{z_i}\Phi=\sum_{j\ne i}\frac{\Omega_{ij}}{z_i-z_j}\Phi$, a flat connection on configuration space with values in tensor products of $\mathfrak g$-modules. Its monodromy is given by $R$-matrices of $U_q(\mathfrak g)$, $q=e^{\pi i/\kappa}$ up to normalisation (Drinfeld, Kohno).
Conformal bootstrap | algo | convex-optimization
Uses associativity of the operator product to constrain dimensions and coefficients. In dimension 2 it solves the minimal models. In dimension 3 semidefinite programming yields numerical bounds that isolate the Ising exponents to several digits.

## tqft
Cobordism hypothesis | thm | infinity-categories
Framed fully extended $n$-dimensional theories with values in a symmetric monoidal $(\infty,n)$-category correspond to its fully dualisable objects by evaluation at a point (Baez–Dolan; Lurie's detailed sketch 2009; proofs by Grady–Pavlov and others).
Frobenius algebra | def | ring-theory
A finite-dimensional algebra with a functional $\varepsilon$ such that $\varepsilon(ab)$ is nondegenerate; equivalently algebra and coalgebra structures with $\Delta$ a bimodule map. Commutative ones are 2D oriented theories: the value on a surface of genus $g$ is $\varepsilon(\omega^g)$ with $\omega$ the handle element.
Chern–Simons theory | def | quantum-topology
The gauge theory with action the Chern–Simons functional. Witten related its path integral to the Jones polynomial; Reshetikhin and Turaev constructed the invariants from quantum groups at roots of unity. State spaces are sections of line bundles on moduli of flat connections.

## topological-phases
Quantum Hall effect | thm | characteristic-classes
The Hall conductance of a gapped two-dimensional electron system is $\frac{e^2}h$ times an integer, a Chern number of the bundle of occupied states (TKNN). For disordered systems it is an index (Bellissard, Avron–Seiler–Simon).
Toric code | def | coding-theory
Kitaev's Hamiltonian $-\sum_vA_v-\sum_pB_p$ with $A_v=\prod\sigma^x$, $B_p=\prod\sigma^z$ on edges of a lattice. On a surface of genus $g$ the ground space has dimension $4^g$, indistinguishable by local operators. Excitations are anyons.
Lieb–Robinson bound | thm | hyperbolic-pde
For lattice systems with short-range interaction $\|[A(t),B]\|\le C\|A\|\|B\|e^{-(d-v|t|)/\xi}$, $d$ the distance of supports. Correlations in ground states with a spectral gap decay exponentially (Hastings–Koma, Nachtergaele–Sims).

## general-relativity
Einstein field equations | def | lorentzian-geometry
$R_{\mu\nu}-\frac12Rg_{\mu\nu}+\Lambda g_{\mu\nu}=8\pi T_{\mu\nu}$. They are the Euler–Lagrange equations of $\int(R-2\Lambda)dV$ plus matter. In dimension 4 the left side is the only symmetric divergence-free tensor depending on two derivatives of $g$ (Lovelock).
Schwarzschild and Kerr metrics | def | special-functions
Kerr's family of vacuum solutions with mass $M$ and angular momentum $aM$; $a=0$ is Schwarzschild. For $|a|<M$ they contain a black hole. They are the only stationary, asymptotically flat analytic vacuum black holes with connected nondegenerate horizon (Carter, Robinson, Hawking).
Positive mass theorem | thm | geometric-analysis
An asymptotically flat complete Riemannian 3-manifold of nonnegative scalar curvature has mass $m\ge0$, with $m=0$ only for $\mathbb R^3$ (Schoen–Yau by minimal surfaces, Witten by spinors). With a horizon of area $A$, $m\ge\sqrt{A/16\pi}$.
Cosmic censorship | conj | hyperbolic-pde
Weak: generic asymptotically flat data have a complete null infinity, so singularities are hidden in black holes. Strong: the maximal development of generic data is inextendible. The $C^0$ form of the latter is false for Kerr (Dafermos–Luk).

## twistor-theory
Penrose transform | thm | sheaf-theory
$H^1(U',\mathcal O(-2h-2))$ on a region of $\mathbb P^3$ is isomorphic to solutions of the massless field equations of helicity $h$ on the corresponding region of complexified Minkowski space, under topological conditions.

## quantum-chaos
Quantum ergodicity theorem | thm | microlocal-analysis
If the geodesic flow of a compact Riemannian manifold is ergodic, there is a density one subsequence of eigenfunctions with $\langle A\varphi_j,\varphi_j\rangle\to\int_{S^*M}\sigma_A$ for each pseudodifferential operator of order 0 (Shnirelman, Zelditch, Colin de Verdière).
Berry–Tabor and BGS conjectures | conj | random-matrix-theory
High-energy level spacings of generic integrable systems follow Poisson statistics (Berry–Tabor); those of chaotic systems follow random matrix statistics (Bohigas–Giannoni–Schmit). Pair correlation is Poissonian for almost all flat tori (Sarnak).

## supergeometry
Berezin integral | def | linear-algebra
$\int d\theta\,(a+b\theta)=b$; a change of odd variables multiplies by the inverse determinant. $\int e^{\frac12\theta^TA\theta}d\theta=\operatorname{Pf}A$, whereas the Gaussian integral over even variables gives $(\det A)^{-1/2}$.

## factorization-algebras
Batalin–Vilkovisky formalism | def | homological-algebra poisson-geometry
Fields, ghosts and antifields form a graded space with a symplectic form of degree $-1$; the action satisfies $\{S,S\}=0$, and its quantisation $\{S,S\}+2\hbar\Delta S=0$. Then $\int_Le^{S/\hbar}$ does not depend on the choice of gauge fixing within a homology class of Lagrangians.

## quantization
Deformation quantisation | def | hochschild-homology
An associative product $f\star g=fg+\sum_{k\ge1}\hbar^kB_k(f,g)$ on $C^\infty(M)[[\hbar]]$ with $B_k$ bidifferential and $B_1(f,g)-B_1(g,f)=\{f,g\}$ up to a constant factor. On symplectic manifolds classes are parametrised by $H^2(M)[[\hbar]]$.

## string-mathematics
Topological recursion | algo | random-matrix-theory algebraic-curves
From a spectral curve with functions $x,y$ defines forms $\omega_{g,n}$ recursively by residues at branch points (Chekhov–Eynard–Orantin). It gives matrix model expansions, Weil–Petersson volumes, Hurwitz numbers and Gromov–Witten invariants of toric Calabi–Yau threefolds.

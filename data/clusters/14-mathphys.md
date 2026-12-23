# mp | Mathematical Physics | #b8664a

## classical-mechanics | Classical mechanics | 2 | 70
near: hamiltonian-systems symplectic-geometry calculus-of-variations
pre: ode smooth-manifolds
thm: Noether's theorem; Liouville's theorem; Chenciner–Montgomery figure-eight orbit; Xia's non-collision singularities
Lagrangian mechanics describes motion on a manifold $Q$ by critical points of $\int L(q,\dot q)\,dt$, Hamiltonian mechanics by the flow of $H$ on $T^*Q$; they are related by the Legendre transform if $L$ is hyperregular. Each one-parameter group of symmetries of $L$ gives a conserved quantity. The planar and spatial $N$-body problem is integrable for $N=2$; for $N=3$ Bruns and Poincaré excluded further algebraic, respectively analytic, integrals. Rigid body motion is the geodesic flow of a left-invariant metric on $SO(3)$.

## quantum-mechanics | Quantum mechanics | 3 | 81Q
near: schrodinger-operators operator-theory quantum-information quantization
pre: functional-analysis classical-mechanics
thm: Stone–von Neumann theorem; Spectral theorem; Wigner's theorem; Gleason's theorem; Kochen–Specker theorem
Pure states are unit vectors in a Hilbert space up to phase, observables are self-adjoint operators, and evolution is $i\hbar\dot\psi=H\psi$. The spectral measure of an observable gives the probabilities of measurement outcomes. Irreducible representations of the Weyl form of $[Q,P]=i\hbar$ with finitely many degrees of freedom are unitarily equivalent; with infinitely many this fails. Each frame function on subspaces in dimension $\ge3$ comes from a density operator (Gleason). Symmetries act by projective unitary or antiunitary representations.

## schrodinger-operators | Schrödinger operators | 2 | 81Q10, 35J10
near: quantum-mechanics spectral-theory dispersive-pde quantum-chaos
pre: spectral-theory quantum-mechanics
thm: Kato's self-adjointness theorem; Lieb–Thirring stability of matter; Anderson localisation (Fröhlich–Spencer, Aizenman–Molchanov); Ten martini theorem (Avila–Jitomirskaya)
Studies the spectrum and dynamics of $H=-\Delta+V$. For Coulomb systems $H$ is self-adjoint with an energy bound linear in the number of particles, which uses the Pauli principle. Asymptotic completeness holds for $N$-body systems (Sigal–Soffer). For random $V$ on $\mathbb Z^d$ the spectrum is pure point at strong disorder and at all disorder for $d=1$; extended states at weak disorder in $d\ge3$ are conjectured, and a proof was announced in 2026 (OpenAI, unrefereed). The almost Mathieu operator with irrational frequency and nonzero coupling has Cantor spectrum.

## quantization | Quantisation | 1 | 53D50, 53D55
near: symplectic-geometry poisson-geometry quantum-mechanics microlocal-analysis orbit-method
pre: symplectic-geometry quantum-mechanics
thm: Groenewold–Van Hove theorem; Kontsevich's formality theorem; Guillemin–Sternberg conjecture (Meinrenken); Fedosov's construction
Constructs quantum systems from classical ones. A linear map sending all polynomials on $\mathbb R^{2n}$ to operators, with Poisson brackets going to commutators and the position and momentum operators as usual, does not exist. Geometric quantisation uses sections of a line bundle with curvature proportional to $\omega$ that are constant along a polarisation. Deformation quantisation replaces the product by $f\star g=fg+\frac{i\hbar}2\{f,g\}+\cdots$, and exists on every Poisson manifold. For compact group actions quantisation commutes with reduction.

## statistical-mechanics | Statistical mechanics | 3 | 82B
near: percolation exactly-solved-models large-deviations renormalization
pre: probability-theory
thm: Peierls's argument; Onsager's solution of the 2D Ising model; Mermin–Wagner theorem; Lee–Yang theorem; Dobrushin–Lanford–Ruelle theory
Derives macroscopic behaviour from probability measures $\frac1Ze^{-\beta H}$ on configurations of many components. In infinite volume a Gibbs measure is one with prescribed conditional laws in finite regions; a phase transition occurs when it is not unique. For the Ising model on $\mathbb Z^d$, $d\ge2$, there are several at low temperature and one at high temperature. Continuous symmetries are not broken in dimension $\le2$ for short-range interactions. For mean-field spin glasses the Parisi formula was proved by Guerra and Talagrand.

## exactly-solved-models | Exactly solved models & Yang–Baxter | 2 | 82B23, 16T25
near: statistical-mechanics quantum-groups integrable-systems enumerative-combinatorics
pre: statistical-mechanics
thm: Baxter's solution of the eight-vertex model; Bethe ansatz; Kasteleyn's theorem on dimers; Lieb's square ice entropy
Studies lattice models whose partition function can be computed. If the local weights satisfy the Yang–Baxter equation, transfer matrices with different spectral parameters commute and are diagonalised together. Lieb found that the number of square ice configurations on $N$ sites grows as $(4/3)^{3N/2}$. The number of dimer coverings of a planar graph is the Pfaffian of a signed adjacency matrix; limit shapes of random dimers are solutions of variational problems (Kenyon–Okounkov). The six-vertex model with domain wall boundary counts alternating sign matrices.

## renormalization | Renormalisation | 1 | 81T17, 82B28
near: statistical-mechanics quantum-field-theory bifurcation-theory hopf-algebras
pre: statistical-mechanics quantum-field-theory
thm: BPHZ theorem; Connes–Kreimer Hopf algebra; Aizenman–Duminil-Copin triviality of $\Phi^4_4$; Gawędzki–Kupiainen Gross–Neveu construction
Studies systems at varying length scales. In perturbative quantum field theory divergent Feynman integrals are made finite by a consistent subtraction of subdivergences, which Connes and Kreimer described as Birkhoff factorisation in the group of a Hopf algebra of graphs. In Wilson's picture one integrates over fluctuations at small scales, giving a flow on interactions whose fixed points govern critical phenomena. Aizenman and Duminil-Copin proved that scaling limits of critical four-dimensional Ising and $\varphi^4$ models are Gaussian.

## quantum-field-theory | Axiomatic & constructive QFT | 3 | 81T
near: quantum-mechanics conformal-field-theory renormalization operator-algebras factorization-algebras
pre: quantum-mechanics distribution-theory
thm: CPT and spin–statistics theorems; Osterwalder–Schrader reconstruction; Haag's theorem; Glimm–Jaffe construction of $\Phi^4_3$; Doplicher–Haag–Roberts theory
Seeks a rigorous definition of quantum fields. Wightman's axioms describe them as operator-valued distributions covariant under the Poincaré group, with commutation at spacelike separation; Haag and Kastler assign algebras of observables to regions of spacetime. Euclidean theories with reflection positivity yield Wightman theories by analytic continuation. Interacting models were constructed in dimensions 2 and 3. The construction of four-dimensional quantum Yang–Mills theory with a mass gap is a Millennium problem.

## conformal-field-theory | Conformal field theory | 2 | 81T40
near: vertex-algebras quantum-field-theory sle string-mathematics
pre: quantum-field-theory riemann-surfaces
thm: Belavin–Polyakov–Zamolodchikov minimal models; Friedan–Qiu–Shenker unitarity; Segal's axioms; Verlinde formula; Knizhnik–Zamolodchikov equations
Studies quantum field theories invariant under conformal maps. In two dimensions the symmetry algebra is two copies of the Virasoro algebra $[L_m,L_n]=(m-n)L_{m+n}+\frac c{12}(m^3-m)\delta_{m+n,0}$. Its unitary representations have $c\ge1$ or $c=1-\frac6{m(m+1)}$, $m\ge2$. Segal formulated such theories as functors on a category of Riemann surfaces with boundary. The critical Ising model converges to the theory with $c=\frac12$ (Chelkak–Hongler–Izyurov). Liouville theory was constructed by probabilistic methods.

## tqft | Topological quantum field theory | 2 | 57R56, 18M
near: cobordism quantum-topology higher-categories tensor-categories conformal-field-theory
pre: cobordism monoidal-categories
thm: Atiyah's axioms; Cobordism hypothesis (Baez–Dolan, Lurie); 2D TQFTs = commutative Frobenius algebras; Turaev–Viro and Reshetikhin–Turaev theories
An $n$-dimensional theory is a symmetric monoidal functor from the category of closed $(n-1)$-manifolds and cobordisms to vector spaces. It assigns numbers to closed $n$-manifolds and finite-dimensional state spaces to $(n-1)$-manifolds. Two-dimensional oriented theories are equivalent to commutative Frobenius algebras. Extended theories go down to points; by the cobordism hypothesis, for which Lurie gave a detailed sketch, framed ones are classified by fully dualisable objects. Modular tensor categories give three-dimensional theories.

## topological-phases | Topological phases of matter | 1 | 81V70, 81T45
near: tensor-categories topological-k-theory quantum-computing schrodinger-operators
pre: quantum-mechanics topological-k-theory
thm: Thouless–Kohmoto–Nightingale–den Nijs formula; Kitaev's periodic table; Hastings–Michalakis quantisation of Hall conductance; Kitaev's toric code
Studies gapped quantum systems up to deformations that keep the gap open. For free fermions, band structures define vector bundles over the momentum torus, and phases with given symmetries are classified by complex and real K-theory with periods 2 and 8. The Hall conductance is a Chern number, and it is quantised also for interacting systems. Interacting two-dimensional phases have anyonic excitations described by unitary modular categories. The undecidability of the spectral gap was shown by Cubitt, Perez-Garcia and Wolf.

## string-mathematics | Mathematics of string theory | 1 | 81T30, 83E30
near: mirror-symmetry conformal-field-theory special-holonomy moduli-spaces
pre: riemann-surfaces conformal-field-theory
thm: No-ghost theorem (Goddard–Thorn); Topological vertex; Topological recursion (Eynard–Orantin); Gopakumar–Vafa integrality (Ionel–Parker)
Studies mathematical structures arising from strings and branes. The worldsheet theory of the bosonic string is anomaly-free only for $D=26$, and of the superstring for $D=10$; perturbative amplitudes are integrals over moduli spaces of (super) Riemann surfaces. Compactification on Calabi–Yau threefolds led to mirror symmetry. Branes are modelled by objects of derived and Fukaya categories, their charges by twisted K-theory. Gopakumar and Vafa's reformulation of Gromov–Witten invariants by integers was proved for symplectic Calabi–Yau threefolds.

## general-relativity | Mathematical general relativity | 2 | 83C
near: lorentzian-geometry hyperbolic-pde geometric-analysis
pre: lorentzian-geometry hyperbolic-pde
thm: Choquet-Bruhat's local existence theorem; Positive mass theorem; Christodoulou–Klainerman stability of Minkowski space; Penrose inequality (Huisken–Ilmanen, Bray)
Studies Einstein's equations $\mathrm{Ric}-\frac12Rg+\Lambda g=8\pi T$ on Lorentzian 4-manifolds. The initial value problem is well posed: a Riemannian 3-manifold with second fundamental form satisfying the constraint equations has a unique maximal globally hyperbolic development. Minkowski space is stable under small perturbations; the stability of slowly rotating Kerr black holes was shown in work of Klainerman, Szeftel, Giorgi and Shen, and Hintz extended it to the full subextremal range (preprint, 2026). The cosmic censorship conjectures, on the generic nature of singularities, are open.

## twistor-theory | Twistor theory | 1 | 32L25, 53C28
near: complex-geometry gauge-theory cartan-geometry general-relativity
pre: complex-geometry gauge-theory
thm: Penrose transform; Ward correspondence; ADHM classification of instantons; Penrose's nonlinear graviton
Encodes fields on four-dimensional space in holomorphic objects on a three-dimensional complex manifold. For compactified complexified Minkowski space the twistor space is $\mathbb P^3$, whose lines correspond to points of the Grassmannian $G(2,4)$. Solutions of massless field equations are sheaf cohomology classes on regions of $\mathbb P^3$. Anti-self-dual connections correspond to holomorphic bundles trivial on the real lines, and conformally anti-self-dual metrics to deformations of the complex structure. Many integrable systems are symmetry reductions of this correspondence.

## quantum-chaos | Quantum chaos | 1 | 81Q50, 58J51
near: random-matrix-theory spectral-geometry schrodinger-operators l-functions hyperbolic-dynamics
pre: spectral-geometry ergodic-theory
thm: Shnirelman–Zelditch–Colin de Verdière theorem; Lindenstrauss's arithmetic QUE; Anantharaman's entropy bound; Gutzwiller/Selberg trace formula
Studies how the chaotic dynamics of a classical system appears in the high-energy limit of its quantisation. If the geodesic flow on a compact Riemannian manifold is ergodic, then along a density one subsequence of eigenfunctions of the Laplacian the measures $|\varphi_j|^2d\mathrm{vol}$ equidistribute. Quantum unique ergodicity, that the whole sequence does so in negative curvature, is open in general and proved for Hecke eigenforms on arithmetic surfaces. The conjecture that local spectral statistics are those of random matrices (Bohigas–Giannoni–Schmit) is open.

## supergeometry | Supergeometry & supersymmetry | 1 | 58A50, 58C50
near: lie-superalgebras quantum-field-theory index-theory
pre: smooth-manifolds lie-superalgebras
thm: Batchelor's theorem; Berezin integration; Witten's supersymmetric Morse theory; Haag–Łopuszański–Sohnius theorem
Studies spaces with commuting coordinates $x_i$ and anticommuting ones $\theta_j$, $\theta_i\theta_j=-\theta_j\theta_i$. A smooth supermanifold is a manifold with a sheaf of $\mathbb Z/2$-graded algebras locally isomorphic to $C^\infty(U)\otimes\Lambda(\theta_1,\dots,\theta_q)$; globally it is noncanonically the exterior algebra of a vector bundle, which fails in the holomorphic case. Functions on the odd tangent bundle are the differential forms. Supersymmetric quantum mechanics gives heuristic proofs, since made rigorous, of the index theorem and Morse inequalities.

## factorization-algebras | Factorisation algebras & BV formalism | 1 | 81T70, 18M
near: quantum-field-theory vertex-algebras operads derived-algebraic-geometry
pre: operads quantum-field-theory
thm: Costello–Gwilliam quantisation theorem; Beilinson–Drinfeld chiral algebras; Nonabelian Poincaré duality (Salvatore, Lurie); Lurie's $E_n$ = locally constant theorem
A factorisation algebra on a manifold assigns a complex $F(U)$ of observables to each open set $U$, with products $F(U_1)\otimes F(U_2)\to F(V)$ for disjoint $U_i\subset V$ and a descent condition. Locally constant ones on $\mathbb R^n$ are the algebras over the little $n$-discs operad; holomorphic ones on $\mathbb C$, under conditions, yield vertex algebras. Costello and Gwilliam associate them to perturbative quantum field theories in the Batalin–Vilkovisky formalism, where gauge symmetries and equations of motion are resolved homologically.

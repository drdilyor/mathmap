## spectral-sequences
Filtered complex | def | homological-algebra
A chain complex $C$ with subcomplexes $\cdots\subseteq F_pC\subseteq F_{p+1}C\subseteq\cdots$. Its homology is filtered by $F_pH_n=\operatorname{im}(H_n(F_pC)\to H_n(C))$. The associated graded complex is $\bigoplus_pF_pC/F_{p-1}C$; its homology is in general larger than the graded pieces of $H_*(C)$, and the difference is measured by a spectral sequence.
needs: chain-complex
Page of a spectral sequence | def |
In homological grading, bigraded objects $E^r_{p,q}$ with differentials $d^r:E^r_{p,q}\to E^r_{p-r,q+r-1}$ and isomorphisms $E^{r+1}\cong H(E^r,d^r)$. If $E^r_{p,q}=0$ for $p<0$ or $q<0$, then for each $(p,q)$ the terms are constant for $r>\max(p,q+1)$; the common value is $E^\infty_{p,q}$.
needs: chain-complex
lean: CategoryTheory.SpectralSequence
Convergence of a spectral sequence | def |
$E^r_{p,q}\Rightarrow H_{p+q}$ means that $H_n$ has a filtration with $E^\infty_{p,q}\cong F_pH_{p+q}/F_{p-1}H_{p+q}$. If the filtration of each $H_n$ is finite, a map of convergent spectral sequences that is an isomorphism on some page is an isomorphism on $H_*$. For infinite filtrations one distinguishes weak, conditional and strong convergence (Boardman).
needs: page-of-a-spectral-sequence filtered-complex
Spectral sequence of a filtered complex | thm |
A filtration of $C$ that is bounded below and exhaustive gives a convergent spectral sequence with $E^1_{p,q}=H_{p+q}(F_pC/F_{p-1}C)\Rightarrow H_{p+q}(C)$. For a filtration of length two it is the long exact sequence of a pair.
needs: filtered-complex convergence-of-a-spectral-sequence exact-sequence
Exact couple | def | algebraic-topology
Objects $D,E$ with maps $D\to D\to E\to D$ exact at each of the three places. The composite $E\to D\to E$ is a differential, and passing to its homology gives the derived couple; iteration produces a spectral sequence (Massey). Filtered spaces with a homology theory give exact couples, also where no filtered complex is available.
needs: page-of-a-spectral-sequence exact-sequence
Edge homomorphism | def |
For a first quadrant spectral sequence $E^2_{p,q}\Rightarrow H_{p+q}$ the maps $E^2_{0,n}\to E^\infty_{0,n}\hookrightarrow H_n$ and $H_n\twoheadrightarrow E^\infty_{n,0}\hookrightarrow E^2_{n,0}$. There is an exact sequence $H_2\to E^2_{2,0}\to E^2_{0,1}\to H_1\to E^2_{1,0}\to0$.
needs: convergence-of-a-spectral-sequence
Extension problem | def |
$E^\infty$ determines only the graded pieces of $H_n$. Over a field this fixes $H_n$ up to isomorphism; over $\mathbb Z$ one must decide extensions, e.g. between $\mathbb Z/4$ and $\mathbb Z/2\oplus\mathbb Z/2$. The multiplicative structure of $H^*$ is likewise determined only up to filtration.
needs: convergence-of-a-spectral-sequence ext-functor
Leray–Serre spectral sequence | thm | fiber-bundles
For a fibration $F\to E\to B$ with $B$ path connected, $E_2^{p,q}=H^p(B;\mathcal H^q(F))\Rightarrow H^{p+q}(E)$, with coefficients in a local system, constant if $\pi_1(B)$ acts trivially on $H^*(F)$. It is multiplicative. Applied to path fibrations it computes the cohomology of loop spaces and showed the finiteness of homotopy groups of spheres (Serre).
needs: convergence-of-a-spectral-sequence fibration local-system cup-product
Grothendieck spectral sequence | thm | sheaf-theory
Let $G:\mathcal A\to\mathcal B$ and $F:\mathcal B\to\mathcal C$ be left exact, with enough injectives in $\mathcal A,\mathcal B$, and let $G$ send injectives to $F$-acyclic objects. Then $R^pF(R^qG(A))\Rightarrow R^{p+q}(FG)(A)$. Special cases are the Leray spectral sequence of a continuous map and the Hochschild–Serre spectral sequence of a group extension.
needs: spectral-sequence-of-a-double-complex adjoint-functors
Hochschild–Serre spectral sequence | thm | galois-cohomology
For a normal subgroup $N\trianglelefteq G$ and a $G$-module $M$: $H^p(G/N,H^q(N,M))\Rightarrow H^{p+q}(G,M)$. In low degrees it gives $0\to H^1(G/N,M^N)\to H^1(G,M)\to H^1(N,M)^{G/N}\to H^2(G/N,M^N)\to H^2(G,M)$.
needs: grothendieck-spectral-sequence group-cohomology edge-homomorphism
Eilenberg–Moore spectral sequence | thm | hopf-algebras
For a pullback $E'=E\times_BB'$ of a fibration $E\to B$ with $B$ simply connected and field coefficients, under finiteness conditions, $\mathrm{Tor}_{H^*(B)}(H^*(E),H^*(B'))\Rightarrow H^*(E')$. For the path fibration it computes $H^*(\Omega B)$ from $\mathrm{Tor}_{H^*(B)}(k,k)$.
needs: tor-functor leray-serre-spectral-sequence

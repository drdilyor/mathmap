# cs | Computation & Information | #f3f1ec

## automata-theory | Automata & formal languages | 2 | 68Q45
near: computability-theory semigroup-theory combinatorics-on-words complexity-theory
pre:
thm: Kleene's theorem; Myhill–Nerode theorem; Büchi's theorem; Rabin's tree theorem; Chomsky hierarchy
Studies sets of words recognised by abstract machines. A language is recognised by a finite automaton iff it is described by a regular expression, iff it is a union of classes of a congruence of finite index on the free monoid, iff it is definable in monadic second-order logic. Star-free languages correspond to aperiodic monoids (Schützenberger) and to first-order definability (McNaughton–Papert). Pushdown automata recognise context-free languages. Rabin's theorem gives decidability of the monadic theory of the infinite binary tree.

## complexity-theory | Computational complexity | 3 | 68Q15
near: algorithms computability-theory circuit-complexity finite-model-theory
pre: computability-theory
thm: Cook–Levin theorem; Time and space hierarchy theorems; Savitch's theorem; IP = PSPACE (Shamir); Immerman–Szelepcsényi theorem
Classifies problems by the time, space or other resources needed to solve them. P is the class decidable in polynomial time, NP that of problems whose solutions can be verified in polynomial time; Boolean satisfiability is NP-complete. The hierarchy theorems show $\mathrm P\ne\mathrm{EXP}$, but whether $\mathrm P=\mathrm{NP}$ is open. Relativisation (Baker–Gill–Solovay), natural proofs (Razborov–Rudich) and algebrisation (Aaronson–Wigderson) show that broad classes of arguments cannot settle it.

## circuit-complexity | Circuit & algebraic complexity | 1 | 68Q06, 68Q17
near: complexity-theory invariant-theory boolean-functions
pre: complexity-theory
thm: Håstad's switching lemma; Razborov's monotone lower bound; Valiant's VP vs VNP; Limaye–Srinivasan–Tavenas theorem; Strassen's algorithm
Studies the size of circuits computing Boolean functions or polynomials. Most functions on $n$ bits need circuits of size about $2^n/n$ (Shannon), but for explicit functions in NP only linear lower bounds are known. Parity requires exponential size at constant depth. In Valiant's algebraic model the permanent is complete for VNP and the determinant captures nearly VP; geometric complexity theory attacks the separation through orbit closures and representation theory, and proofs of $\mathrm{VP}\ne\mathrm{VNP}$ by other methods were announced in November 2026 (Anthropic; OpenAI), both with Lean formalisations. The exponent of matrix multiplication satisfies $2\le\omega<2.372$ by the laser method; $\omega\le\frac94$ was announced in 2026 (OpenAI, with a Lean formalisation and independent expositions), and later also equality.

## algorithms | Algorithms | 3 | 68W
near: complexity-theory linear-integer-programming graph-theory approximation-hardness
pre:
thm: Max-flow min-cut theorem; Fast Fourier transform (Cooley–Tukey); Edmonds's blossom algorithm; Babai's quasipolynomial graph isomorphism; Almost-linear-time max flow
Designs procedures with provable correctness and resource bounds. The maximal flow in a network equals the minimal capacity of a cut, and Chen, Kyng, Liu, Peng, Probst Gutenberg and Sachdeva compute it in almost linear time. Multiplication of $n$-bit integers takes $O(n\log n)$ operations (Harvey–van der Hoeven); faster algorithms were announced in 2026 (OpenAI, with a Lean formalisation). Graph isomorphism is decidable in quasipolynomial time. Randomisation, amortisation, dynamic programming and convex relaxation are among the general techniques. Fine-grained complexity shows conditional optimality of known exponents.

## approximation-hardness | Approximation & PCPs | 1 | 68W25, 68Q17
near: algorithms complexity-theory convex-optimization boolean-functions constraint-satisfaction
pre: complexity-theory algorithms
thm: PCP theorem; Goemans–Williamson algorithm; Håstad's optimal inapproximability; Raghavendra's theorem; 2-to-2 games theorem
Studies how closely NP-hard optimisation problems can be approximated in polynomial time. The PCP theorem, $\mathrm{NP}=\mathrm{PCP}(\log n,1)$, says that proofs can be written so that a random check of constantly many bits detects errors; equivalently approximating Max-3SAT within some constant is NP-hard. Håstad showed that the factor $7/8$ for Max-3SAT is optimal. Semidefinite programming approximates Max-Cut within $0.878\ldots$, which is optimal if $\mathrm P\ne\mathrm{NP}$ and the unique games conjecture holds; a proof of the latter was announced in 2026 (OpenAI, with a Lean formalisation).

## constraint-satisfaction | Constraint satisfaction | 1 | 68Q25, 08A70
near: finite-model-theory universal-algebra approximation-hardness
pre: complexity-theory universal-algebra
thm: CSP dichotomy theorem (Bulatov, Zhuk); Schaefer's theorem; Feder–Vardi theorem
Given a fixed finite relational structure $\Gamma$, $\mathrm{CSP}(\Gamma)$ asks whether an input structure has a homomorphism to $\Gamma$; graph $k$-colouring and 3-SAT are examples. Bulatov and Zhuk proved independently in 2017 that each such problem is in P or NP-complete. The complexity is determined by polymorphisms of $\Gamma$: the problem is tractable iff there is an operation satisfying $w(y,x,\dots,x)=w(x,y,\dots,x)=\dots=w(x,\dots,x,y)$, assuming $\mathrm P\ne\mathrm{NP}$. Infinite templates and promise versions are active topics.

## parameterized-complexity | Parameterised complexity | 1 | 68Q27
near: complexity-theory structural-graph-theory algorithms
pre: complexity-theory graph-theory
thm: Courcelle's theorem; W[1]-hardness of Clique; Kernelisation lower bounds (Bodlaender et al.); Bidimensionality
Measures complexity in the input size $n$ and a parameter $k$. A problem is fixed-parameter tractable if it is solvable in time $f(k)n^{O(1)}$. Vertex cover is, by a bounded search tree in time $O(2^k(n+m))$, whereas Clique is complete for W[1] and is believed not to be. A decidable problem is fixed-parameter tractable iff it has a kernel, a polynomial-time reduction to an equivalent instance of size bounded in $k$. Under the exponential time hypothesis Clique has no $f(k)n^{o(k)}$ algorithm; a refutation of this hypothesis was announced in 2026 and is under review.

## boolean-functions | Analysis of Boolean functions | 1 | 06E30, 94D10
near: circuit-complexity fourier-analysis pseudorandomness concentration-of-measure
pre: fourier-analysis probability-theory
thm: Bonami–Beckner hypercontractivity; KKL theorem; Friedgut's junta theorem; Majority is stablest; Arrow's theorem via Fourier
Studies $f:\{-1,1\}^n\to\{-1,1\}$ through its expansion $f=\sum_S\hat f(S)\prod_{i\in S}x_i$. The influence of variable $i$ is $\sum_{S\ni i}\hat f(S)^2$. Every balanced function has a variable of influence at least $c\frac{\log n}n$ (Kahn–Kalai–Linial). Functions with small total influence nearly depend on few variables. Among balanced functions with small influences, majority asymptotically maximises noise stability (Mossel–O'Donnell–Oleszkiewicz), proved through an invariance principle.

## pseudorandomness | Pseudorandomness | 1 | 68Q87
near: spectral-graph-theory complexity-theory boolean-functions cryptography coding-theory
pre: complexity-theory probability-theory
thm: Nisan–Wigderson and Impagliazzo–Wigderson theorems; Reingold's SL = L; Zig-zag product; Explicit extractors (Guruswami–Umans–Vadhan)
Constructs deterministic objects that share properties of random ones: expanders, extractors, generators, error-correcting codes. A pseudorandom generator stretches a short seed to a long string that no efficient test distinguishes from uniform. If some problem solvable in time $2^{O(n)}$ requires circuits of size $2^{\Omega(n)}$, then $\mathrm P=\mathrm{BPP}$: hardness can be traded for randomness. Reingold solved undirected connectivity in logarithmic space by transforming any graph into an expander.

## communication-complexity | Communication complexity | 1 | 68Q11
near: complexity-theory information-theory circuit-complexity
pre: complexity-theory
thm: Log-rank lower bound; Disjointness lower bound (Kalyanasundaram–Schnitger, Razborov); Raz–McKenzie lifting; Forster's theorem
Studies how many bits two parties must exchange to compute $f(x,y)$ when one knows $x$ and the other $y$. A protocol of $c$ bits partitions the matrix of $f$ into at most $2^c$ constant rectangles, so $c\ge\log_2\operatorname{rank}(M_f)$; whether the complexity is polynomial in this quantity is the log-rank conjecture. Equality needs $n$ bits deterministically but $O(1)$ with shared randomness, while disjointness needs $\Omega(n)$ in both cases. Applications include circuit depth, streaming and extended formulations.

## cryptography | Cryptography | 2 | 94A60
near: computational-number-theory pseudorandomness elliptic-curves geometry-of-numbers
pre: complexity-theory elementary-number-theory
thm: Goldreich–Levin theorem; HILL theorem; GMW zero-knowledge for NP; Regev's reduction for LWE; Gentry's homomorphic encryption
Constructs protocols whose security is proved relative to hardness assumptions. One-way functions exist iff pseudorandom generators do, and they imply private-key encryption and signatures; their existence implies $\mathrm P\ne\mathrm{NP}$. Public-key systems rely on factoring, discrete logarithms in elliptic curve groups, or lattice problems; the first two are broken by quantum computers. Breaking learning with errors on average is as hard as approximating lattice problems in the worst case. Every NP statement has a zero-knowledge proof if one-way functions exist.

## information-theory | Information theory | 2 | 94A15
near: coding-theory probability-theory large-deviations quantum-information
pre: probability-theory
thm: Shannon's source and channel coding theorems; Data processing inequality; Asymptotic equipartition property; Slepian–Wolf theorem
Quantifies information by entropy $H(X)=-\sum p(x)\log p(x)$. A source of independent identically distributed symbols can be compressed to $H(X)$ bits per symbol and no further. Reliable transmission over a memoryless channel is possible at each rate below the capacity $C=\max_{p(x)}I(X;Y)$ and at no rate above. Mutual information $I(X;Y)=H(X)+H(Y)-H(X,Y)$ does not increase under processing. The capacity region of the general broadcast channel is unknown.

## coding-theory | Coding theory | 2 | 94B
near: information-theory finite-geometry discrete-geometry design-theory pseudorandomness
pre: linear-algebra
thm: Hamming, Singleton and Gilbert–Varshamov bounds; MacWilliams identity; Tsfasman–Vlăduţ–Zink theorem; Polar codes achieve capacity (Arıkan)
Studies subsets $C\subset\mathbb F_q^n$ with large minimal distance $d$; such a code corrects $\lfloor(d-1)/2\rfloor$ errors. A linear code of dimension $k$ satisfies $k+d\le n+1$, with equality for Reed–Solomon codes. The weight enumerator determines that of the dual code. Codes from modular curves exceed the Gilbert–Varshamov bound for square $q\ge49$. The extended binary Golay code gives rise to the Leech lattice and to $M_{24}$. Asymptotically good locally testable codes with constant rate and query number were found in 2021.

## quantum-information | Quantum information theory | 2 | 81P45, 94A40
near: information-theory quantum-computing operator-algebras quantum-mechanics
pre: linear-algebra information-theory
thm: Strong subadditivity (Lieb–Ruskai); No-cloning theorem; Bell–CHSH and Tsirelson bounds; Stinespring dilation; Hastings's non-additivity theorem
States are positive operators of trace 1 on a Hilbert space, and operations are completely positive trace-preserving maps. A state on $H_A\otimes H_B$ is entangled if it is not a convex combination of product states; deciding this is NP-hard. The von Neumann entropy $S(\rho)=-\operatorname{tr}\rho\log\rho$ satisfies $S(ABC)+S(B)\le S(AB)+S(BC)$. Quantum correlations violate the CHSH inequality by at most a factor $\sqrt2$ (Tsirelson). The Holevo capacity of channels is not additive, so capacities have no known single-letter formula.

## quantum-computing | Quantum computation | 2 | 68Q12, 81P68
near: quantum-information complexity-theory algorithms topological-phases
pre: quantum-information complexity-theory
thm: Shor's algorithm; Grover's algorithm and its optimality; Threshold theorem; Solovay–Kitaev theorem; MIP* = RE
Studies computation by unitary circuits on $(\mathbb C^2)^{\otimes n}$ followed by measurement. BQP, the class of problems solved efficiently with bounded error, satisfies $\mathrm{BPP}\subseteq\mathrm{BQP}\subseteq\mathrm{PSPACE}$. Shor's algorithm factors integers in polynomial time by finding periods with the quantum Fourier transform. Unstructured search needs $\Theta(\sqrt N)$ queries. If the error rate per gate is below a constant, arbitrarily long computations are possible with error-correcting codes. Interactive proofs with entangled provers can verify every recursively enumerable language.

## computational-geometry | Computational geometry | 1 | 68U05
near: algorithms discrete-geometry topological-data-analysis
pre: algorithms discrete-geometry
thm: Chazelle's optimal convex hull algorithm; Clarkson–Shor random sampling; Matoušek's partition theorem; ε-net theorem (Haussler–Welzl)
Studies algorithms for geometric objects and the combinatorial complexity of arrangements. The convex hull of $n$ points in $\mathbb R^d$ can be computed in time $O(n\log n+n^{\lfloor d/2\rfloor})$ for fixed $d$, which is optimal. Voronoi diagrams and Delaunay triangulations are projections of a convex hull one dimension higher. A range space of VC dimension $d$ has $\varepsilon$-nets of size $O(\frac d\varepsilon\log\frac1\varepsilon)$. Simple polygons are triangulated in linear time.

## lambda-calculus | Lambda calculus & semantics | 1 | 03B40, 68Q55
near: type-theory computability-theory order-theory categorical-logic
pre: computability-theory
thm: Church–Rosser theorem; Scott's model $D_\infty$; Girard–Reynolds polymorphism; Böhm's theorem
A formal system in which functions are the only objects: terms are built by application $MN$ and abstraction $\lambda x.M$, with reduction $(\lambda x.M)N\to M[x:=N]$. Reduction is confluent, and the definable functions on numerals are the computable ones. Scott constructed a nontrivial continuous lattice $D\cong[D\to D]$ as a model, the beginning of domain theory. In simply typed calculus each term has a normal form. Linear logic (Girard) decomposes implication as $!A\multimap B$ and controls duplication of assumptions.

## proof-complexity | Proof complexity | 1 | 03F20
near: complexity-theory proof-theory circuit-complexity
pre: complexity-theory proof-theory
thm: Cook–Reckhow theorem; Haken's resolution lower bound; Ajtai's theorem; Feasible interpolation (Krajíček)
Studies the lengths of proofs of propositional tautologies. There is a proof system in which all tautologies have polynomial-size proofs iff $\mathrm{NP}=\mathrm{coNP}$. Resolution proofs of the pigeonhole principle need exponential size (Haken), as do bounded-depth Frege proofs (Krajíček–Pudlák–Woods and Pitassi–Beame–Impagliazzo, improving Ajtai's superpolynomial bound); for full Frege systems no superpolynomial lower bounds are known. Algebraic systems such as Nullstellensatz, polynomial calculus and sum-of-squares relate to optimisation hierarchies. Bounded arithmetic theories are the uniform counterparts.

## formal-verification | Formalised mathematics | 1 | 68V
near: type-theory proof-theory
pre: type-theory
thm: Gonthier's Four colour and Feit–Thompson proofs; Flyspeck (Kepler conjecture); Liquid tensor experiment
Expresses definitions and proofs in a formal language so that a small trusted kernel can check them. Systems include Lean, Rocq, Agda (dependent types), Isabelle and HOL Light (simple type theory) and Mizar (set theory). By the De Bruijn criterion only the kernel must be trusted. Verified results include the four colour theorem, the odd order theorem, the Kepler conjecture and a main theorem on liquid vector spaces. Automated methods combine satisfiability solvers, decision procedures, rewriting and learned search.

## proof-assistants | Proof assistants | 2 | 68V15
near: formal-verification type-theory automated-reasoning program-verification
pre: type-theory
thm: De Bruijn criterion; Curry–Howard correspondence; Verified kernels (HOL Light in HOL, MetaRocq, CakeML)
Programs in which definitions, statements and proofs are written in a formal language and checked by a small kernel. The user normally works with tactics, programs that construct proof terms or reduce goals to simpler ones; an error in a tactic cannot make a false statement provable, because the kernel checks the result. Lean, Rocq and Agda are based on dependent type theory, Isabelle/HOL and HOL Light on classical simple type theory. An elaborator fills in omitted arguments, coercions and type class instances by unification.

## automated-reasoning | Automated reasoning & SAT | 2 | 68V15, 03B35
near: proof-assistants proof-complexity program-verification complexity-theory
pre: proof-theory complexity-theory
thm: Robinson's completeness of resolution; Knuth–Bendix completion; Nelson–Oppen combination; Pythagorean triples theorem (Heule–Kullmann–Marek)
Studies procedures that find proofs or models. For propositional logic, conflict-driven clause learning solves many large industrial instances despite NP-completeness, and emits proofs that can be checked independently. Satisfiability modulo theories combines it with decision procedures for arithmetic, arrays and uninterpreted functions. For first-order logic, validity is only semidecidable; resolution and superposition are refutationally complete. SAT solvers have settled combinatorial problems such as the Boolean Pythagorean triples problem.

## program-verification | Program logics & verification | 2 | 68Q60, 03B70
near: automated-reasoning proof-assistants programming-languages temporal-logic
pre: programming-languages
thm: Cook's relative completeness theorem; Rice's theorem; Soundness of separation logic; CompCert and seL4 correctness proofs
Proves that programs meet specifications. A Hoare triple $\{P\}\,c\,\{Q\}$ states that if $P$ holds before $c$ and $c$ terminates, then $Q$ holds afterwards; loops require an invariant. By Rice's theorem every nontrivial semantic property of programs is undecidable, so methods are interactive, approximate or restricted. Separation logic adds a connective $P*Q$ for disjoint parts of memory, which makes reasoning local. A C compiler (CompCert) and an operating system kernel (seL4) have machine-checked correctness proofs.

## programming-languages | Programming language semantics | 2 | 68N15, 68Q55
near: lambda-calculus type-theory program-verification monads
pre: lambda-calculus
thm: Type soundness (Wright–Felleisen); Reynolds's parametricity theorem; Full abstraction for PCF; Hindley–Milner principal types
Gives programs mathematical meaning: operationally, by a reduction relation; denotationally, by an element of a domain; axiomatically, by a program logic. Two programs are contextually equivalent if no surrounding program distinguishes them, and a denotational model is fully abstract if equality in it coincides with this relation. A type system is sound if well-typed programs do not reach undefined states, usually proved by progress and preservation. Parametric polymorphism forces uniform behaviour, so types alone yield theorems about programs.

## temporal-logic | Temporal logic & model checking | 1 | 03B44, 68Q60
near: modal-logic automata-theory program-verification
pre: automata-theory modal-logic
thm: Kamp's theorem; Vardi–Wolper automata construction; CTL model checking in linear time (Clarke–Emerson–Sistla)
Specifies the behaviour of systems over time and decides whether a finite transition system satisfies a specification. Linear temporal logic speaks about infinite words with operators "next" and "until"; over $(\mathbb N,<)$ it has the expressive power of first-order logic. A formula of length $n$ translates into a Büchi automaton with $2^{O(n)}$ states, and model checking is PSPACE-complete for LTL. For the branching logic CTL it takes time proportional to the product of formula and system sizes. Symbolic methods represent sets of states by decision diagrams.

## data-structures | Data structures | 2 | 68P05
near: algorithms graph-algorithms randomized-algorithms
pre: algorithms
thm: Tarjan's union–find bound; Fredman–Saks cell-probe lower bound; Sleator–Tarjan splay tree theorems; FKS perfect hashing
Organises data so that updates and queries are fast. Balanced search trees support insertion, deletion and predecessor search in $O(\log n)$ time, optimal in the comparison model. Amortised analysis bounds the total cost of a sequence of operations. Union–find with path compression and union by rank processes $m$ operations on $n$ elements in $O(m\,\alpha(n))$ time, $\alpha$ the inverse Ackermann function, and this is optimal in the cell-probe model. Whether splay trees are within a constant factor of every binary search tree is the open dynamic optimality conjecture.

## graph-algorithms | Graph algorithms | 2 | 05C85, 68W40
near: algorithms data-structures graph-theory linear-integer-programming
pre: algorithms graph-theory
thm: Dijkstra's algorithm; Max-flow min-cut theorem; Karger's min-cut algorithm; Hopcroft–Tarjan planarity testing
Computes with graphs on $n$ vertices and $m$ edges. Depth-first search finds strongly connected components in time $O(n+m)$. Shortest paths with nonnegative weights take $O(m+n\log n)$ by Dijkstra's algorithm with Fibonacci heaps. Minimum spanning trees are found in expected linear time (Karger–Klein–Tarjan), and Pettie and Ramachandran gave a provably optimal deterministic algorithm of unknown exact complexity. Laplacian linear systems are solvable in nearly linear time (Spielman–Teng), which changed the design of flow algorithms.

## randomized-algorithms | Randomised algorithms | 1 | 68W20
near: algorithms data-structures concentration-of-measure pseudorandomness
pre: algorithms probability-theory
thm: Schwartz–Zippel lemma; Yao's minimax principle; Miller–Rabin test; Moser–Tardos algorithm
Uses random bits to obtain simpler or faster algorithms. Las Vegas algorithms are always correct with random running time; Monte Carlo algorithms err with small probability, reduced exponentially by repetition. A nonzero polynomial of total degree $d$ vanishes at a uniform point of $S^n$ with probability at most $d/|S|$, which tests polynomial identities; no deterministic polynomial-time method is known. By Yao's principle, the expected cost of the best randomised algorithm on worst inputs equals the cost of the best deterministic one against the worst input distribution.

## online-streaming | Online & streaming algorithms | 1 | 68W27
near: algorithms communication-complexity randomized-algorithms game-theory
pre: algorithms
thm: Sleator–Tarjan paging bounds; Alon–Matias–Szegedy theorem; Multiplicative weights regret bound; Karp–Vazirani–Vazirani matching
Online algorithms decide before the whole input is known, and are compared with the offline optimum by the competitive ratio. For paging with cache size $k$ the best deterministic ratio is $k$, the best randomised one $H_k=\sum_{i\le k}1/i$. Streaming algorithms read data once with memory much smaller than the input: the second frequency moment is approximated within $1\pm\varepsilon$ in space $O(\varepsilon^{-2}\log n)$, whereas approximating $F_p$ for $p>2$ needs polynomial space, proved through communication complexity.

## string-algorithms | String algorithms | 1 | 68W32
near: algorithms combinatorics-on-words automata-theory data-structures
pre: algorithms
thm: Knuth–Morris–Pratt algorithm; Linear-time suffix trees (Weiner, Ukkonen, Farach); Backurs–Indyk edit distance hardness
Finds patterns and regularities in words. A pattern of length $m$ is found in a text of length $n$ in time $O(n+m)$. The suffix tree of a text, computable in linear time for integer alphabets, answers substring queries in time proportional to the pattern. Edit distance is computed by dynamic programming in $O(n^2)$, and an algorithm in time $O(n^{2-\varepsilon})$ would refute the strong exponential time hypothesis, of which a refutation was itself announced in 2026 and is under review. The Burrows–Wheeler transform allows search in compressed text.

## fine-grained-complexity | Fine-grained complexity | 1 | 68Q17
near: complexity-theory algorithms parameterized-complexity
pre: complexity-theory algorithms
thm: Sparsification lemma; Vassilevska Williams–Williams subcubic equivalences; Orthogonal vectors hardness
Explains why known polynomial exponents resist improvement, by reductions that preserve them. The strong exponential time hypothesis states that for each $\varepsilon>0$ there is $k$ such that $k$-SAT is not solvable in time $O(2^{(1-\varepsilon)n})$. It implies that orthogonal vectors, edit distance and graph diameter in sparse graphs have no truly subquadratic algorithms. All-pairs shortest paths, negative triangle detection and several matrix problems are equivalent under subcubic reductions. The 3SUM hypothesis played the same role in computational geometry. In October 2026 Alman and Vassilevska Williams (preprint, with Claude) refuted the 3SUM and all-pairs shortest paths hypotheses; the reductions remain valid. A refutation of the exponential time hypothesis was also announced and is under review.

## distributed-computing | Distributed & concurrent computing | 1 | 68W15, 68M14
near: algorithms algebraic-topology temporal-logic cryptography
pre: algorithms
thm: Fischer–Lynch–Paterson theorem; Byzantine agreement bound (Pease–Shostak–Lamport); Asynchronous computability theorem (Herlihy–Shavit); Linial's lower bound
Studies computation by communicating processes that may fail. In an asynchronous message-passing system no deterministic protocol solves consensus if even one process may crash. Without signatures, agreement among $n$ processes with $f$ Byzantine faults requires $n>3f$. Solvability of tasks in asynchronous shared memory is characterised by maps of simplicial complexes: $k$-set agreement among more than $k$ processes, all but one of which may crash, is impossible by a form of Sperner's lemma. In the LOCAL model, 3-colouring a cycle needs $\Theta(\log^*n)$ rounds.

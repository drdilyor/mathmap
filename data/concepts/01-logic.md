## set-theory
Axiom of choice | def | order-theory general-topology
Every family $(X_i)_{i\in I}$ of nonempty sets has a choice function in $\prod_iX_i$. Over ZF it is equivalent to Zorn's lemma, to the well-ordering theorem and to the statement that every vector space has a basis (Blass). It is independent of ZF: consistent by Gödel, not provable by Cohen.
Zermelo–Fraenkel axioms | def |
Extensionality, foundation, pairing, union, power set, infinity, and the schemas of separation and replacement, formulated in first-order logic with one binary relation $\in$. If consistent, the theory is not finitely axiomatisable, by the reflection principle.
Continuum hypothesis | conj | forcing real-analysis
The statement $2^{\aleph_0}=\aleph_1$: each infinite subset of $\mathbb R$ is countable or equinumerous with $\mathbb R$. It holds in Gödel's $L$ and fails in Cohen's extensions, so ZFC does not decide it. It is not decided by large cardinals either (Levy–Solovay).
Ordinal number | def | ordinal-analysis
A transitive set well-ordered by $\in$. Every well-ordered set is isomorphic to a unique ordinal. Ordinals carry the principles of transfinite induction and recursion; the class of all ordinals is not a set.
Cardinal arithmetic | def |
For infinite cardinals under AC, $\kappa+\lambda=\kappa\lambda=\max(\kappa,\lambda)$. Exponentiation is nontrivial: König's theorem gives $\operatorname{cf}(2^\kappa)>\kappa$, and at regular cardinals this and monotonicity are the only constraints provable in ZFC (Easton).
Cumulative hierarchy | def |
$V_0=\emptyset$, $V_{\alpha+1}=\mathcal P(V_\alpha)$, and $V_\lambda=\bigcup_{\alpha<\lambda}V_\alpha$ at limits. Foundation is equivalent, over the other axioms, to every set lying in some $V_\alpha$. The least such level defines the rank of a set.
Zorn's lemma | thm | order-theory functional-analysis
A nonempty partially ordered set in which each chain has an upper bound has a maximal element. It gives maximal ideals in nonzero unital rings, algebraic closures and the Hahn–Banach theorem.
Cantor–Bernstein theorem | thm |
If there are injections $A\to B$ and $B\to A$, there is a bijection. The proof needs no choice, but the theorem implies excluded middle over constructive set theory (Pradic–Brown).
Martin's axiom | def | forcing general-topology
For each ccc partial order and fewer than $2^{\aleph_0}$ dense sets there is a filter meeting all of them. It follows from CH and is consistent with its failure; $\mathrm{MA}+\neg\mathrm{CH}$ implies Suslin's hypothesis.
Reflection principle | thm |
For each formula $\varphi$ and ordinal $\alpha$ there is $\beta>\alpha$ such that $\varphi$ is absolute between $V_\beta$ and $V$. Hence ZFC proves the consistency of each of its finite subtheories.

## model-theory
Compactness theorem | thm | general-topology
A set of first-order sentences has a model iff each finite subset has one. It is equivalent to compactness of the Stone space of types, and it follows from the completeness theorem or from ultraproducts.
Löwenheim–Skolem theorem | thm |
A theory in a language of cardinality $\le\kappa$ with an infinite model has a model of each infinite cardinality $\geq\kappa$. In particular ZFC, if consistent, has a countable model.
Lindström's theorem | thm |
First-order logic is a maximal logic satisfying both compactness and the downward Löwenheim–Skolem property for countable sets of sentences.
Quantifier elimination | def | real-algebraic-geometry algebraic-varieties
A theory has it if each formula is equivalent to a quantifier-free one. Algebraically closed fields in the language of rings, real closed fields in that of ordered rings, and $\mathbb Q_p$ with predicates for $n$-th powers (Macintyre) are examples.
Ultraproduct | def | nonstandard-analysis
$\prod_iM_i/\mathcal U$, the product modulo equality on a set in the ultrafilter $\mathcal U$. By Łoś's theorem a sentence holds in it iff $\{i:M_i\models\varphi\}\in\mathcal U$. Two structures are elementarily equivalent iff they have isomorphic ultrapowers (Keisler–Shelah).
Type | def | stability-theory
A maximal consistent set of formulas $p(x)$ over a parameter set $A$. Types over $A$ form a compact, totally disconnected space $S(A)$; a model is $\kappa$-saturated if it realises all types over subsets of size $<\kappa$.
Ax–Grothendieck theorem | thm | algebraic-varieties
An injective polynomial map $\mathbb C^n\to\mathbb C^n$ is surjective. The statement is trivial over finite fields, hence true over $\overline{\mathbb F}_p$ for each $p$, and transfers to $\mathbb C$ by completeness of $\mathrm{ACF}_0$ and compactness.
Omitting types theorem | thm |
For a countable consistent theory, each countable family of non-isolated types over $\emptyset$ is omitted by some countable model. Hence a countable complete theory with infinite models is $\aleph_0$-categorical iff it has finitely many $n$-types for each $n$ (Ryll-Nardzewski).
Fraïssé limit | def | ramsey-theory
A countable class of finitely generated structures with the hereditary, joint embedding and amalgamation properties is the age of a unique countable homogeneous structure. Finite linear orders give $(\mathbb Q,<)$, finite graphs the random graph.

## computability-theory
Turing machine | def | complexity-theory automata-theory
A finite control acting on an unbounded tape, given by a transition function $Q\times\Gamma\to Q\times\Gamma\times\{L,R\}$. The functions it computes are the partial recursive ones, equally those definable in $\lambda$-calculus. The Church–Turing thesis identifies them with the effectively calculable functions.
Halting problem | thm | programming-languages
The set $\{e:\varphi_e(e)\text{ is defined}\}$ is computably enumerable but not computable. If it were, one could compute a function differing from each $\varphi_e$ at $e$.
Rice's theorem | thm | program-verification
Let $\mathcal C$ be a set of partial computable functions. Then $\{e:\varphi_e\in\mathcal C\}$ is computable only if $\mathcal C$ is empty or contains all of them.
Recursion theorem | thm | lambda-calculus
For each total computable $f$ there is $e$ with $\varphi_{f(e)}=\varphi_e$ (Kleene). Programs may therefore refer to their own code.
Post's problem | thm |
Is there a c.e. degree strictly between $\mathbf 0$ and $\mathbf 0'$? Friedberg and Muchnik answered yes in 1956–57. Sacks proved that the c.e. degrees are dense.
Arithmetical hierarchy | def | descriptive-set-theory
Classifies subsets of $\mathbb N$ by alternations of number quantifiers over computable relations. $\Sigma^0_1$ sets are the c.e. ones; the hierarchy is strict, and truth in $\mathbb N$ is not arithmetical (Tarski).
Entscheidungsproblem | thm | automated-reasoning
There is no algorithm deciding whether a first-order sentence is valid (Church, Turing 1936). Validity is computably enumerable by Gödel's completeness theorem.
Busy beaver function | def | proof-assistants
$S(n)$ is the maximal number of steps made by a halting 2-symbol Turing machine with $n$ states started on blank tape. It eventually dominates each computable function. $S(5)=47{,}176{,}870$ was proved in Rocq in 2024.

## proof-theory
Gödel's incompleteness theorems | thm | computability-theory
A consistent, computably axiomatised theory $T$ containing enough arithmetic is incomplete (first theorem, with Rosser's improvement), and if it satisfies the derivability conditions it does not prove $\mathrm{Con}(T)$ (second theorem).
Gödel's completeness theorem | thm | model-theory
A first-order sentence is derivable from a theory iff it holds in all models of it. For countable languages it is equivalent to $\mathsf{WKL}_0$ over $\mathsf{RCA}_0$.
Cut elimination | thm | type-theory
Each derivation in the classical or intuitionistic sequent calculus can be transformed into one without cut (Gentzen). The size may grow non-elementarily for first-order logic.
Curry–Howard correspondence | thm | type-theory lambda-calculus proof-assistants
Natural deduction proofs of intuitionistic propositional logic correspond to typed $\lambda$-terms: implication to function types, conjunction to products, normalisation of proofs to $\beta$-reduction. Extended to quantifiers it yields dependent types.
Peano arithmetic | def | ordinal-analysis
First-order theory of $(\mathbb N,0,S,+,\cdot)$ with induction for all formulas. It is incomplete, not finitely axiomatisable (Ryll-Nardzewski), and has countable nonstandard models, none with computable addition (Tennenbaum).
Löb's theorem | thm | modal-logic
If $\mathrm{PA}\vdash\mathrm{Prov}(\ulcorner\varphi\urcorner)\to\varphi$, then $\mathrm{PA}\vdash\varphi$. Taking $\varphi$ to be $\bot$ gives the second incompleteness theorem.
Linear logic | def | monoidal-categories programming-languages
Girard's logic without unrestricted weakening and contraction, in which hypotheses are used exactly once unless marked by $!$. Conjunction and disjunction each split into a multiplicative and an additive form. Proof nets identify proofs that differ by the order of rules.
Craig interpolation | thm | model-theory
If $\varphi\to\psi$ is valid, there is $\theta$ in the common vocabulary with $\varphi\to\theta$ and $\theta\to\psi$ valid. It implies Beth's theorem: implicit definability equals explicit definability.
Dialectica interpretation | def | constructive-mathematics
Gödel's translation of a formula $\varphi$ into $\exists x\forall y\,\varphi_D(x,y)$ with functionals of finite type, proving relative consistency of Heyting arithmetic to the quantifier-free system $T$.

## large-cardinals
Inaccessible cardinal | def |
An uncountable regular strong limit cardinal $\kappa$. Then $V_\kappa\models\mathrm{ZFC}$, so existence is not provable in ZFC if ZFC is consistent. Grothendieck universes are the sets $V_\kappa$ with $\kappa$ inaccessible, apart from trivial cases.
Measurable cardinal | def | measure-theory
An uncountable $\kappa$ with a nonprincipal $\kappa$-complete ultrafilter; equivalently the critical point of an elementary embedding $V\to M$ into a transitive class. Its existence implies $V\neq L$ (Scott).
Woodin cardinal | def | determinacy
$\delta$ such that for each $f:\delta\to\delta$ there are $\kappa<\delta$ closed under $f$ and $j:V\to M$ with critical point $\kappa$ and $V_{j(f)(\kappa)}\subset M$. This level corresponds exactly to determinacy hypotheses.

## forcing
Suslin's problem | conj | general-topology
Is a dense complete linear order without endpoints, in which each disjoint family of open intervals is countable, isomorphic to $\mathbb R$? Independent of ZFC: $\diamondsuit$ gives a counterexample, $\mathrm{MA}+\neg\mathrm{CH}$ excludes one.
Proper forcing axiom | def |
For each proper partial order and $\aleph_1$ dense sets there is a filter meeting them. It implies $2^{\aleph_0}=\aleph_2$ and is consistent relative to a supercompact cardinal.
Boolean-valued model | def | order-theory
The class $V^{\mathbb B}$ in which statements take values in a complete Boolean algebra $\mathbb B$. Axioms of ZFC have value 1. It is an equivalent form of forcing due to Scott, Solovay and Vopěnka.

## descriptive-set-theory
Polish space | def | general-topology probability-theory
A separable completely metrisable space. Every nonempty one is a continuous image of $\mathbb N^{\mathbb N}$, and any two uncountable ones are Borel isomorphic (Kuratowski).
Borel hierarchy | def |
Open sets are $\Sigma^0_1$, complements of $\Sigma^0_\alpha$ sets are $\Pi^0_\alpha$, and countable unions of lower $\Pi^0_\beta$ sets are $\Sigma^0_\alpha$. In an uncountable Polish space it is strict for all $\alpha<\omega_1$.
Borel reducibility | def | ergodic-theory
$E\le_BF$ if a Borel $f$ satisfies $xEy\iff f(x)Ff(y)$. $E$ is smooth if it reduces to equality on $\mathbb R$; a non-smooth Borel equivalence relation admits a reduction from eventual equality of binary sequences (Harrington–Kechris–Louveau).
Baire property | def | real-analysis
A set has it if it differs from an open set by a meagre set. All analytic sets do. It is consistent with ZF plus dependent choice that all sets of reals have it (Solovay; Shelah without an inaccessible).

## type-theory
Martin-Löf type theory | def | proof-assistants constructive-mathematics
Dependent type theory with $\Pi$, $\Sigma$, identity types, inductive types and a hierarchy of universes. Intensional identity types make type checking decidable; adding the reflection rule makes it undecidable.
Calculus of constructions | def | proof-assistants
Typed $\lambda$-calculus of Coquand and Huet with dependent types, polymorphism and type operators, the top of Barendregt's cube. With inductive types and universes it is the basis of Rocq and Lean.
System F | def | programming-languages lambda-calculus
Second-order polymorphic $\lambda$-calculus, with types $\forall\alpha.\,A$. It is strongly normalising (Girard), and the functions $\mathbb N\to\mathbb N$ definable in it are those provably total in second-order arithmetic. Type inference is undecidable (Wells).
Inductive type | def | category-theory proof-assistants
A type generated freely by constructors, with a recursion principle, e.g. $\mathbb N$ with $0$ and $S$. Semantically an initial algebra of an endofunctor. Strict positivity of constructors guarantees consistency.
Identity type | def | homotopy-type-theory
$\mathrm{Id}_A(x,y)$, generated by reflexivity. Hofmann and Streicher showed with groupoids that uniqueness of identity proofs is not derivable; the iterated identity types form a weak $\infty$-groupoid.
Girard's paradox | thm |
Type theory with a type of all types, $\mathsf{Type}:\mathsf{Type}$, is inconsistent. For this reason proof assistants use a hierarchy $\mathsf{Type}_0:\mathsf{Type}_1:\cdots$.

## homotopy-type-theory
Univalence axiom | def | infinity-categories
For types $A,B$ in a universe the canonical map $(A=B)\to(A\simeq B)$ is an equivalence. It implies function extensionality and that isomorphic structures are equal.
Higher inductive type | def | homotopy-theory
A type generated by constructors for points and for paths, e.g. $S^1$ by a point $b$ and a path $b=b$. Truncations and quotients are defined in this way.
Cubical type theory | def | proof-assistants
Type theory with an interval and composition operations in which univalence is a theorem with computational content (Cohen–Coquand–Huber–Mörtberg). It satisfies canonicity: closed terms of type $\mathbb N$ compute to numerals (Huber).

## constructive-mathematics
Heyting algebra | def | order-theory topos-theory
A bounded lattice with an operation $\to$ such that $a\wedge b\le c$ iff $a\le b\to c$. Open sets of a space are an example. Intuitionistic propositional logic is complete for them.
Realizability | def | computability-theory
Kleene's interpretation in which formulas are realised by codes of programs: a realiser of $\forall x\exists y\,\varphi$ computes $y$ from $x$. In the effective topos (Hyland) all functions $\mathbb N\to\mathbb N$ are computable.

## modal-logic
Kripke semantics | def | constructive-mathematics
A model is a set of worlds with an accessibility relation and a valuation. The logics K, T, S4 and S5 are complete for all, reflexive, reflexive transitive, and equivalence relations respectively. Intuitionistic logic is complete for partial orders with persistent valuations.
Bisimulation | def | temporal-logic
A relation between the states of two transition systems preserving atomic properties and matched by transitions in both directions. For image-finite systems, bisimilarity coincides with satisfying the same modal formulas (Hennessy–Milner).

## finite-model-theory
Fagin's theorem | thm | complexity-theory
A class of finite structures closed under isomorphism is in NP iff it is defined by an existential second-order sentence. It gives a characterisation of NP without machines.
Ehrenfeucht–Fraïssé game | def | model-theory
Two players choose elements in two structures for $n$ rounds; the second wins if the chosen tuples are partially isomorphic. She has a winning strategy iff the structures agree on sentences of quantifier rank $\le n$ (finite relational language).

## nonstandard-analysis
Hyperreal numbers | def | real-analysis
An ordered field ${}^*\mathbb R$ properly extending $\mathbb R$ elementarily in the full language. Each finite element is infinitely close to a unique real, its standard part. The derivative is the standard part of a difference quotient with infinitesimal increment.

## algorithmic-randomness
Kolmogorov complexity | def | information-theory
$K(x)=\min\{|p|:U(p)=x\}$ for a universal prefix-free machine $U$. It is defined up to an additive constant, is not computable, and is approximable from above. Its expected value for a computable distribution equals Shannon entropy up to a constant depending on the distribution.
Martin-Löf randomness | def | measure-theory
$X\in2^{\mathbb N}$ is random if it lies in no $\bigcap_nU_n$ with $U_n$ uniformly effectively open of measure $\le2^{-n}$. Almost every sequence is random. Chaitin's $\Omega$, the halting probability, is a random real that is approximable from below.

## stability-theory
Morley's theorem | thm |
If a countable first-order theory has, up to isomorphism, exactly one model in some uncountable cardinal, then it has exactly one in every uncountable cardinal. Such theories have dimensions like that of a vector space or transcendence degree (Baldwin–Lachlan).
Morley rank | def | algebraic-varieties
An ordinal-valued dimension of definable sets: the rank of $X$ is at least $\alpha+1$ if $X$ contains infinitely many disjoint definable sets of rank $\ge\alpha$. In algebraically closed fields it is the dimension of a constructible set.
Vapnik–Chervonenkis dimension | def | empirical-processes
The largest size of a set all of whose subsets are cut out by a family $\mathcal F$. If it is $d$, at most $\sum_{i\le d}\binom ni$ subsets of an $n$-set are cut out (Sauer–Shelah). A formula is NIP iff the family it defines has finite dimension.

## o-minimality
Pila–Wilkie theorem | thm | diophantine-equations
Let $X\subset\mathbb R^n$ be definable in an o-minimal expansion of $\mathbb R$, and remove all connected positive-dimensional semialgebraic subsets. The number of rational points of height $\le T$ in the rest is $O_\varepsilon(T^\varepsilon)$ for each $\varepsilon>0$.

## reverse-mathematics
Second-order arithmetic | def | computability-theory
Two-sorted theory of numbers and sets of numbers. The subsystems $\mathsf{RCA}_0$, $\mathsf{WKL}_0$, $\mathsf{ACA}_0$, $\mathsf{ATR}_0$, $\Pi^1_1\text{-}\mathsf{CA}_0$ differ in their set existence axioms. Each of the last four is equivalent over the first to many classical theorems.
Weak Kőnig's lemma | def | general-topology
Every infinite binary tree has an infinite path. It is equivalent over $\mathsf{RCA}_0$ to compactness of $[0,1]$, Gödel's completeness theorem and Brouwer's fixed point theorem, and is conservative over $\mathsf{RCA}_0$ for arithmetical statements up to $\Pi^1_1$.

## ordinal-analysis
Goodstein's theorem | thm |
Write $n$ in hereditary base 2, replace 2 by 3, subtract 1, replace 3 by 4, and so on: the sequence reaches 0. The proof replaces bases by $\omega$; the statement is not provable in Peano arithmetic (Kirby–Paris).
Fast-growing hierarchy | def | computability-theory
$f_0(n)=n+1$, $f_{\alpha+1}(n)=f_\alpha^{(n)}(n)$, $f_\lambda(n)=f_{\lambda[n]}(n)$. The provably total computable functions of PA are those computable in time bounded by some $f_\alpha$ with $\alpha<\varepsilon_0$.

## infinitary-combinatorics
Stationary set | def |
A subset of a regular uncountable $\kappa$ meeting each closed unbounded set. A regressive function on it, $f(\alpha)<\alpha$, is constant on a stationary subset (Fodor). Each stationary set splits into $\kappa$ disjoint stationary sets (Solovay).
Diamond principle | def | forcing
There are sets $A_\alpha\subset\alpha$ for $\alpha<\omega_1$ such that for each $A\subset\omega_1$ the set $\{\alpha:A\cap\alpha=A_\alpha\}$ is stationary. It holds in $L$, implies CH, and yields a Suslin tree. Shelah proved that $2^{\kappa}=\kappa^+$ suffices for it at $\kappa^+$ for uncountable $\kappa$.

## inner-model-theory
Constructible universe | def | set-theory
$L=\bigcup_\alpha L_\alpha$, where $L_{\alpha+1}$ consists of the subsets of $L_\alpha$ definable over it with parameters. It is the least transitive model of ZF containing all ordinals and satisfies AC and GCH.

## determinacy
Axiom of determinacy | def | measure-theory
Every game on $\mathbb N$ of length $\omega$ is determined. It contradicts AC and implies that all sets of reals are Lebesgue measurable. With infinitely many Woodin cardinals and a measurable above them it holds in $L(\mathbb R)$.

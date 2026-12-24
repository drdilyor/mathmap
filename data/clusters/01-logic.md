# logic | Logic & Foundations | #cdb8ff

## set-theory | Set theory | 3 | 03E
near: infinitary-combinatorics forcing large-cardinals
pre:
thm: Cantor's theorem; Zermelo's well-ordering theorem; Independence of CH (Gödel, Cohen)
Studies the models and consequences of axiom systems such as ZFC, in which every mathematical object is coded as a set in the cumulative hierarchy $V=\bigcup_\alpha V_\alpha$. The central objects are ordinals, cardinals and their arithmetic. The exponent function $\kappa\mapsto 2^\kappa$ is almost unconstrained by ZFC at regular $\kappa$ (Easton), but strongly constrained at singular cardinals: if $\aleph_\omega$ is a strong limit, then $2^{\aleph_\omega}<\aleph_{\omega_4}$ (Shelah). Much of the modern subject measures the strength of hypotheses that ZFC does not decide.

## model-theory | Model theory | 3 | 03C
near: stability-theory o-minimality universal-algebra
pre: set-theory
thm: Compactness theorem; Löwenheim–Skolem theorem; Morley's categoricity theorem
Studies the relation between first-order theories and their models, and the definable sets inside those models. Compactness says that a set of sentences has a model as soon as each finite subset does. Quantifier elimination describes definable sets concretely: in algebraically closed fields they are the constructible sets (Chevalley), and in real closed fields the semialgebraic sets (Tarski). The modern subject classifies theories by combinatorial tameness conditions (stable, simple, NIP, o-minimal) and applies this to algebra and number theory.

## computability-theory | Computability theory | 3 | 03D
near: algorithmic-randomness reverse-mathematics complexity-theory
pre:
thm: Undecidability of the halting problem; Post's theorem; Friedberg–Muchnik theorem
Studies which functions $\mathbb N\to\mathbb N$ are computable, and compares the uncomputable ones by relative computability. Write $A\le_T B$ if $A$ is decidable with an oracle for $B$; the equivalence classes form the upper semilattice of Turing degrees, with jump operator $A\mapsto A'$. Post's theorem ties iterated jumps to the arithmetical hierarchy: a set is $\Sigma^0_{n+1}$ iff it is computably enumerable in $\emptyset^{(n)}$. Friedberg and Muchnik constructed incomparable c.e. degrees by the priority method.

## proof-theory | Proof theory | 3 | 03F
near: ordinal-analysis type-theory constructive-mathematics
pre: computability-theory
thm: Gentzen's cut-elimination theorem; Gödel's incompleteness theorems; Herbrand's theorem
Treats formal proofs as mathematical objects. In the sequent calculus every proof can be transformed into one without the cut rule, which gives consistency results, the subformula property and interpolation. Gödel's second theorem states that a consistent, computably axiomatised theory interpreting enough arithmetic cannot prove its own consistency. Proof mining (Kohlenbach) uses functional interpretations to extract explicit bounds from proofs that appear non-constructive.

## large-cardinals | Large cardinals | 2 | 03E55
near: inner-model-theory determinacy
pre: set-theory
thm: Scott's theorem ($V\ne L$ from a measurable); Kunen inconsistency
Cardinals whose existence is not provable in ZFC and which are linearly ordered, empirically, by consistency strength: inaccessible, weakly compact, measurable, Woodin, supercompact, huge. The strong ones are defined by elementary embeddings $j:V\to M$ with critical point $\kappa$, with strength measured by how close $M$ is to $V$. Kunen showed that in ZFC there is no nontrivial elementary $j:V\to V$. Large cardinals serve as a scale for calibrating other independent statements.

## forcing | Forcing | 2 | 03E40
near: set-theory infinitary-combinatorics topos-theory
pre: set-theory
thm: Cohen's independence of CH; Forcing theorem; Solovay–Tennenbaum theorem
A method for extending a model $M$ of set theory to a larger model $M[G]$ by adjoining a generic filter $G$ on a partial order $\mathbb P\in M$. Truth in the extension is governed by the forcing relation $p\Vdash\varphi$, which is definable in $M$. If $\mathbb P$ has the countable chain condition, cardinals are preserved; adding $\aleph_2$ Cohen reals to a model of CH thus yields $2^{\aleph_0}=\aleph_2$. Iterated forcing gives the consistency of Martin's axiom and of Suslin's hypothesis. Forcing axioms such as PFA and MM decide $2^{\aleph_0}=\aleph_2$.

## descriptive-set-theory | Descriptive set theory | 2 | 03E15
near: determinacy real-analysis general-topology ergodic-theory
pre: set-theory general-topology
thm: Suslin's theorem; Borel determinacy (Martin); Glimm–Effros dichotomy
Studies definable subsets of Polish spaces: Borel, analytic and projective sets. Analytic sets are Lebesgue measurable, have the Baire property, and satisfy the perfect set theorem, while the same statements for higher projective classes are independent of ZFC. A set is Borel iff it and its complement are analytic. A large modern branch compares equivalence relations by Borel reducibility, $E\le_B F$, which gives precise senses in which a classification problem admits no reasonable invariants.

## determinacy | Determinacy | 1 | 03E60
near: large-cardinals descriptive-set-theory
pre: descriptive-set-theory large-cardinals
thm: Martin's Borel determinacy; Martin–Steel projective determinacy
For $A\subseteq\omega^\omega$, two players alternately choose integers and player I wins if the resulting sequence lies in $A$. The set $A$ is determined if one of the players has a winning strategy. ZFC proves this for Borel sets; the axiom of choice refutes it for arbitrary sets. If there are infinitely many Woodin cardinals, every projective set is determined, and hence Lebesgue measurable. The theory $\mathrm{ZF}+\mathrm{AD}$ is equiconsistent with ZFC plus infinitely many Woodin cardinals.

## inner-model-theory | Inner model theory | 1 | 03E45
near: large-cardinals determinacy
pre: set-theory large-cardinals
thm: Gödel's $L\models\mathrm{GCH}$; Jensen's covering lemma
Constructs canonical, finely structured models containing given large cardinals. The prototype is Gödel's constructible universe $L$, which satisfies GCH, AC and $\diamondsuit$. Jensen's covering lemma states that if $0^\sharp$ does not exist, every uncountable set of ordinals is contained in a constructible set of the same cardinality. For larger cardinals one builds models from coherent sequences of extenders and compares them by iteration. Reaching a supercompact cardinal is a major open problem.

## infinitary-combinatorics | Infinitary combinatorics | 1 | 03E05
near: set-theory ramsey-theory set-theoretic-topology
pre: set-theory
thm: Erdős–Rado theorem; Fodor's lemma; Todorcevic's $\omega_1\not\to[\omega_1]^2_{\omega_1}$
Studies partition relations, trees, stationary sets and almost disjoint families on infinite cardinals. The Erdős–Rado theorem states that $(2^{\kappa})^+\to(\kappa^+)^2_\kappa$: a colouring of pairs with $\kappa$ colours on a set of this size has a homogeneous subset of size $\kappa^+$. Principles such as Jensen's $\diamondsuit$ and $\square$ hold in $L$ and construct objects such as Suslin trees, while forcing axioms exclude them. PCF theory studies cofinalities of products of cardinals.

## stability-theory | Stability & classification theory | 2 | 03C45
near: model-theory
pre: model-theory
thm: Shelah's main gap theorem; Hrushovski's group configuration theorem
Shelah's programme to separate first-order theories whose models can be classified from those which have too many. A theory is stable if no formula orders an infinite set of tuples; in a stable theory there is a canonical independence relation, non-forking, generalising linear and algebraic independence. The main gap theorem states that a countable theory either has the maximal number $2^{\kappa}$ of models in each uncountable cardinal $\kappa$, or its models are determined by well-founded trees of invariants. Extensions treat simple and NIP theories.

## o-minimality | O-minimality | 1 | 03C64
near: model-theory real-algebraic-geometry
pre: model-theory
thm: Cell decomposition theorem; Wilkie's theorem; Pila–Wilkie theorem
An expansion of an ordered structure $(M,<,\dots)$ is o-minimal if each definable subset of $M$ is a finite union of points and intervals. This one-variable condition implies finiteness in all dimensions: definable sets have cell decompositions and finitely many definably connected components. Wilkie proved that the real field with exponentiation is o-minimal. The Pila–Wilkie theorem bounds the number of rational points of height $\le T$ on the transcendental part of a definable set by $C_\varepsilon T^\varepsilon$.

## reverse-mathematics | Reverse mathematics | 1 | 03B30
near: computability-theory proof-theory
pre: computability-theory proof-theory
thm: Friedman–Simpson equivalences; Seetapun's theorem
Determines which set existence axioms are necessary to prove theorems of ordinary mathematics, by proving equivalences over the weak base theory $\mathsf{RCA}_0$ of second-order arithmetic. Many theorems turn out to be equivalent to one of four stronger systems. For example, Heine–Borel for $[0,1]$ is equivalent to $\mathsf{WKL}_0$, and Bolzano–Weierstrass to $\mathsf{ACA}_0$. Ramsey's theorem for pairs lies outside this classification: it does not imply $\mathsf{ACA}_0$ (Seetapun) and does not imply $\mathsf{WKL}_0$ (Liu).

## ordinal-analysis | Ordinal analysis | 1 | 03F15
near: proof-theory set-theory
pre: proof-theory
thm: Gentzen's consistency proof; Goodstein's theorem & Kirby–Paris
Assigns to a theory $T$ its proof-theoretic ordinal, the supremum of the order types of computable well-orders that $T$ proves to be well-founded. Gentzen showed that Peano arithmetic has ordinal $\varepsilon_0=\sup\{\omega,\omega^\omega,\omega^{\omega^\omega},\dots\}$. Consequently statements that encode induction up to $\varepsilon_0$, such as the termination of Goodstein sequences, are true but unprovable in PA. Predicative analysis has ordinal $\Gamma_0$ (Feferman–Schütte). Stronger systems require ordinal notations that collapse large cardinals.

## type-theory | Type theory | 2 | 03B38
near: lambda-calculus homotopy-type-theory constructive-mathematics categorical-logic
pre: proof-theory lambda-calculus
thm: Strong normalisation (Tait, Girard); Curry–Howard correspondence
Formal systems whose judgements $\Gamma\vdash a:A$ assign types to terms. In Martin-Löf's dependent type theory, types may depend on terms, propositions are interpreted as types, and proofs as their inhabitants: $\prod_{x:A}B(x)$ encodes universal quantification and $\sum_{x:A}B(x)$ constructive existence. Normalisation yields decidable type checking and consistency. Such systems are used as foundations for proof assistants, including Lean, Rocq and Agda.

## homotopy-type-theory | Homotopy type theory | 1 | 03B38, 55U40
near: type-theory infinity-categories
pre: type-theory homotopy-theory
thm: Univalent model in simplicial sets (Voevodsky); $\pi_1(S^1)\simeq\mathbb Z$ synthetically; Interpretation in ∞-toposes (Shulman)
Interprets types as homotopy types, terms as points and identity types $x=_A y$ as path spaces. Voevodsky's univalence axiom states that for types in a universe, the canonical map $(A=B)\to(A\simeq B)$ is an equivalence. Sets are then the 0-truncated types and propositions the $(-1)$-truncated ones. Higher inductive types allow direct definitions of spheres and other cell complexes. Cubical type theories give the univalence axiom a computational meaning.

## constructive-mathematics | Constructive mathematics | 1 | 03F65
near: proof-theory type-theory topos-theory
pre: proof-theory
thm: Diaconescu's theorem; Gödel–Gentzen negative translation; Bishop's constructive analysis
Mathematics carried out in intuitionistic logic, where a proof of $\exists x\,\varphi(x)$ must provide a witness and $\varphi\vee\neg\varphi$ is not assumed. Diaconescu's theorem shows that the full axiom of choice implies excluded middle in intuitionistic set theory. Bishop developed a large part of analysis in this way, in a form compatible with classical mathematics. Kripke, topological and realizability semantics provide models, and every topos has an internal intuitionistic logic.

## modal-logic | Modal logic | 1 | 03B45
near: proof-theory finite-model-theory
pre: model-theory
thm: Van Benthem's characterisation theorem; Solovay's arithmetical completeness theorem
Extends propositional logic with operators $\Box$ and $\Diamond$, interpreted in Kripke frames $(W,R)$: $\Box\varphi$ holds at $w$ iff $\varphi$ holds at all $v$ with $wRv$. Axioms correspond to frame conditions; for example $\Box p\to p$ defines reflexivity. Van Benthem's theorem identifies modal logic with the bisimulation-invariant fragment of first-order logic. Provability logic GL, with $\Box$ read as "provable in PA", is axiomatised by Löb's axiom $\Box(\Box p\to p)\to\Box p$.

## nonstandard-analysis | Nonstandard analysis | 1 | 03H05, 26E35
near: model-theory real-analysis
pre: model-theory real-analysis
thm: Łoś's theorem; Transfer principle; Loeb measure construction
Uses elementary extensions ${}^*\mathbb R\succ\mathbb R$, usually ultrapowers $\mathbb R^{\mathbb N}/\mathcal U$, to work with actual infinitesimals. By the transfer principle a first-order statement holds in $\mathbb R$ iff its $*$-version holds in ${}^*\mathbb R$. A function $f$ is continuous at a real $x$ iff $f(y)\approx f(x)$ for all $y\approx x$. Loeb's construction turns internal finitely additive measures into genuine $\sigma$-additive ones, with applications in probability and additive combinatorics.

## algorithmic-randomness | Algorithmic randomness | 1 | 03D32, 68Q30
near: computability-theory information-theory
pre: computability-theory measure-theory
thm: Schnorr's theorem; Chaitin's incompleteness theorem
The Kolmogorov complexity $K(x)$ of a string is the length of the shortest program for a universal prefix-free machine that outputs $x$. An infinite binary sequence is Martin-Löf random if it avoids every effectively null set. Schnorr's theorem states that this holds iff $K(X{\restriction}n)\ge n-c$ for some constant $c$ and all $n$. Chaitin showed that a consistent, computably axiomatised theory proves $K(x)>n$ for only finitely many $n$. The subject also studies the interaction of randomness with Turing degrees.

## finite-model-theory | Finite model theory | 1 | 03C13, 68Q19
near: complexity-theory model-theory modal-logic constraint-satisfaction
pre: model-theory complexity-theory
thm: Fagin's theorem; Immerman–Vardi theorem; Trakhtenbrot's theorem; 0–1 law for first-order logic
Studies the expressive power of logics on finite structures, where compactness fails and Ehrenfeucht–Fraïssé games become the main tool. Fagin's theorem states that a class of finite structures is in NP iff it is definable in existential second-order logic. On ordered structures, least fixed point logic captures P (Immerman–Vardi). Whether some logic captures P on all finite structures is open. For a relational vocabulary each first-order sentence has asymptotic probability 0 or 1 on random finite structures.

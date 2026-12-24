## set-theory
Well-founded relation | def | term-rewriting
A relation $\prec$ on $X$ for which every nonempty subset has a minimal element; under dependent choice, equivalently, there is no infinite sequence $x_0\succ x_1\succ\cdots$. It admits induction and recursion along $\prec$, and each $x$ has an ordinal rank $\sup\{\operatorname{rk}(y)+1:y\prec x\}$ if the predecessors of each element form a set. A well-order is a well-founded strict linear order.
lean: WellFounded, IsWellOrder
Cantor's theorem | thm | halting-problem
No map $f:X\to\mathcal P(X)$ is surjective, because $\{x\in X:x\notin f(x)\}$ is not in its image. Hence $|X|<|\mathcal P(X)|=2^{|X|}$ for every set, there is no largest cardinality, and $\mathbb R$, which is equinumerous with $\mathcal P(\mathbb N)$, is uncountable.
lean: Function.cantor_surjective
Well-ordering theorem | thm |
Every set admits a well-order (Zermelo 1904). Over ZF it is equivalent to the axiom of choice: from a well-order of $\bigcup_iX_i$ one chooses the least element of each $X_i$; conversely, a choice function on the nonempty subsets of $X$ enumerates $X$ by transfinite recursion.
needs: axiom-of-choice well-founded-relation transfinite-induction
lean: WellOrderingRel.isWellOrder
Cardinal number | def |
An ordinal that is not in bijection with a smaller ordinal. Under the axiom of choice each set $X$ is equinumerous with exactly one, its cardinality $|X|$, and $|X|\le|Y|$ iff there is an injection $X\to Y$. The infinite cardinals are $\aleph_0<\aleph_1<\cdots<\aleph_\omega<\cdots$, indexed by all ordinals. Without choice there may be sets of incomparable size.
needs: ordinal-number
lean: Cardinal, Cardinal.aleph
Cofinality | def |
$\operatorname{cf}(\alpha)$ is the least order type of an unbounded subset of the limit ordinal $\alpha$. An infinite cardinal $\kappa$ is regular if $\operatorname{cf}(\kappa)=\kappa$, that is, if it is not a union of fewer than $\kappa$ sets of size less than $\kappa$, and singular otherwise. Under AC each successor cardinal $\aleph_{\alpha+1}$ is regular; $\aleph_\omega$ is singular of cofinality $\omega$.
needs: cardinal-number
lean: Ordinal.cof, Cardinal.IsRegular
Axiom of dependent choice | def | constructive-mathematics
If $R$ is a relation on a nonempty set $X$ such that every $x$ has some $y$ with $xRy$, there is a sequence with $x_nRx_{n+1}$ for all $n$. It implies countable choice and is strictly weaker than AC over ZF. It is equivalent to the Baire category theorem for complete metric spaces (Blair), and it is consistent with all sets of reals being Lebesgue measurable.
needs: axiom-of-choice
Absoluteness | def | constructible-universe
A formula $\varphi$ is absolute for a transitive class $M$ if $\varphi^M(a)\iff\varphi(a)$ for all $a\in M$, where $\varphi^M$ has its quantifiers restricted to $M$. Formulas with only bounded quantifiers $\forall x\in y$, $\exists x\in y$ are absolute, so "$x$ is an ordinal" is; "$x$ is a cardinal" and "$y=\mathcal P(x)$" are not in general.
needs: zermelo-fraenkel-axioms ordinal-number
Mostowski collapse | thm | forcing inner-model-theory
Let $E$ be a well-founded, extensional relation on a class $X$ such that $\{y:yEx\}$ is a set for each $x$. Then there are a unique transitive class $M$ and a unique isomorphism $\pi:(X,E)\to(M,\in)$, given by $\pi(x)=\{\pi(y):yEx\}$. In particular a well-founded extensional model of set theory may be assumed transitive.
needs: well-founded-relation zermelo-fraenkel-axioms

## model-theory
First-order logic | def | second-order-arithmetic
A language consists of function and relation symbols with arities. Terms are built from variables and function symbols, atomic formulas are $t=s$ and $R(t_1,\dots,t_n)$, and formulas arise from these by Boolean connectives and by quantifiers $\forall x$, $\exists x$ over elements. A sentence is a formula without free variables. Finiteness and well-foundedness are not expressible by sets of sentences, by compactness.
lean: FirstOrder.Language, FirstOrder.Language.BoundedFormula
First-order structure | def |
For a language $L$, a nonempty set $M$ with a function $f^M:M^n\to M$ for each $n$-ary function symbol and a relation $R^M\subseteq M^n$ for each $n$-ary relation symbol. The relation $M\models\varphi(a)$, truth of $\varphi$ at the tuple $a$, is defined by recursion on $\varphi$ (Tarski). $M$ is a model of a set $T$ of sentences if all of them hold in it.
needs: first-order-logic
lean: FirstOrder.Language.Structure, FirstOrder.Language.Formula.Realize
First-order theory | def |
A set $T$ of sentences; $T\models\varphi$ if $\varphi$ holds in every model of $T$. $T$ is complete if it has a model and for each sentence $\varphi$ either $T\models\varphi$ or $T\models\neg\varphi$. By the Łoś–Vaught test, a satisfiable theory with only infinite models that has, up to isomorphism, one model of some cardinality $\kappa\ge|L|+\aleph_0$ is complete. Dense linear orders without endpoints are an example.
needs: first-order-structure
lean: FirstOrder.Language.Theory, FirstOrder.Language.Theory.IsComplete, Cardinal.Categorical.isComplete
Elementary equivalence | def | ehrenfeucht-fraisse-game
$M\equiv N$ if the two structures satisfy the same sentences. Isomorphic structures are elementarily equivalent, and the converse holds for finite ones. Any two algebraically closed fields of equal characteristic are equivalent, and so are any two real closed fields. $(\mathbb Z,+)\not\equiv(\mathbb Z^2,+)$, since the quotients by $2$ have different orders.
needs: first-order-structure
lean: FirstOrder.Language.ElementarilyEquivalent
Definable set | def | o-minimality
A set $\{x\in M^n:M\models\varphi(x,b)\}$ for a formula $\varphi$ and parameters $b$ from $M$. Definable sets are closed under Boolean operations, products and coordinate projections. An automorphism of $M$ fixing $b$ preserves the set, which is used to prove undefinability: $\mathbb R$ is not definable in the field $\mathbb C$. In $(\mathbb N,+,\cdot)$ they are the arithmetical sets.
needs: first-order-structure
lean: Set.Definable, FirstOrder.Language.DefinableSet
Model completeness | def | wilkies-theorem
$T$ is model complete if every embedding between models of $T$ is elementary; equivalently every formula is equivalent modulo $T$ to an existential one (Robinson). Quantifier elimination implies it; the theory of the field $\mathbb R$ in the ring language is model complete without eliminating quantifiers. The model companion of a universal theory is the model complete theory with the same universal consequences, if it exists.
needs: elementary-embedding first-order-theory
Saturated model | def |
$M$ is saturated if it realises every type over every $A\subset M$ with $|A|<|M|$. Two saturated models of a complete theory of the same cardinality are isomorphic, and elementary maps between small subsets extend to automorphisms. Existence in a given cardinal requires hypotheses such as stability or $2^{<\kappa}=\kappa$. A large saturated or strongly homogeneous model in which one works is called a monster model.
needs: type first-order-theory
Indiscernible sequence | def | ramseys-theorem
$(a_i)_{i\in I}$, $I$ linearly ordered, such that $M\models\varphi(a_{i_1},\dots,a_{i_n})\leftrightarrow\varphi(a_{j_1},\dots,a_{j_n})$ for every formula $\varphi$ and all $i_1<\cdots<i_n$, $j_1<\cdots<j_n$. By Ramsey's theorem and compactness, each theory with infinite models has models with nonconstant indiscernible sequences of any order type (Ehrenfeucht–Mostowski).
needs: compactness-theorem first-order-structure
Interpretation between structures | def |
$N$ is interpretable in $M$ if it is isomorphic to a structure whose universe is a quotient of a definable subset of some $M^n$ by a definable equivalence relation, with definable relations and functions. Examples are $\mathbb C$ in $\mathbb R$ and $\operatorname{Frac}(R)$ in a domain $R$. If $N$ is interpretable in $M$ without parameters, decidability of the theory passes from $M$ to $N$.
needs: definable-set
Elimination of imaginaries | def | stability-theory
A theory eliminates imaginaries if for each $\emptyset$-definable equivalence relation $E$ on $M^n$ there is an $\emptyset$-definable function $f:M^n\to M^k$ with $xEy\iff f(x)=f(y)$, so quotients by definable equivalence relations are again definable sets. Algebraically closed and real closed fields have it; an infinite set without structure does not, because of unordered pairs. Shelah's $M^{\mathrm{eq}}$ adjoins the quotients as sorts.
needs: definable-set
Decidable theory | def | presburger-arithmetic hilberts-tenth-problem
A theory $T$ for which $\{\varphi:T\models\varphi\}$ is computable. Every complete theory with a computable set of axioms is decidable, by searching for proofs. The theories of $\mathbb R$ and $\mathbb C$ as fields (Tarski) and of $\mathbb Q_p$ (Ax–Kochen, Ershov) are decidable; those of the ring $\mathbb Z$ and the field $\mathbb Q$ (J. Robinson) are not.
needs: first-order-theory godels-completeness-theorem partial-recursive-function
Ax–Kochen–Ershov theorem | thm | p-adic-numbers valuation-theory
Two henselian valued fields of residue characteristic $0$ are elementarily equivalent iff their residue fields and their value groups are. Consequently each sentence holds in $\mathbb Q_p$ iff it holds in $\mathbb F_p((t))$, for all but finitely many primes $p$. Hence for each $d$ and all $p>p_0(d)$ every form of degree $d$ over $\mathbb Q_p$ in more than $d^2$ variables has a nontrivial zero.
needs: elementary-equivalence hensels-lemma ultraproduct
Vaught's conjecture | conj | silvers-dichotomy
A countable complete first-order theory has either at most $\aleph_0$ or exactly $2^{\aleph_0}$ countable models up to isomorphism. Morley proved that the number is $\le\aleph_1$ or $2^{\aleph_0}$; for $\omega$-stable theories the conjecture holds (Shelah–Harrington–Makkai). Counterexamples were announced in 2026, for $L_{\omega_1\omega}$ in October (Ackerman–Freer–Knight) and for first-order theories in December (Conant–Freitag–Harrison-Trainor–Terry), not yet refereed.
needs: first-order-theory cardinal-number

## computability-theory
Partial recursive function | def | lambda-calculus
A partial function $\mathbb N^k\to\mathbb N$ obtained from the primitive recursive operations and minimisation $\mu y\,[f(x,y)=0]$, the least such $y$ provided that $f(x,z)$ is defined for all $z<y$. By Kleene's normal form each has the form $U(\mu y\,[T(e,x,y)=0])$ with fixed primitive recursive $T,U$. A computable function is a total one.
needs: primitive-recursive-function
lean: Nat.Partrec, Computable
Universal Turing machine | thm | halting-problem
There is a partial computable function $U(e,x)$ such that the functions $\varphi_e=U(e,\cdot)$ are exactly the partial computable functions of one variable; $e$ is called an index of $\varphi_e$. There is no such total function for the total computable functions, since $x\mapsto U(x,x)+1$ would differ from each of them.
needs: turing-machine partial-recursive-function
lean: Nat.Partrec.Code.eval_part, Nat.Partrec.Code.exists_code
S-m-n theorem | thm |
For each partial computable $f(x,y)$ there is a total computable, injective $s$ with $\varphi_{s(x)}(y)=f(x,y)$ for all $x,y$ (Kleene). Thus a program can be specialised to a given input computably. Reductions between index sets and the recursion theorem are proved with it.
needs: universal-turing-machine
lean: Nat.Partrec.Code.smn
Computably enumerable set | def | hilberts-tenth-problem
A set $A\subseteq\mathbb N$ that is the domain of a partial computable function; equivalently empty or the range of a total computable function, or the projection of a computable relation. $A$ is computable iff $A$ and $\mathbb N\setminus A$ are c.e. (Post). The standard enumeration is $W_e=\operatorname{dom}\varphi_e$. By Matiyasevich's theorem c.e. sets are the Diophantine ones.
needs: partial-recursive-function
lean: REPred, ComputablePred.computable_iff_re_compl_re
Many-one reducibility | def | np-completeness
$A\le_mB$ if there is a total computable $f$ with $x\in A\iff f(x)\in B$. If $B$ is computable or c.e., so is $A$. The halting set is $\le_m$-complete among c.e. sets. It is finer than Turing reducibility: the halting set and its complement are Turing equivalent but not $m$-equivalent.
needs: computably-enumerable-set
lean: ManyOneReducible
Turing reducibility | def |
$A\le_TB$ if the characteristic function of $A$ is computed by a machine that may query membership in $B$ during the computation. Each halting computation makes only finitely many queries, so Turing functionals $\Phi_e^B$ are continuous in $B$. The relation is a preorder on $2^{\mathbb N}$.
needs: turing-machine
Turing jump | def |
$A'=\{e:\Phi_e^A(e)\text{ is defined}\}$, the halting problem relative to $A$. $A<_TA'$, a set is c.e. in $A$ iff it is $\le_mA'$, and $A\le_TB$ iff $A'\le_mB'$. Iterates are written $A^{(n)}$. Every degree $\ge\mathbf 0'$ is the jump of some degree (Friedberg).
needs: turing-reducibility halting-problem many-one-reducibility
Post's theorem | thm |
$A$ is $\Sigma^0_{n+1}$ iff it is computably enumerable relative to $\emptyset^{(n)}$, and $\emptyset^{(n)}$ is $\Sigma^0_n$-complete under $\le_m$ for $n\ge1$. Consequently $A$ is $\Delta^0_{n+1}$ iff $A\le_T\emptyset^{(n)}$. For $n=1$: the sets computable from the halting problem are those whose characteristic function is a limit of a computable sequence of functions (Shoenfield).
needs: arithmetical-hierarchy turing-jump
Low basis theorem | thm | weak-konigs-lemma martin-lof-randomness
Every nonempty $\Pi^0_1$ class in $2^{\mathbb N}$, that is, the set of paths of a computable binary tree, has a member $X$ with $X'\le_T\emptyset'$ (Jockusch–Soare 1972). Some such classes have no computable member. For instance, Peano arithmetic has a complete consistent extension of low degree but no computable one.
needs: turing-jump
Friedberg–Muchnik theorem | thm | posts-problem
There are computably enumerable sets $A,B$ with $A\not\le_TB$ and $B\not\le_TA$ (Friedberg 1957, Muchnik 1956). Hence $\mathbf 0<_T\deg(A)<_T\mathbf 0'$, which solves Post's problem. One enumerates $A$ and $B$ in stages so as to satisfy $A\ne\Phi_e^B$ and $B\ne\Phi_e^A$ for all $e$; each of these requirements acts only finitely often.
needs: computably-enumerable-set turing-reducibility
Priority method | algo | posts-problem
Construction of a c.e. set in stages that satisfies infinitely many requirements $R_0,R_1,\dots$, ordered by priority: an action for $R_i$ may undo actions for $R_j$ only if $i<j$. In finite injury arguments each requirement is disturbed finitely often. The density theorem of Sacks needs infinite injury; such constructions are organised on a tree of strategies.
needs: computably-enumerable-set turing-reducibility
Hyperarithmetical set | def | descriptive-set-theory
A subset of $\mathbb N$ computable from some $\emptyset^{(\alpha)}$, where the jump is iterated along a notation for a computable ordinal $\alpha<\omega_1^{CK}$. Kleene proved that these are exactly the $\Delta^1_1$ sets, those definable both by $\exists X\,\varphi$ and by $\forall X\,\psi$ with $\varphi,\psi$ arithmetical. Arithmetical truth is hyperarithmetical but not arithmetical.
needs: turing-jump computable-ordinal

## proof-theory
Sequent calculus | def | linear-logic
Derives sequents $\Gamma\vdash\Delta$ between finite lists of formulas, read as $\bigwedge\Gamma\to\bigvee\Delta$. Each connective has rules introducing it on the left and on the right; structural rules are weakening, contraction and exchange. The cut rule infers $\Gamma,\Gamma'\vdash\Delta,\Delta'$ from $\Gamma\vdash\Delta,A$ and $A,\Gamma'\vdash\Delta'$. Restricting $\Delta$ to at most one formula gives intuitionistic logic (Gentzen).
needs: first-order-logic
Herbrand's theorem | thm | automated-reasoning
Let $\varphi(x)$ be quantifier-free, in a language with a constant. Then $\exists x\,\varphi(x)$ is valid iff some finite disjunction $\varphi(t_1)\vee\dots\vee\varphi(t_n)$ with closed terms $t_i$ is a tautology, where instances of the equality axioms are allowed if $=$ occurs. By Skolemisation, unsatisfiability of a set of sentences reduces to propositional unsatisfiability of ground instances.
needs: first-order-logic cut-elimination
Conservative extension | def |
$T'\supseteq T$ is conservative over $T$ for a class $\Gamma$ of sentences of the language of $T$ if $T'\vdash\varphi$ implies $T\vdash\varphi$ for $\varphi\in\Gamma$. Then consistency of $T$ implies that of $T'$, if $\bot\in\Gamma$. Examples: $\mathsf{ACA}_0$ over PA and von Neumann–Bernays–Gödel class theory with global choice over ZFC for all sentences, and ZFC over ZF for arithmetical sentences.
needs: first-order-theory
Primitive recursive arithmetic | def |
Quantifier-free theory with a symbol and defining equations for each primitive recursive function, and induction for quantifier-free formulas (Skolem). It is commonly identified with Hilbert's finitary mathematics (Tait), and it is the usual base for relative consistency proofs. $\mathrm I\Sigma_1$, PA with induction restricted to $\Sigma_1$ formulas, is $\Pi_2$-conservative over it (Parsons).
needs: primitive-recursive-function conservative-extension
Robinson arithmetic | def | entscheidungsproblem
Finitely axiomatised theory $\mathsf Q$ in the language $0,S,+,\cdot$: $S$ is injective, $0$ is not a successor, every $x\ne0$ is a successor, and the recursion equations for $+$ and $\cdot$; no induction. It does not prove $x+y=y+x$, but it represents every computable function. Hence each consistent extension of $\mathsf Q$ is undecidable.
needs: first-order-theory partial-recursive-function
Arithmetisation of syntax | def |
An injective coding $\varphi\mapsto\ulcorner\varphi\urcorner\in\mathbb N$ of formulas and proofs for which syntactic operations such as substitution are computable. For a computably axiomatised theory $T$ the relation "$y$ codes a $T$-proof of the formula with code $x$" is computable, hence represented in Robinson arithmetic, and $\mathrm{Prov}_T(x)$, the existence of such a $y$, is $\Sigma^0_1$.
needs: robinson-arithmetic arithmetical-hierarchy
Diagonal lemma | thm | recursion-theorem
Let $T$ extend Robinson arithmetic. For every formula $\varphi(x)$ with one free variable there is a sentence $\psi$ with $T\vdash\psi\leftrightarrow\varphi(\ulcorner\psi\urcorner)$. With $\varphi=\neg\mathrm{Prov}_T$ it yields Gödel's sentence, which $T$ does not prove if $T$ is consistent and computably axiomatised.
needs: arithmetisation-of-syntax
Provability predicate | def | provability-logic
For $T\supseteq\mathrm{PA}$ computably axiomatised, write $\Box\varphi$ for $\mathrm{Prov}_T(\ulcorner\varphi\urcorner)$. The Hilbert–Bernays–Löb conditions are: $T\vdash\varphi$ implies $T\vdash\Box\varphi$; $T\vdash\Box(\varphi\to\psi)\to(\Box\varphi\to\Box\psi)$; $T\vdash\Box\varphi\to\Box\Box\varphi$. $\mathrm{Con}(T)$ is $\neg\Box\bot$. The conditions depend on the chosen definition: for Rosser's modified predicate consistency is provable.
needs: arithmetisation-of-syntax peano-arithmetic
Tarski's undefinability theorem | thm |
There is no arithmetical formula $\mathrm{Tr}(x)$ with $\mathbb N\models\mathrm{Tr}(\ulcorner\varphi\urcorner)\leftrightarrow\varphi$ for all sentences $\varphi$, and no consistent extension of Robinson arithmetic proves all these equivalences for a formula of its language. For the $\Sigma_n$ sentences with fixed $n\ge1$ there is a $\Sigma_n$ truth definition.
needs: diagonal-lemma
Gödel's system T | def | type-theory lambda-calculus
Simply typed $\lambda$-calculus with a type $\mathbb N$ and a recursor $R_\sigma:\sigma\to(\mathbb N\to\sigma\to\sigma)\to\mathbb N\to\sigma$ for each finite type $\sigma$. All terms are strongly normalising (Tait). Recursion at type $\mathbb N\to\mathbb N$ defines Ackermann's function. The functions $\mathbb N\to\mathbb N$ definable in it are the provably recursive functions of PA.
needs: primitive-recursive-function provably-recursive-function
Proof mining | def | ergodic-theory
Extraction of quantitative information from given proofs by proof interpretations, initiated by Kreisel. Kohlenbach's metatheorems, based on monotone functional interpretation, guarantee computable bounds that are uniform in parameters from bounded metric spaces. For convergence statements one obtains in general no computable rate but a bound on $n$ with $d(x_i,x_j)<\varepsilon$ for $i,j\in[n,n+g(n)]$, for given $\varepsilon$ and $g$.
needs: dialectica-interpretation

## large-cardinals
Consistency strength | def | ordinal-analysis
$S\le T$ if a weak base theory such as primitive recursive arithmetic proves $\mathrm{Con}(T)\to\mathrm{Con}(S)$; $S,T$ are equiconsistent if $S\le T\le S$. ZFC with an inaccessible cardinal proves $\mathrm{Con}(\mathrm{ZFC})$ and is therefore strictly stronger than ZFC if consistent, whereas ZFC with or without CH are equiconsistent. Artificial theories can be incomparable; large cardinal axioms are observed to be linearly ordered.
needs: godels-incompleteness-theorems zermelo-fraenkel-axioms
Mahlo cardinal | def |
An inaccessible cardinal $\kappa$ such that the regular cardinals below $\kappa$ form a stationary subset of $\kappa$. Then the inaccessible cardinals below $\kappa$ are also stationary, so $\kappa$ is the $\kappa$-th inaccessible, and $V_\kappa$ is a model of ZFC with a proper class of inaccessible cardinals.
needs: inaccessible-cardinal stationary-set
Weakly compact cardinal | def | compactness-theorem
An uncountable $\kappa$ with $\kappa\to(\kappa)^2_2$: each 2-colouring of the pairs from $\kappa$ has a homogeneous set of size $\kappa$. Equivalently $\kappa$ is inaccessible and every tree of height $\kappa$ with levels of size $<\kappa$ has a branch of length $\kappa$. Such $\kappa$ are Mahlo, and measurable cardinals are weakly compact.
needs: partition-relation inaccessible-cardinal
Critical point of an elementary embedding | def | extender
For a nontrivial elementary $j:V\to M$ with $M$ a transitive class, the least ordinal $\kappa$ with $j(\kappa)>\kappa$. Then $\kappa$ is measurable: $U=\{X\subseteq\kappa:\kappa\in j(X)\}$ is a normal, nonprincipal, $\kappa$-complete ultrafilter. Conversely the ultrapower of $V$ by such a $U$ gives an embedding with critical point $\kappa$ and $M^\kappa\subset M$, but $U\notin M$.
needs: elementary-embedding measurable-cardinal
Supercompact cardinal | def | proper-forcing-axiom
$\kappa$ such that for each $\lambda\ge\kappa$ there is an elementary $j:V\to M$ with critical point $\kappa$, $j(\kappa)>\lambda$ and $M^\lambda\subset M$. Equivalently there are normal fine $\kappa$-complete ultrafilters on $\mathcal P_\kappa(\lambda)$ for all $\lambda\ge\kappa$. It implies strong compactness: every $\kappa$-complete filter extends to a $\kappa$-complete ultrafilter. Forcing axioms such as PFA were proved consistent from it.
needs: critical-point-of-an-elementary-embedding
Kunen inconsistency | thm |
In ZFC there is no nontrivial elementary embedding $j:V\to V$, where $j$ may be any class that can be used in replacement. More precisely, for no ordinal $\lambda$ is there a nontrivial elementary $j:V_{\lambda+2}\to V_{\lambda+2}$ (Kunen 1971). The proof uses the axiom of choice.
needs: critical-point-of-an-elementary-embedding axiom-of-choice
Rank-into-rank axiom | def | quandle
The existence of a nontrivial elementary $j:V_\lambda\to V_\lambda$ with $\lambda$ a limit (I3), or of $j:V_{\lambda+1}\to V_{\lambda+1}$ (I1); these lie just below Kunen's inconsistency. The embeddings $V_\lambda\to V_\lambda$ carry the operation $j\cdot k=\bigcup_{\alpha<\lambda}j(k{\restriction}V_\alpha)$, which is left distributive; Laver proved that $j$ generates a free left distributive algebra.
needs: kunen-inconsistency
Vopěnka's principle | def | presentable-infinity-category
For every proper class of structures in one first-order language there are two distinct members with an elementary embedding of one into the other. It implies that there is a proper class of supercompact cardinals. Equivalently, no locally presentable category has a full subcategory that is large and discrete (Adámek–Rosický); it implies that every cohomology theory has a Bousfield localisation of spaces.
needs: elementary-embedding first-order-structure
Lévy–Solovay theorem | thm | continuum-hypothesis
If $\kappa$ is measurable and $\mathbb P$ is a partial order with $|\mathbb P|<\kappa$, then $\kappa$ remains measurable after forcing with $\mathbb P$. The same holds for most other large cardinals, such as supercompact ones. Since CH can be made true or false by forcing of size less than the first inaccessible cardinal, these axioms do not decide it.
needs: measurable-cardinal generic-extension

## forcing
Notion of forcing | def |
A partially ordered set $\mathbb P$ with greatest element; its elements are called conditions, and $p\le q$ is read "$p$ is stronger than $q$" (some authors reverse the order). $p,q$ are compatible if some $r$ satisfies $r\le p$ and $r\le q$. $D\subseteq\mathbb P$ is dense if each $p$ has some $d\le p$ in $D$. The finite partial functions $\omega\to2$ ordered by $\supseteq$ are an example.
needs: partially-ordered-set
Generic filter | def | baire-category-theorem
For a transitive model $M$ of ZFC and $\mathbb P\in M$, a filter $G\subseteq\mathbb P$ that meets every dense $D\subseteq\mathbb P$ with $D\in M$. If $M$ is countable, each $p\in\mathbb P$ lies in such a $G$ (Rasiowa–Sikorski). If every condition has two incompatible extensions, then $G\notin M$, because $\mathbb P\setminus G$ is dense.
needs: notion-of-forcing zermelo-fraenkel-axioms
Generic extension | def |
A $\mathbb P$-name is a set of pairs $(\sigma,p)$ with $\sigma$ a $\mathbb P$-name and $p\in\mathbb P$. Given an $M$-generic $G$ put $\tau_G=\{\sigma_G:(\sigma,p)\in\tau,\ p\in G\}$ and $M[G]=\{\tau_G:\tau\in M\text{ a name}\}$. This is the least transitive model of ZFC containing $M\cup\{G\}$, and it has the same ordinals as $M$.
needs: generic-filter
Forcing theorem | thm |
Let $M$ be a countable transitive model of ZFC and let $p\Vdash\varphi(\tau)$ mean that $M[G]\models\varphi(\tau_G)$ for every $M$-generic $G$ containing $p$. For each formula $\varphi$ this relation is definable in $M$, and $M[G]\models\varphi(\tau_G)$ holds iff some $p\in G$ forces $\varphi(\tau)$ (Cohen). Hence statements about $M[G]$ can be proved inside $M$.
needs: generic-extension
Ccc forcing | def | martins-axiom
A notion of forcing with the countable chain condition: every antichain, that is, every set of pairwise incompatible conditions, is countable. Such notions preserve cofinalities and cardinals, since each function $f:\alpha\to\beta$ in $M[G]$ has some $F\in M$ with $f(\xi)\in F(\xi)$ and $F(\xi)$ countable in $M$ for all $\xi<\alpha$. Without extra axioms a product of two ccc notions need not be ccc.
needs: generic-extension
Cohen real | def | continuum-hypothesis baire-property
The union of a generic filter for the finite partial functions $\omega\to2$; equivalently an element of $2^\omega$ outside every meagre Borel set coded in the ground model. Finite partial functions $\omega_2\times\omega\to2$ are ccc and add $\aleph_2$ of them, whence $2^{\aleph_0}\ge\aleph_2$. Replacing meagre by null sets one obtains random reals.
needs: ccc-forcing
Easton's theorem | thm | singular-cardinals-hypothesis
Let $M\models\mathrm{ZFC}+\mathrm{GCH}$ and let $F$ be a class function in $M$ from regular to all infinite cardinals with $F(\kappa)\le F(\lambda)$ for $\kappa\le\lambda$ and $\operatorname{cf}(F(\kappa))>\kappa$. Then there is a class forcing extension with the same cardinals and cofinalities in which $2^\kappa=F(\kappa)$ for all regular $\kappa$.
needs: generic-extension cofinality
Iterated forcing | def | martins-axiom
$\mathbb P*\dot{\mathbb Q}$ for a $\mathbb P$-name $\dot{\mathbb Q}$ of a forcing notion: pairs $(p,\dot q)$, where $(p',\dot q')\le(p,\dot q)$ if $p'\le p$ and $p'\Vdash\dot q'\le\dot q$. Transfinite iterations need a choice of supports at limits. Finite-support iterations of ccc notions are ccc (Solovay–Tennenbaum), which gives the consistency of Martin's axiom with $2^{\aleph_0}>\aleph_1$.
needs: forcing-theorem ccc-forcing
Solovay–Tennenbaum theorem | thm |
If ZFC is consistent, so is ZFC with Martin's axiom and $2^{\aleph_0}>\aleph_1$; in this theory Suslin's problem has a positive answer. Over a model of GCH one takes a finite-support iteration of length $\omega_2$ of ccc notions of forcing in which each ccc notion of size $\aleph_1$ of an intermediate model occurs. Every family of $\aleph_1$ dense sets already lies in an intermediate model.
needs: martins-axiom iterated-forcing suslins-problem
Proper forcing | def |
$\mathbb P$ is proper if for every uncountable $\lambda$ it preserves stationary subsets of $[\lambda]^{\aleph_0}$ (Shelah). Notions that are ccc and notions in which every decreasing sequence $p_0\ge p_1\ge\cdots$ has a lower bound are proper. Proper notions preserve $\omega_1$, and countable-support iterations of proper notions are proper.
needs: iterated-forcing stationary-set
Lévy collapse | def | inaccessible-cardinal
For regular $\mu<\kappa$ the notion $\mathrm{Col}(\mu,<\kappa)$ of partial functions $p$ on $\kappa\times\mu$ of size $<\mu$ with $p(\alpha,\xi)<\alpha$ for $\alpha>0$, ordered by $\supseteq$. It adds surjections $\mu\to\alpha$ for all $0<\alpha<\kappa$. If $\kappa$ is inaccessible, it has no antichain of size $\kappa$, and $\kappa$ becomes $\mu^+$.
needs: generic-extension cofinality
Martin's maximum | def |
For every notion of forcing that preserves stationary subsets of $\omega_1$ and every family of $\aleph_1$ dense sets there is a filter meeting all of them. It is a maximal forcing axiom of this form and consistent relative to a supercompact cardinal (Foreman–Magidor–Shelah). It implies PFA, so $2^{\aleph_0}=\aleph_2$. Its strengthening $\mathrm{MM}^{++}$ implies Woodin's axiom $(*)$ (Asperó–Schindler 2021).
needs: notion-of-forcing stationary-set

## descriptive-set-theory
Baire space of sequences | def | p-adic-numbers
$\omega^\omega=\mathbb N^{\mathbb N}$ with the product topology, given by the metric $2^{-\min\{n:x_n\ne y_n\}}$ for $x\ne y$. It is Polish and homeomorphic to the irrational numbers, by continued fractions. Its closed sets are the sets $[T]$ of infinite paths of trees $T$ of finite sequences. Its elements are often called reals.
needs: polish-space
Standard Borel space | def | measure-algebra-and-lebesgue-spaces
A set with a $\sigma$-algebra that is the Borel $\sigma$-algebra of some Polish topology. Two such spaces are isomorphic iff they have the same cardinality, which is finite, $\aleph_0$ or $2^{\aleph_0}$ (Kuratowski). Borel subsets of standard Borel spaces are standard Borel. The space of closed subsets of a Polish space with the Effros structure is an example.
needs: polish-space sigma-algebra
lean: StandardBorelSpace, PolishSpace.measurableEquivOfNotCountable
Analytic set | def |
A subset of a Polish space that is empty or a continuous image of $\omega^\omega$; equivalently the projection to $X$ of a Borel, or of a closed, subset of $X\times\omega^\omega$. Borel sets are analytic, and every uncountable Polish space has an analytic set that is not Borel (Suslin). The set of trees on $\omega$ with an infinite path is a complete example.
needs: baire-space-of-sequences
lean: MeasureTheory.AnalyticSet
Lusin separation theorem | thm |
Disjoint analytic subsets $A,B$ of a Polish space are separated by a Borel set $C$, that is, $A\subseteq C$ and $B\cap C=\emptyset$. Hence a set is Borel iff it and its complement are analytic (Suslin). Injective Borel images of Borel sets in Polish spaces are Borel (Lusin–Souslin).
needs: analytic-set
lean: MeasureTheory.AnalyticSet.measurablySeparable, MeasureTheory.AnalyticSet.measurableSet_of_compl
Projective set | def | second-order-arithmetic
$\Sigma^1_1$ sets are the analytic ones, $\Pi^1_n$ sets are complements of $\Sigma^1_n$ sets, $\Sigma^1_{n+1}$ sets are projections of $\Pi^1_n$ subsets of $X\times\omega^\omega$, and $\Delta^1_n=\Sigma^1_n\cap\Pi^1_n$. The hierarchy is strict in uncountable Polish spaces. If $V=L$, there is a $\Delta^1_2$ well-order of $\mathbb R$, and hence a non-measurable $\Delta^1_2$ set (Gödel).
needs: analytic-set
Perfect set property | def | continuum-hypothesis
A subset of a Polish space has it if it is countable or contains a homeomorphic copy of the Cantor set. Closed sets have it (Cantor–Bendixson), and so do all analytic sets (Suslin); thus no analytic set is a counterexample to CH. Under AC there are sets without it (Bernstein). For all coanalytic sets it is equivalent to $\omega_1^{L[a]}<\omega_1$ for every real $a$.
needs: polish-space cantor-set
Kondô's uniformisation theorem | thm | axiom-of-choice
For Polish $X,Y$, each $\Pi^1_1$ set $P\subseteq X\times Y$ contains a $\Pi^1_1$ set $P^*$ that is the graph of a function with the same projection to $X$. It follows that $\Sigma^1_2$ sets have $\Sigma^1_2$ uniformisations. Borel sets need not have Borel ones, but do if all sections are countable (Lusin–Novikov).
needs: projective-set
Silver's dichotomy | thm | borel-reducibility
A coanalytic equivalence relation on a Polish space has either at most countably many classes or a perfect set of pairwise inequivalent points, hence $2^{\aleph_0}$ classes. For analytic relations it fails: on codes of linear orders of $\omega$, isomorphism together with one class for all non-well-orders has exactly $\aleph_1$ classes.
needs: projective-set perfect-set-property
Glimm–Effros dichotomy | thm | unitary-representations
Let $E$ be a Borel equivalence relation on a Polish space $X$. Either $E$ is smooth, that is, a Borel $f:X\to\mathbb R$ satisfies $xEy\iff f(x)=f(y)$, or there is a continuous injection $f:2^{\mathbb N}\to X$ with $xE_0y\iff f(x)Ef(y)$, where $xE_0y$ means $x_n=y_n$ for all but finitely many $n$ (Harrington–Kechris–Louveau 1990). Glimm and Effros proved cases for group actions.
needs: borel-reducibility
Countable Borel equivalence relation | def | orbit-equivalence amenable-group
A Borel equivalence relation on a standard Borel space with countable classes. Each is the orbit relation of a Borel action of a countable group (Feldman–Moore). It is hyperfinite if it is an increasing union of Borel relations with finite classes; equivalently it is given by a Borel action of $\mathbb Z$. Whether every Borel action of a countable amenable group gives a hyperfinite relation is a question of Weiss.
needs: standard-borel-space borel-reducibility
Solovay model | thm | lebesgue-measure
Let $\kappa$ be inaccessible and $G$ generic for $\mathrm{Col}(\omega,<\kappa)$. In $L(\mathbb R)$ of $V[G]$, ZF and dependent choice hold and every set of reals is Lebesgue measurable, has the Baire property and has the perfect set property (Solovay 1970). For measurability the inaccessible cardinal cannot be avoided (Shelah).
needs: levy-collapse axiom-of-dependent-choice baire-property perfect-set-property

## determinacy
Gale–Stewart game | def | parity-games
For a set $X$ and $A\subseteq X^\omega$, players I and II alternately choose $x_0,x_1,x_2,\dots\in X$, and I wins iff $(x_n)\in A$. A strategy for a player is a function from finite sequences of earlier moves to moves; it is winning if the player wins every run that follows it. $A$ is determined if one of the players has a winning strategy. At most one has.
needs: baire-space-of-sequences
Open determinacy | thm | reverse-mathematics
If $A\subseteq X^\omega$ is open or closed in the product topology with $X$ discrete, the game $G(A)$ is determined (Gale–Stewart 1953). If $A$ is open and I has no winning strategy, II wins by always moving to a position from which I still has none. For countable $X$ and codes for sets in second-order arithmetic the statement is equivalent to $\mathsf{ATR}_0$.
needs: gale-stewart-game
Banach–Mazur game | def | baire-category-theorem
Players alternately choose nonempty open sets $U_0\supseteq V_0\supseteq U_1\supseteq\cdots$ in a space $X$; the second player wins iff $A\cap\bigcap_nU_n=\emptyset$. She has a winning strategy iff $A$ is meagre (Oxtoby). In a complete metric space the first player has one iff $A$ is comeagre in some nonempty open set. Determinacy of these games therefore implies the Baire property.
needs: gale-stewart-game baire-property
Borel determinacy | thm |
For every set $X$ and each Borel $A\subseteq X^\omega$, with $X$ discrete, the game $G(A)$ is determined (Martin 1975). For $X=\omega$ the proof uses sets of size $\beth_\alpha$ for all $\alpha<\omega_1$, and this is necessary: Zermelo set theory, which lacks replacement, does not prove it (Friedman).
needs: open-determinacy borel-hierarchy
Wadge reducibility | def | many-one-reducibility
For $A,B\subseteq\omega^\omega$, $A\le_WB$ if $A=f^{-1}(B)$ for a continuous $f:\omega^\omega\to\omega^\omega$. By determinacy of a suitable game, any two Borel sets satisfy $A\le_WB$ or $B\le_W\omega^\omega\setminus A$ (Wadge), and the relation is well-founded on Borel sets (Martin–Monk). Its degrees refine the Borel hierarchy.
needs: borel-determinacy
Analytic determinacy | thm | measurable-cardinal
All games on $\omega$ with analytic payoff set are determined if there is a measurable cardinal (Martin 1970). ZFC alone does not prove it: the statement is equivalent to the existence of $x^\sharp$ for each real $x$, which is $0^\sharp$ relativised to $L[x]$ (Martin, Harrington).
needs: gale-stewart-game analytic-set zero-sharp
Projective determinacy | def |
All games on $\omega$ with projective payoff set are determined. It follows from infinitely many Woodin cardinals (Martin–Steel 1989) and implies that all projective sets are Lebesgue measurable and have the Baire and perfect set properties. It is equivalent to the existence, for each $n$ and each real $x$, of an $\omega_1$-iterable mouse $M_n^\sharp(x)$ with $n$ Woodin cardinals (Woodin, Neeman).
needs: gale-stewart-game projective-set woodin-cardinal
Derived model theorem | thm |
Let $\lambda$ be a limit of Woodin cardinals, $G$ generic for $\mathrm{Col}(\omega,<\lambda)$, and $\mathbb R^*=\bigcup_{\alpha<\lambda}\mathbb R\cap V[G{\restriction}\alpha]$. Then $L(\mathbb R^*)\models\mathrm{AD}$ (Woodin). Conversely, from a model of ZF and AD one obtains a model of ZFC with infinitely many Woodin cardinals, so the two theories are equiconsistent.
needs: axiom-of-determinacy woodin-cardinal levy-collapse consistency-strength

## inner-model-theory
Axiom of constructibility | def | diamond-principle square-principle
The statement $V=L$: every set is constructible. It is consistent relative to ZF and implies AC, GCH, $\diamondsuit$ and $\square$, hence the existence of a Suslin tree. Under it every abelian group $A$ with $\operatorname{Ext}^1(A,\mathbb Z)=0$ is free, whereas $\mathrm{MA}+\neg\mathrm{CH}$ gives a counterexample (Shelah). It fails if there is a measurable cardinal.
needs: constructible-universe
Condensation lemma | thm |
Let $\alpha$ be a limit ordinal and $X$ an elementary substructure of $(L_\alpha,\in)$. Then the transitive collapse of $X$ is $L_\beta$ for some $\beta\le\alpha$ (Gödel). Applied to the hull of $\kappa\cup\{A\}$ it shows that each constructible $A\subseteq\kappa$ lies in $L_{\kappa^+}$; as $|L_{\kappa^+}|=\kappa^+$, GCH holds in $L$.
needs: constructible-universe mostowski-collapse elementary-embedding
Hereditarily ordinal definable set | def |
A set is ordinal definable if it is the unique solution of a formula with ordinal parameters; by reflection this notion is definable. HOD is the class of sets all of whose elements, elements of elements and so on, the set itself included, are ordinal definable. It is a transitive model of ZFC containing $L$. $V=\mathrm{HOD}$ is compatible with all usual large cardinals and is not decided by ZFC.
needs: reflection-principle
Shoenfield absoluteness theorem | thm |
$\Sigma^1_2$ and $\Pi^1_2$ statements with real parameter $a$ have the same truth value in $V$ and in each inner model containing $a$, for instance $L[a]$. Hence a $\Pi^1_2$ sentence proved with AC, CH or $V=L$ is a theorem of ZF, and forcing cannot change truth values at this level. The statement "every real is constructible" is $\Pi^1_3$ and is not absolute.
needs: projective-set absoluteness constructible-universe
Zero sharp | def |
$0^\sharp$ exists if there is a closed unbounded class of ordinals containing all uncountable cardinals that is indiscernible for $L$ and generates it; $0^\sharp$ is then the set of codes of formulas true in $L$ of these indiscernibles (Silver, Solovay). It exists iff there is a nontrivial elementary $j:L\to L$ (Kunen). Then every uncountable cardinal is inaccessible in $L$. It exists if there is a measurable cardinal.
needs: constructible-universe indiscernible-sequence elementary-embedding
Jensen's covering lemma | thm | singular-cardinals-hypothesis
If $0^\sharp$ does not exist, every uncountable set of ordinals $X$ is contained in a constructible $Y$ with $|Y|=|X|$. Hence, without $0^\sharp$, $(\kappa^+)^L=\kappa^+$ for every singular cardinal $\kappa$, and the singular cardinals hypothesis holds. The word "uncountable" is needed: Namba forcing over $L$ gives $\omega_2^L$ cofinality $\omega$ and preserves $\omega_1$.
needs: zero-sharp cofinality
Extender | def |
Let $j:V\to M$ be elementary with critical point $\kappa$ and $\kappa<\lambda\le j(\kappa)$. The derived $(\kappa,\lambda)$-extender is the system $(E_a)$, $a$ a finite subset of $\lambda$, of ultrafilters $E_a=\{X\subseteq[\kappa]^{|a|}:a\in j(X)\}$. Its ultrapower $j_E:V\to\mathrm{Ult}(V,E)$ agrees with $j$ up to $\lambda$ in the sense that $E$ is also derived from $j_E$. Extenders are sets and express strong and Woodin cardinals within ZFC.
needs: critical-point-of-an-elementary-embedding ultraproduct
Mouse (set theory) | def | woodin-cardinal
A structure $(L_\alpha[\vec E],\in,\vec E)$ with a coherent sequence $\vec E$ of extenders and fine structure (a premouse) that is iterable: a strategy chooses branches in iteration trees so that all models formed are well-founded. Two countable $(\omega_1+1)$-iterable mice can be iterated to models one of which is an initial segment of the other (comparison). $0^\sharp$ corresponds to the least mouse beyond $L$.
needs: extender constructible-universe
Core model | def |
A canonical inner model $K$ built from mice, which is $L$ if $0^\sharp$ does not exist and in general approximates $V$ as long as a certain large cardinal does not occur in an inner model. Dodd and Jensen constructed it below a measurable cardinal, Steel below a Woodin cardinal. It is unchanged by set forcing and computes $\kappa^+$ correctly for singular $\kappa$. It yields lower bounds for consistency strength.
needs: mouse-set-theory jensens-covering-lemma

## infinitary-combinatorics
Closed unbounded set | def |
$C\subseteq\kappa$, for a regular uncountable cardinal $\kappa$, that is unbounded in $\kappa$ and contains the supremum of each of its nonempty subsets bounded in $\kappa$. The intersection of fewer than $\kappa$ such sets is again one, and so is the diagonal intersection $\{\alpha:\alpha\in\bigcap_{\beta<\alpha}C_\beta\}$ of $\kappa$ many. For $f:\kappa\to\kappa$, the $\alpha$ closed under $f$ form an example.
needs: cofinality
lean: IsClub
Fodor's lemma | thm |
Let $\kappa$ be a regular uncountable cardinal, $S\subseteq\kappa$ stationary and $f:S\to\kappa$ with $f(\alpha)<\alpha$ for all $\alpha\in S\setminus\{0\}$. Then $f$ is constant on a stationary subset of $S$ (Fodor 1956). Otherwise there would be for each $\beta$ a closed unbounded $C_\beta$ disjoint from $f^{-1}(\beta)$, and the diagonal intersection of the $C_\beta$ would contain no $\alpha\in S\setminus\{0\}$.
needs: stationary-set closed-unbounded-set
Partition relation | def |
$\kappa\to(\lambda)^n_\mu$ means that for each colouring of the $n$-element subsets of $\kappa$ with $\mu$ colours there is $H\subseteq\kappa$ of size $\lambda$ all of whose $n$-element subsets have the same colour. Ramsey's theorem is $\aleph_0\to(\aleph_0)^n_k$ for finite $n,k$. Sierpiński showed $2^{\aleph_0}\not\to(\aleph_1)^2_2$, comparing a well-order of $\mathbb R$ with the usual order.
needs: cardinal-number ramseys-theorem
Erdős–Rado theorem | thm |
$\beth_n(\kappa)^+\to(\kappa^+)^{n+1}_\kappa$ for infinite $\kappa$ and finite $n$, where $\beth_0(\kappa)=\kappa$ and $\beth_{n+1}(\kappa)=2^{\beth_n(\kappa)}$. For $n=1$: a graph with more than $2^{\aleph_0}$ vertices has an uncountable clique or an uncountable independent set. The cardinal $\beth_n(\kappa)^+$ cannot be replaced by $\beth_n(\kappa)$.
needs: partition-relation cardinal-arithmetic
Delta-system lemma | thm | sunflower-lemma ccc-forcing
Every uncountable family of finite sets has an uncountable subfamily $\mathcal F$ and a finite set $r$ with $A\cap B=r$ for all distinct $A,B\in\mathcal F$ (Shanin). It implies that the finite partial functions from any set $I$ to a countable set satisfy the countable chain condition, and that products of separable spaces do.
needs: cardinal-number
Aronszajn tree | def | suslins-problem
A tree of height $\omega_1$ with countable levels and without uncountable branch; ZFC proves that one exists. It is a Suslin tree if it also has no uncountable antichain, and a Suslin tree exists iff Suslin's problem has a negative answer. That there is no such tree one cardinal higher, at $\omega_2$, is equiconsistent with a weakly compact cardinal (Mitchell, Silver).
needs: ordinal-number cardinal-number
Square principle | def | constructible-universe
$\square_\kappa$: there are $C_\alpha$ for limit ordinals $\alpha<\kappa^+$, closed unbounded in $\alpha$ and of order type $\le\kappa$, with $C_\beta=C_\alpha\cap\beta$ whenever $\beta$ is a limit point of $C_\alpha$. In $L$ it holds for all uncountable $\kappa$ (Jensen). It fails for $\kappa\ge\lambda$ if $\lambda$ is supercompact (Solovay), and for all uncountable $\kappa$ under PFA (Todorcevic).
needs: closed-unbounded-set
Walk on ordinals | def | aronszajn-tree
Choose for each countable limit ordinal $\beta$ a cofinal $C_\beta\subset\beta$ of order type $\omega$, and $C_{\beta+1}=\{\beta\}$. The walk from $\beta$ to $\alpha<\beta$ is $\beta_0=\beta$, $\beta_{i+1}=\min(C_{\beta_i}\setminus\alpha)$, ending at $\alpha$. With such walks Todorcevic proved $\omega_1\not\to[\omega_1]^2_{\omega_1}$: some map from the pairs of $\omega_1$ to $\omega_1$ takes every value on the pairs of each uncountable subset.
needs: ordinal-number partition-relation cofinality
Cardinal characteristic of the continuum | def | martins-axiom baire-category-theorem
A cardinal between $\aleph_1$ and $2^{\aleph_0}$ defined by combinatorial or analytic properties of $\mathbb R$. Examples are $\mathfrak b\le\mathfrak d$, the least size of an unbounded and of a dominating family in $\omega^\omega$ under eventual domination, and the least number of null sets covering $\mathbb R$. Under Martin's axiom these equal $2^{\aleph_0}$. Malliaris and Shelah proved $\mathfrak p=\mathfrak t$ in ZFC.
needs: cardinal-number
PCF theory | def | singular-cardinals-hypothesis
For a set $A$ of regular cardinals with $|A|<\min A$, $\operatorname{pcf}(A)$ is the set of cofinalities of the ultraproducts $\prod A/\mathcal U$, linearly ordered by eventual domination modulo $\mathcal U$ (Shelah). It has a greatest element and size at most $2^{|A|}$. The theory yields $\aleph_\omega^{\aleph_0}<\aleph_{\omega_4}$ if $2^{\aleph_0}<\aleph_\omega$.
needs: cofinality ultraproduct

## stability-theory
Strongly minimal set | def | matroid-theory transcendence-degree
An infinite definable set $X$ such that, in every elementary extension, each definable subset of $X$ is finite or cofinite. On $X$ model-theoretic algebraic closure, $a\in\operatorname{acl}(B)$ iff $a$ lies in a finite $B$-definable set, satisfies the exchange property and gives a dimension. Examples: a vector space over a field, with linear span, and an algebraically closed field, with field-theoretic algebraic closure.
needs: definable-set elementary-embedding
Stable theory | def |
A complete theory in which no formula has the order property: there are no $\varphi(x,y)$ and tuples $a_i,b_i$ ($i<\omega$) in a model with $\varphi(a_i,b_j)$ true iff $i<j$. Equivalently, for some infinite $\lambda$ there are at most $\lambda$ types over each set of size $\le\lambda$ (Shelah). Algebraically closed fields, separably closed fields, all modules and nonabelian free groups (Sela) are stable.
needs: type first-order-theory
Omega-stable theory | def | morleys-theorem
A complete theory in a countable language with only countably many types over each countable set. It is then stable in every infinite cardinal; equivalently every definable set has ordinal Morley rank. Over each subset of a model there is a prime model, unique up to isomorphism (Morley, Shelah). Algebraically closed fields and differentially closed fields of characteristic $0$ are examples; $(\mathbb Z,+)$ is stable but not $\omega$-stable.
needs: stable-theory morley-rank
Forking independence | def | matroid-theory
$\varphi(x,b)$ divides over $A$ if some $A$-indiscernible sequence $(b_i)$ with $b_0=b$ makes $\{\varphi(x,b_i)\}$ inconsistent; it forks over $A$ if it implies a finite disjunction of formulas that divide over $A$. $a$ is independent of $B$ over $A$ if no formula in $\operatorname{tp}(a/AB)$ forks over $A$. In stable theories the relation is symmetric and transitive; in algebraically closed fields it is algebraic independence.
needs: indiscernible-sequence type
Simple theory | def | pseudofinite-field
A complete theory in which each type over a set $B$ does not fork over some $A\subseteq B$ of size at most that of the language, allowing for $\aleph_0$ (Shelah). Equivalently forking independence is symmetric (Kim). Stable theories are simple; the random graph and pseudofinite fields are simple and unstable. Over models independent types can be amalgamated, and this characterises both simplicity and independence (Kim–Pillay).
needs: forking-independence
NIP theory | def | o-minimality
A complete theory in which no formula $\varphi(x,y)$ has the independence property, that is, for no $\varphi$ are there $a_i$ ($i\in\mathbb N$) and $b_S$ ($S\subseteq\mathbb N$) in some model with $\varphi(a_i,b_S)$ iff $i\in S$. Stable and o-minimal theories, $\mathbb Q_p$ and algebraically closed valued fields are NIP; the random graph is not. A theory that is both simple and NIP is stable.
needs: vapnik-chervonenkis-dimension first-order-theory
Main gap theorem | thm |
Let $T$ be a complete countable theory with infinite models and $I(T,\kappa)$ its number of models of size $\kappa$ up to isomorphism. Either $I(T,\kappa)=2^\kappa$ for all uncountable $\kappa$, or $I(T,\aleph_\alpha)<\beth_{\omega_1}(|\omega+\alpha|)$ for all $\alpha>0$ (Shelah). In the second case $T$ is superstable, i.e. stable in all sufficiently large cardinals, and models are determined by trees of invariants.
needs: stable-theory cardinal-number
Group configuration theorem | thm | incidence-geometry
Consider four lines in general position in a plane with their six points of intersection. In a stable theory let six elements correspond to the points such that each is algebraic over the other two on a common line, while any three non-collinear ones are independent. Then, up to interalgebraicity and extension of the base, they arise from generic elements of a type-definable group acting transitively on a type-definable set (Hrushovski).
needs: forking-independence stable-theory
Cherlin–Zilber conjecture | conj | classification-of-finite-simple-groups
Every infinite simple group of finite Morley rank is an algebraic group over an algebraically closed field. It is proved for groups that contain an infinite elementary abelian 2-subgroup (Altınel–Borovik–Cherlin 2008) and for Morley rank $\le3$ (Frécon 2018). A main difficulty is the possible existence of simple groups of finite Morley rank without involutions.
needs: morley-rank algebraic-groups

## o-minimality
Real closed field | def | hilberts-17th-problem
An ordered field in which positive elements have square roots and polynomials of odd degree have roots; equivalently a field $K$ in which $-1$ is not a square and $K(\sqrt{-1})$ is algebraically closed (Artin–Schreier). Every ordered field has a unique real closure. All real closed fields are elementarily equivalent to $\mathbb R$ (Tarski); the real algebraic numbers are the smallest.
needs: algebraic-closure
lean: IsRealClosed
O-minimal structure | def |
A structure $(M,<,\dots)$ with $<$ a dense linear order without endpoints in which each subset of $M$ definable with parameters is a finite union of points and open intervals with endpoints in $M\cup\{\pm\infty\}$. Real closed fields, by quantifier elimination, and divisible ordered abelian groups are examples; $(\mathbb R,+,\cdot,\sin)$ is not, as it defines $\mathbb Z$. The property passes to elementarily equivalent structures (Knight–Pillay–Steinhorn).
needs: definable-set real-closed-field
Monotonicity theorem | thm |
Let $f:(a,b)\to M$ be definable in an o-minimal structure. There are $a=a_0<a_1<\cdots<a_n=b$ such that $f$ is on each $(a_{i-1},a_i)$ constant, or strictly monotone and continuous (Pillay–Steinhorn). In expansions of real closed fields the points can be chosen so that $f$ is $C^k$ on each interval, for given $k$. Hence one-sided limits exist in $M\cup\{\pm\infty\}$.
needs: o-minimal-structure
Cell decomposition theorem | thm |
Cells in $M^n$ are defined inductively: points and open intervals in $M$; over a cell $C$, graphs of continuous definable functions and regions between two such functions or $\pm\infty$. In an o-minimal structure $M^n$ can be partitioned into finitely many cells compatible with given definable sets $A_1,\dots,A_k$, and definable functions are piecewise continuous. The number of connected components of the fibres of a definable family is bounded.
needs: monotonicity-theorem
O-minimal Euler characteristic | def | euler-characteristic
$E(X)=\sum_C(-1)^{\dim C}$ over the cells of a finite decomposition of the definable set $X$; it does not depend on the decomposition. It is additive on disjoint unions, multiplicative on products and invariant under definable bijections. In expansions of real closed fields two nonempty definable sets are in definable bijection iff their dimension and $E$ agree. $E((0,1))=-1$, so $E$ is not a homotopy invariant.
needs: cell-decomposition-theorem
Wilkie's theorem | thm | schanuels-conjecture
The theory of $\mathbb R_{\exp}=(\mathbb R,+,\cdot,<,\exp)$ is model complete (1996). Together with Khovanskii's bound on the number of solutions of exponential polynomial systems it follows that $\mathbb R_{\exp}$ is o-minimal. The theory does not eliminate quantifiers, and it is decidable if Schanuel's conjecture holds (Macintyre–Wilkie).
needs: o-minimal-structure model-completeness
Restricted analytic function | def | real-algebraic-geometry
A function $\mathbb R^n\to\mathbb R$ that equals a function analytic in a neighbourhood of $[0,1]^n$ on this cube and $0$ outside. The real field with all of them, $\mathbb R_{\mathrm{an}}$, is o-minimal, and its bounded definable sets are the bounded subanalytic sets (Gabrielov, van den Dries). $\mathbb R_{\mathrm{an},\exp}$ is also o-minimal (van den Dries–Miller); period maps of variations of Hodge structure are definable in it (Bakker–Klingler–Tsimerman).
needs: o-minimal-structure
Peterzil–Starchenko definable Chow theorem | thm | gaga andre-oort-conjecture
A closed complex analytic subset of $\mathbb C^n$ that is definable in an o-minimal expansion of the real field, with $\mathbb C=\mathbb R^2$, is algebraic. Chow's theorem follows, since the affine cone over a closed analytic subset of $\mathbb P^n(\mathbb C)$ is definable in $\mathbb R_{\mathrm{an}}$. It is used to prove algebraicity of images of period maps.
needs: restricted-analytic-function zariski-topology
Hardy field | def | differential-algebra
A field of germs at $+\infty$ of real functions on half-lines $(a,\infty)$ that is closed under differentiation. Each nonzero germ is eventually of constant sign, so the field is ordered and limits at $\infty$ exist in $[-\infty,\infty]$. The germs of unary definable functions of an o-minimal expansion of the real field form one; it contains $e^x$, or all its elements are bounded by powers of $x$ (Miller).
needs: monotonicity-theorem

## reverse-mathematics
Recursive comprehension axiom | def | computability-theory
$\mathsf{RCA}_0$: second-order arithmetic with comprehension $\exists X\forall n\,(n\in X\leftrightarrow\varphi(n))$ only for formulas equivalent to a $\Sigma^0_1$ and to a $\Pi^0_1$ formula, and induction for $\Sigma^0_1$ formulas. The computable sets form its least $\omega$-model. It proves the intermediate value theorem and the uncountability of $\mathbb R$, and it serves as base theory for equivalences.
needs: second-order-arithmetic arithmetical-hierarchy
Omega-model | def | turing-degree
A model of second-order arithmetic whose number part is the standard $\mathbb N$, given by a family $\mathcal S\subseteq\mathcal P(\mathbb N)$. It satisfies $\mathsf{RCA}_0$ iff $\mathcal S$ is nonempty and closed under $\oplus$ and Turing reducibility, $\mathsf{ACA}_0$ iff moreover under the jump, and $\mathsf{WKL}_0$ iff moreover each infinite binary tree in $\mathcal S$ has an infinite path in $\mathcal S$. Such models separate principles by computability arguments.
needs: recursive-comprehension-axiom turing-jump
Arithmetical comprehension axiom | def |
$\mathsf{ACA}_0$: $\mathsf{RCA}_0$ with comprehension for all formulas without set quantifiers. Over $\mathsf{RCA}_0$ it is equivalent to the existence of the range of each injection $\mathbb N\to\mathbb N$, to the Bolzano–Weierstrass theorem, to Kőnig's lemma for finitely branching trees, and to the existence of maximal ideals in countable commutative rings. It is conservative over Peano arithmetic for arithmetical sentences.
needs: recursive-comprehension-axiom peano-arithmetic
Arithmetical transfinite recursion | def | hyperarithmetical-set
$\mathsf{ATR}_0$: $\mathsf{ACA}_0$ together with the statement that every arithmetical operator on sets can be iterated along any countable well-order. It is equivalent over $\mathsf{RCA}_0$ to comparability of countable well-orders, to the perfect set theorem for closed sets, to the separation theorem of Lusin and to open determinacy in $\mathbb N^{\mathbb N}$. Its proof-theoretic ordinal is $\Gamma_0$.
needs: arithmetical-comprehension-axiom
Π¹₁-comprehension axiom | def | perfect-set-property
$\Pi^1_1\text{-}\mathsf{CA}_0$: comprehension for formulas $\forall X\,\varphi$ with $\varphi$ arithmetical. It is equivalent over $\mathsf{RCA}_0$ to the Cantor–Bendixson theorem, that each closed subset of $\mathbb N^{\mathbb N}$ is the union of a countable and a perfect set, and to the statement that each countable abelian group is the direct sum of a divisible and a reduced group.
needs: second-order-arithmetic
Ramsey's theorem for pairs | thm | priority-method
$\mathsf{RT}^2_2$ states that each 2-colouring of the pairs from $\mathbb N$ has an infinite homogeneous set. $\mathsf{ACA}_0$ proves it, but over $\mathsf{RCA}_0$ it implies neither $\mathsf{ACA}_0$ (Seetapun 1995) nor $\mathsf{WKL}_0$ (Liu 2012), and $\mathsf{WKL}_0$ does not prove it. For triples the theorem is equivalent to $\mathsf{ACA}_0$ (Jockusch, Simpson). Computable colourings of pairs may lack $\Sigma^0_2$ homogeneous sets.
needs: ramseys-theorem arithmetical-comprehension-axiom weak-konigs-lemma
Weihrauch reducibility | def | constructive-mathematics
For multivalued partial functions $f,g$ on $\mathbb N^{\mathbb N}$, $f\le_Wg$ if there are computable $\Phi,\Psi$ such that $x\mapsto\Psi(x,G(\Phi(x)))$ solves $f$ whenever $G$ solves $g$. A theorem $\forall x\,(\varphi(x)\to\exists y\,\psi(x,y))$ is identified with the problem of finding $y$ from $x$. Unlike provability over $\mathsf{RCA}_0$ the relation counts the number of applications of $g$.
needs: turing-reducibility

## ordinal-analysis
Cantor normal form | def | goodsteins-theorem
Each ordinal $\alpha>0$ is uniquely $\omega^{\beta_1}c_1+\dots+\omega^{\beta_k}c_k$ with $\alpha\ge\beta_1>\cdots>\beta_k$ and positive integers $c_i$. $\varepsilon_0=\sup\{\omega,\omega^\omega,\dots\}$ is the least $\alpha$ with $\omega^\alpha=\alpha$. Writing the exponents again in normal form gives each $\alpha<\varepsilon_0$ a finite notation, on which comparison and arithmetic are computable.
needs: ordinal-number
lean: Ordinal.CNF, ONote
Computable ordinal | def | hyperarithmetical-set
The order type of a computable well-order on a subset of $\mathbb N$. These ordinals form a countable initial segment, whose supremum $\omega_1^{CK}$ is the least non-computable ordinal (Church, Kleene). The set of indices of computable well-orders is $\Pi^1_1$-complete, and every hyperarithmetical well-order has computable order type (Spector).
needs: ordinal-number partial-recursive-function
Proof-theoretic ordinal | def |
$|T|$ is the supremum of the order types of computable well-orders $\prec$ for which $T$ proves transfinite induction along $\prec$ for a free set variable. For $\Pi^1_1$-sound, computably axiomatised $T$ it is smaller than $\omega_1^{CK}$. Values: $\omega^\omega$ for $\mathsf{RCA}_0$ and $\mathsf{WKL}_0$, $\varepsilon_0$ for PA and $\mathsf{ACA}_0$, $\Gamma_0$ for $\mathsf{ATR}_0$. Adding true $\Sigma^1_1$ sentences to $T$ does not change it.
needs: computable-ordinal second-order-arithmetic
Gentzen's consistency proof | thm | godels-incompleteness-theorems
Primitive recursive arithmetic with quantifier-free transfinite induction along the standard notation of $\varepsilon_0$ proves the consistency of Peano arithmetic (1936). To each derivation an ordinal below $\varepsilon_0$ is assigned that decreases under a reduction of derivations of $\bot$. PA proves induction along each $\alpha<\varepsilon_0$ for all formulas, but not along $\varepsilon_0$.
needs: peano-arithmetic cantor-normal-form cut-elimination primitive-recursive-arithmetic
Omega-rule | def |
The infinitary inference of $\forall x\,\varphi(x)$ from all $\varphi(0),\varphi(1),\varphi(2),\dots$. Derivations become well-founded trees with ordinal heights. Induction becomes derivable, and proofs in PA embed as derivations of height $<\omega\cdot2$ and finite cut rank. Removing one level of cut rank raises height $\alpha$ to at most $\omega^\alpha$, so cut-free height stays below $\varepsilon_0$ (Schütte).
needs: cut-elimination peano-arithmetic cantor-normal-form
Veblen hierarchy | def |
$\varphi_0(\alpha)=\omega^\alpha$, and for $\beta>0$ the function $\varphi_\beta$ enumerates in increasing order the common fixed points of all $\varphi_\gamma$, $\gamma<\beta$. Thus $\varphi_1(\alpha)=\varepsilon_\alpha$. The Feferman–Schütte ordinal $\Gamma_0$ is the least $\alpha>0$ with $\varphi_\alpha(0)=\alpha$, equivalently the least $\alpha>0$ closed under $(\beta,\gamma)\mapsto\varphi_\beta(\gamma)$ and $+$. It is computable and measures predicative analysis.
needs: cantor-normal-form
lean: Ordinal.veblen, Ordinal.gamma
Ordinal collapsing function | def | large-cardinals
Names countable ordinals by means of larger ones. Let $\Omega=\omega_1$, let $C(\alpha)$ be the closure of $\{0,1,\omega,\Omega\}$ under $+,\cdot$, exponentiation and $\psi{\restriction}\alpha$, and $\psi(\alpha)=\min\{\beta:\beta\notin C(\alpha)\}$. Then $\psi(0)=\varepsilon_0$, and $\psi(\varepsilon_{\Omega+1})$ is the Bachmann–Howard ordinal, the proof-theoretic ordinal of Kripke–Platek set theory with infinity and of the theory $\mathrm{ID}_1$ of one inductive definition.
needs: proof-theoretic-ordinal veblen-hierarchy
Paris–Harrington theorem | thm | fast-growing-hierarchy
For all $n,k,m$ there is $N$ such that each $k$-colouring of the $n$-subsets of $\{1,\dots,N\}$ has a homogeneous set $H$ with $|H|\ge m$ and $|H|\ge\min H$. This follows from the infinite Ramsey theorem but is not provable in Peano arithmetic (1977). Over PA it is equivalent to the statement that every $\Sigma_1$ sentence provable in PA is true.
needs: ramseys-theorem peano-arithmetic

## type-theory
Typing judgement | def | natural-deduction
An assertion $\Gamma\vdash a:A$ that the term $a$ has type $A$ in the context $\Gamma=(x_1:A_1,\dots,x_n:A_n)$, where in dependent theories $A_i$ may contain $x_1,\dots,x_{i-1}$. Further judgements state that $\Gamma$ is a context, that $A$ is a type and that $a\equiv b:A$ are definitionally equal. By the conversion rule $a:A$ and $A\equiv B$ give $a:B$. Judgements are derived by rules, not proved inside the theory.
needs: lambda-calculus
Lambda cube | def | system-f
Eight typed $\lambda$-calculi with sorts $*:\Box$ (types and kinds) and products $\prod_{x:A}B:s_2$ for $A:s_1$, $B:s_2$ (Barendregt). All allow $(s_1,s_2)=(*,*)$; the three independent extensions are $(\Box,*)$, polymorphism as in system F, $(\Box,\Box)$, type operators, and $(*,\Box)$, dependent types. With all of them it is the calculus of constructions. Pure type systems generalise this to arbitrary sorts, axioms and rules.
needs: typing-judgement dependent-type
Subject reduction | thm | programming-languages
If $\Gamma\vdash a:A$ and $a$ reduces to $a'$, then $\Gamma\vdash a':A$. It holds for simply typed $\lambda$-calculus, system F, the calculus of constructions and Martin-Löf type theory; the proof uses that $\prod_{x:A}B\equiv\prod_{x:A'}B'$ implies $A\equiv A'$ and $B\equiv B'$. It fails in Rocq for coinductive types with dependent pattern matching on constructors.
needs: typing-judgement
Strong normalisation | thm | cut-elimination
Every reduction sequence starting from a typable term is finite. It holds for simply typed $\lambda$-calculus and Gödel's system T (Tait), system F (Girard) and the calculus of constructions (Coquand). Together with confluence it makes conversion decidable, by comparing normal forms. For system F it implies the consistency of second-order arithmetic and hence is not provable there.
needs: typing-judgement church-rosser-theorem
Function extensionality | def | univalence-axiom
The principle that $f(x)=g(x)$ for all $x:A$ implies $f=g$ for $f,g:\prod_{x:A}B(x)$. It is not derivable in intensional Martin-Löf type theory, where $f=g$ for closed $f,g$ only if they are definitionally equal. It follows from univalence, from an interval type and, in Lean, from quotient types.
needs: identity-type dependent-type
lean: funext
Uniqueness of identity proofs | def | homotopy-type-theory
The principle $p=q$ for all $p,q:\mathrm{Id}_A(x,y)$, equivalent to Streicher's axiom K: a property of $p:\mathrm{Id}_A(x,x)$ holds for all $p$ if it holds for $\mathrm{refl}$. It is not derivable in Martin-Löf type theory (Hofmann–Streicher) and contradicts univalence for a universe containing a two-element type. In Lean it holds definitionally, because the identity type is a proposition and proofs of a proposition are identified.
needs: identity-type
Groupoid model of type theory | thm | homotopy-type-theory
Martin-Löf type theory with intensional identity types has a model in which closed types are groupoids, terms $a:A$ are objects and $\mathrm{Id}_A(a,b)$ is the discrete groupoid $\mathrm{Hom}_A(a,b)$; dependent types are families $\Gamma\to\mathrm{Gpd}$ (Hofmann–Streicher 1998). For the groupoid with one object and automorphism group $\mathbb Z/2$ it refutes uniqueness of identity proofs, which is therefore not derivable.
needs: uniqueness-of-identity-proofs martin-lof-type-theory functor
Extensional type theory | def | setoid
Martin-Löf type theory with the reflection rule: from $p:\mathrm{Id}_A(a,b)$ infer $a\equiv b:A$. It derives function extensionality and uniqueness of identity proofs, but typing becomes undecidable, since terms no longer record the equality proofs used. It is conservative over the intensional theory extended by these two principles (Hofmann).
needs: martin-lof-type-theory function-extensionality uniqueness-of-identity-proofs
Impredicativity | def | system-f girards-paradox
A definition is impredicative if it quantifies over a totality that contains the object defined. A universe $U$ is impredicative if $\prod_{x:A}B(x):U$ for $B(x):U$ and $A$ of arbitrary size, as for $\mathsf{Prop}$ in Lean and Rocq. Then $P\wedge Q$ can be defined as $\forall R:\mathsf{Prop},(P\to Q\to R)\to R$. Martin-Löf's theory is predicative. An impredicative universe above another impredicative one is inconsistent (Girard, Coquand).
needs: universe
W-type | def |
$W_{x:A}B(x)$, the inductive type of well-founded trees with nodes labelled by $a:A$ and branching $B(a)$; its constructor is $\sup(a,f)$ for $f:B(a)\to W$. It is the initial algebra of the polynomial functor $X\mapsto\sum_{a:A}(B(a)\to X)$. With function extensionality, strictly positive inductive types can be reduced to W-types, $\Sigma$-types and identity types; $\mathbb N$ has $A=\{0,s\}$, $B(0)=\emptyset$, $B(s)=1$.
needs: inductive-type dependent-type
lean: WType
Inductive family | def | type-class
A family of types $D:I\to U$ generated simultaneously by constructors that may target different indices, such as $\mathrm{Vec}_A(n)$ with $\mathrm{nil}:\mathrm{Vec}_A(0)$ and $\mathrm{cons}:A\to\mathrm{Vec}_A(n)\to\mathrm{Vec}_A(n+1)$ (Dybjer). The identity type is the family over $A\times A$ generated by $\mathrm{refl}_a:\mathrm{Id}_A(a,a)$. Its eliminator allows the result to depend on the index and on the element.
needs: inductive-type dependent-type
Coinductive type | def | bisimulation buchi-automaton
A type determined by destructors, such as streams with $\mathrm{head}:S\to A$ and $\mathrm{tail}:S\to S$; semantically the final coalgebra of an endofunctor. Elements are defined by corecursion, which must be productive: each destructor yields a result after finitely many steps. In intensional theories bisimilar elements need not be provably equal. For polynomial functors these are M-types, dual to W-types.
needs: inductive-type initial-algebra
lean: PFunctor.M
Category with families | def | categorical-logic
Algebraic notion of model of dependent type theory (Dybjer): a category of contexts and substitutions with terminal object, for each context $\Gamma$ a set $\mathrm{Ty}(\Gamma)$ and sets $\mathrm{Tm}(\Gamma,A)$, functorial in $\Gamma$, and for $A\in\mathrm{Ty}(\Gamma)$ a context $\Gamma.A$ with $\mathrm{Hom}(\Delta,\Gamma.A)\cong\{(\sigma,a):\sigma:\Delta\to\Gamma,\ a\in\mathrm{Tm}(\Delta,A\sigma)\}$ naturally. Syntax modulo definitional equality is the initial model.
needs: typing-judgement presheaf dependent-type

## homotopy-type-theory
Transport along a path | def | fiber-bundles
For a family $P:A\to U$ and $p:x=_Ay$ a map $p_*:P(x)\to P(y)$, defined by path induction with $\mathrm{refl}_*=\mathrm{id}$. It is an equivalence with inverse $(p^{-1})_*$. An identification of $u:P(x)$ and $v:P(y)$ over $p$ is a path $p_*u=v$, and paths in $\sum_{x:A}P(x)$ are pairs of $p$ and such a path. Thus families of types behave as fibrations.
needs: identity-type dependent-type
Truncated type | def | homotopy-groups
A type is contractible, or a $(-2)$-type, if $\sum_{a:A}\prod_{x:A}a=x$ has an element, and an $(n+1)$-type if all $x=_Ay$ are $n$-types. $(-1)$-types are propositions, in which any two elements are equal; $0$-types are sets, whose identity types are propositions. Being an $n$-type is itself a proposition. A universe of sets is not a set but, with univalence, a $1$-type.
needs: identity-type dependent-type
Equivalence of types | def | whiteheads-theorem
A map $f:A\to B$ whose fibres $\sum_{x:A}f(x)=b$ are contractible for all $b:B$; $A\simeq B$ is the type of such maps. $f$ is an equivalence iff it has a two-sided inverse up to pointwise equality, but the type of such inverses is not a proposition in general, whereas being an equivalence is one. A map between sets is an equivalence iff it is a bijection.
needs: truncated-type
Propositional truncation | def | axiom-of-choice
The proposition $\|A\|$ with a map $|-|:A\to\|A\|$ such that each map from $A$ to a proposition factors through it; a higher inductive type. "There exists $x:A$ with $P(x)$" is read as $\|\sum_{x:A}P(x)\|$, without a chosen witness. The axiom of choice for sets then is $\prod_{x:X}\|P(x)\|\to\|\prod_{x:X}P(x)\|$, consistent with univalence but not derivable; without truncation it is trivial.
needs: truncated-type higher-inductive-type
Hedberg's theorem | thm |
A type $A$ with decidable equality, i.e. with an element of $\prod_{x,y:A}(x=y)+\neg(x=y)$, is a set: any two elements of $x=_Ay$ are equal. More generally it suffices that each $x=_Ay$ has an endomap $f$ with $f(p)=f(q)$ for all $p,q$. In particular $\mathbb N$ satisfies uniqueness of identity proofs without any axiom.
needs: truncated-type uniqueness-of-identity-proofs
Structure identity principle | thm | equivalence-of-categories
Under univalence, for structures on sets given by operations and relations, such as groups or ordered sets, the type of identifications $X=Y$ is equivalent to the type of isomorphisms $X\cong Y$. Hence each property expressible in the theory is invariant under isomorphism. The proof reduces to showing that a bijection $e$ transports one structure to the other iff it is an isomorphism.
needs: univalence-axiom transport-along-a-path truncated-type
Univalent category | def |
A type of objects with sets $\mathrm{Hom}(a,b)$, composition and laws such that the canonical map $(a=b)\to(a\cong b)$ is an equivalence for all $a,b$. Then the objects form a $1$-type. For such categories a fully faithful and essentially surjective functor is an equivalence without choice. Every category without this condition has a universal functor to a univalent one, its Rezk completion (Ahrens–Kapulkin–Shulman).
needs: equivalence-of-types truncated-type equivalence-of-categories
Encode–decode method | algo | covering-space
To compute $x_0=_Ax$ one defines a family $\mathrm{code}:A\to U$ and maps $x_0=x\to\mathrm{code}(x)$ and back that are mutually inverse; it suffices that $\sum_{x:A}\mathrm{code}(x)$ is contractible and $\mathrm{code}(x_0)$ has a point. For the circle $\mathrm{code}(b)=\mathbb Z$, and the loop acts by the successor through univalence. This gives $(b=b)\simeq\mathbb Z$, hence $\pi_1(S^1)\simeq\mathbb Z$ (Licata–Shulman).
needs: univalence-axiom transport-along-a-path higher-inductive-type
Simplicial model of univalence | thm | infinity-categories
Martin-Löf type theory with univalent universes has a model in simplicial sets in which closed types are Kan complexes and dependent types are Kan fibrations (Voevodsky; Kapulkin–Lumsdaine). It proves consistency relative to ZFC with inaccessible cardinals. Shulman showed in 2019 that every Grothendieck $\infty$-topos is presented by a model category that interprets the theory with strict univalent universes.
needs: univalence-axiom simplicial-set

## constructive-mathematics
Intuitionistic logic | def | heyting-algebra kripke-semantics
The logic obtained from natural deduction for classical logic by omitting $\varphi\vee\neg\varphi$ and the rule $\neg\neg\varphi\Rightarrow\varphi$, keeping $\bot\Rightarrow\varphi$; $\neg\varphi$ means $\varphi\to\bot$. No connective is definable from the others. If $\vdash\varphi\vee\psi$, then $\vdash\varphi$ or $\vdash\psi$. The propositional part is decidable, PSPACE-complete (Statman), and not the logic of any finite truth table (Gödel).
needs: natural-deduction
Brouwer–Heyting–Kolmogorov interpretation | def | curry-howard-correspondence realizability
Explains the connectives through proofs: a proof of $\varphi\wedge\psi$ is a pair of proofs, of $\varphi\vee\psi$ a proof of one of them with the information which, of $\varphi\to\psi$ a method turning proofs of $\varphi$ into proofs of $\psi$, of $\exists x\,\varphi(x)$ an object $a$ with a proof of $\varphi(a)$, of $\forall x\,\varphi(x)$ a method giving a proof of $\varphi(a)$ for each $a$. $\bot$ has no proof. "Method" is left undefined; realizability and type theory make it precise.
needs: intuitionistic-logic
Law of excluded middle | def |
The scheme $\varphi\vee\neg\varphi$; over intuitionistic logic equivalent to $\neg\neg\varphi\to\varphi$ for all $\varphi$ and to Peirce's law $((\varphi\to\psi)\to\varphi)\to\varphi$. $\neg\neg(\varphi\vee\neg\varphi)$ is provable, so no instance can be refuted. A proposition for which it holds is called decidable; equality on $\mathbb N$ is, equality on $\mathbb R$ is not provably so.
needs: intuitionistic-logic
lean: Classical.em
Double-negation translation | thm | proof-mining
Let $\varphi^N$ arise from $\varphi$ by putting $\neg\neg$ before atomic formulas and replacing $\varphi\vee\psi$ by $\neg(\neg\varphi^N\wedge\neg\psi^N)$ and $\exists x\,\varphi$ by $\neg\forall x\,\neg\varphi^N$. Then $\varphi$ is classically provable iff $\varphi^N$ is intuitionistically provable (Gödel, Gentzen), and PA is consistent if Heyting arithmetic is. For propositional formulas one may take $\neg\neg\varphi$ (Glivenko).
needs: intuitionistic-logic law-of-excluded-middle
Heyting arithmetic | def | dialectica-interpretation
The axioms of Peano arithmetic, with induction for all formulas, in intuitionistic logic. It proves $n=m\vee n\ne m$. If it proves $\varphi\vee\psi$ for sentences, it proves one of them, and if it proves a sentence $\exists x\,\varphi(x)$, it proves $\varphi(\bar n)$ for some numeral $\bar n$ (Kleene). PA and it prove the same $\Pi^0_2$ sentences (Kreisel, Friedman).
needs: intuitionistic-logic peano-arithmetic
Diaconescu–Goodman–Myhill theorem | thm | topos-theory
In intuitionistic set theory the axiom of choice implies excluded middle (Diaconescu 1975, Goodman–Myhill). For a proposition $P$ let $A=\{x\in\{0,1\}:x=0\vee P\}$ and $B=\{x\in\{0,1\}:x=1\vee P\}$; a choice function $f$ on $\{A,B\}$ satisfies $f(A)\ne f(B)$ or $P$, and $P$ implies $A=B$ and $f(A)=f(B)$. Extensionality is essential: countable choice does not imply excluded middle.
needs: axiom-of-choice law-of-excluded-middle
Omniscience principle | def | weihrauch-reducibility
LPO: every binary sequence is identically $0$ or has a term $1$. LLPO: if a binary sequence has at most one term $1$, then all its even or all its odd terms are $0$. They are weak forms of excluded middle, LPO implies LLPO, and neither is provable constructively. For Cauchy reals LPO is equivalent to $x<0\vee x=0\vee x>0$ and LLPO to $x\le0\vee x\ge0$.
needs: law-of-excluded-middle
Markov's principle | def | computability-theory
If $P\subseteq\mathbb N$ is decidable and $\neg\forall n\,\neg P(n)$, then $\exists n\,P(n)$: a computation that cannot run forever halts. It is accepted in the Russian school and realised by unbounded search, but not provable in Heyting arithmetic (Kreisel) and not used by Bishop. For Cauchy reals it is equivalent to: $\neg(x=0)$ implies $|x|>0$.
needs: law-of-excluded-middle heyting-arithmetic
Constructive real number | def | completeness-of-the-real-numbers
In Bishop's definition a sequence of rationals with $|x_m-x_n|\le\frac1m+\frac1n$, where $x=y$ means $|x_n-y_n|\le\frac2n$ for all $n$. Dedekind reals are located cuts; the two notions agree under countable choice. Neither $x=y\vee x\neq y$ nor $x\le y\vee y\le x$ is provable, but $a<b$ implies $a<x\vee x<b$. The intermediate value theorem holds in approximate form.
needs: intuitionistic-logic
Apartness relation | def | setoid
A relation $\#$ on a set with $\neg(x\#x)$, $x\#y\to y\#x$ and $x\#y\to x\#z\vee z\#y$; it is tight if $\neg(x\#y)$ implies $x=y$. On $\mathbb R$ one takes $|x-y|>0$, which is stronger than $\neg(x=y)$. Constructive algebra uses it for fields, where elements apart from $0$ are required to be invertible, and for strongly extensional maps, $f(x)\#f(y)\to x\#y$.
needs: constructive-real-number
Brouwer's continuity principle | def | baire-space-of-sequences
If for each $\alpha\in\mathbb N^{\mathbb N}$ there is $n$ with $A(\alpha,n)$, then for each $\alpha$ there are $m,n$ such that $A(\beta,n)$ for all $\beta$ agreeing with $\alpha$ in the first $m$ terms. It is an axiom of intuitionistic analysis, contradicts excluded middle, and implies that all functions $\mathbb R\to\mathbb R$ are continuous. Bishop's constructive mathematics assumes neither it nor its negation.
needs: intuitionistic-logic law-of-excluded-middle
Fan theorem | def | compact-space
If $B$ is a decidable set of finite binary sequences such that every $\alpha\in2^{\mathbb N}$ has an initial segment in $B$, then there is $N$ such that every $\alpha$ has one of length $\le N$. It is classically equivalent to weak Kőnig's lemma. Brouwer derived it from bar induction. It fails in recursive mathematics, because there is an infinite computable binary tree without a computable infinite path.
needs: intuitionistic-logic weak-konigs-lemma
Church's thesis (constructive axiom) | def | realizability
$\mathrm{CT}_0$: if $\forall x\,\exists y\,\varphi(x,y)$ over $\mathbb N$, then there is an index $e$ such that $\varphi_e$ is total and $\varphi(x,\varphi_e(x))$ for all $x$. It is consistent with Heyting arithmetic, by realizability, and refutes excluded middle and the fan theorem. With Markov's principle it is characteristic of the Russian school, in which every function $\mathbb R\to\mathbb R$ is continuous (Tseitin).
needs: heyting-arithmetic partial-recursive-function
Constructive set theory | def |
Aczel's CZF: intuitionistic logic with extensionality, pairing, union, infinity, set induction, separation for bounded formulas, strong collection and subset collection, a weak form of power set. It has an interpretation in Martin-Löf type theory with one universe and W-types. With excluded middle it becomes ZF, while its own proof-theoretic strength is that of Kripke–Platek set theory with infinity.
needs: intuitionistic-logic zermelo-fraenkel-axioms

## modal-logic
Normal modal logic | def |
A set of formulas containing all propositional tautologies and $\mathrm K:\Box(p\to q)\to(\Box p\to\Box q)$, closed under modus ponens, substitution and necessitation, $\varphi/\Box\varphi$; $\Diamond\varphi$ is $\neg\Box\neg\varphi$. The least one is K. T adds $\Box p\to p$, S4 adds $\Box p\to\Box\Box p$ to T, and S5 adds $p\to\Box\Diamond p$ to S4. The formulas valid on any class of Kripke frames form such a logic.
needs: kripke-semantics
Frame definability | def |
A modal formula defines the class of Kripke frames on which it holds at all worlds under all valuations: $\Box p\to\Box\Box p$ defines transitivity, $p\to\Box\Diamond p$ symmetry. Löb's axiom defines a class that is not first-order; irreflexivity is not definable. A first-order class is definable by modal formulas iff it is closed under generated subframes, disjoint unions and bounded morphic images and reflects ultrafilter extensions (Goldblatt–Thomason).
needs: normal-modal-logic
Canonical model | def |
For a consistent normal modal logic $L$, the Kripke model whose worlds are the maximal $L$-consistent sets, with $wRv$ iff $\varphi\in v$ for all $\Box\varphi\in w$, and $p$ true at $w$ iff $p\in w$. By the truth lemma $\varphi$ holds at $w$ iff $\varphi\in w$, so $L$ is complete for this model. If the frame satisfies the conditions defined by $L$, then $L$ is complete for a class of frames.
needs: normal-modal-logic
Sahlqvist's theorem | thm |
Let $\varphi\to\psi$ be a modal formula with $\psi$ positive and $\varphi$ built from $\top,\bot$, boxed atoms $\Box^np$ and negative formulas by $\wedge,\vee,\Diamond$. Then it defines a first-order condition on frames that is computable from the formula, and K extended by such axioms is complete for the frames it defines. The axioms of T, S4 and S5 are of this form; Löb's axiom and McKinsey's $\Box\Diamond p\to\Diamond\Box p$ are not.
needs: frame-definability canonical-model
Finite model property | def | entscheidungsproblem
A logic has it if every non-theorem fails in some finite model of the logic. With a finite axiomatisation this implies decidability. For K, T, S4 and S5 it is shown by filtration, identifying worlds that satisfy the same subformulas of the given formula. Satisfiability is PSPACE-complete for K, T and S4 and NP-complete for S5 (Ladner). First-order logic does not have it.
needs: normal-modal-logic
Van Benthem's characterisation theorem | thm |
Modal formulas translate into first-order formulas in one free variable, with $\Box\varphi$ becoming $\forall y\,(xRy\to\varphi(y))$. A first-order formula $\alpha(x)$ over the corresponding vocabulary is equivalent to such a translation iff it is invariant under bisimulation (1976). The statement remains true when both equivalence and invariance refer to finite structures only (Rosen 1997).
needs: bisimulation kripke-semantics first-order-logic
Provability logic | thm | godels-incompleteness-theorems
GL is the normal modal logic with axiom $\Box(\Box p\to p)\to\Box p$. It is complete for finite transitive irreflexive frames. Solovay proved in 1976 that GL derives $\varphi$ iff PA proves $\varphi^*$ for every substitution $*$ of arithmetical sentences for atoms, where $\Box$ is read as the provability predicate of PA. Thus GL is decidable and describes all schematic laws of provability.
needs: normal-modal-logic provability-predicate lobs-theorem
Gödel–McKinsey–Tarski translation | thm | heyting-algebra general-topology
Prefix $\Box$ to atoms, implications and negations of a propositional formula $\varphi$. Then $\varphi$ is provable intuitionistically iff the result is provable in S4. Reading $\Box$ as interior of a set in a topological space, S4 is the logic of all spaces and also of $\mathbb R$ alone (McKinsey–Tarski 1944).
needs: normal-modal-logic intuitionistic-logic

## nonstandard-analysis
Transfer principle | thm |
Let $V(\mathbb R)=\bigcup_nV_n$ with $V_0=\mathbb R$, $V_{n+1}=V_n\cup\mathcal P(V_n)$. A nonstandard extension is a map $*:V(\mathbb R)\to V({}^*\mathbb R)$ such that each formula with bounded quantifiers holds for $a_1,\dots,a_n$ iff it holds for ${}^*a_1,\dots,{}^*a_n$. For ultrapowers it follows from Łoś's theorem. "Every bounded nonempty subset of $\mathbb R$ has a supremum" becomes a statement about internal subsets of ${}^*\mathbb R$.
needs: ultraproduct hyperreal-numbers
Internal set | def |
An element of ${}^*A$ for some standard set $A$; in an ultrapower over $\mathbb N$ the internal subsets of ${}^*\mathbb R$ are the classes $[A_n]$ of sequences of subsets of $\mathbb R$. Sets defined from internal parameters by bounded formulas over internal sets are internal. $\mathbb N$, $\mathbb R$ and the set of infinitesimals are external as subsets of ${}^*\mathbb R$: $\mathbb N$ is bounded there without supremum.
needs: transfer-principle
Overspill principle | thm |
An internal subset of ${}^*\mathbb N$ that contains all sufficiently large standard $n\in\mathbb N$ contains all elements of an interval $\{n_0,\dots,H\}$ with $n_0$ standard and $H$ infinite. Dually, if it contains all infinite $H$, it contains all sufficiently large standard $n$. The reason is that $\mathbb N$ is not internal. It replaces choices of $\varepsilon$ and diagonal arguments.
needs: internal-set
Saturated nonstandard extension | def | saturated-model
A nonstandard extension is $\kappa$-saturated if every family of fewer than $\kappa$ internal sets with the finite intersection property has nonempty intersection. Ultrapowers by nonprincipal ultrafilters on $\mathbb N$ are $\aleph_1$-saturated. In an enlargement the property holds for families of standard sets ${}^*A_i$ of any size; then each set $X$ is contained in a hyperfinite subset of ${}^*X$.
needs: internal-set
Nonstandard characterisation of compactness | thm | tychonoffs-theorem
In an enlargement, the monad of $x\in X$ is $\bigcap\{{}^*U:U\ni x\text{ open}\}$. A topological space $X$ is compact iff each point of ${}^*X$ lies in the monad of some $x\in X$ (Robinson), and Hausdorff iff distinct points have disjoint monads. Tychonoff's theorem follows, since monads in a product are determined by coordinates.
needs: saturated-nonstandard-extension compact-space
Hyperfinite set | def |
An internal set in internal bijection with $\{1,\dots,H\}$ for some $H\in{}^*\mathbb N$, its internal cardinality. By transfer it has the first-order properties of finite sets: internal subsets are hyperfinite, sums over it are defined, and linear orders have a maximum. For infinite $H$, $\{0,\frac1H,\dots,1\}$ comes infinitely close to each real in $[0,1]$, and integrals of continuous functions are standard parts of sums over it.
needs: internal-set
Loeb measure | def | szemeredis-regularity-lemma
Let $\mu$ be an internal finitely additive measure on an internal algebra $\mathcal A$ with $\mu(\Omega)$ finite. In an $\aleph_1$-saturated extension $A\mapsto\operatorname{st}\mu(A)$ extends uniquely to a $\sigma$-additive measure on $\sigma(\mathcal A)$ (Loeb 1975). For the uniform measure on $\{0,\frac1H,\dots,1\}$ with infinite $H$ the image under the standard part map is Lebesgue measure.
needs: saturated-nonstandard-extension hyperfinite-set sigma-algebra
Internal set theory | def |
Nelson's theory (1977): ZFC with an additional predicate "standard" and the schemas of idealisation, standardisation and transfer; separation and replacement are assumed only for formulas without the new predicate. $\mathbb R$ itself contains infinitesimals, and each infinite set has nonstandard elements. It is conservative over ZFC: each theorem not mentioning "standard" is provable in ZFC.
needs: zermelo-fraenkel-axioms transfer-principle conservative-extension
Nonstandard hull | def |
For a normed space $E$, the quotient of $\{x\in{}^*E:\|x\|\text{ finite}\}$ by $\{x:\|x\|\approx0\}$ with norm $\operatorname{st}\|x\|$. In an $\aleph_1$-saturated extension it is a Banach space containing $E$ isometrically (Luxemburg). For ultrapowers it is the Banach space ultrapower. It is finitely representable in $E$: its finite-dimensional subspaces embed almost isometrically in $E$.
needs: saturated-nonstandard-extension banach-space

## algorithmic-randomness
Prefix-free machine | def | huffman-coding
A partial computable function $M$ on binary strings such that no string in its domain is a proper initial segment of another one. By Kraft's inequality $\sum_{p\in\operatorname{dom}M}2^{-|p|}\le1$. There is a universal one $U$: for each $M$ there is a string $\sigma_M$ with $U(\sigma_Mp)=M(p)$ for all $p$. Hence $K=K_U$ is minimal up to an additive constant.
needs: partial-recursive-function
Incompressible string | def |
A string $x$ of length $n$ with $C(x)\ge n-c$, where the plain complexity $C$ is the length of a shortest program for a universal machine without the prefix-free condition. Fewer than $2^{n-c}$ strings of length $n$ fail this, as there are only that many shorter programs. Plain and prefix-free complexity satisfy $C(x)\le K(x)+O(1)\le C(x)+2\log C(x)+O(1)$. Incompressible inputs serve for lower bounds on running times.
needs: kolmogorov-complexity
Levin–Schnorr theorem | thm |
$X\in2^{\mathbb N}$ is Martin-Löf random iff there is $c$ with $K(X{\restriction}n)\ge n-c$ for all $n$, where $K$ is prefix-free Kolmogorov complexity. For plain complexity $C$ the condition $C(X{\restriction}n)\ge n-c$ for all $n$ is satisfied by no sequence (Martin-Löf), since each $X$ has initial segments whose complexity drops by about $\log n$.
needs: martin-lof-randomness kolmogorov-complexity
Chaitin's incompleteness theorem | thm |
For each consistent, computably axiomatised theory $T$ that contains Robinson arithmetic there is $c$ such that $T$ proves $K(x)>c$ for no string $x$, although this holds for all but finitely many $x$. Otherwise a program searching for a proof of $K(x)>c$ and printing $x$ would have length $O(\log c)$, less than $c$ for large $c$.
needs: kolmogorov-complexity godels-incompleteness-theorems
Halting probability | def |
$\Omega=\sum_{p\in\operatorname{dom}U}2^{-|p|}$ for a universal prefix-free machine $U$ (Chaitin). It is the limit of an increasing computable sequence of rationals and Martin-Löf random. Its first $n$ bits decide halting of $U$ on all programs of length $\le n$, so $\Omega$ is Turing equivalent to $\emptyset'$. Every random real in $(0,1)$ approximable from below is of this form (Kučera–Slaman).
needs: prefix-free-machine martin-lof-randomness halting-problem
Computable randomness | def | martingale
A betting strategy is $d:2^{<\omega}\to[0,\infty)$ with $d(\sigma)=\frac12(d(\sigma0)+d(\sigma1))$. $X$ is computably random if no computable $d$ is unbounded on the initial segments of $X$. Martin-Löf randomness is the same condition for all $d$ approximable from below (Schnorr) and is strictly stronger. Strictly weaker is Schnorr randomness, defined by Martin-Löf tests whose measures are uniformly computable.
needs: martin-lof-randomness
Van Lambalgen's theorem | thm | independence
$A\oplus B$ is Martin-Löf random iff $A$ is random and $B$ is random relative to $A$, where $A\oplus B$ has the terms of $A$ in even and of $B$ in odd places. Hence, for random $A$ and $B$, $A$ is random relative to $B$ iff $B$ is random relative to $A$. If $A\oplus B$ is random, $A$ and $B$ are Turing incomparable.
needs: martin-lof-randomness turing-reducibility
K-trivial set | def | priority-method
$A\subseteq\mathbb N$ with $K(A{\restriction}n)\le K(n)+c$ for some $c$ and all $n$, that is, with initial segments of least possible complexity. Computable sets are K-trivial, and there are non-computable c.e. ones (Solovay). There are only countably many, all computable from $\emptyset'$. They are exactly the sets $A$ relative to which every Martin-Löf random sequence remains random (Nies 2005).
needs: kolmogorov-complexity martin-lof-randomness turing-reducibility
Effective Hausdorff dimension | def | kakeya-conjecture
$\dim(X)=\liminf_nK(X{\restriction}n)/n$ for $X\in2^{\mathbb N}$ (Lutz, Mayordomo), and similarly for points of $\mathbb R^n$ through binary expansions. Random sequences have dimension 1. By the point-to-set principle $\dim_HE=\min_A\sup_{x\in E}\dim^A(x)$ for each $E\subseteq\mathbb R^n$, with $A$ ranging over oracles (Lutz–Lutz); it is used to prove theorems on Hausdorff dimension.
needs: kolmogorov-complexity hausdorff-dimension

## finite-model-theory
Trakhtenbrot's theorem | thm | entscheidungsproblem
The set of first-order sentences true in all finite structures is not computably enumerable, if the vocabulary contains a relation symbol of arity at least 2. Hence there is no complete proof system for validity in finite structures. The satisfiable sentences over finite structures, on the other hand, are computably enumerable.
needs: first-order-structure computably-enumerable-set
Zero–one law for first-order logic | thm | rado-graph
For a first-order sentence $\varphi$ over a finite relational vocabulary, the proportion of structures with universe $\{1,\dots,n\}$ that satisfy $\varphi$ tends to 0 or 1 as $n\to\infty$ (Glebskii et al. 1969, Fagin 1976). For graphs the limit is 1 iff $\varphi$ holds in the Rado graph. It fails with constants or functions, and for existential second-order logic: parity of $n$ is expressible with a perfect matching.
needs: first-order-logic
Gaifman's locality theorem | thm | graph
Every first-order formula over a finite relational vocabulary is equivalent to a Boolean combination of formulas about $r$-neighbourhoods of the free variables and of sentences stating that there are $x_1,\dots,x_s$ at pairwise distance $>2r$ whose $r$-neighbourhoods satisfy a given formula. Distance is taken in the graph joining elements that occur in a common tuple. Hence connectivity of graphs is not first-order.
needs: first-order-structure
Least fixed-point logic | def |
First-order logic extended by $[\mathrm{lfp}_{R,x}\varphi(R,x)](t)$, where $R$ occurs only positively in $\varphi$; it says that $t$ lies in the least $R$ with $R=\{x:\varphi(R,x)\}$. Transitive closure and connectivity are definable. On finite structures its formulas can be evaluated in polynomial time in the size of the structure. Without an order it does not express that the number of elements is even.
needs: first-order-logic knaster-tarski-theorem
Immerman–Vardi theorem | thm | p-versus-np
A class of finite structures equipped with a linear order is decidable in polynomial time iff it is defined by a sentence of least fixed-point logic (1982). Together with Fagin's theorem, $\mathrm P=\mathrm{NP}$ iff on ordered finite structures least fixed-point logic and existential second-order logic have the same expressive power. The order is used to simulate the tape of a machine.
needs: least-fixed-point-logic
Finite-variable counting logic | def | graph-isomorphism-problem
$C^k$: first-order formulas with at most $k$ variables, which may be reused, and quantifiers $\exists^{\ge m}x$. Two finite graphs satisfy the same $C^{k+1}$ sentences iff the $k$-dimensional Weisfeiler–Leman colour refinement does not distinguish them. Cai, Fürer and Immerman constructed non-isomorphic graphs of size $O(k)$ that agree on $C^k$, so no fixed $k$ solves graph isomorphism.
needs: first-order-structure
Logic capturing polynomial time | conj | graph-isomorphism-problem
Is there a logic with decidable syntax whose sentences define exactly the polynomial-time decidable, isomorphism-closed classes of finite structures, with an effective translation of sentences into algorithms with time bounds? Gurevich conjectured that there is none; that would imply $\mathrm P\ne\mathrm{NP}$. Fixed-point logic with counting is not sufficient in general (Cai–Fürer–Immerman) but is on classes of graphs with an excluded minor (Grohe).
needs: immerman-vardi-theorem finite-variable-counting-logic
Monadic second-order logic | def | tree-decomposition buchi-automaton
Extension of first-order logic by quantifiers over sets of elements. On finite words it defines exactly the regular languages (Büchi, Elgot, Trakhtenbrot). Three-colourability and connectivity of graphs are definable. Properties definable with quantification over sets of vertices and edges are decidable in linear time on graphs of bounded treewidth (Courcelle).
needs: first-order-logic
Homomorphism preservation theorem | thm | constraint-satisfaction
A first-order sentence is preserved under homomorphisms iff it is equivalent to an existential positive one, built from atoms by $\wedge,\vee,\exists$. This holds over all structures and also over finite structures only (Rossman 2008), whereas the corresponding theorem on substructures and universal sentences fails for finite structures (Tait).
needs: first-order-structure

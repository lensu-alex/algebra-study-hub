// Plain-language explanations for courses 1-6 (writer 1): one entry per page.
//   "text" paragraph   "- text" bullet   "! text" remember box   "    text" monospace line
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
// ---------------- Course 1: Sets ----------------
c1: {
  1: [
    "The course starts with the **naive** idea of a set: a collection of objects (its **elements**) that share some property. \"Naive\" because we do not use formal axioms here.",
    "Two ways to describe a set:",
    "- **List** the elements between braces: $\\{\\text{Ana}, \\text{Bogdan}, \\dots\\}$ or $\\{1, 2, 3\\}$.",
    "- Give a **property** only its elements have: \"the people in the first row at 12:22 today\", or $\\{x \\in \\mathbb{Z} \\mid x^2 = 4\\} = \\{-2, 2\\}$ (the bar $\\mid$ reads \"such that\").",
    "Symbols: $x \\in A$ means \"$x$ belongs to $A$\" ($x$ is an element of $A$); $x \\notin A$ means it does not.",
    "! The **empty set** $\\emptyset$ is the only set with no elements. Example: $\\{x \\in \\mathbb{R} \\mid x^2 = -1\\} = \\emptyset$."
  ],
  2: [
    "**Inclusion.** $A \\subseteq B$ (\"$A$ is included in $B$\", \"$A$ is a subset of $B$\") means every element of $A$ is also in $B$: $\\forall x \\in A \\Rightarrow x \\in B$. Here $\\forall$ reads \"for all\" and $\\Rightarrow$ reads \"implies\".",
    "Example: $\\{1, 2\\} \\subseteq \\{1, 2, 3\\}$, and also $\\{1, 2\\} \\subseteq \\{1, 2\\}$.",
    "Warning about $A \\subset B$: books disagree. **In this course** $A \\subset B$ means a *strict* subset, $A \\subsetneq B$: $A \\subseteq B$ and $A \\neq B$.",
    "! To prove $A = B$, prove the **double inclusion**: $A \\subseteq B$ and $B \\subseteq A$. This is the standard method for set equalities.",
    "Number sets: $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$ (here 0 IS a natural number; some books start at 1 and write $\\mathbb{N}_0$ for the version with 0), $\\mathbb{Z}$ integers, $\\mathbb{Q}$ rationals, $\\mathbb{C}$ complex numbers, $\\mathbb{H}$ quaternions (a 4-dimensional extension of $\\mathbb{C}$).",
    "The chain $\\mathbb{N} \\subseteq \\mathbb{Z} \\subseteq \\mathbb{Q} \\subseteq \\mathbb{C} \\subseteq \\mathbb{H}$ skips $\\mathbb{R}$, which sits between $\\mathbb{Q}$ and $\\mathbb{C}$."
  ],
  3: [
    "A curiosity: starting from $\\emptyset$ and wrapping it in braces again and again ($\\emptyset$, $\\{\\emptyset\\}$, $\\{\\{\\emptyset\\}\\}$, …) gives one way to build the natural numbers $0, 1, 2, \\dots$ out of nothing but sets.",
    "Language note: in English \"positive\" means $x > 0$; in Romanian \"pozitiv\" often means $x \\geq 0$. In this course use the English meaning.",
    "**Operations with sets** (all defined by a property):",
    "- Union $A \\cup B$: elements in $A$ **or** in $B$ (or both).",
    "- Intersection $A \\cap B$: elements in $A$ **and** in $B$.",
    "- Difference $A \\setminus B$: elements in $A$ but **not** in $B$.",
    "- Symmetric difference $A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$: elements in exactly one of the two sets.",
    "Example: $A = \\{1,2,3\\}$, $B = \\{3,4\\}$: $A \\cup B = \\{1,2,3,4\\}$, $A \\cap B = \\{3\\}$, $A \\setminus B = \\{1,2\\}$, $B \\setminus A = \\{4\\}$, $A \\triangle B = \\{1,2,4\\}$.",
    "! Fact: $A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$: \"everything except the common part\", the two shaded crescents in the Venn diagram."
  ],
  4: [
    "Basic properties of the operations:",
    "- $A \\subseteq A \\cup B$, and $A = A \\cup B$ exactly when $B \\subseteq A$ ($\\iff$ reads \"if and only if\").",
    "- $A \\cap B \\subseteq A$, and $A \\cap B = A$ exactly when $A \\subseteq B$.",
    "- **Commutative**: $A \\cup B = B \\cup A$, $A \\cap B = B \\cap A$, $A \\triangle B = B \\triangle A$. Also $A \\setminus B$ and $B \\setminus A$ never overlap.",
    "- **Associative**: $(A \\cap B) \\cap C = A \\cap (B \\cap C)$ and the same for $\\cup$, so brackets can be dropped.",
    "Difference is **not** associative. Example: $A = B = C = \\{1\\}$: $(A \\setminus B) \\setminus C = \\emptyset$, but $A \\setminus (B \\setminus C) = A \\setminus \\emptyset = \\{1\\}$.",
    "The exercise $(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$ is true: both sides contain the elements that lie in an **odd** number of the sets $A, B, C$. Course 2 gives a clean proof with characteristic functions.",
    "! Distributivity (both ways): $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$ and $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$. The heading says \"of $\\cap$ over $\\cup$\", but the page lists both laws."
  ],
  5: [
    "**Complement.** When all sets live inside a fixed \"universe\" $U$, the complement of $A \\subseteq U$ is $C_U A = U \\setminus A$: everything in $U$ that is not in $A$. Example: $U = \\{1,\\dots,5\\}$, $A = \\{1,2\\}$, $C_U A = \\{3,4,5\\}$.",
    "! **De Morgan laws**: $C_U(A \\cup B) = C_U A \\cap C_U B$ and $C_U(A \\cap B) = C_U A \\cup C_U B$. The complement swaps $\\cup$ and $\\cap$.",
    "The proof of the second law is a chain of equivalences ($\\iff$) about one element $x$:",
    "- $x \\in C_U(A \\cap B)$ means $x \\in U$ and $x$ is not in both $A$ and $B$,",
    "- i.e. $x \\notin A$ or $x \\notin B$ (\"not (P and Q)\" = \"not P or not Q\"),",
    "- so $x \\in C_U A$ or $x \\in C_U B$.",
    "Because every step goes both ways, this proves both inclusions at once. This element-chasing style is the standard way to prove set identities on the exam.",
    "The pictures shade $C_U A$ and $C_U B$; their union (continued on the next page) is everything except $A \\cap B$."
  ],
  6: [
    "The picture from the previous page ends: $C_U(A \\cap B)$ is everything in $U$ except the lens $A \\cap B$.",
    "**Cartesian product**: $A \\times B = \\{(a, b) \\mid a \\in A, b \\in B\\}$, the set of **ordered pairs**. Order matters: $(1,2) \\neq (2,1)$. Example: $\\{1,2\\} \\times \\{x,y\\} = \\{(1,x),(1,y),(2,x),(2,y)\\}$, so $|A \\times B| = |A| \\cdot |B|$.",
    "An ordered pair can be defined using only sets. The notes write $(a, b) = \\{a, \\{a, b\\}\\}$; the standard (Kuratowski) definition is $(a, b) = \\{\\{a\\}, \\{a, b\\}\\}$. With it one proves the key property:",
    "! $(a, b) = (c, d) \\iff a = c$ and $b = d$.",
    "Repeating the construction gives $A_1 \\times A_2 \\times \\dots \\times A_n$, the set of $n$-tuples $(a_1, \\dots, a_n)$ with $a_i \\in A_i$ (the notes write \"$\\in$\" where they mean \"is called\").",
    "An infinite product $A_0 \\times A_1 \\times \\dots$ is the set of infinite sequences $(a_0, a_1, a_2, \\dots)$ with each $a_i \\in A_i$. Course 6 makes this precise with functions."
  ],
  7: [
    "**Power set**: $\\mathcal{P}(A) = \\{X \\mid X \\subseteq A\\}$, the set of **all subsets** of $A$. Its elements are themselves sets.",
    "Example: $A = \\{1, 2\\}$ gives $\\mathcal{P}(A) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$, 4 elements.",
    "Always $\\emptyset \\in \\mathcal{P}(A)$ and $A \\in \\mathcal{P}(A)$. The notes write \"$\\emptyset, A = P(A)$\"; it should be $\\emptyset, A \\in \\mathcal{P}(A)$.",
    "! If $|A| = n$ then $|\\mathcal{P}(A)| = 2^n$: each element is either in a subset or not, 2 choices per element. Hence the notation $2^A$ for $\\mathcal{P}(A)$.",
    "Notation for the number of elements: $\\#X = |X| = \\operatorname{card} X$ (cardinal).",
    "Check with $A = \\emptyset$: $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$ has $1 = 2^0$ element. Careful: $\\{\\emptyset\\}$ is not empty, it contains one element (the empty set)."
  ]
},
// ---------------- Course 2: Functions ----------------
c2: {
  1: [
    "A **function** (or **map**) $f: A \\to B$ is three pieces of data:",
    "- the **domain** $A$ (where inputs come from),",
    "- the **codomain** $B$ (where outputs are allowed to land),",
    "- a **rule** sending each $x \\in A$ to exactly one $f(x) \\in B$ (written $x \\mapsto f(x)$).",
    "In this course $A$ and $B$ are nonempty.",
    "The **image** (or range) is $\\operatorname{Im} f = \\{f(x) \\mid x \\in A\\}$, the outputs actually reached. It can be smaller than the codomain: $f: \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$ has $\\operatorname{Im} f = [0, \\infty)$.",
    "! Two functions are equal when they have the same domain, the same codomain and the same rule. So $x \\mapsto x^2$ on $\\mathbb{R} \\to \\mathbb{R}$ and on $\\mathbb{R} \\to [0, \\infty)$ are **different** functions."
  ],
  2: [
    "**Composition**: given $f: A \\to B$ and $g: B \\to C$, the map $g \\circ f: A \\to C$ is $(g \\circ f)(x) = g(f(x))$: apply $f$ first, then $g$. Read \"$g$ after $f$\".",
    "Example: $f(x) = x + 1$, $g(x) = 2x$ on $\\mathbb{R}$: $(g \\circ f)(3) = g(4) = 8$, but $(f \\circ g)(3) = f(6) = 7$. In general $g \\circ f \\neq f \\circ g$.",
    "! The **identity map** $1_A = \\mathrm{id}_A: A \\to A$, $x \\mapsto x$. It does nothing: $f \\circ 1_A = f$ and $1_B \\circ f = f$.",
    "**Characteristic functions**: fix a set $E$. Each subset $A \\subseteq E$ gets a map $\\varphi_A: E \\to \\{0, 1\\}$ (definition on the next page)."
  ],
  3: [
    "! $\\varphi_A(x) = 1$ if $x \\in A$ and $\\varphi_A(x) = 0$ if $x \\notin A$. It is the characteristic function of $A$ with respect to $E$: a 0/1 \"membership flag\", like a bit vector.",
    "Example: $E = \\{1,2,3,4\\}$, $A = \\{1,3\\}$: $\\varphi_A$ takes the values $1, 0, 1, 0$ on $1, 2, 3, 4$.",
    "Properties:",
    "- $\\varphi_A = \\varphi_B \\iff A = B$: a subset is completely described by its flag.",
    "- $\\varphi_\\emptyset$ is the constant 0 map, $\\varphi_E$ the constant 1 map.",
    "- $(\\varphi_A)^2 = \\varphi_A$, because $0^2 = 0$ and $1^2 = 1$.",
    "Two slips in the notes: the square is the **product** $\\varphi_A(x) \\cdot \\varphi_A(x)$, not the composition $\\varphi_A \\circ \\varphi_A$ (which does not even make sense, since $\\varphi_A$ goes to $\\{0,1\\}$, not to $E$); and $1^2 = 1$, not 0."
  ],
  4: [
    "Set operations become arithmetic on 0/1 values (check each by trying the 4 cases $x$ in/out of $A$, in/out of $B$):",
    "- $\\varphi_{A \\cap B} = \\varphi_A \\cdot \\varphi_B$ (product is 1 only when both are 1).",
    "- $\\varphi_{A \\cup B} = \\varphi_A + \\varphi_B - \\varphi_A \\varphi_B$ (subtract so elements of both are not counted twice).",
    "- $\\varphi_{C_E A} = 1 - \\varphi_A$.",
    "- $\\varphi_{A \\setminus B} = \\varphi_A (1 - \\varphi_B)$, since $A \\setminus B = A \\cap C_E B$.",
    "Error in the notes: they write $\\varphi_{A \\setminus B} = \\varphi_A (1 - \\varphi_{C_E B})$. That equals $\\varphi_A \\varphi_B = \\varphi_{A \\cap B}$. The correct form is $\\varphi_A \\cdot \\varphi_{C_E B} = \\varphi_A (1 - \\varphi_B)$.",
    "! Homework answer: $\\varphi_{A \\triangle B} = \\varphi_A + \\varphi_B - 2\\varphi_A \\varphi_B$ (it is 1 exactly when one flag is 1 and the other 0).",
    "Using this, both $\\varphi_{(A \\triangle B) \\triangle C}$ and $\\varphi_{A \\triangle (B \\triangle C)}$ expand to the same symmetric expression $a + b + c - 2(ab + bc + ca) + 4abc$ (with $a = \\varphi_A$ etc.), so by property 1 the two sets are equal: $\\triangle$ is associative."
  ]
},
// ---------------- Course 3: Special cases of functions ----------------
c3: {
  1: [
    "! **Injective** (one-to-one): different inputs give different outputs. Equivalent and easier to use: $f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$.",
    "Example: $f: \\mathbb{R} \\to \\mathbb{R}$, $f(x) = 2x + 1$ is injective ($2x_1 + 1 = 2x_2 + 1 \\Rightarrow x_1 = x_2$); $x \\mapsto x^2$ is not ($f(-1) = f(1)$).",
    "! **Surjective** (onto): every $y$ in the codomain is hit: $\\forall y \\in B\\ \\exists x \\in A$ with $f(x) = y$. Equivalently $\\operatorname{Im} f = B$. ($\\exists$ reads \"there exists\".)",
    "Example: $x \\mapsto x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ is not surjective ($-1$ is never hit), but from $\\mathbb{R}$ to $[0, \\infty)$ it is.",
    "! **Bijective** = injective and surjective: every $y \\in B$ has **exactly one** preimage, written $\\exists!\\, x$ (\"there exists a unique $x$\").",
    "Then the rule \"send $y$ back to its unique $x$\" is a map $f^{-1}: B \\to A$, the **inverse** of $f$. Example: $f(x) = 2x + 1$ has $f^{-1}(y) = \\frac{y - 1}{2}$."
  ],
  2: [
    "If $f$ is bijective, the inverse undoes it from both sides: $f \\circ f^{-1} = 1_B$ and $f^{-1} \\circ f = 1_A$.",
    "**Invertible**: $f: A \\to B$ is invertible if some $g: B \\to A$ satisfies $f \\circ g = 1_B$ and $g \\circ f = 1_A$.",
    "Slip in the notes: the second condition is written $g \\circ f = 1_B$; it must be $1_A$, because $g \\circ f$ goes from $A$ to $A$.",
    "! Proposition: $f$ is bijective $\\iff$ $f$ is invertible. The $g$ is then unique, it is the inverse $f^{-1}$.",
    "Why unique: if $g$ and $h$ both work, $g = g \\circ 1_B = g \\circ (f \\circ h) = (g \\circ f) \\circ h = 1_A \\circ h = h$."
  ],
  3: [
    "How injective/surjective/bijective behave under composition, for $f: A \\to B$, $g: B \\to C$:",
    "! 1)–3): composing two injective maps gives an injective map; same for surjective and bijective.",
    "! 4) $g \\circ f$ injective $\\Rightarrow$ $f$ injective (the **first** map). 5) $g \\circ f$ surjective $\\Rightarrow$ $g$ surjective (the **last** map). 6) $g \\circ f$ bijective $\\Rightarrow$ $f$ injective and $g$ surjective.",
    "Memory aid: if two inputs collide already at $f$, they stay collided after $g$; if $g$ misses some $z \\in C$, then so does $g \\circ f$.",
    "Example that 4) says nothing about $g$: $A = \\{1\\}$, $B = \\{1, 2\\}$, $C = \\{1\\}$, $f(1) = 1$, $g$ constant. Then $g \\circ f$ is bijective, $f$ is injective but not surjective, $g$ is surjective but not injective."
  ],
  4: [
    "**Cancellation** rules:",
    "- 7) If $g \\circ f = g \\circ f'$ and $g$ is injective, then $f = f'$ (an injective map can be cancelled on the left). The notes write $g \\circ f = g' \\circ f$ in the hypothesis; it should be $g \\circ f = g \\circ f'$ (as the proof on page 7 confirms).",
    "- 8) If $g \\circ f = g' \\circ f$ and $f$ is surjective, then $g = g'$ (a surjective map can be cancelled on the right).",
    "One-sided inverses:",
    "! 9) $f$ injective $\\Rightarrow$ there is a **retract** $r: B \\to A$ with $r \\circ f = 1_A$ (a left inverse). Build it: for $y \\in \\operatorname{Im} f$ let $r(y)$ be the unique $x$ with $f(x) = y$; send all other $y$ to any fixed element of $A$ (that is why $A \\neq \\emptyset$ is needed).",
    "! 10) $f$ surjective $\\Rightarrow$ there is a **section** $s: B \\to A$ with $f \\circ s = 1_B$ (a right inverse). Build it: for each $y$ choose one $x$ with $f(x) = y$ and set $s(y) = x$.",
    "Example: $f: \\{1,2,3\\} \\to \\{a, b\\}$, $1, 2 \\mapsto a$, $3 \\mapsto b$ is surjective. $s(a) = 1$, $s(b) = 3$ is a section; $s(a) = 2$, $s(b) = 3$ is another one. Sections are usually not unique."
  ],
  5: [
    "**Proof that invertible $\\Rightarrow$ bijective** (the proposition from page 2): $g \\circ f = 1_A$ is bijective, so by property 6 $f$ is injective. $f \\circ g = 1_B$ is bijective, so by property 6 $f$ is surjective. Hence $f$ is bijective.",
    "The notes swap the identities here ($g \\circ f = 1_B$, $f \\circ g = 1_A$); the correct ones are $g \\circ f = 1_A$ and $f \\circ g = 1_B$. The other direction (bijective $\\Rightarrow$ invertible) is the \"Facts\" on page 2, with $g = f^{-1}$.",
    "**Proof of 1)** (composition of injective maps is injective): suppose $(g \\circ f)(x_1) = (g \\circ f)(x_2)$, i.e. $g(f(x_1)) = g(f(x_2))$.",
    "- $g$ injective gives $f(x_1) = f(x_2)$,",
    "- $f$ injective gives $x_1 = x_2$.",
    "! Template for proving injectivity: assume $f(x_1) = f(x_2)$ and deduce $x_1 = x_2$."
  ],
  6: [
    "**Proof of 2)** (composition of surjective maps is surjective): take any $z \\in C$. $g$ surjective gives $y \\in B$ with $g(y) = z$; $f$ surjective gives $x \\in A$ with $f(x) = y$. Then $(g \\circ f)(x) = g(y) = z$. (The \"$(g \\circ f)(x)(x)$\" in the notes is a slip for $(g \\circ f)(x)$.)",
    "! Template for proving surjectivity: take an arbitrary $z$ in the codomain and **construct** an $x$ with $f(x) = z$.",
    "**3)** follows from 1) and 2).",
    "**Proof of 4)**: if $f(x_1) = f(x_2)$, apply $g$: $(g \\circ f)(x_1) = (g \\circ f)(x_2)$, and $g \\circ f$ injective gives $x_1 = x_2$.",
    "Property 5) is not proved in the notes. Proof: for $z \\in C$, surjectivity of $g \\circ f$ gives $x$ with $g(f(x)) = z$, so $y = f(x)$ is a preimage of $z$ under $g$.",
    "**6)** combines 4) and 5)."
  ],
  7: [
    "**Proof of 7)**: for every $x$, $g(f(x)) = g(f'(x))$, and $g$ injective gives $f(x) = f'(x)$; so $f = f'$. (The first line should read $(g \\circ f)(x) = (g \\circ f')(x)$; the prime is missing in the notes.)",
    "! **Proposition**: if $A$ is **finite** and $f: A \\to A$, then f injective $\\iff$ f surjective $\\iff$ f bijective. (T.F.A.E. = \"the following are equivalent\".)",
    "Proof of injective $\\Rightarrow$ surjective: write $A = \\{a_1, \\dots, a_n\\}$. Injective means $f(a_1), \\dots, f(a_n)$ are $n$ **distinct** elements of $A$; but $A$ has only $n$ elements, so they are all of $A$: $\\operatorname{Im} f = A$.",
    "Homework (surjective $\\Rightarrow$ injective): if $\\operatorname{Im} f = A$ then the $n$ values $f(a_1), \\dots, f(a_n)$ cover $n$ elements, so no two can be equal.",
    "This fails for infinite sets: $f: \\mathbb{N} \\to \\mathbb{N}$, $f(n) = n + 1$ is injective but misses 0."
  ],
  8: [
    "An addition from week 4: the **inverse of a composition**.",
    "! If $f: A \\to B$ and $g: B \\to C$ are bijections, then $g \\circ f$ is a bijection and $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ (reverse order, like taking off socks and shoes).",
    "Proof: check that $f^{-1} \\circ g^{-1}$ is an inverse from both sides, using associativity:",
    "- $(g \\circ f) \\circ (f^{-1} \\circ g^{-1}) = g \\circ 1_B \\circ g^{-1} = g \\circ g^{-1} = 1_C$,",
    "- $(f^{-1} \\circ g^{-1}) \\circ (g \\circ f) = f^{-1} \\circ 1_B \\circ f = f^{-1} \\circ f = 1_A$.",
    "The notes write $g \\circ g$ instead of $g \\circ g^{-1}$ in the first line, and $1_C$ instead of $1_B$ in the second ($g^{-1} \\circ g$ is the identity of $B$).",
    "Example: $f(x) = x + 1$, $g(x) = 2x$ on $\\mathbb{R}$: $(g \\circ f)(x) = 2x + 2$, inverse $y \\mapsto \\frac{y}{2} - 1 = f^{-1}(g^{-1}(y))$."
  ]
},
// ---------------- Course 4: Image and preimage ----------------
c4: {
  1: [
    "For $f: A \\to B$ we can push whole subsets forward and pull them back.",
    "! **Image** of $U \\subseteq A$: $f(U) = \\{f(x) : x \\in U\\} \\subseteq B$, all outputs of elements of $U$. Special case: $\\operatorname{Im} f = f(A)$.",
    "! **Preimage** of $V \\subseteq B$: $f^{-1}(V) = \\{x \\in A : f(x) \\in V\\} \\subseteq A$, all inputs whose output lands in $V$.",
    "The notes number both definitions \"2)\" and call $f(U)$ \"the image of the set A\"; it is the image of the set $U$.",
    "! The preimage $f^{-1}(V)$ **always exists**, even when $f$ is not bijective. Here $f^{-1}$ is just notation for \"pull back a set\"; it does not mean the inverse map exists.",
    "Example: $f(x) = x^2$ on $\\mathbb{R}$: $f([-1, 2]) = [0, 4]$ and $f^{-1}(\\{4\\}) = \\{-2, 2\\}$, $f^{-1}(\\{-1\\}) = \\emptyset$."
  ],
  2: [
    "A worked example with $A = \\{1,2,3,4\\}$ and $B$ = six symbols; arrows: $1 \\mapsto \\circ$, $2 \\mapsto \\triangle$, $3 \\mapsto \\circ$, $4 \\mapsto\\ ?$.",
    "- $f(\\{1, 4\\}) = \\{\\circ, ?\\}$ (the \"0\" in the notes is the circle).",
    "- $f(\\{1, 3\\}) = \\{\\circ\\}$: two inputs, one output, since $f$ is not injective.",
    "- $f^{-1}(\\{\\circ\\}) = \\{1, 3\\}$ and $f^{-1}(\\{\\#, \\circ\\}) = \\{1, 3\\}$.",
    "Error in the notes: they write $f^{-1}(\\{\\#\\}) = \\{\\#\\}$. Nothing is sent to $\\#$, so $f^{-1}(\\{\\#\\}) = \\emptyset$. (A preimage is always a subset of the **domain** $A$, so it could never contain $\\#$.)",
    "This $f$ is neither injective ($1$ and $3$ collide) nor surjective ($\\square$, $\\#$ and the spiral are never hit)."
  ],
  3: [
    "Rules for images and preimages, for any $f: A \\to B$:",
    "- $f(\\emptyset) = \\emptyset$, $f^{-1}(\\emptyset) = \\emptyset$, $f^{-1}(B) = A$.",
    "- **Monotone**: bigger sets give bigger images and bigger preimages.",
    "- $f(U_1 \\cup U_2) = f(U_1) \\cup f(U_2)$.",
    "- $f^{-1}(V_1 \\cup V_2) = f^{-1}(V_1) \\cup f^{-1}(V_2)$ (the notes drop the $^{-1}$ on the last term).",
    "- $f^{-1}(V_1 \\cap V_2) = f^{-1}(V_1) \\cap f^{-1}(V_2)$.",
    "! Preimages respect $\\cup$, $\\cap$ (and complements) exactly. Images respect $\\cup$, but for $\\cap$ only $f(U_1 \\cap U_2) \\subseteq f(U_1) \\cap f(U_2)$.",
    "Counterexample for equality: $f(x) = x^2$, $U_1 = \\{-1\\}$, $U_2 = \\{1\\}$. $U_1 \\cap U_2 = \\emptyset$ so $f(U_1 \\cap U_2) = \\emptyset$, but $f(U_1) \\cap f(U_2) = \\{1\\}$."
  ],
  4: [
    "These properties detect injectivity and surjectivity:",
    "! 8) $f$ injective $\\iff$ $f(U_1 \\cap U_2) = f(U_1) \\cap f(U_2)$ for all $U_1, U_2 \\subseteq A$ (the notes write $V_1, V_2$ in the quantifier; they mean $U_1, U_2$).",
    "! 9) $U \\subseteq f^{-1}(f(U))$ always, with equality for every $U$ iff $f$ is injective.",
    "! 10) $f(f^{-1}(V)) \\subseteq V$ always, with equality for every $V$ iff $f$ is surjective.",
    "Examples with $f(x) = x^2$ on $\\mathbb{R}$:",
    "- $U = \\{1\\}$: $f(U) = \\{1\\}$, $f^{-1}(\\{1\\}) = \\{-1, 1\\} \\supsetneq U$ (not injective).",
    "- $V = \\{-4, 4\\}$: $f^{-1}(V) = \\{-2, 2\\}$, $f(\\{-2,2\\}) = \\{4\\} \\subsetneq V$ (not surjective: $-4$ is never hit)."
  ]
},
// ---------------- Course 5: Inclusion-exclusion ----------------
c5: {
  1: [
    "! $|A|$, $\\operatorname{card}(A)$ and $\\#A$ all mean the number of elements of a finite set $A$.",
    "! Two sets: $|A \\cup B| = |A| + |B| - |A \\cap B|$. Adding $|A| + |B|$ counts the overlap twice, so subtract it once.",
    "Example: 30 students, 18 like maths, 15 like physics, 7 like both: $18 + 15 - 7 = 26$ like at least one, so 4 like neither.",
    "Three sets: $|A_1 \\cup A_2 \\cup A_3| = |A_1| + |A_2| + |A_3| - |A_1 \\cap A_2| - |A_1 \\cap A_3| - |A_2 \\cap A_3| + |A_1 \\cap A_2 \\cap A_3|$.",
    "Error in the notes: the middle bracket uses unions $|A_1 \\cup A_2| + \\dots$; it must be **intersections** $|A_1 \\cap A_2| + |A_1 \\cap A_3| + |A_2 \\cap A_3|$.",
    "Example: numbers 1..30 divisible by 2, 3 or 5: $15 + 10 + 6 - 5 - 3 - 2 + 1 = 22$."
  ],
  2: [
    "! **Principle of inclusion-exclusion (PIE)**: for finite sets $A_1, \\dots, A_n$,",
    "$$\\Big|\\bigcup_{i=1}^n A_i\\Big| = \\sum_{i} |A_i| - \\sum_{i<j} |A_i \\cap A_j| + \\sum_{i<j<l} |A_i \\cap A_j \\cap A_l| - \\dots + (-1)^{n+1} \\Big|\\bigcap_{i=1}^n A_i\\Big|$$",
    "Add single sets, subtract pairs, add triples, and so on with alternating signs. ($\\sum$ is a sum, $\\bigcup$ and $\\bigcap$ are union and intersection of many sets.)",
    "Proof by **induction** on $n$: $P(n)$ is \"the formula holds for any $n$ finite sets\".",
    "- Base: $P(1)$ is trivial ($|A_1| = |A_1|$; the notes write $|A_2|$ by mistake), $P(2)$ is the two-set formula.",
    "- Step $P(k) \\Rightarrow P(k+1)$: treat $A_1 \\cup \\dots \\cup A_k$ as one set and use the two-set formula with $A_{k+1}$.",
    "The trick (boxed, marked T) is distributivity: $(A_1 \\cup \\dots \\cup A_k) \\cap A_{k+1} = \\bigcup_{i=1}^k (A_i \\cap A_{k+1})$, a union of $k$ sets, so $P(k)$ applies to it as well."
  ],
  3: [
    "Continuation of the induction step. Apply $P(k)$ twice: once to $|A_1 \\cup \\dots \\cup A_k|$ (first line), and once to $|\\bigcup_{i=1}^k (A_i \\cap A_{k+1})|$, which enters with a minus sign (second line).",
    "The coloured boxes group matching terms: $\\sum_{i \\le k} |A_i|$ plus $|A_{k+1}|$ gives $\\sum_{i \\le k+1} |A_i|$; the pairs $A_i \\cap A_j$ ($j \\le k$) plus the pairs $A_i \\cap A_{k+1}$ give all pairs up to $k + 1$; and so on. The result is exactly $P(k+1)$.",
    "(In the first line the last intersection should be indexed by $i = 1$, not $k = 1$.)",
    "! Homework, with $|A| = n$, $|B| = m$:",
    "- injective $f: A \\to B$: $m(m-1)\\cdots(m-n+1) = \\frac{m!}{(m-n)!}$ if $n \\le m$, otherwise 0;",
    "- bijective: $n!$ if $n = m$, otherwise 0;",
    "- surjective: $\\sum_{k=0}^{m} (-1)^k \\binom{m}{k} (m-k)^n$, by PIE on the sets \"$f$ misses element $b_k$\".",
    "Check: $n = 3$, $m = 2$: $2^3 - 2 \\cdot 1^3 + 0 = 6$ surjections (all 8 maps except the 2 constant ones)."
  ],
  4: ["Blank page."]
},
// ---------------- Course 6: Index sets ----------------
c6: {
  1: [
    "A **sequence** in a set $M \\neq \\emptyset$ is just a function $x: \\mathbb{N} \\to M$. We write $x_n$ instead of $x(n)$ and $(x_n)_{n \\in \\mathbb{N}}$ for the whole sequence. Example: $x_n = n^2$ gives $0, 1, 4, 9, \\dots$",
    "! Generalisation: for any nonempty **index set** $I$, a **family** of elements of $M$ indexed by $I$ is a function $x: I \\to M$, written $(x_i)_{i \\in I}$.",
    "Example: $I = \\{\\text{Mon}, \\dots, \\text{Fri}\\}$ and $x_i$ = the temperature on day $i$. A family may repeat values, unlike a set."
  ],
  2: [
    "An **indexed family of sets** $(A_i)_{i \\in I}$ gives one set $A_i$ for each index $i$.",
    "! Union: $\\bigcup_{i \\in I} A_i$ = elements lying in **at least one** $A_i$ ($\\exists i$). Intersection: $\\bigcap_{i \\in I} A_i$ = elements lying in **every** $A_i$ ($\\forall i$).",
    "Example: $A_n = [0, \\frac{1}{n}]$ for $n \\geq 1$: $\\bigcup_n A_n = [0, 1]$ and $\\bigcap_n A_n = \\{0\\}$.",
    "Distributivity extends to families:",
    "- $(\\bigcup_i A_i) \\cap B = \\bigcup_i (A_i \\cap B)$,",
    "- $(\\bigcup_i A_i) \\cap (\\bigcup_j B_j) = \\bigcup_{i, j} (A_i \\cap B_j)$,",
    "- $(\\bigcap_i A_i) \\cup (\\bigcap_j B_j) = \\bigcap_{(i,j) \\in I \\times J} (A_i \\cup B_j)$.",
    "Error in the notes: the last law is written with $A_i \\cap B_j$ inside; it must be $A_i \\cup B_j$ (the roles of $\\cup$ and $\\cap$ swap compared with the line above)."
  ],
  3: [
    "! **Product of a family**: $\\prod_{i \\in I} A_i$ is the set of functions $x: I \\to \\bigcup_{i \\in I} A_i$ with $x(i) \\in A_i$ for every $i$. Such a function \"chooses\" one element from each $A_i$; these are called **selection functions**.",
    "For $I = \\{1, 2\\}$ this is just $A_1 \\times A_2$: the function $x$ is the pair $(x(1), x(2))$. For $I = \\mathbb{N}$ it is the infinite product from course 1.",
    "! **Axiom of choice**: if $I \\neq \\emptyset$ and every $A_i \\neq \\emptyset$, then $\\prod_{i \\in I} A_i \\neq \\emptyset$: one can choose an element from each set at once, even for infinitely many sets.",
    "It is used, for example, to build sections of surjective maps (course 3, property 10) when the sets are infinite.",
    "(The notes write $x \\in I$ under the union sign and \"$\\forall i \\in \\forall i$\"; read them as $i \\in I$ and $\\forall i \\in I$.)"
  ],
  4: ["Blank page."],
  5: ["Blank page."]
}
});

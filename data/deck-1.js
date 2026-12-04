// Typed slides for courses 1-8 (writer 1): one entry per handwritten page. Format: tools/DECK-GUIDE.md
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
// ---------------- Course 1: Sets ----------------
c1: {
  1: [
    "# Sets",
    "[def] Set (naive definition): a set is a collection of objects with a given property.",
    "## Describing a set",
    "- List its elements: $\\{\\text{Ana}, \\text{Bogdan}, \\dots\\}$",
    "- Describe the property that only its objects fulfil: *the people sitting in the 1st row at 12:22 today*.",
    "## Notation",
    "- $x \\in A$: $x$ belongs to the set $A$.",
    "- $x \\notin A$: $x$ does not belong to the set $A$.",
    "- $\\emptyset$: the **empty set**, the only set that does not have an element."
  ],
  2: [
    "# Inclusion, equality, number sets",
    "[def] Inclusion: for sets $A, B$ we write $A \\subseteq B$ (\"$A$ is included in $B$\", \"$A$ is a subset of $B$\") if $\\forall x \\in A \\Rightarrow x \\in B$.",
    "[rem] The notation $A \\subset B$ could mean $A \\subseteq B$ and $A \\neq B$, but it could also mean $A \\subseteq B$ (allowing $A = B$).",
    "| **For this class** $A \\subset B$ stands for $A \\subsetneq B$.",
    "To check that two sets $A$ and $B$ are equal, verify the **double inclusion** $A \\subseteq B$ and $B \\subseteq A$.",
    "[ex] $\\mathbb{N}$: the set of nonnegative integers, the set of \"natural numbers\":",
    "| $$\\mathbb{N} = \\{0, 1, 2, \\dots\\}$$",
    "[rem] In some books: $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ and $\\mathbb{N}_0 = \\mathbb{N} \\cup \\{0\\}$.",
    "$$\\mathbb{N} \\subseteq \\mathbb{Z} \\subseteq \\mathbb{Q} \\subseteq \\mathbb{R} \\subseteq \\mathbb{C} \\subseteq \\mathbb{H}$$",
    "$\\mathbb{H}$: the field of quaternions.",
    "~ Corrected: the notes skip $\\mathbb{R}$ in the chain ($\\mathbb{Q} \\subseteq \\mathbb{C}$); $\\mathbb{R}$ sits between $\\mathbb{Q}$ and $\\mathbb{C}$."
  ],
  3: [
    "# Operations with sets",
    "$$\\emptyset \\to \\{\\emptyset\\} \\to \\{\\{\\emptyset\\}\\} \\to \\dots$$",
    "One model (one way) to generate the natural numbers $\\mathbb{N}$.",
    "[rem] For $x \\in \\mathbb{R}$: in English, $x$ is *positive* if $x > 0$; in Romanian, $x$ is *pozitiv* if $x \\geq 0$.",
    "Let $A, B$ be two sets.",
    "1. **Union**: $A \\cup B = \\{x \\mid x \\in A \\text{ or } x \\in B\\}$",
    "2. **Intersection**: $A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}$",
    "3. **Difference**: $A \\setminus B = \\{x \\mid x \\in A \\text{ and } x \\notin B\\}$",
    "4. **Symmetric difference**: $A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$",
    "@scan 0.80 1.00",
    "Venn diagram: $A \\setminus B$, $A \\cap B$, $B \\setminus A$; the shaded parts form $A \\triangle B$.",
    "[thm] Fact: $A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$."
  ],
  4: [
    "# Properties of the set operations",
    "1. $A \\subseteq A \\cup B$. Moreover, $A = A \\cup B \\iff B \\subseteq A$.",
    "2. $A \\cap B \\subseteq A$. Moreover, $A \\cap B = A \\iff A \\subseteq B$.",
    "3. Commutativity of $\\cup$ and $\\cap$: $A \\cup B = B \\cup A$, $A \\cap B = B \\cap A$. Also $(A \\setminus B) \\cap (B \\setminus A) = \\emptyset$ and $A \\triangle B = B \\triangle A$.",
    "4. Associativity of $\\cap$ and $\\cup$: $(A \\cap B) \\cap C = A \\cap (B \\cap C)$, $(A \\cup B) \\cup C = A \\cup (B \\cup C)$.",
    "[rem] In general $(A \\setminus B) \\setminus C \\neq A \\setminus (B \\setminus C)$.",
    "[ex] Exercise: prove that $(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$.",
    "5. Distributivity (of $\\cap$ over $\\cup$ and of $\\cup$ over $\\cap$):",
    "$$\\begin{aligned} A \\cup (B \\cap C) &= (A \\cup B) \\cap (A \\cup C) \\\\ A \\cap (B \\cup C) &= (A \\cap B) \\cup (A \\cap C) \\end{aligned}$$"
  ],
  5: [
    "# Complement and the De Morgan laws",
    "## 6. The complement of a set",
    "[def] Complement: let $A \\subseteq U$. The complement of $A$ with respect to the set $U$ is $C_U A = U \\setminus A$.",
    "[thm] De Morgan laws: let $A, B \\subseteq U$. Then",
    "| 1. $C_U(A \\cup B) = (C_U A) \\cap (C_U B)$",
    "| 2. $C_U(A \\cap B) = (C_U A) \\cup (C_U B)$",
    "[proof] Proof of (2): let $x \\in C_U(A \\cap B)$.",
    "| $$\\begin{aligned} x \\in C_U(A \\cap B) &\\iff x \\in U \\text{ and } x \\notin A \\cap B \\\\ &\\iff x \\in U \\text{ and } (x \\notin A \\text{ or } x \\notin B) \\\\ &\\iff (x \\in U \\text{ and } x \\notin A) \\text{ or } (x \\in U \\text{ and } x \\notin B) \\\\ &\\iff x \\in C_U A \\text{ or } x \\in C_U B \\end{aligned}$$",
    "| Thus $C_U(A \\cap B) = C_U A \\cup C_U B$.",
    "@scan 0.80 1.00",
    "Picture: $C_U A$ (left) $+$ $C_U B$ (right) $=$ $C_U(A \\cap B)$ (next page)."
  ],
  6: [
    "# Cartesian product (continued)",
    "@scan 0.00 0.20",
    "$\\dots = C_U(A \\cap B)$: everything in $U$ outside the lens $A \\cap B$.",
    "## 7. The (Cartesian) product",
    "[def] Cartesian product: for sets $A, B$, $A \\times B = \\{(a, b) \\mid a \\in A, b \\in B\\}$, where $(a, b)$ is an **ordered pair**.",
    "Define $(a, b) = \\{\\{a\\}, \\{a, b\\}\\}$.",
    "~ Corrected: the notes write $(a, b) = \\{a, \\{a, b\\}\\}$; the standard (Kuratowski) definition is $\\{\\{a\\}, \\{a, b\\}\\}$.",
    "[ex] Exercise: prove that $(a, b) = (c, d) \\iff a = c$ and $b = d$.",
    "Iterate this construction: $A_1 \\times A_2 \\times \\dots \\times A_n$ is the product of the sets $A_1, A_2, \\dots, A_n$.",
    "[ex] Exercise: give a meaning to an infinite product of sets.",
    "| Given $\\{A_i\\}_{i \\in \\mathbb{N}}$:",
    "| $$A_0 \\times A_1 \\times A_2 \\times \\dots \\times A_i \\times \\dots = \\{(a_0, a_1, a_2, \\dots, a_i, \\dots) \\mid a_i \\in A_i,\\ i \\in \\mathbb{N}\\}$$"
  ],
  7: [
    "# The power set",
    "## 8. The power set",
    "[def] Power set: given the set $A$, define $\\mathcal{P}(A) = \\{X \\mid X \\subseteq A\\}$, the set of all subsets of $A$, a.k.a. \"the power set of $A$\".",
    "$\\emptyset, A \\in \\mathcal{P}(A)$",
    "~ Corrected: the notes write \"$\\emptyset, A = P(A)$\"; it should be $\\emptyset, A \\in \\mathcal{P}(A)$.",
    "[thm] Fact: if $A$ has $n$ elements, then $\\mathcal{P}(A)$ has $2^n$ elements:",
    "| $$\\#\\mathcal{P}(A) = |\\mathcal{P}(A)| = \\operatorname{card} \\mathcal{P}(A) = 2^n$$",
    "Alternative notation for $\\mathcal{P}(A)$: $2^A$.",
    "[ex] $A = \\emptyset$: $\\mathcal{P}(A) = \\{\\emptyset\\}$ has $1 = 2^0$ element."
  ]
},
// ---------------- Course 2: Functions ----------------
c2: {
  1: [
    "# Functions",
    "[def] Function: a function $f: A \\to B$ consists of the following data:",
    "| - two nonempty sets $A, B$: $A$ is called the **domain**, $B$ is called the **codomain**;",
    "| - one rule that assigns to an (input) element $x \\in A$ an (output) element $f(x)$ in $B$.",
    "We also say \"$f$ is a **map** from $A$ to $B$\".",
    "[def] Image: the **range** of the function, \"the image of the function\", is $\\operatorname{Im} f = \\{f(x) \\mid x \\in A\\}$.",
    "[rem] Two functions are **equal** when they have the same:",
    "| - domain,",
    "| - codomain,",
    "| - rule to assign elements."
  ],
  2: [
    "# Composition of functions",
    "Let $f: A \\to B$ and $g: B \\to C$:",
    "$$x \\overset{f}{\\longmapsto} f(x) \\overset{g}{\\longmapsto} g(f(x))$$",
    "[def] Composition: the function $g \\circ f: A \\to C$ given by $(g \\circ f)(x) = g(f(x))$ is the composition of $g$ and $f$.",
    "## Examples",
    "1. For any set $A$, its **identity function (map)** is $\\mathrm{id}_A = 1_A: A \\to A$, $x \\mapsto x$.",
    "2. **Characteristic functions.** Let $E$ be any set, fixed. For any $A \\subseteq E$ we define the map $\\varphi_A: E \\to \\{0, 1\\}$ (continued on the next page)."
  ],
  3: [
    "# Characteristic functions",
    "$$\\varphi_A(x) = \\begin{cases} 1, & \\text{if } x \\in A \\\\ 0, & \\text{if } x \\notin A \\end{cases}$$",
    "[def] Characteristic function: $\\varphi_A$ is called the characteristic function of the subset $A$ with respect to $E$.",
    "## Properties ($E$ fixed, $A, B \\subseteq E$)",
    "1. $\\varphi_A = \\varphi_B \\iff A = B$",
    "2. $\\varphi_\\emptyset = 0$ (constant zero map), $\\varphi_E = 1$ (constant one map)",
    "3. $(\\varphi_A)^2 = \\varphi_A$",
    "-- Here $(\\varphi_A)^2$ means the product of two functions: $(\\varphi_A)^2(x) = \\varphi_A(x) \\cdot \\varphi_A(x)$.",
    "-- It holds because $0^2 = 0$ and $1^2 = 1$.",
    "~ Corrected: the notes write $(\\varphi_A)^2 = \\varphi_A \\circ \\varphi_A$ (it is a product, not a composition) and $1^2 = 0$."
  ],
  4: [
    "# Characteristic functions (continued)",
    "4. $\\varphi_{A \\cap B} = \\varphi_A \\cdot \\varphi_B$",
    "5. $\\varphi_{A \\cup B} = \\varphi_A + \\varphi_B - \\varphi_A \\cdot \\varphi_B$",
    "6. $\\varphi_{C_E A} = 1 - \\varphi_A$",
    "7. $\\varphi_{A \\setminus B} = \\varphi_A \\cdot (1 - \\varphi_B)$, since $A \\setminus B = A \\cap C_E B$.",
    "~ Corrected: the notes write $\\varphi_A \\cdot (1 - \\varphi_{C_E B})$, which equals $\\varphi_{A \\cap B}$; the right form is $\\varphi_A \\cdot \\varphi_{C_E B} = \\varphi_A \\cdot (1 - \\varphi_B)$.",
    "8. $\\varphi_{A \\triangle B}$ = homework.",
    "[ex] Homework: use this to prove that $(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$."
  ]
},
// ---------------- Course 3: Special cases of functions ----------------
c3: {
  1: [
    "# Injective, surjective, bijective",
    "[def] Injective (one-to-one): a map $f: A \\to B$ is called injective if $\\forall x_1, x_2 \\in A$, $x_1 \\neq x_2 \\Rightarrow f(x_1) \\neq f(x_2)$.",
    "| Equivalently: if $f(x_1) = f(x_2)$ for some $x_1, x_2 \\in A$, then $x_1 = x_2$.",
    "[def] Surjective (onto): a map $f: A \\to B$ is called surjective if $\\forall y \\in B\\ \\exists x \\in A$ such that $f(x) = y$.",
    "| Equivalently: the image of the map is $\\operatorname{Im} f = B$.",
    "Recall: $\\operatorname{Im} f := \\{f(x) \\mid x \\in A\\} \\subseteq B$.",
    "[def] Bijective: the map $f: A \\to B$ is called bijective if $f$ is injective **and** surjective, i.e. $\\forall y \\in B\\ \\exists!\\, x \\in A$ such that $f(x) = y$.",
    "This way we have a map $f^{-1}: B \\to A$, $y \\mapsto x$ such that $f(x) = y$, called the **inverse (map)** of $f$."
  ],
  2: [
    "# Invertible maps",
    "[thm] Facts: if $f$ is bijective, then $\\exists f^{-1}: B \\to A$ and",
    "| $$f \\circ f^{-1} = 1_B, \\qquad f^{-1} \\circ f = 1_A$$",
    "[def] Invertible map ($\\ast$): a map $f$ from $A$ to $B$ is invertible if $\\exists g: B \\to A$ such that $f \\circ g = 1_B$ and $g \\circ f = 1_A$.",
    "~ Corrected: the notes write $g \\circ f = 1_B$; since $g \\circ f: A \\to A$, it must be $1_A$.",
    "[thm] Proposition: $f$ is a bijective map $\\iff$ $f$ is invertible ($f^{-1}$ plays the role of $g$).",
    "| Moreover, the map $g$ from ($\\ast$) is unique; it exists and it is called \"the inverse of $f$\", denoted $f^{-1}$."
  ],
  3: [
    "# Properties of composition",
    "Let $f: A \\to B$, $g: B \\to C$, $f': A \\to B$, $g': B \\to C$ be maps. Then:",
    "1. If $f$ and $g$ are injective maps $\\Rightarrow$ $g \\circ f$ is injective.",
    "2. $f, g$ surjective $\\Rightarrow$ $g \\circ f$ surjective.",
    "3. $f, g$ bijective $\\Rightarrow$ $g \\circ f$ bijective.",
    "4. If $g \\circ f$ is injective $\\Rightarrow$ $f$ injective.",
    "5. If $g \\circ f$ is surjective $\\Rightarrow$ $g$ surjective.",
    "6. If $g \\circ f$ is bijective $\\Rightarrow$ $f$ injective and $g$ surjective."
  ],
  4: [
    "# Cancellation, retract and section",
    "7. If $g \\circ f = g \\circ f'$ and $g$ injective $\\Rightarrow$ $f = f'$ (left cancellability with an injective map).",
    "8. If $g \\circ f = g' \\circ f$ and $f$ surjective $\\Rightarrow$ $g = g'$ (cancel out $f$ on the right).",
    "9. If $f: A \\to B$ is injective, there exists $r: B \\to A$ such that $r \\circ f = 1_A$. Such an $r$ is called **a retract of $f$**, i.e. $r$ is a left inverse for $f$.",
    "10. If $f: A \\to B$ is surjective, there exists $s: B \\to A$ such that $f \\circ s = 1_B$. Such an $s$ is called **a section of $f$**, i.e. $s$ is a right inverse for $f$.",
    "~ Corrected: in 7) the notes write the hypothesis as $g \\circ f = g' \\circ f$; it is $g \\circ f = g \\circ f'$ (see the proof on page 7)."
  ],
  5: [
    "# Proofs: invertible ⇒ bijective, property 1)",
    "[proof] Proof of ($\\ast$) (invertible $\\Rightarrow$ bijective): $f$ is invertible, so",
    "| - $g \\circ f = 1_A$ $\\overset{\\text{P6}}{\\Longrightarrow}$ $f$ injective and $g$ surjective;",
    "| - $f \\circ g = 1_B$ $\\overset{\\text{P6}}{\\Longrightarrow}$ $g$ injective and $f$ surjective,",
    "| since $1_A, 1_B$ are bijective maps. Hence $f$ is bijective.",
    "~ Corrected: the notes swap the identities ($g \\circ f = 1_B$, $f \\circ g = 1_A$); they are $g \\circ f = 1_A$ and $f \\circ g = 1_B$.",
    "## Proofs of the properties",
    "[proof] 1) We know that $f, g$ are injective maps; $x \\mapsto f(x) \\mapsto g(f(x))$.",
    "| Let $x_1, x_2 \\in A$ such that $(g \\circ f)(x_1) = (g \\circ f)(x_2)$. Then",
    "| $$g(f(x_1)) = g(f(x_2)) \\overset{g \\text{ inj.}}{\\Longrightarrow} f(x_1) = f(x_2) \\overset{f \\text{ inj.}}{\\Longrightarrow} x_1 = x_2$$",
    "| Therefore $g \\circ f$ is an injective map."
  ],
  6: [
    "# Proofs of properties 2), 3), 4), 6)",
    "[proof] 2) Let $z \\in C$. Since $g$ is surjective, $\\exists y \\in B$ such that $g(y) = z$. Since $f$ is surjective, $\\exists x \\in A$ such that $f(x) = y$. Then",
    "| $$g(f(x)) = g(y) = z, \\text{ i.e. } (g \\circ f)(x) = z$$",
    "| so $g \\circ f$ is surjective.",
    "[proof] 3) Proof of 1) + proof of 2) = proof of 3).",
    "[proof] 4) Assume $g \\circ f$ is an injective map. Let $x_1, x_2 \\in A$ such that $f(x_1) = f(x_2)$. Apply $g$:",
    "| $$g(f(x_1)) = g(f(x_2)) \\iff (g \\circ f)(x_1) = (g \\circ f)(x_2) \\overset{g \\circ f \\text{ inj.}}{\\Longrightarrow} x_1 = x_2$$",
    "[proof] 6) Is proved by 4) + 5).",
    "~ Corrected: the notes write $(g \\circ f)(x)(x)$; it is $(g \\circ f)(x)$."
  ],
  7: [
    "# Proof of 7); maps of a finite set",
    "[proof] 7) Let $x \\in A$. Then $(g \\circ f)(x) = (g \\circ f')(x)$, so",
    "| $$g(f(x)) = g(f'(x)) \\overset{g \\text{ inj.}}{\\Longrightarrow} f(x) = f'(x)$$",
    "~ Corrected: the notes write $(g \\circ f)(x) = (g \\circ f)(x)$ in the first line; the prime is missing.",
    "[thm] Proposition: let $A$ be a finite set and $f: A \\to A$ any map. The following are equivalent:",
    "| a) $f$ is injective;",
    "| b) $f$ is surjective;",
    "| c) $f$ is bijective.",
    "[proof] a) Assume $f$ is injective. Write $A = \\{a_1, a_2, \\dots, a_n\\}$. Then $f(a_1), f(a_2), \\dots, f(a_n)$ are $n$ distinct values in $A$.",
    "| But $|A| = n$, so $\\{f(a_1), f(a_2), \\dots, f(a_n)\\} = A$, hence $\\operatorname{Im} f = A$ and $f$ is surjective.",
    "[ex] Homework: prove b)."
  ],
  8: [
    "# Inverse of a composition (from week 4)",
    "[thm] Let $f: A \\to B$ and $g: B \\to C$ be bijections. Then $g \\circ f$ is bijective, and",
    "| $$(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$$",
    "| where $f^{-1}: B \\to A$ and $g^{-1}: C \\to B$.",
    "[proof] Because:",
    "| $$\\begin{aligned} (g \\circ f) \\circ (f^{-1} \\circ g^{-1}) &= g \\circ 1_B \\circ g^{-1} = g \\circ g^{-1} = 1_C \\\\ (f^{-1} \\circ g^{-1}) \\circ (g \\circ f) &= f^{-1} \\circ 1_B \\circ f = f^{-1} \\circ f = 1_A \\end{aligned}$$",
    "~ Corrected: the notes write $g \\circ g$ (for $g \\circ g^{-1}$) and $1_C$ in the second line (it is $g^{-1} \\circ g = 1_B$)."
  ]
},
// ---------------- Course 4: The image and the preimage of a function ----------------
c4: {
  1: [
    "# Image and preimage of a subset",
    "Let $f: A \\to B$.",
    "@scan 0.07 0.32",
    "A subset $U \\subseteq A$ is sent onto $f(U) \\subseteq B$; the preimage $f^{-1}(V) \\subseteq A$ is everything sent into $V \\subseteq B$.",
    "[def] Image of a set: let $U \\subseteq A$. The set $f(U) = \\{f(x) : x \\in U\\} \\subseteq B$ is called \"the image of the set $U$ through the map $f$\".",
    "| Special case: $\\operatorname{Im} f = f(A)$.",
    "[def] Preimage: let $V \\subseteq B$. The set $f^{-1}(V) = \\{x \\in A : f(x) \\in V\\} \\subseteq A$ is called \"the preimage of the set $V$ through $f$\".",
    "[rem] $f^{-1}(V)$ always exists, even if $f$ is not bijective!",
    "~ Corrected: the notes say \"the image of the set $A$\" in the first definition; it is the image of the set $U$."
  ],
  2: [
    "# Example: images and preimages",
    "@scan 0.04 0.32",
    "$f: A \\to B$ with $A = \\{1, 2, 3, 4\\}$, $B = \\{\\circ, \\square, \\triangle, \\#, \\text{spiral}, ?\\}$: $1 \\mapsto \\circ$, $2 \\mapsto \\triangle$, $3 \\mapsto \\circ$, $4 \\mapsto\\ ?$.",
    "[ex] Images and preimages:",
    "| - $f(\\{1, 4\\}) = \\{\\circ, ?\\}$",
    "| - $f(\\{1, 3\\}) = \\{\\circ\\}$",
    "| - $f^{-1}(\\{\\#\\}) = \\emptyset$",
    "| - $f^{-1}(\\{\\circ\\}) = \\{1, 3\\}$",
    "| - $f^{-1}(\\{\\#, \\circ\\}) = \\{1, 3\\}$",
    "~ Corrected: the notes write $f^{-1}(\\{\\#\\}) = \\{\\#\\}$; nothing is sent to $\\#$, so the preimage is $\\emptyset$."
  ],
  3: [
    "# Properties of image and preimage",
    "Let $f: A \\to B$ be any map, $U_1, U_2 \\subseteq A$, $V_1, V_2 \\subseteq B$. Then:",
    "1. $f(\\emptyset) = \\emptyset$, $f^{-1}(\\emptyset) = \\emptyset$",
    "2. $f^{-1}(B) = A$",
    "3. (Monotone) $U_1 \\subseteq U_2 \\Rightarrow f(U_1) \\subseteq f(U_2)$; $V_1 \\subseteq V_2 \\Rightarrow f^{-1}(V_1) \\subseteq f^{-1}(V_2)$",
    "4. $f(U_1 \\cup U_2) = f(U_1) \\cup f(U_2)$",
    "5. $f^{-1}(V_1 \\cup V_2) = f^{-1}(V_1) \\cup f^{-1}(V_2)$",
    "6. $f(U_1 \\cap U_2) \\subseteq f(U_1) \\cap f(U_2)$ (not always \"=\")",
    "7. $f^{-1}(V_1 \\cap V_2) = f^{-1}(V_1) \\cap f^{-1}(V_2)$",
    "~ Corrected: in 5) the notes write $f(V_2)$ for the last term; it is $f^{-1}(V_2)$."
  ],
  4: [
    "# Injectivity and surjectivity via images",
    "8. $f$ is injective $\\iff$ $\\forall U_1, U_2 \\subseteq A$: $f(U_1 \\cap U_2) = f(U_1) \\cap f(U_2)$.",
    "9. $U_1 \\subseteq f^{-1}(f(U_1))$, with \"=\" for all $U_1 \\subseteq A$ iff $f$ is injective.",
    "10. $V_1 \\supseteq f(f^{-1}(V_1))$, with \"=\" for all $V_1 \\subseteq B$ iff $f$ is surjective.",
    "~ Corrected: in 8) the notes quantify over $V_1, V_2 \\subseteq A$; the sets are $U_1, U_2$."
  ]
},
// ---------------- Course 5: Principle of inclusion-exclusion ----------------
c5: {
  1: [
    "# Principle of inclusion-exclusion",
    "[def] Cardinality: $|A|$, $\\operatorname{card}(A)$, $\\#A$ := the number of elements in the set $A$.",
    "For $A, B$ finite sets:",
    "$$|A \\cup B| = |A| + |B| - |A \\cap B|$$",
    "@scan 0.22 0.36",
    "For three sets:",
    "$$|A_1 \\cup A_2 \\cup A_3| = |A_1| + |A_2| + |A_3| - \\big(|A_1 \\cap A_2| + |A_1 \\cap A_3| + |A_2 \\cap A_3|\\big) + |A_1 \\cap A_2 \\cap A_3|$$",
    "~ Corrected: the notes write unions $|A_1 \\cup A_2| + \\dots$ in the bracket; they are intersections.",
    "@scan 0.57 0.86",
    "Venn diagram of $A_1, A_2, A_3$ inside $U$."
  ],
  2: [
    "# Inclusion-exclusion: the general formula",
    "[thm] Principle of inclusion-exclusion: let $A_1, A_2, \\dots, A_n$ be finite sets. Then",
    "| $$\\Big|\\bigcup_{i=1}^n A_i\\Big| = \\sum_{i=1}^n |A_i| - \\sum_{1 \\le i < j \\le n} |A_i \\cap A_j| + \\sum_{1 \\le i < j < l \\le n} |A_i \\cap A_j \\cap A_l| - \\dots + (-1)^{n+1} \\Big|\\bigcap_{i=1}^n A_i\\Big|$$",
    "[proof] By induction. $P(n)$: \"$\\forall A_1, A_2, \\dots, A_n$ finite sets, the formula holds\". We show $P(n)$ is true $\\forall n \\geq 1$.",
    "| - $P(1)$: $|A_1| = |A_1|$.",
    "| - $P(2)$: $|A_1 \\cup A_2| = |A_1| + |A_2| - |A_1 \\cap A_2|$.",
    "| - $P(3)$: checked already.",
    "| - $P(k) \\Rightarrow P(k+1)$, $\\forall k \\geq 1$. Let $A_1, A_2, \\dots, A_{k+1}$ be finite sets:",
    "| $$|A_1 \\cup \\dots \\cup A_k \\cup A_{k+1}| = |A_1 \\cup \\dots \\cup A_k| + |A_{k+1}| - |(A_1 \\cup \\dots \\cup A_k) \\cap A_{k+1}| = \\dots$$",
    "[rem] (T) $(A_1 \\cup \\dots \\cup A_k) \\cap A_{k+1} = \\displaystyle\\bigcup_{i=1}^k (A_i \\cap A_{k+1})$, so $P(k)$ applies to the last term too.",
    "~ Corrected: the notes write $P(1)$: $|A_1| = |A_2|$; it is $|A_1| = |A_1|$."
  ],
  3: [
    "# Inclusion-exclusion: proof (continued)",
    "[proof] Applying $P(k)$ to $|A_1 \\cup \\dots \\cup A_k|$ and, by (T), to $|\\bigcup_{i=1}^k (A_i \\cap A_{k+1})|$:",
    "| $$\\begin{aligned} &= \\sum_{i=1}^k |A_i| - \\sum_{1 \\le i < j \\le k} |A_i \\cap A_j| + \\sum_{1 \\le i < j < l \\le k} |A_i \\cap A_j \\cap A_l| - \\dots + (-1)^{k+1} \\Big|\\bigcap_{i=1}^k A_i\\Big| + |A_{k+1}| \\\\ &\\quad - \\sum_{i=1}^k |A_i \\cap A_{k+1}| + \\sum_{1 \\le i < j \\le k} |A_i \\cap A_j \\cap A_{k+1}| - \\dots + (-1)^{k+2} \\Big|\\bigcap_{i=1}^{k+1} A_i\\Big| \\\\ &= \\sum_{i=1}^{k+1} |A_i| - \\sum_{1 \\le i < j \\le k+1} |A_i \\cap A_j| + \\dots + (-1)^{k+2} \\Big|\\bigcap_{i=1}^{k+1} A_i\\Big| \\end{aligned}$$",
    "| Terms of the same type (circled in the same colour in the notes) combine: the single sets, the pairs, the triples, ..., the full intersection.",
    "~ Corrected: the notes index the first full intersection by $k = 1$; it is $i = 1$.",
    "[ex] Homework: say $|A| = n$, $|B| = m$, $n, m > 0$. Count the number of",
    "| - injective,",
    "| - surjective,",
    "| - bijective",
    "| functions $f: A \\to B$."
  ],
  4: [
    "# (blank page)"
  ]
},
// ---------------- Course 6: Index sets ----------------
c6: {
  1: [
    "# Index sets: sequences and families",
    "[def] Sequence: let $M \\neq \\emptyset$. A sequence of elements in $M$ is a function $x: \\mathbb{N} \\to M$, $n \\mapsto x(n) \\in M$; we denote $x(n) = x_n$.",
    "| Notation $(x_n)_{n \\in \\mathbb{N}}$; here $\\mathbb{N}$ is the **set of indices**.",
    "[def] Family: for $I \\neq \\emptyset$ a set of indices, a family of elements in $M$ indexed by $I$ is a function $x: I \\to M$, $i \\mapsto x(i) \\in M$.",
    "| Shortly: $(x_i)_{i \\in I}$."
  ],
  2: [
    "# Operations with families of sets",
    "Let $I$ be a set of indices. An **indexed family of sets**: $(A_i)_{i \\in I}$.",
    "## Operations",
    "[def] Union: $\\displaystyle\\bigcup_{i \\in I} A_i = \\{x \\mid \\exists i \\in I \\text{ such that } x \\in A_i\\}$",
    "[def] Intersection: $\\displaystyle\\bigcap_{i \\in I} A_i = \\{x \\mid x \\in A_i,\\ \\forall i \\in I\\}$",
    "[thm] Distributivity:",
    "| $$\\begin{aligned} \\Big(\\bigcup_{i \\in I} A_i\\Big) \\cap B &= \\bigcup_{i \\in I} (A_i \\cap B) \\\\ \\Big(\\bigcup_{i \\in I} A_i\\Big) \\cap \\Big(\\bigcup_{j \\in J} B_j\\Big) &= \\bigcup_{i \\in I,\\, j \\in J} (A_i \\cap B_j) \\\\ \\Big(\\bigcap_{i \\in I} A_i\\Big) \\cup \\Big(\\bigcap_{j \\in J} B_j\\Big) &= \\bigcap_{(i,j) \\in I \\times J} (A_i \\cup B_j) \\end{aligned}$$",
    "~ Corrected: the notes write $A_i \\cap B_j$ inside the last intersection; it must be $A_i \\cup B_j$."
  ],
  3: [
    "# Product of a family; the axiom of choice",
    "[def] Cartesian product of an indexed family of sets:",
    "| $$\\prod_{i \\in I} A_i = \\Big\\{x: I \\to \\bigcup_{i \\in I} A_i \\;\\Big|\\; x(i) \\in A_i,\\ \\forall i \\in I\\Big\\}$$",
    "| These functions $x$ are called **selection functions** for the family $(A_i)_{i \\in I}$.",
    "[thm] The axiom of choice: if $I \\neq \\emptyset$ and $A_i \\neq \\emptyset$ $\\forall i \\in I$, then $\\displaystyle\\prod_{i \\in I} A_i \\neq \\emptyset$."
  ],
  4: [
    "# (blank page)"
  ],
  5: [
    "# (blank page)"
  ]
},
// ---------------- Course 7: Relations ----------------
c7: {
  1: [
    "# Relations",
    "[def] Relation: let $A, B$ be sets. A relation from $A$ to $B$ is a subset $\\rho \\subseteq A \\times B$.",
    "Notation: $\\rho, \\eta, R, \\sim$ for relations.",
    "[def] Inverse relation: the inverse of $\\rho \\subseteq A \\times B$ is",
    "| $$\\rho^{-1} := \\{(y, x) \\in B \\times A \\mid (x, y) \\in \\rho\\} \\subseteq B \\times A$$",
    "[def] Composition: if $\\rho_1 \\subseteq A \\times B$ and $\\rho_2 \\subseteq B \\times C$, their composition is",
    "| $$\\rho_1 \\circ \\rho_2 = \\{(x, z) \\in A \\times C \\mid \\exists y \\in B: (x, y) \\in \\rho_1,\\ (y, z) \\in \\rho_2\\}$$",
    "[rem] Special case: if $A = B$, then $\\rho \\subseteq A \\times A$ is called a **(binary) relation on $A$**.",
    "[ex] Given $A \\neq \\emptyset$, denote $\\Delta_A = \\{(x, x) \\mid x \\in A\\} \\subseteq A \\times A$, called \"the diagonal relation\".",
    "~ Corrected: the notes write \"given $A = \\emptyset$\"; it means $A \\neq \\emptyset$."
  ],
  2: [
    "# Properties of relations",
    "[def] Let $A \\neq \\emptyset$. The relation $\\rho$ on $A$ is called:",
    "| 1. **Reflexive** if $\\forall x \\in A$: $(x, x) \\in \\rho$. $\\iff \\Delta_A \\subseteq \\rho$",
    "| 2. **Symmetric** if $\\forall x, y \\in A$: $(x, y) \\in \\rho \\Rightarrow (y, x) \\in \\rho$. $\\iff \\rho^{-1} = \\rho$",
    "| 3. **Antisymmetric** if $\\forall x, y \\in A$: $(x, y) \\in \\rho$ and $(y, x) \\in \\rho \\Rightarrow x = y$.",
    "| 4. **Transitive** if $\\forall x, y, z \\in A$: $[(x, y) \\in \\rho$ and $(y, z) \\in \\rho \\Rightarrow (x, z) \\in \\rho]$. $\\iff \\rho \\circ \\rho \\subseteq \\rho$",
    "~ Corrected: the notes write the antisymmetry condition under 2) and the transitivity condition under 3); the lines above give the right definitions.",
    "Notation: $(x, y) \\in \\rho \\iff x \\,\\rho\\, y$; $\\quad (x, y) \\notin \\rho \\iff x \\not\\!\\rho\\, y$.",
    "[rem] $\\rho \\circ \\rho = \\{(x, z) \\mid \\exists y \\in A: (x, y) \\in \\rho \\text{ and } (y, z) \\in \\rho\\}$"
  ]
},
// ---------------- Course 8: Equivalence relations ----------------
c8: {
  1: [
    "# Equivalence relations",
    "[def] Equivalence relation: let $M \\neq \\emptyset$. A relation $\\rho$ on $M$ is called an equivalence relation on $M$ if it is reflexive, symmetric and transitive.",
    "[def] Equivalence class: if $\\rho$ is an equivalence on $M$, for any $x \\in M$ denote",
    "| $$\\hat{x} = \\{y \\in M \\mid y \\,\\rho\\, x\\} \\quad (\\text{or } [x], \\text{ or } \\bar{x})$$",
    "| called the **equivalence class** of $x$.",
    "[def] Quotient set: $M/\\rho = \\{\\hat{x} \\mid x \\in M\\}$ is called the **quotient space** of $M$ (with respect to $\\rho$), or the **factor set**.",
    "~ Corrected: the notes write \"let $M = \\emptyset$\"; it means $M \\neq \\emptyset$."
  ],
  2: [
    "# Canonical projection; representatives",
    "[def] Canonical projection: the map $\\pi: M \\to M/\\rho$, $x \\mapsto \\hat{x}$ is surjective and is called \"the canonical projection / surjection with respect to $\\rho$\".",
    "[def] System of representatives: a set $S \\subseteq M$ is called a (full) system of representatives for $\\rho$ if $S$ contains exactly one element from each equivalence class.",
    "[thm] Proposition: let $\\rho$ be an equivalence relation on $M$. Then:",
    "| 1. $\\forall x \\in M$: $x \\in \\hat{x}$ ($x \\,\\rho\\, x$ by reflexivity of $\\rho$)."
  ],
  3: [
    "# Equivalence classes are equal or disjoint",
    "[thm] Proposition (continued): 2. Let $x, y \\in M$. Then",
    "| $$x \\,\\rho\\, y \\iff \\hat{x} = \\hat{y}, \\qquad x \\not\\!\\rho\\, y \\iff \\hat{x} \\cap \\hat{y} = \\emptyset$$",
    "| So any two equivalence classes are either disjoint, or they are equal.",
    "[proof] First, $x \\,\\rho\\, y \\iff \\hat{x} = \\hat{y}$.",
    "| \"$\\Rightarrow$\": assume $x \\,\\rho\\, y$; we prove $\\hat{x} = \\hat{y}$.",
    "| - Let $z \\in \\hat{x}$. Then $z \\,\\rho\\, x$ and $x \\,\\rho\\, y$ $\\overset{(T)}{\\Longrightarrow}$ $z \\,\\rho\\, y$ $\\Rightarrow z \\in \\hat{y}$. So $\\hat{x} \\subseteq \\hat{y}$.",
    "| - Let $w \\in \\hat{y}$. Then $w \\,\\rho\\, y$ and $y \\,\\rho\\, x$ (by symmetry) $\\Rightarrow w \\,\\rho\\, x$ $\\Rightarrow$ $\\hat{y} \\subseteq \\hat{x}$.",
    "| Hence $\\hat{x} = \\hat{y}$."
  ],
  4: [
    "# Proof (continued): disjoint classes",
    "[proof] \"$\\Leftarrow$\": assume $\\hat{x} = \\hat{y}$. Since $x \\in \\hat{x}$, we get $x \\in \\hat{y}$, so $x \\,\\rho\\, y$.",
    "| (The notes go through $y \\,\\rho\\, x \\overset{(S)}{\\Longrightarrow} x \\,\\rho\\, y$.)",
    "[proof] Next, $x \\not\\!\\rho\\, y \\iff \\hat{x} \\cap \\hat{y} = \\emptyset$.",
    "| \"$\\Rightarrow$\": assume $x \\not\\!\\rho\\, y$, i.e. $(x, y) \\notin \\rho$. Assume by contradiction that $\\exists z \\in \\hat{x} \\cap \\hat{y}$.",
    "| Then $z \\in \\hat{x}$ and $z \\in \\hat{y}$, so $z \\,\\rho\\, x$ and $z \\,\\rho\\, y$.",
    "| $z \\,\\rho\\, x \\overset{(S)}{\\Longrightarrow} x \\,\\rho\\, z$; together with $z \\,\\rho\\, y$, $\\overset{(T)}{\\Longrightarrow} x \\,\\rho\\, y$: contradiction.",
    "| So $\\hat{x} \\cap \\hat{y} = \\emptyset$.",
    "~ Corrected: the notes write \"i.e. $(x, y) \\in \\rho$\" here; it is $(x, y) \\notin \\rho$."
  ],
  5: [
    "# Classes form a partition of M",
    "[proof] \"$\\Leftarrow$\": assume $\\hat{x} \\cap \\hat{y} = \\emptyset$. By contradiction, assume $x \\,\\rho\\, y$; then $\\hat{x} = \\hat{y}$, so $\\hat{x} = \\hat{x} \\cap \\hat{y} = \\emptyset$, false since $x \\in \\hat{x}$. $\\blacksquare$",
    "[thm] 3. $\\displaystyle\\bigcup_{x \\in M} \\hat{x} = M$.",
    "@scan 0.47 0.79",
    "$M$ is cut into disjoint classes (bubbles) $\\hat{x}, \\hat{y}, \\dots$; $M/\\rho$ is the set of these bubbles.",
    "[thm] Fact: the equivalence classes $\\hat{x}$ realize a partition of the set $M$."
  ],
  6: [
    "# Partitions; gluing examples",
    "[def] Partition: let $M \\neq \\emptyset$. A partition of $M$ is an indexed family $(A_i)_{i \\in I}$ such that:",
    "| 1. $A_i \\neq \\emptyset$, $\\forall i \\in I$;",
    "| 2. $A_i \\cap A_j = \\emptyset$, $\\forall i \\neq j$ in $I$;",
    "| 3. $\\displaystyle\\bigcup_{i \\in I} A_i = M$.",
    "~ Corrected: the notes write $M = \\emptyset$ and $i = j$; they mean $M \\neq \\emptyset$ and $i \\neq j$.",
    "## Examples (quotient spaces)",
    "@scan 0.50 0.97",
    "1. A rectangle with its left and right edges glued (same direction) $\\leadsto$ a cylinder.",
    "2. Left/right edges and top/bottom edges glued $\\leadsto$ a torus (quotient space)."
  ],
  7: [
    "# Möbius strip; congruence modulo n",
    "@scan 0.04 0.27",
    "3. A rectangle with its left and right edges glued in opposite directions $\\leadsto$ the Möbius space (Möbius strip).",
    "[ex] 4. Fix $n \\in \\mathbb{N}^\\ast$. On $\\mathbb{Z}$ define $\\sim_n$: for $x, y \\in \\mathbb{Z}$, $x \\sim_n y \\iff n \\mid x - y$.",
    "[thm] Fact 1: $\\sim_n$ is an equivalence relation on $\\mathbb{Z}$.",
    "[proof] 1) (R) $\\forall x \\in \\mathbb{Z}$: $x \\sim_n x$, because $n \\mid x - x$, i.e. $n \\mid 0$, true.",
    "| 2) (S) Let $x, y \\in \\mathbb{Z}$ with $x \\sim_n y$. Then $n \\mid x - y$: $\\exists z \\in \\mathbb{Z}$ with $x - y = n \\cdot z$.",
    "| $$y - x = n \\cdot (-z) \\Rightarrow n \\mid y - x \\Rightarrow y \\sim_n x$$",
    "| So $\\sim_n$ is a symmetric relation.",
    "~ Corrected: in (R) the notes write $x \\sim_n y$; it is $x \\sim_n x$."
  ],
  8: [
    "# Congruence modulo n (continued)",
    "[proof] 3) (T) Let $x, y, z \\in \\mathbb{Z}$ with $x \\sim_n y$ and $y \\sim_n z$:",
    "| $$\\begin{cases} n \\mid x - y \\\\ n \\mid y - z \\end{cases} \\iff \\begin{cases} \\exists k_1 \\in \\mathbb{Z}: n k_1 = x - y \\\\ \\exists k_2 \\in \\mathbb{Z}: n k_2 = y - z \\end{cases}$$",
    "| Adding: $n(k_1 + k_2) = x - z \\Rightarrow n \\mid x - z$, so $x \\sim_n z$. So $\\sim_n$ is transitive.",
    "~ Corrected: the notes conclude \"so $x \\sim_n y$\"; it is $x \\sim_n z$.",
    "Also written $x \\equiv y \\pmod n$, or $x \\overset{n}{\\equiv} y$.",
    "[thm] Fact 2: for $x \\in \\mathbb{Z}$, $\\hat{x} = \\{y \\in \\mathbb{Z} \\mid y \\sim_n x\\}$ (i.e. $n \\mid y - x$, so $\\exists k$ with $y - x = k n$):",
    "| $$\\hat{x} = \\{x + k n \\mid k \\in \\mathbb{Z}\\}$$",
    "[thm] Fact 3: $\\hat{x} = \\hat{y} \\iff x \\sim_n y \\iff n \\mid x - y$ (by the Proposition)."
  ],
  9: [
    "# System of representatives for ~n; Z_n",
    "## System of representatives",
    "- $\\hat{0} = \\{0 + k n \\mid k \\in \\mathbb{Z}\\}$: all multiples of $n$",
    "- $\\hat{1} = \\{1 + k n \\mid k \\in \\mathbb{Z}\\}$: all multiples of $n$, plus 1",
    "- $\\dots$",
    "- $\\widehat{n-1}$",
    "- $\\hat{n} = \\{n + k n \\mid k \\in \\mathbb{Z}\\} = \\hat{0}$",
    "[thm] $\\{0, 1, 2, \\dots, n-1\\}$ is a system of representatives for $\\sim_n$.",
    "[def] Quotient space:",
    "| $$\\mathbb{Z}/\\sim_n = \\{\\hat{x} \\mid x \\in \\mathbb{Z}\\} = \\{\\hat{0}, \\hat{1}, \\hat{2}, \\dots, \\widehat{n-1}\\} \\overset{\\text{not}}{=} \\mathbb{Z}_n$$",
    "~ Corrected: the notes write $\\mathbb{Z}_n/\\sim_n$; it is $\\mathbb{Z}/\\sim_n$.",
    "[rem] In fact $(\\mathbb{Z}_n, +, \\cdot)$ is a ring.",
    "[ex] $\\hat{0}$ in $\\mathbb{Z}_5$ is $\\hat{0} = \\{5k \\mid k \\in \\mathbb{Z}\\}$; $\\hat{0}$ in $\\mathbb{Z}_3$ is $\\hat{0} = \\{3k \\mid k \\in \\mathbb{Z}\\}$."
  ],
  10: [
    "# The relation ~f induced by a map",
    "[ex] Let $f: A \\to B$ be any map. On $A$ we define the relation $\\sim_f$ by",
    "| $$\\forall x_1, x_2 \\in A: \\quad x_1 \\sim_f x_2 \\iff f(x_1) = f(x_2)$$",
    "[thm] 1) $\\sim_f$ is an equivalence relation on $A$.",
    "[proof] **Reflexivity**: $\\forall x \\in A$, $x \\sim_f x \\iff f(x) = f(x)$, true.",
    "| **Symmetry**: let $x_1, x_2 \\in A$ with $x_1 \\sim_f x_2$. Then $f(x_1) = f(x_2) \\Rightarrow f(x_2) = f(x_1) \\Rightarrow x_2 \\sim_f x_1$.",
    "| **Transitivity**: let $x_1, x_2, x_3 \\in A$ with $x_1 \\sim_f x_2$ and $x_2 \\sim_f x_3$. Then $f(x_1) = f(x_2) = f(x_3) \\Rightarrow x_1 \\sim_f x_3$."
  ],
  11: [
    "# Classes of ~f and the bijection to Im f",
    "[thm] 2) For $a \\in A$, what is $\\hat{a}$?",
    "| $$\\hat{a} = \\{x \\in A \\mid x \\sim_f a\\} = \\{x \\in A \\mid f(x) = f(a)\\} = f^{-1}(\\{f(a)\\})$$",
    "[thm] 3) There is a bijection $\\varphi: A/\\sim_f \\to \\operatorname{Im} f$ given by $\\varphi(\\hat{a}) = f(a)$, where $A/\\sim_f = \\{\\hat{a} \\mid a \\in A\\}$.",
    "@scan 0.43 0.76",
    "$A$ is split into classes (bubbles); each bubble is sent by $f$ to one point $f(a)$ of $B$."
  ],
  12: [
    "# Building Z from N",
    "[ex] $\\mathbb{N} \\subset \\mathbb{Z}$. On $\\mathbb{N} \\times \\mathbb{N}$ define $\\sim$:",
    "| $$(a, b) \\sim (c, d) \\iff a + d = b + c$$",
    "1. [Exercise] $\\sim$ is an equivalence relation on $\\mathbb{N} \\times \\mathbb{N}$.",
    "2. For any $(a, b) \\in \\mathbb{N} \\times \\mathbb{N}$ there exists a unique $x \\in \\mathbb{N}$ such that $(a, b) \\sim (x, 0)$ or $(a, b) \\sim (0, x)$.",
    "[rem] If $(a, b) \\sim (x, 0)$ and $(a, b) \\sim (0, y)$, then $a + 0 = b + x$ and $a + y = b + 0$. So",
    "| $$a = b + x = (a + y) + x \\;\\Rightarrow\\; 0 = y + x \\;\\overset{x, y \\in \\mathbb{N}}{\\Longrightarrow}\\; x = y = 0$$"
  ],
  13: [
    "# Embedding N in Z; operations on classes",
    "3. Consider the map",
    "$$i: \\mathbb{N} \\to \\mathbb{N} \\times \\mathbb{N}/\\sim \\;\\overset{\\text{not}}{=}\\; \\mathbb{Z}, \\qquad a \\mapsto \\widehat{(a, 0)}$$",
    "It is injective: we may view $\\mathbb{N}$ as a subset of $\\mathbb{N} \\times \\mathbb{N}/\\sim$.",
    "- $\\widehat{(x, 0)}$: the nonnegative integers",
    "- $\\widehat{(0, x)}$: the negative integers ($x \\neq 0$)",
    "## Operations on $\\mathbb{Z}$",
    "[def] Addition on $\\mathbb{Z}$: $\\widehat{(a_1, b_1)} + \\widehat{(a_2, b_2)} := \\widehat{(a_1 + a_2,\\ b_1 + b_2)}$",
    "[def] Multiplication on $\\mathbb{Z}$: $\\widehat{(a_1, b_1)} \\cdot \\widehat{(a_2, b_2)} := \\widehat{(a_1 a_2 + b_1 b_2,\\ a_1 b_2 + a_2 b_1)}$",
    "~ Corrected: the notes write $\\widehat{(a_1 a_2,\\ b_1 b_2)}$; since $(a_1 - b_1)(a_2 - b_2) = (a_1 a_2 + b_1 b_2) - (a_1 b_2 + a_2 b_1)$, the product is the class above.",
    "$(\\mathbb{Z}, +, \\cdot)$ is a ring. **Want**: these operations on $\\mathbb{Z}$ extend the ones on $\\mathbb{N}$."
  ],
  14: [
    "# Operations are well defined",
    "We check, $\\forall a, b \\in \\mathbb{N}$:",
    "$$i(a + b) = i(a) + i(b), \\qquad i(a \\cdot b) = i(a) \\cdot i(b)$$",
    "@scan 0.15 0.47",
    "The classes $\\widehat{(a_1, b_1)}$, $\\widehat{(a_2, b_2)}$ and $\\widehat{(a_1 + a_2, b_1 + b_2)}$ drawn as bubbles.",
    "[rem] \"The $+$, $\\cdot$ do not depend on the representatives we chose from the equivalence classes (bubbles).\""
  ],
  15: [
    "# Universal property of the quotient",
    "[thm] Proposition (the universal property of the quotient space): let $\\sim$ be an equivalence relation on $M \\neq \\emptyset$, and $f: M \\to B$ ($B$ any set). Then the assignment",
    "| $$\\bar{f}: M/\\sim \\;\\to B, \\qquad \\hat{x} \\mapsto f(x)$$",
    "| defines a well-defined map $\\iff$ $\\forall x_1, x_2 \\in M$: $x_1 \\sim x_2 \\Rightarrow f(x_1) = f(x_2)$.",
    "[ex] $f: \\mathbb{Z} \\to \\mathbb{Z}$, $x \\mapsto x^3$, and $\\equiv \\pmod 5$, an equivalence relation on $\\mathbb{Z}$. Try",
    "| $$\\bar{f}: \\mathbb{Z}_5 = \\mathbb{Z}/\\equiv_{\\bmod 5} \\;\\to \\mathbb{Z}, \\qquad \\hat{x} \\mapsto x^3$$",
    "| $0 \\equiv 5 \\pmod 5$, but $f(0) = 0^3 = 0$ and $f(5) = 5^3 = 125$, so $f(0) \\neq f(5)$: $\\bar{f}$ is not well defined."
  ],
  16: [
    "# Building Q from Z × Z*",
    "After $\\mathbb{N} \\to \\mathbb{Z}$: $\\quad \\mathbb{Q} = \\mathbb{Z} \\times \\mathbb{Z}^\\ast/\\sim$",
    "Idea: \"$\\frac{2}{3} = \\frac{4}{6}$\", so we want $(2, 3) \\sim (4, 6)$. For $a, c \\in \\mathbb{Z}$, $b, d \\neq 0$:",
    "$$\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c$$",
    "[def] On $\\mathbb{Z} \\times \\mathbb{Z}^\\ast$ define $(a, b) \\sim (c, d)$ if $a \\cdot d = b \\cdot c$.",
    "| Then $\\sim$ is an equivalence relation on $\\mathbb{Z} \\times \\mathbb{Z}^\\ast$, and the quotient space is $\\mathbb{Z} \\times \\mathbb{Z}^\\ast/\\sim \\;\\overset{\\text{not}}{=}\\; \\mathbb{Q}$.",
    "$$\\mathbb{Z} \\to \\mathbb{Q}, \\qquad n \\mapsto \\frac{n}{1} = \\widehat{(n, 1)}$$",
    "[ex] Homework: define $+$, $\\cdot$ on $\\mathbb{Q}$ such that in the end $(\\mathbb{Q}, +, \\cdot)$ is a (commutative) field."
  ],
  17: [
    "# (blank page)"
  ]
}
});
